---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d3b07953cd0e6af848daa9bb1e563f7b76f593785e315e129ebceff92747f8a
title: Amazon Athena
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b9537203bf916536351f503f20e1155dce6165b27012642a4e9105926aea52b
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Amazon Athena

En este artículo se describe cómo conectar Tableau a los datos de Amazon Athena y cómo configurar la fuente de datos.Para obtener información sobre el uso de OAuth/OIDC con Amazon Athena, consulte [Configurar OAuth de IAM para Amazon Athena](https://help.tableau.com/current/pro/desktop/es-es/amazon_athena_idp.htm).

**Nota:** para conectarse a Amazon Athena, necesita que los puertos 443 (ssl) y 444 estén abiertos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor que hospeda la base de datos a la que desea conectarse.El formato debe ser el siguiente: athena. \[región\].amazonaws.com.Por ejemplo: `athena.us-east-1.amazonaws.com`
- Nombre del directorio de pruebas de S3.Por ejemplo, `s3://aws-athena-query-results-123456785678-us-eastexample-2/`
- Claves de acceso (ID de clave de acceso y clave de acceso secreta) de Amazon Web Services (AWS).Para obtener más información, consulte [Claves de acceso](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys) en el sitio web de AWS.
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

> [!TIP]
> 
> **Consejo:** Para admitir varios usuarios y grupos de trabajo, puede agregar un grupo de trabajo en el campo del servidor.Por ejemplo: `athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Amazon Athena.Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor.A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor.
    2. Escriba el nombre del directorio de estadificación de S3.
    3. Escriba su ID de la clave de acceso de AWS en el campo Nombre de usuario.
    4. Escriba su clave de acceso secreta de AWS en el campo Contraseña.
    5. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    6. Seleccione Iniciar sesión.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) En **Conexiones**, seleccione la fuente de datos predeterminada.
    2. Seleccione el catálogo y la base de datos con los que desea trabajar.
    3. Arrastre una o más tablas a su espacio de trabajo.
    4. Seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

> [!TIP]
> 
> **Consejo**: Si solo ve el valor predeterminado **AWSDataCatalog** en el menú desplegable de Catalog, puede agregar la línea `MetadataRetrievalMethod=ProxyAPI` a un archivo athena.properties para solucionar el problema.Para obtener más información, consulte[Customize JDBC Connections Using a Properties File (Personalizar conexiones de JDBC mediante un archivo de propiedades)](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file).

## Personalizar conexiones JDBC

Amazon Athena usa una conexión JDBC, que se puede personalizar mediante un archivo de propiedades.Para obtener más información, consulte [Customize JDBC Connections Using a Properties File (Personalizar conexiones de JDBC mediante un archivo de propiedades)](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file) en la comunidad de Tableau.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

- [Connect to your S3 data with the Amazon Athena connector in Tableau 10.3](https://help.tableau.com/current/pro/desktop/es-es/%3Chttps://www.tableau.com/es-es/about/blog/2017/5/connect-your-s3-data-amazon-athena-connector-tableau-103-71105 \(en inglés\)>) (Conectarse a los datos de S3 con el conector Amazon Athena en Tableau 10.3 \[y versiones posteriores\]) - Entrada del blog de Tableau con enlaces a los recursos de Amazon Athena.
- [Tableau Desktop no puede conectarse a Amazon Athena a través de Proxy con el código de error 37CE01A3](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=es-es): artículo de la base de conocimientos de Tableau con los pasos para resolver el problema.

## Otros artículos de esta sección