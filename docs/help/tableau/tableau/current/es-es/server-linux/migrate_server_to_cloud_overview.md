---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f103689f1ebfeba669e7facb923b9378d7590a009bf97dfb96c4c942b7c40c3
title: Consideraciones técnicas para realizar la migración de Tableau Server a Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/migrate_server_to_cloud_overview.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/migrate_server_to_cloud_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13a88782b80970cf1856a79b8bfa7143b2a1650b944cce11680e7c4670e293ea
description: Understand technical considerations for migrating from Tableau Server to Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Consideraciones técnicas para realizar la migración de Tableau Server a Tableau Cloud

Este tema cubre la mayoría de las consideraciones técnicas que pueden surgir en una migración de Tableau Server a Tableau Cloud. Está escrito para los administradores que actualmente administran Tableau Server y que están considerando migrar a Tableau Cloud. Le recomendamos que revise este tema como paso principal en su plan de migración. Además, trabaje con su equipo de cuentas para comprender si una migración tiene sentido para su organización.

El tema refleja las capacidades del producto en Tableau Server 2023.3.

Para obtener información adicional y para iniciar una migración a Tableau Cloud, visite la página [Migración a Tableau Cloud](https://www.tableau.com/es-es/solutions/tableau-migration) en Tableau.com.

## Esquema resumido

Este tema está organizado en cuatro áreas principales que resultan familiares para los administradores de Tableau. Las siguientes tablas muestran una comparación resumida de funcionalidades entre Tableau Cloud y Tableau Server dentro de cada área principal. Para obtener más información sobre una funcionalidad concreta, consulte la sección correspondiente de este tema.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Seguridad, administración y gobernanza</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Cumplimiento</td><td>Consulte el portal <a href="https://compliance.salesforce.com/en" target="_blank">Cumplimiento de Salesforce</a>. El acceso a este sitio puede requerir el permiso de su administrador de cuentas.</td><td>Gestionado por el cliente</td></tr><tr><td>Alojamiento y actualizaciones</td><td>Gestionado por Tableau</td><td>Gestionado por el cliente</td></tr><tr><td>Administración a nivel de sitio</td><td>Predeterminado de sitio único</td><td>Gestionado por el cliente</td></tr><tr><td>Datos de telemetría</td><td>Limitado</td><td>Gestionado por el cliente</td></tr><tr><td>Datos de observabilidad</td><td><a href="https://help.tableau.com/current/online/es-es/adminview_insights.htm" target="_blank">Información de administración</a> con <a href="https://help.tableau.com/current/online/es-es/activity_log_overview.htm" target="_blank">Registro de actividades</a></td><td>Gestionado por el cliente con acceso al repositorio y <a href="https://help.tableau.com/current/server/es-es/activity_log_overview.htm" target="_blank">Registro de actividades</a></td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Conectividad de datos</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Archivos</td><td>Es compatible</td><td>Es compatible</td></tr><tr><td>Aplicaciones y bases de datos</td><td>Compatible, con limitaciones específicas de la base de datos</td><td>Es compatible</td></tr><tr><td>Conectividad personalizada</td><td>Compatibilidad limitada</td><td>Es compatible</td></tr><tr><td>Fuentes de datos de cubo</td><td>No es compatible</td><td>Es compatible</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Gestión de usuarios y licencias.</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Licencias</td><td><p>Interna: basada en roles</p><p>Externa: basada en roles y uso</p></td><td><p>Interna: basada en roles y núcleos</p><p>Externa: basada en roles y núcleos</p></td></tr><tr><td>SSO</td><td>Es compatible</td><td>Es compatible</td></tr><tr><td>Active Directory, Kerberos, directorio LDAP</td><td>No es compatible</td><td>Es compatible</td></tr><tr><td>Gestión automatizada de usuarios y grupos.</td><td>Okta, OneLogin, Azure AD y <a href="https://github.com/tableau/TabProvision" target="_blank">herramientas personalizadas</a></td><td>Active Directory, LDAP</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Extensibilidad e integraciones externas.</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Herramientas automatizadas a través de API</td><td>Es compatible</td><td>Es compatible</td></tr><tr><td>Integración de R y Python</td><td>Es compatible</td><td>Es compatible</td></tr><tr><td>Inserción</td><td>Es compatible</td><td>Es compatible</td></tr><tr><td>Personalización</td><td>Compatibilidad limitada</td><td>Es compatible</td></tr></tbody></table>

## Seguridad, administración y gobernanza

### Seguridad y cumplimiento

Asegúrese de que las certificaciones de seguridad de Tableau Cloud cumplan con los requisitos de su organización. Tableau Cloud cumple con las normas ISO 27001/27017/27018 y SOC 2/3 y cumple con los requisitos de privacidad de datos, como los descritos en el RGPD. Para ver una lista completa y actualizada de certificaciones, vaya al portal [Cumplimiento de Salesforce](https://compliance.salesforce.com/en). El acceso a este sitio puede requerir el permiso de su administrador de cuentas.

Además, Tableau Cloud y Salesforce cumplen con los estándares más estrictos de seguridad y privacidad de datos regionales. Los datos del cliente nunca abandonan la región en la que están alojados. Salesforce adopta un modelo de responsabilidad compartida. En este modelo, trabajamos con usted para garantizar que Salesforce y su organización habiliten todos los controles de seguridad y cumplimiento adecuados.

### Alojamiento y actualizaciones

Tableau aloja y administra Tableau Cloud para los clientes. Tableau Cloud siempre ejecuta la versión más reciente de Tableau. Las actualizaciones importantes se completan sin tiempo de inactividad. El mantenimiento rutinario (actividades como actualizaciones, copias de seguridad, ajuste del rendimiento, etc.) se realiza para minimizar el tiempo de inactividad. En el caso de que se requiera tiempo de inactividad, el mantenimiento se realiza durante los períodos precomunicados. Para obtener más información sobre el programa de mantenimiento de Tableau y cómo registrarse para recibir notificaciones de mantenimiento de Tableau Trust, consulte [Mantenimiento del sistema de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_maintenance_schedule.htm).

Tableau Cloud se ejecuta en Amazon Web Services. Puede optar por implementar su sitio en cualquiera de las regiones de AWS enumeradas [aquí](https://help.tableau.com/current/pro/desktop/es-es/publish_tableau_online_ip_authorization.htm).

Tableau realiza copias de seguridad diarias del entorno para la recuperación ante desastres. Sin embargo, estas copias de seguridad tienen como objetivo restaurar el sistema en su totalidad. Los clientes son responsables de mantener copias de seguridad de cualquier archivo que deseen recuperar si se eliminan o eliminan de Tableau Cloud.

### Administración a nivel de sitio

De forma predeterminada, las implementaciones de Tableau Cloud proporcionan un único sitio para implementar Tableau para sus usuarios. Un modelo de sitio único simplifica la administración del entorno al tiempo que permite escenarios de gobernanza integrales como se recomienda en [Blueprint](https://help.tableau.com/current/blueprint/es-es/bp_governance_in_tableau.htm#content-governance-in-tableau).

Para garantizar un rendimiento constante en toda la plataforma, Tableau Cloud restringe los sitios con límites de capacidad. Consulte [Capacidad del sitio de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_site_capacity.htm) para obtener una lista de tipos de capacidad y asignaciones asociadas. Las restricciones de capacidad incluyen límites para el almacenamiento general y para las tareas que puede realizar en el sitio. Puede evaluar si alguno de sus casos de uso se vería afectado por estos límites conectándose al repositorio de Tableau Server y comparando el uso con los límites de capacidad del sitio. Para obtener más información sobre cómo conectarse al repositorio, consulte [Recopilar datos con el repositorio de Tableau Server](https://help.tableau.com/current/server-linux/es-es/perf_collect_server_repo.htm)

### Datos de observabilidad

En Tableau Cloud no puede conectarse directamente a la base de datos del repositorio de Tableau Server. En cambio, los administradores del sitio tienen acceso a un proyecto llamado Información de administración que contiene dashboards de observabilidad y fuentes de datos prediseñados. Consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm). Información de administración lo ayudará a comprender el uso, el rendimiento, las licencias, la administración de usuarios y más. También puede utilizar las fuentes de datos proporcionadas para crear informes personalizados o aprovechar los aceleradores creados a partir de estos datos. Por ejemplo, consulte el [Acelerador de tiempos de carga de dashboards](https://exchange.tableau.com/products/834). La retención de datos predeterminada en Información de administración es de 90 días. Con Advanced Management recibe un período de retención extendido de 365 días y obtiene acceso a [Registro de actividades](https://help.tableau.com/current/online/es-es/activity_log_overview.htm) para obtener datos de observabilidad más detallados.

### Ver rendimiento de carga

El rendimiento de carga de las vistas puede variar entre Tableau Cloud y Tableau Server debido a las diferencias en las configuraciones del entorno del servidor y la disponibilidad de recursos. Este rendimiento se ve influido por una serie de factores, entre ellos:

- **Entorno multiinquilino:** Tableau Cloud es un entorno multiinquilino en el que los recursos se comparten entre todos los sitios del pod.
- **Configuraciones optimizadas del servidor:** La infraestructura y las configuraciones de Tableau Server se pueden ajustar para el rendimiento del contenido, mientras que la configuración de Tableau Cloud está predefinida en gran medida.
- **Capacidad de recursos:** Las velocidades de lectura/escritura de CPU, RAM y almacenamiento disponibles influyen en los tiempos de análisis, consulta y procesamiento.
- **Tráfico a vistas:** El volumen de solicitudes afecta directamente al uso de recursos y a la carga de los procesos implicados en las cargas de vistas.
- **Actividad de los usuarios del mismo nivel:** Las tareas que consumen muchos recursos ejecutadas por otros usuarios en el mismo pod pueden afectar al rendimiento.

## Conectividad de datos

El lugar donde residen sus datos determina cuál de las dos opciones de conectividad utiliza con Tableau Cloud:

- Tableau Cloud puede conectarse directamente a las fuentes de datos en la nube que se enumeran a continuación. Para conexiones directas, algunas bases de datos requieren autorizar a Tableau Cloud para acceder a estas fuentes de datos antes de conectarse. Consulte [Autorizar el acceso a datos en la nube publicados en Tableau Cloud](https://help.tableau.com/current/pro/desktop/es-es/publish_tableau_online_ip_authorization.htm).
    
    Conectores de Tableau Cloud compatibles
    
    <table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB para MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora para MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics* (compatible con SQL&nbsp;Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama de Salesforce‡</p><p>Denodo‡</p><p>Dremio de Dremio‡</p></td><td><p>Dropbox*‡</p><p>Conector de Esri‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL&nbsp;(compatible con MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Base de datos Microsoft Azure SQL‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>Conector de MongoDB&nbsp;BI‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (solo para conexiones virtuales)‡</p><p>Listas de SharePoint‡</p><p>SingleStore (anteriormente MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>
    
    \*Para obtener más información sobre el uso del estándar de OAuth 2.0 para conexiones de Google BigQuery, OneDrive y Dropbox en Tableau Cloud, consulte [Conexiones de OAuth](https://help.tableau.com/current/online/es-es/protected_auth.htm).
    
    \*\* La creación web de Teradata actualmente no admite la funcionalidad de marcado de consultas. Consulte [Teradata](https://help.tableau.com/current/pro/desktop/es-es/examples_teradata.htm) para obtener más detalles.
    
    ‡Admite conexiones virtuales si tiene Data Management. Consulte [Acerca de las conexiones virtuales y las directivas de datos](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm) en la ayuda de Tableau Cloud para obtener detalles.
    
    §Tableau Cloud no admite SSL con Google Cloud SQL.
- Para los datos almacenados localmente o en una red de nube privada, puede implementar Tableau Bridge. Para obtener una lista de todos los conectores que Tableau Bridge admite y los que no, consulte [Conectividad con Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).

Si sus libros de trabajo contienen extracciones de fuentes de datos insertadas que tardan más de 10 minutos en actualizarse, recomendamos publicar cada fuente de datos por separado del libro de trabajo y luego actualizarlas individualmente. Este enfoque evita tiempos de espera para consultas de larga ejecución. Para obtener más información, consulte [Optimizar el rendimiento de actualización de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_eds_performance.htm) y [Publicar una fuente de datos](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources.htm).

### Archivos

Tableau Cloud admite varios tipos de archivos. Los archivos alojados en plataformas en la nube como Google Drive, Dropbox, Box y S3 pueden usar conectores directos de Tableau Cloud para admitir conexiones en tiempo real y de extracción. Tableau Bridge admite conexiones de datos basadas en archivos para extracciones, pero no admite conectividad en tiempo real a datos basados en archivos.

### Aplicaciones y bases de datos

Tableau Cloud admite la mayoría de los mismos conectores que Tableau Server, pero existen algunas diferencias. Algunas bases de datos requieren una configuración específica para habilitar la conectividad directa de Tableau Cloud. Consulte [Permitir conexiones directas a datos hospedados en una plataforma en la nube](https://help.tableau.com/current/online/es-es/to_connect_live_sql.htm).

Tableau Cloud y Tableau Bridge no admiten la autenticación en una base de datos mediante Kerberos.

### Conectividad personalizada

Tableau Cloud está diseñado para utilizar el mismo conector de base de datos para todos los clientes de Tableau Cloud y, por lo tanto, no admite soluciones de conectividad específicas de cada cliente. Las dos excepciones notables son API de Hyper y Tableau Bridge, que se pueden utilizar para ampliar o personalizar su conectividad. La API de Hyper puede crear extracciones que se pueden publicar en Tableau Cloud. Tableau Bridge se puede utilizar para ampliar algunas opciones de conectividad, por ejemplo, ODBC, JDBC y Web Data Connectors. Consulte [Conectividad con Bridge](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm).

No puede personalizar la conectividad con Connector SDK (.taco) en Tableau Cloud o con Tableau Bridge.

Si utiliza Virtual Connections como parte de la oferta de Data Management, puede haber diferencias específicas del conector que desee. Compruebe que Tableau Cloud o Tableau Bridge sean compatibles con su caso.

### Fuentes de datos de cubo

Tableau Cloud no admite la de fuentes de datos de cubo. En su lugar, le recomendamos que se conecte directamente a la base de datos subyacente sobre la que está construido el cubo para obtener una mayor flexibilidad en su análisis.

### Preparación de datos

Tableau Bridge no admite la ejecución de flujos de Tableau Prep con Prep Conductor. En su lugar, siga el proceso en el artículo de la base de conocimientos, [Cómo ejecutar flujos de conductores de Tableau Prep con datos locales en Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=es-es), para automatizar la preparación de datos.

## Licencias y gestión de usuarios

### Licencias

Tableau Cloud admite licencias con planes de suscripción basados en roles. Obtenga más información en la página [Precios de Tableau](https://www.tableau.com/es-es/pricing/teams-orgs). Para eliminar tareas de administración clave, Tableau Cloud otorga licencias de forma predeterminada a los usuarios con administración de licencias basada en inicio de sesión ([LBLM](https://help.tableau.com/current/online/es-es/license_lblm.htm)). No se admiten licencias perpetuas heredadas ni licencias basadas en núcleos de servidor.

Tableau Cloud no ofrece un usuario "invitado". Sin embargo, las aplicaciones conectadas se pueden utilizar para proporcionar contenido para un uso más amplio dentro de su organización. Consulte [Usar aplicaciones conectadas de Tableau para la integración de aplicaciones](https://help.tableau.com/current/online/es-es/connected_apps.htm).

Si otorga licencias de Tableau Cloud para usuarios fuera de su organización, las licencias basadas en el uso están disponibles para esos casos de uso externos. Consulte [Aumentar los ingresos y reducir los costes con licencias basadas en el uso para Tableau Embedded Analytics](https://www.tableau.com/es-es/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility).

### Inicio de sesión único

Tableau Cloud admite el inicio de sesión único (SSO) a través de SAML y OIDC. Se admiten integraciones directas con Okta, Azure AD, One Login, Salesforce, PingOne y más.

Todos los usuarios que acceden a Tableau Cloud deben utilizar la autenticación multifactor (MFA) para autenticarse en Tableau Cloud.

Si no utiliza un proveedor de SSO, puede utilizar el tipo de autenticación integrado de Tableau Cloud, TableauID con MFA. También puede crear soluciones personalizadas con SAML o utilizar [Aplicaciones conectadas](https://help.tableau.com/current/online/es-es/connected_apps.htm) para soluciones integradas.

Para obtener más información, consulte la sección [Autenticación](https://help.tableau.com/current/online/es-es/security_auth.htm) en la ayuda de Tableau Cloud.

### Active Directory, Kerberos y LDAP

Tableau Cloud no admite la integración directa con Active Directory. Sin embargo, puede [configurar SAML con Azure AD](https://help.tableau.com/current/online/es-es/saml_config_azure_ad.htm). para integrarse con Tableau Cloud.

Además, la mayoría de los IdP tienen una integración de Active Directory que sería suficiente para la autenticación con Tableau Cloud. Por ejemplo, consulte [Integración con Active Directory (Okta)](https://help.okta.com/en-us/Content/Topics/Directory/ad-agent-main.htm).

Tableau Cloud no admite la autenticación de Kerberos ni el uso de LDAP como almacén de identidades.

### Gestión automatizada de usuarios y grupos.

Tableau Cloud utiliza el sistema para la administración de identidades entre dominios (SCIM) para automatizar el intercambio de información sobre la identidad de usuario. Hay varias configuraciones específicas de IdP disponibles en Tableau Cloud. Consulte [Automatizar la sincronización de grupos y administración de usuarios mediante un proveedor de identidad externo](https://help.tableau.com/current/online/es-es/scim_config_online.htm).

La [API de REST de Tableau](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api.htm) y [tabcmd 2.0](https://help.tableau.com/current/online/es-es/tabcmd.htm) admiten muchas tareas de automatización de usuarios y grupos.

Tableau Cloud no admite la integración directa con Active Directory para el aprovisionamiento de usuarios o grupos.

## Extensibilidad e integraciones externas.

### Herramientas automatizadas

Tableau Cloud admite la API de REST, API de JavaScript, API de metadatos, API de dashboard, webhooks y la inserción en páginas HTML para usuarios autenticados. Consulte [Herramientas para desarrolladores de Tableau](https://www.tableau.com/es-es/developer/tools) para obtener más información.

Le recomendamos que verifique sus casos de uso antes de una migración.

Hay algunas diferencias que debe tener en cuenta al planificar su estrategia de herramientas automatizadas para Tableau Cloud:

- Tableau Server admite la API de REST para la administración a nivel de servidor. Tableau Cloud admite la administración a nivel de sitio.
- Tableau Server admite una lista global de conectores de datos web. Tableau Cloud requiere el uso de Bridge para ejecutar actualizaciones de extracciones para conectores de datos web.
- Los conectores de Tableau Exchange solo son compatibles con Tableau Server.

Las API compatibles con Tableau Cloud están optimizadas para la autenticación con tokens de acceso personal (PAT) de Tableau. Planee refactorizar sus herramientas para usar la autenticación PAT como parte de su migración a Tableau Cloud. Consulte [Tokens de acceso personal](https://help.tableau.com/current/online/es-es/security_personal_access_tokens.htm).

### Extensibilidad

Tableau Cloud admite extensiones de análisis tanto con R como con Python. Consulte [Configurar la conexión con las extensiones de análisis](https://help.tableau.com/current/online/es-es/config_r_tabpy.htm). Sin embargo, Tableau Bridge no admite extensiones de análisis, por lo que estas extensiones solo son compatibles con fuentes de datos que no requieren Tableau Bridge.

Tableau Cloud no admite [pasos de script R o Python en un flujo de preparación](https://help.tableau.com/current/prep/es-es/prep_scripts.htm) creado o publicado en Tableau Cloud.

### Inserción

Tableau Cloud admite la integración de Tableau en otras aplicaciones. Admite la API de inserción, varias opciones de SSO y la API de REST de Tableau para la gestión de usuarios y contenidos.

Existen dos diferencias principales entre la integración con Tableau Cloud y Tableau Server:

- Tableau Cloud admite un modelo de licencia basado en roles de suscripción o un modelo de licencia basado en uso para escenarios de integración.
- Tableau Cloud utiliza un modelo de inquilino único. Para garantizar la separación de datos, puede utilizar varios métodos diferentes. La estrategia de separación de datos que utilice estará determinada por las necesidades de su negocio y la solución de integración. Los siguientes temas de ayuda de Tableau Cloud brindan más información:
    - [Utilizar los proyectos para administrar el acceso a contenido](https://help.tableau.com/current/online/es-es/projects.htm)
    - [Usar aplicaciones conectadas de Tableau para la integración de aplicaciones](https://help.tableau.com/current/online/es-es/connected_apps.htm)
    - [Gestionar la visibilidad del usuario del sitio](https://help.tableau.com/current/online/es-es/user_visibility.htm)
    - [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm)

### Personalizaciones

Tableau Cloud le permite personalizar algunos aspectos de la experiencia del usuario, como el idioma, la configuración regional, logotipos personalizados e imágenes de proyectos personalizados. Consulte Personalizar el sitio y la configuración de contenido.

Tableau Cloud no admite URL personalizadas, fuentes personalizadas ni banners de bienvenida personalizados.