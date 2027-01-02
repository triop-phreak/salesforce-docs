---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 608b2649bb2a496511fe9ad288229ba6dae706f2e1a378999110624bdc82b110
title: Preguntas frecuentes de Tableau Bridge
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/to_bridge_faq.md
canonical_url: https://help.tableau.com/current/online/es-es/to_bridge_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e304f29f3cbf45fa38b285927525d547652f7e984e221efb25e62275040208f7
description: Frequently asked questions about Tableau Bridge.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Preguntas frecuentes de Tableau Bridge

Encuentre respuestas a las preguntas más frecuentes sobre Tableau Bridge.

## Conceptos básicos de Bridge

### ¿Qué es Tableau Bridge?

Tableau Bridge es un cliente proxy que se ejecuta en un equipo en su red y se usa para conectar los datos de su red privada a Tableau Cloud. Bridge está instalado detrás del firewall de su organización. Puede acceder a datos locales y de nube virtual (nube privada aislada alojada dentro de una nube pública) a través de una conexión saliente establecida y segura desde sus datos a Tableau Cloud.

Consulte [Usar Tableau Bridge](https://help.tableau.com/current/online/es-es/data_fresh_sync_section.htm).

### ¿Para qué se utiliza Tableau Bridge?

Si algunos o todos sus datos están en las instalaciones o en una nube virtual que está detrás del firewall, puede usar Bridge para acceder de forma segura y conectar los datos a Tableau Cloud. Los datos pueden variar desde archivos .csv en su red privada o almacenados en un almacén de datos.

Bridge también mantiene sus datos actualizados. Si tiene una visualización que debe actualizarse a medida que se modifican los datos, Bridge puede mantener los datos actualizados en Tableau Cloud, ya sea actualizando extracciones automáticamente o pasando consultas en tiempo real a sus fuentes de datos locales.

### ¿Cuál es el coste de Tableau Bridge?

Tableau Bridge es un cliente compatible gratuito que se usa con Tableau Cloud.

### ¿Cuáles son los sistemas operativos compatibles y los requisitos mínimos de hardware para Tableau Bridge?

Bridge es compatible con equipos con Windows de 64 bits y Linux. En caso de Bridge para Linux, debe crear una imagen de Docker personalizada. Para obtener información sobre los requisitos mínimos de hardware, consulte [Software y hardware recomendados.](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm#system)

### ¿Necesitamos una instalación separada de Tableau Bridge para cada sitio de Tableau Cloud?

Sí. Tableau Bridge solo puede conectarse a un sitio de Tableau Cloud en un momento dado. Tableau recomienda instalar el cliente de Bridge en un equipo virtual dedicado detrás de su firewall para que no compita con los recursos de otras aplicaciones. Solo se puede instalar un cliente en un equipo. Para obtener más información, consulte [Instalar Bridge](https://help.tableau.com/current/online/es-es/to_bridge_install.htm).

### ¿Puedo usar Bridge incluso si puedo conectarme a los datos directamente desde Tableau Cloud?

No necesita usar Bridge si Tableau Cloud puede acceder a los datos directamente. Bridge actúa como un proxy y, según el rendimiento, es posible que Bridge sea más lento que una conexión directa a la fuente de datos.

### ¿Cómo instalo Bridge?

(Windows) Descargue el instalador de la página [Descargas](https://www.tableau.com/es-es/support/releases/bridge?_ga=2.221107416.1990179398.1663001829-720568525.1657234993) y siga las instrucciones de [Instalar Bridge](https://help.tableau.com/current/online/es-es/to_bridge_install.htm). Consulte [Software y hardware recomendados.](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm#system)

(Linux) Para usar Bridge para Linux, debe crear una imagen de Docker personalizada, instalar el paquete RPM y luego ejecutar Bridge desde dentro de la imagen del contenedor.

## Seguridad

### ¿Cómo mantiene Bridge la seguridad de los datos?

Todo el tráfico entre Bridge y Tableau Cloud está protegido mediante TLS. Bridge realiza una conexión saliente inicial; toda la comunicación se inicia detrás de un firewall utilizando los puertos 80 y 443. Después de la conexión saliente inicial, la comunicación es bidireccional. Los datos en tránsito, hacia y desde Tableau Bridge, están cifrados. Bridge usa los siguientes protocolos, en función del tipo de conexión que utiliza el contenido.

- Para conexiones en tiempo real y actualizaciones de extracción que utilizan programas de actualización de Bridge, WebSockets seguros (wss://).
- Para actualizaciones de extracción que utilizan programas de Bridge (heredados), HTTP seguro (https://).

Para garantizar que los datos se transmiten solo a Tableau Cloud, puede implementar un filtrado basado en dominios en las conexiones de salida (filtrado de proxy de reenvío) desde el cliente de Bridge.

Consulte [Seguridad de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_security.htm).

### ¿Hay otras formas de proteger los datos?

Puede usar la lista de admisión para identificar los sitios a los que se les permite acceder a sus datos y excluir los sitios que no están incluidos en la lista. Algunas fuentes de datos siempre son "nativas de la nube", como Amazon Athena, Redshift, Azure SQL Database, Google Cloud SQL. En estos casos, Tableau Cloud espera conectarse directamente a través de la lista de admisión de IP de forma predeterminada cuando se usa el conector nativo.

Es posible configurar Tableau Bridge para que funcione con fuentes de datos "nativas de la nube" si los datos están aislados de Internet en una subred privada (y, por lo tanto, la lista de admisión de IP no es una opción).

### ¿Qué permisos necesito?

- Necesita acceso a la cuenta de Tableau Cloud utilizada para iniciar sesión en el cliente de Tableau Bridge y el sitio asociado con los datos.
- Para asignar el cliente de Bridge a un grupo (ya sea un grupo predeterminado o un grupo con nombre), necesita el rol Creator del administrador de sitio o Explorer del administrador de sitio.
- Para ejecutar extracciones de actualización:
    - Para los programa de actualización de Bridge, el usuario necesita el rol Creator o Explorer (puede publicar). El administrador del sitio debe configurar correctamente el cliente de Bridge.
    - Para programas de Bridge heredados, debido a que el programa debe asignarse a un cliente de Bridge en particular, el usuario debe ser el propietario de ese cliente de Bridge (si el cliente solo tiene permiso de Creator o Explorer \[puede publicar\]) o ser un administrador de sitio.
- Se requiere un rol Creator o Explorer (puede publicar) y una licencia de Data Management para publicar conexiones virtuales y actualizar los datos con Bridge.
- (Windows) La cuenta de Windows que ejecuta Bridge debe tener acceso a todas las fuentes de datos a las que se está conectando.
- (Windows) La cuenta de usuario de Windows debe ser miembro del grupo de administradores local para ejecutar el cliente en modo de servicio. Si el usuario no es un administrador local, puede ejecutar el cliente de Bridge en el modo de aplicación, pero debe permanecer conectado al equipo de Windows.

### ¿Qué credenciales se utilizan para acceder a los datos?

Para extracciones con programas de Bridge heredados, la información de acceso debe estar insertada en el cliente de Bridge. El propietario del cliente de Bridge debe iniciar sesión en el equipo de Windows y especificar manualmente las credenciales. El proceso hace que las credenciales de base de datos se almacenen en el equipo mediante el administrador de credenciales de Windows.

Para Programas de actualización de Bridge, las credenciales se pueden insertar para la fuente de datos publicada en Tableau Cloud.

Para las fuentes de datos a las que se accede a través de la autenticación de Windows, no hay credenciales para insertar, pero la cuenta de Windows con la que se ejecuta Bridge debe tener acceso a la base de datos de origen.

Tableau Bridge admite OAuth cuando se conecta a datos privados que usan OAuth y datos públicos que usan OAuth cuando se unen a datos privados. Tanto las credenciales guardadas como los conectores de cadena de claves administrados son compatibles con OAuth: el tipo de funcionalidad depende del conector que utilice. Bridge admite actualizaciones en tiempo real y de extracciones para fuentes de datos con la autenticación OAuth.

**Nota**: La compatibilidad con tokens de actualización de un solo uso (a veces llamados tokens de actualización de uso único, tokens de actualización continuos o rotación de tokens de actualización) para conexiones OAuth se agregó en Tableau Cloud con la versión 2025.2 (verano de 2025) y se agregó en Tableau Server con la versión 2025.3 si el IdP del proveedor de la fuente de datos lo admite. Estos aún no son compatibles con las conexiones de Tableau Bridge a Tableau Cloud. Si usa la configuración de OAuth externo para la conexión, consulte la [documentación Configuración y uso de OAuth](https://tableau.github.io/connector-plugin-sdk/docs/oauth "Documentos de configuración de OAuth") en GitHub para obtener más información.

Tableau Bridge admite la autenticación integrada de Windows que utiliza Kerberos. Consulte el artículo[Autenticación integrada de Windows (en inglés)](https://learn.microsoft.com/en-us/aspnet/web-api/overview/security/integrated-windows-authentication). Sin embargo, Bridge no admite conexiones que utilicen Kerberos como mecanismo de autenticación independiente.

### ¿Cuáles son los requisitos de autenticación multifactor?

Si la autenticación multifactor (MFA) está habilitada con la autenticación de Tableau, la opción de cliente conectado debe estar habilitada para que el sitio permita que los clientes de Bridge se ejecuten sin supervisión y, si está habilitada, admitir la autenticación multifactor con la autenticación de Tableau. Si los clientes conectados están deshabilitados para el sitio, Bridge solo puede admitir la autenticación de nombre de usuario y contraseña de Tableau.

Consulte [Acceder a los sitios desde clientes conectados.](https://help.tableau.com/current/online/es-es/to_connected_clients.htm#bridge)

## Conexiones

### ¿Qué tipos de conexión admite Bridge?

**Conexión de extracción:** cuando las fuentes de datos o las conexiones virtuales usan extracciones para conectarse a datos de redes privadas, Bridge se puede usar para realizar actualizaciones programadas de esas extracciones. Consulte [Requisitos adicionales para las conexiones de extracciones](https://help.tableau.com/current/online/es-es/to_bridge_client.htm#conn_extract).

**Conexión en tiempo real**: Bridge admite fuentes de datos o conexiones virtuales con conexiones en tiempo real a una red privada. Si el propietario del contenido publica una fuente de datos o una conexión virtual que usa una conexión en tiempo real a datos que Tableau Cloud detecta que no puede alcanzar directamente, las consultas en tiempo real se utilizan para mantener actualizado el contenido. Consulte [Requisitos adicionales para las conexiones en tiempo real](https://help.tableau.com/current/online/es-es/to_bridge_client.htm#conn_live).

El tipo de datos que Bridge puede admitir se divide en una de las siguientes categorías:

- Datos relacionales
- Datos de archivo, incluidos archivos Excel, de texto y archivos estadísticos (.sas7bdat).
- Datos en nubes privadas, incluidos Amazon Redshift, Teradata y Snowflake. Para obtener más información, consulte [Conectarse a los datos de la nube privada](https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm).
- (Limitado) Datos de JDBC.
- (Limitado) Datos de ODBC.
- Conector de datos web 2.0 SDK. Consulte [Mantener los datos actualizados](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm)
- Datos utilizados en una fuente de datos con varias conexiones (es decir, fuentes de datos que contienen una unión entre bases de datos), cuando todos los conectores son compatibles con Bridge. Para obtener más información, consulte [Actualizar fuentes de datos con uniones entre bases de datos en Tableau Bridge](https://kb.tableau.com/articles/HowTo/refreshing-federated-multi-connection-data-sources-on-tableau-bridge?lang=es-es) en la base de conocimientos de Tableau.

### ¿Qué tipos de conexión no son compatibles con Bridge?

Conectores no compatibles:

- Microsoft Analysis Services
- Microsoft PowerPivot
- Oracle Essbase
- SAP NetWeaver Business Warehouse
- Seleccione conectores (.taco) creados con el [SDK de Tableau Connector](https://tableau.github.io/connector-plugin-sdk/docs/) y conectores disponibles a través de [Tableau Exchange.](https://exchange.tableau.com/connectors) Consulte [Conectores y tipos de datos](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm#Connecto).

Tipos de conexión no compatibles:

- Las conexiones en tiempo real con datos basados en archivos (Excel, .csv, etc.)
- Conexiones en tiempo real a extracciones de Google Cloud SQL, OData, Progress OpenEdge y Tableau
- Todas las conexiones a datos basados en cubos
- Snowflake cuando se usa con conexiones virtuales

### ¿Se puede configurar Bridge para que funcione continuamente?

(Windows) Bridge puede ejecutarse en dos modos diferentes: modo de aplicación y modo de servicio. Tableau recomienda ejecutar Bridge en modo Servicio. Si el cliente está configurado para ejecutarse en el modo Servicio, no necesita iniciar sesión en el equipo donde se esté ejecutando el cliente, pero el equipo debe estar encendido. De forma predeterminada, el cliente se ejecuta como una aplicación. Esto significa que el usuario de Windows debe iniciar sesión en el equipo donde se ejecuta el cliente para que se completen las actualizaciones programadas. Después de iniciar sesión, el cliente de Bridge se abre desde la bandeja del sistema.

(Linux) Bridge para Linux se ejecuta en segundo plano, lo que es equivalente al modo de servicio en Tableau Bridge en Windows.

Consulte [Modo Aplicación frente a modo Servicio](https://help.tableau.com/current/online/es-es/to_bridge_client.htm#application--versus-service-mode).

### ¿Puedo conectarme a una fuente de datos insertada en un libro de trabajo?

Sí. Tableau Bridge admite la publicación de un libro de trabajo directamente en Tableau Cloud mediante fuentes de datos insertadas.

## Equilibrio de carga y agrupación

### ¿Cómo puedo cargar actualizaciones de datos de equilibrio con Bridge?

Puede configurar un grupo para distribuir tareas de actualización de datos entre los clientes de Bridge disponibles. Los grupos se pueden asignar a dominios, lo que permite dedicar grupos para mantener actualizados datos específicos y mantener la seguridad al restringir el acceso a dominios protegidos en su red privada.

Consulte [Configurar la agrupación de clientes de Bridge](https://help.tableau.com/current/online/es-es/to_enable_bridge_live_connections.htm).

## Escalado e implementación

### ¿Cómo puedo escalar con Bridge?

Como punto de partida, recomendamos configurar inicialmente al menos dos clientes de Tableau Bridge para redundancia y, en muchas implementaciones de Bridge, se necesita más de un cliente de Bridge para satisfacer las necesidades de actualización de datos.

Bridge admite hasta 10 actualizaciones de extracciones de fuentes de datos publicadas simultáneas de forma predeterminada. Este valor se puede cambiar según su carga de trabajo y los requisitos de hardware. Consulte [Cambiar la configuración del cliente de Bridge](https://help.tableau.com/current/online/es-es/to_sync_change_computer_site.htm). Determine cuántas extracciones de fuente de datos publicadas son necesarias en la ventana de tiempo disponible. En muchas situaciones, hay varios bloques de tiempo concentrados en los que es necesario realizar extracciones. Necesita suficientes clientes de Bridge para completar todas las actualizaciones de extracción requeridas en esta ventana de tiempo. Por ejemplo, si tiene 7 horas de actualizaciones de extracción para ejecutar y una ventana de 4 horas para ejecutarlas, entonces 2 clientes de Bridge serían un número razonable para usar.

Bridge admite 16 consultas en tiempo real por cliente. Determinar el número de usuarios simultáneos. Los administradores del sitio pueden supervisar el tráfico a las fuentes de datos con conexiones en tiempo real usando una vista administrativa integrada en Tableau Cloud. Esto brinda una vista de alto nivel de la frecuencia con la que se accede a fuentes de datos particulares con conexiones en tiempo real.

Como parte de su programa piloto y de implementación, debe supervisar el uso a lo largo del tiempo.

Consulte [Planificar la implementación de Bridge](https://help.tableau.com/current/online/es-es/to_bridge_scale.htm).

## Supervisión

### ¿Cómo puedo supervisar Bridge?

Puede usar la vista de administración de [Tráfico a las fuentes de datos conectadas a Bridge:](https://help.tableau.com/current/online/es-es/adminview_bridge_datasources.htm) para ver el uso de fuentes de datos con conexiones en tiempo real. Esta vista puede ayudar a determinar las fuentes de datos que más se usan y las que menos se usan.

La vista administrativa [Extracciones de Bridge](https://help.tableau.com/current/online/es-es/adminview_bridge_extract.htm) captura los últimos 30 días de actividad de actualización de Tableau Bridge. Solo los trabajos que el cliente de Bridge ha iniciado correctamente tienen un registro en la vista de administración de extracción de Bridge.

En la página Trabajos, puede pasar el cursor sobre los trabajos programados que están en curso o que se han completado para ver información sobre el cliente de Bridge y la agrupación que se utilizó para el trabajo.

La información de eventos sobre trabajos de Tableau Bridge también aparecerá en el Registro de actividad. Consulte [bridge\_job](https://help.tableau.com/current/online/es-es/activity_log_schema.htm#bridge-job) en el tema de referencia de tipo de evento del sitio de registro de actividad.