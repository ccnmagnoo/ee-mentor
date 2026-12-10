# SPEC — EE Mentor

Especificación funcional y técnica de **EE Mentor**, aplicación local para diagnosticar la eficiencia energética de MiPyMEs y generar informes técnicos. Este documento define *qué* debe hacer el sistema y qué reglas no deben romperse. Las notas de implementación están en `docs/ARQUITECTURA.md`, y el uso y la instalación en `README.md`.

> Fuente de verdad del dominio: `src/lib/schemas.ts`. Si este documento y el código no coinciden, manda el esquema. Actualiza este SPEC en el mismo cambio.

---

## 1. Propósito y alcance

### 1.1 Problema
Un mentor/consultor energético visita pequeñas empresas (cafeterías, restaurantes, hostales, minimarkets, etc.), evalúa su desempeño energético y entrega un informe con hallazgos y recomendaciones. Sin herramienta, cada informe se redacta a mano, los criterios cambian de un caso a otro y el conocimiento de casos anteriores no se reutiliza.

### 1.2 Objetivos
1. Registrar empresas y visitas técnicas con una **pauta estructurada** y repetible.
2. Evaluar **10 dimensiones** de 0 a 5 y obtener una clasificación objetiva.
3. Generar automáticamente un **informe Markdown** editable y exportable (MD / HTML / PDF).
4. Mantener **catálogos reutilizables** de hallazgos, recomendaciones y recursos.
5. Convertir los **casos históricos** (exportaciones HTML) en conocimiento revisable que alimenta los catálogos.
6. Analizar el potencial y el desempeño de **sistemas fotovoltaicos** (ERNC).

### 1.3 Usuarios
- **Mentor / asesor energético** (usuario principal y único): crea fichas, ejecuta visitas, cura catálogos y entrega informes.
- **Empresa beneficiaria** (destinatario): recibe el informe; no usa la aplicación.

### 1.4 Fuera de alcance (no-objetivos)
- Multiusuario, autenticación o roles. La app corre en local o en una red de confianza.
- Base de datos o servicios externos (el diseño deja abierta la migración a SQLite, sin implementarla).
- Medición en tiempo real, integración con medidores o facturas digitales.
- Cálculo de ingeniería detallado. Los resultados FV y de ahorro son **referenciales**.
- Framework cliente (React/Vue, etc.).

---

## 2. Glosario

| Término | Significado |
| --- | --- |
| Empresa | MiPyME diagnosticada. ID `EMP-NNN`. |
| Visita | Diagnóstico en una fecha dada. ID `VIS-NNN`, correlativo por empresa. |
| Sección / dimensión | Uno de los 10 ámbitos evaluados con puntaje 0–5. |
| Hallazgo | Problema u oportunidad detectada (catálogo `HAL-…`). |
| Recomendación | Medida propuesta (catálogo `REC-…`). |
| Recurso | Enlace o documento de apoyo (guías, programas, financiamiento). |
| Categoría / uso tecnológico | Clasificación común de hallazgos y recomendaciones (`iluminacion`, `refrigeracion`, `ernc`, …). |
| Energético | Fuente de energía: electricidad, GLP, gas natural, leña, diésel, biomasa, otro. |
| Fuente | Caso histórico importado (`FUE-…`) a la biblioteca. |
| Candidato | Hallazgo o recomendación extraída de una fuente, pendiente de revisión (`CAN-…`). |
| ERNC | Energías renovables no convencionales; en la práctica, fotovoltaica. |

---

## 3. Requisitos funcionales

### RF-1 Empresas
- RF-1.1 CRUD de la ficha: nombre (obligatorio, ≥ 2 caracteres), RUT, rubro, dirección, comuna, región (por defecto `Valparaíso`), contacto, teléfono, correo, trabajadores, superficie m², observaciones.
- RF-1.2 Georreferenciación opcional: `mapa_url` (solo `http(s)`), `latitud` (−90..90), `longitud` (−180..180), en WGS84 decimal. Si se informa una coordenada, la otra es obligatoria. La coma decimal se acepta.
- RF-1.3 Si se pega un enlace de Google Maps con coordenadas (`@lat,lng`, `?q=lat,lng`, `!3d…!4d…`), el formulario completa latitud y longitud cuando están vacías.
- RF-1.4 Si solo hay coordenadas, la app genera un enlace a Google Maps.
- RF-1.5 Bloque opcional `sistema_fotovoltaico`: estado (`en_evaluacion`, `planificado`, `en_instalacion`, `operativo`, `no_aplica`), proveedor, paneles, potencia kWp (considerada, mínima, máxima), fecha de instalación, tipo de conexión y almacenamiento kWh. Regla: `min ≤ considerada ≤ max` cuando se informan.
- RF-1.6 Búsqueda por nombre, RUT, rubro o comuna.
- RF-1.7 No hay borrado de empresas ni de visitas desde la aplicación. `.gitignore` reserva `data/empresas/.trash/` para una futura papelera.

### RF-2 Visitas
- RF-2.1 Una visita registra: fecha, asesor (obligatorio; por defecto `EE_ASSESSOR_NAME`), grado de consumo (`ligero`, `moderado`, `relevante`, `intensivo`), descripción del perfil, energéticos (consumo, unidad y costo), usos finales, equipos (cantidad, potencia W, horas/día, estado), evaluación fotovoltaica, 10 secciones, hallazgos, recomendaciones, acuerdos, próxima visita y observaciones.
- RF-2.2 Cada sección tiene `puntaje` (entero 0–5), `observaciones` y atributos propios (ver §4.3).
- RF-2.3 Los hallazgos de la visita referencian un ítem del catálogo y pueden llevar una `justificacion` propia. Las recomendaciones pueden sobrescribir la `prioridad` y agregar una `observacion`.
- RF-2.4 Una visita nueva **precarga** la configuración de la última visita de la empresa.
- RF-2.5 Crear o editar una visita **regenera** su informe.

### RF-3 Puntajes
- RF-3.1 El puntaje global es el promedio de las secciones con puntaje > 0. Las secciones en `0` se consideran **no evaluadas** y quedan fuera del promedio.
- RF-3.2 Clasificación:

| Rango | Clasificación |
| --- | --- |
| 0,0 – 1,5 | Crítico |
| 1,6 – 2,5 | Deficiente |
| 2,6 – 3,5 | Aceptable |
| 3,6 – 4,5 | Bueno |
| 4,6 – 5,0 | Destacado |

### RF-4 Informe
- RF-4.1 Markdown con frontmatter YAML. Campos mínimos: `title`, `tipo`, `empresa_id`, `empresa`, `rut`, `visita_id`, `fecha_visita`, `asesor`, `comuna`, `region`, `rubro`, `version`, `generado`, `puntaje_global`, `clasificacion`, `hallazgos` (conteo), `recomendaciones` (conteo) y `tags`. Además `latitud`/`longitud`/`mapa_url` cuando existen, y los bloques `fotovoltaica` y `ernc` cuando aplican.
- RF-4.2 Contenido: perfil energético, evaluación por sección, análisis de energías renovables (§RF-6), hallazgos agrupados por categoría, recomendaciones ordenadas por costo, plan de acción, recursos activos y anexos.
- RF-4.3 Se guarda en `informes/visita-NNN.md` y como copia en `informe.md` (última generada).
- RF-4.4 Se puede regenerar a mano desde la vista del informe (`POST …/regenerar`). **Regenerar sobrescribe** el Markdown: las ediciones manuales al archivo se pierden.
- RF-4.5 Exportación: Markdown descargable, HTML independiente imprimible (con `@media print`) PDF generado en el servidor (Microsoft Edge vía `playwright-core`) o mediante la impresión del navegador.
- RF-4.6 Envío por correo: desde el informe, descarga el PDF y abre un `mailto:` a `empresa.correo` con asunto y mensaje personalizado (insight breve calculado al vuelo, sin persistir). El adjunto se agrega a mano porque `mailto:` no admite archivos.
- RF-4.6 Los iconos de categoría o sección se muestran como emoji **junto** a la etiqueta escrita, nunca solos.

### RF-5 Catálogos
- RF-5.1 CRUD de hallazgos (código, título, categoría, descripción, justificación, impacto, energético, recomendación vinculada, tags, activo, origen).
- RF-5.2 CRUD de recomendaciones (código, título, categoría, descripción, beneficio, inversión, dificultad, prioridad, ahorro estimado, plazo, energético, hallazgos relacionados, tags, activo, origen).
- RF-5.3 CRUD de recursos (en `/catalogos?tab=recursos`). Solo los **activos** aparecen en los informes.
- RF-5.4 El ID se deriva del código. Si choca con uno existente, se agrega un sufijo numérico (nunca se sobrescribe).
- RF-5.5 Vinculación sugerida:
  - Al crear un hallazgo, se sugiere una recomendación según categoría y energético. Solo se autoselecciona si coincide la categoría.
  - En una recomendación, los hallazgos relacionados se eligen con un selector de búsqueda múltiple. Se preseleccionan los de la misma categoría, ordenados por coincidencia de energético.
  - En edición se respeta el vínculo guardado. Los botones **Usar sugerida / Usar sugeridos** aplican la sugerencia.
- RF-5.6 Los ítems inactivos no se ofrecen en los formularios de visita, pero se conservan y siguen apareciendo en los informes y visitas que ya los referencian.

### RF-6 Energías renovables (fotovoltaica)
- RF-6.1 Supuestos por visita: consumo mensual kWh, % de consumo diurno (por defecto 50), horas sol pico (0–12), performance ratio (por defecto 0,8), datos medidos (generación, autoconsumo, excedentes), precio kWh, precio de inyección y factor CO₂ (por defecto 0,4 kg/kWh).
- RF-6.2 Si el consumo o el precio vienen en `0`, se usan los del energético electricidad de la visita.
- RF-6.3 Fórmulas:
  - `generacion = potencia_kwp × horas_sol_pico × 30 × performance_ratio` (y su rango con kWp mín/máx)
  - `autoconsumo = medido` o `min(generacion, consumo × diurno%/100)`
  - `cobertura_total = autoconsumo / consumo`; `cobertura_diurna = autoconsumo / consumo_diurno`
  - `ahorro = autoconsumo × precio_kwh + excedentes × precio_inyeccion`
  - `co2_evitado = generacion × factor_co2`
  - performance ratio medido y rendimiento específico cuando hay medición
- RF-6.4 Los resultados **no se persisten**: se recalculan en cada lectura.
- RF-6.5 La sección **1.5 Análisis de energías renovables** aparece solo si existe un sistema FV registrado o si la visita incluye hallazgos o recomendaciones de categoría `ernc`. El informe muestra los supuestos utilizados.

### RF-7 Biblioteca de conocimiento
- RF-7.1 Importa los `.html` de `casos/` (o `EE_KNOWLEDGE_DIR`), omitiendo los `resumen*`. Se ejecuta por CLI (`npm run import:knowledge`) o desde `/biblioteca`.
- RF-7.2 Extrae las tablas cuyo título contenga "Hallazgo" o "Recomendaci" e infiere categoría, rubro, impacto e inversión por palabras clave.
- RF-7.3 **Redacta PII** (correos, teléfonos, RUT) antes de persistir.
- RF-7.4 Persiste la fuente como `FUE-<slug>.md` + `.toml` y deja un resumen JSON en `importaciones/`.
- RF-7.5 Hace *upsert* de los candidatos: conserva `estado` y `created_at` y acumula `origen`. Reimportar es **idempotente** respecto a la revisión ya hecha.
- RF-7.6 Revisión: aprobar crea un ítem de catálogo `KB-…` (hallazgo) o `REC-KB-…` (recomendación). Descartar lo marca y no crea nada.

### RF-8 Dashboard
- Cartera de empresas, actividad mensual de visitas, distribución por rubro y hallazgos/recomendaciones más frecuentes.

### RF-9 Autocompletado con IA (servidor MCP)
- RF-9.1 `mcp/server.ts` es un servidor MCP **stdio** (`npm run mcp`) para clientes como Claude Desktop o Claude Code. El razonamiento lo hace el cliente; el servidor solo expone herramientas deterministas y no usa API keys.
- RF-9.2 Herramientas de lectura: `pauta_visita` (JSON Schema de la visita, enums y escala de puntajes), `buscar_catalogo`, `casos_similares`, `listar_empresas` y `obtener_empresa`.
- RF-9.3 Herramientas de escritura: `validar_visita` (simulación sin escritura), `crear_empresa` (rechaza duplicados por nombre o RUT), `crear_visita_borrador` y `actualizar_visita_borrador`.
- RF-9.4 Toda visita escrita por el MCP se valida con `VisitaBodySchema` y debe referenciar **solo IDs de catálogo existentes y activos**. El servidor fuerza `estado = "borrador"` y `origen = "ia"`.
- RF-9.5 El MCP solo puede modificar visitas en `borrador`; no toca visitas finales ni catálogos.
- RF-9.6 Las secciones sin evidencia quedan en puntaje 0 (no evaluadas). No se inventan consumos, costos ni datos de contacto.
- RF-9.7 Revisión humana: la UI muestra el aviso «Borrador IA» y el informe incluye una advertencia de borrador. Guardar la visita desde el formulario la deja en `estado = "final"` y conserva `origen = "ia"`.
- RF-9.8 Prompt `autocompletar_informe(descripcion, empresa_id?)`: guía el flujo pauta → casos similares → catálogo → validar → crear borrador.

---

## 4. Modelo de datos

### 4.1 Disposición en disco (`EE_DATA_DIR`, por defecto `./data`)
```
data/
  empresas/<EMP-ID>/metadata.toml
  empresas/<EMP-ID>/visita-NNN.toml
  empresas/<EMP-ID>/informes/visita-NNN.md
  empresas/<EMP-ID>/informe.md              # copia del último informe
  catalogos/hallazgos/*.toml
  catalogos/recomendaciones/*.toml
  catalogos/recursos/*.toml
  biblioteca/fuentes/FUE-*.{md,toml}
  biblioteca/candidatos/CAN-*.toml
  biblioteca/importaciones/<timestamp>.json
casos/                                      # HTML históricos (EE_KNOWLEDGE_DIR)
```

### 4.2 Reglas comunes
- Todo archivo estructurado lleva `schema_version = 1`.
- Timestamps `created_at` / `updated_at` en ISO-8601 UTC; fechas de negocio en `AAAA-MM-DD`.
- Montos en CLP (enteros); números con formato `es-CL` en la interfaz.
- La escritura es **atómica** (archivo temporal + rename).
- Todo archivo leído se valida con Zod; los esquemas toleran valores de formulario HTML (strings vacíos, checkboxes ausentes).

### 4.3 Secciones evaluadas

| Clave | Etiqueta | Atributos propios |
| --- | --- | --- |
| `iluminacion` | Iluminación | tecnologia, estado, horas_uso_diarias |
| `refrigeracion` | Refrigeración | cantidad_equipos, antiguedad_anios, mantencion |
| `congelacion` | Congelación | cantidad_equipos, antiguedad_anios, estado |
| `climatizacion` | Climatización y A/C | tecnologia, mantenciones, control_temperatura |
| `acs` | Agua caliente sanitaria | tecnologia, fuente_energetica, horarios |
| `coccion` | Cocción | equipos_principales, combustible |
| `motores` | Motores y equipos productivos | tipo, estado, mantencion |
| `envolvente` | Envolvente e infiltraciones | ventanas, puertas, infiltraciones, aislacion |
| `gestion` | Gestión energética | nivel, monitoreo, responsable |
| `tarifas` | Tarifas y potencia | tarifa_actual, potencia_contratada_kw, factor_potencia |

### 4.4 Enumeraciones clave
Las listas autoritativas de categorías, energéticos, usos finales, impactos, prioridades, inversiones, dificultades, estados, rubros y categorías de recursos viven en `src/lib/schemas.ts`. Cualquier valor nuevo exige actualizar también `src/lib/iconografia.ts` (TypeScript obliga a cubrir todas las claves con `satisfies Record<…>`).

---

## 5. Interfaz y API

### 5.1 Páginas
| Ruta | Función |
| --- | --- |
| `/` | Dashboard |
| `/empresas`, `/empresas/nueva`, `/empresas/[id]`, `/empresas/[id]/editar` | Empresas |
| `/empresas/[id]/visitas/nueva`, `…/[visitaId]`, `…/[visitaId]/editar`, `…/[visitaId]/informe` | Visitas e informe |
| `/catalogos` (tabs hallazgos / recomendaciones / recursos) y sus `nuevo` / `[id]/editar` | Catálogos |
| `/biblioteca`, `/biblioteca/[id]` | Fuentes y candidatos |

### 5.2 Endpoints (`src/pages/api`)
- Reciben `FormData` (o JSON) y responden `{ ok, message, redirect?, data?, errors? }`.
- Los errores de validación devuelven **422** con `errors: [{ path, message }]`.
- Exportación: `GET /api/empresas/<id>/visitas/<visitaId>/markdown` y `…/html`; `POST …/regenerar`.

---

## 6. Requisitos no funcionales

| ID | Requisito |
| --- | --- |
| RNF-1 | **Local-first**: sin base de datos ni red externa. Los datos son archivos legibles y versionables con git. |
| RNF-2 | **Portabilidad**: TOML editable a mano; informes Markdown legibles sin la app. |
| RNF-3 | **Desacople**: páginas y endpoints acceden a datos solo mediante los repositorios de `src/lib/repositories.ts`. Cambiar a SQLite implica reemplazar las instancias, no tocar vistas. |
| RNF-4 | **Seguridad de formularios**: el middleware valida `Origin` contra el host real (con puerto). En producción se rechaza un POST de formulario sin `Origin`. `checkOrigin` de Astro está desactivado a propósito. |
| RNF-5 | **Privacidad**: el importador redacta PII. Los datos reales de clientes (`data/empresas`, `casos/`) son confidenciales. Los datos de demo usan empresas ficticias. |
| RNF-6 | **Idioma**: interfaz, informes, identificadores de dominio y mensajes en español (Chile). |
| RNF-7 | **Accesibilidad**: los iconos refuerzan el texto y nunca lo sustituyen. El informe imprime correctamente en A4. |
| RNF-8 | **TypeScript estricto** (`astro/tsconfigs/strict`); `npm run check` sin errores. |
| RNF-9 | **Ligereza**: el JS cliente es un único `src/scripts/app.ts` sin framework. |

---

## 7. Stack
Astro 5 (SSR, `@astrojs/node` standalone, puerto 4321) · TypeScript · Tailwind CSS v4 · Zod 4 · smol-toml · yaml · marked + sanitize-html.

---

## 8. Verificación / criterios de aceptación
- `npm run check`: sin errores de tipos.
- `npm run smoke`: todos los TOML de `data/` son válidos contra su estructura, los informes tienen frontmatter y secciones esperadas, y la importación de conocimiento funciona sobre una copia temporal.
- Manual: crear una empresa → visita → el informe se genera con el puntaje y la clasificación correctos, y se exporta a HTML imprimible.

---

## 9. Pendientes y riesgos conocidos
- No hay suite de tests unitarios; la cobertura se limita al smoke test y al type-check.
- Regenerar el informe pisa las ediciones manuales del Markdown (no hay merge ni bloqueo).
- `informe.md` duplica el último `informes/visita-NNN.md`, por lo que cada cambio aparece dos veces en los diffs.
- Los datos reales de clientes están versionados en el repositorio: verificar la visibilidad del remoto antes de compartirlo.
- La inferencia del importador se basa en palabras clave: los candidatos siempre requieren revisión humana.
- 22 ítems de catálogo `*-GEN` (agua, piscinas, lavandería, compresores, residuos, transporte) usan categorías que no existen en `CATEGORIAS`. El storage los descarta al leerlos, así que no aparecen en la app ni en el MCP.
- Con el MCP, los datos de clientes que leen las herramientas se envían al modelo de IA del cliente.
