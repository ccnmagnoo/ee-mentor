---
title: Informe técnico de eficiencia energética — Restaurant Neptuno
tipo: informe_diagnostico_energetico
empresa_id: EMP-005
empresa: Restaurant Neptuno
rut: ""
visita_id: VIS-001
fecha_visita: 2026-11-03
asesor: Carlos Campos
comuna: Hanga Roa
region: Valparaíso
rubro: Restaurante
version: 1
estado: final
origen: manual
generado: 2026-12-11T14:33:30.555Z
puntaje_global: 2.6
clasificacion: Aceptable
hallazgos: 15
recomendaciones: 20
tags:
  - eficiencia-energetica
  - restaurante
latitud: -27.1524789
longitud: -109.4395382
mapa_url: https://www.google.com/maps/place/Neptuno+Sunset+Restaurant/@-27.1524789,-109.4395382,228m/data=!3m1!1e3!4m6!3m5!1s0x9947fb00594bc469:0x137f80dde6c0c6ce!8m2!3d-27.1526886!4d-109.4399246!16s%2Fg%2F11ggngtgyv?entry=tts&g_ep=EgoyMDI2MTEwMS4wIOC7DCoASAFQAw%3D%3D&skid=be495d96-1fee-41c6-a8b0-03df898bf56d
fotovoltaica:
  estado: operativo
  proveedor: n/i
  paneles: 4
  potencia_kwp: 2
  potencia_kwp_min: 2
  potencia_kwp_max: 2
  generacion_kwh_mes: 24
  generacion_medida: true
  autoconsumo_pct: 100
  cobertura_demanda_pct: 28.3
  ahorro_mensual_clp: 139491
  co2_evitado_kg_mes: 19
ernc:
  hallazgos:
    - ERNC-02-GEN
  recomendaciones:
    - REC-ERNC-02-GEN
---

# Informe Técnico de Eficiencia Energética

## Restaurant Neptuno

**Visita:** VIS-001 · **Fecha:** 03 de noviembre de 2026 · **Asesor:** Carlos Campos

Rubro: Restaurante · Comuna: Hanga Roa · Región: Valparaíso · Superficie: 100 m² · Trabajadores: 7

**Coordenadas:** -27.15248, -109.43954 (WGS84) · **Ubicación:** [Ver en mapa](https://www.google.com/maps/place/Neptuno+Sunset+Restaurant/@-27.1524789,-109.4395382,228m/data=!3m1!1e3!4m6!3m5!1s0x9947fb00594bc469:0x137f80dde6c0c6ce!8m2!3d-27.1526886!4d-109.4399246!16s%2Fg%2F11ggngtgyv?entry=tts&g_ep=EgoyMDI2MTEwMS4wIOC7DCoASAFQAw%3D%3D&skid=be495d96-1fee-41c6-a8b0-03df898bf56d)

---

## Resumen ejecutivo

El presente informe resume el diagnóstico energético realizado a **Restaurant Neptuno** el 03 de noviembre de 2026. La evaluación abarca 5 de 10 dimensiones del desempeño energético y entrega una hoja de ruta priorizada para reducir consumos y costos operacionales.

El **puntaje global de desempeño es 2.6/5**, clasificado como **Aceptable**. Cumple lo básico, pero persisten oportunidades de optimización.

El establecimiento cuenta con un sistema fotovoltaico de 2 kWp. La generación medida de **24 kWh/mes** cubre aproximadamente el **28.3%** de la demanda eléctrica mensual, con un autoconsumo del **100.0%**.

En materia de energías renovables, la visita registra **1 hallazgo** y **1 recomendación**, detallados en la sección 1.5.

Se identificaron **15 hallazgos** y **20 recomendaciones** de mejora. De ellos, 5 hallazgos presentan impacto alto o crítico y deberían abordarse en el corto plazo.

Un total de **17 medidas son de bajo costo** y pueden implementarse principalmente mediante ajustes operacionales, mantención y capacitación, sin comprometer inversiones relevantes.

Las acciones prioritarias sugeridas son: **Ajuste de setpoints y control de temperaturas**; **Control automático de iluminación exterior y de fachada**; **Descongelación y control de escarcha**.

Las estimaciones de ahorro incluidas son referenciales, no son aditivas entre sí y deben validarse con mediciones y cotizaciones antes de su implementación.

## 1. Perfil energético

### 1.1 Contexto del negocio

La empresa presenta una demanda energética asociada principalmente a procesos de elaboración gastronómica, conservación de alimentos, iluminación y servicios complementarios para la atención de clientes, los cuales vienen generalmente agrupados mediante operadores y paquetes turísticos. Debido a los sucesivos cambios de ubicación que ha experimentado el establecimiento a lo largo de su historia han requerido la adaptación e implementación reiterada de instalaciones eléctricas y equipamiento, generando desafíos permanentes en materia de infraestructura energética, pero también oportunidades para incorporar mejoras tecnológicas orientadas a la reducción de costos operacionales y al uso eficiente de la energía.

El comportamiento energético del restaurante presenta una marcada variabilidad estacional, estrechamente relacionada con las fluctuaciones de la actividad turística en Rapa Nui y con las condiciones climáticas propias de la isla. El establecimiento opera bajo un modelo de negocio mixto, funcionando como restaurante durante el día y como bar durante la tarde y primeras horas de la noche, aprovechando su privilegiada ubicación costera y el atractivo paisajístico de su entorno. Su horario de atención se extiende entre las 10:00 y las 23:00 horas, brindando servicios tanto a clientes individuales bajo modalidad de carta como a grupos organizados por agencias de turismo nacionales e internacionales. La capacidad máxima de atención alcanza aproximadamente 50 comensales.

En el ámbito de la producción gastronómica, la energía térmica utilizada para la preparación de alimentos proviene principalmente de Gas Licuado de Petróleo (GLP). El establecimiento dispone de cuatro cocinas industriales con quemadores a gas y una grilla de cocción, equipamiento que concentra gran parte de los requerimientos energéticos asociados a la operación culinaria. Actualmente no cuenta con sistemas de aprovechamiento solar térmico para la producción de agua caliente sanitaria o apoyo a procesos productivos, situación que se encuentra condicionada por la naturaleza arrendada del inmueble, lo que limita la realización de inversiones permanentes o de difícil traslado.

En cuanto al suministro eléctrico, el restaurante ha incorporado una solución fotovoltaica aislada (off-grid), destinada principalmente a abastecer sistemas de iluminación. Esta instalación cuenta con almacenamiento mediante baterías, permitiendo una autonomía cercana a cuatro horas y contribuyendo a disminuir parcialmente la dependencia de la red eléctrica convencional durante determinados periodos de operación.

La refrigeración constituye uno de los principales centros de consumo eléctrico del establecimiento, dada la necesidad de mantener condiciones adecuadas de conservación para alimentos y bebidas. La infraestructura disponible contempla cuatro congeladores horizontales destinados al almacenamiento de carnes, pescados, mariscos y vegetales; una cámara de congelación de pequeña capacidad orientada a la producción y almacenamiento de hielo; dos congeladores verticales para frutas en porciones y postres; además de cinco equipos tipo visi cooler, utilizados para la conservación de vinos, bebidas, alimentos frescos y otros insumos gastronómicos.

Respecto de la iluminación, el restaurante ha realizado una transición completa hacia tecnología LED, medida que contribuye significativamente a la reducción del consumo eléctrico. Esta estrategia se complementa con un amplio aprovechamiento de la iluminación natural, favorecido por el diseño arquitectónico del local y su orientación. Como resultado, gran parte de la jornada diurna puede desarrollarse con un uso mínimo de iluminación artificial.

Las características constructivas del establecimiento también aportan a la eficiencia energética. El recinto cuenta con cerramientos de PVC flexible que, durante la temporada invernal, son protegidos mediante tablillas para reducir pérdidas térmicas y mejorar el confort interior. En los meses de verano estas protecciones son retiradas o permanecen abiertas, favoreciendo la ventilación natural, la integración con el entorno costero y la disminución de requerimientos de climatización artificial.

Complementariamente, el Restaurant Neptuno mantiene una política de mantenimiento preventivo consolidada. Anualmente, durante el mes de mayo, se ejecuta una revisión integral de sus instalaciones y equipos, considerando actividades de limpieza, mantenimiento correctivo menor y reemplazo de componentes cuando resulta necesario. Estas labores son desarrolladas por un técnico mantenedor que presta servicios de forma continua desde el año 2015, lo que ha permitido conservar adecuados niveles de desempeño operacional y evitar pérdidas energéticas derivadas de fallas o deterioro de los equipos.

### 1.2 Energéticos utilizados

| Energético | Consumo declarado | Costo mensual | Observación |
| --- | ---: | ---: | --- |
| Electricidad | 1.061 kWh/mes | $407.000 | con boleta |
| GLP | 8 Balones 45kg / mes | $1.000.000 | en temporada baja se consumen 3 a 4 balones por mes |

**Principales usos finales:** 💡 Iluminación, 🧊 Refrigeración y congelación, 🔥 Cocción, 💧 Agua caliente sanitaria.

**Observaciones de la empresa:** Restaurant Neptuno es una micro y pequeña empresa turística ubicada en el borde costero de la comuna de Hanga Roa, dedicada a la prestación de servicios de alimentación y bar en un entorno privilegiado de borde costero. Su propuesta gastronómica está orientada tanto a visitantes nacionales e internacionales como a operadores turísticos, manteniendo una estrecha vinculación con agencias de turismo locales y extranjeras que derivan clientes de manera permanente. A lo largo de su trayectoria, el negocio ha demostrado una importante capacidad de adaptación y resiliencia. Uno de los principales desafíos que ha enfrentado ha sido la necesidad de trasladar sus operaciones en múltiples ocasiones, donde a la fecha, ya ha experimentado ocho reubicaciones, situación que ha implicado una permanente re habilitación de las instalaciones en cada oportunidad, incluyendo adecuaciones de infraestructura, equipamiento y sistemas energéticos. Esta condición ha generado costos significativos y una constante necesidad de ajustar consumos y requerimientos eléctricos para mantener la continuidad operacional. Durante la pandemia de COVID-19, el restaurante debió suspender temporalmente sus actividades debido a la caída total de ingresos asociada a la paralización del turismo, principal motor económico de la isla. Pese a este escenario adverso, la empresa logró retomar sus operaciones y actualmente continúa desarrollando sus actividades, enfrentando además costos fijos relevantes, entre ellos un gasto mensual de aproximadamente $1.500.000 en arriendo.

### 1.3 Equipos y procesos observados

| Equipo | Cantidad | Potencia | Uso diario | Estado | Observación |
| --- | ---: | ---: | ---: | --- | --- |
| Luminarias LED | 18 | 9 W | 12 h/día | regular | no hay iluminación normalizada por zonas |
| Congeladores horizontales | 4 | 250 W | 24 h/día | bueno | cuentan con mantenimiento no documentado. |
| visi cooler | 5 | 350 W | 24 h/día | regular | utilización para insumos y bodega, no vitrina |
| cocina industrial | 1 | 6.000 W | 12 h/día | regular | 6KW Térmico, cuenta con mantenimiento semestral de limpieza de quemadores |

### 1.4 Evaluación energética global

| Dimensión | Puntaje | Clasificación |
| --- | :---: | --- |
| 💡 Iluminación | 3/5 | Aceptable |
| 🧊 Refrigeración | 2/5 | Deficiente |
| ❄️ Congelación | 3/5 | Aceptable |
| 🌡️ Climatización y A/C | No evaluado | No evaluado |
| 💧 Agua caliente sanitaria | No evaluado | No evaluado |
| 🔥 Cocción | No evaluado | No evaluado |
| ⚙️ Motores y equipos productivos | No evaluado | No evaluado |
| 🏠 Envolvente e infiltraciones | No evaluado | No evaluado |
| 🎯 Gestión energética | 2/5 | Deficiente |
| 🧾 Tarifas y potencia | 3/5 | Aceptable |
| **Puntaje global** | **2.6/5** | **Aceptable** |

**Brechas prioritarias:** 🧊 Refrigeración (2/5, deficiente); 🎯 Gestión energética (2/5, deficiente).

**Observaciones generales de la visita:** Informe realizado en base a entrevista online, donde tiene que ser revisado tanto por los usuarios, como personal del equipo ambiental de la isla.

### 1.5 Análisis de energías renovables

#### Estado actual

El establecimiento cuenta con un proyecto fotovoltaico en estado **operativo**: 4 paneles · 2 kWp · instalador n/i · fecha de instalación 01 de enero de 2025 · conexión aislado (off-grid).

Equipamiento off-grid que sólo suministra energía para la iluminación LED del establecimiento. No se dispone de las características técnicas, pero el equipo dispone de baterías de almacenamiento para suministrar entre 4 a 6 horas energía para iluminación de algunas zonas.

La visita identificó **1 hallazgo** y **1 recomendación** en materia de energías renovables.

#### Evaluación del sistema fotovoltaico

Los indicadores se calculan con la generación medida y, cuando no existe medición, con el autoconsumo estimado a partir del consumo diurno.

##### Supuestos de la evaluación

| Parámetro | Valor |
| --- | ---: |
| Consumo mensual | 1.061 kWh/mes |
| Consumo diurno | 30% |
| Horas de sol pico | 4 h/día |
| Performance ratio | 0.80 |
| Precio energía | $465/kWh |
| Precio inyección | $0/kWh |
| Factor CO₂ | 0,8 kg/kWh |

##### Indicadores de desempeño

| Indicador | Resultado |
| --- | ---: |
| Potencia considerada | 2 kWp |
| Generación medida | 24 kWh/mes |
| Generación anual | 288 kWh/año |
| Autoconsumo | 300 kWh/mes (100.0%) |
| Cobertura demanda total | 28.3% |
| Cobertura demanda diurna | 94.2% |
| Excedentes | 0 kWh/mes |
| Ahorro estimado | $139.491/mes · $1.673.888/año |
| CO₂ evitado | 19 kg/mes |
| Rendimiento específico | 12 kWh/kWp/mes |
| Performance ratio medido | 0.10 |

#### Oportunidades ERNC identificadas en la visita

**Hallazgos**

- **🌿 ERNC-02-GEN · Sin evaluación de solar térmica para agua caliente sanitaria** — Impacto medio · Energías renovables. A pesar de disponer de cubierta y de una demanda estable de ACS en duchas, cocina y lavandería, no se ha evaluado la instalación de colectores solares térmicos. **Evidencia:** Se puede hacer consideraciones de suministro de agua caliente mediante equipamiento solar especializado para aquello.

**Recomendaciones**

- **🌿 REC-ERNC-02-GEN · Estudio e instalación de solar térmica para ACS** — Prioridad media · Inversión: alto costo · Plazo: Largo plazo (6-12 meses). Levantar la demanda diaria de ACS, evaluar la superficie y orientación de cubierta, dimensionar colectores y acumulación, definir el respaldo existente y solicitar una prefactibilidad a un instalador certificado. **Ahorro estimado:** 30-60% del consumo de ACS.

#### Oportunidades de optimización y seguimiento

- Evaluar una ampliación del sistema o una segunda etapa si la superficie disponible y la curva de consumo lo permiten.
- Revisar sombreamiento, limpieza de paneles, orientación e inclinación, y el estado del inversor para recuperar el rendimiento esperado.
- Investigar la desviación entre generación medida y estimada, verificando disponibilidad, suciedad y posibles fallas del sistema.
- Solicitar prefactibilidad técnica y económica de las medidas ERNC identificadas, incluyendo cotizaciones y verificación de requisitos de conexión o permisos.
- Validar el recurso disponible y la superficie utilizable antes de comprometer la inversión.

#### Indicadores de seguimiento

- Registrar mensualmente la generación del sistema y, si aplica, la energía inyectada a la red.
- Comparar la generación medida con la estimada y analizar desviaciones superiores al 10%.
- Medir el consumo total y el consumo diurno para recalcular autoconsumo y cobertura.
- Revisar el performance ratio y la disponibilidad del sistema, incluyendo limpieza y mantenciones.
- Actualizar el ahorro económico y el CO₂ evitado con los precios y factores vigentes.

## 2. Principales falencias detectadas

Se identificaron 15 hallazgos. La distribución por impacto es: crítico: 0, alto: 5, medio: 9, bajo: 1.

### Distribución por energético

| Energético | Hallazgos |
| --- | ---: |
| Electricidad | 13 |
| GLP | 2 |

### 💡 Iluminación

#### 💡 ILUM-03 · Iluminación sin zonificación ni control de presencia

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 💡 Iluminación

La iluminación permanece encendida de forma homogénea durante toda la jornada, incluso en sectores sin ocupación como bodegas, baños, vitrinas o áreas de preparación cerradas. No se observan sensores, temporizadores ni circuitos independientes.

**Justificación técnica:** La iluminación es una carga base relevante en comercios pequeños. Zonificar y automatizar el encendido reduce horas de operación innecesarias sin afectar la atención al público.

**Recomendación asociada:** REC-ILUM-02

#### 💡 ILUM-04 · Falta de mantención y limpieza de luminarias

**Impacto:** Bajo · **Energético:** Electricidad · **Categoría:** 💡 Iluminación

Se observan luminarias, difusores y pantallas con acumulación de polvo, grasa o insectos, especialmente en cocinas y sectores de atención. Algunas luminarias presentan además parpadeo o baja intensidad.

**Justificación técnica:** La suciedad reduce el flujo luminoso y puede llevar a sobredimensionar la iluminación o a encender equipos adicionales. La limpieza periódica es una medida de bajo costo con impacto inmediato.

**Recomendación asociada:** REC-ILUM-03

### 🧊 Refrigeración y congelación

#### ❄️ CONG-01 · Acumulación de escarcha en evaporadores

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** ❄️ Congelación

Se observa escarcha o hielo acumulado en evaporadores, paredes o puertas de congeladores. El ciclo de descongelación no se realiza de forma programada o no se registra.

**Justificación técnica:** Se realiza limpieza regular de los equipos, pero estos mantienen superficies con escarcha, ni tampoco hay un registro programado de dicha limpieza. Se espera generalmente a la limpieza y revisiones que cada cierto tiempo realizan en el local.

**Recomendación asociada:** REC-CONG-01

#### ❄️ CONG-02 · Aperturas frecuentes y falta de cortinas en congelación

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** ❄️ Congelación

Las puertas de congeladores y cámaras se abren con frecuencia durante la jornada, o permanecen abiertas mientras se retiran productos. No se utilizan cortinas de tiras ni se ha definido un protocolo de acceso.

**Justificación técnica:** Las operaciones requieren una constante rotación de insumos.

**Recomendación asociada:** REC-CONG-02

#### ❄️ CONG-03 · Cadena de frío sin control documentado

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** ❄️ Congelación

La operación de equipos de congelación se basa en la experiencia del personal, sin registros formales de temperatura, setpoints, ciclos de descongelación ni mantenciones. No se identifican termómetros calibrados en todos los equipos.

**Justificación técnica:** La falta de registros impide detectar desviaciones de consumo y temperatura, y dificulta demostrar la inocuidad de los alimentos. Un registro simple permite ambas cosas.

**Recomendación asociada:** REC-CONG-03

#### 🧊 REFR-01 · Uso de vitrinas de exhibición como almacenamiento prolongado

**Impacto:** Alto · **Energético:** Electricidad · **Categoría:** 🧊 Refrigeración

Se utilizan vitrinas refrigeradas, mesones refrigerados o equipos de exhibición para almacenar alimentos durante períodos prolongados, cuando están diseñados para apoyo operativo de corto plazo. Esto implica aperturas frecuentes, mayor intercambio térmico y menor hermeticidad.

**Justificación técnica:** Los equipos de exhibición tienen peor aislación y mayor exposición al ambiente que cámaras o refrigeradores cerrados. Usarlos como almacén eleva el consumo base de refrigeración, que opera 24/7.

**Recomendación asociada:** REC-REFR-01

#### 🧊 REFR-06 · Equipos de frío próximos a fuentes de calor o sin ventilación

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 🧊 Refrigeración

Refrigeradores, congeladores o vitrinas se encuentran junto a hornos, planchas, exposición solar directa o en espacios sin ventilación suficiente, con las rejillas posteriores obstruidas.

**Justificación técnica:** los equipos se encuentran en los espacios de cocina ni tampoco se garantiza que la ubicación de estos cuenten con buena iluminación.

**Recomendación asociada:** REC-REFR-06

#### 🧊 REFR-08-GEN · Máquinas de hielo y enfriadores de bebidas sin control de demanda

**Impacto:** Alto · **Energético:** Electricidad · **Categoría:** 🧊 Refrigeración

Las máquinas de hielo, los enfriadores de botellas y las cámaras de bebidas funcionan a plena capacidad durante todo el día y la noche, sin ajustar la producción a la ocupación real.

**Justificación técnica:** La producción de hielo y el enfriamiento de bebidas son cargas continuas en bares y restaurantes. Ajustar la producción a la ocupación y mantener los condensadores limpios reduce el consumo.

**Recomendación asociada:** REC-REFR-08-GEN

### 🔥 Cocción

#### 🔥 COCC-07-GEN · Cocción sin tapas y sin aprovechamiento de calor residual

**Impacto:** Medio · **Energético:** GLP · **Categoría:** 🔥 Cocción

Se cocina con ollas destapadas, quemadores de mayor tamaño que el fondo de la olla y sin aprovechar el calor residual para mantener alimentos o calentar agua.

**Justificación técnica:** Se suele mantener operaciones de cocción despendiendo del tipo de preparación, sin embargo con hay una instrucción clara del cómo ni cuando de dichas acciones que sería valioso documentar.

**Recomendación asociada:** REC-COCC-07-GEN

### 🏠 Envolvente e infiltraciones

#### 🏠 ENV-03 · Falta de aislación en cubierta o muros

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 🏠 Envolvente térmica

La construcción presenta cubierta o muros sin aislación térmica declarada, con superficies frías o calientes y condensación en algunos sectores. No se dispone de planos o antecedentes de la envolvente.

**Justificación técnica:** El local es en arriendo y cuenta con limitaciones para control de la ventilación ya que cuenta con "ventanales" de material pvc transparente, que favorece la ventilación natural, pero no permite el control de este.

**Recomendación asociada:** REC-ENV-03

### 🎯 Gestión, tarifas y potencia contratada

#### 🎯 GEST-01 · Ausencia de un sistema formal de gestión energética

**Impacto:** Alto · **Energético:** Electricidad · **Categoría:** 🎯 Gestión energética

No existe un responsable designado, una línea base de consumo, indicadores clave ni un procedimiento de revisión periódica. Las acciones energéticas son reactivas y no se documentan.

**Justificación técnica:** Sin gestión sistemática las mejoras no se sostienen y las desviaciones se detectan tarde. Es la brecha transversal más frecuente en las MiPyMEs diagnosticadas.

**Recomendación asociada:** REC-GEST-01

#### 🎯 GEST-02 · Falta de medición y monitoreo de consumos

**Impacto:** Alto · **Energético:** Electricidad · **Categoría:** 🎯 Gestión energética

Se dispone solo de la facturación mensual o de remarcadores sin registro sistemático. No se separan consumos por área, proceso o equipo, ni se comparan mes a mes.

**Justificación técnica:** Lo que no se mide no se gestiona. El monitoreo permite verificar el efecto de las medidas y detectar sobreconsumos o fallas de equipos.

**Recomendación asociada:** REC-GEST-02

#### 📋 GEST-03 · Personal sin capacitación en buenas prácticas energéticas

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 📋 Gestión operacional

El personal no ha recibido orientación sobre el uso eficiente de equipos, apagado de luces, manejo de puertas de frío o control de temperaturas. Las prácticas dependen de cada turno.

**Justificación técnica:** Existe una cultura enfocada en el cuidado de los recursos naturales, por lo que requiere formalizar y documentar un sistema de gestión que registre dichas acciones en el establecimiento

**Recomendación asociada:** REC-GEST-03

#### 📋 GEST-06-GEN · Operación indiferenciada entre temporada alta y baja

**Impacto:** Alto · **Energético:** Electricidad · **Categoría:** 📋 Gestión operacional

El establecimiento mantiene encendidos todos los sectores, equipos y servicios durante la temporada baja, sin ajustar la operación a la ocupación real ni a la demanda de cada periodo.

**Justificación técnica:** Existe una fluctuación por temporada del uso de los equipos , podría haber opciones de optimización para reducción de la utilización de alguno de estos en temporada baja de turismo.

**Recomendación asociada:** REC-GEST-06-GEN

### 🌿 Energías renovables

#### 🌿 ERNC-02-GEN · Sin evaluación de solar térmica para agua caliente sanitaria

**Impacto:** Medio · **Energético:** GLP · **Categoría:** 🌿 Energías renovables

A pesar de disponer de cubierta y de una demanda estable de ACS en duchas, cocina y lavandería, no se ha evaluado la instalación de colectores solares térmicos.

**Justificación técnica:** Se puede hacer consideraciones de suministro de agua caliente mediante equipamiento solar especializado para aquello.

**Recomendación asociada:** REC-ERNC-02-GEN

## 3. Recomendaciones de mejora energética

Las 20 medidas propuestas se ordenan por nivel de inversión. La prioridad considera el impacto potencial, el costo y la facilidad de implementación.

### Bajo costo

#### 🧊 REC-REFR-04 · Ajuste de setpoints y control de temperaturas

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-15% del consumo de refrigeración · **Plazo:** Inmediato (0-30 días)

Ajustar las temperaturas de consigna a los requisitos sanitarios y de conservación de cada producto, instalar termómetros visibles y registrar los valores al menos dos veces al día.

**Beneficio esperado:** Evita el frío excesivo innecesario, mejora el control de inocuidad y facilita la detección temprana de fallas.

#### 💡 REC-ILUM-05-GEN · Control automático de iluminación exterior y de fachada

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 20-50% del consumo de iluminación exterior · **Plazo:** Inmediato (0-30 días)

Instalar fotocélula o reloj astronómico, sectorizar los circuitos de fachada, jardines, terrazas y estacionamientos, migrar a LED y definir horarios diferenciados por temporada y por requerimiento de seguridad.

**Beneficio esperado:** Reduce el consumo nocturno, evita el encendido durante horas de luz natural y mantiene la seguridad y la imagen del establecimiento.

#### ❄️ REC-CONG-01 · Descongelación y control de escarcha

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-15% del consumo de congelación · **Plazo:** Inmediato (0-30 días)

Establecer un calendario de descongelación según las instrucciones del fabricante, verificar el funcionamiento de resistencias y desagües, y registrar la actividad.

**Beneficio esperado:** Restablece la transferencia de frío, reduce el tiempo de operación del compresor y mejora la conservación de los productos.

**Atiende hallazgos:** CONG-01

#### 🧊 REC-REFR-08-GEN · Gestión de máquinas de hielo y enfriadores de bebidas

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 10-25% del consumo de frío de bar · **Plazo:** Inmediato (0-30 días)

Programar la producción de hielo según la ocupación y el horario de servicio, ajustar las consignas de los enfriadores, limpiar condensadores y filtros, aislar los equipos y apagar los que no se utilizan en temporada baja.

**Beneficio esperado:** Reduce el consumo de las cargas continuas de bar y restaurante, mantiene la disponibilidad de hielo y bebidas y prolonga la vida útil de los equipos.

**Atiende hallazgos:** REFR-08-GEN

#### 🧊 REC-REFR-01 · Gestión diferenciada de equipos de refrigeración

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 10-25% del consumo de refrigeración · **Plazo:** Inmediato (0-30 días)

Definir que vitrinas y mesones refrigerados se usen para exhibición y apoyo de corto plazo, y que el almacenamiento prolongado se realice en refrigeradores o cámaras cerradas. Implementar rotación FIFO y señalización de equipos.

**Beneficio esperado:** Reduce el consumo base de refrigeración, mejora la conservación de alimentos y prolonga la vida útil de los equipos de exhibición.

**Atiende hallazgos:** REFR-01

#### 🎯 REC-GEST-01 · Implementar un sistema simple de gestión energética

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Media · **Ahorro estimado:** 5-15% del consumo total · **Plazo:** Mediano plazo (3-6 meses)

Designar un responsable, establecer una línea base de consumo, definir indicadores simples (kWh/mes, costo por venta o por m²) y realizar revisiones mensuales con metas de mejora.

**Beneficio esperado:** Sostiene los ahorros en el tiempo, permite detectar desviaciones y prepara a la empresa para programas como el Sello de Eficiencia Energética.

**Atiende hallazgos:** GEST-01

#### 🎯 REC-GEST-02 · Medición y monitoreo de consumos

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Media · **Ahorro estimado:** 5-10% del consumo total · **Plazo:** Corto plazo (1-3 meses)

Registrar mensualmente la facturación y, si es posible, instalar remarcadores o medidores por área. Mantener una planilla con consumos, costos, producción y observaciones.

**Beneficio esperado:** Permite verificar el impacto de las medidas, comparar períodos y priorizar nuevas acciones con información confiable.

**Atiende hallazgos:** GEST-02

#### 📋 REC-GEST-06-GEN · Protocolo de operación por temporada y nivel de ocupación

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Media · **Ahorro estimado:** 5-15% del consumo total · **Plazo:** Corto plazo (1-3 meses)

Definir modos de operación para temporada alta, media y baja, establecer qué sectores y equipos se apagan o reducen, asignar responsables, usar listas de verificación y revisar mensualmente el cumplimiento y los consumos.

**Beneficio esperado:** Evita consumos fijos innecesarios en temporada baja, mejora el control operacional y facilita la gestión energética del establecimiento.

**Atiende hallazgos:** GEST-06-GEN

#### 💧 REC-ACS-02 · Aislación térmica de tuberías de agua caliente

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 3-8% del consumo de ACS · **Plazo:** Corto plazo (1-3 meses)

Aislar los tramos accesibles de tubería de agua caliente, reparar filtraciones y reducir recorridos innecesarios entre la fuente y los puntos de consumo.

**Beneficio esperado:** Disminuye las pérdidas térmicas, permite reducir la temperatura de consigna y mejora el confort de uso.

#### 🔥 REC-COCC-07-GEN · Buenas prácticas de cocción eficiente y calor residual

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-10% del consumo de cocción · **Plazo:** Inmediato (0-30 días)

Capacitar al personal en el uso de tapas, ajuste del quemador al diámetro de la olla, apagado anticipado y aprovechamiento del calor residual; incorporar ollas a presión y evitar precalentamientos innecesarios.

**Beneficio esperado:** Reduce el consumo de gas o electricidad en la cocción sin requerir inversiones significativas.

**Atiende hallazgos:** COCC-07-GEN

#### 📋 REC-GEST-03 · Capacitación y cultura energética

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 3-8% del consumo total · **Plazo:** Corto plazo (1-3 meses)

Realizar charlas breves al personal, entregar procedimientos escritos y asignar responsables por turno para el apagado de equipos, manejo de frío y control de temperaturas.

**Beneficio esperado:** Asegura la consistencia de las buenas prácticas y aumenta la adherencia a las medidas de bajo costo.

**Atiende hallazgos:** GEST-03

#### 💡 REC-ILUM-03 · Plan de mantención y limpieza de luminarias

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-15% del consumo de iluminación · **Plazo:** Inmediato (0-30 días)

Establecer una pauta semestral de limpieza de luminarias y difusores, revisión de conexiones y reemplazo de equipos con parpadeo o baja intensidad.

**Beneficio esperado:** Recupera los niveles de iluminación diseñados, evita sobredimensionar la potencia instalada y prolonga la vida útil de los equipos.

**Atiende hallazgos:** ILUM-04

#### ❄️ REC-CONG-02 · Protocolo de apertura y cortinas para congelación

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 3-8% del consumo de congelación · **Plazo:** Corto plazo (1-3 meses)

Definir horarios y responsables para el retiro de productos, incorporar cortinas de tiras en cámaras de alta rotación y señalizar la importancia de cerrar puertas.

**Beneficio esperado:** Reduce la entrada de aire caliente y la formación de escarcha, con una inversión mínima y participación directa del personal.

**Atiende hallazgos:** CONG-02

#### 🧊 REC-REFR-03 · Recambio de sellos y cortinas de frío

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 3-10% del consumo de refrigeración · **Plazo:** Corto plazo (1-3 meses)

Reemplazar empaquetaduras deterioradas, ajustar bisagras y verificar el cierre hermético de puertas. En vitrinas abiertas, evaluar cortinas de tiras o puertas de vidrio.

**Beneficio esperado:** Reduce la infiltración de aire caliente y humedad, disminuye la formación de escarcha y el consumo del compresor.

**Observación del consultor:** Recomendable planificar con tiempo el mantenimiento de sellamientos, debido a los tiempos amplios de espera de suministros a la isla.

#### ❄️ REC-CONG-03 · Registro y control documentado de la cadena de frío

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Media · **Ahorro estimado:** 5-10% del consumo de congelación · **Plazo:** Corto plazo (1-3 meses)

Implementar una planilla simple o aplicación para registrar temperaturas, setpoints, descongelaciones y mantenciones. Definir límites de control y acciones correctivas.

**Beneficio esperado:** Mejora la inocuidad, detecta desviaciones de consumo y proporciona evidencia para auditorías y programas de calidad.

**Atiende hallazgos:** CONG-03

#### 🧊 REC-REFR-06 · Reubicación y ventilación de equipos de frío

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-10% del consumo de refrigeración · **Plazo:** Corto plazo (1-3 meses)

Separar los equipos de frío de hornos, planchas y exposición solar directa, despejar las rejillas y asegurar espacio suficiente para la circulación de aire.

**Beneficio esperado:** Mejora el rechazo de calor, reduce el esfuerzo del compresor y evita sobreconsumos por operación en condiciones desfavorables.

**Atiende hallazgos:** REFR-06

#### 💡 REC-ILUM-02 · Zonificación y control automático de iluminación

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 10-25% del consumo de iluminación · **Plazo:** Corto plazo (1-3 meses)

Separar circuitos por zona funcional e incorporar sensores de presencia en baños, bodegas y áreas de paso, junto con temporizadores para letreros y fachadas.

**Beneficio esperado:** Reduce las horas de operación innecesarias y evita que la iluminación permanezca encendida en sectores desocupados.

**Atiende hallazgos:** ILUM-03

### Alto costo

#### 🏠 REC-ENV-03 · Aislación térmica de cubierta y muros

**Prioridad:** Media · **Inversión:** Alto costo · **Complejidad:** Alta · **Ahorro estimado:** 10-20% del consumo de climatización · **Plazo:** Largo plazo (6-12 meses)

Incorporar aislación térmica en cubierta y muros priorizando las áreas con mayor pérdida, y corregir puentes térmicos y condensaciones.

**Beneficio esperado:** Reduce la demanda de climatización de forma sostenida, mejora el confort y puede disminuir el riesgo de humedad y deterioro estructural.

**Atiende hallazgos:** ENV-03

#### 🌿 REC-ERNC-02-GEN · Estudio e instalación de solar térmica para ACS

**Prioridad:** Media · **Inversión:** Alto costo · **Complejidad:** Alta · **Ahorro estimado:** 30-60% del consumo de ACS · **Plazo:** Largo plazo (6-12 meses)

Levantar la demanda diaria de ACS, evaluar la superficie y orientación de cubierta, dimensionar colectores y acumulación, definir el respaldo existente y solicitar una prefactibilidad a un instalador certificado.

**Beneficio esperado:** Reduce el consumo de GLP o electricidad para ACS, estabiliza los costos frente a la variación de combustibles y aprovecha un recurso renovable disponible en el sitio.

**Atiende hallazgos:** ERNC-02-GEN

#### 🧊 REC-REFR-05 · Renovación planificada de equipos de frío ineficientes

**Prioridad:** Media · **Inversión:** Alto costo · **Complejidad:** Alta · **Ahorro estimado:** 20-40% del consumo de refrigeración · **Plazo:** Largo plazo (6-12 meses)

Elaborar un plan de recambio por etapas, priorizando los equipos con mayor antigüedad y horas de operación. Especificar clase energética, refrigerante de bajo GWP y servicio técnico disponible.

**Beneficio esperado:** Reduce el consumo, mejora la confiabilidad y disminuye las emisiones directas e indirectas. Requiere evaluación económica caso a caso.

**Observación del consultor:** Se recomienda planificar el reemplazo progresivo de visi cooler por equipos más apropiados para almacenamiento permanente de insumos.

### Vista por uso final

| Uso final | Recomendaciones | Inversión predominante |
| --- | --- | --- |
| 🧊 Refrigeración y congelación | 🧊 Ajuste de setpoints y control de temperaturas; ❄️ Descongelación y control de escarcha; 🧊 Gestión de máquinas de hielo y enfriadores de bebidas; 🧊 Gestión diferenciada de equipos de refrigeración; ❄️ Protocolo de apertura y cortinas para congelación; 🧊 Recambio de sellos y cortinas de frío; ❄️ Registro y control documentado de la cadena de frío; 🧊 Renovación planificada de equipos de frío ineficientes; 🧊 Reubicación y ventilación de equipos de frío | Alta |
| 💡 Iluminación | 💡 Control automático de iluminación exterior y de fachada; 💡 Plan de mantención y limpieza de luminarias; 💡 Zonificación y control automático de iluminación | Baja |
| ✨ Otros usos | 🎯 Implementar un sistema simple de gestión energética; 🎯 Medición y monitoreo de consumos; 📋 Protocolo de operación por temporada y nivel de ocupación; 🏠 Aislación térmica de cubierta y muros; 📋 Capacitación y cultura energética; 🌿 Estudio e instalación de solar térmica para ACS | Alta |
| 💧 Agua caliente sanitaria | 💧 Aislación térmica de tuberías de agua caliente | Baja |
| 🔥 Cocción | 🔥 Buenas prácticas de cocción eficiente y calor residual | Baja |

## 4. Plan de acción sugerido

El siguiente plan ordena las medidas según horizonte de implementación. Se sugiere revisar los avances en cada visita de seguimiento y ajustar las metas según los resultados medidos.

| Prioridad | Acción | Inversión | Plazo | Ahorro referencial |
| --- | --- | --- | --- | --- |
| Alta | 🧊 Ajuste de setpoints y control de temperaturas | Bajo costo | Inmediato (0-30 días) | 5-15% del consumo de refrigeración |
| Alta | 💡 Control automático de iluminación exterior y de fachada | Bajo costo | Inmediato (0-30 días) | 20-50% del consumo de iluminación exterior |
| Alta | ❄️ Descongelación y control de escarcha | Bajo costo | Inmediato (0-30 días) | 5-15% del consumo de congelación |
| Alta | 🧊 Gestión de máquinas de hielo y enfriadores de bebidas | Bajo costo | Inmediato (0-30 días) | 10-25% del consumo de frío de bar |
| Alta | 🧊 Gestión diferenciada de equipos de refrigeración | Bajo costo | Inmediato (0-30 días) | 10-25% del consumo de refrigeración |
| Media | 🔥 Buenas prácticas de cocción eficiente y calor residual | Bajo costo | Inmediato (0-30 días) | 5-10% del consumo de cocción |
| Media | 💡 Plan de mantención y limpieza de luminarias | Bajo costo | Inmediato (0-30 días) | 5-15% del consumo de iluminación |
| Alta | 🎯 Medición y monitoreo de consumos | Bajo costo | Corto plazo (1-3 meses) | 5-10% del consumo total |
| Alta | 📋 Protocolo de operación por temporada y nivel de ocupación | Bajo costo | Corto plazo (1-3 meses) | 5-15% del consumo total |
| Media | 💧 Aislación térmica de tuberías de agua caliente | Bajo costo | Corto plazo (1-3 meses) | 3-8% del consumo de ACS |
| Media | 📋 Capacitación y cultura energética | Bajo costo | Corto plazo (1-3 meses) | 3-8% del consumo total |
| Media | ❄️ Protocolo de apertura y cortinas para congelación | Bajo costo | Corto plazo (1-3 meses) | 3-8% del consumo de congelación |
| Media | 🧊 Recambio de sellos y cortinas de frío | Bajo costo | Corto plazo (1-3 meses) | 3-10% del consumo de refrigeración |
| Media | ❄️ Registro y control documentado de la cadena de frío | Bajo costo | Corto plazo (1-3 meses) | 5-10% del consumo de congelación |
| Media | 🧊 Reubicación y ventilación de equipos de frío | Bajo costo | Corto plazo (1-3 meses) | 5-10% del consumo de refrigeración |
| Media | 💡 Zonificación y control automático de iluminación | Bajo costo | Corto plazo (1-3 meses) | 10-25% del consumo de iluminación |
| Alta | 🎯 Implementar un sistema simple de gestión energética | Bajo costo | Mediano plazo (3-6 meses) | 5-15% del consumo total |
| Media | 🏠 Aislación térmica de cubierta y muros | Alto costo | Largo plazo (6-12 meses) | 10-20% del consumo de climatización |
| Media | 🌿 Estudio e instalación de solar térmica para ACS | Alto costo | Largo plazo (6-12 meses) | 30-60% del consumo de ACS |
| Media | 🧊 Renovación planificada de equipos de frío ineficientes | Alto costo | Largo plazo (6-12 meses) | 20-40% del consumo de refrigeración |

### Metas y seguimiento recomendado

- Designar un responsable interno para la gestión energética y registrar mensualmente consumos, costos y principales indicadores.
- Establecer una meta inicial de reducción de 5% a 10% del consumo anual respecto de la línea base, sujeta a verificación.
- Revisar mensualmente la facturación eléctrica y de combustibles, verificando tarifa, potencia contratada y factor de potencia.
- Mantener un registro de mantenciones preventivas y de temperaturas de operación de equipos de frío.
- Documentar las acciones implementadas y sus resultados para consolidar la mejora continua.

### Acuerdos y próximos pasos

- Se recomienda considerar un acompañamiento para la implementación gradual de un Sistema de Gestión de la Energía, mediante una metodología simple y de fácil aplicación en cada una de sus etapas. Este enfoque permitiría un escalamiento progresivo, alineado con el crecimiento del negocio y con la evolución de su cultura organizacional.

**Próxima visita sugerida:** 01 de julio de 2027

## 5. Información complementaria

Los siguientes recursos públicos pueden apoyar la implementación de las medidas y la postulación a programas de fomento. Su inclusión es referencial y no constituye una recomendación comercial.

### Eficiencia energética

- **Sello de Eficiencia Energética (Sello EE).** Programa gratuito para MiPyMEs que reconoce la gestión energética y entrega una hoja de ruta de mejora continua. [https://plataforma.selloee.cl/](https://plataforma.selloee.cl/)
- **Buscador de instaladores certificados SEC.** Listado oficial de instaladores eléctricos y de gas certificados para regularizaciones, proyectos y modificaciones. [https://www.sec.cl/area-ciudadana/nuevo-buscador-de-instaladores-e-instaladoras/](https://www.sec.cl/area-ciudadana/nuevo-buscador-de-instaladores-e-instaladoras/)
- **Registro de Consultores Energéticos.** Plataforma para contactar profesionales y empresas que prestan servicios de eficiencia energética y energías renovables. [https://consultores.registroenergetico.cl/](https://consultores.registroenergetico.cl/)
- **Manual para Equipos de Refrigeración Comercial.** Manual de buenas prácticas de operación y mantenimiento de equipos de refrigeración comercial pequeño y mediano [https://crcamposn.notion.site/Manual-para-equipos-de-refrigeraci-n-416938ab020580039dddf3a96b2ee238?pvs=74](https://crcamposn.notion.site/Manual-para-equipos-de-refrigeraci-n-416938ab020580039dddf3a96b2ee238?pvs=74)

### Agencia de Sostenibilidad Energética

- **Biblioteca de la Agencia de Sostenibilidad Energética.** Guías técnicas, manuales y estudios sobre eficiencia energética, gestión de la energía y tecnologías de bajo consumo. [https://www.agenciase.org/biblioteca/](https://www.agenciase.org/biblioteca/)

### Ministerio de Energía

- **Unidad de Asistencia Técnica Gratuita.** Servicio de diagnóstico energético gratuito en línea para empresas, con recomendaciones de eficiencia energética y energías renovables. [https://mipymes.gestionaenergia.cl/unidad-de-asistencia-tecnica](https://mipymes.gestionaenergia.cl/unidad-de-asistencia-tecnica)
- **Ministerio de Energía — Eficiencia Energética.** Políticas, programas y material de apoyo sobre eficiencia energética en Chile. [https://www.energia.gob.cl/eficiencia-energetica](https://www.energia.gob.cl/eficiencia-energetica)

### Etiquetado energético

- **Etiquetado energético de equipos.** Información oficial sobre etiquetas de eficiencia energética para artefactos eléctricos y de gas. [https://www.sec.cl/etiquetado-energetico/](https://www.sec.cl/etiquetado-energetico/)

### Tarifas eléctricas

- **Comisión Nacional de Energía — Tarifas.** Información oficial sobre tarifas eléctricas, cargos regulados y normativa del sector. [https://www.cne.cl/tarificacion/electrica/](https://www.cne.cl/tarificacion/electrica/)

### Herramientas de cálculo

- **Gestiona Energía MiPyMEs.** Herramientas gratuitas del Ministerio de Energía para estimar consumos, evaluar medidas y calcular ahorros en pequeñas empresas. [https://mipymes.gestionaenergia.cl/herramientas](https://mipymes.gestionaenergia.cl/herramientas)
- **Plataforma Gestiona Energía.** Calculadora de ahorros y beneficios para una primera estimación del impacto de medidas de eficiencia energética. [https://mipyme.agenciase.org/plataforma/](https://mipyme.agenciase.org/plataforma/)
- **HuellaChile.** Programa del Ministerio del Medio Ambiente para medir y gestionar la huella de carbono de las empresas. [https://huellachile.mma.gob.cl/](https://huellachile.mma.gob.cl/)

### Energías renovables

- **Explorador Solar.** Herramienta pública para estimar la radiación solar y el potencial de generación fotovoltaica en una ubicación. [https://solar.minenergia.cl/](https://solar.minenergia.cl/)

### Normativa

- **Ley de Eficiencia Energética.** Marco legal chileno que promueve el uso eficiente de la energía y la gestión energética en organizaciones. [https://www.energia.gob.cl/ley-de-eficiencia-energetica](https://www.energia.gob.cl/ley-de-eficiencia-energetica)

## Anexo A. Metodología y alcance

### Escala de evaluación

| Puntaje | Criterio |
| :---: | --- |
| 0 | No aplica / no evaluado |
| 1 | Deficiente |
| 2 | Regular |
| 3 | Bueno |
| 4 | Muy bueno |
| 5 | Excelente |

### Clasificación del puntaje promedio

| Rango | Clasificación |
| --- | --- |
| 0,0 – 1,5 | Crítico |
| 1,6 – 2,5 | Deficiente |
| 2,6 – 3,5 | Aceptable |
| 3,6 – 4,5 | Bueno |
| 4,6 – 5,0 | Destacado |

El puntaje global se calcula como el promedio simple de las 5 dimensiones evaluadas. Las secciones con puntaje 0 se excluyen del promedio.

### Alcance del diagnóstico

- Inspección visual y levantamiento de información en terreno, complementado con antecedentes declarados por la empresa.
- Diagnóstico de nivel básico, orientado a identificar oportunidades de mejora y priorizar acciones; no reemplaza una auditoría energética detallada ni un proyecto de ingeniería.
- Los ahorros y costos son estimaciones referenciales. Deben validarse mediante mediciones, análisis de facturación y cotizaciones formales.
- La implementación de medidas eléctricas, de gas o de combustibles debe ser ejecutada por profesionales o instaladores certificados cuando corresponda.

### Antecedentes de la visita

- **Fecha:** 03 de noviembre de 2026
- **Asesor:** Carlos Campos
- **Grado de consumo:** Moderado
- **Clasificación global:** Aceptable
- **Generado:** 11-12-2026, 11:33:30 a. m.

---

Reporte de mentorías energéticas. Debe ser revisado y validado por el consultor energético antes de su entrega al cliente.
