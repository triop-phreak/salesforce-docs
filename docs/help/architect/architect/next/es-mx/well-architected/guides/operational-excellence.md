---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: b618caa072c7eecb9e5ca4ee3a7ea5dc2d83477fe0874a8fc9c6c41a72584f52
title: Excelencia operativa
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/well-architected/guides/operational-excellence.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/operational-excellence.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 5c41942e139f397cefa7c7c5b6fa7cc992ff72ea1f1c833f7f17e8250cbb39dd
products:
  - Marco bien estructurado
  - Architect Site Content Repo
---
# Excelencia operativa

<img style="width:100%;margin:1rem 0" src="https://architect.salesforce.com/ns-assets/well-architected/operational-excellence-banner.png" alt="Excelencia operativa">

## Descripción general

Las excelentes soluciones de Salesforce no se crean una vez, se refinan continuamente. Incruste la excelencia operativa en sus sistemas monitoreando el desempeño de sus soluciones y perfeccionando el modo en que funcionan, de modo que ofrezcan valor de negocio de forma predecible y se recuperen rápidamente cuando algo se interrumpa.

El descuido de la excelencia operativa tiene consecuencias predecibles en las soluciones. Los procesos de implementación manuales se convierten en cuellos de botella que ralentizan la entrega de funciones y aumentan el riesgo de error. El monitoreo inadecuado retrasa la detección de incidentes hasta que los usuarios reportan problemas, ampliando la duración del impacto y erosionando Trust. Falta automatización requiere que los equipos de operaciones crezcan proporcionalmente con la complejidad de la solución, creando trayectorias de costos insostenibles. Un trabajo por lotes mal monitoreado que falla puede dañar los datos o los procesos descendentes antes de que alguien se dé cuenta.

Las soluciones diseñadas para la excelencia operativa permiten a los equipos observar el comportamiento del sistema a través de un monitoreo integral, implementar cambios de forma segura utilizando oportunidades en curso automatizadas, responder a incidentes de forma efectiva con procedimientos predefinidos y aprender de la experiencia operativa a través de revisiones irreprochables. Estas funciones se agravan con el tiempo. Los equipos que invierten pronto en cimientos operativos entregan funciones con mayor rapidez y fiabilidad que los equipos que posponen problemas operativos hasta que los problemas de producción fuerzan la inversión reactiva.

La excelencia operativa conecta con otros pilares arquitectónicos directamente. La [fiabilidad](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/reliability.html) depende del monitoreo que detecta fallos y la automatización que permite una recuperación rápida. [Confianza](https://staging.architect.salesforce.com/docs/architect/es-mx/well-architected/guide/trust.html) requiere prácticas seguras del ciclo de vida del desarrollo y seguimientos de auditoría para los cambios operacionales. La optimización de recursos se beneficia de la mejora continua informada por telemetría operativa. La optimización de costos requiere eficiencia de implementación y automatización que evite el crecimiento de los gastos operativos. Juntos, estos pilares crean soluciones que entregan valor de negocio continuo con inversión operativa sostenible.

Salesforce opera la infraestructura: los servidores, la base de datos, el tiempo de ejecución y la red. Lo que opera es todo lo que se creó sobre él: los metadatos que definen su solución, la configuración que rige su comportamiento, los datos que fluyen a través de ella, las integraciones que la conectan y los agentes que actúan dentro de ella.

Esta división de responsabilidad da forma a cada decisión operativa que toma. Aunque Salesforce garantiza que la plataforma está disponible, tiene un desempeño y es segura, debe diseñar soluciones que sean observables, implementables, automatizables y recuperables. La arquitectura de múltiples arrendatarios de la plataforma significa que los problemas operativos en su solución pueden desencadenar límites reguladores que fallan transacciones individuales y bloqueos de filas o conflictos de recursos que se producen en cascada en su organización. No puede atornillar la observabilidad, la seguridad de implementación o la preparación para incidentes después del hecho sin esfuerzo adicional o trabajo de renovación.

En esta guía, aprenderá cómo diseñar e implementar las prácticas operativas (monitoreo, automatización de implementación, respuesta ante incidentes y mejora continua) que convierten las soluciones de Salesforce en sistemas fiables y sostenibles.

## Principios de diseño

Utilice estos principios para guiar sus decisiones de arquitectura para la excelencia operativa en la plataforma.

- **Evolucione con la observabilidad.** Diseñe la observabilidad integral desde la versión inicial en vez de actualizar instrumentación de forma reactiva después de que surjan problemas. Los sistemas observables revelan cómo se comportan realmente en condiciones reales, lo que permite mejoras arquitectónicas dirigidas por datos y un diagnóstico rápido de problemas. La observabilidad es una preocupación arquitectónica que da forma al diseño de soluciones desde el principio: la instrumentación, el monitoreo y las decisiones de recopilación de telemetría afectan a modelos de datos, patrones de integración y límites de componentes.

- **Estandarice los procedimientos operativos.** Configuración de versión y procedimientos operativos en control de origen junto con código de aplicación. Las operaciones codificadas permiten implementaciones automatizadas de Salesforce DX, la automatización de actualizaciones de sandbox y las implementaciones de metadatos que se ejecutan de forma coherente en entornos. Knowledge tribal sobre la configuración de la organización se transforma en secuencias de comandos ejecutables que cualquier miembro del equipo puede ejecutar. Cuando los procedimientos viven en control de versiones, evolucionan a través de los mismos ciclos de revisión y mejora que las funciones de la aplicación, creando patrones operativos reproducibles que reducen significativamente la desviación de la configuración. Implemente un Centro de excelencia.

- **Abrace una cultura de DevOps.** Desglose los silos organizativos entre equipos de desarrollo, operaciones y negocio. La responsabilidad compartida de los resultados de la solución sustituye el lanzamiento de trabajo sobre paredes. La cultura de DevOps reduce la fricción, acelera los bucles de comentarios y crea responsabilidad por el impacto operativo. Los arquitectos activan DevOps a través de opciones de tecnología que admiten la colaboración y a través de la defensa organizativa que elimina barreras estructurales a la responsabilidad compartida.

- **Automatice para mayor eficiencia.** Automatice tareas operativas repetitivas para eliminar el trabajo manual, reducir los errores humanos y permitir que las operaciones se amplíen mientras optimiza el costo y el uso de recursos. Las operaciones manuales repetidas frecuentemente son buenos candidatos para la automatización. Mida el valor de automatización a través de horas ahorradas, reducción de errores y capacidad operativa creada.

- **Aprenda de todos los eventos operativos.** Extraiga el aprendizaje organizativo de incidentes, anomalías de desempeño, fallos inmediatos y operaciones satisfactorias. Las autopsias sin culpa se centran en mejoras del sistema en vez de fallos individuales, creando seguridad psicológica para una evaluación honesta. La telemetría operativa revela patrones entre incidentes que permiten la prevención proactiva. La cultura de aprendizaje transforma la experiencia operativa en una capacidad organizativa que se agrava con el tiempo.

## Operaciones de plataforma: Lo que gestiona Salesforce

Comprender qué opera Salesforce le ayuda a centrar los esfuerzos de diseño operativo en lo que controla. La plataforma gestiona problemas de infraestructura que requerirían equipos exclusivos en entornos de TI tradicionales:

- **Fiabilidad y desempeño de la infraestructura:** Salesforce monitorea y mantiene la capacidad del servidor, el desempeño de la base de datos, la disponibilidad de la red y los sistemas de almacenamiento en todas las instancias. El estado de la plataforma aparece en [status.salesforce.com](http://status.salesforce.com) con actualizaciones de incidentes en tiempo real y plazos de mantenimiento planificados.
- **Actualizaciones y parches de plataforma:** Tres versiones principales al año (Primavera, Verano, Invierno) entregan nuevas funciones, parches de seguridad y mejoras de desempeño. Salesforce gestiona la cronología de versiones, la compatibilidad y el desuso de versiones de API y la gestión de cambios para cambios a nivel de plataforma. Pruebe su solución con versiones en entornos sandbox antes de la implementación de producción.
- **Gestión de recursos de múltiples arrendatarios:** Existen límites reguladores para mantener la equidad de la infraestructura compartida: como está ejecutando en los mismos recursos que otros clientes, Salesforce aplica límites a cosas como el tiempo de CPU, el tamaño de pila, las consultas de Lenguaje de consulta de objetos de Salesforce (SOQL), las declaraciones de Lenguaje de manipulación de datos (DML) y las llamadas de API de modo que ningún arrendatario pueda consumir capacidad en exceso. Aunque Salesforce realiza un seguimiento del uso general y permite a los clientes solicitar asignaciones más altas para algunos límites (como llamadas de API) a través de niveles de licencia, los límites reguladores de Apex por transacción se fijan y se aplican del mismo modo para todos.
- **Operaciones de seguridad de plataforma principales:** Los equipos de seguridad de Salesforce monitorean las amenazas, gestionan la revelación y el parcheo de vulnerabilidades, mantienen certificaciones de seguridad y responden a incidentes de seguridad a nivel de plataforma. Esta seguridad fundamental crea la línea base sobre la que crea controles de seguridad específicos de soluciones.
- **Recuperación de desastres y continuidad del negocio:** Salesforce mantiene centros de datos distribuidos geográficamente, prueba procedimientos de recuperación de desastres y mantiene sistemas redundantes que activan la conmutación por error sin acción del cliente. La recuperación a nivel de plataforma se produce de forma transparente durante fallos de infraestructura.

Estas operaciones de plataforma crean la base sobre la que construye. No aprovisiona servidores, parchea bases de datos o diseña la recuperación de desastres para la infraestructura. Sin embargo, sigue siendo responsable de todo lo que cree y configure sobre esta base.

## Operaciones de solución: Lo que diseña y gestiona

El Modelo de responsabilidad compartida significa que posee excelencia operativa para todo lo que crea en Salesforce. Las operaciones de plataforma activan su trabajo pero no lo sustituyen. Sus responsabilidades operativas abarcan cinco áreas interconectadas:

### Observabilidad y monitoreo

La observabilidad es la capacidad de comprender el estado del sistema interno desde salidas externas. Las soluciones observables de Salesforce permiten a los operadores responder a preguntas sobre el comportamiento del sistema, diagnosticar fallos y validar hipótesis sin implementar nueva instrumentación para cada investigación. La distinción entre monitoreo (respuesta a preguntas conocidas con tableros predefinidos) y observabilidad (respuesta a preguntas arbitrarias con telemetría integral) importa porque los sistemas de producción generan comportamientos inesperados que superan lo que anticipó durante el diseño.

#### Marco de trabajo de observabilidad integral

Para soluciones de Salesforce, la observabilidad abarca tres tipos de señales complementarias adaptadas al modelo de múltiples arrendatarios de la plataforma:

- **Registros:** Capture eventos discretos con información contextual completa. Monitoreo de eventos proporciona Archivos de registro de eventos capturando llamadas de API, eventos de inicio de sesión, ejecución Apex, consultas SOQL, páginas Visualforce, páginas Lightning y ejecuciones de reportes con contexto de solicitud incluyendo identidad de usuario, marca de tiempo, duración y resultado. Los registros responden a preguntas como: "¿Qué usuarios experimentaron este error?" y "¿Qué cambió entre ejecuciones correctas y fallidas?"
- **Métricas:** Mediciones numéricas agregadas a lo largo del tiempo que revelan tendencias y patrones. Las mediciones incluyen índices de consumo de API, distribuciones de tiempo de CPU Apex, índices de éxito de trabajos por lotes, percentiles de latencia de integración e índices de finalización de flujos de usuarios. Las mediciones responden a preguntas como "¿Se está degradando el desempeño con el tiempo?" y "¿Nos acercamos a los límites reguladores?"
- **Rastreos:** Muestre rutas de solicitud a través de sistemas distribuidos revelando orígenes de latencia y puntos de fallo. Para soluciones de Salesforce, los rastreos pueden conectar llamadas de API síncronas con cadenas de procesamiento asíncronas, eventos de plataforma con ejecuciones de suscriptores y solicitudes de integración con respuestas del sistema externo. Los rastreos responden a preguntas como "¿Dónde se acumula la latencia en este flujo?" y "¿Qué componente falló en este proceso de múltiples pasos?"

Diseño para la observabilidad desde la arquitectura inicial. Las decisiones sobre qué tipos de eventos de Event Monitoring activar, cómo estructurar las cargas de Eventos de plataforma para la visibilidad operativa, dónde colocar puntos de control de integración y qué registro personalizado implementar dan forma a la operatividad a largo plazo de la solución. La actualización de la observabilidad en soluciones existentes requiere cambios de instrumentación que afectan a la mayoría de los componentes y corren el riesgo de introducir fallos durante el trabajo de mejora operativa.

| Fase | Aspecto | Compensaciones |
| :---- | :---- | :---- |
| **Lean Optimized**: Alta velocidad de entrega con cero sobrecarga de configuración | Registros de Monitoreo de eventos de plataforma estándar y registros de errores nativos | Se ajusta a implementaciones estándar. A medida que crece la complejidad, como operaciones asíncronas o transacciones entre varios objetos, se dedica más esfuerzo a unir información desconectada. |
| **Optimización de escala**: reconocimiento de patrones, aislamiento de umbral y ejecución rastreable | Marcos de trabajo de registro personalizados, ingreso de Registro de eventos estandarizado en vistas centralizadas y configuración de mecanismo de correlación exclusivo entre eventos de plataforma, cargas de integración y cadenas asíncronas | Aflora tendencias de desempeño sistémico y el regulador limita los riesgos de forma proactiva, y precisa el nodo de fallo en la ejecución de múltiples pasos. A medida que se amplía la huella, demanda disciplina de desarrollador coherente para integrar estos ganchos en cada nuevo activo, alejando el ancho de banda de la entrega de funciones. |
| **Gobernanza optimizada**: observabilidad comprobable y responsable más allá de las fronteras | La telemetría se mantiene en una obligación definida, controlada por el acceso y a prueba de manipulaciones, con la residencia de datos de registro y la correlación entre organizaciones preservadas entre los límites del equipo y el cumplimiento | Produce historial de nivel de auditoría y responde quién hizo qué, cuándo y quién lo vio. Requiere orquestación continua entre distintos equipos de ingeniería para preservar claves y retención, introduciendo una carga de trabajo de gobernanza significativa. |

#### Funciones de monitoreo de plataforma

Salesforce proporciona funciones de monitoreo creadas específicamente que los arquitectos deben diseñar desde el principio.

**Monitoreo de eventos** captura datos operativos detallados en su organización. Los tipos de eventos incluyen uso de API, actividad de inicio de sesión, eventos de cierre de sesión, ejecución Apex, consultas SOQL, cargas de páginas Visualforce, vistas de páginas Lightning, ejecuciones de reportes, archivos adjuntos de documentos, transferencias de contenido y eventos personalizados que defina. Monitoreo de eventos proporciona la base para el análisis de seguridad, la optimización de desempeño, la planificación de capacidad y los reportes de cumplimiento.

Active Monitoreo de eventos para entornos de producción y establezca la exportación automatizada de Archivos de registro de eventos a plataformas de agregación externas. La retención nativa está limitada para la mayoría de los tipos de eventos, es insuficiente para el análisis de tendencias, la planificación de capacidad y los requisitos de cumplimiento. La agregación externa permite el análisis histórico, la correlación con la telemetría de compañía desde otros sistemas, análisis avanzados y periodos de retención que coinciden con los requisitos normativos.

**Proactive Monitoring** evalúa continuamente su organización en busca de riesgos de desempeño y capacidad de ampliación, alertando sobre señales predefinidas antes de que se conviertan en incidentes visibles para el usuario. Proactive Monitoring detecta patrones que incluyen picos de límite de solicitudes de API que se acercan a la asignación diaria, fallos de ejecución Apex simultáneos que indican contención de recursos compartidos, límites de filas SOQL que se acercan a umbrales reguladores y contención de bloqueo de filas que sugieren mejoras de diseño.

Proactive Monitoring utiliza un conjunto de umbrales de alerta y advertencia predefinidos gestionados por Salesforce. Para organizaciones que necesitan visibilidad de desempeño más profunda y desean investigar líneas base y tendencias, Scale Center proporciona análisis de tiempo de ejecución detallados que cubren tiempos de espera de CPU, bloqueos de filas y concurrencias, errores de límite regulador y desempeño de base de datos.

**Detección de datos** (requiere Salesforce Shield) explora campos de objetos estándar y personalizados para identificar, categorizar y remediar datos confidenciales (por ejemplo, Información de identificación personal (PII)) en texto, texto enriquecido y campos cifrados. Utiliza procesamiento de plataforma nativo con coincidencia de patrones y regex personalizado para minimizar falsos positivos. Ejecute exploraciones recurrentes (semanales o mensuales) dirigidas a registros nuevos o modificados, con exclusiones para campos ya clasificados o desusados.

Utilice hallazgos para dirigir la gobernanza descendente para actualizar clasificaciones de cumplimiento, aplicar Shield Platform Encryption, desencadenar políticas de seguridad de Event Monitoring o aplicar enmascaramiento de datos de sandbox.

**Centro de escala** proporciona visibilidad a nivel de transacciones sobre operaciones de larga ejecución, patrones de rendimiento, puntos críticos de excepciones y límites de consumo reguladores. Scale Center revela qué operaciones consumen más recursos, qué transacciones se acercan a umbrales de tiempo de espera y dónde la inversión de optimización produciría la mayor repercusión operativa.

Establezca líneas base de Scale Center durante la estabilización de la solución y vuelva a visitar las líneas base después de cada versión principal. El desempeño sin contexto es difícil de interpretar. La comparación de línea base revela si los cambios mejoraron o degradaron el desempeño, guiando las decisiones de optimización posteriores.

- **Configurar seguimiento de auditoría:** realiza un seguimiento de los cambios de configuración, incluyendo modificaciones de permisos, implementaciones de metadatos, acciones administrativas y actualizaciones de parámetros de seguridad con retención de hasta 180 días de forma nativa. Configuración Seguimiento de auditoría admite investigaciones de seguridad, validación de cumplimiento y autopsias de incidentes revelando quién cambió qué configuración y cuándo. Exporte entradas de Seguimiento de auditoría de configuración para su retención más allá de 180 días cuando los requisitos contractuales o de cumplimiento exigen plazos históricos más largos.
- **Seguimiento de auditoría de campo:** (requiere Salesforce Shield) realiza un seguimiento de los cambios de valores de campos históricos. Active Seguimiento de auditoría de campo de forma selectiva para campos que contienen datos confidenciales, datos regulados que requieren historial de cambios o datos de negocio críticos donde la comprensión de valores históricos ayuda a las operaciones y la creación de reportes de cumplimiento.
- **Comprobación del estado:** proporciona una evaluación de configuración de seguridad automatizada comparando los parámetros actuales con recomendaciones de línea base de seguridad de Salesforce. Programe revisiones trimestrales de Comprobación de estado y soluciones basadas en la priorización de riesgos para su entorno. No todos los hallazgos requieren corrección si tiene controles de compensación o tolerancias de riesgo diferentes a las recomendaciones predeterminadas, pero cada hallazgo merece una revisión deliberada.

#### Monitoreo de aplicación e integración

El monitoreo de plataforma revela el estado a nivel de la organización pero omite problemas específicos de la aplicación. Monitoree el estado de la aplicación desde la perspectiva del usuario instrumentando trayectorias de negocio críticas:

Defina procesos de usuario críticos basándose en la repercusión de negocio y monitoree índices de éxito de extremo a extremo, tiempo de realización, puntos de abandono e índices de error. Los flujos críticos normalmente incluyen actividades generadoras de ingresos (envío de pedidos, ejecución de contratos, cierre de oportunidades), actividades de gran volumen (inicio de sesión de usuario, operaciones de búsqueda, creación de registros) y actividades de cumplimiento obligatorio (captura de consentimiento, realización de derechos de titulares de datos, flujos de trabajo confidenciales de auditoría).

Procesos de instrumentos con marcadores de eventos clave que indican inicio, finalización, abandono y fallo en cada paso significativo. Alerta cuando los índices de éxito de flujos caen por debajo de umbrales aceptables o la duración supera objetivos de latencia. El monitoreo a nivel de proceso revela problemas invisibles en el monitoreo a nivel de componente porque una trayectoria de usuario que toca múltiples clases Apex, varios flujos, tres eventos de plataforma y dos integraciones externas puede fallar en cualquier punto de transición.

Monitoree el estado de integración de forma bidireccional. Realice un seguimiento de llamadas salientes a sistemas externos para índices de éxito, latencia, patrones de reintento y tipos de error. Realice un seguimiento de llamadas entrantes desde sistemas externos para patrones de volumen, fallos de autenticación, errores de validación de datos y duración del procesamiento. El monitoreo de integración a menudo revela problemas del sistema externo antes de que sus operadores los detecten, lo que permite la distribución proactiva.

Establezca SLA de integración con socios externos y monitoree el desempeño real frente a objetivos comprometidos. Cuando se producen infracciones de acuerdos de nivel de servicio (SLA), la telemetría distingue si los problemas se originan en Salesforce, la capa de integración, la ruta de red o el sistema externo. Esta distinción importa durante la distribución de incidentes y las negociaciones de contratos.

#### Indicadores y objetivos de nivel de servicio

Los indicadores de nivel de servicio (SLI) son mediciones cuidadosamente seleccionadas que representan la calidad percibida por el usuario. Los objetivos de nivel de servicio (SLO) son valores objetivo para SLI que equilibran las expectativas de los usuarios con la inversión operativa. Para soluciones de Salesforce, las SLI efectivas incluyen:

- **Disponibilidad:** Porcentaje de veces que la solución responde correctamente a solicitudes de usuarios. Mida la disponibilidad desde la perspectiva del usuario, no la perspectiva de la infraestructura. Una solución donde la plataforma está disponible pero los usuarios no pueden iniciar sesión debido a un error de configuración de inicio de sesión único (SSO) no está disponible independientemente del tiempo de disponibilidad de la plataforma.
- **Latencia:** Tiempo desde el inicio de la acción del usuario hasta la respuesta visible. Defina objetivos de latencia en percentiles específicos (p50, p90, p99) en vez de medias, porque las medias ocultan las terribles experiencias sufridas por las solicitudes más lentas. Una latencia p99 de 8 segundos significa que 1 de cada 100 solicitudes tarda más de 8 segundos, lo que podría representar miles de experiencias deficientes diariamente en soluciones de alto tráfico.
- **Índice de éxito:** Porcentaje de operaciones que se completan sin errores visibles por el usuario. Distinga entre errores causados por el usuario (entrada no válida, permisos insuficientes) y errores causados por el sistema (fallos de límite del regulador, tiempos de espera de integración, excepciones no gestionadas). Solo los errores causados por el sistema cuentan en los SLO de índice de éxito.
- **Rendimiento:** Volumen de operaciones completadas por unidad de tiempo. El rendimiento importa para procesamiento por lotes, importaciones de datos, trabajos programados y operaciones masivas donde el cumplimiento de plazos de negocio depende de la capacidad de procesamiento.

Establezca SLO basándose en requisitos de usuario, no funciones técnicas. La pregunta no es "¿qué tan rápido podemos hacer esto?" sino más bien, "¿qué tan rápido debe ser esto para que los usuarios alcancen sus objetivos?" Un destino de carga de página de 200 ms no tiene sentido si los usuarios pueden tolerar dos segundos. Por el contrario, un destino de dos segundos no tiene sentido si los usuarios abandonan después de 500 ms. La investigación de usuarios, los análisis de sesiones y los requisitos de negocio informan sobre objetivos de SLO realistas.

Monitoree el índice de combustión de SLI para detectar cuándo las infracciones de SLO acumuladas agotan los presupuestos de error. Los presupuestos de error representan índices de fallo aceptables que equilibran la experiencia del usuario con la inversión operativa. Cuando el índice de combustión supera los niveles sostenibles, detenga el trabajo de funciones y céntrese en mejoras de fiabilidad hasta que se recuperen los SLO. Esta disciplina evita el patrón común donde los equipos ignoran la fiabilidad degradada mientras persiguen plazos de funciones hasta que fallos catastróficos fuerzan la respuesta ante emergencias.

#### Arquitectura de alertas

Las alertas notifican a las personas cuando los sistemas automatizados detectan problemas que requieren juicio o acción humana. La alerta efectiva equilibra la cobertura (detectando problemas reales) con precisión (evitando falsas alarmas). Las alertas deficientes pierden incidentes (demasiadas pocas alertas, umbrales demasiado altos) o crean fatiga de alerta (demasiadas alertas, umbrales demasiado bajos) donde los operadores aprenden a ignorar las notificaciones.

Diseñe alertas acerca de la capacidad de acción. Cada alerta debe responder a tres preguntas:

1. ¿Qué sucede?
2. ¿Por qué importa?
3. ¿Qué debo hacer?

Las alertas que carecen de respuestas claras permiten a los operadores ignorarlas. Por ejemplo, una alerta que indica "Las llamadas de API superaron el 80% del límite" sin contexto acerca de qué API, qué integración o qué acción realizar proporciona información insuficiente para la respuesta.

Implemente niveles de gravedad de alerta que coincidan con procedimientos de distribución operativos:

- **Alertas críticas:** indican la degradación del servicio de cara al usuario que requiere respuesta inmediata independientemente de la hora del día. Página de alertas críticas de ingenieros de guardia. Los ejemplos incluyen fallos de inicio de sesión que superan el umbral establecido, flujos generadores de ingresos por debajo del SLO de disponibilidad o detección de pérdida de datos.
- **Alertas de advertencia:** indican problemas que se volverán críticos sin intervención pero que aún no afectan a los usuarios. Las advertencias generan tickets para la investigación en horario laboral. Los ejemplos incluyen el consumo de API con tendencia hacia límites diarios, trabajos por lotes que completan pero faltan objetivos de SLA o errores de integración que aumentan pero aún están por debajo del umbral de fallo.
- **Alertas informativas:** sensibilizar sobre los cambios operativos sin requerir acciones. Las alertas de información aparecen en tableros de monitoreo pero no generan notificaciones. Algunos ejemplos incluyen implementaciones correctas, la finalización del mantenimiento programado o cambios de configuración.

Establezca la cadencia de revisión de alertas para evaluar la calidad de las alertas y ajustar los umbrales en función de los patrones de incidentes reales. Realice un seguimiento de mediciones de alertas incluyendo el índice de positivos verdaderos (alertas indicando problemas reales), el índice de positivos falsos (alertas donde no existía ningún problema) y el tiempo hasta la resolución (la rapidez con la que las alertas llevaron a la resolución de incidentes). Los altos índices de falsos positivos indican umbrales demasiado confidenciales que necesitan ajustes para restaurar la Trust del operador.

### Prácticas de DevOps

La cultura de DevOps combina las responsabilidades de desarrollo y operaciones en equipos unificados que poseen resultados de soluciones desde la confirmación de código inicial hasta la operación de producción. DevOps permite una entrega más rápida, una mayor calidad y mejores resultados operativos en comparación con las organizaciones de silos tradicionales donde los desarrolladores transfieren el trabajo a equipos de operaciones que carecen del contexto para ejecutarlo de forma efectiva.

| Fase | Aspecto | Compensaciones |
| :---- | :---- | :---- |
| **Lean Optimized**: Se envía rápido con un gasto de canalización mínimo | Metadatos controlados por origen implementados manualmente a través de la interfaz de línea de comandos (CLI) o una herramienta/entorno de desarrollo integrado gestionado (IDE). La validación y la reversión son manuales, siendo la reversión deshacer los cambios manualmente y volver a implementar la versión anterior. | Gastos generales de oportunidades en curso más bajos y la ruta más rápida a la producción para una superficie pequeña. A medida que crece el conteo de equipos y componentes, la implementación manual se convierte en el cuello de botella y la calidad depende completamente de la disciplina individual en vez de una puerta aplicada. |
| **Optimización de escala**: Cambio repetible y controlado en una cadencia segura | Integración/implementación continua automatizada. Cada confirmación crea y prueba en un entorno actualizado, una bifurcación principal protegida bloquea hasta que pasan las comprobaciones y los cambios se promocionan a través de niveles de sandbox con validación antes de la producción. | Cambio repetible y controlado a una cadencia segura más rápida, con regresiones capturadas antes de la combinación. Exige que la ingeniería construya y opere las oportunidades en curso, mantenga los conjuntos de pruebas de los que depende y mantenga los niveles de sandbox actualizados. |
| **Gobernanza optimizada**: versión comprobable y controlada en toda la compañía | Versión controlada. Puertas de aprobación y exposición progresiva en la parte superior de las oportunidades en curso, el cambio gobernado de forma coherente entre múltiples organizaciones y sistemas, con cada implementación auditable y reversible en un estándar definido. | Cambio comprobable, responsable y reversible a escala de la compañía. Frente a la ponderación de aprobación y auditoría que ralentiza cada cambio y la orquestación para mantener la regulación de versiones coherente entre organizaciones. |

#### Desarrollo dirigido por origen

El desarrollo dirigido por el origen trata todos los artefactos de la solución (metadatos, configuración, código, documentación) como archivos de origen controlados por versión en vez de la configuración de apuntar y hacer clic que solo reside en organizaciones. El control de origen activa compilaciones reproducibles, desarrollo colaborativo, seguimiento de cambios y oportunidades en curso de implementación automatizadas.

Salesforce DX proporciona la cadena de herramientas para el desarrollo dirigido por origen. API de metadatos expone la configuración de la organización como archivos XML. Las organizaciones borrador proporcionan entornos de desarrollo desechables creados desde el control de origen. Las herramientas de CLI permiten la implementación de secuencias de comandos y la manipulación de organizaciones. Los sistemas de control de versiones, incluyendo Git, realizan un seguimiento de los cambios y activan flujos de trabajo colaborativos.

Estructure metadatos deliberadamente para activar la colaboración de equipo. Las estructuras de paquetes modulares permiten a los equipos trabajar de forma independiente sin conflictos de combinación. Separe componentes compartidos (formatos de página, conjuntos de permisos y campos personalizados) de componentes específicos de funciones (clases Apex, flujos y componentes Lightning). Los límites de propiedad claros evitan el caos de que todos cambien todo.

#### Revisión de código

La revisión de código proporciona control de calidad, colaboración Knowledge y oportunidades de aprendizaje antes de que los cambios lleguen a producción. Las revisiones de código efectivas equilibran la minuciosidad con la velocidad, proporcionando comentarios significativos sin convertirse en cuellos de botella de implementación.

Establezca criterios de revisión claros. Los revisores comprueban:

- Correctitud: ¿El código hace lo que afirma?
- Mantenibilidad: ¿pueden los futuros desarrolladores comprender y modificar esto?
- Desempeño: ¿Este enfoque se amplía correctamente?
- Seguridad: ¿hay riesgos de inyección o omisiones de permisos?
- Coherencia: ¿coincide esto con los patrones y estándares del proyecto?

Sin criterios explícitos, las revisiones se vuelven subjetivas o superficiales.

Requiera dos aprobaciones para cambios vinculados a la producción. La aprobación de un único revisor crea silos Knowledge y pierde problemas que las perspectivas alternativas podrían detectar. El requisito de dos revisores distribuye Knowledge, mantiene el factor de bus por encima de uno y detecta más defectos. Equilibre los requisitos de aprobación con el tamaño del equipo: requerir tres aprobaciones en un equipo de cinco personas crea cuellos de botella.

Mantenga las solicitudes de extracción (RP) pequeñas. Las relaciones públicas con cientos de líneas cambiadas reciben una revisión somera porque los revisores enfrentan una carga cognitiva abrumadora. Los PR que cambian una función en 200-400 líneas reciben una revisión exhaustiva que detecta problemas sutiles. Divida funciones de gran tamaño en partes revisables que se entregan de forma incremental.

Automatice comprobaciones mecánicas. El formato de código, el cumplimiento de la convención de nomenclatura, los requisitos de cobertura de prueba y las comprobaciones de análisis estático deben ejecutarse automáticamente en vez de consumir la atención del revisor. Los revisores deben centrarse en preguntas de lógica, diseño y capacidad de mantenimiento que requieren juicio humano.

#### Estrategia de prueba

Las pruebas proporcionan confianza en que las soluciones funcionan correctamente y continúan funcionando a medida que se acumulan cambios. Las pruebas efectivas equilibran la cobertura (cuánto código y funcionalidad ejercen las pruebas) con la velocidad de ejecución (con qué rapidez se completan los conjuntos de pruebas) y la carga de mantenimiento (cuánto esfuerzo requiere el mantenimiento de las pruebas).

- **Pruebas de unidad:** valide componentes individuales de forma aislada. Las pruebas de unidad Apex validan métodos y clases de forma aislada de datos de organización existentes y dependencias externas. Las pruebas de componentes web Lightning validan la lógica y la representación de componentes sin las API de backend. Las pruebas de unidad bien diseñadas se ejecutan en segundos, proporcionando comentarios instantáneos durante el desarrollo. Objetivo por encima del 75% de cobertura de código de requisito mínimo solo desde pruebas de unidad, tratando la cobertura como suelo no techo.
- **Pruebas de integración:** validar interacciones entre componentes. Las pruebas de integración ejercen operaciones de base de datos reales, llamadas reales a sistemas externos simulados y comportamiento de límite regulador auténtico. Las pruebas de integración captan suposiciones que las pruebas de unidad pierden: estados de datos inesperados, problemas de permisos, límites de operaciones masivas y dependencias de pedidos desencadenantes. Las pruebas de integración se ejecutan en segundos a minutos por prueba.
- **Pruebas de extremo a extremo (E2E):** valide trayectorias de usuario completas desde el inicio de sesión hasta la finalización de tareas. Las pruebas E2E se ejecutan en entornos Sandbox completos, ejerciendo interacciones de interfaz de usuario, procesos backend, operaciones asíncronas y puntos de contacto de integración. Las pruebas E2E detectan problemas que solo surgen cuando se ejecuta el sistema completo: condiciones de carrera, flujos de trabajo de usuario inesperados, problemas de configuración del entorno. Las pruebas E2E se ejecutan en minutos a horas para conjuntos integrales.
- **Pruebas de desempeño:** valide el comportamiento de la solución bajo carga. Las pruebas de desempeño miden los tiempos de respuesta, el rendimiento, el consumo de recursos y limitan la proximidad bajo patrones de tráfico realistas. Las pruebas de desempeño evitan la publicación de cambios que degradan el desempeño, capturan N+1 patrones de consulta antes de la producción y validan el margen de capacidad antes de las temporadas altas. Las pruebas de desempeño requieren volúmenes de datos similares a los de producción y se ejecutan en entornos de prueba exclusivos.

Implemente la estrategia de pirámide de prueba: muchas pruebas de unidad rápidas, menos pruebas de integración, pruebas E2E selectivas junto con pruebas de desempeño validadas por separado bajo carga. Este equilibrio permite una iteración rápida (las pruebas de unidad rápidas proporcionan comentarios inmediatos) garantizando al mismo tiempo que los puntos de integración funcionan correctamente (las pruebas de integración detectan problemas entre componentes) y la experiencia del usuario sigue siendo aceptable (las pruebas E2E validan trayectorias completas).

Automatice la ejecución de pruebas en oportunidades en curso de CI. No ejecute conjuntos de pruebas manualmente antes de confirmar, en su lugar permita a CI ejecutar conjuntos de pruebas automáticamente antes de cada confirmación. Las pruebas automatizadas detectan regresiones de inmediato, aplican estándares de calidad de forma coherente y evitan el deterioro gradual de la calidad que se produce cuando las pruebas manuales se vuelven opcionales durante la presión de la fecha límite.

#### Canalizaciones de CI/CD

Las oportunidades en curso de integración continua (CI) e implementación continua (CD) automatizan la ruta desde la confirmación de código a la implementación de producción. CI/CD reduce los errores humanos, acelera los comentarios, entrega comprobaciones de calidad coherentes y activa la cadencia de versión rápida.

- **La integración continua** crea, prueba y valida automáticamente cada confirmación de código. Cuando los desarrolladores envían confirmaciones al control de versiones, los sistemas de CI activan nuevas organizaciones, implementan los cambios, ejecutan conjuntos de pruebas automatizados, realizan análisis de código estático, comprueban requisitos de cobertura de prueba y reportan resultados en cuestión de minutos. Los comentarios rápidos permiten a los desarrolladores solucionar problemas mientras el contexto está actualizado en vez de descubrir problemas días después durante las pruebas de integración manuales.

Requiera éxito de CI antes de permitir combinaciones en la sucursal principal. Esta disciplina (a menudo llamada "proteger principal") evita que el código dañado se acumule en ramas compartidas donde bloquea otros desarrolladores. Las bifurcaciones protegidas con puertas de CI mantienen la bifurcación principal implementable en todo momento, lo que permite que funcione la versión on demand en vez de la versión when-main-happens.

- **La implementación continua** implementa automáticamente cambios validados a través de entornos hacia producción. Después de que CI valide los cambios en entornos aislados, las oportunidades en curso de CD se implementan en entornos sandbox de integración, ejecutan pruebas adicionales, se implementan en la organización, ejecutan la validación final y opcionalmente se implementan en producción automáticamente o después de puertas de aprobación manual.

Implemente estrategias de implementación progresivas que limitan el radio de voladura durante las implementaciones de producción:

- **Implementación azul-verde:** mantiene dos entornos de producción idénticos. El tráfico enruta al entorno azul mientras que el entorno verde recibe una nueva implementación. Tras la validación, el tráfico cambia al entorno verde. El entorno azul permanece ejecutándose como un destino de reversión instantáneo.
- **Implementación canaria:** publica cambios en subconjuntos de usuarios pequeños antes de la implementación completa. El canario inicial recibe un pequeño porcentaje de tráfico mientras monitorea los índices de error, la latencia y el comportamiento de los usuarios. El canario exitoso se amplía progresivamente (por ejemplo, del 5% al 25%, luego al 50% y luego al 100%). Los problemas detectados durante la implementación canaria anulan la versión antes de afectar a todos los usuarios. La implementación de Canary funciona bien para soluciones de Salesforce con capas de enrutamiento externas o indicadores de funciones que activan la exposición selectiva de funciones.
- **Marcadores de funciones:** active el control en tiempo de ejecución de la visibilidad de funciones independientemente del tiempo de implementación. Las nuevas funciones se implementan en producción pero permanecen ocultas detrás de indicadores hasta que se activan explícitamente. Los indicadores de funciones admiten la implementación canaria, las pruebas A/B, la implementación gradual y la reversión instantánea alternando indicadores en vez de implementar código.

*Nota*: Los patrones de implementación canarios y verde azulados se aplican a aplicaciones personalizadas alojadas en Heroku o MuleSoft implementadas en CloudHub 2.0 a través de la asignación de recursos y los controles de distribución de tráfico. Las implementaciones de metadatos de plataforma Salesforce principales son transacciones de todo o nada.

#### Infraestructura como código

Infraestructura como código (IaC) trata la definición de un entorno (forma de la organización, metadatos, dependencias y la configuración y los datos de inicialización que lo hacen funcional) como un origen controlado por versión en vez de configuración realizada a mano en cada organización. En Salesforce, no hay servidores para aprovisionar, de modo que IaC rige cómo se ensambla un entorno, no el hardware debajo de él. Los entornos codificados son reproducibles, comparables y desechables, y eso es exactamente lo que evita que se desvíen.

Los entornos se definen desde el origen en vez de desde la configuración manual. Un archivo de definición de organización borrador especifica la edición, las funciones activadas y la configuración, de modo que cualquiera, o una oportunidad en curso, puede iniciar una organización desechable idéntica on demand. Los entornos sandbox toman una ruta diferente: se aprovisionan desde una definición que nombra el tipo de copia y la plantilla, luego heredan la configuración de la organización de producción que duplican, proporcionando entornos de mayor fidelidad para la integración y la organización. Las definiciones de paquetes declaran dependencias y componentes de una solución, haciendo que las compilaciones sean reproducibles desde el origen en vez de depender del estado acumulado de una organización duradera.

La línea base que asume cada entorno también está versionada. Los metadatos personalizados, la configuración de credenciales nombradas y las definiciones de configuración personalizada se implementan como metadatos, mientras que los valores de configuración y los registros de referencia se cargan desde datos de inicialización versionados. Mantener ambos en control de origen junto con código significa que cada entorno comienza desde una línea base coherente conocida en vez de una configurada manualmente.

La codificación de entornos de este modo ataca la desviación de configuración en su origen. Cuando la definición de un entorno vive en control de versión, las diferencias entre entornos afloran como diferencias visibles en vez de divergencias silenciosas, y la reconstrucción de un entorno limpio es más rápida que la depuración de uno que se desvió. El reabastecimiento desde el origen acorta la recuperación cuando se corrompe un entorno y permite a las oportunidades en curso mantener los entornos desechables para cada cambio sin configuración manual.

#### Estrategia de sandbox

Los entornos sandbox proporcionan entornos aislados para el desarrollo, las pruebas y la capacitación sin arriesgar la configuración o los datos de producción. La estrategia de sandbox efectiva equilibra la fidelidad del entorno (lo cerca que están los entornos sandbox de la producción) con el costo y la frecuencia de actualización.

- Los **sandboxes de desarrollador** proporcionan entornos aislados ligeros para el desarrollo de funciones individuales. Los desarrolladores crean organizaciones borrador desde el control de origen para el trabajo diario, utilizando sandboxes de desarrollador para pruebas de integración con dependencias compartidas. Los sandboxes de desarrollador y las organizaciones borrador se actualizan con frecuencia manteniendo la configuración sincronizada con la producción.
- Los **sandboxes de integración** (copia parcial o profesional de desarrollador) proporcionan entornos compartidos donde múltiples funciones se integran e interactúan. Los entornos sandbox de integración incluyen suficientes datos de producción para probar flujos de trabajo realistas sin el costo y la complejidad de copias de datos completas. Las pruebas de integración se ejecutan en entornos sandbox de integración antes de la promoción a la organización.
- Los **sandboxes de** organización (copia completa) reflejan la configuración y los datos de producción, proporcionando validación final antes de la implementación de producción. Los entornos sandbox de organización reciben versiones antes de la producción, lo que permite realizar pruebas similares a la producción de procedimientos de implementación, características de desempeño y secuencias de comandos de migración de datos. Los entornos sandbox de organización se actualizan trimestralmente o antes de las versiones principales.
- Los **sandboxes de capacitación** proporcionan entornos realistas para la capacitación y demostración de usuarios sin exponer datos de clientes reales. Los entornos sandbox de entrenamiento pueden contener datos sintetizados o datos de producción anonimizados. Los entornos de capacitación permanecen estables durante periodos prolongados para dar cobertura a materiales de capacitación y procesos de certificación coherentes.

Automatice la actualización de sandbox y la carga de datos. La actualización manual de entornos sandbox se convierte en un cuello de botella que evita las pruebas frecuentes con datos similares a los de producción. Los procedimientos de actualización automatizados combinados con secuencias de comandos de carga de datos permiten el restablecimiento de entornos on-demand, admitiendo tanto oportunidades en curso de integración continua como necesidades de pruebas manuales.

Nota: "Sandbox" tiene dos significados distintos en una compañía de agentes. Los entornos sandbox anteriores son entornos: copias aisladas de una organización donde los equipos crean y prueban antes de que los cambios lleguen a producción. El entorno sandbox de las acciones de un agente es diferente. Es el límite de tiempo de ejecución que restringe dónde y cómo se ejecuta una acción autónoma, a través de permisos con ámbito, acceso limitado a objetos e integración y ejecución controlada, de modo que el agente no puede llegar más allá de su ámbito previsto. Las dos son complementarias: un Developer Sandbox es donde valida las acciones de un agente frente a datos que no son de producción, y sandboxing de acciones es lo que contiene esas acciones en producción.

#### Prácticas de implementación seguras

Incluso con oportunidades en curso automatizadas, las implementaciones conllevan riesgo. Las prácticas de implementación segura mitigan el riesgo a través de validación, monitoreo y ejecución controlada:

- **Validación de implementación:** ejecuta la implementación como ejecución en seco sin confirmar cambios. La validación capta errores de implementación (dependencias que faltan, conflictos de componentes, referencias no válidas) antes de la implementación real. Salesforce admite implementaciones de validación a través de la interfaz de usuario y la CLI, lo que permite la validación en producción durante el horario de oficina incluso cuando la implementación actual espera plazos de mantenimiento.
- **Monitoreo de implementación:** Observa mediciones clave durante y después de la implementación. Monitoree índices de error, mediciones de desempeño, índices de éxito de flujos de usuarios y consumo de API. Los cambios repentinos tras la implementación indican una regresión que requiere investigación y una posible reversión. El monitoreo automatizado compara mediciones previas y posteriores a la implementación, alertando cuando la desviación estadística supera umbrales.
- **Libros de ejecución de implementación:** procedimientos de implementación de documentos incluyendo requisitos previos, pasos de ejecución, comprobaciones de validación, procedimientos de reversión y plan de comunicación. Los Runbooks transforman las implementaciones de ceremonias tribales estresantes de Knowledge en procedimientos rutinarios que cualquiera puede ejecutar. Los cuadernos evolucionan a través de retrospectivas de implementación que capturan lecciones aprendidas y evitan problemas recurrentes.
- **Función de reversión:** proporciona una ruta de escape cuando fallan las implementaciones. La reversión de metadatos de Salesforce requiere volver a implementar la versión anterior en vez de comandos de reversión nativos, lo que hace que el control de versiones sea crítico. Mantenga los paquetes de implementación para cada versión de producción permitiendo una rápida reimplementación. Para cambios de datos, mantenga copias de seguridad previas a la implementación que activan la restauración. Para cambios de configuración, realice un seguimiento de valores anteriores en Configuración Seguimiento de auditoría.

Programe implementaciones durante periodos de poco tráfico cuando la repercusión de la implementación afecte a menos usuarios. Las implementaciones de fin de semana y noche minimizan el riesgo de negocio pero aumentan la carga operativa. Equilibre la repercusión de los usuarios con la sostenibilidad del equipo. Las soluciones con prácticas de implementación sólidas y un monitoreo integral pueden implementarse de forma segura durante el horario de oficina, pero las soluciones no probadas se benefician de la implementación fuera del horario laboral hasta que se genera confianza.

#### Gestión de configuración

La configuración son metadatos que rigen el comportamiento de la solución: parámetros, funciones, permisos, integraciones y personalización de la organización. Los cambios de configuración afectan a la ejecución de soluciones inmediatamente sin implementación de código, haciendo que la gestión de la configuración sea crítica para la estabilidad operativa.

Configuración de versión en control de origen junto con código. Las definiciones de perfil, las asignaciones de conjuntos de permisos, la configuración personalizada, las definiciones de eventos de plataforma, las credenciales nombradas y la configuración de sitios remotos pertenecen al control de versiones. La configuración versionada permite la automatización de la implementación, el seguimiento de cambios, la coherencia del entorno y la capacidad de reversión.

Detecte y corrija la desviación de configuración. Con el tiempo, las organizaciones de producción se desvían de la configuración documentada a medida que los administradores realizan cambios directos, las soluciones rápidas omiten los procesos de implementación normales y se acumulan soluciones no documentadas. La comparación automatizada entre la configuración de producción y el control de versiones revela desviación. Programe la detección y corrección de derivas trimestrales para evitar que se acumule deuda de configuración hasta el punto en que las implementaciones se vuelvan impredecibles.

Decisiones de configuración de documentos y su justificación. Los futuros mantenedores necesitan comprender no solo qué está configurado sino por qué. Establecer los valores predeterminados de toda la organización como Privado para cuenta pero Público para contacto requiere documentación que explique el requisito de negocio que impulsó esta decisión. Sin justificación documentada, los cambios futuros corren el riesgo de romper supuestos enterrados en procesos de negocio.

### Automatización y eficiencia

La automatización elimina el trabajo manual repetitivo, reduce los errores humanos y permite que las operaciones se amplíen sin un crecimiento proporcional del conteo. Para soluciones de Salesforce, las oportunidades de automatización abarcan funciones de plataforma declarativa, automatización programática y procedimientos operativos.

#### Automatización declarativa-primera

Las herramientas de automatización declarativa de Salesforce Flow Builder, Campos de fórmula, Reglas de validación, Procesos de aprobación: permiten a los no desarrolladores implementar lógica de negocio compleja sin código. La automatización declarativa proporciona ventajas de gobernanza (los administradores pueden modificar sin implementaciones), transparencia (documentos de diseño visual en sí) y optimización de plataforma (las operaciones declarativas a menudo se ejecutan de forma más eficiente que el código equivalente).

- **Flow Builder:** automatiza procesos complejos que combinan interacción de usuario, manipulación de datos, lógica de negocio e integración. Los flujos gestionan patrones comunes incluyendo la creación de registros con búsquedas dependientes, el enrutamiento de aprobación condicional, las importaciones de datos de múltiples pasos, los trabajos de limpieza programados y los flujos de trabajo de notificación de errores. Los flujos iniciados automáticamente se ejecutan en cambios de registro, intervalos programados o invocación explícita desde código. Los flujos de pantalla guían a los usuarios por procesos de múltiples pasos con lógica de bifurcación basada en la entrada del usuario.

Diseñe flujos para la reutilización y el mantenimiento. Los flujos secundarios encapsulan patrones comunes (como la gestión de errores o la lógica de bloqueo de registros) que múltiples flujos principales reutilizan. Las variables de flujo bien nombradas y las descripciones explícitas crean lógica de autodocumentación que los futuros mantenedores comprenderán. El diseño de flujo modular permite probar componentes individuales antes de la integración.

- **Campos de fórmula:** calcule valores de forma dinámica desde otros campos sin actualizaciones de código o base de datos. Las fórmulas admiten cálculos complejos, lógica condicional, aritmética de fechas y manipulación de texto. Los campos de fórmula funcionan en reportes, vistas de lista, reglas de validación y flujos, proporcionando cálculos coherentes entre diferentes contextos. Las fórmulas se ejecutan de forma eficiente porque no consumen almacenamiento de base de datos y calculan sobre la marcha durante el acceso a los registros.
- **Reglas de validación:** aplicar la calidad de los datos en el momento de guardar. Las reglas de validación capturan errores de entrada de datos, aplican reglas de negocio y evitan transiciones de estado no válidas. Coloque reglas de validación en objetos estándar y personalizados para capturar errores independientemente del origen de datos: interfaz de usuario, API, Cargador de datos, integración. Los mensajes de error de reglas de validación bien elaborados guían a los usuarios para corregir problemas en vez de frustrarlos con mensajes técnicos crípticos.
- **Procesos de aprobación:** enrute registros por las aprobaciones requeridas antes del avance de estado. Los procesos de aprobación implementan jerarquías de autoridad de firma, revisiones de cumplimiento, aprobaciones legales y flujos de trabajo de consentimiento de múltiples partes. Los procesos de aprobación proporcionan seguimientos de auditoría automáticamente, registrando quién aprobó qué y cuándo sin desarrollo personalizado.

#### Patrones de automatización programática

Aunque la automatización declarativa gestiona muchos escenarios, los requisitos complejos o las restricciones de desempeño a veces requieren automatización programática en Apex. La automatización Apex efectiva equilibra el poder y la flexibilidad con los retos de mantenimiento y gobernanza.

- Los **marcos de desencadenador** proporcionan una estructura coherente para la lógica de desencadenador de la base de datos. Los marcos de desencadenador bien diseñados separan las preocupaciones (cuándo se ejecuta la lógica, qué lógica se ejecuta, cómo ordenan las dependencias), activan/desactivan controladores individuales sin cambios de código y evitan problemas de repetición a través del seguimiento del contexto. Los marcos de trabajo de desencadenador hacen que la automatización Apex sea más mantenible evitando el antipatrón "un gran desencadenador" donde la lógica no relacionada se acumula en monolitos inmantenibles.
- **Apex por lotes** procesa grandes volúmenes de datos de forma asíncrona en partes, respetando los límites reguladores mientras realiza operaciones que agotarían el tiempo de espera en la ejecución síncrona. Los trabajos por lotes gestionan la limpieza de datos, actualizaciones masivas que cruzan límites de objetos, cálculos complejos que requieren múltiples consultas por registro y operaciones de migración de datos. Diseñe trabajos por lotes para idempotencia: la ejecución del mismo trabajo dos veces debería producir el mismo resultado sin duplicados de trabajo o corrupción.
- **Apex colocable en** cola funciona de forma asíncrona a través de secuencias de trabajos explícitas. Donde los métodos futuros se activan y olvidan, Apex colocable en cola activa secuencias estructuradas donde la finalización de un trabajo desencadena el siguiente. Los trabajos colocables en cola admiten orquestación compleja incluyendo llamadas de API seguidas de procesamiento de datos, transformaciones de datos de múltiples etapas y lógica de reintento con retroceso exponencial.
- **Apex programado** ejecuta trabajos en intervalos fijos. Los trabajos programados gestionan la limpieza periódica, la sincronización de datos nocturna, los sondeos de integración por horas y el procesamiento de final de día. Programe trabajos durante periodos de poco tráfico e implemente el monitoreo para detectar ejecuciones perdidas. Considere si los intervalos programados realmente satisfacen necesidades de negocio o si el desencadenamiento dirigido por eventos respondería con mayor rapidez.

Diseñe la automatización programática para la visibilidad operativa. Registre horas de inicio/finalización, conteos de registros procesados, errores encontrados y mediciones de desempeño. Cuando los trabajos por lotes fallan silenciosamente, a menudo pasan desapercibidos hasta que los usuarios notan problemas de datos días después. El registro y la alerta proactivos transforman fallos silenciosos en incidentes diagnosticables.

#### Eventos de plataforma para arquitectura dirigida por eventos

Eventos de plataforma activa la arquitectura dirigida por eventos donde los productores publican eventos sin conocer consumidores, y los consumidores se suscriben a eventos sin depender de productores. La arquitectura dirigida por eventos desvincula componentes, activa el procesamiento asíncrono y admite patrones de integración de múltiples idiomas.

- **Publicación de eventos de plataforma:** notifica a los suscriptores interesados sobre incidencias de negocio significativas. La realización de pedidos, el procesamiento de pagos, la finalización de la realización, el incumplimiento del SLA y las condiciones de error representan eventos que merecen la pena publicar. Las cargas de eventos incluyen suficiente contexto para que los suscriptores reaccionen de forma apropiada sin consultas adicionales. Publique eventos desde desencadenadores, flujos, Apex o llamadas de API, proporcionando flexibilidad en el origen de eventos.
- **Suscripciones de eventos de plataforma:** reaccionar a eventos publicados a través de desencadenadores Apex, flujos o plataformas de integración externas. Los suscriptores procesan eventos de forma asíncrona, lo que significa que los publicadores no esperan la finalización del suscriptor. El procesamiento dirigido por eventos respeta los límites reguladores distribuyendo el trabajo entre contextos de ejecución separados en vez de consumir límites en transacciones síncronas masivas.
- **Reproducción de eventos:** permite a los suscriptores procesar eventos históricos. Utilice el Id. de reproducción de eventos de plataforma para reproducir eventos desde un punto específico. Los suscriptores externos deben gestionar su propio estado de Id. de reproducción. Como la entrega es al menos una vez, es posible el procesamiento duplicado: gestione el proceso en lógica de suscriptor. Configure la retención de eventos basándose en requisitos de recuperación de suscriptores: 72 horas para eventos de plataforma de gran volumen y 24 horas para eventos estándar heredados son suficientes para una recuperación rápida, una retención más larga admite escenarios de recuperación de desastres.

Diseñe eventos para mayor estabilidad. Los esquemas de eventos se convierten en contratos entre productores y consumidores. Los cambios de esquema requieren coordinación entre múltiples equipos y sistemas. Agregue nuevos campos en vez de modificar campos existentes al ampliar eventos. Los eventos de versión explícitamente al interrumpir cambios se vuelven inevitables.

| Fase | Aspecto | Compensaciones |
| :---- | :---- | :---- |
| **Lean Optimized**: lógica estándar con automatización sin código | Automatización declarativa para lógica de negocio. Los flujos, los campos de fórmula, las reglas de validación y los procesos de aprobación gestionan patrones estándar. Los humanos gestionan manualmente las excepciones en ejecuciones. | Más rápido de crear y cambiar sin implementación. A medida que crece el volumen y la complejidad, la automatización solo declarativa alcanza los límites de desempeño y capacidad de mantenimiento, y la lógica no documentada se acumula más rápido de lo que se puede regular. |
| **Optimización de escala**: Ejecute trabajo complejo de gran volumen sin esfuerzo manual | Automatización programática y dirigida por eventos para lo que la declarativa no puede llevar. Los marcos de trabajo de desencadenador, los trabajos por lotes y colocables en cola seguros de forma masiva y los eventos de plataforma desvinculan a los productores de los consumidores, cada uno construido de forma idempotente e instrumentada. | Gestiona trabajo asíncrono, de gran volumen y de múltiples pasos que, de lo contrario, consumirían límites o fallarían a escala. Exige que la ingeniería la construya de forma segura e idempotente, y la instrumentación para evitar que los fallos silenciosos se oculten en la ejecución asíncrona. |
| **Gobernanza optimizada**: Gobierne la automatización de forma fiable en toda la compañía | Automatización orquestada y gobernada. Contratos de eventos versionados estables, activación controlada de lo que se ejecuta y estándares de automatización coherentes aplicados en una compañía, todos auditables. | Autonomía fiable a escala de compañía con control comprobable sobre lo que se ejecuta. Frente a la coordinación para mantener contratos de eventos entre equipos y el peso de la gobernanza que ralentiza el cambio de cualquier automatización compartida. |

### Gestión de incidentes

Los incidentes son interrupciones o degradaciones no planificadas en el servicio que requieren respuesta para restaurar operaciones normales. La gestión de incidentes efectiva detecta problemas rápidamente, los enruta a respondedores cualificados, los resuelve de forma eficiente y extrae aprendizaje para evitar la repetición.

#### Detección y respuesta de incidentes

- **Velocidad de detección:** determina la duración del impacto del incidente. Cuanto más rápido detecte problemas, menos daño se acumulará antes de que comience la respuesta. Los mecanismos de detección incluyen alertas de monitoreo automatizadas (procedentes de sistemas de observabilidad), reportes de usuario (tiquets de asistencia y distribución directa) y monitoreo externo (transacciones sintéticas y servicios de tiempo de disponibilidad comprobando desde fuera de su red).

Dé prioridad a incidentes por repercusión en el usuario en vez de gravedad técnica. Por ejemplo, un error de API que afecta a trabajos por lotes internos tiene una urgencia diferente a los fallos de inicio de sesión que impiden el acceso de todos los usuarios.

La gravedad del incidente guía las rutas de distribución y cronología de la respuesta:

| Nivel de gravedad | Descripción | Ejemplo |
| :---- | :---- | :---- |
| Gravedad 1 | Incidentes que impiden funciones de negocio críticas, afectan a todos o la mayoría de los usuarios, causan pérdida de datos o presentan emergencias de seguridad. Los incidentes de gravedad 1 desencadenan una respuesta inmediata incluyendo notificación ejecutiva, coordinación de sala de guerra y respuesta directa hasta la resolución. | Fallo de inicio de sesión completo, detección de brecha de datos o fallo del sistema de ingresos |
| Gravedad 2 | Incidentes que degradan funciones críticas o afectan a poblaciones de usuarios significativas. Los incidentes de gravedad 2 requieren una respuesta rápida, pero no justifican la retirada de personas del sueño o la cancelación de todo el resto del trabajo. | Busque resultados parciales, reportes que agotan el tiempo de espera o fallos de integración con soluciones. |
| Gravedad 3 | Incidentes que afectan a funciones limitadas o pequeñas poblaciones de usuarios. Los incidentes de gravedad 3 reciben atención en horario laboral. | Usuario único que experimenta problemas, problemas de interfaz de usuario cosmética o incoherencias de datos menores. |

Establezca procedimientos de respuesta ante incidentes claros, incluyendo quién responde, cómo distribuir, qué cadencia de comunicación mantener y cómo coordinar entre equipos. Documente procedimientos en listas de ejecución que los ingenieros de guardia pueden seguir durante incidentes de alto estrés. Knowledge tribal indocumentado crea retrasos de respuesta mientras las personas averiguan a quién llamar y qué pasos realizar.

#### A petición y distribución

- **Rotación de llamada:** distribuye la carga operativa entre los miembros del equipo en vez de quemar algunos héroes que responden a cada incidente. Las rotaciones de llamada equilibran los requisitos de cobertura (siempre hay alguien disponible), equidad (todos comparten la carga) y sostenibilidad (las personas necesitan tiempo de recuperación después de incidentes intensos).

Estructure rotaciones de llamadas con traspasos claros y responsabilidades documentadas. La llamada principal gestiona la respuesta inicial, la llamada secundaria proporciona distribución cuando la principal necesita asistencia o se hace cargo si la principal no está disponible. Los turnos de guardia deben tener el tamaño correcto. Por ejemplo,comience con una semana y no supere más de dos semanas: los turnos más cortos crean un cambio de contexto constante, mientras que los turnos más largos aumentan el riesgo de agotamiento. Programe rotaciones permitiendo la planificación anticipada de obligaciones personales.

- **Rutas de distribución:** definir cuándo y cómo implicar recursos adicionales. Los criterios de distribución claros evitan dos modos de fallo: distribución prematura, que hace perder tiempo a los ingenieros superiores en problemas que los jóvenes pueden tratar, y distribución retrasada, donde los jóvenes luchan con problemas más allá de su experiencia mientras la asistencia de expertos permanece inactiva. Los criterios de distribución normalmente se dividen en tres categorías: desencadenadores basados en tiempo, como 30 minutos sin progreso; desencadenadores de complejidad, como un problema que requiere experiencia que no está disponible en estos momentos; y desencadenadores de gravedad, como incidentes de gravedad 1, que siempre se distribuyen a liderazgo.

Proporcione a los ingenieros de guardia el acceso, las herramientas y la información necesarios. El estado de llamada sin acceso de producción crea frustración y amplía la duración del incidente mientras las personas esperan el acceso. Los kits de herramientas a petición incluyen credenciales de acceso de producción, acceso de lista de ejecuciones, vínculos de tableros de monitoreo, contactos de distribución, procedimientos de asistencia de proveedores y plantillas de comunicación.

Compense el trabajo a petición de forma justa. El trabajo a petición interrumpe el tiempo personal y crea estrés. Los enfoques de compensación incluyen pago adicional, tiempo libre en sustitución o créditos de rotación que reducen otras responsabilidades. Sin una compensación justa, las rotaciones a petición crean resentimiento y los ingenieros de calidad se marchan para organizaciones respetando el equilibrio entre la vida laboral y personal.

#### Revisiones posteriores al incidente

- **Postmortems sin culpa:** extraer el máximo aprendizaje de incidentes sin crear miedo que impida un debate honesto. La cultura sin culpa reconoce que las personas cometen errores en sistemas complejos y se centra en mejoras del sistema que evitan incidentes futuros en vez de castigar a las personas por incidentes pasados.

Realice autopsias para todos los incidentes de Gravedad-1 y Gravedad-2 y para cualquier incidente que revele nuevos patrones o problemas sistémicos. La cronología postmortem es clave: realizar la revisión demasiado pronto corre el riesgo de tener información incompleta, mientras que realizarla demasiado tarde corre el riesgo de desvanecer los recuerdos. Programe postmortems en un plazo razonable (24-48 horas) después de la resolución del incidente, lo que da tiempo para la recopilación de datos mientras los detalles permanecen actualizados.

Documente autopsias en formato coherente capturando:

- **Cronología:** Secuencia cronológica de eventos desde la detección inicial hasta la resolución. Incluya marcas de tiempo, acciones realizadas, resultados observados y decisiones tomadas. La reconstrucción de la cronología revela la eficacia de la respuesta e identifica retrasos.
- **Causa raíz:** Debilidad subyacente del sistema que permitió la incidencia. Vaya más allá de la causa próxima (el desencadenador inmediato) a la causa sistémica (la brecha de diseño o proceso que hizo que el desencadenador fuera consecuencia). "El código incorrecto implementado por el ingeniero" es la causa próxima. "Las oportunidades en curso de implementación carecen de pruebas automatizadas que capten esta clase de error" es la causa sistémica.
- **Impacto:** Duración de impacto de usuario, conteo de usuarios afectados, impacto de ingresos, problemas de integridad de datos y daño a la reputación. Las guías de impacto cuantificadas priorizan el trabajo de prevención: prevenir incidentes con impacto de 100.000 $ merece más inversión que prevenir incidentes de impacto de 1.000 $.
- **Prevención:** Elementos de acción específicos que evitan la repetición. Los elementos de prevención efectivos son concretos e incluyen acción, asignado y finalización programada. Por ejemplo, agregue la prueba de humo de integración a oportunidades en curso de CI, propietario: Jane, y completada por: siguiente sprint. Los elementos de prevención vagos, como “mejorar pruebas”, se ignoran porque nadie sabe qué acción realizar.
- **Mejora de detección:** Cómo detectar incidentes similares con mayor rapidez. Los incidentes descubiertos a través de reportes de usuario indican brechas de monitoreo. Los elementos de mejora podrían incluir nuevas alertas, mejor instrumentación o monitoreo sintético para rutas críticas.

Comparta conclusiones post mortem ampliamente. El aprendizaje organizativo requiere colaboración más allá del equipo inmediato. Postmortems compartió Knowledge de distribución de toda la compañía sobre el comportamiento del sistema, patrones de fallo comunes y procedimientos de respuesta efectivos. Las autopsias públicas (publicadas de forma externa) demuestran transparencia y ayudan a los clientes a comprender el compromiso de calidad del servicio.

| Fase | Aspecto | Compensaciones |
| :---- | :---- | :---- |
| **Lean Optimized**: Resuelva incidentes a través de una propiedad clara. | Una persona es propietaria de la respuesta ante incidentes, trabajando desde listas de ejecución para los modos de fallo principales. La detección está alerta y dirigida por el usuario, la distribución se ejecuta a través de la compatibilidad de la plataforma. | Carga operativa mínima, sin rotación para el personal. La recuperación depende de la disponibilidad y Knowledge de una persona, lo que crea un único punto de fallo. |
| **Optimización de escala**: Responda de forma predecible independientemente de quién esté de guardia. | Una rotación de llamada compartida con niveles de gravedad definidos, objetivos de tiempo de respuesta por nivel, desencadenadores de distribución documentados y acceso y herramientas de llamada proporcionados por anticipado. | Respuesta predecible desvinculada de cualquier individuo, con mecanismos de distribución. Exige que la plantilla mantenga la rotación y la disciplina para mantener actualizados los libros de ejecuciones y el acceso. |
| **Gobernanza optimizada**: Cumpla los objetivos de recuperación comprometidos y ejecútelos. | Recuperación medida con objetos de tiempo de recuperación (RTO) confirmados, gestión de incidentes y comunicación registrada y auditable, respuesta coordinada en una compañía y notificación reglamentaria o contractual integrada en el procedimiento. | Recuperación comprobable frente a compromiso y obligación cumplidos bajo auditoría. Frente a los gastos generales de coordinación de la respuesta de toda la compañía y el peso de proceso que la gobernanza de incidentes formal agrega a cada evento. |

### Mejora continua

La excelencia operativa es una práctica continua que requiere una inversión continua en medición, aprendizaje y mejora. Los equipos que tratan las operaciones como configuración puntual se degradan con el tiempo a medida que los sistemas se vuelven complejos y se difunde Knowledge operativo. Equipos que adoptan la capacidad operativa compuesta de mejora continua, entregando un valor creciente con esfuerzo sostenible.

#### Mediciones operativas y DORA

 Las mediciones DORA (del programa de Investigación y evaluación de DevOps (DORA), basadas en el Reporte de desarrollo de software asistido por estado de IA de 2025), proporcionan mediciones validadas por investigación de la entrega de software y el desempeño operativo. Los equipos con un desempeño de entrega sólido muestran resultados considerablemente mejores en las cinco mediciones clave siguientes:

DORA organiza estas cinco mediciones en dos factores: rendimiento e inestabilidad. El **rendimiento** consiste en el plazo de ejecución de los cambios, la frecuencia de implementación y el tiempo de recuperación de implementación fallido: mide cuántos cambios se trasladan a producción. La **inestabilidad** tiene las mediciones de índice de fallos de cambios y índice de reelaboración restantes: mide lo bien que van esas implementaciones.

- **Frecuencia de implementación:** Mide la frecuencia con la que lanza a producción. Los equipos que se mueven más rápido se implementan bajo demanda, a menudo varias veces al día. La implementación frecuente permite comentarios rápidos, reduce el riesgo de implementación a través de cambios más pequeños y se correlaciona con una entrega de funciones más rápida. La baja frecuencia de implementación indica dolor de implementación que los equipos evitan, creando un círculo vicioso donde la implementación poco frecuente hace que cada implementación sea más arriesgada.
- **Plazo de ejecución para cambios:** Mide el tiempo desde la confirmación del código hasta la implementación de la producción. El plazo de ejecución de subdías es una fuerte señal de entrega de alto desempeño y el plazo de ejecución de subhoras indica una capacidad de entrega excepcional. Los plazos de ejecución cortos permiten una respuesta rápida a las necesidades de los usuarios, las amenazas competitivas y las vulnerabilidades de seguridad. Los plazos de ejecución largos indican gastos generales excesivos del proceso, automatización insuficiente o disfunción organizativa.
- **Índice de fallos de cambios:** Mide el porcentaje de implementaciones que causan incidentes de producción que requieren reparación. Los equipos más fiables mantienen este índice coherentemente bajo: una pequeña fracción de todas las implementaciones. Un índice de fallos de cambios alto indica pruebas insuficientes, validación de implementación inadecuada o cambios apresurados sin comprobaciones de calidad apropiadas.
- **Tiempo de recuperación de implementación fallido (FDRT):** mide la rapidez con la que se recupera de una implementación fallida que requiere intervención inmediata. La recuperación por debajo de una hora es una señal fuerte de madurez de entrega. Los tiempos de recuperación cortos indican respuesta de incidentes madura, funciones de reversión efectivas y libros de ejecución bien practicados. Los largos tiempos de recuperación indican una validación de implementación insuficiente, falta de reversión automatizada o propiedad poco clara de incidentes de producción.
- **Índice de reelaboración de implementación:** mide la frecuencia con la que se producen implementaciones no planificadas debido a un incidente de producción. Un bajo índice de trabajo indica versiones estables y bien probadas que no generan trabajo de corrección descendente. Un alto índice de reelaboración indica que los incidentes de producción están dirigiendo de forma rutinaria implementaciones de emergencia, señalando brechas en pruebas previas a la producción, validación de versiones o prácticas de gestión de cambios.

Mida mediciones DORA de forma continua y tendencias a lo largo del tiempo. Las trayectorias de mejora importan más que los valores absolutos. Un equipo que mejora de implementaciones mensuales a semana manteniendo la calidad demuestra el progreso. Realice un seguimiento de mediciones en tableros operativos visibles para toda la organización, creando transparencia sobre el desempeño operativo y el progreso hacia objetivos de mejora.

#### Retrospectivas y reseñas

- **Retrospectivas de Sprint:** Extraiga el aprendizaje del trabajo reciente incluyendo incidentes operativos, retos de implementación, fricción de procesos y dinámica de equipos. Las retrospectivas deben producirse regularmente (cada sprint o mes) creando ritmo para la reflexión continua en vez de esperar crisis.

Ejecute retrospectivas utilizando formatos estructurados que fomentan la participación y resultados con capacidad de acción. Los formatos comunes incluyen:

- Iniciar/Detener/Continuar - ¿qué debemos empezar a hacer, dejar de hacer, seguir haciendo?
- Mad/Sad/Glad: reflexión emocional sobre experiencias recientes
- Cronología: vuelva a construir eventos de sprint e identifique patrones).

Convierta perspectivas retrospectivas en elementos de acción concretos con propietarios y fechas de finalización. Las retrospectivas que generan largas discusiones pero ninguna acción hacen perder el tiempo y generan cinismo. Las retrospectivas efectivas producen 2-3 mejoras con capacidad de acción por sesión. Realice un seguimiento de la finalización de elementos de acción entre retrospectivas haciendo que los equipos rindan cuentas al seguimiento. Asegúrese de rotar facilitadores evitando que una sola persona domine el debate.

- **Revisiones operativas:** evaluar el estado operativo agregado a través de revisiones de negocio trimestrales o mensuales. Las revisiones operativas examinan datos de tendencias, comparan con objetivos, identifican oportunidades de mejora y asignan inversión de mejora. Estas revisiones también implican liderazgo, asegurando recursos para el trabajo de mejora operativa que compite con el desarrollo de funciones.

Incluya mediciones operativas en revisiones:

- **Disponibilidad:** Real frente a objetivo, por trayectoria de usuario y general
- **Desempeño:** Tendencias de latencia, por percentil y flujos críticos
- **Incidentes:** Conteo por gravedad, tiempo medio para detectar, tiempo medio para resolver
- **Salud del despliegue:** Frecuencia, índice de éxito, frecuencia de reversión
- **Carga operativa:** Páginas a petición, intervenciones manuales, horarios de trabajo

Las revisiones crean responsabilidad por la excelencia operativa en vez de tratar las operaciones como trabajo en segundo plano invisible que recibe atención solo durante las crisis. Las revisiones operativas regulares indican el compromiso de la organización con las operaciones sostenibles.

#### Revisiones de ingeniería

Las retrospectivas echan la vista atrás a cómo fue el trabajo reciente, y el reporte de revisiones operativas agrega salud al liderazgo. Las revisiones de ingeniería son la cadencia recurrente donde el equipo convierte las señales operativas en decisiones de entrega. Se sitúan en medio, conectando los tableros, las tendencias de incidentes y los presupuestos de error que produce el sistema con los planes de versión y las prioridades de retraso con las que se compromete el equipo. La ejecución de esta revisión mantiene el estado operativo propiedad de las personas que realizan el trabajo, por lo que es una parte integrada de la planificación en vez de una idea posterior.

- **Planificación de versiones:** Trate la preparación operativa como una entrada de primera clase junto con el ámbito de función, los cambios de secuencia para limitar el radio de explosión y retener versiones cuando se agote el presupuesto de error. De este modo, la disciplina de implementación y las prioridades de negocio se concilian deliberadamente, no bajo presión de plazos.
- **Triaje de retraso:** Coloque el trabajo operativo (por ejemplo, elementos de acción de incidentes, tareas de prevención, deuda técnica, déficits de monitoreo) en el mismo retraso que el trabajo de funciones de modo que compita por la capacidad. El triaje normal asigna propietarios y prioridad, cerrando el bucle de las autopsias al trabajo confirmado.

#### Revisiones de preparación operativa

- Las **Revisiones de preparación operativa** (ORR) evalúan si las nuevas funciones o sistemas cumplen los requisitos operativos antes del inicio de la producción. Los ORR evitan desastres operativos detectando brechas operativas durante el desarrollo cuando las soluciones son más baratas que la solución posterior al lanzamiento.

Realice ORR antes del lanzamiento de producción de nuevas soluciones, funciones principales o cambios arquitectónicos con implicaciones operativas. El tiempo de ORR importa: demasiado pronto y la implementación permanece incompleta, demasiado tarde y las preocupaciones operativas se sienten como bloqueadores de implementación causando presión para omitir soluciones.

Estas son las preocupaciones y preguntas a tener en cuenta al realizar una ORR:

- **Monitoreo y alerta:** ¿Están suficientes mediciones instrumentadas? ¿Existen alertas para escenarios de fallo? ¿Están configurados los tableros mostrando el estado de salud?
- **Documentación:** ¿Existen libros de ejecución para operaciones comunes? ¿Está la arquitectura documentada, permitiendo a los respondedores comprender el sistema? ¿Están claros los procedimientos de distribución?
- **Implementación y reversión:** ¿Puede la implementación ejecutarse de forma fiable? ¿Existe el procedimiento de reversión? ¿Se validó la implementación en la organización?
- **Desempeño y capacidad de ampliación:** ¿Se validaron los objetivos de desempeño bajo una carga realista? ¿Hay margen de crecimiento? ¿Existen riesgos límite reguladores?
- **Seguridad y cumplimiento:** ¿Se completaron las revisiones de seguridad? ¿Se cumplen los requisitos de auditoría? ¿Coincide el control de acceso con los requisitos?
- **Dependencias:** ¿Están identificadas las dependencias externas? ¿Tienen los socios de integración SLA? ¿Existe comportamiento de reserva para fallos de dependencia?

Lanzamiento de producción de puerta al finalizar ORR. Los equipos se toman en serio las preocupaciones operativas cuando se convierten en requisitos de implementación en vez de tener un buen esfuerzo. Las puertas ORR evitan la acumulación de deuda operativa que hace que la excelencia operativa futura sea cada vez más difícil.

#### Bucles de comentarios y cultura de aprendizaje

Las organizaciones de aprendizaje capturan sistemáticamente la experiencia operativa y la convierten en prácticas mejoradas. La cultura de aprendizaje depende de: seguridad psicológica, por lo que las personas pueden reportar problemas sin miedo; medición, por lo que los datos pueden revelar patrones; y compromiso, por lo que el liderazgo asigna tiempo para la mejora.

- **Seguridad psicológica:** Permite la discusión honesta de problemas, errores y errores inmediatos sin temor a castigos. Los equipos que carecen de seguridad psicológica ocultan los problemas hasta que se vuelven catastróficos, evitando una intervención temprana. Construya seguridad psicológica a través de autopsias sin culpa, celebrando el descubrimiento de problemas y la vulnerabilidad de modelado de liderazgo debatiendo sus propios errores.
- **Medición:** hace visible el estado operativo. Las mediciones operativas, las tendencias de incidentes, los indicadores DORA y los puntuajes de satisfacción de los usuarios revelan el desempeño real de las operaciones frente al desempeño deseado. La medición permite la priorización objetiva del trabajo de mejora basándose en la repercusión en vez de las quejas más ruidosas o los incidentes más recientes.
- **Tiempo de mejora:** reconoce que la excelencia operativa requiere inversión. Los equipos que gastan el 100% de la capacidad en funciones no tienen tiempo para mejoras operativas, creando deudas técnicas y operativas que finalmente fuerzan la respuesta ante las crisis. Reserve deliberadamente capacidad de ingeniería para mejoras operativas, reducción de deudas técnicas, herramientas e inversión en automatización. Esta disciplina evita la degradación a largo plazo mientras permite una velocidad de función sostenible.

Cree bucles de comentarios que conectan la experiencia operativa con decisiones de diseño. Cuando los incidentes revelan debilidades arquitectónicas, priorice las mejoras arquitectónicas evitando incidentes similares. Cuando el monitoreo revela degradación del desempeño, priorice el trabajo de optimización. Cuando los fallos de implementación revelan brechas de prueba, dé prioridad a las mejoras de cobertura de prueba. Los bucles de comentarios crean círculos virtuosos donde las operaciones mejoran continuamente en vez de degradarse gradualmente.

| Fase | Aspecto | Compensaciones |
| :---- | :---- | :---- |
| **Lean Optimized:** Mejore desde la experiencia operativa directa. | Revisión informal. Retrospectivas después de incidentes y versiones, mejoras seguidas como un retraso, estado operativo juzgado desde señales nativas y observación directa. | Menor gasto general, el aprendizaje se produce cerca del trabajo. La mejora es reactiva y desigual, depende de quién recuerda qué y la degradación es invisible hasta que aflora como un incidente. |
| **Escala optimizada:** Mejora desde tendencias medidas. | Mejora medida. DORA y mediciones operativas tendieron a lo largo del tiempo, revisiones operativas programadas en función de los objetivos y un ORR que regula los nuevos lanzamientos. | Priorización de objetivos desde datos de tendencias y brechas operativas capturadas antes del lanzamiento. Exige la instrumentación para calcular las mediciones y el tiempo de permanencia para revisarlas y actuar sobre ellas. |
| **Gobernanza optimizada:** Mejore a un estándar comprometido en toda la compañía. | Mejora gobernada. Las mediciones operativas reportadas a los directivos con respecto a objetivos comprometidos, una asignación de capacidad protegida para el trabajo operativo y estándares de mejora aplicados de forma coherente en toda la compañía. | La mejora continua y responsable requiere inversión y compromiso continuos. |

## Lista de comprobación de resumen

Operational Excellence requiere diseñar soluciones para la observabilidad, implementar a través de oportunidades en curso automatizadas, responder de forma efectiva a incidentes y aprender continuamente de la experiencia operativa. Revise esta lista de comprobación para evaluar su madurez operativa:

**Observabilidad y monitoreo**

- La solución incluye el registro integral capturando identificadores de correlación para rastreo distribuido
- Monitoreo de eventos activado y Archivos de registro de eventos exportados a plataforma externa para su retención más allá de los límites nativos
- Proactive Monitoring configurado con umbrales ajustados a la línea base de la organización
- Bases de referencia de Scale Center establecidas y revisadas después de cada versión
- Configurar exportaciones de Seguimiento de auditoría para su retención más allá de 180 días
- Seguimiento de auditoría de campo activado para campos de datos confidenciales y regulados ]
- Las exploraciones de Detección de datos identifican y categorizan datos confidenciales en campos, con hallazgos que dirigen la clasificación y corrección del cumplimiento
- Comprobación del estado revisada trimestralmente con respecto a la línea base de seguridad con conclusiones solucionadas por prioridad de riesgo
- Procesos de usuario críticos instrumentados con marcadores de eventos clave y monitoreo de índice de éxito
- El monitoreo de integración realiza un seguimiento del estado bidireccional para todas las dependencias externas
- Objetivos de nivel de servicio definidos para disponibilidad, latencia, índice de éxito y rendimiento
- La arquitectura de alerta incluye niveles de gravedad, contexto con capacidad de acción y distribución clara

**Prácticas de DevOps**

- Todas las versiones de metadatos controladas activando compilaciones reproducibles desde el origen
- Las organizaciones borrador o los entornos sandbox de desarrollador admiten el desarrollo aislado
- Los cambios de configuración siguen el mismo proceso de revisión que los cambios de código
- La detección de desviación de configuración se ejecuta trimestralmente con corrección documentada
- La estrategia de sandbox incluye entornos de desarrollador, integración, organización y capacitación
- Actualización de sandbox y carga de datos automatizada
- Las oportunidades en curso de CI validan cada confirmación con pruebas automatizadas
- La sucursal principal protegida requiere el éxito de CI antes de combinar
- Las oportunidades en curso de CD se implementan a través de entornos con validación progresiva
- La validación de implementación se ejecuta antes de la implementación de producción
- El monitoreo de implementación realiza un seguimiento de mediciones clave durante y después de las implementaciones
- Procedimientos, validación y reversión de documentos de listas de ejecuciones de implementación
- Pirámide de pruebas incluye pruebas de unidad, pruebas de integración y pruebas de extremo a extremo
- Ejecución de pruebas automatizada en oportunidades en curso de CI
- La revisión de código requiere dos aprobaciones con criterios de revisión explícitos
- Extraer solicitudes mantenidas pequeñas (200-400 líneas) para una revisión exhaustiva

**Automatización y eficiencia**

- Automatización declarativa utilizada donde corresponda (Flujo, Fórmula, Validación, Aprobaciones)
- Flujos diseñados modularmente con subflujos reutilizables
- El marco de trabajo de desencadenador proporciona una estructura coherente para la automatización Apex
- Los trabajos por lotes implementan idempotencia y registro integral
- Los trabajos programados se ejecutan durante periodos de poco tráfico con monitoreo
- Eventos de plataforma activa la arquitectura dirigida por eventos para el procesamiento asíncrono
- Esquemas de eventos diseñados para la estabilidad con estrategia de versión
- La visibilidad operativa de automatización incluye el registro, el monitoreo y las alertas

**Gestión de incidentes**

- El monitoreo automatizado proporciona detección de incidentes principales
- Niveles de gravedad de incidentes definidos con requisitos de cronología de respuesta claros
- Procedimientos de respuesta ante incidentes documentados en listas de ejecución
- La rotación a petición distribuye la carga operativa equitativamente entre equipos
- Rutas de distribución despejadas con desencadenadores basados en tiempo y complejidad
- Los ingenieros de guardia tienen acceso, herramientas e información necesarios
- Tasa de guardia compensada equitativamente
- Postmortems sin culpa realizados para todos los incidentes de gravedad 1 y 2
- Las autopsias documentan la cronología, la causa raíz, el impacto, la mejora de la detección y las acciones de prevención específicas
- Conclusiones post mortem compartidas ampliamente para el aprendizaje organizacional

**Mejora continua**

- Mediciones de DORA seguidas continuamente (frecuencia de implementación, plazo de ejecución, índice de fallos de cambios, tiempo de restauración, índice de retrabajo)
- Las retrospectivas de Sprint se producen regularmente con formato estructurado y resultados con capacidad de acción
- Las revisiones operacionales evalúan la salud agregada trimestral o mensualmente
- Revisiones de preparación operativas inician la producción de nuevas funciones
- La seguridad psicológica permite la discusión honesta de problemas y errores
- Capacidad de ingeniería reservada deliberadamente para mejoras operativas
- Los bucles de comentarios conectan la experiencia operativa con mejoras de diseño
- Excelencia operativa vista como responsabilidad de todos, no solo del equipo de operaciones


<p align="center"><a href="https://docs.google.com/forms/d/e/1FAIpQLScacjCLn1mSuhkcjsaqqhDZv36Dw1R-LD8QV1k-i5s5mSjeXQ/viewform">Comparta sus comentarios sobre el Marco de trabajo bien diseñado.</a></p>
