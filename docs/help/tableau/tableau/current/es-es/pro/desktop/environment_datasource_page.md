---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 59888384dca43a51a04300022868a1058cbefa2c18bc29101f1b94060a04d526
title: Página de fuente de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/environment_datasource_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/environment_datasource_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5124c11bf2b245e9e5f74cb20c53e03c700fd402c01e769b9ebbebc7149a451
description: "Understand the Data Source page areas: left pane, canvas, data grid, and metadata grid."
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Página de fuente de datos

Durante los análisis de Tableau, tiene la flexibilidad de poder modificar la fuente de datos. Esto se puede hacer desde la página de fuente de datos, a la cual le redirigirá Tableau una vez que establezca la conexión inicial con los datos. Además, también puede acceder a la página de fuente de datos si selecciona la pestaña **Fuente de datos** desde cualquier ubicación del libro de trabajo.

La página de fuente de datos suele estar formada por cuatro áreas principales: el panel izquierdo, el lienzo, la cuadrícula de datos y la cuadrícula de metadatos o semántica.

![Una página de fuente de datos que identifica cuatro áreas principales: el panel izquierdo, el lienzo, la cuadrícula de datos y la cuadrícula de metadatos.](/tableau/current/es-es/pro/desktop/es-es/Img/environ_workspace_datasource_page.png)

**A.** [Panel izquierdo](#Left): muestra la fuente de datos conectada y otros detalles sobre sus datos.

**B.** [Lienzo](#Canvas): capa lógica. El lienzo se abre con la capa lógica, donde puede crear relaciones entre tablas lógicas.

**C.** [Lienzo](#Canvas): capa física. Haga doble clic en una tabla de la capa lógica para ir a la capa física del lienzo, donde puede agregar uniones de filas o columnas entre tablas.

**D.** [Cuadrícula de datos](#Data): muestra las primeras 1000 filas de los datos contenidos en la fuente de datos de Tableau.

**E.** [Cuadrícula de metadatos](#Metadata): muestra los campos en su fuente de datos como filas.

[Volver al principio](#top)

* * *

## Panel izquierdo

El panel izquierdo de la página de fuente de datos muestra información sobre sus datos. los datos a los que se conecta Tableau Desktop. También puede utilizar el panel izquierdo para añadir más conexiones a la fuente de datos para crear combinaciones entre bases de datos.

- En el caso de los datos basados en archivos, en el panel izquierdo se muestra el nombre y las hojas de trabajo del archivo.
- En el caso de los datos relacionales, en el panel izquierdo se pueden mostrar el servidor, la base de datos o esquema y las tablas de la base de datos.
- En el caso de los datos de cubo (multidimensionales), no se muestra el panel izquierdo.

## Lienzo

Al conectarse a fuentes de datos relacionales y basadas en archivos en Tableau, puede arrastrar tablas al área del lienzo para comenzar a configurar la fuente de datos. Ahora el lienzo se divide en dos capas conceptuales: una capa lógica y una capa física. De forma predeterminada, se muestra la capa lógica, que muestra las relaciones entre las tablas lógicas. Para cambiar a la capa física, haga doble clic en una tabla lógica para empezar a crear uniones de filas o columnas entre las tablas de la capa física.

Las tablas lógicas pueden tener descripciones que aparecen en sus descripciones emergentes. Estas descripciones emergentes solo aparecen en la pestaña Fuente de datos.

Para agregar una descripción, seleccione una tabla en el lienzo y haga clic en el icono de edición (lápiz) junto a la descripción en el panel inferior.

![Descripción emergente de una tabla con una descripción del campo y un resaltado alrededor de la sección de descripción del panel inferior](/tableau/current/es-es/pro/desktop/es-es/Img/environ_workspace_datasource_tabledescriptions.png)

En la creación web, los enlaces de una descripción están activos y se puede hacer clic en ellos para abrirlos directamente.

**Cubos**

Al trabajar con fuentes de datos multidimensionales, la sección superior de la página de fuente de datos mostrará los catálogos, las consultas y los cubos disponibles que puede usar. De esta forma, podrá conectarse a los datos de las fuentes de datos multidimensionales dentro de Tableau y analizarlos.

### Actualizar la fuente de datos

Puede actualizar los datos cuando cambien, en función del tipo de datos a los que esté conectado. Por ejemplo, si está conectado a una extracción de datos, podrá actualizarla seleccionando el botón **Actualizar** que aparece junto al área Conexión, en el lado izquierdo del panel.

Para obtener más información sobre las opciones de actualización, consulte [Actualizar fuentes de datos](https://help.tableau.com/current/pro/desktop/es-es/refreshing_data.htm).

Para obtener más información sobre la actualización de extracciones, consulte [Actualizar extracciones](https://help.tableau.com/current/pro/desktop/es-es/extracting_refresh.htm).

## Cuadrícula de datos

Para analizar los campos y las primeras filas de datos de la fuente de datos de Tableau, utilice la cuadrícula de datos. La cuadrícula de datos permite realizar diferentes modificaciones semánticas en la fuente de datos de Tableau, como ordenar u ocultar campos, cambiarles el nombre, crear cálculos y agregar alias. Cuando trabaje en la capa lógica, verá los datos específicos de la tabla seleccionada.

La capa física muestra los datos fusionados resultantes de las uniones de columnas y de filas. En el caso de las fuentes de datos del Conector de datos web, basadas en archivos y relacionales en modo Extraer, puede ver los datos de las extracciones en la cuadrícula, incluidos los cálculos procedentes solo de extracciones.

- En la capa lógica, verá los datos de la tabla seleccionada.
- En la capa física, verá los datos combinados basados en las uniones de filas o columnas.

Seleccionar campos

Para seleccionar varios campos en la cuadrícula, seleccione una columna y después arrastre el ratón para continuar la selección.

Para seleccionar todos los campos, haga clic en la zona de la esquina superior izquierda de la cuadrícula, como en este ejemplo.

![Un diagrama que muestra dónde hacer clic en la esquina superior izquierda de la cuadrícula para seleccionar todos los campos.](/tableau/current/es-es/pro/desktop/es-es/Img/environ_workspace_datasource_preview_click.png)

**Nota:** La cuadrícula no se muestra en el caso de los datos de cubo (multidimensionales).

## Cuadrícula de metadatos

En la cuadrícula de metadatos se muestran los campos de la fuente de datos en forma de filas para que pueda analizar la semántica y realizar tareas, como cambiar el nombre de los campos u ocultar varios campos a la vez. Cuando está conectado a datos de cubo o datos solo de extractos, la cuadrícula de metadatos se muestra de manera predeterminada.