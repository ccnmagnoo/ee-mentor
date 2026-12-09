# CLAUDE.md

Guía para trabajar en **EE Mentor**: una app Astro SSR local que diagnostica la eficiencia energética de MiPyMEs y genera informes Markdown. Todo el estado vive en archivos (TOML + Markdown) dentro de `data/`; no hay base de datos.

- Qué hace y sus reglas: `SPEC.md`
- Capas y decisiones técnicas: `docs/ARQUITECTURA.md`
- Instalación y uso: `README.md`

## Comandos

```bash
npm run dev              # http://localhost:4321
npm run check            # type-check (astro check) — correr tras cambios en src/
npm run smoke            # valida TOML de data/, informes e importación — correr tras cambios de esquema o report.ts
npm run build && npm start
npm run seed:catalogs    # (re)carga catálogos base — sobrescribe ítems base
npm run seed:demo        # empresas ficticias de ejemplo
npm run import:knowledge # casos/*.html → data/biblioteca
npm run mcp              # servidor MCP stdio (tsx mcp/server.ts), registrado en .mcp.json
```

## Servidor MCP (`mcp/`)

Guía de uso para el asesor: `docs/MCP.md`.

- `mcp/server.ts` reutiliza `src/lib` directamente (repositorios, esquemas, `construirInforme`). Por eso `src/lib` no debe importar módulos `astro:*` ni alias `@/`.
- **stdout es el canal del protocolo**: nada de `console.log` en `mcp/` ni en el código que este carga; usa `console.error`.
- La validación de visitas de IA vive en `mcp/validacion.ts` (Zod + IDs de catálogo activos). Las escrituras siempre quedan con `estado = "borrador"` y `origen = "ia"`.
- Para probar sin tocar datos reales, usa `EE_DATA_DIR` con una copia de `data/` o `npx @modelcontextprotocol/inspector npx tsx mcp/server.ts`.

Existen `package-lock.json` y `bun.lock`; los scripts documentados usan `npm`. No hay tests unitarios: la verificación es `check` + `smoke`.

## Reglas del código

- **`src/lib/schemas.ts` es la fuente única del dominio** (enums, Zod, tipos inferidos). Un campo nuevo empieza ahí y luego pasa por los parsers de formulario (`form.ts` / `catalog-form.ts`), los componentes de formulario, `report.ts` y, si aplica, `seed-*.mjs` y `smoke-test.mjs`.
- Un valor nuevo de enum (categoría, sección, uso final…) requiere su entrada en `src/lib/iconografia.ts`; `satisfies Record<…>` hace fallar el type-check si falta.
- Páginas y endpoints acceden a datos **solo** mediante `src/lib/repositories.ts`. Nunca uses `fs` directo en `src/pages`. La escritura pasa por `storage/fs-utils.ts` (atómica: tmp + rename).
- Los endpoints responden `{ ok, message, redirect?, data?, errors? }` con los helpers de `src/lib/http.ts`; las validaciones fallidas devuelven 422 (`zodErrorResponse`).
- Los esquemas deben tolerar formularios HTML: strings vacíos → default/undefined, checkboxes ausentes → false. Sigue los primitivos existentes (`str`, `num`, `int`, `bool`, `optionalNumber`).
- Los cálculos derivados (puntajes en `scoring.ts`, fotovoltaica en `fotovoltaica.ts`) **no se persisten**: se recalculan al leer.
- Puntaje global: promedio de las secciones con puntaje > 0 (0 = no evaluada). Cortes 1,5 / 2,5 / 3,5 / 4,5.
- JS cliente: solo `src/scripts/app.ts`, sin framework. Estilos: Tailwind v4 + `src/styles/global.css`.
- `src/lib/knowledge-import.mjs` es JS plano (con `.d.mts`) porque también lo ejecutan los scripts CLI. Mantenlo sin dependencias de Astro.
- No reactives `security.checkOrigin` en `astro.config.mjs`: el middleware (`src/middleware.ts`) lo reemplaza a propósito por un problema de puerto con el adapter Node.
- Idioma: identificadores de dominio, UI, mensajes y comentarios en **español**. Formato `es-CL` (fechas, CLP) mediante los helpers de `src/lib/config.ts`.

## Datos (`data/`)

- `empresas/<EMP-NNN>/metadata.toml`, `visita-NNN.toml`, `informes/visita-NNN.md` e `informe.md` (copia del último informe; siempre cambian juntos).
- Las visitas tienen `estado` (`borrador` | `final`) y `origen` (`manual` | `ia`). Guardar desde la UI confirma la visita como `final`.
- **Los informes son generados.** Para cambiar un informe, edita el `visita-NNN.toml` o el catálogo y regenera (desde la UI o `POST /api/empresas/<id>/visitas/<visitaId>/regenerar`). Editar a mano el `.md` se pierde en la siguiente regeneración.
- Para cambiar la estructura o la redacción de **todos** los informes, edita `src/lib/report.ts`.
- IDs de catálogo derivados del código (`HAL-…`, `REC-…`). Los aprobados desde la biblioteca usan `KB-…` / `REC-KB-…`. No renombres IDs referenciados por visitas.
- Al editar TOML a mano, conserva `schema_version = 1` y corre `npm run smoke`.

## Privacidad

`data/empresas/` y `casos/` contienen **datos reales de clientes** (nombres, contactos, consumos). No los copies a servicios externos, issues ni ejemplos. Usa `seed:demo` o datos ficticios para pruebas y documentación.

## Git

- Commits cortos, en inglés o español, como el historial (`update <Empresa> report`, `rubro update`).
- Los cambios de datos de un cliente van en commits separados de los cambios de código.
