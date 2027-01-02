---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3cf32461f8df6149e2749d25149f698a76779ce28b817f2c0f214f595d6bb0e
title: Conectar Tableau Prep a los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_startflow.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_startflow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c8921e27f3972810d680fa926124da48e792cde560130494145cd32c534f735
description: Start a new flow or open an existing flow in Tableau Prep.
---
[Saltar al contenido principal](#main-content)

# Iniciar o abrir un flujo de datos

Para empezar a preparar sus datos con Tableau Prep Builder, puede:

- [Iniciar un nuevo flujo](#NewFlow)
- [Abrir un flujo existente](#Open)

**Nota:** A partir de la versión 2020.4.1, también puede crear y editar flujos en Tableau Server y Tableau Cloud. La información de este tema se aplica a todas las plataformas, a menos que se especifique lo contrario. Para obtener más información acerca de la creación de flujos en la web, consulte **Tableau Prep en la web** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/prep_web_auth.htm) y [Tableau Cloud](https://help.tableau.com/current/online/es-es/prep_web_auth.htm).

Puede abrir varios espacios de trabajo de Tableau Prep Builder si desea trabajar con varios flujos al mismo tiempo. En la versión 2019.3.1 de Tableau Prep Builder y anteriores, si selecciona Archivo > Abrir, Tableau Prep Builder sustituirá el flujo abierto actual por el nuevo flujo seleccionado.

## Iniciar un nuevo flujo

Inicie un nuevo flujo conectándose a sus datos, al igual que en Tableau Desktop.

**Nota:** Si abre un flujo en una versión en la que no se admita el conector, el flujo se puede abrir, pero podría tener errores o no ejecutarse a menos que se eliminen las conexiones de datos.  
Algunos conectores podrían pedirle que descargue e instale controladores antes de conectarse a los datos. Consulte la página de [descarga de controladores](https://www.tableau.com/es-es/support/drivers) en el sitio web de Tableau para obtener los enlaces de descarga de los controladores y las instrucciones de instalación.

1. Abra Tableau Prep Builder y haga clic en el botón Añadir conexión ![Un botón para agregar una conexión de datos.](/tableau/current/es-es/prep/es-es/Img/prep_addconnection.png).
    
    En la creación web, en la página de inicio, haga clic en Crear > Flujo o en la página Explorar, haga clic en Nuevo > Flujo. Después, haga clic en Conectar a datos.
    
    A partir de la versión 2021.4 si tiene Data Management con Catalog habilitado, también puede hacer clic en Nuevo > Flujo en la página de Activos externos en la web para crear un flujo con una conexión compatible con el catálogo. Para obtener más información, consulte **Tableau Catalog** en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).
2. En la lista de conectores, seleccione el tipo de archivo o servidor que aloje sus datos. Si se le solicita, escriba la información necesaria para iniciar sesión y acceder a sus datos.
    
    **Nota:** En la creación web, la lista de conectores de archivos puede diferir.
    
    ![El panel de Tableau Prep Connect que muestra una lista de fuentes de datos disponibles, desde archivos hasta servidores.](/tableau/current/es-es/prep/es-es/Img/prep_connect_2020.2.2.png)
3. En el panel Conexiones, siga una de estas opciones:
    
    - Si se ha conectado a un archivo, haga doble clic en una tabla o arrástrela al panel de flujo para iniciar el flujo. En el caso de tablas individuales, Tableau Prep crea automáticamente un paso de entrada en el panel de flujo cuando añade datos al flujo.
        
        **Nota:** En la creación web, para las conexiones de archivos, solo puede descargar los archivos de uno en uno. Actualmente no se admiten conexiones directas a un recurso compartido de red de archivos.
    - Si se ha conectado a una base de datos, seleccione una base de datos o esquema y, a continuación, haga doble clic o arrastre una tabla al panel de flujo para comenzar su flujo.
        
        ![La lista desplegable de base de datos en un flujo que muestra una lista de bases de datos para seleccionar.](/tableau/current/es-es/prep/es-es/Img/prep_connect3.png)
        
        **Nota:** En Tableau Prep Builder, puede unir filas de varios archivos o tablas de base de datos desde una única fuente de datos en el paso de entrada mediante una búsqueda con caracteres comodín. En la creación web no puede crear ni editar uniones de entrada, pero se admiten en flujos publicados desde Tableau Prep Builder. Para obtener más información, consulte [Unir filas y tablas de bases de datos en el paso de entrada](https://help.tableau.com/current/prep/es-es/prep_add_input_data.htm#Union).

## Abrir un flujo existente

En Tableau Prep Builder, puede ver los flujos más recientes y acceder a ellos desde la página de inicio, de modo que es fácil encontrar los trabajos en curso. Cuando se trabaja con flujos en la web, todos los flujos se enumeran convenientemente en la página Explorar en el menú Todos los flujos.

### Abrir un flujo en Tableau Prep Builder

En la página de inicio, realice una de las siguientes acciones:

- En Flujos recientes, seleccione un flujo.
- Haga clic en Abrir un flujo para navegar hasta el archivo del flujo y abrirlo.

Después de conectarse los datos, use las diversas opciones del paso de entrada para identificar los datos con los que desea trabajar en el flujo. A continuación, puede agregar un paso de limpieza u otro tipo de paso para examinar, limpiar y dar forma a los datos.

Cuando los flujos incluyen varios conectores de fuentes de datos diferentes, Tableau Prep le ayuda a ver fácilmente qué conectores y tablas están asociados con los pasos de entrada. Al hacer clic en el paso de entrada, el conector y la tabla de datos asociados se resaltan en el panel Conexiones. Esta opción se agregó en la versión 2020.1.1 de Tableau Prep Builder y también se admite al editar flujos en la web.

![Un flujo de Tableau Prep con una conexión de base de datos a la izquierda y pasos de transformación de datos a la derecha.](/tableau/current/es-es/prep/es-es/Img/prep_highlight_connection.png)

### Abrir un flujo en Tableau Prep en la web

1. Para abrir y editar un flujo existente, en la página Explorar seleccione Todos los flujos en el menú desplegable superior y seleccione el flujo de la lista.
    
    ![Un menú desplegable con la opción de ver todos los flujos.](/tableau/current/es-es/prep/es-es/Img/prep_pwa_open_flow.png)
2. En la página Información general del flujo, haga clic en Editar para editar el flujo.
    
    ![La página de descripción general del flujo en la web que muestra el botón Editar flujo.](/tableau/current/es-es/prep/es-es/Img/prep_pwa_edit_flow.png)

El flujo se abrirá en una nueva pestaña. Tan pronto como comience a realizar cambios, Tableau guardará automáticamente los cambios cada pocos segundos y guardará el flujo modificado como borrador. Los borradores solo son visibles para usted y su administrador.

Cuando haya terminado, puede cerrar el flujo y continuar realizando cambios más tarde o publicar el flujo para aplicar los cambios, creando una nueva versión del flujo.

Al igual que otras herramientas, la publicación de flujo utiliza un método de primera entrada. Si otro usuario modifica y vuelve a publicar el flujo antes que usted, sus cambios se confirmarán primero. Pero puede realizar un seguimiento y volver a una versión anterior mediante la página Historial de revisiones. Para obtener más información, consulte [Trabajar con revisiones de contenido](https://help.tableau.com/current/pro/desktop/es-es/qs_revision_history.htm) en la Ayuda de Tableau Desktop.