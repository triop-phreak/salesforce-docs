---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcfeeb056aa2ee19bc791143f0d4ea3fe23a81a34fd936ab22024e51c738c1ab
title: Kognitio (obsoleto)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/examples_kognitio.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/examples_kognitio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b01bc0f967971df4ac526a092d697a5b92a7ee4daf227071b17f9b7399e32fe
description: Connect Tableau to a Kognitio database and set up the data source (connector deprecated).
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Kognitio (obsoleto)

En este artículo se describe cómo conectar Tableau a una base de datos de Kognitio y cómo configurar la fuente de datos.

> [!WARNING]
> 
> **Advertencia:** El conector de Kognitio está obsoleto a partir de la versión 2023.1. Puede usar el conector hasta que se retire. Una vez que se retira el conector, se elimina de la interfaz de usuario de Tableau y las fuentes de datos que usan el conector ya no funcionarán como se esperaba. Por lo general, un conector obsoleto se retirará 1 o 2 versiones después de que esté obsoleto.

## Antes de empezar

Antes de empezar, recopile esta información de conexión:

- Nombre del servidor que hospeda la base de datos a la que desea conectarse
- Nombre de usuario y contraseña
- ¿Va a conectarse a un servidor SSL?
- (Opcional) La instrucción SQL inicial se ejecuta cada vez que Tableau se conecta

### Controlador necesario

Este conector necesita un controlador para comunicarse con la base de datos. Si el controlador no está instalado en el equipo, Tableau muestra un mensaje en el cuadro de diálogo de conexión con un enlace a la página [Descarga de controladores](https://www.tableau.com/es-es/support/drivers), donde podrá encontrar enlaces de controladores e instrucciones de instalación.

## Establecer la conexión y configurar la fuente de datos

1. Inicie Tableau y, en Conectar, seleccione Kognitio. Para obtener una lista completa de conexiones de datos, seleccione Más en A un servidor. A continuación, siga estos pasos:
    
    1. Escriba el nombre del servidor que aloja la base de datos a la que desea conectarse.
    2. Escriba el nombre de usuario y la contraseña.
    3. (Opcional) Seleccione SQL inicial para especificar que se ejecute un comando SQL al inicio de cada conexión, por ejemplo, al abrir el libro de trabajo, actualizar un extracto, iniciar sesión en Tableau Server o publicar en Tableau Server. Para obtener más información, consulte [Ejecutar SQL inicial](https://help.tableau.com/current/pro/desktop/es-es/connect_basic_initialsql.htm).
    4. Seleccione Iniciar sesión.
        
        Active la casilla de verificación Requerir SSL al conectarse a un servidor SSL.
        
        Si Tableau no puede establecer la conexión, compruebe que las credenciales sean correctas. Si sigue sin poder conectar, su equipo tiene problemas para encontrar el servidor. Póngase en contacto con el administrador de red o de base de datos para que le ayude.
2. En la página de la fuente de datos, haga lo siguiente:
    
    1. (Opcional) Seleccione el nombre predeterminado de la fuente de datos en la parte superior de la página y luego escriba un nombre único para su uso en Tableau. Por ejemplo, utilice una nomenclatura de fuente de datos que ayude a que los demás usuarios de la fuente de datos puedan deducir a qué fuente de datos deben conectarse.
    2. En la lista desplegable Esquema, seleccione un esquema o use el cuadro de texto para buscar un esquema por el nombre.
    3. En Tabla, seleccione una tabla o use el cuadro de texto para buscar una tabla por el nombre.
    4. Arrastre la tabla al lienzo y, a continuación, seleccione la pestaña de la hoja para iniciar el análisis.
        
        Use SQL personalizado para conectarse a una consulta específica, en lugar de conectarse a toda la fuente de datos. Para obtener más información, consulte [Conectarse a una consulta de SQL personalizada](https://help.tableau.com/current/pro/desktop/es-es/customsql.htm).

## Iniciar sesión en un equipo Mac

Al usar Tableau Desktop en un Mac, cuando especifique el nombre de servidor para conectarse, use un nombre de dominio completamente calificado, como por ejemplo, mydb.test.ourdomain.lan, en lugar de un nombre de dominio relativo, como por ejemplo, mydb o mydb.test.

Como alternativa, puede añadir el dominio a la lista de dominios de búsqueda del equipo Mac para que, cuando se conecte, solo tenga que proporcionar el nombre del servidor. Para actualizar la lista de dominios de búsqueda, vaya a Preferencias del sistema > Red > Avanzada y, a continuación, abra la pestaña DNS.

## Consulte también

- [Configurar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/datasource_prepare.htm): añada más datos a esta fuente de datos o prepare sus datos antes de analizarlos.
- [Crear gráficos y analizar datos](https://help.tableau.com/current/pro/desktop/es-es/design_and_analyze.htm): empiece su análisis de datos.