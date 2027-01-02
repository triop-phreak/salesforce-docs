---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d1cfcedf3d882c4aec3f297a542b4c12fa0d190e8507f341d6b51c2abb57bac
title: "Creators: conectarse a datos en Internet"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 839b99d5fc197ed636a75ddc5c0bb03e99f81be26b3f1940f86ce2819d3faca5
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Creators: conectarse a datos en Internet

Antes de poder crear un libro de trabajo y crear una vista en Internet para analizar sus datos allí, tendrá que conectar dichos datos.Tableau admite la conexión a fuentes de datos en Internet publicadas mediante Tableau Desktop, o bien la conexión directa a datos a través de Tableau Cloud, Tableau Server o Tableau Public.

A partir de la versión 2019.3, Tableau Catalog está disponible como parte de la oferta de Data Management para Tableau Server y Tableau Cloud.Cuando Tableau Catalog está habilitado en su entorno, además de navegar y conectarse a los datos desde Explorar, puede navegar y conectarse a más tipos de datos, como bases de datos y tablas, desde Tableau Catalog. Para obtener más información sobre Tableau Catalog, consulte "Acerca de Tableau Catalog" en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).A partir de la versión 2021.4, Data Management incluye conexiones virtuales, un punto de acceso central a los datos.Para obtener más información, consulte "Acerca de las conexiones virtuales y las directivas de datos" en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_vconn_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm).

## Abra la página Conectarse a los datos

En Internet utiliza la página Conectarse a los datos para acceder a los datos a los que conectarse.Después de iniciar sesión en Tableau Server o Tableau Cloud, puede abrir esta página de dos maneras:

- Inicio \> Nuevo > Libro de trabajo
- Explorar > Nuevo > Libro de trabajo

Si está en Tableau Public, puede abrir esta página desde su perfil de autor:

- Mi perfil \> Crear una visualización

El cuadro de diálogo Conectarse a datos muestra una lista desplazable de contenido mixto que es popular.Si tiene una licencia de Data Management, puede conectarse a los datos con una conexión virtual, y si tiene Data Management con Tableau Catalog habilitado, también puede conectarse a recursos externos, como bases de datos, archivos y tablas.

El campo de búsqueda adaptable muestra una lista de sugerencias que se actualiza a medida que escribe texto.Puede filtrar los resultados de la búsqueda por tipo de datos, estado de certificación u otros filtros que dependen del tipo de datos seleccionados.Por ejemplo, algunos tipos de datos pueden permitirle filtrar según las categorías, el tipo de conexión, las advertencias de calidad de los datos u otros criterios.Las versiones anteriores del cuadro de diálogo se ven y funcionan de manera ligeramente diferentes, pero la función general es similar.

![Conéctese a los datos en Tableau Cloud con opciones para conectarse a fuentes de datos, conexiones virtuales, bases de datos y archivos, o tablas.](/tableau/current/es-es/public/desktop/es-es/Img/connect_to_data.png)

En la página Conectarse a los datos, las pestañas que ve dependen del producto que tenga.

En Tableau Server, seleccione una de las siguientes pestañas para conectarse a los datos: En este sitio, Archivos y Conectores.

### Conectarse a datos en este sitio

1. Seleccione En este sitio para buscar fuentes de datos publicadas.
2. Seleccione la fuente de datos en Nombre y haga clic en el botón Conectar.

**Nota:** Además de conectarse a las fuentes de datos, cuando tiene Data Management, puede usar En este sitio para conectarse a los datos mediante una conexión virtual.Cuando Tableau Catalog está habilitado, también puede conectarse a bases de datos, archivos y tablas.

### Conectarse a archivos

Tableau admite la carga de Excel, fuentes de datos basadas en texto (.xlsx, .csv, .tsv) y formatos de archivos espaciales que solo requieren un archivo (.kml, .geojson, .topojson, .json, archivos de forma ESRI y bases de datos geográficos de archivos ESRI empaquetados en un archivo.zip) directamente en el navegador.En la pestaña Archivos del panel Conectarse a datos, conéctese a un archivo arrastrándolo o soltándolo en el campo, o haciendo clic en Cargar desde el equipo.El tamaño máximo de archivo que puede cargar es de 1 GB.

### Utilizar conectores

En la pestaña Conectores, puede conectarse a datos alojados en una base de datos en la nube o en un servidor de su empresa.Por cada conexión de datos que quiera establecer, deberá proporcionar la información de conexión.Así, en la mayoría de las conexiones de datos, tendrá que indicar un nombre de servidor y la información de inicio de sesión.

[Conectores compatibles](https://help.tableau.com/current/pro/desktop/es-es/exampleconnections_overview.htm) contiene información sobre cómo conectar Tableau con cualquiera de estos tipos de conector para establecer su fuente de datos.Si el conector que necesita no figura en la pestaña Conectores, puede conectarse a los datos a través de Tableau Desktop y publicar la fuente de datos en Tableau Cloud o Tableau Server para la creación web.Obtenga más información sobre cómo [Publicar una fuente de datos](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources.htm) en Tableau Desktop.

Una vez que Tableau se ha conectado correctamente a sus datos, se abre la página de fuente de datos, donde puede preparar dichos datos para su análisis y empezar a crear la vista.Para obtener más información, consulte [Creadores: preparar datos en Internet](https://help.tableau.com/current/pro/desktop/es-es/creator_data_prep.htm).

#### Conectores de Tableau Server

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix*</p><p>Alibaba AnalyticDB para MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Alibaba MaxCompute‡</p><p>Amazon Athena‡</p><p>Amazon Aurora para MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Aster Database*</p><p>Azure Data Lake Storage Gen2‡</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama de Salesforce‡</p><p>Denodo‡</p><p>Dremio de Dremio‡</p><p>Dropbox‡</p><p>Conector de Esri‡</p><p>Exasol‡</p></td><td><p>Google BigQuery**‡</p><p>Google BigQuery JDBC**‡</p><p>Google Cloud SQL‡</p><p>Google Drive‡</p><p>Impala‡</p><p>Kognito*</p><p>Kyvos‡</p><p>Hortonworks Hadoop Hive</p><p>IBM BigInsights</p><p>IBM DB2‡</p><p>IBM PDA (Netezza)*</p><p>Kyvos‡</p><p>MariaDB‡</p><p>MarkLogic*</p><p>Base de datos Microsoft Azure SQL‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MonetDB*</p><p>Conector de MongoDB&nbsp;BI‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Progress OpenEdge*</p><p>Presto‡</p><p>Qubole Presto‡</p><p>SAP HANA (solo para conexiones virtuales)‡</p><p>SAP Sybase ASE*</p><p>SAP Sybase IQ*</p><p>Salesforce‡</p><p>Listas de SharePoint‡</p><p>SingleStore (anteriormente MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata***‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*No disponible en servidores Linux.

\*\* Google BigQuery necesita OAuth cuando se crean fuentes de datos desde la web.Más información sobre cómo los administradores de servidores pueden [Configurar OAuth para Google.](https://help.tableau.com/current/server/es-es/config_oauth_google.htm)

\*\*\* La creación web de Teradata actualmente no admite la funcionalidad de marcado de consultas.Consulte [Teradata](https://help.tableau.com/current/pro/desktop/es-es/examples_teradata.htm) para obtener más detalles.

‡Admite conexiones virtuales si tiene Data Management.Consulte [Acerca de las conexiones virtuales y las directivas de datos](https://help.tableau.com/current/server/es-es/dm_vconn_overview.htm) en la ayuda de Tableau Server para obtener detalles.

#### Conectores admitidos de Tableau Catalog

Tableau Catalog admite la conexión a un subconjunto de conectores de datos compatibles con Tableau Server.Si una fuente de datos, base de datos, archivo o tabla aparece atenuado, no puede conectarse desde Tableau Server.Sin embargo, puede conectarse desde el panel Conectar de Tableau Desktop, si cuenta con los permisos correctos.

En Tableau Cloud, seleccione una de las siguientes pestañas para conectarse a los datos: En este sitio, Archivos, Conectores y Dashboard Starters.

### Conectarse a datos en este sitio

1. Seleccione En este sitio para buscar fuentes de datos publicadas.
2. Seleccione la fuente de datos en Nombre y haga clic en el botón Conectar.

**Nota:** Además de conectarse a las fuentes de datos, cuando tiene Data Management, puede usar En este sitio para conectarse a los datos mediante una conexión virtual.Cuando Tableau Catalog está habilitado, también puede conectarse a bases de datos, archivos y tablas.

### Conectarse a archivos

Tableau permite cargar fuentes de datos basadas en texto o en Excel (.xlsx, .csv o .tsv) directamente en el navegador.En la pestaña Archivos del panel Conectarse a datos, conéctese a un archivo de texto o de Excel arrastrándolo o soltándolo al campo, o haciendo clic en Cargar desde el equipo.El tamaño máximo de archivo que puede cargar es de 1 GB.

### Utilizar conectores

En la pestaña Conectores, puede conectarse a datos alojados en una base de datos en la nube o en un servidor de su empresa.Por cada conexión de datos que quiera establecer, deberá proporcionar la información de conexión.Así, en la mayoría de las conexiones de datos, tendrá que indicar un nombre de servidor y la información de inicio de sesión.

[Conectores admitidos](https://help.tableau.com/current/pro/desktop/es-es/exampleconnections_overview.htm) tiene información sobre cómo conectar Tableau a sus datos mediante conectores.Si el conector que necesita no figura en la pestaña Conectores, puede conectarse a los datos a través de Tableau Desktop y publicar la fuente de datos en Tableau Cloud o Tableau Server para la creación web.Obtenga más información sobre cómo [Publicar una fuente de datos](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources.htm) en Tableau Desktop.

**Nota:** Si no puede conectarse a sus datos desde Tableau Cloud, compruebe si la base de datos es de acceso público.Tableau Cloud solo puede conectarse a datos que sean de acceso público en Internet.Si sus datos están protegidos por una red privada, puede conectarse a ellos mediante Tableau Bridge.Si desea obtener más información, consulte [Publicadores: Utilice Tableau Bridge para mantener actualizados los datos de Tableau Cloud](https://help.tableau.com/current/online/es-es/qs_refresh_local_data.htm).

#### Conectores de Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB para MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora para MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics* (compatible con SQL&nbsp;Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama de Salesforce‡</p><p>Denodo‡</p><p>Dremio de Dremio‡</p></td><td><p>Dropbox*‡</p><p>Conector de Esri‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL&nbsp;(compatible con MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Base de datos Microsoft Azure SQL‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>Conector de MongoDB&nbsp;BI‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (solo para conexiones virtuales)‡</p><p>Listas de SharePoint‡</p><p>SingleStore (anteriormente MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*Para obtener más información sobre el uso del estándar de OAuth 2.0 para conexiones de Google BigQuery, OneDrive y Dropbox en Tableau Cloud, consulte [Conexiones de OAuth](https://help.tableau.com/current/online/es-es/protected_auth.htm).

\*\* La creación web de Teradata actualmente no admite la funcionalidad de marcado de consultas. Consulte [Teradata](https://help.tableau.com/current/pro/desktop/es-es/examples_teradata.htm) para obtener más detalles.

‡Admite conexiones virtuales si tiene Data Management. Consulte [Acerca de las conexiones virtuales y las directivas de datos](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm) en la ayuda de Tableau Cloud para obtener detalles.

§Tableau Cloud no admite SSL con Google Cloud SQL.

#### Conectores admitidos de Tableau Catalog

Tableau Catalog admite la conexión a un subconjunto de conectores de datos compatibles con Tableau Cloud.Si una fuente de datos, base de datos, archivo o tabla aparece atenuada, no puede conectarse mediante Tableau Cloud.Sin embargo, puede conectarse desde el panel Conectar de Tableau Desktop, si cuenta con los permisos correctos.

### Usar plantillas de inicio para dashboards

En Tableau Cloud puede crear y analizar datos de LinkedIn Sales Navigator, Oracle Eloqua, Salesforce, ServiceNow ITSM y QuickBooks Online utilizando Dashboard Starters.En la lista de diseños preconstruidos de la pestaña Plantilla de inicio para dashboards, seleccione una opción y haga clic en Usar dashboard.Consulte [Dashboard Starters para fuentes de datos basadas en la nube](https://help.tableau.com/current/pro/desktop/es-es/starters.htm) para obtener más detalles.

### Creación web con Tableau Bridge

Al crear vistas de datos o trabajar directamente en Internet dentro de Tableau Cloud, Tableau Bridge brinda compatibilidad total con las consultas para una amplia variedad de bases de datos y entornos de datos en la nube:

- **Conectores con nombre**: puede establecer nuevas conexiones de datos directamente durante las sesiones de creación web para cualquier conector con nombre compatible expuesto en el panel de conexión de Tableau Cloud.
- **Conectores genéricos/sin nombre**: la creación web es totalmente compatible con ciertos conectores de bases de datos sin nombre cuando se modifica contenido que ya apunta a una arquitectura respaldada por Bridge funcional y preexistente. Esto incluye:
    
    - Es posible que la opción Editar fuente de datos no esté disponible para todos los conectores sin nombre.
    - Edición de una fuente de datos insertada dentro de un libro de trabajo en la nube existente y en funcionamiento.

Tableau no admite la edición de fuentes de datos publicadas a través de la creación web en todos los escenarios. Las limitaciones son las siguientes:

- La opción **Editar fuente de datos** puede no estar disponible para fuentes de datos publicadas que usan conectores sin nombre (genéricos). El botón aparece atenuado.
- La edición de una fuente de datos publicada en tiempo real que contiene varias conexiones a fuentes de datos de Bridge no se admite actualmente y se producirá un error.

Para obtener más información, consulte [Conectividad con Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).

Seleccione una de las siguientes pestañas para conectarse a los datos: En Tableau Public, Archivos y Conectores.

### Conectarse a datos en Tableau Public

1. Seleccione En Tableau Public para buscar fuentes de datos publicadas.
2. En una fuente de datos, haga clic en el botón Conectar.

### Conectarse a archivos

Tableau permite cargar fuentes de datos basadas en texto o en Excel (.xlsx, .csv o .tsv) directamente en el navegador.En la pestaña Archivos del panel Conectarse a datos, conéctese a un archivo de texto o de Excel arrastrándolo o soltándolo al campo, o haciendo clic en Cargar desde el equipo.El tamaño máximo de archivo que puede cargar es de 1 GB.

Si no tiene un conjunto de datos, consulte los [conjuntos de datos de ejemplo](https://public.tableau.com/es-es/s/resources?qt-overview_resources=1#qt-overview_resources) gratuitos en el sitio web de Tableau Public.

### Utilizar conectores

En la pestaña Conectores, puede conectarse a datos alojados en una base de datos en la nube.Por cada conexión de datos que quiera establecer, deberá proporcionar la información de conexión.Así, en la mayoría de las conexiones de datos, tendrá que indicar la información de inicio de sesión.

[Conectores admitidos](https://help.tableau.com/current/pro/desktop/es-es/exampleconnections_overview.htm) tiene información sobre cómo conectar Tableau a sus datos mediante conectores.Si el conector que necesita no figura en la pestaña Conectores, puede conectarse a los datos a través de Tableau Desktop y crear una extracción de datos.

**Nota:** Si no puede conectarse a sus datos desde Tableau Public, compruebe si la base de datos es de acceso público.Tableau Public solo puede conectarse a datos que sean de acceso público en Internet.

#### Conectores de Tableau Public

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p>Google Drive</p><p>OData</p></td></tr></tbody></table>

## Después de conectar

Una vez que Tableau se ha conectado a sus datos, se abre la página de fuente de datos, donde puede preparar dichos datos para su análisis y empezar a crear la vista.Para obtener más información, consulte [Creadores: preparar datos en Internet](https://help.tableau.com/current/pro/desktop/es-es/creator_data_prep.htm).

## Mantener los datos actualizados en la creación web

**Actualizar archivos cargados en Tableau Cloud o Tableau Server**: si carga de forma manual un archivo (de Excel o de texto) para la creación web, Tableau no podrá actualizar los datos automáticamente.Para actualizar los datos, seleccione “Editar conexión” para cargar una nueva versión del archivo.

En Tableau Public, vaya a la visualización y haga clic en Solicitar actualización.También puede mantener sus datos actualizados de manera automática seleccionando “Mantener estos datos sincronizados” en Tableau Desktop Public Edition.

**Actualizar fuentes de datos publicadas basadas en archivos en Tableau Cloud**: si tiene una fuente de datos publicada en Tableau Cloud (mediante Tableau Desktop) que use datos basados en archivos, puede mantenerlos actualizados con Tableau Bridge.Para obtener más información, consulte [Expandir las opciones de actualización de datos con Tableau Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).

La edición de una fuente de datos publicada a través de la creación web no se admite en todos los escenarios.Las limitaciones son las siguientes:

- La opción Editar fuente de datos no está disponible para fuentes de datos publicadas que utilizan conectores sin nombre (genéricos).El botón puede aparecer atenuado.
- La edición de un PDS en directo, ya sea creado mediante creación web o publicado desde Tableau Desktop, puede provocar un error de conexión.Tableau Cloud puede intentar una conexión directa a la base de datos en lugar de enrutar a través de Bridge, lo que provoca un error en la solicitud.
- La edición de un PDS en tiempo real que contiene varias conexiones a fuentes de datos de Bridge no se admite actualmente y se producirá un error.

Comprender los errores durante la creación web con Bridge

Es posible que los mensajes de error que se muestran durante los errores de creación web no indiquen claramente un problema relacionado con Bridge.Escenarios comunes y lo que significan:

- Un error de tiempo de espera de red o de inicio de sesión (por ejemplo, “Se ha producido un error relacionado con la red o específico de la instancia” o “El tiempo de espera de inicio de sesión ha expirado”) puede indicar que Tableau Cloud recurrió a un intento de conexión directa en lugar de enrutar a través de Bridge.Verifique que su cliente Bridge esté conectado y asignado al grupo correcto.
- Un error NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL indica que no hay agentes de Bridge asignados a la agrupación con nombre configurado para su sitio.Asigne un cliente Bridge activo para resolver esto.
- Si el botón Editar fuente de datos está atenuado, la fuente de datos utiliza un conector sin nombre para el que actualmente no se admite la edición a través de la creación web.