# EE Mentor

Aplicación de diagnóstico y generación de informes de eficiencia energética para MiPyMEs. Permite mantener la ficha de cada empresa, registrar visitas técnicas con una pauta estructurada, evaluar 10 dimensiones de desempeño energético y generar automáticamente un informe Markdown editable y exportable a HTML/PDF.

Todo el contenido vive en archivos locales (TOML + Markdown), sin base de datos ni servicios externos.

## Funcionalidades

- **Empresas**: ficha con RUT, rubro, ubicación, georreferenciación (enlace de mapa y coordenadas), sistema fotovoltaico, contacto, superficie, trabajadores y observaciones.
- **Visitas**: perfil energético, energéticos y costos, equipos, evaluación fotovoltaica, 10 secciones evaluadas de 0 a 5, hallazgos con evidencia, recomendaciones, acuerdos y próxima visita.
- **Puntajes**: promedio por sección y global con clasificación automática:
  - `0 – 1,5` Crítico · `1,6 – 2,5` Deficiente · `2,6 – 3,5` Aceptable · `3,6 – 4,5` Bueno · `4,6 – 5` Destacado
- **Informe automático** en Markdown con frontmatter YAML: perfil, evaluación, análisis de energías renovables, hallazgos agrupados, recomendaciones por costo, plan de acción, recursos y anexos.
- **Catálogos editables** de hallazgos, recomendaciones y recursos, con impacto, inversión, dificultad, prioridad, ahorro estimado y plazo. Los recursos de apoyo se crean y editan en `/catalogos?tab=recursos`; solo los activos se incluyen en los informes.
- **Biblioteca de conocimiento**: importa los casos históricos en HTML, extrae hallazgos/recomendaciones, redacta datos personales y genera candidatos revisables que se aprueban hacia el catálogo.
- **Dashboard** con cartera, actividad mensual, rubros y hallazgos/recomendaciones más frecuentes.
- **Búsqueda** de empresas por nombre, RUT, rubro o comuna y filtros en catálogos.
- **Reutilización**: una nueva visita precarga la configuración de la última visita de la empresa.
- **Exportación**: Markdown descargable, HTML imprimible independiente, PDF generado en el servidor y botón **Enviar por correo**.

## Stack

- [Astro 5](https://astro.build/) con SSR (`@astrojs/node` standalone)
- TypeScript estricto
- Tailwind CSS v4
- Zod 4 para validación de formularios y archivos
- `smol-toml` para persistencia estructurada
- `marked` + `sanitize-html` para renderizar los informes

## Inicio rápido

```bash
npm install
npm run seed:catalogs   # catálogos base (hallazgos, recomendaciones, recursos)
npm run seed:demo       # empresas y visitas de ejemplo (opcional)
npm run dev             # http://localhost:4321
```

Para producción:

```bash
npm run build
npm start
```

### Variables de entorno

Copia `.env.example` a `.env` si necesitas rutas o nombres personalizados:

| Variable | Descripción | Default |
| --- | --- | --- |
| `EE_DATA_DIR` | Directorio raíz de datos | `./data` |
| `EE_KNOWLEDGE_DIR` | Carpeta con los HTML históricos | `./casos` |
| `EE_ASSESSOR_NAME` | Asesor propuesto en nuevas visitas | `Consultor Energético` |

## Estructura del proyecto

```
src/
  components/
    catalogos/      Formulario compartido de hallazgos y recomendaciones
    empresas/       Formulario de empresa
    ui/             Primitivas visuales (badges, cards, header, iconos…)
    visitas/        Pauta de visita y tarjetas de sección
  layouts/
    Layout.astro    Shell con navegación y estilos globales
  lib/
    config.ts       Rutas de datos, formato de fechas/montos y defaults
    schemas.ts      Esquemas Zod y enumeraciones del dominio (fuente única de tipos)
    form.ts         FormData → objeto anidado y selección de hallazgos/recomendaciones
    catalog-form.ts FormData de catálogos
    scoring.ts      Promedios y clasificación 0–5
    report.ts       Generador del informe Markdown
    markdown.ts     Render, frontmatter y HTML imprimible
    knowledge-import.mjs  Extracción de casos HTML y candidatos
    repositories.ts Punto único de acceso a datos (swap a SQLite)
    storage/        Implementaciones de archivos (empresas, catálogos, informes, conocimiento)
    services/       Analítica del dashboard y generación de informes
  pages/
    index.astro                      Dashboard
    empresas/…                       Listado, ficha, edición y visitas
    catalogos/…                      Catálogos y formularios
    biblioteca/…                     Fuentes y candidatos de conocimiento
    api/…                            Endpoints JSON para formularios
  scripts/app.ts    Comportamiento cliente: formularios, filas dinámicas, filtros, print
data/
  empresas/<EMP-ID>/metadata.toml
  empresas/<EMP-ID>/visita-NNN.toml
  empresas/<EMP-ID>/informes/visita-NNN.md
  catalogos/{hallazgos,recomendaciones,recursos}/*.toml
  biblioteca/{fuentes,candidatos,importaciones}/
casos/              HTML históricos usados por la importación
scripts/            Semillas, importación y smoke test
```

## Modelo de datos

### Empresa — `data/empresas/EMP-001/metadata.toml`

```toml
schema_version = 1
id = "EMP-001"
nombre = "Café Aurora"
rut = "76.482.193-5"
rubro = "Cafetería"
direccion = "Av. Valparaíso 1250, local 4"
comuna = "Viña del Mar"
region = "Valparaíso"
latitud = -33.0245
longitud = -71.5518
mapa_url = "https://maps.app.goo.gl/..."
trabajadores = 5
superficie_m2 = 72
created_at = "2026-06-10T10:00:00.000Z"
updated_at = "2026-06-10T10:00:00.000Z"

[sistema_fotovoltaico]
estado = "planificado"
proveedor = "Solari Energía"
paneles = 18
potencia_kwp = 11
potencia_kwp_min = 10
potencia_kwp_max = 12
fecha_instalacion = "2026-11-30"
tipo_conexion = "autoconsumo"
almacenamiento_kwh = 0
observaciones = "Instalación programada para finales de noviembre de 2026."
```

`mapa_url`, `latitud` y `longitud` son opcionales. Las coordenadas se expresan en grados decimales (WGS84) y se validan entre -90/90 y -180/180. Si solo se registran coordenadas, la aplicación genera un enlace a Google Maps; ambos datos quedan disponibles en el frontmatter del informe para georreferenciación posterior. Al pegar un enlace de Google Maps que contenga coordenadas (`@lat,lng`, `?q=lat,lng` o `!3d…!4d…`), el formulario completa latitud y longitud si están vacías.

### Visita — `data/empresas/EMP-001/visita-001.toml`

Incluye `fecha`, `asesor`, `grado_consumo`, `descripcion_perfil`, `energeticos[]`, `usos_finales[]`, `equipos[]`, `evaluacion_fotovoltaica`, `secciones` (con `puntaje`, `observaciones` y atributos propios de cada dimensión), `hallazgos[]`, `recomendaciones[]`, `acuerdos[]` y `proxima_visita`.

```toml
[evaluacion_fotovoltaica]
consumo_mensual_kwh = 6550
consumo_diurno_pct = 50
horas_sol_pico = 5.0
performance_ratio = 0.8
generacion_medida_kwh = 0
autoconsumo_medido_kwh = 0
excedentes_medidos_kwh = 0
precio_kwh = 458
precio_inyeccion_kwh = 0
factor_co2_kg_kwh = 0.4
```

Si `consumo_mensual_kwh` o `precio_kwh` se dejan en `0`, la evaluación usa el consumo y el costo del energético electricidad de la visita.

### Informe — `data/empresas/EMP-001/informes/visita-001.md`

Markdown con frontmatter YAML (`empresa`, `visita`, `fecha`, `puntaje_global`, `clasificacion`, `hallazgos`, `recomendaciones`, `version`). Se regenera al crear/editar la visita o manualmente desde la vista del informe.

### Catálogos — `data/catalogos/*/*.toml`

Cada ítem tiene `codigo`, `titulo`, `categoria`, `descripcion`, `activo`, `origen` y los atributos propios del tipo. Los IDs se derivan del código (`HAL-…`, `REC-…`) y se evita sobrescribir con sufijos numéricos.

Al crear un hallazgo, la recomendación vinculada se sugiere y preselecciona combinando el tipo de uso tecnológico (`categoria`) y el energético; solo se autoselecciona cuando coincide el uso tecnológico. En edición se conserva el vínculo existente y el botón **Usar sugerida** permite aplicar la nueva sugerencia.

En el formulario de recomendaciones, los hallazgos relacionados se eligen con un selector de búsqueda múltiple. Se sugieren y preseleccionan los hallazgos del mismo tipo de uso tecnológico, ordenados por coincidencia de energético; en edición se respeta la selección guardada y el botón **Usar sugeridos** aplica la sugerencia.

## Análisis de energías renovables

La ficha de empresa puede registrar un sistema fotovoltaico planificado u operativo. La visita captura los supuestos y, cuando existan, los datos medidos. La evaluación fotovoltaica se calcula con:

- Generación estimada: `potencia_kwp × horas_sol_pico × 30 × performance_ratio`.
- Generación mínima y máxima usando el rango de potencia.
- Autoconsumo: dato medido o `min(generación, consumo_diurno)`.
- Cobertura de la demanda total y de la demanda diurna.
- Excedentes, ahorro económico y CO₂ evitado.
- Performance ratio medido y rendimiento específico.

La sección **1.5 Análisis de energías renovables** del informe aparece cuando existe un sistema fotovoltaico registrado o cuando la visita incluye hallazgos o recomendaciones de la categoría ERNC. En ese caso reúne el estado actual, la evaluación fotovoltaica, las oportunidades ERNC seleccionadas en el catálogo y los indicadores de seguimiento. Los resultados son referenciales y el informe muestra los supuestos utilizados.

## Iconografía

Los usos tecnológicos, las dimensiones de evaluación y los usos finales tienen iconos SVG en la interfaz y emojis equivalentes en los informes Markdown. El mapeo vive en `src/lib/iconografia.ts` y siempre acompaña al texto de la categoría, por lo que el icono es un refuerzo visual y no la única fuente de información. Se usa en catálogos, formularios de visita, fichas, biblioteca, dashboard y reportes.

## Biblioteca de conocimiento

1. Coloca los HTML exportados de las mentorías en `casos/` (o `EE_KNOWLEDGE_DIR`).
2. Ejecuta `npm run import:knowledge` o usa **Importar documentos** en `/biblioteca`.
3. El importador:
   - detecta tablas de hallazgos y recomendaciones,
   - infiere categoría, rubro, impacto e inversión,
   - redacta correos, teléfonos y RUT del texto,
   - guarda la fuente en Markdown + TOML,
   - crea/actualiza candidatos sin perder el estado de revisión previo.
4. En `/biblioteca` revisa cada candidato y apruébalo o descártalo. Al aprobar se crea un ítem `KB-…` / `REC-KB-…` en el catálogo.

## Autocompletado con IA (MCP)

`mcp/server.ts` expone EE Mentor como servidor MCP para que Claude genere una **visita en borrador** a partir de la descripción de un negocio. La IA elige hallazgos y recomendaciones del catálogo y se apoya en casos históricos similares.

- **Claude Code**: el proyecto incluye `.mcp.json`. Al abrir Claude Code en la carpeta, aprueba el servidor `ee-mentor`.
- **Claude Desktop**: agrega a `claude_desktop_config.json`:

  ```json
  {
    "mcpServers": {
      "ee-mentor": {
        "command": "npx",
        "args": ["tsx", "D:/Dev/ee-mentor/mcp/server.ts"],
        "env": { "EE_DATA_DIR": "D:/Dev/ee-mentor/data" }
      }
    }
  }
  ```

Uso: invoca el prompt **autocompletar_informe** o pide «autocompleta un informe para: …». La visita queda marcada como **Borrador IA**. Revísala en la app y guárdala desde *Editar* para confirmarla. Las secciones sin evidencia quedan como no evaluadas.

Herramientas: `pauta_visita`, `buscar_catalogo`, `casos_similares`, `listar_empresas`, `obtener_empresa`, `validar_visita`, `crear_empresa`, `crear_visita_borrador` y `actualizar_visita_borrador`.

> **Privacidad:** los datos que leen las herramientas (fichas, visitas, casos) se envían al modelo de IA del cliente MCP.

Guía completa (configuración, ejemplos, revisión y solución de problemas): [`docs/MCP.md`](docs/MCP.md).

## Exportación y PDF

- **Markdown**: `/api/empresas/<id>/visitas/<visitaId>/markdown`
- **HTML independiente**: `/api/empresas/<id>/visitas/<visitaId>/html`
- **PDF**: `/api/empresas/<id>/visitas/<visitaId>/pdf`. Se genera con el **Microsoft Edge** instalado en el sistema (`playwright-core`, sin descargar navegadores). Si Edge no está disponible, usa **Imprimir** → “Guardar como PDF”.
- **Enviar por correo**: en la vista del informe, descarga el PDF y abre un `mailto:` dirigido al correo de la empresa, con asunto y un mensaje personalizado (saludo al contacto, clasificación, brecha principal y primera acción recomendada). `mailto:` no admite adjuntos: arrastra el PDF descargado al correo.

## Preparado para SQLite

Las vistas y servicios dependen de interfaces (`EmpresaRepository`, `VisitaRepository`, `CatalogoRepository`, `InformeRepository`, `ConocimientoRepository`) instanciadas en `src/lib/repositories.ts`. Para migrar, implementa esas interfaces sobre SQLite y reemplaza las instancias; el resto de la aplicación no cambia.

## Scripts

| Comando | Acción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` / `npm start` | Build y servidor standalone |
| `npm run check` | Type-check de Astro/TypeScript |
| `npm run seed:catalogs` | Carga/actualiza catálogos base |
| `npm run seed:demo` | Carga empresas y visitas de ejemplo |
| `npm run import:knowledge` | Importa casos HTML a la biblioteca |
| `npm run smoke` | Valida TOML, render de informes y flujo de importación |
| `npm run mcp` | Servidor MCP (stdio) para autocompletar visitas con IA |

> Los datos de ejemplo usan empresas ficticias para no exponer información real.
