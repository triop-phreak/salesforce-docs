---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fce20e6dcb0e598d5ec08e256ff1ea09f3c677e712b73a6966e18d34052c7b61
title: MonetDB
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_monetdb.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_monetdb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44ee31a3f508fde06bb5922d2a6c01ba8387894f2f372542305f357bc300b2d6
description: Connect Tableau to a MonetDB database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# MonetDB

En este artículo se describe cómo conectar Tableau a una base de datos de MonetDB y cómo configurar la fuente de datos.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor que hospeda la base de datos a la que desea conectarse
- Nombre de la base de datos
- Nombre de usuario y contraseña
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

Use este conector con Tableau Desktop en un equipo Windows.

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione MonetDB. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:

1. Escriba el nombre del servidor que hospeda la base de datos y el nombre de la base de datos a la que desea conectarse.
2. Escriba el nombre de usuario y la contraseña.
3. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
4. Seleccione Iniciar sesión.
    
    Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.

3. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. Seleccione un esquema en la lista desplegable Esquema.
    3. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
    4. Arrastre una tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.