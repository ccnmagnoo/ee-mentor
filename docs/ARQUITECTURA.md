# Arquitectura

## Principios

1. **Datos desacoplados de las vistas.** Las páginas Astro y los endpoints solo consumen repositorios; no leen archivos directamente (excepto la lectura del Markdown de fuentes, encapsulada en `src/lib/storage/conocimiento.ts`).
2. **Un único contrato de dominio.** `src/lib/schemas.ts` define enums, esquemas Zod y tipos inferidos. Cualquier cambio de estructura parte ahí.
3. **Archivos portables.** TOML para datos estructurados (editable a mano, diffeable) y Markdown con frontmatter para informes y fuentes.
4. **Server-first.** Astro SSR con endpoints JSON y un script cliente pequeño para formularios, filas dinámicas y filtros.

## Capas

```
Páginas / API  →  Servicios  →  Repositorios  →  Storage (archivos)
       ↓              ↓
   Componentes     Esquemas Zod / dominio
```

- **Páginas (`src/pages`)**: renderizan datos y montan formularios.
- **API (`src/pages/api`)**: reciben `FormData`, validan con los parsers de `form.ts` / `catalog-form.ts`, llaman al repositorio y responden `{ ok, message, redirect, data }`.
- **Servicios (`src/lib/services`)**: analítica del dashboard y orquestación del informe (`construirInforme`).
- **Repositorios (`src/lib/repositories.ts`)**: singletons que implementan las interfaces de `storage/*`.
- **Storage**: lectura/escritura atómica de TOML y Markdown (`writeTomlFile` usa archivo temporal + rename).

## Flujo de una visita

1. `POST /api/empresas/[id]/visitas` parsea el formulario (`parseVisitaForm`).
2. `visitas.create` valida con `VisitaBodySchema`, asigna `VIS-NNN` y escribe `visita-NNN.toml`.
3. `construirInforme` recalcula puntajes (`scoring.ts`), resuelve catálogos y genera Markdown (`report.ts`).
4. El informe se guarda por visita y también como `informe.md` (último).
5. La vista del informe puede regenerarlo con `POST …/regenerar`.

## Georreferenciación

`Empresa` admite tres campos opcionales en `metadata.toml`: `mapa_url`, `latitud` y `longitud`. El enlace solo acepta `http(s)` y las coordenadas se validan como grados decimales WGS84 (latitud -90/90, longitud -180/180). Si se informa una coordenada, se exige la otra.

La lógica de presentación vive en `src/lib/ubicacion.ts`: resuelve el enlace configurado, genera uno de Google Maps cuando solo hay coordenadas y formatea el par para la ficha y el informe. `report.ts` copia `latitud`, `longitud` y `mapa_url` al frontmatter del Markdown para permitir procesos de georreferenciación posteriores.

## Iconografía

`src/lib/iconografia.ts` centraliza la correspondencia entre categorías, secciones y usos finales con sus iconos SVG y emojis. Los mapeos usan `satisfies Record<...>` para que TypeScript exija cobertura completa. La interfaz usa `Icon.astro`; los informes Markdown usan el emoji junto a la etiqueta escrita para mantener la legibilidad en texto plano y PDF.

## Análisis de energías renovables

`Empresa` puede incluir un bloque `sistema_fotovoltaico` (estado, proveedor, paneles, potencia y fecha) y cada visita un bloque `evaluacion_fotovoltaica` con los supuestos y datos medidos. El cálculo vive en `src/lib/fotovoltaica.ts` y no persiste resultados: se recalcula en cada lectura para evitar datos obsoletos.

Fórmulas principales:

- `generacion_estimada = potencia_kwp × horas_sol_pico × 30 × performance_ratio`.
- `generacion_rango = potencia_min/max × horas_sol_pico × 30 × performance_ratio`.
- `autoconsumo = min(generacion, consumo_mensual × consumo_diurno_pct / 100)` si no hay medición.
- `cobertura_total = autoconsumo / consumo_mensual`.
- `cobertura_diurna = autoconsumo / consumo_diurno`.
- `ahorro = autoconsumo × precio_kwh + excedentes × precio_inyeccion_kwh`.
- `co2_evitado = generacion × factor_co2_kg_kwh`.

Si la visita no informa consumo o precio, se usan el consumo y el costo del energético electricidad. La sección **1.5 Análisis de energías renovables** aparece cuando existe un sistema fotovoltaico o cuando la visita seleccionó hallazgos/recomendaciones de categoría `ernc`. Incluye el estado actual, la evaluación FV, las oportunidades del catálogo y el seguimiento. El frontmatter YAML agrega los bloques `fotovoltaica` y `ernc` cuando corresponda.

## Puntajes

`evaluarSecciones` recorre las 10 secciones, excluye las que tienen puntaje `0` y promedia el resto. `clasificarPuntaje` aplica los cortes:

| Rango | Etiqueta | Tono |
| --- | --- | --- |
| 0,0 – 1,5 | Crítico | rose |
| 1,6 – 2,5 | Deficiente | orange |
| 2,6 – 3,5 | Aceptable | amber |
| 3,6 – 4,5 | Bueno | emerald |
| 4,6 – 5,0 | Destacado | brand |

## Importación de conocimiento

`src/lib/knowledge-import.mjs` es independiente del framework para poder ejecutarse también por CLI:

1. lee los `.html` de `casos/` (omite `resumen*`),
2. extrae tablas con `collection-title` que contengan “Hallazgo” o “Recomendaci”,
3. infiere categoría por palabras clave, rubro, impacto e inversión,
4. redacta PII con regex,
5. escribe `data/biblioteca/fuentes/<id>.md` + `.toml`,
6. hace *upsert* de candidatos preservando `estado`, `created_at` y acumulando `origen`,
7. guarda un resumen JSON de la importación.

La aprobación (`POST /api/biblioteca/candidatos/[id]`) crea el ítem con prefijo `KB-` o `REC-KB-` y marca el candidato como `aprobado`.

## Migración a SQLite

1. Crear `src/lib/storage/sqlite/*.ts` implementando `EmpresaRepository`, `VisitaRepository`, `CatalogoRepository`, `InformeRepository` y `ConocimientoRepository`.
2. Mantener exactamente las firmas actuales.
3. Cambiar las instancias exportadas en `src/lib/repositories.ts`.
4. Opcional: mover los informes a columnas `TEXT` o mantenerlos en disco para conservar la portabilidad del Markdown.

No es necesario tocar páginas, endpoints ni componentes.

## Decisiones técnicas

- **TOML sobre JSON**: comentarios, orden legible y edición manual segura.
- **Markdown con frontmatter**: el informe es portable, versionable y editable sin la aplicación.
- **Sin framework cliente**: el JavaScript compartido (~230 líneas) cubre formularios dinámicos, filtros y confirmaciones, reduciendo el peso y la complejidad.
- **Zod con `preprocess`**: tolera formularios HTML (strings vacíos, checkboxes ausentes) y valida tanto entradas como archivos en disco.
- **PDF con el Edge del sistema**: `src/lib/pdf.ts` usa `playwright-core` con `channel: "msedge"` para imprimir el HTML independiente (`reportStandaloneHtml`) sin descargar Chromium. El navegador se lanza una vez y se reutiliza.
- **Correo vía `mailto:`**: `src/lib/correo-informe.ts` arma asunto y mensaje (insight calculado al vuelo con `evaluarSecciones` y la misma priorización de `recomendacionesSeleccionadas` del informe). `mailto:` no admite adjuntos, así que el botón descarga el PDF y el asesor lo adjunta a mano.
