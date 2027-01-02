---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6b71664fcb108bd9b86d0c0a06a8eacac142015b94cdb3ed18cdbf02be245d6
title: Acerca de Data Management
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/dm_overview.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/dm_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2df08d63bec81d78482db9328532f32209c00101f9f2dff29d6b86a85c27e09
description: "Overview of Data Management features: Catalog, Prep Conductor, and virtual connections."
products:
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Acerca de Data Management

**Importante:** A partir del 16 de septiembre de 2024, Data Management ya no se venderá como una opción complementaria independiente. Las capacidades de Data Management solo están disponibles si compró previamente Data Managemet o si compra ciertas ediciones con licencia: Tableau Enterprise, Tableau Cloud+, o Tableau+ Bundle (disponible para Tableau Cloud), o Tableau Enterprise o Tableau Server+ (disponible para Tableau Server).

Data Management es un conjunto de funciones y capacidades que ayuda a los clientes a administrar el contenido y los activos de datos de su entorno de Tableau Server o Tableau Online.

A partir de Tableau Server 2019.1 y Tableau Cloud 2019.3, Tableau Prep Conductor está disponible para programar y supervisar flujos.

A partir de Tableau 2019.3, Tableau Catalog se incluye en Data Management y pone distintas funciones adicionales a su disposición en el espacio de administración de datos.Puede utilizar Tableau Catalog para descubrir datos, conservar activos de datos, comunicar la calidad de los datos, realizar análisis de impacto y rastrear el linaje de los datos utilizados en el contenido de Tableau.

A partir de Tableau 2021.4, se añaden más funciones de gobernanza y seguridad a Data Management: conexiones virtuales y directivas de datos.Con el editor de conexión virtual, puede crear:

- Conexiones virtuales que proporcionan un punto de acceso central a los datos que se puede compartir.
- Directivas de datos para aplicar seguridad a nivel de fila en el nivel de conexión.

## Funcionalidades de Data Management

En la siguiente tabla se enumeran las funcionalidades de Data Management, incluidas Tableau Catalog, Tableau Prep Conductor, conexiones virtuales y directivas de datos.

### Tableau Catalog

<table style="width: 100%;" class="table--plain"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th><strong>Función</strong></th><th colspan="2">Descripción</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/es-es/dm_perms_assets.htm#perms" class="xref">Permisos sobre los metadatos</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> permite controlar quién puede ver y gestionar los activos externos y qué metadatos se muestran a través de las dependencias mediante el uso y configuración de permisos.</td></tr><tr><td>Experiencia de conexión ampliada: descubrimiento de datos</td><td colspan="2">Tanto si trabaja en la web o en <a href="https://help.tableau.com/current/pro/desktop/es-es/examples_tableauserver.htm" target="_blank">Tableau Desktop</a>, ahora puede buscar las bases de datos y tablas usadas por las fuentes de datos publicadas y los libros de trabajo, y conectarse a ellas, desde <a href="https://help.tableau.com/current/server/es-es/creator_connect.htm" target="_blank">Tableau Server</a> o <a href="https://help.tableau.com/current/online/es-es/creator_connect.htm" target="_blank">Tableau Cloud</a>.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/es-es/search.htm">Búsqueda ampliada</a></td><td colspan="2"><span class="mc-variable Variables.DM_catalog variable">Tableau Catalog</span> amplía la búsqueda para incluir los resultados en base a las columnas, bases de datos y tablas.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/es-es/tags.htm" target="_blank">Categorizar activos externos</a></td><td colspan="2">Puede clasificar elementos en Tableau Server y Tableau Cloud con categorías, lo que ayuda a los usuarios a filtrar activos externos (bases de datos, archivos, tablas y columnas).</td></tr><tr><td><a href="https://help.tableau.com/current/server/es-es/datasource_certified.htm" target="_blank">Certificar bases de datos y tablas</a></td><td colspan="2">Ayude a los usuarios a encontrar los datos válidos que cumplan los estándares especificados mediante la certificación de bases de datos y tablas.</td></tr><tr><td><a href="https://help.tableau.com/current/server/es-es/dm_dqw.htm">Establecer advertencias de calidad de los datos</a></td><td colspan="2">Puede establecer advertencias para alertar a los usuarios sobre problemas de calidad de los datos (por ejemplo, datos obsoletos).</td></tr><tr><td><a href="https://help.tableau.com/current/server/es-es/dm_lineage.htm" target="_blank">Análisis de dependencias e impacto</a></td><td colspan="2">La herramienta Dependencia rastrea la fuente de sus datos.Puede utilizarlo para analizar el impacto de los cambios en sus datos, identificar qué usuarios podrían verse afectados y <a href="https://help.tableau.com/current/server/es-es/dm_lineage.htm#email" target="_blank">enviar un correo electrónico a los propietarios</a> de un libro de trabajo, fuente o flujo de datos, o a los contactos de una base de datos o una tabla acerca de actualizaciones relacionadas con los datos.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/es-es/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information">Detalles de los datos</a></td><td colspan="2">Habilitar a los usuarios para que comprendan mejor las visualizaciones publicadas gracias a información sobre los datos utilizados.</td></tr><tr><td><a href="https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm#add-or-edit-descriptions">Añadir descripciones a los activos</a></td><td colspan="2">Ayude a los usuarios a encontrar los datos que buscan añadiendo descripciones a las bases de datos, tablas y columnas.</td></tr><tr><td rowspan="3">Recursos para desarrolladores</td><td><a href="https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_metadata.htm" target="_blank">Métodos de metadatos de la API de REST de Tableau</a></td><td>Agregue, actualice y elimine activos externos mediante programación; y agregue metadatos adicionales al contenido de Tableau y a activos externos como descripciones.</td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/es-es/index.html" target="_blank">API de metadatos de Tableau</a></td><td><p>Consulte de forma programática los metadatos del contenido publicado en Tableau Server o en Tableau Cloud utilizando la API de metadatos de&nbsp;Tableau.Puede actualizar de forma programática los metadatos usando los <a href="https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_metadata.htm" target="_blank">métodos de metadatos</a>&nbsp;en la API de REST de Tableau Server.</p><p>(Nota: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> requiere <span class="mc-variable Variables.DM_sku variable">Data Management</span> para acceder a la API de metadatos, pero <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> no.Este requisito comenzó con Tableau Cloud en octubre de 2026.Si utilizaba la API de metadatos sin <span class="mc-variable Variables.DM_sku variable">Data Management</span> en ese momento, puede seguir haciéndolo hasta junio de 2027).</p></td></tr><tr><td><a href="https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql" target="_blank">GraphiQL</a></td><td><p>Explore y pruebe consultas en el esquema de la API de metadatos mediante una herramienta interactiva en el explorador denominada GraphiQL.</p><p>(Nota: <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> requiere <span class="mc-variable Variables.DM_sku variable">Data Management</span> para acceder a GraphiQL, pero <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> no.Este requisito comenzó con Tableau Cloud en octubre de 2026.Si utilizaba la API de metadatos sin <span class="mc-variable Variables.DM_sku variable">Data Management</span> en ese momento, puede seguir haciéndolo hasta junio de 2027).</p></td></tr></tbody></table>

### Tableau Prep Conductor

| Función | Descripción |
| --- | --- |
| Programar tareas de flujo en la ayuda de [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_conductor_online_schedule_flow_task.htm) o [Tableau Server](https://help.tableau.com/current/server/es-es/prep_conductor_schedule_flow_task.htm). | Puede crear tareas de flujo programadas para ejecutar un flujo en un momento específico o de forma recurrente. |
| [Supervisar el estado y el rendimiento de flujos](https://help.tableau.com/current/server-linux/es-es/prep_conductor_monitor_flow.htm) | Configure notificaciones por correo electrónico a nivel de sitio o servidor cuando los flujos fallen, vea y reanude las tareas de flujo suspendidas y consulte los errores y alertas. |
| [Vistas administrativas para flujos](https://help.tableau.com/current/server-linux/es-es/prep_conductor_admin_views.htm) | Use las Vistas administrativas para supervisar las actividades relacionadas con los flujos, el historial de rendimiento y el espacio en disco utilizado en el servidor o en el sitio. |
| API de REST de Tableau: [métodos de flujo](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_flow.htm) | Programas de flujos mediante programación. |

### Conexiones virtuales y directivas de datos

| Función | Descripción |
| --- | --- |
| [Crear una conexión virtual](https://help.tableau.com/current/server-linux/es-es/dm_vconn_create_conn.htm) | Un tipo de contenido de Tableau que le permite crear una conexión reutilizable que se puede compartir con los datos seleccionados. |
| [Crear una directiva de datos para la seguridad a nivel de fila](https://help.tableau.com/current/server-linux/es-es/dm_vconn_create_rlspolicy.htm) | Utilice el editor de conexión virtual para crear directivas de datos con condiciones que apliquen seguridad a nivel de fila a los datos en el nivel de conexión. |
| [Probar la seguridad a nivel de fila con Previsualizar como usuario](https://help.tableau.com/current/server-linux/es-es/dm_vconn_test_preview.htm) | Pruebe la directiva de datos con Previsualizar como usuario para asegurarse de que los usuarios solo puedan ver sus datos. |
| [Actualizaciones de extracción programadas para una conexión virtual](https://help.tableau.com/current/server-linux/es-es/dm_vconn_extract.htm) | Cree un programa de actualización de extracción para las tablas en su conexión, asegurándose de que los datos estén actualizados para cualquier contenido que use esa conexión virtual. |

## Otros artículos de esta sección