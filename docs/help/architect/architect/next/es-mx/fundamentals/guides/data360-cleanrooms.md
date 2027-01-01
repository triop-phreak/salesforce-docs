---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: c4fdd338f36573718613c6d020488cc8e0bf889d077bba4fb5a019fd2796cdd7
title: Salas limpias de Data 360
collection: architect
version: next
locale: es-mx
portal_url: https://docs.salesforce.com/architect/next/es-mx/fundamentals/guides/data360-cleanrooms.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/es-mx/fundamentals/guide/data360-cleanrooms.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 42b19c90f2766963dc825be4063fc99d3300599080e78cf4a93245b57debd583
products:
  - Fundamentos
  - Architect Site Content Repo
updated_at: 2026-03-01T00:00:00Z
---
# Descripción general
La arquitectura de datos de compañía está en un punto de inflexión. Las organizaciones deben admitir simultáneamente sistemas de IA en tiempo real, cumplir con leyes de privacidad cada vez más estrictas y colaborar con socios externos que no pueden compartir datos sin procesar. Estos requisitos están remodelando fundamentalmente el diseño de las plataformas de datos.

Las arquitecturas tradicionales construidas en oportunidades en curso de ETL y almacenes de datos centralizados tienen dificultades para cumplir estas demandas. La replicación de datos entre sistemas aumenta la latencia, el costo y la complejidad de la regulación. Cada copia se convierte en una nueva obligación de cumplimiento, lo que complica la gestión del consentimiento, las solicitudes de eliminación y la aplicación de políticas en entornos distribuidos.

Para abordar estos retos, la industria está cambiando hacia modelos de colaboración de copia cero y aplicados por políticas. Las salas blancas de datos han surgido como una función arquitectónica clave, permitiendo a múltiples organizaciones analizar señales compartidas sin exponer o transferir datos sin procesar. En vez de mover datos a entornos centralizados, el cálculo se ejecuta dentro del dominio gobernado de cada participante y solo se devuelven resultados seguros para la privacidad.

Este cambio arquitectónico es cada vez más visible entre las industrias. Por ejemplo, la adquisición de InfoSum por WPP, que es la compañía más grande en marketing y publicidad, refleja la creciente importancia de las salas blancas como infraestructura para la colaboración segura de la privacidad. Las instituciones financieras las utilizan para detectar fraudes entre instituciones, minoristas para coordinar promociones con marcas de consumo y organizaciones de cuidados sanitarios para analizar cohortes de pacientes entre proveedores, sin compartir registros subyacentes confidenciales.

Salesforce Data 360 pone en marcha este modelo a través de una arquitectura de copia cero construida sobre Hyperforce. Los datos permanecen en sus sistemas de origen mientras que las consultas federadas aplican políticas de privacidad, consentimiento y residencia en tiempo de ejecución. Este enfoque permite perspectivas en tiempo real, colaboración entre nubes y decisiones dirigidas por IA sin ampliar la superficie de riesgo creada por la replicación de datos.

Este documento examina cómo funcionan las salas limpias de datos como un patrón arquitectónico fundamental para la empresa moderna, apoyando la innovación de IA, el cumplimiento normativo y la colaboración segura entre dominios de forma simultánea y a escala.

## Por qué las habitaciones limpias importan ahora 
Para comprender por qué son necesarias las salas blancas de datos, los arquitectos de compañía deben primero enfrentarse al fallo estructural de los modelos de integración heredados. La industria está experimentando una transición decisiva de repositorios de datos monolíticos y centralizados a ecosistemas descentralizados y federados. Aquí, se accede a los datos, se rigen y se calculan en su lugar en vez de moverse físicamente. Este turno no es incremental. Es una respuesta directa a presiones sistémicas sobre la escala, la privacidad y la agilidad que las arquitecturas tradicionales ya no pueden absorber.

### Redefinición de integraciones de datos en la compañía moderna
Durante años, las compañías se basaron en arquitecturas dirigidas por ETL que copiaban datos desde CRM, ERP y sistemas digitales en almacenes centralizados para la creación de reportes y análisis. Este enfoque resultó eficaz para el análisis histórico, pero se diseñó para un mundo más lento y orientado por lotes.

A medida que las interacciones digitales se aceleraron y surgieron sistemas dirigidos por IA, las limitaciones de este modelo se hicieron más evidentes. Las oportunidades en curso de ETL son inherentemente asíncronas, lo que significa que las perspectivas a menudo llegan horas o días después de que se produzcan los eventos. Tal latencia es cada vez más incompatible con casos de uso modernos como la personalización en tiempo real, la toma de decisiones adaptativa y los sistemas de IA que requieren datos contextuales inmediatos.

La replicación también introduce una creciente complejidad de gobernanza y seguridad. Cada nueva copia de datos requiere políticas adicionales, monitoreo y controles de cumplimiento. En entornos regulados, marcos como el Reglamento general de protección de datos (RGPD) requieren que las organizaciones gestionen la eliminación, el consentimiento y las restricciones de uso en cualquier parte donde existan los datos, un reto operativo cuando los conjuntos de datos se duplican entre múltiples sistemas.

A escala, esta duplicación complica los costos y los gastos operativos. Las organizaciones pagan repetidamente por ingreso, almacenamiento, seguridad y procesamiento entre múltiples plataformas mientras que el valor marginal de copias adicionales disminuye.

Como resultado, las arquitecturas de datos modernas están cambiando hacia modelos que minimizan el movimiento de datos y aplican la gobernanza directamente en el origen. La integración de copia cero y el acceso a datos federados permiten a las organizaciones generar perspectivas sin replicar conjuntos de datos confidenciales, proporcionando un enfoque más escalable, seguro y alineado con políticas para la colaboración de datos de compañía.

### La aparición de malla de datos y tejido de datos
En respuesta a estas presiones, la industria se ha unido en torno a dos paradigmas arquitectónicos complementarios: Malla de datos y Tela de datos. Juntos, representan un cambio del control centralizado hacia arquitecturas de datos federadas y conscientes del dominio.

Data Mesh descentraliza la propiedad de los datos a equipos alineados con el dominio, como Ventas, Marketing o Cadena de suministro. Cada dominio trata sus datos como un producto, con contratos claramente definidos, estándares de calidad y objetivos a nivel de servicio. Este modelo mejora la rendición de cuentas y la alineación de negocio, pero a escala de la compañía presenta nuevos retos en torno a la coordinación, la interoperabilidad y la gobernanza coherente entre dominios.

Data Fabric soluciona estos retos proporcionando la capa de conexión que vincula dominios descentralizados en un sistema coherente. Entrega metadatos compartidos, semántica común, aplicación de políticas automatizada, linaje y gobernanza, permitiendo descubrir, acceder y gobernar datos de forma coherente sin forzar la consolidación física en un único repositorio.

Juntos, Data Mesh y Data Fabric establecen las bases para el acceso a datos federados. Sin embargo, no resuelven un problema crítico de siguiente orden: activación de la colaboración segura y gobernada entre dominios y límites organizativos, donde los datos deben analizarse conjuntamente sin copiarse ni exponerse.

### El giro estratégico para limpiar habitaciones
A medida que los datos de compañía se distribuyen más y las leyes de privacidad se vuelven más estrictas, las organizaciones se enfrentan a un reto arquitectónico principal. ¿Cómo colaboran entre equipos, socios y plataformas sin compartir datos sin procesar? Los enfoques de integración de datos tradicionales no se diseñaron para este nivel de distribución o escrutinio normativo, lo que creó tensión entre la colaboración y el cumplimiento.

Este desafío ha llevado a un cambio hacia salas limpias de datos como una función arquitectónica fundamental. Las salas limpias alejan la colaboración de la transferencia de datos y la acercan al cálculo gobernado. En vez de copiar o intercambiar conjuntos de datos, las cargas de trabajo de análisis e IA se ejecutan donde ya viven los datos compartiendo los metadatos. Las consultas se evalúan en tiempo real con respecto a las reglas de privacidad, consentimiento y uso, y solo se devuelven resultados agregados aprobados.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem"
 src="https://architect.salesforce.com/ns-assets/data360-cleanrooms/data360-cr-overview.png" alt="base de sala limpia" />
 
En este modelo, las salas limpias de datos actúan como el Trust Border de las arquitecturas de datos modernas. Permiten a las organizaciones trabajar con socios y filiales sin perder el control de sus datos, aplicar la privacidad y el consentimiento a través de controles del sistema en vez de políticas únicamente, y operar entre nubes respetando la residencia de datos y los límites contractuales.

Para casos de uso de activación, análisis e IA, las salas blancas proporcionan una forma segura de generar perspectivas desde datos externos sin exponer información confidencial. Permiten un cambio de colaboración de datos a colaboración de confianza. Para casos de uso de Activación, las salas blancas proporcionan una forma segura de generar audiencias que se pueden activar directamente a un destino permitido. Todo esto se consigue sin exponer ninguna información de identificación personal (PII) a ninguna de las partes. Esto marca un punto de inflexión en la arquitectura de datos de la compañía. Las salas limpias de datos ya no son herramientas de nicho. Se están convirtiendo en infraestructura principal para plataformas de datos federadas, que preservan la privacidad y están listas para la IA.

## Personas interesadas y barandillas técnicas
Una arquitectura de sala blanca de datos exitosa es un sistema de múltiples interfaces diseñado para resolver las presiones competidoras de utilidad, seguridad y velocidad de los datos. Existen tres personas principales cuyos puntos de fricción distintos deben abordarse en el diseño técnico subyacente.

### El responsable de privacidad y cumplimiento (El Mitigador de riesgos)
Los responsables de privacidad y cumplimiento utilizan la sala blanca de datos como una herramienta de gobernanza. Su principal preocupación es la desviación del cumplimiento, el riesgo de que los entornos de colaboración externos no apliquen los mismos estándares rigurosos que los sistemas internos.

* **Puntos de fricción:** Exposición regulatoria (GDPR, CCPA, DMA) y ataques de "phishing" donde un socio intenta triangular la identidad de un usuario a través de consultas granulares repetidas.

### El científico de datos y analista (El Optimizador de utilidades)
Los científicos de datos ven la sala blanca de datos como un refugio seguro para el modelado avanzado. Su principal preocupación es la conservación de la utilidad, garantizando que las medidas de privacidad no inutilicen los datos estadísticamente.
* **Puntos de fricción:** Alta latencia y acceso restringido a atributos granulares necesarios para aprendizaje automático (ML), modelado de parecidos y predicción de abandono.
  
### El usuario de marketing y negocio (El realizador de valores)
Esta persona se centra exclusivamente en el tiempo para valorar (TTV). Su preocupación es que los proyectos de salas blancas de datos a menudo se convierten en cuellos de botella técnicos que requieren semanas de asistencia de ingeniería de datos.
* **Puntos de fricción:** Procesos de configuración complejos, limpieza manual de datos y el problema de la "página en blanco" de tener que escribir código para obtener resultados de solapamiento sencillos.

### El modelo personal “Empresa primero”
Aunque las arquitecturas tradicionales se centran en la creación de la capa de datos antes de la capa de usuario, nuestro enfoque estratégico, alineado con la metodología "Business First", invierte este modelo. Priorizamos un enfoque sin código a pocos clics que permite a los usuarios de negocio generar perspectivas y realizar acciones inmediatas.

**Flujo de trabajo "Perspectiva a acción":** La arquitectura está diseñada como un espacio de trabajo activo en vez de como un repositorio pasivo. Proporcionando plantillas de casos de uso (por ejemplo, solapamiento de segmentos, activación y desempeño de campañas), permitimos a los usuarios de negocio servir perspectivas propias. Esto garantiza que una perspectiva, como un segmento de parecidos optimizado, esté disponible de inmediato para su activación en el ecosistema de marketing sin necesidad de que un ingeniero de datos mueva archivos manualmente.

**Federación de copia cero como activo estratégico:** Para maximizar TTV, la arquitectura adopta una lógica de copia cero. En vez del proceso ETL tradicional, que introduce riesgos de latencia y seguridad, nuestra arquitectura federa consultas directamente a donde residen los datos (por ejemplo, Snowflake, BigQuery o Amazon S3). Esto convierte la inversión de datos existente de la organización en un activo estratégico, permitiendo a los usuarios de negocio actuar sobre los datos más actuales en tiempo real mientras mantienen una gobernanza estricta y eliminan el costo de la redundancia de datos.

## Casos de uso de sala de limpieza de datos clave
Las salas blancas de datos surgieron en la publicidad como una respuesta al desuso de las cookies y la regulación de la privacidad, pero evolucionaron más allá de la medición en análisis de clientes, segmentación de audiencias y casos de uso de activación entre industrias. Según el reporte Estado de los medios minoristas de 2025, el 66% de las organizaciones ahora utilizan salas blancas en cierta capacidad, impulsado por la necesidad de una colaboración segura para la privacidad que ofrezca resultados de negocio mensurables.
El patrón es coherente entre sectores: los datos permanecen con su propietario, el cálculo se rige y solo se comparten perspectivas seguras para la privacidad.

### Marketing y publicidad: Medición sin cookies externas
**El reto:** Los especialistas en marketing necesitan medir la efectividad de las campañas, evitar impresiones de anuncios duplicadas y optimizar el alcance/la frecuencia, pero ya no pueden depender de cookies externas o identificadores de dispositivos. 

**Solución Sala blanca:**
* Los anunciantes contribuyen con datos de exposición de clientes o campañas de hash  
* Los publicadores contribuyen con señales de impresión e implicación  
* Sala limpia calcula el alcance, la frecuencia, la atribución y la elevación  
* La activación se produce a través de plataformas aprobadas sin exportaciones de datos sin procesar

**Resultado de negocio:** Las salas blancas proporcionan atribución de bucle cerrado que vincula impresiones de anuncios a transacciones reales, análisis de incrementos que aíslan la elevación real de campañas y mediciones unificadas entre canales, funciones que la publicidad digital tradicional no puede ofrecer.

**Evidencia de la industria:** La medición es el caso de uso de salas blancas más establecido en la actualidad, con las principales redes de medios como Pinterest, Disney y Paramount creando sus propias salas blancas. 

### Medios minoristas y CPG: Monetización de datos de primera parte

**El reto:** Las marcas de CPG gastan mucho en medios minoristas pero carecen de visibilidad sobre los resultados de compra. Los minoristas poseen datos de punto de venta enriquecidos pero no pueden exponerlos sin violar los compromisos de privacidad.

**Solución Sala blanca:**
* Los minoristas y las compañías de CPG combinan datos de punto de venta desde ubicaciones minoristas con datos de marketing para optimizar actividades promocionales  
* Las marcas contribuyen con identificadores de fidelidad o CRM hash  
* Sala limpia vincula la exposición de anuncios a compras en establecimiento/online  
* La activación permanece dentro del ecosistema multimedia del minorista
  
**Resultado de negocio:**
* Los minoristas monetizan datos de primera parte sin vender información de clientes sin procesar  
* Las marcas obtienen atribución de bucle cerrado mostrando qué campañas impulsaron las compras  
* Las redes de medios minoristas se amplían sin riesgo de privacidad
**Evidencia de la industria:** Redes de medios minoristas como Luminate de Walmart y Kroger Precision Marketing ofrecen salas blancas que ayudan a las marcas de CPG a analizar el comportamiento de los clientes y optimizar estrategias de marketing utilizando datos de minoristas.

### Servicios financieros: Detección de fraude de colaboración
**El reto:** Las redes de fraude operan entre instituciones, pero los bancos no pueden compartir abiertamente datos de clientes o transacciones debido a leyes como GLBA y leyes de privacidad emergentes.

**Solución Sala blanca:**
* Múltiples bancos agrupan datos anónimos para identificar patrones indicativos de fraude, como actividad interbancaria inusual   
* Los modelos o análisis federados se ejecutan en señales de fraude compartidas  
* Ninguna institución ve los datos a nivel de cliente de otra

**Resultado de negocio:**
* Detección temprana de patrones de fraude entre instituciones  
* Menos falsos positivos a través de conjuntos de señales enriquecidos  
* Cumplimiento normativo sin centralizar datos confidenciales

**Evidencia de la industria:** Las soluciones de servicios financieros de Experian y TransUnion ofrecen tecnologías de salas blancas que permiten a los bancos y las aseguradoras colaborar en la detección de fraudes y la evaluación de riesgos mientras mantienen estrictos controles de privacidad de datos. 

### Cuidados sanitarios y ciencias de la vida: Investigación sin exposición a datos de pacientes
**El reto:** Las compañías farmacéuticas necesitan resultados de pacientes reales para el desarrollo de fármacos, pero los datos residen en sistemas de HCE hospitalarios protegidos por HIPAA y leyes similares.

**Solución Sala blanca:**
* Los médicos e investigadores farmacéuticos comparten datos en una sala blanca para obtener información acerca de cómo reaccionan los pacientes a los tratamientos.   
* Los datos de pacientes permanecen en entornos de proveedor.  
* Los investigadores ejecutan análisis estadísticos aprobados a través de una sala blanca.  
* La privacidad diferencial evita la reidentificación.

**Resultado de negocio:**
* Evidencia real estadísticamente válida a escala  
* Simplificó el reclutamiento de pacientes para ensayos clínicos comparando datos de pacientes anónimos con criterios de ensayo, encontrando candidatos aptos sin violar las leyes de privacidad sanitaria   
* Dependencia reducida de poblaciones de ensayos clínicos limitadas

**Evidencia de la industria:** Las salas blancas centradas en cuidados sanitarios como Datavant proporcionan entornos que cumplen con HIPAA para investigadores y organizaciones sanitarias para analizar de forma segura datos de pacientes para ensayos clínicos y desarrollo de fármacos. 

### Patrones entre industrias: El imperativo de colaboración
Más allá de estos casos de uso principales, las salas blancas activan:
* **Optimización de cadena de suministro:** Los fabricantes y proveedores colaboran para compartir detalles de inventario, programaciones de producción y pronósticos de demanda, permitiendo una mejor coordinación mientras protegen la información patentada.   
* **M&A Due Diligence:** Cuando una compañía adquiere otra, la diligencia debida requiere examinar proyecciones financieras y bases de datos de clientes sin compartir información confidencial directamente; las salas blancas revelan perspectivas como la alineación de segmentos de clientes y los riesgos de cumplimiento.   
* **Medios y entretenimiento:** Los publicadores prueban el valor de la audiencia para los anunciantes mientras protegen las identidades de los suscriptores, permitiendo CPM premium respaldados por mediciones de confianza en vez de objetivos probabilistas
En AdTech, minorista, servicios financieros, cuidados sanitarios y medios de comunicación, Salas de limpieza de datos se han convertido en una infraestructura Trust fundamental. Permiten la colaboración de alto valor que antes estaba bloqueada por restricciones de privacidad, normativas o competitivas. Las salas blancas son **componentes arquitectónicos principales** que permiten una colaboración segura y controlada: desbloquear perspectivas y monetización sin renunciar al control o cumplimiento de los datos.

## Salas de limpieza de datos: La base de la colaboración de datos de confianza
Una sala blanca de datos es un entorno seguro y regulado que permite a múltiples partes generar perspectivas conjuntas sin exponer o intercambiar datos sin procesar. En vez de replicar conjuntos de datos, los análisis aprobados, la IA y las cargas de trabajo de activación se ejecutan y solo se devuelven resultados que cumplen las políticas. Donde la activación requiere registros de nivel individual, los datos se entregan directamente en el destino previsto sin exponerse a partes colaboradoras.

De forma arquitectónica, las salas blancas cambian la colaboración del uso compartido de datos al cálculo controlado. Cada participante conserva la custodia de sus datos, mientras que la aplicación forzosa en tiempo de ejecución rige el comportamiento de las consultas, las restricciones de salida, el consentimiento y las políticas de uso.

La colaboración se activa aún más a través de mecanismos de alineación de identificadores que preservan la privacidad, permitiendo que los conjuntos de datos de diferentes partes se correlacionen sin exponer los identificadores subyacentes, una función explicada con más detalle más adelante en este documento.
Como resultado, las salas blancas de datos sirven como infraestructura fundamental para empresas dirigidas por IA, multinube y reguladas por privacidad que operan en estrategias de datos federadas de copia cero.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem"
 src="https://architect.salesforce.com/ns-assets/data360-cleanrooms/data360-foundational-cr.png" alt="Descripción general de sala limpia" />
 
Las salas limpias de datos tempranas seguían un modelo de “búnker” centralizado. Todos los participantes tenían que copiar datos en un entorno externo neutro para su análisis. Si bien el concepto era sencillo, este enfoque introducía importantes fricciones. El movimiento de datos aumentó la latencia y el costo, complicó los acuerdos legales y de cumplimiento y obligó a las organizaciones a renunciar al control directo de datos confidenciales. En las industrias reguladas, estas compensaciones a menudo hacían que la colaboración no fuera práctica.

Las salas limpias de datos modernas evolucionaron hacia un modelo distribuido y federado. Los datos permanecen en el entorno del propietario y los análisis se ejecutan a través de consultas federadas. La sala blanca en sí funciona como una capa de regulación que intercepta cada consulta, aplica controles de privacidad y políticas en el tiempo de ejecución y devuelve solo resultados agregados aprobados.

<table>
<thead>
<tr>
<th>Dimensión</th>
<th>Habitación limpia tradicional (modelo "Búnker")</th>
<th>Sala limpia moderna (modelo distribuido/federado)</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>Ubicación de datos</strong></td>
<td>Los datos se copian en un entorno externo centralizado</td>
<td>Los datos permanecen en el entorno del propietario</td>
</tr>
<tr>
<td><strong>Movimiento de datos</strong></td>
<td>Requiere transferencia física y duplicación de conjuntos de datos</td>
<td>Sin movimiento de datos sin procesar, las consultas se ejecutan en su lugar</td>
</tr>
<tr>
<td><strong>Control y custodia</strong></td>
<td>Custodia parcialmente cedida a plataforma externa</td>
<td>Propiedad y custodia de datos sin procesar retenidas por cada parte</td>
</tr>
<tr>
<td><strong>Modelo de arquitectura</strong></td>
<td>Agregación centralizada</td>
<td>Cálculo distribuido y federado</td>
</tr>
<tr>
<td><strong>Aplicación de gobernanza</strong></td>
<td>Políticas aplicadas después de mover los datos</td>
<td>Políticas aplicadas en tiempo de ejecución de consultas</td>
</tr>
<tr>
<td><strong>Modelo de privacidad</strong></td>
<td>Se basa en gran medida en controles contractuales y de procedimiento</td>
<td>Aplicado técnicamente a través de controles de tiempo de ejecución y umbrales de agregación</td>
</tr>
<tr>
<td><strong>Latencia</strong></td>
<td>Mayor latencia debido al ingreso y la sincronización</td>
<td>Menor latencia, consultas federadas casi en tiempo real</td>
</tr>
<tr>
<td><strong>Estructura de costos</strong></td>
<td>Mayores costos de almacenamiento, transferencia y duplicación</td>
<td>Duplicación reducida, la computación se produce donde residen los datos</td>
</tr>
<tr>
<td><strong>Complejidad de cumplimiento</strong></td>
<td>Acuerdos legales complejos debido al movimiento de datos transfronterizo</td>
<td>Cumplimiento simplificado ya que los datos no salen del límite de origen</td>
</tr>
<tr>
<td><strong>Escalabilidad</strong></td>
<td>La ampliación requiere más almacenamiento y replicación de datos</td>
<td>Escala a través del cálculo distribuido sin duplicar datos</td>
</tr>
<tr>
<td><strong>Ajuste de industria regulado</strong></td>
<td>A menudo no es práctico debido a problemas de custodia y residencia</td>
<td>Mejor alineado con la soberanía, el consentimiento y las restricciones regulatorias</td>
</tr>
</tbody>
</table>

Salesforce Data 360 ejemplifica este modelo de federación. Los publicadores y anunciantes pueden colaborar y ejecutar análisis entre plataformas de nube sin que los datos sin procesar salgan del límite de seguridad de la plataforma. La custodia de datos se mantiene, el riesgo se reduce y la colaboración se vuelve más rápida y sencilla de ampliar.

Este cambio de datos compartidos a computación compartida redefine Trust en la colaboración empresarial. Las salas blancas ya no son destinos donde se almacenan datos, sino sistemas que rigen cómo se produce la perspectiva de forma segura.

### Edificio de salas limpias de datos de nivel de compañía
Para operar como una función arquitectónica principal, una sala limpia de datos de nivel de compañía debe cumplir un pequeño conjunto de requisitos no negociables.

#### Arquitectura de copia cero
El requisito más fundamental para salas limpias de datos es la arquitectura de copia cero. La colaboración de datos tradicional se basa en oportunidades en curso de ETL que copian datos en entornos compartidos. Esto aumenta la latencia, el costo, la exposición a la seguridad y el riesgo regulatorio, mientras crea múltiples copias no gestionadas de datos confidenciales.

Una sala limpia de datos moderna elimina este problema. Los datos permanecen en su sistema de registro original, ya sea un almacén de datos en la nube, una plataforma operativa o una aplicación SaaS. La sala blanca utiliza consultas federadas entre estos orígenes distribuidos y solo devuelve resultados aprobados seguros de la privacidad.

Al evitar el movimiento de datos físicos, las salas limpias de copia cero reducen la superficie de ataque, preservan la residencia y la propiedad de los datos y se alinean de forma natural con la estructura de datos y los principios de la arquitectura de datos federados.

#### Salas de limpieza de datos interoperables
La estrategia de datos moderna depende de la capacidad de colaborar sin mover datos. Salesforce Data 360 proporciona un marco flexible que conecta su compañía con el ecosistema de datos global a través de dos modelos principales:

**Conectividad nativa de Salesforce a Salesforce:** En este modelo, la colaboración se produce directamente entre dos clientes de Salesforce. Una capa de metadatos compartida permite a los proveedores y consumidores conectarse al instante a través de una configuración sencilla. Esto permite a los equipos generar perspectivas conjuntas sin el retraso o el riesgo de replicar datos, garantizando que la información permanece segura en su ubicación original.

**Integración externa de Salesforce a Cloud (AWS y Snowflake):**  En este modelo, la colaboración se produce entre Salesforce y entornos de nube externa. Una federación de copia cero permite a las organizaciones acortar diferentes infraestructuras sin el costo o el riesgo del movimiento de datos. Esto permite a los equipos resolver la fragmentación de identidad y ampliar el alcance mientras mantienen los datos en su nube residente, mantienen la gobernanza centralizada y eliminan las comisiones de salida.

#### Tecnologías de mejora de la privacidad (PET)
Las arquitecturas de copia cero y federadas evitan que los datos sin procesar se muevan o se dupliquen, pero no garantizan la privacidad por sí mismas. En estos modelos, el riesgo principal cambia del almacenamiento de datos al cálculo de datos.

La información confidencial aún puede filtrarse a través de resultados analíticos, incluso cuando solo se devuelven resultados agregados. Los vectores de ataque comunes incluyen consultas repetidas o solapadas (ataques de diferenciación), análisis de poblaciones muy pequeñas e inferencia utilizando Knowledge externo. Como resultado, las preocupaciones de privacidad van más allá del control de acceso a un requisito dinámico para la ejecución de consultas.

Las salas blancas de Datos de compañía deben tratar Tecnologías de mejora de la privacidad (PET) como controles obligatorios a nivel del sistema, no como funciones de análisis opcionales u orientación normativa.
Desde una perspectiva arquitectónica, esto significa:

* La privacidad es aplicada por la plataforma, no por analistas  
* Los controles son coherentes entre usuarios, socios y cargas de trabajo  
* Las garantías de privacidad son deterministas, repetibles y auditables  
* El sistema define qué cálculos se permiten, cómo se conforman los resultados y cuándo se deben bloquear las consultas

##### Funciones principales de PET 

**Privacidad diferencial:** La privacidad diferencial (DP) proporciona una garantía matemática de que la presencia o ausencia de cualquier individuo no afecta de forma material a los resultados de la consulta. En la práctica, esto significa que la sala blanca inyecta automáticamente ruido estadístico calibrado en salidas y realiza un seguimiento de un presupuesto de privacidad definido para cada conjunto de datos. Cada consulta consume parte de este presupuesto, y una vez agotada, se bloquean más consultas.
Para los arquitectos, el valor de DP radica en la capacidad de prueba. El riesgo de privacidad está limitado cuantitativamente, permitiendo el cumplimiento defendible y reduciendo la dependencia de la interpretación de políticas subjetiva.

**Alineación de identificador segura:** Muchos escenarios de colaboración requieren identificar solapamientos entre conjuntos de datos, como clientes o cuentas compartidos. La exposición de identificadores sin procesar violaría los principios de minimización de datos. Una arquitectura de grado de sala limpia en su lugar se basa en hash determinista o tokenización realizada dentro del límite de sala limpia. Las comparaciones se producen sin revelar identificadores sin procesar a ninguna parte, lo que permite un comportamiento similar a una unión sin revelación de datos.

**Umbrales de agregación y supresión de resultados:**  Incluso los resultados completamente anonimizados pueden verse comprometidos cuando los resultados se derivan de poblaciones muy pequeñas. Para evitar esto, una sala limpia de datos de compañía debe aplicar umbrales de agregación mínimos y suprimir automáticamente resultados que caen por debajo de ellos. Estos umbrales deben ser no sustituibles, garantizando una protección coherente contra fugas de segmentos pequeños.

Sin Tecnologías de mejora de la privacidad (PET) aplicadas en la capa de ejecución, las salas de Data Clean corren el riesgo de convertirse en entornos basados en Trust que dependen del juicio humano y los acuerdos contractuales. Al integrar mascotas directamente en la plataforma, la privacidad se convierte en una propiedad estructural en vez de procedimental. Esto permite que la colaboración se amplíe entre equipos y socios sin renegociar Trust, mientras que los reguladores y equipos de riesgo pueden evaluar garantías utilizando mediciones matemáticas objetivas en vez de políticas subjetivas. 

Para los arquitectos de negocio, los PET son el mecanismo crítico que eleva una sala blanca de datos de un entorno sandbox seguro a un tejido de colaboración de confianza, capaz de admitir cargas de trabajo de análisis de múltiples partes e IA reguladas a escala de la compañía.

#### Seguimiento de auditoría
En una colaboración de múltiples partes, Trust se mantiene a través de la visibilidad. Una sala limpia de datos de nivel empresarial debe proporcionar un "rastro de papel" de cada interacción entre los participantes y los datos.

**Registros de consultas**: Cada ejecución de SQL se registra, capturando la identidad del solicitante, la marca de tiempo y la lógica de consulta específica utilizada.

**Registros de aplicación de políticas:** El sistema debe registrar no solo lo que se consultó, sino qué políticas de privacidad (por ejemplo, umbrales de agregación o Privacidad diferencial) se aplicaron a los resultados.

**Registros de cero manipulaciones:** Utilizando un Seguimiento de auditoría inmutable (objeto de modelo de datos exclusivo), la sala blanca de datos garantiza que los registros no puedan alterarse o eliminarse por ningún participante, proporcionando una única versión de la verdad para los reguladores.

## Activación de salas limpias de datos modernas con Salesforce Data 360
Salesforce permite salas limpias de datos modernas permitiendo a las organizaciones analizar y colaborar en datos sin compartir nunca conjuntos de datos sin procesar. Construido sobre una arquitectura federada de copia cero con privacidad, consentimiento y gobernanza aplicados en la ejecución, Salesforce Data 360 garantiza que las perspectivas son seguras, cumplen y tienen capacidad de acción completa. Al integrar salas blancas directamente en el ciclo de vida de los datos de negocio, Salesforce Data 360 las transforma de herramientas analíticas de nicho en infraestructura ampliable y de confianza para una colaboración dirigida por IA y entre múltiples partes.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem"
 src="https://architect.salesforce.com/ns-assets/data360-cleanrooms/data360-cr-architecture.png" alt="Arquitectura de salas blancas Data 360" />

### Bases de plataforma para salas limpias de datos ampliables
En la capa de infraestructura, Salesforce Data 360 se ejecuta en Hyperforce, el tiempo de ejecución nativo de la nube de Salesforce que abstrae recursos de hiperescala (AWS, Azure, GCP) detrás de un plano de control unificado. Esta arquitectura permite que los datos permanezcan en la región para satisfacer los requisitos de soberanía y residencia, al tiempo que permite operaciones de salas blancas gobernadas de forma global.

De forma crítica, esta base permite la colaboración de salas limpias entre nubes, incluyendo la interoperabilidad nativa con Salas limpias de AWS. Utilizando Data 360 como la capa de orquestación y gobernanza, las compañías pueden colaborar con socios que operan directamente en AWS sin forzar la migración de datos al almacenamiento gestionado por Salesforce. Las consultas se envían al origen, las reglas de privacidad se aplican de forma coherente y solo se intercambian resultados agregados que cumplen entre plataformas.

El cumplimiento y Trust se aplican en el límite de la infraestructura y la ejecución, en vez de actualizarse en la capa de aplicación, proporcionando una base duradera para la colaboración entre múltiples nubes y partes a escala.

### Canalizaciones de Data 360 desde el ingreso hasta la activación
Data 360 implementa una canalización de datos rastreable de extremo a extremo, garantizando que las operaciones de sala blanca se ejecutan sobre datos armonizados, gobernados y conscientes de la identidad en vez de extractos sin procesar.
Las etapas clave incluyen:

* **Conectar**: Ingreso de datos y virtualización a través de conectores listos para su uso, API, SDK, MuleSoft o conectores de copia cero  
* **Persistir**: Almacenamiento de datos sin procesar en formatos nativos (Parquet / Iceberg)  
* **Armonizar**: Asignación a objetos de modelo de datos canónicos (DMO) para uniones coherentes  
* **Unificar**: La resolución de identidad crea registros dorados  
* **Perspectivas de derivaciones**: Las perspectivas calculadas calculan mediciones agregadas dentro del límite regulado  
* **Ley**: Flujo de salidas gobernadas a organizaciones de Salesforce, plataformas de marketing, redes de anuncios, plataformas de datos externas **u otras salas limpias**, cerrando el bucle de perspectiva a acción

Esta canalización garantiza que las salas blancas funcionan con datos de nivel de compañía, no con extractos ad hoc.

### Integración nativa y “Clics-Not-Code”
A diferencia de las plataformas de salas blancas de datos individuales que requieren aprovisionamiento separado y desarrollo de SQL, las salas blancas de Salesforce están incrustadas de forma nativa en Data 360\. Esto permite la reutilización de DMO, reglas de identidad, modelos de consentimiento y políticas de gobernanza, eliminando capas de seguridad duplicadas.
El modelo de sala blanca dirigido por plantillas de Salesforce es un acelerador clave, que utiliza:

* **Plantillas listas para** su uso para admitir patrones de colaboración comunes como la superposición de audiencias, la supresión, el alcance y la medición de elevación.  
* **Plantillas personalizadas** que permiten a arquitectos y usuarios avanzados definir lógica analítica reutilizable adaptada a necesidades específicas de la industria o socios, sin exponer datos sin procesar o complejidad de políticas.
Este enfoque estandariza la colaboración permitiendo al mismo tiempo la flexibilidad, permitiendo que las salas blancas se amplíen como una capacidad de negocio repetible, no un proyecto de análisis puntual.

### El “camino de oro”: cierre del bucle Perspectiva a acción
Data 360 soluciona un modo de fallo común de las salas blancas tradicionales: Déficit de activación. Su marco de trabajo Ruta de oro garantiza que las perspectivas generadas dentro de una sala limpia puedan actuarse de inmediato, sin exportar datos sin procesar.
* **Configuración y descubrimiento**: Los socios comparten metadatos de esquemas y aprovechan plantillas para evaluar la viabilidad antes de que finalicen los contratos.  
* **Análisis**: Las plantillas preconstruidas y personalizadas dirigen el análisis de solapamiento, la supresión, el modelado de parecidos y la medición de elevación, todo ello ejecutado dentro del límite regulado.  
* **Activación**: Los segmentos aprobados se envían directamente a Marketing Cloud, plataformas de anuncios o sistemas de socios, con solo resultados agregados que cumplen las normas compartidas.

Las plantillas se convierten en rutas de ejecución con opiniones, garantizando que la colaboración se mueva de forma predecible desde el análisis a la activación.

## Libro de jugadas para salas blancas de Salesforce Data 360
La implementación de una Sala blanca de Salesforce Data 360 no es solo un ejercicio de configuración, es un flujo de trabajo arquitectónico disciplinado que abarca la preparación de datos, el diseño de gobernanza, la conectividad segura y el monitoreo operativo.

### Paso 1: Definir el caso de uso de colaboración (comenzar con intención)
Antes de tocar datos o configuración, los arquitectos deben definir claramente:
* ¿Qué pregunta estamos intentando responder?  
* ¿Qué resultado se espera? (por ejemplo, análisis de solapamiento, medición de elevación, supresión, detección de fraude)  
* ¿Qué nivel de agregación se requiere?  
* ¿Qué restricciones legales o contractuales se aplican?  
* ¿Qué ruta de activación consumirá los resultados?

Comprender el objetivo del colaborador da forma a todo lo que sigue: unir claves, reglas de identidad, umbrales de gobernanza y modelado de costos. Las habitaciones limpias son entornos creados específicamente. hey debe diseñarse en torno a un objetivo analítico definido, no exposición de datos genérica.

### Paso 2: Preparación de los datos para la colaboración de salas blancas
Antes de que pueda comenzar la colaboración, los datos de la compañía deben prepararse de forma estructural y semántica. Las salas blancas amplifican los puntos fuertes y débiles de los datos subyacentes. Basura dentro, basura fuera es tanto más cierto aquí.

**Ingestión:** Conecte sistemas de origen como Salesforce CRM, Marketing Cloud, AWS S3 y Google Cloud Storage con Data 360\. Siempre que sea posible, utilice conectores de copia cero (por ejemplo, Snowflake) para evitar movimientos o duplicaciones de datos innecesarios.

**Asignación semántica:** Asigne transmisiones de datos al modelo de datos Customer 360. Estandarice campos clave como números de teléfono (formato E.16), códigos de país/estado (estándares ISO) y direcciones de email. La desalineación (por ejemplo, una parte que utiliza “CA” y otra “California”) puede fallar silenciosamente las uniones y reducir los índices de coincidencia.

**Resolución de identidad:** Configure reglas deterministas (coincidencia exacta) y probabilistas (coincidencia parcial) para crear un Particular unificado (Registro de oro). Esta entidad unificada es la superficie para la coincidencia de salas blancas.
La calidad de la resolución de identidad afecta directamente al valor de colaboración. Una precisión de coincidencia superior aumenta los índices de solapamiento, la confianza analítica y reduce los falsos negativos.

### Paso 3: Aprovisionamiento de la sala blanca
Una vez que se armonizan los datos, se debe aprovisionar la propia sala blanca para definir límites de colaboración.

**Validación de licencia:** Confirme que todas las organizaciones participantes tienen las asignaciones de Data 360 y salas blancas necesarias.

**Ámbito de espacio de datos:** Los objetos de sala blanca deben tener el ámbito de un espacio de datos específico. Solo los objetos asignados a ese espacio de datos son visibles para la sala blanca. Esto garantiza que la colaboración esté lógicamente aislada sin requerir la creación de un nuevo espacio de datos únicamente para salas blancas.

**Definir reglas de gobernanza:** Establezca políticas de forma declarativa antes de ejecutar consultas:

* **Umbrales de agregación:** por ejemplo, un mínimo de 100 registros por salida  
* **Unir claves:** por ejemplo, Email_Hash_SHA256  
* **Operaciones permitidas:** solo agregar funciones como COUNT, SUM, AVG  
* **Restricciones explícitas:** bloquear exportaciones a nivel de fila (SELECT \*)

Las reglas de gobernanza se aplican en el momento de la ejecución, lo que convierte las propiedades a nivel del sistema de privacidad y cumplimiento en directrices de procedimiento.

### Paso 4: Establecimiento de una conectividad segura entre múltiples partes
Las habitaciones limpias a menudo abarcan límites organizativos y de plataforma. La conectividad debe ser explícita y estar estrictamente controlada.

**Vinculación de cuentas:**

* **Salesforce a Salesforce:** Utilice Data Cloud One o mecanismos de colaboración entre organizaciones aprobados.  
* **Escenarios de múltiples nubes:** Valide la alineación y la residencia de la región antes de activar las consultas.

**Autenticación y autorización:** Configure el acceso basado en OAuth para usuarios de integración exclusivos con el principio de menor privilegio: limite el acceso estrictamente a los espacios de datos necesarios y evite permisos administrativos.
Los fallos de seguridad a menudo se deben a usuarios de integración con permisos excesivos en vez debilidades en criptografía o controles de plataforma.

### Paso 5: Ejecución, monitoreo y control de cargas de trabajo de salas blancas
Una vez en vivo, el enfoque cambia a la supervisión operativa, la calidad de las consultas y la gestión de costos.

**Ejecución de consulta:** Los analistas o flujos de trabajo realizan análisis de solapamiento y agregaciones a través de Perspectivas calculadas o interfaces SQL aprobadas. Todas las consultas aplican automáticamente umbrales de agregación y controles de privacidad.

**Auditoría y trazabilidad:** Las salas blancas de Salesforce Data 360 proporcionan seguimientos de auditoría en forma de un objeto de modelo de datos de auditoría (DMO). Esto captura metadatos acerca de la actividad de la consulta, incluyendo quién ejecutó la consulta, cuándo se ejecutó y qué políticas se aplicaron. El DMO de auditoría permite la creación de reportes de cumplimiento, la validación de gobernanza y la trazabilidad forense, garantizando que la colaboración sea segura para la privacidad y revisable.

**Monitoreo de consumo:** Data Cloud utiliza un modelo de crédito basado en consumo. Los controladores clave incluyen:

* Filas procesadas (por ejemplo, 1M filas = unidad de crédito de línea base)  
* Complejidad de consulta  
* Operaciones de resolución de identidad (multiplicador superior)  
* Admisión por lotes (multiplicador inferior)

**Digital Wallet y alertas:** Utilice Digital Wallet para realizar un seguimiento del consumo en tiempo real y configurar alertas en umbrales del 50%, 75% y 90%. Correlacione picos con cargas de trabajo específicas para evitar costos inesperados.
Tenga en cuenta que la copia cero no elimina los costos de computación. Mientras se elimina la duplicación física, la ejecución se produce en el sistema de origen. Los arquitectos deben gestionar patrones de consulta, unir selectividad y frecuencia de ejecución para controlar el costo y el desempeño.

## Gobernanza, seguridad y cumplimiento
### Arquitectura de salas blancas para Trust a escala
En las empresas modernas, Trust no está atornillado en una sala limpia de datos. Es un resultado arquitectónico. Salesforce Data 360 aplica la gobernanza, la seguridad y el cumplimiento de forma continua y automática, cambiando salas blancas de entornos dirigidos por políticas a sistemas gobernados por plataforma.
Los controles de tiempo de ejecución (identidades bloqueadas, seguimientos de auditoría y privacidad diferencial) se aplican de forma coherente tanto si la colaboración se produce dentro de Salesforce, entre socios o entre nubes.

### Trust y gobernanza en tiempo de ejecución
El cambio más importante para los arquitectos es que Trust se aplica durante la ejecución, no se asume de antemano. Salesforce Data 360 logra esto a través de una serie de controles de plataforma principales:
* **Locked Identity:** El acceso de socios está vinculado criptográficamente a identidades de organizaciones de Salesforce verificadas, evitando la suplantación o la participación no autorizada.  
* **Seguimientos de auditoría:** Cada consulta, unión, solapamiento de segmentos y activación se registra para una capacidad de auditoría completa y cumplimiento normativo.  
* **Privacidad diferencial:** La inspección a nivel de filas es estructuralmente imposible. Los resultados se agregan y se limitan estadísticamente. Los colaboradores solo ven resultados seguros para la privacidad, como mediciones de alcance o porcentajes de elevación, nunca transacciones o identidades individuales.
Estos controles sustituyen Contractual Trust por garantías matemáticas y aplicación a nivel de plataforma, reduciendo el riesgo operativo y legal.

### Gobernanza de la IA a través de la capa Einstein Trust

A medida que los agentes de IA interactúan cada vez más con datos de Salas blancas, Salesforce presenta Einstein Trust Layer. Actúa como una esclusa de aire arquitectónica entre datos de compañía confidenciales y LLM externos. Esto garantiza que las perspectivas de salas blancas puedan potenciar de forma segura las decisiones dirigidas por la IA sin exponer datos subyacentes.

**Funciones clave:**

* **Retención de datos cero:** Los datos enviados a los LLM son efímeros. Los proveedores de modelos no pueden almacenar solicitudes o respuestas para capacitación.  
* **Detección de lenguaje tóxico y enmascaramiento de PII:** Las entradas y salidas se exploran automáticamente, y la PII se enmascara según Políticas de enmascaramiento de datos configuradas en Data 360.

### Aislamiento lógico a través de espacios de datos y conjuntos de permisos
Los **espacios de datos** proporcionan aislamiento lógico en una organización y deben alinearse con límites reguladores, geográficos y de asociación como:
* Espacio de datos de la UE  
* Espacio de datos de Norteamérica
  
Solo los conjuntos de datos asignados a un espacio de datos son visibles en sus salas blancas, evitando la exposición transfronteriza accidental.
Los conjuntos de permisos ofrecen un control preciso sobre quién puede crear o gestionar salas blancas, ejecutar consultas o activar segmentos. Los permisos conscientes de los datos aplican restricciones a nivel de campo en objetos de modelo de datos; por ejemplo, los especialistas de marketing pueden ver nombres de segmentos y tamaño de audiencia pero no indicadores de ingresos o salud.
La seguridad se aplica en la capa semántica, permitiendo un autoservicio seguro para usuarios de negocio sin supervisión constante de TI.

### Cumplimiento y consentimiento por diseño

Las señales de consentimiento se propagan automáticamente a través de Data 360 en la ejecución de salas blancas. Los usuarios que revocan el consentimiento se excluyen del análisis y la activación de forma predeterminada, garantizando que el cumplimiento se aplique de forma forzosa por el sistema, no manualmente.

Salesforce Data 360 trata la gobernanza, la seguridad y el cumplimiento como elementos arquitectónicos primitivos de primera clase, no como complementos opcionales. Combinando la capacidad de auditoría en tiempo de ejecución, identidades bloqueadas, privacidad diferencial, espacios de datos, resolución de identidad consciente del consentimiento y Einstein Trust Layer, las empresas pueden ampliar la colaboración de salas blancas entre socios, sistemas de múltiples nubes y cargas de trabajo dirigidas por IA, todo ello sin comprometer Trust, privacidad o cumplimiento normativo.

## Conclusión y ruta a seguir
### Un camino práctico para los arquitectos
Para capturar el valor completo de las salas limpias de datos, los arquitectos deben tratarlas como infraestructura arquitectónica principal, no como herramientas de análisis aisladas. Las siguientes prioridades definen un camino pragmático y ampliable:
**Hacer de la colaboración una preocupación arquitectónica de primera clase:** La colaboración de datos externos debe diseñarse con el mismo rigor que la integración interna. Las salas blancas deben integrarse en arquitecturas de referencia de negocio junto con plataformas de datos, capas de integración y sistemas de IA, no implementarse como extensiones ad hoc. A medida que se amplía la interoperabilidad (por ejemplo, la integración de salas blancas de Data 360 con salas blancas de AWS y la futura compatibilidad entre salas blancas), los arquitectos deben diseñar patrones de colaboración que anticipen ecosistemas de múltiples plataformas en vez de silos de un solo proveedor.

**Diseño para privacidad de forma predeterminada en origen** 

**Diseño para Fluidez de datos: En **lugar de tomar como valor predeterminado ETL pesado y replicación central, los arquitectos deben considerar primero el acceso de federación y copia cero. Mover el cálculo a datos (cuando sea apropiado) reduce la duplicación innecesaria, reduce el costo y mantiene la integridad de la fuente de la verdad. “Conectar frente a copiar” debe ser una decisión arquitectónica consciente, no un hábito heredado.

**Cerrar la brecha de Perspectiva a Acción:** Las habitaciones limpias que se detienen en el análisis no entregan valor de negocio. Las arquitecturas deben conectar de forma nativa salidas de salas blancas con sistemas de activación y flujos de trabajo de IA. Los bucles de comentarios, la medición del desempeño y la ejecución descendente deben diseñarse desde el principio.

**Prepararse para la compañía agente:** A medida que los agentes de IA utilizan cada vez más datos de compañía, las salas blancas servirán como entornos de ejecución controlada donde los agentes pueden operar sin exponer datos sin procesar. Los arquitectos que alinean la estrategia de salas blancas con marcos de trabajo de gobernanza y Trust de IA estarán mejor posicionados para esta siguiente fase.

### Conclusión
Las salas limpias de datos modernas representan un cambio fundamental en la arquitectura de datos de negocio. Resuelven la tensión de larga data entre la utilidad de datos y la privacidad activando la colaboración sin exposición de datos.

Arquitecturas como Salesforce Data 360 demuestran que esta compensación no es una consideración “o ambas”. Desvinculando el almacenamiento de datos de la activación a través de patrones de copia cero e integrando tecnologías de mejora de la privacidad directamente en la ejecución, las compañías pueden colaborar en análisis de alto valor sin renunciar al control de sus datos. La privacidad pasa de la obligación contractual a la garantía arquitectónica.

Lo que es más importante, las salas blancas transforman los datos de un activo estático en un recurso gobernado con capacidad de acción. Cuando se conecta de forma nativa a capas de activación e IA, las perspectivas ya no se estancan en tableros. Fluyen directamente en decisiones, campañas y sistemas autónomos, cerrando el círculo entre datos, acciones y resultados a escala de la compañía.

## Acerca de los autores
**Yugandhar Bora** es Arquitecto de Ingeniería de Software en Salesforce, especializado en arquitectura de datos dentro de la plataforma Aplicaciones de datos e inteligencia. Lidera iniciativas de la junta de revisión de arquitectura de negocio (EARB) centradas en la gobernanza de datos y modelos de datos unificados, mientras contribuye a soluciones de aprovisionamiento de plataforma automatizadas.

**Birendra Kumar Singh** es miembro principal del personal técnico, especializada en arquitectura de datos y plataforma dentro de Data 360 en Salesforce. Es un miembro principal de la Plataforma de activación y lidera la iniciativa Salas blancas centrada en proporcionar infraestructura de salas blancas de datos a clientes de Data 360.

**Priyanka Kshirsagar** es Gerente de productos sénior de Salesforce, liderando Salas blancas de Data 360, una función que creó desde cero para permitir a los clientes de la compañía colaborar en datos de primera parte en un entorno de protección de la privacidad. Dirige la visión para casos de uso con tecnología de IA de agentes y ML, incluyendo modelado de parecidos y enriquecimiento de identidad en salas blancas, y ha llevado el producto a través de Disponibilidad general y un lanzamiento de Dreamforce de nivel 1.
