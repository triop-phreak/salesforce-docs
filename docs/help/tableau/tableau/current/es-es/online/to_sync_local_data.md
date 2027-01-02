---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0204ae230010e70e0de43ef60f4c7200a600fc69f242270b511b4b45e01dc60
title: Conectividad con Bridge
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_sync_local_data.md
canonical_url: https://help.tableau.com/current/online/es-es/to_sync_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 046814b5ea20acebf0bacffdddd936be357f01e48694be6db32cf234688cd67a
description: Understand Tableau Bridge connectivity with private network data.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Conectividad con Bridge

Cuando las fuentes de datos o conexiones virtuales se conectan a datos de redes privadas a los que Tableau Cloud no puede acceder directamente, Tableau Bridge se utiliza para facilitar la conectividad.

## Tipos de conexión

Tableau Bridge admite datos locales o datos en una nube virtual detrás del firewall. Los datos pueden variar desde archivos CSV en su red privada o datos almacenados en un almacén de datos.

Para los datos en la nube a los que Tableau Cloud puede acceder directamente, configurar programas de actualización directamente con Tableau Cloud es casi siempre una mejor opción. Por ejemplo, para conectarse a una base de datos de MySQL alojada en una plataforma en la nube. En un caso como este, puede configurar un programa de actualización para las extracciones que se conectan a este tipo de datos directamente con Tableau Cloud.

**Actualizaciones de extracción**

Cuando las fuentes de datos o las conexiones virtuales usan extracciones para conectarse a datos de redes privadas, Bridge se puede usar para realizar actualizaciones programadas de esas extracciones. En la mayoría de los casos, el propietario del contenido puede programar las actualizaciones como parte del proceso de publicación. Para conocer los requisitos de las conexiones de extracciones, consulte [Requisitos adicionales para las conexiones de extracciones](https://help.tableau.com/current/online/es-es/to_bridge_client.htm#conn_extract).

**Conexiones en tiempo real**

Bridge admite fuentes de datos o conexiones virtuales con conexiones en tiempo real a datos de redes privadas mediante una función llamada consultas en tiempo real. Si el propietario del contenido publica una fuente de datos o una conexión virtual que usa una conexión en tiempo real a datos que Tableau Cloud detecta que no puede alcanzar directamente, las consultas en tiempo real se utilizan automáticamente. Para conocer los requisitos de las consultas en tiempo real, consulte [Requisitos adicionales para las conexiones en tiempo real](https://help.tableau.com/current/online/es-es/to_bridge_client.htm#conn_live).

- Bridge no admite conexiones en tiempo real para algunas fuentes de datos en la nube. Entre estas se incluyen: Google Cloud SQL, OData y Progress OpenEdge. Utilice conexiones de extracción para mantener los datos actualizados.
- Bridge no admite conexiones en tiempo real para algunas fuentes de datos privadas basadas en la nube. Entre estas se incluyen: Google Drive, Box, OneDrive, Dropbox y Azure Data Lake Storage Gen2. Utilice conexiones de extracción para mantener los datos actualizados.
- No se admiten las conexiones en tiempo real con datos basados en archivos, como CSV, de texto, Excel o estadísticos (.sas7bdat).

**Conexiones virtuales**

Bridge admite las conexiones virtuales, que proporcionan un punto de acceso central a los datos que se puede compartir.

- Snowflake no es compatible cuando se usa con conexiones virtuales.
- OAuth para conexiones virtuales no es compatible cuando se usa con Tableau Bridge.

**Datos de archivos**

La versión más reciente del cliente Windows y Bridge para Linux para contenedores admite extraer los datos de archivo, incluidos archivos CSV, Excel, de texto y archivos estadísticos (.sas7bdat), así como archivos espaciales y PDF.

- Las actualizaciones de extracción para archivos de fuentes de datos publicadas son compatibles. Se recomienda usar el formato UNC para la conectividad de datos de archivos. Si se está conectando a una ruta de archivo local, debe utilizar el grupo predeterminado.
- Las actualizaciones de extracción para archivos de fuentes de datos insertadas son compatibles. Debe utilizar un grupo configurado para fuentes de datos insertadas y la ruta del archivo debe utilizar el formato UNC.
- No se admiten extracciones, actualizaciones ni consultas en tiempo real de archivos Hyper en un recurso compartido de archivos.
- Las actualizaciones de extracción no se pueden realizar para fuentes de datos que se conectan a archivos planos cuando el libro de trabajo se carga directamente desde un navegador.
- Las conexiones en tiempo real con datos basados en archivos no son compatibles.
- La actualización de datos de archivos planos mediante Bridge no es compatible con los flujos de Prep Conductor. Para habilitar las actualizaciones correctas de flujos de Prep Conductor, mueva el archivo plano a una ubicación a la que Tableau Cloud pueda acceder directamente (Google Drive, Box, Dropbox, etc.).

**Conexiones a datos basados en cubos**

No se admiten los datos basados en cubos.

**Fuentes de datos insertadas**

Tableau Bridge admite las fuentes de datos insertadas en libros de trabajo.

- No se admiten las conexiones en tiempo real para datos de archivos como CSV, texto, Excel o estadísticos (.sas7bdat).
- El grupo predeterminado no admite fuentes de datos insertadas. Debe utilizar un grupo que haya sido configurado. Para obtener más información, consulte [Configurar la agrupación de clientes de Bridge](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm).

**Fuentes de datos publicadas**

Las extracciones programadas de fuentes de datos publicadas no admiten varios grupos.

**Tableau Prep Builder**

A partir de la versión 2025.1, se admiten conexiones de red privada para Tableau Prep mediante Tableau Bridge. El cliente de Tableau Bridge debe estar configurado para utilizar una agrupación de clientes de Bridge (no la agrupación predeterminada). Para obtener más información, consulte [Configurar la agrupación de clientes de Bridge](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm).

Puede usar un cliente de Tableau Bridge para conectarse a los datos y actualizarlos en Tableau Cloud. Para obtener más información, consulte "Bases de datos" en la sección Tableau Cloud de [Publicar un flujo de Tableau Prep Builder](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm#publish-a-flow-from-tableau-prep-builder).

A partir de la versión 2026.2, al crear flujos de Tableau Prep en Tableau Cloud, puede conectarse a fuentes de datos de SAP HANA locales que incluyan variables y parámetros a través de Tableau Bridge. Para obtener más información, consulte “Conectarse a datos de SAP HANA” en [Conectarse a los datos](https://help.tableau.com/current/prep/es-es/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Bridge no admite lo siguiente:

- No se admite ejecutar Tableau Prep Conductor para actualizar flujos de Tableau Prep que se conectan a archivos planos.
    
    Para habilitar las actualizaciones correctas de flujos de Prep Conductor, mueva el archivo plano a una ubicación a la que Tableau Cloud pueda acceder directamente (Google Drive, Box, Dropbox, etc.).
- [La escritura de datos de salida en bases de datos externas](https://help.tableau.com/current/prep/es-es/prep_save_share.htm#write_to_DB) mediante Bridge para flujos de Prep Conductor.

**Funciones de atributo de usuarios**

Las [funciones de atributos de usuario](https://help.tableau.com/current/api/embedding_api/es-es/docs/embedding_api_user_attributes.html) no son compatibles con los flujos de trabajo de Tableau Bridge.

## Conectores y tipos de datos

Bridge admite una combinación de conectores compatibles con [Tableau Desktop](https://help.tableau.com/current/pro/desktop/es-es/exampleconnections_overview.htm) y [Tableau Cloud](https://help.tableau.com/current/online/es-es/to_connect_live_sql.htm#connectors). A continuación se enumeran los conectores no admitidos y las limitaciones para los conectores y tipos de datos.

**Incluir archivos externos**

Incluir archivos externos no es compatible. Consulte [Conexión a archivos planos y extracciones basadas en archivos](#remote-share), a continuación.

**Datos de la nube privada**

En la mayoría de los casos, Tableau Cloud detectará automáticamente el cliente Bridge. En algunos casos, es posible que deba configurar manualmente la conexión para asegurarse de que se utiliza Bridge. Para obtener más información, consulte [Conectarse a los datos de la nube privada](https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm).

**Conectores no compatibles**

- No se admiten los conectores creados por terceros que no estén en Tableau Exchange.
- Algunos conectores de Exchange no son compatibles. Vea la sección a continuación.
- AWS S3
- Microsoft Analysis Services.
- Microsoft PowerPivot.
- Oracle Essbase.
- SAP NetWeaver Business Warehouse.

**Conectores de Exchange**

Tableau Bridge se puede utilizar para consultar datos mediante los conectores de selección disponibles en la [Página de conectores de Tableau Exchange](https://exchange.tableau.com/connectors). Los conectores de Exchange compatibles son los siguientes:

- Actian JDBC
- Actian ODBC
- Altinity Connector para ClickHouse
- AtScale
- Clickhouse
- Couchbase Analytics
- Data Virtuality JDBC
- dbt Semantic Layer
- Denodo JDBC
- Dr.Sum JDBC
- Exasol JDBC
- Firebolt
- Conector de Guidanz BI
- Incorta
- Jethro ODBC
- Looker
- MongoDB SQL Interface
- MotherDuck/DuckDB
- Oracle NetSuite
- Palantir Foundry
- Conector de la API de REST
- Salesforce Commerce Cloud Intelligence
- Salesforce Marketing Cloud
- SAP SuccessFactors
- ServiceNow
- Listas de SharePoint (JDBC)
- SingleStoreDB JDBC
- StarRocks
- Starburst
- Stratio Crossdata

Actian JDBC, Altinity Connector for ClickHouse, Guidanz BI Connector, Couchbase Analytics, Stratio Crossdata, Data Virtuality JDBC, Jethro ODBC, Oracle NetSuite, SAP SuccessFactors, ServiceNow y SingleStoreDB JDBC.

Para usar conectores de Exchange con Tableau Bridge, siga estos pasos para cada conector de Exchange y cada cliente de Bridge en el grupo que accederá a la fuente de datos de destino.

1. Descargue el archivo .taco desde la [página de conectores de Tableau Exchange](https://exchange.tableau.com/connectors).
2. Añada el archivo .taco al directorio del conector del repositorio de Tableau:
    
    - En Windows: `C:\Users[Windows User]\Documents\My Tableau Bridge Repository\Connectors`
    - En Linux: `/root/Documents/My_Tableau_Bridge_Repository/Connectors`
    - Para Data Connect, ejecute el siguiente comando para crear el directorio del conector en su imagen base: `mkdir -p /home/tableau/Documents/My_Tableau_Bridge_Repository/Connectors`
3. Siga las instrucciones en Tableau Exchange para su conector para descargar el controlador requerido.
4. Instale el controlador en el cliente Bridge.
5. Reinicie el cliente de Bridge.

**Conectores que no admiten conexiones en tiempo real**

- Google Cloud SQL
- OData
- Progress OpenEdge
- Archivos planos

**SAP HANA**

Se admite la configuración estándar.

**Snowflake**

Snowflake no es compatible cuando se usa con conexiones virtuales.

**Datos utilizados en una fuente de datos con varias conexiones**

Tableau Bridge se puede utilizar para actualizar fuentes de datos unidas entre bases de datos. Las conexiones a la base de datos que están definidas en el libro de trabajo o la fuente de datos determinan las opciones que puede utilizar para publicar y mantener los datos actualizados en Tableau Cloud. Siempre que todas las conexiones de datos individuales sean de un tipo que Tableau Bridge pueda actualizar, se podrá actualizar la fuente de datos unida entre bases de datos.

**Otras bases de datos**

- Tableau proporciona soporte al cliente limitado para conexiones que utilizan JDBC. Consulte [Compatibilidad de Tableau con otras conexiones de bases de datos (JDBC).](https://help.tableau.com/current/pro/desktop/es-es/examples_otherdatabases_jdbc.htm#tableau-support-for-other-databases-jdbc-connections)
- Tableau proporciona soporte al cliente limitado para conexiones que utilizan ODBC. Consulte [Compatibilidad de Tableau con otras conexiones de bases de datos (ODBC).](https://help.tableau.com/current/pro/desktop/es-es/examples_otherdatabases.htm#tableau-support-for-other-databases-odbc-connections)

**Conectores de datos web**

- Bridge no puede conectarse a los datos de Conector de datos web 3.0. Si desea obtener más información, consulte [Conectores creados con el SDK de Conector de datos web 3.0](https://help.tableau.com/current/pro/desktop/es-es/examples_wdc_connector_sdk.htm).
- Conector de datos web 2.0 está obsoleto a partir de la versión 2023.1. Consulte [Conector de datos web 2.0](https://help.tableau.com/current/pro/desktop/es-es/examples_web_data_connector.htm).
- Tableau no ofrece soporte para los conectores u otros programas creados para interactuar con la API de Conector de datos web.

## Creación web con Tableau Bridge

Al crear vistas de datos o trabajar directamente en Internet dentro de Tableau Cloud, Tableau Bridge brinda compatibilidad total con las consultas para una amplia variedad de bases de datos y entornos de datos en la nube:

- **Conectores con nombre**: puede establecer nuevas conexiones de datos directamente durante las sesiones de creación web para cualquier conector con nombre compatible expuesto en el panel de conexión de Tableau Cloud.
- **Conectores genéricos/sin nombre**: la creación web es totalmente compatible con ciertos conectores de bases de datos sin nombre cuando se modifica contenido que ya apunta a una arquitectura respaldada por Bridge funcional y preexistente. Esto incluye:
    
    - Es posible que la opción Editar fuente de datos no esté disponible para todos los conectores sin nombre.
    - Edición de una fuente de datos insertada dentro de un libro de trabajo en la nube existente y en funcionamiento.

Tableau no admite la edición de fuentes de datos publicadas a través de la creación web en todos los escenarios. Las limitaciones son las siguientes:

- La opción **Editar fuente de datos** puede no estar disponible para fuentes de datos publicadas que usan conectores sin nombre (genéricos). El botón aparece atenuado.
- La edición de una fuente de datos publicada en tiempo real que contiene varias conexiones a fuentes de datos de Bridge no se admite actualmente y se producirá un error.

### Requisitos del agente de Bridge

Un cliente Bridge activo debe estar conectado y asignado a una agrupación para que las sesiones de creación web funcionen. Si un agente no está disponible, Tableau Cloud puede intentar una conexión directa a la base de datos.

Este comportamiento alternativo puede:

- Desencadenar errores de conexión genéricos que ocultan la verdadera causa (un agente de Bridge faltante o desconectado).
- Provoque errores inesperados para las organizaciones que requieren que todo el tráfico se enrute a través de Bridge para la seguridad de la red privada.

Para evitar errores inesperados, verifique que al menos un cliente Bridge esté en línea y agrupado antes de iniciar una sesión de creación web.

### Requisitos previos operativos

Para garantizar una funcionalidad de edición web sin problemas, los administradores del sitio deben verificar los siguientes requisitos previos básicos:

- Alineación de reglas de enrutamiento: En todos los escenarios, el dominio de la base de datos de destino o la dirección de host deben estar registrados activamente dentro de un grupo con nombre de Bridge definido explícitamente.
- Disponibilidad de los controladores: Para los escenarios de edición de bases de datos, los controladores de base de datos coincidentes requeridos por la infraestructura de destino deben instalarse manualmente directamente en el equipo host físico que ejecuta el cliente Bridge activo.
- Reglas de red y proxy: En configuraciones de nube privada especializadas o restringidas, es posible que deba publicar las fuentes de datos. Consulte [Conectarse a los datos de la nube privada](https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm) para obtener más información.
- Límites de tiempo de espera de sesión: todas las interacciones de creación web, las sesiones de consulta de datos y las modificaciones analíticas intensas en la web siguen sujetas a las barreras de seguridad operativas estándar de Tableau Cloud, incluido un tiempo de espera de procesamiento de 2 horas.

### Errores durante la creación web con Bridge

Es posible que los mensajes de error que se muestran durante los errores de creación web no indiquen claramente un problema relacionado con Bridge. Los escenarios comunes son los siguientes:

- Un error de tiempo de espera de red o de inicio de sesión (por ejemplo, “Se ha producido un error relacionado con la red o específico de la instancia” o “El tiempo de espera de inicio de sesión ha expirado”) puede indicar que Tableau Cloud recurrió a un intento de conexión directa en lugar de enrutar a través de Bridge. Verifique que su cliente Bridge esté conectado y asignado al grupo correcto.
- Un error **NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL** indica que no hay agentes de Bridge asignados a la agrupación con nombre configurado para su sitio. Asigne un cliente Bridge activo para resolver esto.
- Si el botón **Editar fuente de datos** está atenuado, la fuente de datos utiliza un conector sin nombre para el que actualmente no se admite la edición a través de la creación web.

## Bridge para Linux

Tableau Bridge admite un sistema operativo basado en Linux diseñado para cargas de trabajo de contenedores. Las limitaciones y diferencias incluyen:

- Bridge para Linux no es compatible con programas heredados.
- Bridge para Linux se ejecuta en segundo plano, lo que es equivalente al modo de servicio en Tableau Bridge en Windows.
- Para guardar archivos de registro, copie los archivos o carpetas entre su contenedor de Docker y su sistema de archivos local.
- Actualmente, Bridge para Linux se instala al ejecutar comandos en un contenedor en ejecución mediante ejecutables de Docker.
- Bridge para Linux no admite la autenticación integrada de Windows.
- Bridge para Linux solo admite conectores de Exchange que tienen un controlador de Linux.

### Conexión a archivos planos y extracciones basadas en archivos

A partir de la versión de febrero de 2025, puede configurar Bridge para Linux para conectarse a recursos compartidos remotos.

A diferencia de los libros de trabajo, que a veces pueden “incluir archivos externos” como una carga estática, las fuentes de datos publicadas conectadas a archivos sin formato requieren Tableau Bridge para toda la actividad de actualización:

- Tableau Cloud no admite la inserción de archivos planos físicos en una fuente de datos publicada independiente.
- Al publicar, asegúrese de que la fuente de datos apunte a una ruta UNC completa (por ejemplo, \\\\InternalServer\\Data\\file.xlsx). Si se selecciona “Incluir archivos externos” durante la publicación de una fuente independiente, Bridge puede buscar el archivo en un directorio en la nube temporal que no existe, lo que puede provocar errores de actualización.

Deje siempre desmarcada la opción “Incluir archivos externos” al publicar fuentes de datos independientes destinadas a la actualización de Bridge.

![](/tableau/current/es-es/online/es-es/Img/to_bridge_liinux_map_drive_557x470.png "to")

#### Configurar unidades compartidas remotas

1. Cree y establezca permisos de acceso en el recurso compartido remoto. Por ejemplo, `SharedWB_1`. La ruta UNC resultante para este equipo (host1) sería `//host1/SharedWB_1`.
2. En el equipo host donde está ejecutando el cliente Bridge, agregue el recurso compartido remoto en el sistema de archivos local. Por ejemplo, `/mnt/remotes/H1_WB`.
3. En un archivo de texto, cree un mapa UNC usando el formato: `//<remote UNC>:/<local mount>`. Por ejemplo, `//host1/SharedWB_1:/mnt/remotes/H1_WB`.
4. Configure el recurso compartido remoto para el contenedor Docker incluyendo el siguiente contenido en el archivo Docker. El ejemplo de configuración de uso compartido remoto que aparece a continuación corresponde al diagrama anterior.
    
    dnf install -y cifs-utils
    export CRED=/mnt/remotes/creds/
    mkdir -p $CRED && chmod 700 $CRED
    
    # Prepare credential files for host\_1 ($CRED/.h1) and host\_2 ($CRED/.h2)
    #    credential file format should be:
    #          username=...
    #          password=...
    chmod 600 $CRED/.h1
    chmod 600 $CRED/.h2
    
    # Add these CIFS entries to /etc/fstab (this will be automatically mounted on
    # reboot)
    cat >> /etc/fstab << EOE
    //host\_1/SharedWB\_1    /mnt/remotes/H1\_WB    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_1/SharedDS\_1    /mnt/remotes/H1\_DS    cifs    credentials=/mnt/remotes/creds/.h1    0    0
    //host\_2/SharedWB\_1    /mnt/remotes/H2\_WB    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    //host\_2/SharedDS\_1    /mnt/remotes/H2\_DS    cifs    credentials=/mnt/remotes/creds/.h2    0    0
    EOE
    
    # and mount fstab entries
    mount /mnt/remotes/H1\_WB
    mount /mnt/remotes/H1\_DS
    mount /mnt/remotes/H2\_WB
    mount /mnt/remotes/H2\_DS
    
    # Create the UNC map file
    cat > /mnt/remotes/uncmap << EOM
    //host\_1/SharedWB\_1:/mnt/remotes/H1\_WB
    //host\_1/SharedDS\_1:/mnt/remotes/H1\_DS
    //host\_2/SharedWB\_1:/mnt/remotes/H2\_WB
    //host\_2/SharedDS\_1:/mnt/remotes/H2\_DS
    EOM
    						
    
    El cliente Bridge lee periódicamente el archivo de mapa UNC para comprobar si hay cambios. Para evitar que Bridge se reinicie después de los cambios, mantenga los directorios montados y la ubicación del archivo de mapa UNC en el mismo directorio.
5. Ejecute lo siguiente para finalizar la configuración:
    
    docker container run \\
    ...
    -e TABLEAU\_BRIDGE\_UNC\_MAP\_OVERRIDE='/mnt/remotes/uncmap' \\
    --mount type=bind,source="/mnt/remotes",target=/mnt/remotes \\
    ...

## Autenticación

La opción de cliente conectado debe estar habilitada para que el sitio permita que los clientes de Bridge se ejecuten sin supervisión y, si está habilitada, admitir la autenticación multifactor con la autenticación de Tableau. Si los clientes conectados están deshabilitados para el sitio, Bridge solo puede admitir la autenticación de nombre de usuario y contraseña de Tableau.

**OAuth**

- Tableau Bridge para Windows y Bridge para Linux no admiten OAuth para Azure SQL, Azure Synapse y Dremio.
- No se admite OAuth con fuentes de datos insertadas y publicadas para Google Drive y OneDrive.
- Cuando utilice su propio proveedor de identidad (IDP) con el conector de Amazon Athena, debe configurar el archivo de configuración del cliente de OAuth. Consulte [Utilizar su propio proveedor de identidad con Amazon Athena](https://help.tableau.com/current/pro/desktop/es-es/amazon_athena_idp.htm).

**Autenticación de Windows**

La cuenta de usuario de Windows debe ser miembro del grupo de administradores local para ejecutar el cliente en modo de servicio. Si el usuario no es un administrador local, puede ejecutar el cliente de Bridge en el modo de aplicación, pero debe permanecer conectado al equipo de Windows.

**Kerberos**

Bridge en Windows admite la autenticación integrada de Windows a través de la cuenta “Ejecutar como”, tanto para archivos como para algunas bases de datos.

**Nota:** Tableau Bridge no admite la suplantación de SQL mediante SQL inicial.

## Otros artículos de esta sección