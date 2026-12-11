---
title: Informe técnico de eficiencia energética — Minimarket Tía Sonia
tipo: informe_diagnostico_energetico
empresa_id: EMP-006
empresa: Minimarket Tía Sonia
rut: ""
visita_id: VIS-001
fecha_visita: 2026-11-04
asesor: Carlos Campos
comuna: Hanga Roa
region: Valparaíso
rubro: Almacén / minimarket
version: 1
estado: final
origen: manual
generado: 2026-12-11T14:48:04.668Z
puntaje_global: 2
clasificacion: Deficiente
hallazgos: 13
recomendaciones: 17
tags:
  - eficiencia-energetica
  - almacén-/-minimarket
latitud: -27.147053
longitud: -109.4303547
mapa_url: https://www.google.com/maps/place/27%C2%B008'49.4%22S+109%C2%B025'47.0%22W/@-27.147053,-109.4303547,252m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d-27.147053!4d-109.429711?entry=ttu&g_ep=EgoyMDI2MTEwMi4wIKXMDSoASAFQAw%3D%3D
fotovoltaica:
  estado: en_evaluacion
  proveedor: en evaluación
  paneles: 6
  potencia_kwp: 6.6
  potencia_kwp_min: 6.6
  potencia_kwp_max: 6.6
  generacion_kwh_mes: 816
  generacion_medida: true
  autoconsumo_pct: 100
  cobertura_demanda_pct: 40.8
  ahorro_mensual_clp: 379440
  co2_evitado_kg_mes: 612
ernc:
  hallazgos:
    - ERNC-01
  recomendaciones:
    - REC-ERNC-01
---

# Informe Técnico de Eficiencia Energética

## Minimarket Tía Sonia

**Visita:** VIS-001 · **Fecha:** 04 de noviembre de 2026 · **Asesor:** Carlos Campos

Rubro: Almacén / minimarket · Comuna: Hanga Roa · Región: Valparaíso · Superficie: 80 m² · Trabajadores: 4

**Coordenadas:** -27.14705, -109.43035 (WGS84) · **Ubicación:** [Ver en mapa](https://www.google.com/maps/place/27%C2%B008'49.4%22S+109%C2%B025'47.0%22W/@-27.147053,-109.4303547,252m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d-27.147053!4d-109.429711?entry=ttu&g_ep=EgoyMDI2MTEwMi4wIKXMDSoASAFQAw%3D%3D)

---

## Resumen ejecutivo

El presente informe resume el diagnóstico energético realizado a **Minimarket Tía Sonia** el 04 de noviembre de 2026. La evaluación abarca 7 de 10 dimensiones del desempeño energético y entrega una hoja de ruta priorizada para reducir consumos y costos operacionales.

El **puntaje global de desempeño es 2.0/5**, clasificado como **Deficiente**. El desempeño está por debajo de lo esperado; se recomienda un plan de mejora.

El establecimiento proyecta incorporar un sistema fotovoltaico de 6,6 kWp. La generación medida de **816 kWh/mes** cubriría aproximadamente el **40.8%** de la demanda eléctrica mensual, con un autoconsumo del **100.0%**.

En materia de energías renovables, la visita registra **1 hallazgo** y **1 recomendación**, detallados en la sección 1.5.

Se identificaron **13 hallazgos** y **17 recomendaciones** de mejora. De ellos, 3 hallazgos presentan impacto alto o crítico y deberían abordarse en el corto plazo.

Un total de **15 medidas son de bajo costo** y pueden implementarse principalmente mediante ajustes operacionales, mantención y capacitación, sin comprometer inversiones relevantes.

Las acciones prioritarias sugeridas son: **Ajuste de setpoints y control de temperaturas**; **Control activo de puntos de temperatura equipos de refrigeración**; **Descongelación y control de escarcha**.

Las estimaciones de ahorro incluidas son referenciales, no son aditivas entre sí y deben validarse con mediciones y cotizaciones antes de su implementación.

## 1. Perfil energético

### 1.1 Contexto del negocio

El establecimiento opera en un contexto marcado por la fragilidad del sistema eléctrico de la isla, situación que se traduce en interrupciones recurrentes del suministro y que representa una de las principales preocupaciones para el negocio. Según sus propietarios, el aumento sostenido de la demanda energética local, asociado entre otros factores a una mayor utilización de sistemas de climatización producto de las altas temperaturas y los efectos del cambio climático, ha generado una presión creciente sobre la infraestructura eléctrica existente. En este sentido, manifiestan la necesidad de contar con un servicio más confiable y una planificación energética acorde con las proyecciones de crecimiento del consumo.

Como parte de su compromiso con el desarrollo sostenible y la protección del medio ambiente, los propietarios han expresado interés en incorporar soluciones de energías renovables que permitan reducir su dependencia de la red eléctrica y mejorar la resiliencia energética del establecimiento. Sin embargo, actualmente no cuentan con sistemas de generación renovable, aunque consideran prioritario acceder a opciones de financiamiento que faciliten su implementación.

Desde el punto de vista operativo, el minimarket presenta un consumo eléctrico principalmente asociado a refrigeración, climatización e iluminación. El local dispone de dos equipos de aire acondicionado. Uno de ellos se utiliza para climatizar el área de ventas, la cual presenta ganancias térmicas importantes debido a la presencia de superficies vidriadas y a la acumulación de calor en los espacios interiores. El segundo equipo se encuentra instalado en una bodega destinada al almacenamiento de dulces y huevos, donde cumple una función complementaria de enfriamiento para mantener condiciones térmicas favorables para los productos almacenados.

En materia de refrigeración comercial, el establecimiento cuenta con una cantidad significativa de equipos destinados a la conservación de alimentos y bebidas. Se identificaron dos vitrinas refrigeradas de doble puerta y tres vitrinas refrigeradas simples para la exhibición y almacenamiento de bebidas, yogures, quesos, jamón y mantequilla envasada. Además, dispone de una vitrina refrigerada adicional de doble puerta y otra simple destinadas principalmente a almacenamiento.

Respecto de la cadena de frío, se constató la existencia de cinco congeladores destinados al almacenamiento de helados, verduras congeladas, carnes, pollo envasado al vacío, hamburguesas y otros productos congelados. Debido a la relevancia de estos equipos para la continuidad operacional del negocio, los cortes de suministro eléctrico representan un riesgo importante para la conservación de los productos y para la calidad del servicio prestado.

Las actividades de elaboración de alimentos son limitadas y se concentran principalmente en la preparación de productos de venta rápida. Para estas tareas se utiliza una cocina a gas y equipamiento menor, incluyendo una procesadora de alimentos, lo que permite reducir parcialmente la demanda eléctrica asociada a la cocción.

En cuanto a iluminación, el establecimiento utiliza tecnología LED de bajo consumo en la totalidad o gran parte de sus espacios, lo que constituye una medida favorable desde el punto de vista de la eficiencia energética. Asimismo, el suministro eléctrico se encuentra bajo tarifa residencial/comercial tipo TE1, sin registrarse observaciones relevantes respecto de la contratación eléctrica vigente.

En términos de gestión energética, el negocio no cuenta actualmente con un sistema formal de gestión de la energía ni con procedimientos estructurados para el monitoreo y evaluación periódica del desempeño energético de sus equipos. No obstante, se observan prácticas básicas de seguimiento de consumos y preocupación por el uso eficiente de la energía, lo que evidencia una disposición favorable hacia la adopción futura de medidas de gestión y eficiencia energética que permitan optimizar los costos operacionales y mejorar el desempeño energético del establecimiento.

### 1.2 Energéticos utilizados

| Energético | Consumo declarado | Costo mensual | Observación |
| --- | ---: | ---: | --- |
| Electricidad | 2.000 kWh/mes | $420.000 | cuenta con 2 medidores |
| GLP | 22 kg / mes | $65.000 | balón de 45 kg dura 60 días aprox. |

**Principales usos finales:** 💡 Iluminación, 🧊 Refrigeración y congelación, 🌡️ Climatización y ventilación, 🔥 Cocción.

**Observaciones de la empresa:** Descripción del negocio para reporte energético La empresa inició sus operaciones en agosto de 2020 como un emprendimiento familiar, surgido a partir de la experiencia previa de sus propietarios en el rubro gastronómico. Su modelo de negocio se orienta a la comercialización de productos de necesidades básicas, incluyendo abarrotes, alimentos, bebidas, cigarrillos y otros artículos de consumo habitual, privilegiando la oferta de productos provenientes de productores locales. Si bien cuenta con una trayectoria relativamente reciente en el formato de minimarket, ha logrado consolidar una propuesta diferenciadora mediante la elaboración y venta de alimentos preparados en sus propias instalaciones, tales como sándwiches, café y otros productos alimenticios. Asimismo, participa en iniciativas de apoyo comunitario asociadas al programa municipal “Pro-Empleo” del 2020, ofreciendo alimentos a precios accesibles, en muchos casos cercanos a los $1.000 o a valores de bajo costo. Como parte de su identidad comercial, el establecimiento no comercializa bebidas alcohólicas, considerando su ubicación frente a un entorno deportivo y familiar. Esta decisión constituye un elemento distintivo de su propuesta de valor y refleja su compromiso con el bienestar de la comunidad. Esto se consolidad que en materia de responsabilidad social empresarial, el negocio mantiene una participación activa en actividades comunitarias, promoviendo y apoyando eventos deportivos, familiares y de vida saludable, fortaleciendo así su vínculo con el entorno local y contribuyendo al desarrollo de hábitos saludables entre sus clientes y vecinos. Dicho compromiso se extiende a aspectos ambientales y energéticos para el uso responsable de la energía en post del desarrollo sostenible de la isla.

### 1.3 Equipos y procesos observados

| Equipo | Cantidad | Potencia | Uso diario | Estado | Observación |
| --- | ---: | ---: | ---: | --- | --- |
| Procesadora de alimentos | 1 | 1.000 W | 1 h/día | bueno | para pastas de alimentos |
| Visi Cooler doble | 3 | 400 W | 24 h/día | bueno | conservación de alimentos |
| Visi Cooler simple | 4 | 350 W | 24 h/día | bueno | exhibición |
| Congeladores | 5 | 250 W | 24 h/día | bueno | permanentes cortes de sum eléctrico |
| LED | 115 | 6 W | 12 h/día | regular | requieren limpieza, no hay zonificación |

### 1.4 Evaluación energética global

| Dimensión | Puntaje | Clasificación |
| --- | :---: | --- |
| 💡 Iluminación | 3/5 | Aceptable |
| 🧊 Refrigeración | 2/5 | Deficiente |
| ❄️ Congelación | 2/5 | Deficiente |
| 🌡️ Climatización y A/C | 1/5 | Crítico |
| 💧 Agua caliente sanitaria | No evaluado | No evaluado |
| 🔥 Cocción | No evaluado | No evaluado |
| ⚙️ Motores y equipos productivos | No evaluado | No evaluado |
| 🏠 Envolvente e infiltraciones | 1/5 | Crítico |
| 🎯 Gestión energética | 2/5 | Deficiente |
| 🧾 Tarifas y potencia | 3/5 | Aceptable |
| **Puntaje global** | **2.0/5** | **Deficiente** |

**Brechas prioritarias:** 🧊 Refrigeración (2/5, deficiente); ❄️ Congelación (2/5, deficiente); 🌡️ Climatización y A/C (1/5, crítico); 🏠 Envolvente e infiltraciones (1/5, crítico); 🎯 Gestión energética (2/5, deficiente).

**Observaciones generales de la visita:** urante la actividad se recopilaron antecedentes sobre los consumos energéticos, equipamiento existente y prácticas operacionales relacionadas con el uso de la energía. La evaluación se basó en la información proporcionada por el cliente, observaciones realizadas de forma remota y evidencia visual compartida durante la conexión. Si bien esta modalidad permitió identificar oportunidades de mejora energética relevantes, algunas verificaciones técnicas y mediciones específicas requerirían una visita presencial para obtener un nivel de detalle y precisión superior.

### 1.5 Análisis de energías renovables

#### Estado actual

El establecimiento cuenta con un proyecto fotovoltaico en estado **evaluación**: 6 paneles · 6,6 kWp · instalador en evaluación · fecha de instalación 01 de marzo de 2027 · conexión no definido.

Se realiza una propuesta preliminar para la instalación de un sistema fotovoltaico híbrido con almacenamiento mediante baterías de 6.6 kWh , cuyo objetivo es evaluar, a grandes rasgos, la conveniencia técnica y económica de este tipo de solución. Este análisis considera aspectos como el potencial de generación solar, la capacidad de almacenamiento energético, la reducción de consumos desde la red eléctrica, los ahorros estimados y los costos de inversión asociados, permitiendo determinar de manera referencial qué tan atractivo resulta el modelo para su eventual implementación.

La visita identificó **1 hallazgo** y **1 recomendación** en materia de energías renovables.

#### Evaluación del sistema fotovoltaico

Los indicadores se calculan con la generación medida y, cuando no existe medición, con el autoconsumo estimado a partir del consumo diurno.

##### Supuestos de la evaluación

| Parámetro | Valor |
| --- | ---: |
| Consumo mensual | 2.000 kWh/mes |
| Consumo diurno | 60% |
| Horas de sol pico | 5,7 h/día |
| Performance ratio | 0.80 |
| Precio energía | $465/kWh |
| Precio inyección | $0/kWh |
| Factor CO₂ | 0,8 kg/kWh |

##### Indicadores de desempeño

| Indicador | Resultado |
| --- | ---: |
| Potencia considerada | 6,6 kWp |
| Generación medida | 816 kWh/mes |
| Generación anual | 9.792 kWh/año |
| Autoconsumo | 816 kWh/mes (100.0%) |
| Cobertura demanda total | 40.8% |
| Cobertura demanda diurna | 68.0% |
| Excedentes | 0 kWh/mes |
| Ahorro estimado | $379.440/mes · $4.553.280/año |
| CO₂ evitado | 612 kg/mes |
| Rendimiento específico | 123,6 kWh/kWp/mes |
| Performance ratio medido | 0.72 |

#### Oportunidades ERNC identificadas en la visita

**Hallazgos**

- **🌿 ERNC-01 · Sin evaluación de autoconsumo con energías renovables** — Impacto medio · Energías renovables. No se ha evaluado la incorporación de generación solar fotovoltaica u otra fuente renovable para autoconsumo, pese a disponer de cubierta o superficie útil y de un consumo eléctrico diurno relevante. **Evidencia:** Hay interés y algunas prospecciones básicas de sistemas de autoconsumo, pero estos no cuentan con un dimensionamiento.

**Recomendaciones**

- **🌿 REC-ERNC-01 · Estudio e instalación de autoconsumo solar fotovoltaico** — Prioridad media · Inversión: alto costo · Plazo: Largo plazo (6-12 meses). Realizar una prefactibilidad técnica y económica considerando cubierta disponible, curva de consumo y normativa de generación distribuida. Dimensionar el sistema para maximizar el autoconsumo. **Ahorro estimado:** 20-50% del consumo eléctrico diurno. **Observación:** Propuesta a evaluar de 6.6kWp nominales

#### Oportunidades de optimización y seguimiento

- Revisar sombreamiento, limpieza de paneles, orientación e inclinación, y el estado del inversor para recuperar el rendimiento esperado.
- Solicitar prefactibilidad técnica y económica de las medidas ERNC identificadas, incluyendo cotizaciones y verificación de requisitos de conexión o permisos.
- Validar el recurso disponible y la superficie utilizable antes de comprometer la inversión.

#### Indicadores de seguimiento

- Registrar mensualmente la generación del sistema y, si aplica, la energía inyectada a la red.
- Comparar la generación medida con la estimada y analizar desviaciones superiores al 10%.
- Medir el consumo total y el consumo diurno para recalcular autoconsumo y cobertura.
- Revisar el performance ratio y la disponibilidad del sistema, incluyendo limpieza y mantenciones.
- Actualizar el ahorro económico y el CO₂ evitado con los precios y factores vigentes.

## 2. Principales falencias detectadas

Se identificaron 13 hallazgos. La distribución por impacto es: crítico: 0, alto: 3, medio: 10, bajo: 0.

### Distribución por energético

| Energético | Hallazgos |
| --- | ---: |
| Electricidad | 13 |

### 💡 Iluminación

#### 💡 ILUM-03 · Iluminación sin zonificación ni control de presencia

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 💡 Iluminación

La iluminación permanece encendida de forma homogénea durante toda la jornada, incluso en sectores sin ocupación como bodegas, baños, vitrinas o áreas de preparación cerradas. No se observan sensores, temporizadores ni circuitos independientes.

**Justificación técnica:** Las 115 luminarias LED operan unas 12 h/día sin zonificación ni sensores; bodegas y zonas de tránsito permanecen encendidas aunque no estén en uso.

**Recomendación asociada:** REC-ILUM-02

### 🧊 Refrigeración y congelación

#### ❄️ CONG-01 · Acumulación de escarcha en evaporadores

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** ❄️ Congelación

Se observa escarcha o hielo acumulado en evaporadores, paredes o puertas de congeladores. El ciclo de descongelación no se realiza de forma programada o no se registra.

**Justificación técnica:** Los 5 congeladores operan 24 h en un ambiente cálido y húmedo, con aperturas frecuentes; esto favorece la formación de escarcha en los evaporadores y reduce su rendimiento.

**Recomendación asociada:** REC-CONG-01

#### ❄️ CONG-03 · Cadena de frío sin control documentado

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** ❄️ Congelación

La operación de equipos de congelación se basa en la experiencia del personal, sin registros formales de temperatura, setpoints, ciclos de descongelación ni mantenciones. No se identifican termómetros calibrados en todos los equipos.

**Justificación técnica:** Se controla la temperatura de forma manual, pero sin un registro escrito por equipo; ante los cortes de suministro frecuentes no queda trazabilidad de cuánto tiempo estuvo cada congelador fuera de rango.

**Recomendación asociada:** REC-CONG-03

#### 🧊 REFR-06 · Equipos de frío próximos a fuentes de calor o sin ventilación

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 🧊 Refrigeración

Refrigeradores, congeladores o vitrinas se encuentran junto a hornos, planchas, exposición solar directa o en espacios sin ventilación suficiente, con las rejillas posteriores obstruidas.

**Justificación técnica:** Los equipos se encuentra en lugares que podría no optimizar su ventilación adecuada.

**Recomendación asociada:** REC-REFR-06

### 🌡️ Climatización y ventilación

#### 🌡️ CLIM-02 · Equipos de climatización sin mantención periódica

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 🌡️ Climatización

Se observan equipos split o de aire acondicionado con filtros sucios, unidades exteriores obstruidas o sin registro de mantención. En algunos casos se desconoce la fecha de la última limpieza.

**Justificación técnica:** Los equipos cuentan con un sistema no documentado de mantenimiento, aunque se hace revisión uno o dos veces al año para su chequeo operacional.

**Recomendación asociada:** REC-CLIM-02

#### 🌡️ CLIM-05 · Uso inapropiado de equipamiento

**Impacto:** Alto · **Energético:** Electricidad · **Categoría:** 🌡️ Climatización

Aire acondicionado se encuentra operando para usos que no corresponden al confort térmico. Esta práctica genera un consumo energético innecesario, ya que el espacio no requiere mantener condiciones estrictas de confort térmico ni control ambiental continuo. Además, la operación prolongada del equipo incrementa los costos de electricidad y acelera el desgaste de los componentes del sistema de climatización. Considerando el alto consumo de este tipo de equipamiento , esta situación representa una oportunidad relevante de mejora mediante la redefinición de los criterios de uso del equipo. Se estima que la reducción o eliminación de este uso innecesario puede generar ahorros energéticos directos sin afectar la calidad ni las condiciones de almacenamiento de los productos.

**Justificación técnica:** Uno de los dos equipos de aire acondicionado se usa para mantener fresca la bodega de dulces y huevos, función de conservación para la que un split de confort no está diseñado.

**Recomendación asociada:** REC-CLIM-05

### 🏠 Envolvente e infiltraciones

#### 🏠 ENV-02 · Infiltraciones de aire en puertas y ventanas

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 🏠 Envolvente térmica

Se detectan corrientes de aire, holguras y falta de burletes en puertas y ventanas. Las puertas de acceso permanecen abiertas durante la operación y no existen cortinas de aire.

**Justificación técnica:** Se observan infiltraciones en puertas y ventanas del área de ventas y la bodega climatizada; con la alta humedad de la isla, esto agrega carga latente a los equipos de aire acondicionado.

**Recomendación asociada:** REC-ENV-02

#### 🏠 KB-ENV-01 · Falta de aislamiento térmico de accesos y ventanales

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 🏠 Envolvente térmica

La falta de aislamiento térmico en accesos y ventanales genera importantes pérdidas energéticas y puede afectar el confort interior, por lo que implementar mejoras pasivas permitiría reducir el consumo energético y mejorar la experiencia de los usuarios.

**Justificación técnica:** Las superficies vidriadas del área de ventas y los accesos sin aislación generan ganancias térmicas importantes que obligan a operar el aire acondicionado por más horas.

**Recomendación asociada:** REC-ENV-02

### 🎯 Gestión, tarifas y potencia contratada

#### 🎯 GEST-01 · Ausencia de un sistema formal de gestión energética

**Impacto:** Alto · **Energético:** Electricidad · **Categoría:** 🎯 Gestión energética

No existe un responsable designado, una línea base de consumo, indicadores clave ni un procedimiento de revisión periódica. Las acciones energéticas son reactivas y no se documentan.

**Justificación técnica:** Existen prácticas básicas, como el monitoreo manual de temperaturas, pero no hay un responsable energético formal, metas de consumo ni procedimientos escritos.

**Recomendación asociada:** REC-GEST-01

#### 🎯 GEST-02 · Falta de medición y monitoreo de consumos

**Impacto:** Alto · **Energético:** Electricidad · **Categoría:** 🎯 Gestión energética

Se dispone solo de la facturación mensual o de remarcadores sin registro sistemático. No se separan consumos por área, proceso o equipo, ni se comparan mes a mes.

**Justificación técnica:** El local tiene dos medidores con un consumo cercano a 2.000 kWh/mes (unos $420.000), pero no se registran ni comparan los consumos de cada medidor mes a mes.

**Recomendación asociada:** REC-GEST-02

#### 📋 GEST-03 · Personal sin capacitación en buenas prácticas energéticas

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 📋 Gestión operacional

El personal no ha recibido orientación sobre el uso eficiente de equipos, apagado de luces, manejo de puertas de frío o control de temperaturas. Las prácticas dependen de cada turno.

**Justificación técnica:** El personal no ha recibido orientación sobre buenas prácticas como el manejo de puertas de vitrinas y congeladores, el apagado de luces en zonas sin uso o el uso del aire acondicionado.

**Recomendación asociada:** REC-GEST-03

#### 📋 GEST-04 · Operación de equipos fuera del horario de atención

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 📋 Gestión operacional

Luces, climatización, equipos de cocción y letreros permanecen encendidos después del cierre o antes de la apertura. No existe una lista de verificación de cierre.

**Justificación técnica:** No existe diferenciación horaria de funcionamiento de equipos re refrigeración o clima cuando están fuera de atención a público.

**Recomendación asociada:** REC-GEST-04

### 🌿 Energías renovables

#### 🌿 ERNC-01 · Sin evaluación de autoconsumo con energías renovables

**Impacto:** Medio · **Energético:** Electricidad · **Categoría:** 🌿 Energías renovables

No se ha evaluado la incorporación de generación solar fotovoltaica u otra fuente renovable para autoconsumo, pese a disponer de cubierta o superficie útil y de un consumo eléctrico diurno relevante.

**Justificación técnica:** Hay interés y algunas prospecciones básicas de sistemas de autoconsumo, pero estos no cuentan con un dimensionamiento.

**Recomendación asociada:** REC-ERNC-01

## 3. Recomendaciones de mejora energética

Las 17 medidas propuestas se ordenan por nivel de inversión. La prioridad considera el impacto potencial, el costo y la facilidad de implementación.

### Bajo costo

#### 🧊 REC-REFR-04 · Ajuste de setpoints y control de temperaturas

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-15% del consumo de refrigeración · **Plazo:** Inmediato (0-30 días)

Ajustar las temperaturas de consigna a los requisitos sanitarios y de conservación de cada producto, instalar termómetros visibles y registrar los valores al menos dos veces al día.

**Beneficio esperado:** Evita el frío excesivo innecesario, mejora el control de inocuidad y facilita la detección temprana de fallas.

**Observación del consultor:** Ajustar las vitrinas de lácteos y cecinas a unos 3–5 °C y los congeladores a unos -18 °C, revisando que ningún equipo opere a temperaturas más bajas de lo requerido.

#### 🧊 REC-KB-REFR-01 · Control activo de puntos de temperatura equipos de refrigeración

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-20% de los quipos de frío · **Plazo:** Corto plazo (1-3 meses)

Realizar un control periódico de las temperaturas de conservación y establecer un plan de mantenimiento preventivo para los equipos de refrigeración. Se recomienda además verificar el estado de sellos, burletes y condensadores, manteniendo estos últimos limpios para optimizar el rendimiento energético. Asimismo, evaluar la necesidad real de mantener todos los equipos operativos de manera permanente según la demanda efectiva de productos.

**Observación del consultor:** Verificar a diario con termómetro las temperaturas de las 7 vitrinas refrigeradas y ajustar el termostato según el producto almacenado, evitando operar más frío de lo necesario.

#### ❄️ REC-CONG-01 · Descongelación y control de escarcha

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-15% del consumo de congelación · **Plazo:** Inmediato (0-30 días)

Establecer un calendario de descongelación según las instrucciones del fabricante, verificar el funcionamiento de resistencias y desagües, y registrar la actividad.

**Beneficio esperado:** Restablece la transferencia de frío, reduce el tiempo de operación del compresor y mejora la conservación de los productos.

**Observación del consultor:** Descongelar periódicamente los 5 congeladores cuando la escarcha supere unos 5 mm, aprovechando los momentos de menor venta y trasladando temporalmente los productos.

**Atiende hallazgos:** CONG-01

#### 🧊 REC-REFR-01 · Gestión diferenciada de equipos de refrigeración

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 10-25% del consumo de refrigeración · **Plazo:** Inmediato (0-30 días)

Definir que vitrinas y mesones refrigerados se usen para exhibición y apoyo de corto plazo, y que el almacenamiento prolongado se realice en refrigeradores o cámaras cerradas. Implementar rotación FIFO y señalización de equipos.

**Beneficio esperado:** Reduce el consumo base de refrigeración, mejora la conservación de alimentos y prolonga la vida útil de los equipos de exhibición.

**Observación del consultor:** Diferenciar el uso de las vitrinas: concentrar en las de almacenamiento los productos de baja rotación y evaluar si alguna vitrina de exhibición puede apagarse en temporada baja.

#### 🎯 REC-GEST-01 · Implementar un sistema simple de gestión energética

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Media · **Ahorro estimado:** 5-15% del consumo total · **Plazo:** Mediano plazo (3-6 meses)

Designar un responsable, establecer una línea base de consumo, definir indicadores simples (kWh/mes, costo por venta o por m²) y realizar revisiones mensuales con metas de mejora.

**Beneficio esperado:** Sostiene los ahorros en el tiempo, permite detectar desviaciones y prepara a la empresa para programas como el Sello de Eficiencia Energética.

**Observación del consultor:** Designar a la propietaria como responsable energética, fijar una meta de reducción (por ejemplo, 10% en un año) y revisar en forma mensual consumos, temperaturas y mantenciones.

**Atiende hallazgos:** GEST-01

#### 🧊 REC-REFR-02 · Limpieza programada de condensadores y serpentines

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-15% del consumo de refrigeración · **Plazo:** Inmediato (0-30 días)

Incorporar la limpieza de condensadores, serpentines y rejillas en un plan trimestral, con registro de la actividad y verificación de la ventilación alrededor de los equipos.

**Beneficio esperado:** Mejora la transferencia de calor, reduce el tiempo de operación del compresor y disminuye el riesgo de fallas.

**Observación del consultor:** Limpiar cada tres meses los condensadores de vitrinas y congeladores; el polvo y la salinidad del ambiente reducen su capacidad y aumentan el consumo.

#### 🌡️ REC-CLIM-02 · Mantención periódica de equipos de climatización

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-15% del consumo de climatización · **Plazo:** Corto plazo (1-3 meses)

Programar limpieza de filtros y serpentines al menos una vez al año, verificar carga de refrigerante y estado de unidades exteriores, con registro de cada intervención.

**Beneficio esperado:** Mantiene la eficiencia del equipo, mejora la calidad del aire interior y reduce el riesgo de fallas costosas.

**Observación del consultor:** Programar al menos dos mantenciones al año para ambos equipos (limpieza de filtros, serpentines y revisión de refrigerante) y dejarlas registradas, considerando el ambiente salino de la isla.

**Atiende hallazgos:** CLIM-02

#### 🎯 REC-GEST-02 · Medición y monitoreo de consumos

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Media · **Ahorro estimado:** 5-10% del consumo total · **Plazo:** Corto plazo (1-3 meses)

Registrar mensualmente la facturación y, si es posible, instalar remarcadores o medidores por área. Mantener una planilla con consumos, costos, producción y observaciones.

**Beneficio esperado:** Permite verificar el impacto de las medidas, comparar períodos y priorizar nuevas acciones con información confiable.

**Observación del consultor:** Registrar cada mes los kWh de ambos medidores y el gasto en GLP, para identificar qué circuitos concentran el consumo y evaluar el efecto de las medidas implementadas.

**Atiende hallazgos:** GEST-02

#### 📋 REC-GEST-04 · Protocolo de cierre y control de horarios

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 3-10% del consumo total · **Plazo:** Inmediato (0-30 días)

Crear una lista de verificación de cierre que incluya luces, climatización, equipos de cocción, letreros y equipos en standby. Asignar un responsable y registrar el cumplimiento.

**Beneficio esperado:** Reduce el consumo fuera de horario, evita riesgos operacionales y genera hábitos sostenibles.

**Observación del consultor:** Definir una rutina de cierre que apague iluminación de exhibición, aire acondicionado y equipos no esenciales fuera del horario de atención, manteniendo solo la cadena de frío.

**Atiende hallazgos:** GEST-04

#### 🏠 REC-ENV-02 · Sellamiento de infiltraciones en la envolvente

**Prioridad:** Alta · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-15% del consumo de climatización · **Plazo:** Corto plazo (1-3 meses)

Instalar burletes en puertas y ventanas, ajustar cierrapuertas y sellar pasos de instalaciones. Evaluar cortinas de aire en accesos de alta circulación.

**Beneficio esperado:** Reduce las pérdidas por infiltración, mejora el confort y disminuye la carga de climatización con inversión mínima.

**Observación del consultor:** Sellar con burletes y silicona las puertas y ventanas del área de ventas y de la bodega climatizada, e instalar cierrapuertas para reducir el ingreso de aire caliente y húmedo.

**Atiende hallazgos:** ENV-02, KB-ENV-01

#### 📋 REC-GEST-03 · Capacitación y cultura energética

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 3-8% del consumo total · **Plazo:** Corto plazo (1-3 meses)

Realizar charlas breves al personal, entregar procedimientos escritos y asignar responsables por turno para el apagado de equipos, manejo de frío y control de temperaturas.

**Beneficio esperado:** Asegura la consistencia de las buenas prácticas y aumenta la adherencia a las medidas de bajo costo.

**Observación del consultor:** Hacer una charla breve al personal sobre cierre de puertas de equipos de frío, carga ordenada de vitrinas, uso del aire acondicionado y apagado de iluminación en zonas sin uso.

**Atiende hallazgos:** GEST-03

#### 🧊 REC-REFR-03 · Recambio de sellos y cortinas de frío

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 3-10% del consumo de refrigeración · **Plazo:** Corto plazo (1-3 meses)

Reemplazar empaquetaduras deterioradas, ajustar bisagras y verificar el cierre hermético de puertas. En vitrinas abiertas, evaluar cortinas de tiras o puertas de vidrio.

**Beneficio esperado:** Reduce la infiltración de aire caliente y humedad, disminuye la formación de escarcha y el consumo del compresor.

**Observación del consultor:** Se requiere una planificación de recambio de sellos que se ajuste a la realidad de la dificultad logística para encontrar y adquirir repuestos adecuados.

#### ❄️ REC-CONG-03 · Registro y control documentado de la cadena de frío

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Media · **Ahorro estimado:** 5-10% del consumo de congelación · **Plazo:** Corto plazo (1-3 meses)

Implementar una planilla simple o aplicación para registrar temperaturas, setpoints, descongelaciones y mantenciones. Definir límites de control y acciones correctivas.

**Beneficio esperado:** Mejora la inocuidad, detecta desviaciones de consumo y proporciona evidencia para auditorías y programas de calidad.

**Observación del consultor:** Llevar una planilla diaria de temperatura por congelador (mañana y cierre) y anotar la hora y duración de cada corte de luz, para decidir cuándo un producto debe descartarse.

**Atiende hallazgos:** CONG-03

#### 🧊 REC-REFR-06 · Reubicación y ventilación de equipos de frío

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 5-10% del consumo de refrigeración · **Plazo:** Corto plazo (1-3 meses)

Separar los equipos de frío de hornos, planchas y exposición solar directa, despejar las rejillas y asegurar espacio suficiente para la circulación de aire.

**Beneficio esperado:** Mejora el rechazo de calor, reduce el esfuerzo del compresor y evita sobreconsumos por operación en condiciones desfavorables.

**Observación del consultor:** Dejar al menos 10 cm de separación entre la parte trasera de los equipos y los muros, y alejarlos de vidrios con sol directo y de otras fuentes de calor.

**Atiende hallazgos:** REFR-06

#### 💡 REC-ILUM-02 · Zonificación y control automático de iluminación

**Prioridad:** Media · **Inversión:** Bajo costo · **Complejidad:** Baja · **Ahorro estimado:** 10-25% del consumo de iluminación · **Plazo:** Corto plazo (1-3 meses)

Separar circuitos por zona funcional e incorporar sensores de presencia en baños, bodegas y áreas de paso, junto con temporizadores para letreros y fachadas.

**Beneficio esperado:** Reduce las horas de operación innecesarias y evita que la iluminación permanezca encendida en sectores desocupados.

**Observación del consultor:** Separar circuitos por zona (ventas, bodega, tránsito) e instalar sensores de presencia en bodegas y pasillos; limpiar las luminarias, que hoy presentan suciedad.

**Atiende hallazgos:** ILUM-03

### Alto costo

#### 🌿 REC-ERNC-01 · Estudio e instalación de autoconsumo solar fotovoltaico

**Prioridad:** Media · **Inversión:** Alto costo · **Complejidad:** Alta · **Ahorro estimado:** 20-50% del consumo eléctrico diurno · **Plazo:** Largo plazo (6-12 meses)

Realizar una prefactibilidad técnica y económica considerando cubierta disponible, curva de consumo y normativa de generación distribuida. Dimensionar el sistema para maximizar el autoconsumo.

**Beneficio esperado:** Reduce la dependencia de la red, estabiliza costos y mejora el posicionamiento de sostenibilidad del negocio.

**Observación del consultor:** Propuesta a evaluar de 6.6kWp nominales

**Atiende hallazgos:** ERNC-01

#### 🌡️ REC-CLIM-05 · Reemplazo por equipamiento adecuado

**Prioridad:** Media · **Inversión:** Alto costo · **Complejidad:** Media · **Ahorro estimado:** entre 8-15% consumos eléctricos para climatización · **Plazo:** Largo plazo (6-12 meses)

Revisar y optimizar el uso de los equipos de climatización por otros que sean adecuados al requerimiento base, asegurando que su operación responda únicamente a necesidades reales del recinto. La correcta gestión de estos equipos puede contribuir a reducir el consumo de energía eléctrica, disminuir los costos de operación y prolongar la vida útil de los sistemas de climatización, sin afectar las condiciones requeridas para el almacenamiento de productos.

**Beneficio esperado:** Mejoramiento de la performance energética de climatización del establecimiento, mediante el uso apropiado con las herramientas adecuadas al requerimiento base del establecimiento.

**Observación del consultor:** Evaluar el reemplazo del aire acondicionado de la bodega por un refrigerador o una pequeña cámara de frío comercial para dulces y huevos, con control de temperatura propio.

**Atiende hallazgos:** CLIM-05

### Vista por uso final

| Uso final | Recomendaciones | Inversión predominante |
| --- | --- | --- |
| 🧊 Refrigeración y congelación | 🧊 Ajuste de setpoints y control de temperaturas; 🧊 Control activo de puntos de temperatura equipos de refrigeración; ❄️ Descongelación y control de escarcha; 🧊 Gestión diferenciada de equipos de refrigeración; 🧊 Limpieza programada de condensadores y serpentines; 🧊 Recambio de sellos y cortinas de frío; ❄️ Registro y control documentado de la cadena de frío; 🧊 Reubicación y ventilación de equipos de frío | Baja |
| ✨ Otros usos | 🎯 Implementar un sistema simple de gestión energética; 🎯 Medición y monitoreo de consumos; 📋 Protocolo de cierre y control de horarios; 🏠 Sellamiento de infiltraciones en la envolvente; 📋 Capacitación y cultura energética; 🌿 Estudio e instalación de autoconsumo solar fotovoltaico | Alta |
| 🌡️ Climatización y ventilación | 🌡️ Mantención periódica de equipos de climatización; 🌡️ Reemplazo por equipamiento adecuado | Alta |
| 💡 Iluminación | 💡 Zonificación y control automático de iluminación | Baja |

## 4. Plan de acción sugerido

El siguiente plan ordena las medidas según horizonte de implementación. Se sugiere revisar los avances en cada visita de seguimiento y ajustar las metas según los resultados medidos.

| Prioridad | Acción | Inversión | Plazo | Ahorro referencial |
| --- | --- | --- | --- | --- |
| Alta | 🧊 Ajuste de setpoints y control de temperaturas | Bajo costo | Inmediato (0-30 días) | 5-15% del consumo de refrigeración |
| Alta | ❄️ Descongelación y control de escarcha | Bajo costo | Inmediato (0-30 días) | 5-15% del consumo de congelación |
| Alta | 🧊 Gestión diferenciada de equipos de refrigeración | Bajo costo | Inmediato (0-30 días) | 10-25% del consumo de refrigeración |
| Alta | 🧊 Limpieza programada de condensadores y serpentines | Bajo costo | Inmediato (0-30 días) | 5-15% del consumo de refrigeración |
| Alta | 📋 Protocolo de cierre y control de horarios | Bajo costo | Inmediato (0-30 días) | 3-10% del consumo total |
| Alta | 🧊 Control activo de puntos de temperatura equipos de refrigeración | Bajo costo | Corto plazo (1-3 meses) | 5-20% de los quipos de frío |
| Alta | 🌡️ Mantención periódica de equipos de climatización | Bajo costo | Corto plazo (1-3 meses) | 5-15% del consumo de climatización |
| Alta | 🎯 Medición y monitoreo de consumos | Bajo costo | Corto plazo (1-3 meses) | 5-10% del consumo total |
| Alta | 🏠 Sellamiento de infiltraciones en la envolvente | Bajo costo | Corto plazo (1-3 meses) | 5-15% del consumo de climatización |
| Media | 📋 Capacitación y cultura energética | Bajo costo | Corto plazo (1-3 meses) | 3-8% del consumo total |
| Media | 🧊 Recambio de sellos y cortinas de frío | Bajo costo | Corto plazo (1-3 meses) | 3-10% del consumo de refrigeración |
| Media | ❄️ Registro y control documentado de la cadena de frío | Bajo costo | Corto plazo (1-3 meses) | 5-10% del consumo de congelación |
| Media | 🧊 Reubicación y ventilación de equipos de frío | Bajo costo | Corto plazo (1-3 meses) | 5-10% del consumo de refrigeración |
| Media | 💡 Zonificación y control automático de iluminación | Bajo costo | Corto plazo (1-3 meses) | 10-25% del consumo de iluminación |
| Alta | 🎯 Implementar un sistema simple de gestión energética | Bajo costo | Mediano plazo (3-6 meses) | 5-15% del consumo total |
| Media | 🌿 Estudio e instalación de autoconsumo solar fotovoltaico | Alto costo | Largo plazo (6-12 meses) | 20-50% del consumo eléctrico diurno |
| Media | 🌡️ Reemplazo por equipamiento adecuado | Alto costo | Largo plazo (6-12 meses) | entre 8-15% consumos eléctricos para climatización |

### Metas y seguimiento recomendado

- Designar un responsable interno para la gestión energética y registrar mensualmente consumos, costos y principales indicadores.
- Establecer una meta inicial de reducción de 5% a 10% del consumo anual respecto de la línea base, sujeta a verificación.
- Revisar mensualmente la facturación eléctrica y de combustibles, verificando tarifa, potencia contratada y factor de potencia.
- Mantener un registro de mantenciones preventivas y de temperaturas de operación de equipos de frío.
- Documentar las acciones implementadas y sus resultados para consolidar la mejora continua.

### Acuerdos y próximos pasos

- Durante la visita técnica realizada mediante videollamada, se acordó elaborar un informe borrador que incluirá los principales hallazgos, oportunidades de mejora y recomendaciones en materia de eficiencia energética identificadas durante la evaluación. Una vez remitido el documento, el cliente realizará una revisión de su contenido con el fin de validar la información levantada, antecedentes operacionales y observaciones asociadas a su instalación. Posteriormente, ambas partes coordinarán la entrega de comentarios y eventuales ajustes para la emisión de la versión final del informe. Asimismo, el cliente manifestó su disposición a analizar las recomendaciones propuestas y evaluar su factibilidad de implementación de acuerdo con las necesidades y recursos disponibles del negocio.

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

El puntaje global se calcula como el promedio simple de las 7 dimensiones evaluadas. Las secciones con puntaje 0 se excluyen del promedio.

### Alcance del diagnóstico

- Inspección visual y levantamiento de información en terreno, complementado con antecedentes declarados por la empresa.
- Diagnóstico de nivel básico, orientado a identificar oportunidades de mejora y priorizar acciones; no reemplaza una auditoría energética detallada ni un proyecto de ingeniería.
- Los ahorros y costos son estimaciones referenciales. Deben validarse mediante mediciones, análisis de facturación y cotizaciones formales.
- La implementación de medidas eléctricas, de gas o de combustibles debe ser ejecutada por profesionales o instaladores certificados cuando corresponda.

### Antecedentes de la visita

- **Fecha:** 04 de noviembre de 2026
- **Asesor:** Carlos Campos
- **Grado de consumo:** Moderado
- **Clasificación global:** Deficiente
- **Generado:** 11-12-2026, 11:48:04 a. m.

---

Reporte de mentorías energéticas. Debe ser revisado y validado por el consultor energético antes de su entrega al cliente.
