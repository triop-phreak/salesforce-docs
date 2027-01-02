---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d70560c49163a6cc0ee711e36cdf3ee92d11cb6edf262b0a8155b5ad0c2029da
title: SAP Sybase ASE
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_sybasease.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_sybasease.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 364342b4fc23c02ee29364f82bc3564b3289e203b2744fe6344bef62ee3dcae1
description: Connect Tableau to an SAP Sybase ASE database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# SAP Sybase ASE

En este artículo se describe cómo conectar Tableau a una base de datos de SAP Sybase ASE y cómo configurar la fuente de datos.

Tableau se conecta a Sybase ASE 15.2 y versiones posteriores.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor al que desea conectarse, número de puerto y, si utiliza el inicio de sesión único, nombre del servicio
- Método de autenticación: autenticación integrada (inicio de sesión único) o nombre de usuario y contraseña
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

Use este conector con Tableau Desktop en un equipo Windows.

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione SAP Sybase ASE. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor al que desea conectarse y especifique el puerto que se va a usar. También puede escribir el nombre del servicio. Si emplea el inicio de sesión único, es obligatorio escribir el nombre del servicio.
    2. Seleccione el método de autenticación:
        
        Autenticación integrada: seleccione esta opción si su entorno está configurado para el inicio de sesión único (SSO).
        
        Nombre de usuario y contraseña: escriba el nombre de usuario y la contraseña para iniciar sesión en el servidor.
    3. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    4. Seleccione Iniciar sesión.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En la lista desplegable Base de datos, seleccione una base de datos o use el cuadro de texto para buscar una base de datos por el nombre.
    3. En la lista desplegable Esquema, seleccione un esquema o use el cuadro de texto para buscar un esquema por el nombre.
    4. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
        
        También puede especificar un procedimiento almacenado en la base de datos. Para acceder a procedimientos almacenados, la base de datos se debe configurar correctamente con un servidor vinculado, que puede ser un servidor remoto o los datos de acceso a la base de datos en sí (que se conoce como _bucle invertido_). Para obtener más información, consulte [Usar un procedimiento almacenado](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_stored_procedures.htm).
    5. Arrastre una tabla o un procedimiento almacenado al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

Nota: La autenticación de Kerberos para SAP Sybase ASE no admite la delegación. Esto significa que, si seleccionó Autenticación integrada, no puede usar Credenciales de Viewer como método de Autenticación cuando publique un libro de trabajo o una fuente de datos en Tableau Server; solo puede usar Cuenta Ejecutar como usuario, y la cuenta Ejecutar como usuario de Tableau Server debe tener una cuenta en la base de datos SAP Sybase ASE.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.