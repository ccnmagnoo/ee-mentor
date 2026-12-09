# Guía de uso del MCP de EE Mentor

El servidor MCP permite que Claude (Claude Code o Claude Desktop) **autocomplete una visita en borrador** a partir de la descripción de un negocio o de tus notas de terreno. Claude elige hallazgos y recomendaciones del catálogo, se apoya en casos históricos similares, valida la visita y genera el informe. Después tú la revisas y la confirmas en la aplicación.

> La IA nunca entrega un informe final. Todo lo que crea queda como **Borrador IA** hasta que lo guardes desde la app.

---

## 1. Requisitos

- Node.js 20 o superior (probado con Node 24).
- Dependencias instaladas: `npm install` (incluye `@modelcontextprotocol/sdk` y `tsx`).
- Claude Code o Claude Desktop.
- Opcional: la app corriendo (`npm run dev`) para abrir los enlaces que devuelve Claude y revisar el borrador.

Para verificar que el servidor arranca:

```bash
npm run mcp
# → [ee-mentor-mcp] listo · datos en D:\Dev\ee-mentor\data
```

Queda esperando mensajes por stdin. Ciérralo con `Ctrl+C`. Normalmente no lo inicias tú: lo lanza el cliente.

---

## 2. Configuración

### Claude Code

El repositorio incluye `.mcp.json`, así que no hay que configurar nada:

1. Abre Claude Code en la carpeta del proyecto (`D:\Dev\ee-mentor`).
2. La primera vez, Claude Code pide aprobar el servidor **ee-mentor**. Acéptalo.
3. Comprueba que esté conectado con `/mcp`: debe aparecer `ee-mentor` con 9 herramientas.

### Claude Desktop

1. Abre *Configuración → Desarrollador → Editar configuración* (archivo `claude_desktop_config.json`).
2. Agrega el servidor con **rutas absolutas**:

   ```json
   {
     "mcpServers": {
       "ee-mentor": {
         "command": "npx",
         "args": ["tsx", "D:/Dev/ee-mentor/mcp/server.ts"],
         "env": {
           "EE_DATA_DIR": "D:/Dev/ee-mentor/data"
         }
       }
     }
   }
   ```

3. Reinicia Claude Desktop. En el menú de herramientas (ícono de enchufe o «+») debe aparecer **ee-mentor**.

> En Claude Desktop `EE_DATA_DIR` es necesario, porque el proceso no se inicia dentro de la carpeta del proyecto.

### Variables de entorno

| Variable | Uso | Default |
| --- | --- | --- |
| `EE_DATA_DIR` | Carpeta de datos que lee y escribe el MCP | `./data` |
| `EE_APP_URL` | Base de los enlaces que devuelve Claude | `http://localhost:4321` |
| `EE_ASSESSOR_NAME` | Asesor de la visita si la descripción no lo indica | `Consultor Energético` |

---

## 3. Uso

### Opción A: prompt guiado (recomendado)

- **Claude Code:** escribe `/` y elige `mcp__ee-mentor__autocompletar_informe`. Te pedirá:
  - `descripcion`: la descripción del negocio o tus notas.
  - `empresa_id` (opcional): por ejemplo `EMP-004`, si la empresa ya existe.
- **Claude Desktop:** en el menú «+», elige *Agregar desde ee-mentor → Autocompletar informe*.

### Opción B: lenguaje natural

Basta con pedirlo:

```
Autocompleta un informe en EE Mentor para este negocio:

Cafetería "Café Ejemplo" en Viña del Mar, 60 m², 4 trabajadores, abre de 8 a 20 h.
Tiene 2 vitrinas refrigeradas de unos 10 años sin mantención, una máquina de café
espresso encendida todo el día, horno a gas para masas y 3 calefactores eléctricos
en invierno. La iluminación es con tubos fluorescentes. Paga unos $180.000/mes de luz
(tarifa BT1) y $60.000 de gas licuado.
```

Para una empresa existente:

```
Usa la empresa EMP-004 y crea una nueva visita en borrador con estas notas de terreno: …
```

### Qué hace Claude

1. `pauta_visita`: lee el formato de la visita y la escala de puntajes.
2. `listar_empresas` / `crear_empresa`: busca la empresa y, si no existe, la crea.
3. `casos_similares`: revisa casos históricos del mismo rubro.
4. `buscar_catalogo`: busca hallazgos y recomendaciones por cada uso tecnológico mencionado.
5. `validar_visita`: valida y corrige hasta que no haya errores.
6. `crear_visita_borrador`: guarda la visita y genera el informe.

Al terminar, Claude entrega:
- el enlace a la visita (`http://localhost:4321/empresas/EMP-0XX/visitas/VIS-00X`),
- el puntaje global y su clasificación,
- los **supuestos que debes verificar en terreno**.

### Ajustar el borrador

Mientras la visita siga en borrador, puedes pedirle cambios a Claude:

```
En la visita VIS-001 de EMP-018 sube refrigeración a 3, quita el hallazgo de
iluminación y agrega que el horno se precalienta 1 hora antes de usarlo.
```

Claude usa `actualizar_visita_borrador` y regenera el informe.

---

## 4. Revisar y confirmar

1. Abre el enlace: la visita muestra el aviso **Borrador IA**.
2. Revisa en *Editar*:
   - **Puntajes**: las secciones sin información quedan en 0 (no evaluadas) y no cuentan en el promedio.
   - **Consumos y costos**: Claude no los inventa; complétalos si los tienes.
   - **Hallazgos y justificaciones**: confirma que correspondan a lo observado.
   - **Recomendaciones y prioridades**.
3. **Guarda** desde el formulario. La visita pasa a estado `final` y el informe se regenera sin la advertencia de borrador.

Desde ese momento Claude **ya no puede modificar** la visita. Los cambios posteriores los haces tú en la app.

---

## 5. Herramientas disponibles

| Herramienta | Tipo | Descripción |
| --- | --- | --- |
| `pauta_visita` | lectura | JSON Schema de la visita, enumeraciones, escala 0–5 y reglas |
| `buscar_catalogo` | lectura | Hallazgos y recomendaciones activos por categoría, energético o texto |
| `casos_similares` | lectura | Casos históricos (anonimizados) por rubro o palabra clave; con `id`, el caso completo |
| `listar_empresas` | lectura | Búsqueda por nombre, RUT, rubro o comuna |
| `obtener_empresa` | lectura | Ficha, visitas y última visita completa |
| `validar_visita` | simulación | Valida estructura e IDs y calcula el puntaje sin escribir nada |
| `crear_empresa` | escritura | Crea la ficha; rechaza duplicados por nombre o RUT |
| `crear_visita_borrador` | escritura | Crea la visita (borrador / IA) y genera el informe |
| `actualizar_visita_borrador` | escritura | Reemplaza una visita en borrador y regenera el informe |

**Límites:** el MCP no edita visitas finales, no modifica catálogos y no borra nada.

---

## 6. Buenas prácticas para la descripción

Mientras más concreta, mejor el borrador. Incluye cuando puedas:

- **Rubro, comuna, superficie, trabajadores y horario.**
- **Equipos**: tipo, cantidad, antigüedad, estado y horas de uso.
- **Energéticos**: electricidad, GLP, leña…, con su consumo o gasto mensual y la tarifa.
- **Iluminación**: tecnología (LED, fluorescente, halógena).
- **Climatización y ACS**: equipo, combustible y control de temperatura.
- **Envolvente**: ventanas, puertas, infiltraciones y aislación.
- **Gestión**: si hay un responsable, registros o metas.
- **Sistema fotovoltaico**: estado, kWp y proveedor, si aplica.

Lo que no menciones queda como no evaluado, lo cual es preferible a un puntaje inventado.

---

## 7. Probar sin tocar los datos reales

Usa una copia de `data/`:

```bash
cp -r data /tmp/data-prueba
EE_DATA_DIR=/tmp/data-prueba npm run dev      # app sobre la copia
```

En `.mcp.json` (o en la configuración de Claude Desktop), agrega `"env": { "EE_DATA_DIR": "/tmp/data-prueba" }` al servidor.

Para probar las herramientas a mano, sin Claude, usa el inspector:

```bash
npx @modelcontextprotocol/inspector npx tsx mcp/server.ts
```

---

## 8. Solución de problemas

| Síntoma | Causa probable / solución |
| --- | --- |
| `ee-mentor` no aparece o figura como *failed* en `/mcp` | Corre `npm install`. Prueba `npm run mcp` en una terminal para ver el error. |
| Claude Desktop no lo carga | Revisa que las rutas sean absolutas y que `npx` esté en el PATH. Los logs están en `%APPDATA%\Claude\logs\mcp-server-ee-mentor.log`. |
| «… no existe o está inactivo en el catálogo» | Claude usó un ID inventado. Pídele usar `buscar_catalogo`; normalmente se corrige solo al validar. |
| «Ya existe una empresa con ese nombre o RUT» | Es lo esperado: usa el `EMP-…` devuelto. |
| «La visita ya fue revisada (estado final)» | La visita ya se confirmó en la app; edítala desde allí. |
| El enlace no abre | La app no está corriendo (`npm run dev`) o usa otro puerto (ajusta `EE_APP_URL`). |
| Mensajes `[storage] Datos inválidos en …-GEN.toml` en los logs | Ítems de catálogo con categorías inexistentes (pendiente conocido). No afectan el funcionamiento. |

---

## 9. Privacidad

Lo que leen las herramientas (fichas de empresas, visitas, casos históricos) se envía al modelo de IA del cliente. Los casos históricos ya están anonimizados (sin correos, teléfonos ni RUT), pero las fichas de empresas no. Evita incluir datos personales innecesarios en la descripción.
