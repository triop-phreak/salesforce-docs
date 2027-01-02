---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16602bba7bfcb9f2e59f14e8b3dc6388f411f17f6f3e22cec0406236e9a29db4
title: MarkLogic
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_marklogic.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_marklogic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 152b8605870456e6cc28d14963a2afed00d5cde436f332766db41d1931fc8dd4
description: Connect Tableau to a MarkLogic database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# MarkLogic

En este artículo se describe cómo conectar Tableau a una base de datos de MarkLogic y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor que hospeda la base de datos a la que desea conectarse
- Número de puerto para el proceso de servidor de ODBC
- Nombre de usuario y contraseña
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

Use este conector con Tableau Desktop en un equipo Windows.

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione MarkLogic. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor que aloja la base de datos a la que desea conectarse.
    2. Escriba el número de puerto para el proceso de servidor de ODBC de la base de datos a la que desea conectarse.
    3. Escriba su nombre de usuario y contraseña.
    4. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    5. Seleccione Iniciar sesión.
        
        Si la conexión no es correcta, verifique que el nombre de usaurio y la contraseña sean correctos, y que el número de puerto identifica correctamente la base de datos de MarkLogic configurada por el administrador de base de datos. Si la conexión continúa fallando, el equipo está teniendo problemas para localizar el servidor. Póngase en contacto con el administrador de red o con el administrador de la base de datos.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Desde la lista desplegable Esquema, seleccione un esquema o use el cuadro de texto para buscar un esquema por el nombre.
    3. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
    4. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.

[Tableau and MarkLogic Visualize Unstructured Data](https://help.tableau.com/current/pro/desktop/es-es/%3Chttps://www.tableau.com/es-es/about/blog/tableau-and-marklogic \(en inglés\)>) (Tableau y MarkLogic visualizan datos sin estructurar) - Lea la entrada del blog de Tableau.