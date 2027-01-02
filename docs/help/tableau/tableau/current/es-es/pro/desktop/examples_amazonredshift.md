---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65ec7181ecdda6419adcc38b3625eefb16f9ef367939ffd419c1797a7905217a
title: Amazon Redshift
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_amazonredshift.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_amazonredshift.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2c02aaa12053164ae1488e276ff3d739ec3ec00c5b080c8d3bae5dc1825e7118
description: Connect Tableau to an Amazon Redshift database and set up the data source, including OAuth.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Amazon Redshift

En este artículo se describe cómo conectar Tableau a una base de datos de Amazon Redshift y cómo configurar la fuente de datos. Para ver las instrucciones sobre cómo configurar OAuth con Amazon Redshift, consulte Configurar OAuth de IAM para Amazon Redshift en la [documentación de Tableau Server](https://help.tableau.com/current/server/es-es/config_oauth_redshift_iam.htm) o la [documentación de Tableau Cloud](https://help.tableau.com/current/online/es-es/config_oauth_redshift_iam.htm). Para obtener más información sobre el uso de Identity Center para la autorización, consulte [Configurar OAuth de Identity Center de IAM de Amazon Redshift](https://help.tableau.com/current/server/es-es/config_oauth_redshift_iam_idc.htm).

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor y el número de puerto que hospeda la base de datos a la que desea conectarse.
- Nombre de la base de datos
- Autenticación:
    
    - Nombre de usuario y contraseña
    - OAuth con el tipo de federación [IAM](https://help.tableau.com/current/server/es-es/config_oauth_redshift_iam.htm)
        - El proveedor de OAuth debe instalarse primero
        - Rol de IAM
    
    - OAuth con el tipo de federación [IAM IDC](https://help.tableau.com/current/server/es-es/config_oauth_redshift_iam_idc.htm)
        - El proveedor de OAuth debe instalarse primero
        - Espacio de nombres de IDC (opcional)
- ¿Va a conectarse a un servidor SSL?
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión con Redshift

1. En la página Conectar, en A un servidor, seleccione Amazon Redshift.
2. Escriba el nombre del servidor que hospeda la base de datos, el número de puerto y el nombre de la base de datos a la que desea conectarse.
3. Para Autenticación, seleccione Nombre de usuario y contraseña o OAuth como su tipo de autenticación y luego complete los campos de autenticación necesarios para su selección.
    - Nombre de usuario y contraseña: escriba el nombre de usuario y la contraseña opcional.
    - OAuth:
        - En el campo Tipo de federación, seleccione Rol de IAM o Identity Center.
            - Para Rol de IAM, escriba el ARN de rol de AWS opcional y seleccione si va a utilizar Federación de grupos.
            
            **Nota:** El ARN del rol de AWS es necesario si utiliza los complementos de autenticación predeterminados.
            
            - Para Identity Center, escriba el Espacio de nombres de Identity Center.
        - Seleccione el proveedor OAuth preconfigurado que utilizará.
4. (Opcional) Marque la casilla de verificación Mostrar otras bases de datos para habilitar la capacidad de explorar otras bases de datos mientras permanece conectado a la base de datos inicial. Se puede utilizar para conectarse a bases de datos externas, incluidos los recursos compartidos de datos.
    
    **Nota:** Esta funcionalidad está disponible a partir de la versión 2025.2 y requiere el controlador de Redshift ODBC 2.x. Si publica en Tableau Cloud, debe usar Bridge debido a un problema con el controlador.
5. Active la casilla de verificación Requerir SSL al conectarse a un servidor SSL.
6. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
7. (Opcional) Seleccione la pestaña Avanzado para escribir los parámetros de controlador personalizados según sea necesario para modificar la conexión.
8. Haga clic en Iniciar sesión para comenzar a conectarse.

Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.

## Configurar la fuente de datos

En la página de la fuente de datos, haga lo siguiente:

1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
2. En la lista desplegable Esquema, seleccione un esquema o use el cuadro de texto para buscar un esquema por el nombre.
3. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
4. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
    
    Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

### Personalizar la conexión utilizando los parámetros del controlador

Hay ocasiones en las que puede que desee modificar la conexión realizada con el conector Amazon Redshift. A partir de Tableau 2019.2.1, puede hacerlo añadiendo parámetros de controlador a la cadena de conexión en el cuadro de texto Parámetros de controlador personalizados:

**Nota:** No puede cambiar los parámetros del controlador que genera Tableau; solo puede añadir parámetros.

En este ejemplo, agarcia introduce parámetros que permiten la autenticación federada utilizando IDP:

DbUser=agarcia;AutoCreate=1;AuthType=Plugin;plugin\_name=Ping;IAM=1;idp\_host=idp.business-example.com;idp\_port=443;preferred\_role=arn:aws:iam::12345:role/dev;partner\_spid=urn:amazon:webservices;

En este ejemplo, se limita el número de filas obtenidas a 1000:

Fetch=1000;

Para obtener más información sobre los parámetros de los controladores, consulte [Opciones de configuración de controladores ODBC](https://docs.aws.amazon.com/redshift/latest/mgmt/configure-odbc-options.html) en el sitio web de Amazon AWS.

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

- [Optimizar la implementación de Amazon Redshift y Tableau Software para lograr un mejor rendimiento (en inglés)](https://help.tableau.com/current/pro/desktop/es-es/%3Chttps://www.tableau.com/es-es/asset/optimize-tableau-amazon-redshift-deployment-whitepaper \(en inglés\)>) - Informe de Tableau (es necesario registrarse o iniciar sesión)
- [Explorar análisis de big data con Amazon Redshift (en inglés)](https://help.tableau.com/current/pro/desktop/es-es/%3Chttps://www.tableau.com/es-es/learn/webinars/webinar-explore-big-data-analytics-amazon-redshift \(en inglés\)>) - Seminario web a pedido de Tableau (es necesario registrarse o iniciar sesión)