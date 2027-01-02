---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 050041760f2a71661360baaa5d370c957d1c173a731f5ce003144185ae66cceb
title: Conector BI MongoDB (obsoleto)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_mongodb.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_mongodb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6a8257e825750e19b772370d9d9023d249de7a9704e8e012e93f4a415d4970c
description: Connect Tableau to MongoDB BI data and set up the data source (connector deprecated).
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Conector BI MongoDB (obsoleto)

En este artículo se describe cómo conectar Tableau a los datos de MongoDB Business Intelligence (BI) y cómo configurar la fuente de datos.

> [!WARNING]
> 
> **Advertencia:** El conector BI MongoDB está obsoleto a partir de la versión 2025.3. Puede usar el conector hasta que se retire. Una vez que se retira el conector, se elimina de la interfaz de usuario de Tableau y las fuentes de datos que usan el conector ya no funcionarán como se esperaba. Un conector obsoleto se retirará 1 o 2 versiones después de que esté obsoleto.

**Nota:** En lugar de este conector, utilice el nuevo [conector SQL de MongoDB en Tableau Exchange](https://exchange.tableau.com/products/1080 "Enlace a información sobre el conector MongoDB en Tableau Exchange").

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor que hospeda la base de datos a la que desea conectarse
- Nombre de usuario y contraseña, si está habilitada la autenticación con MongoDB
- Nombre de base de datos asociado a las credenciales del usuario, si está habilitada la autenticación con MongoDB
- ¿Va a conectarse a un servidor SSL?
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

Debe instalar el conector de MongoDB para BI (versión 2.1 o posterior) para poder conectar Tableau a los datos de MongoDB BI.

Para obtener el conector de MongoDB para BI, inicie sesión en el sitio web de MongoDB y [descargue el conector](https://www.mongodb.com/try/download/bi-connector). Siga las instrucciones de [instalación](https://www.mongodb.com/docs/bi-connector/current/installation) que se recogen en el sitio web de MongoDB.

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione MongoDB BI Connector. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor.
    2. Si la autenticación con MongoDB está habilitada, escriba su nombre de usuario con el nombre de la base de datos asociada y la contraseña. Para obtener información sobre el formato que se debe utilizar, consulte [Opciones de inicio de sesión](#Sign-in). Si la autenticación con MongoDB no está habilitada, continúe con el paso c.
        
        Active la casilla de verificación Requerir SSL si se conecta a un servidor SSL. Para obtener más información sobre la conexión con SSL a MongoDB, consulte [Conectar Tableau a MongoDB](https://www.mongodb.com/tableau?jmp=tbl) en el sitio web de MongoDB.
    3. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    4. Seleccione Iniciar sesión.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Seleccione la pestaña de la hoja para iniciar el análisis.

## Opciones de inicio de sesión

Las cuentas de usuario de MongoDB tienen asociadas bases de datos lógicas específicas en MongoDB. Así, al iniciar sesión en MongoDB, los usuarios tienen que especificar el nombre de la base de datos asociada a sus credenciales. Para ello se deben pasar unas opciones especiales en la cadena del nombre de usuario. Por ejemplo, si el usuario `henrywilson` está asociado a la base de datos `example` , deberá escribir lo siguiente en el campo Nombre de usuario.

`henrywilson?source=example`

Puede usar la opción `mechanism` para definir el mecanismo de autenticación si desea emplear un mecanismo que no sea el predeterminado, SCRAM-SHA-1. Por ejemplo, si el usuario `henrywilson` quiere conectarse a la base de datos `example` usando el mecanismo de pregunta/respuesta, tiene que escribir lo siguiente en el campo Nombre de usuario:

`henrywilson?source=example,mechanism=MONGODB-CR`

Para obtener más información sobre las opciones de autenticación, visite el sitio web de [MongoDB](https://docs.mongodb.com/manual/reference/connection-string#authentication-options).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.