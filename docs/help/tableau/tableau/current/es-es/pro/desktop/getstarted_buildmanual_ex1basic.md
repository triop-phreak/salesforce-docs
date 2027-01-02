---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed0073587e094cefb291ef6de6261a36d0d91b2d9c08f1d6f954261bd462840f
title: Crear una vista básica para explorar los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/getstarted_buildmanual_ex1basic.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/getstarted_buildmanual_ex1basic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34792eac8ccec034aa0e3094123afef077e12dce31f2fa695d684e2e517c0f13
description: Build a basic view with Sample - Superstore to explore your data in Tableau.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear una vista básica para explorar los datos

En este tema se utiliza la fuente de datos Muestra - Supertienda para ver cómo se crean vistas básicas y se exploran los datos.Se muestra cómo la vista de datos de Tableau evoluciona a lo largo del proceso de exploración.

Si usa Tableau Cloud y Tableau Server para explorar datos y editar vistas, consulte [Usar Tableau en la Web](https://help.tableau.com/current/pro/desktop/es-es/web_author_home.htm).

## Conectarse a los datos

El primer paso es conectarse a los datos que desee explorar.Este ejemplo muestra cómo conectarse a datos de Muestra - Supertienda en Tableau Desktop.

1. Abra Tableau y, a continuación, conéctese al archivo de Excel Muestra - Supertienda.
    
    - **Tableau Desktop**: en la página de inicio, en Conectar, seleccione Microsoft Excel.En el cuadro de diálogo Abrir, vaya a /Documentos/Mi repositorio de Tableau/Fuentes de datos/número de versión/\[idioma\], seleccione Muestra - Supertienda y, a continuación, seleccione Abrir.
    - **Tableau Desktop con Tableau Studio**: En la barra de herramientas, seleccione Conectar y, a continuación, seleccione Archivos.En el cuadro de diálogo Conectarse a un archivo, seleccione Examinar.Vaya a /Documentos/Mi repositorio de Tableau/Fuentes de datos/número de versión/idioma, seleccione Muestra - Supertienda y, después, seleccione Abrir.
    
    **Nota**: En Tableau Studio, el menú Conectar reemplaza la lista de conectores en la página de inicio.Excel y otros tipos de archivo se encuentran en Archivos.Las bases de datos y las fuentes en la nube están en Conectores.
2. Después de conectarse a los datos de Excel, en la página de la fuente de datos se mostrarán las hojas o tablas en sus datos.Arrastre la tabla "Pedidos" al _lienzo_ para empezar a explorar esos datos.
    
    ![Página de fuente de datos con la tabla Pedidos en el lienzo.](/tableau/current/es-es/pro/desktop/es-es/Img/gs_connect8.png)
    
    En función de cómo estén estructurados los datos, puede que tenga que realizar una preparación e integración de datos más exhaustivas antes de empezar a explorarlos en Tableau.Para obtener más detalles sobre cómo conectarse a los datos, consulte [Conectarse a datos y prepararlos](https://help.tableau.com/current/pro/desktop/es-es/data.htm), y [Consejos para trabajar con datos](https://help.tableau.com/current/pro/desktop/es-es/data_tips.htm).
3. Seleccione la pestaña de hoja para ir a la nueva hoja de trabajo y comenzar el análisis.

### Acerca del panel Datos

En la hoja de trabajo, las columnas de la fuente de datos se muestran como campos en la parte izquierda del panel Datos.El panel Datos contiene una variedad de campos organizados por tabla.En cada tabla o carpeta de una fuente de datos, los campos de dimensión aparecen encima de la línea gris y los campos de medida aparecen debajo de la línea gris.La dimensión suelen contener datos categóricos (como tipos de productos y fechas), mientras que los campos de medidas contienen datos numéricos (como ventas y ganancias).En algunos casos, una tabla o carpeta puede contener solo las dimensiones o las medidas.Para obtener más información, consulte [Dimensiones y medidas, azul y verde](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles.htm).

Para obtener información detallada sobre la búsqueda de campos en el panel Datos, consulte [Buscar campos](https://help.tableau.com/current/pro/desktop/es-es/datafields_dwfeatures.htm#Find).Para obtener más información sobre las partes del área de trabajo, consulte [El área de trabajo de Tableau](https://help.tableau.com/current/pro/desktop/es-es/environment_workspace.htm).

Si tiene más de una fuente de datos en un libro de trabajo, haga clic en el nombre de la conexión de fuente de datos en el panel Datos para seleccionarla y usarla.Para obtener más información, consulte [Navegar por las fuentes de datos del panel Datos](https://help.tableau.com/current/pro/desktop/es-es/multipleconnections_navigateconnections.htm).

Consejo: Para obtener información detallada sobre las diversas formas de personalizar los campos en el panel Datos, consulte [Organizar y personalizar campos en el panel Datos](https://help.tableau.com/current/pro/desktop/es-es/datafields_dwfeatures.htm), [Editar la configuración predeterminada de los campos](https://help.tableau.com/current/pro/desktop/es-es/datafields_fieldproperties.htm) y [Trabajar con campos de datos en el panel Datos](https://help.tableau.com/current/pro/desktop/es-es/datafields_understanddatawindow.htm).

Si tiene campos de dimensión relacionados, puede que desee agruparlos en una carpeta o como jerarquía.Por ejemplo, en esta fuente de datos, Country, State, City y Postal Code se agrupan en una jerarquía denominada Ubicación.Puede bajar en una jerarquía haciendo clic en el signo \[+\] de un campo o subir de nivel haciendo clic en el signo \[-\].

## Crear la vista

Una **vista** es una visualización que se crea en Tableau.Una visualización puede ser un cuadro, un gráfico, un mapa, un trazado o incluso una tabla de texto.

Antes de comenzar a crear una vista, considere la pregunta o preguntas que espera responder con datos.Cada vista que cree en Tableau debe empezar por una pregunta.¿Qué desea saber?

Cada vez que arrastre un campo a la vista o a un estante, estará haciendo una pregunta sobre los datos.La pregunta varía según el campo que elija, dónde lo coloque y el orden en que lo agregue a la vista.

Para cada pregunta que realice, la vista cambia para representar la respuesta visualmente, con marcas representadas por formas, texto, jerarquías, estructuras de tablas, ejes, color, etc.

### Distintas formas de empezar a crear una vista

Al crear una vista, se añaden campos desde el panel Datos.Puede realizar esto de varias formas.

Por ejemplo:

- Arrastre campos desde el panel Datos y suéltelos en las tarjetas y estantes que forman parte de todas las hojas de trabajo de Tableau.
- Haga doble clic en uno o más campos del panel Datos.
- Seleccione uno o más campos en el panel Datos y, a continuación, elija un tipo de gráfico en Mostrarme para identificar los tipos de gráfico adecuados para los campos que seleccionó.Para obtener más información, consulte [Usar Mostrarme para iniciar una vista](https://help.tableau.com/current/pro/desktop/es-es/buildauto_showme.htm).
- Para comenzar a crear una vista tabular, suelte un campo en la cuadrícula Colocar campo aquí.
    
    ![Una tabla con tres ubicaciones etiquetadas como "soltar campo aquí".](/tableau/current/es-es/pro/desktop/es-es/Img/dropFieldHere.png)
    
    Para obtener más detalles sobre cómo crear visualizaciones con campos, consulte [Empezar a crear una visualización arrastrando campos a la vista](https://help.tableau.com/current/pro/desktop/es-es/buildmanual_dragging.htm).
    
    Conforme empiece a explorar datos en Tableau, descubrirá que hay muchas formas de crear una vista.Tableau es extremadamente flexible y también muy adaptable.Conforme crea una vista, si alguna vez toma un camino que no responde a su pregunta, en cualquier momento podrá volver a un punto anterior de la exploración.
    
    - Para deshacer o rehacer, haga clic en Deshacer ![Una flecha que apunta hacia la izquierda.](/tableau/current/es-es/pro/desktop/es-es/Img/undo.png) o Rehacer ![Icono de rehacer.](/tableau/current/es-es/pro/desktop/es-es/Img/redo.png) en la barra de herramientas.
    
    Puede deshacer acciones hasta la última vez en la que abrió el libro de trabajo.Se puede deshacer o rehacer una acción un número ilimitado de veces.

### Crear una vista desde cero

En estos pasos se muestra cómo crear una vista básica que muestra los beneficios año a año.

1. En el área Dimensiones del panel **Datos**, arrastre el campo Order Date hasta el estante **Columnas**.Puede que tenga que ampliar la jerarquía Order para ver Order Date.
    
    Al arrastrar un campo a un estante, se muestra un signo más para indicar que el estante puede aceptar el campo.
    
    ![Una visualización de Tableau con una flecha que indica el arrastre de la dimensión de fecha de pedido desde el panel Datos al estante Columnas.](/tableau/current/es-es/pro/desktop/es-es/Img/example1a.png)
    
    La tabla resultante tendrá cuatro columnas y una fila.Cada encabezado de columna representa un miembro del campo Order Date (el nivel de fecha predeterminado es YEAR).Cada celda contiene un marcador de posición “Abc”, que indica que el tipo de marcas actual para esta vista es texto.
    
    ![Una tabla que muestra las fechas de pedidos por año.](/tableau/current/es-es/pro/desktop/es-es/Img/Example_1b.png)
    
    Tenga en cuenta que el campo es de color azul, lo que indica que es _discreto_.Para obtener más información, consulte [Dimensiones y medidas, azul y verde](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles.htm).
    
    El nivel de fecha predeterminado equivale al nivel más alto que contiene más de un valor distinto (por ejemplo, varios años, varios meses, etc.).Esto quiere decir que, si \[Order Date\] solo contiene datos de un año, pero tiene varios meses, el nivel predeterminado será el mes.Para cambiar el nivel de fecha, use el menú de campo.  
    ![Un menú muestra diferentes formatos de fecha, incluidos año, trimestre, mes y día.](/tableau/current/es-es/pro/desktop/es-es/Img/Example_1c.png)
    
    Si se pregunta por qué hay dos conjuntos de niveles de fecha (desde año hasta día), el primer conjunto de opciones usa partes de fecha (etiquetas discretas, por lo que "mayo" es el mismo valor ya sea 2024 o 2034) y el segundo conjunto de opciones usa truncamientos de fecha (valores continuos, por lo que mayo de 2024 es un valor diferente a mayo de 2034).Para obtener más información, consulte [Cambiar los niveles de fecha](https://help.tableau.com/current/pro/desktop/es-es/dates_levels.htm).
    
    **Consejo:** Para ocultar el título de la hoja, seleccione el menú desplegable situado a la derecha del título (Hoja 1) y seleccione Ocultar título .
2. Desde el panel **Datos**, arrastre el campo Ganancias hasta el estante Filas.
    
    ![Los campos "Ganancia" y "Fecha de pedido" crean una tabla que calcula el beneficio por año.](/tableau/current/es-es/pro/desktop/es-es/Img/Example_1d.png)
    
    El campo Ganancias es de color verde en el estante Filas, lo que indica que es continuo.Además, el nombre del campo cambia a SUM(Ganancias).Esto se debe a que las medidas se agregan automáticamente al añadirlas a la vista y la agregación predeterminada para esta medida es SUM.Para obtener más información sobre lo que ocurre al añadir una medida a una vista (y el motivo), vea [Dimensiones y medidas, azul y verde](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles.htm).
    
    Tableau transforma la tabla en un gráfico de líneas y crea un eje vertical (a lo largo de la parte izquierda) para la medida.
    
    Un gráfico de líneas es una forma ideal de comparar datos a lo largo del tiempo e identificar tendencias de manera eficaz.
    
    En este gráfico de líneas se muestran las ganancias a lo largo del tiempo.Cada punto a lo largo de la línea indica la suma de ganancias del año correspondiente.
    
    ![Un gráfico lineal que muestra el aumento constante de las ganancias de 2021 a 2024.](/tableau/current/es-es/pro/desktop/es-es/Img/Example_1e.png)
    
    El paso siguiente es explorar un poco más la dimensión de tiempo.
    
    ## Explorar los datos
    
    En este paso se muestra cómo modificar la vista para ver los trimestres además de los años.Conforme profundice en la jerarquía, la vista cambia para pasar a ser una tabla anidada.
    
    Puede mostrar \[Order Date\] por trimestres con uno de los métodos siguientes:
    
    - Haga clic en el botón más ![Un símbolo más.](/tableau/current/es-es/pro/desktop/es-es/Img/symbol_plusminus.png) de la parte izquierda del campo YEAR(Order Date) en Columnas.
        
        ![Cursor sobre una dimensión en el estante Columnas que revela una descripción emergente que dice "año de fecha de pedido".](/tableau/current/es-es/pro/desktop/es-es/Img/example2a.png)
    - Vuelva a arrastrar el campo **Order Date** desde el panel Datos y suéltelo en el estante **Columnas**, a la derecha del campo Year(Order Date).
    
    La nueva dimensión divide la vista en paneles distintos para cada año.A su vez, cada panel tiene columnas para trimestres.Esta vista se denomina tabla anidada porque muestra varios encabezados, con los trimestres anidados dentro de los años.La palabra "encabezados" es un poco engañosa en este ejemplo porque los encabezados de año se muestran en la parte superior del gráfico, mientras que los encabezados de trimestre se muestran en la parte inferior.
    
    ![Un gráfico de líneas que muestra las ganancias trimestrales de 2016 a 2019.](/tableau/current/es-es/pro/desktop/es-es/Img/example2c.png)
    
    ## Aumentar el nivel de detalle con series de gráficos pequeños
    
    En este paso se muestra cómo puede modificar la vista de tabla anidada para agregar segmentos de cliente.Crea lo que llamamos una vista de _serie de gráficos pequeños_.
    
    Arrastre la dimensión Segmento desde el panel **Datos** y luego suéltela justo a la izquierda de **SUM(Beneficio)** en Filas.
    
    ![Una visualización con una flecha que indica el arrastre de la dimensión Segmento desde el panel Datos al estante Filas.](/tableau/current/es-es/pro/desktop/es-es/Img/example3c.png)
    
    Se agregará el campo al estante Filas y se crearán los encabezados de fila.Cada encabezado representa un miembro del campo Segmento.
    
    Opcionalmente, puede obtener el mismo resultado si suelta Segmento a la izquierda del eje Ganancias en la vista (como se muestra a continuación).Tableau suele permitir agregar campos a la vista de varias formas.
    
    ![Un gráfico de líneas que muestra las ganancias a lo largo del tiempo.](/tableau/current/es-es/pro/desktop/es-es/Img/example3a.png)
    
    **Nota:** Tableau no permite colocar una dimensión a la derecha de una medida en los estantes Filas o Columnas porque esa estructura visual no tendría sentido en la vista.
    
    La nueva dimensión divide la vista en 12 paneles (uno para cada combinación de año y segmento).Esta vista es un ejemplo más complejo de una tabla anidada.Cualquier vista que contenga este tipo de cuadrícula de gráficos individuales se conoce como vista de múltiplos pequeños.
    
    ![Un gráfico de líneas que presenta las ganancias por segmento y trimestre para los años 2016 a 2019.](/tableau/current/es-es/pro/desktop/es-es/Img/example3b.png)
    
    Esta podría ser la cantidad correcta de granularidad para la vista.Otra opción en este punto sería filtrar algunos de los datos de la vista para simplificarlos.
    
    ## Filtrar la vista para centrar la exploración
    
    En esta sección se muestra cómo puede centrar su exploración solo mostrando un subconjunto de los datos, por ejemplo, si modifica la vista para mostrar solo los datos de pedidos en 2018 y 2019.
    
    1. Arrastre la medida de **campo de fecha** desde el panel **Datos** y suéltela en el estante Filtros.
        
        ![Cuadro de diálogo Campo de filtro con opciones para filtrar por fecha de pedido y la medida Años resaltada.](/tableau/current/es-es/pro/desktop/es-es/Img/example4a.png)
    2. En el cuadro de diálogo Campo de filtro, elija el nivel de fecha por el que desea filtrar: años.A continuación, haga clic en Siguiente.
    3. En el panel siguiente, borre los dos años que no desee incluir en la vista, 2021 y 2022 en este ejemplo.
    4. Cuando haya terminado, seleccione Aceptar.
    
    La vista se actualiza para mostrar solo las filas de datos donde Fecha de pedido sea 2023 o 2024.Tableau puede ahora asignar más espacio a los datos que le interesen.
    
    ![Un gráfico de líneas que muestra las ganancias por segmento y trimestre para 2018 y 2019.](/tableau/current/es-es/pro/desktop/es-es/Img/example4f.png)
    
    A continuación, aumentará el detalle en la exploración de datos arrastrando un campo a la propiedad Color en la tarjeta Marcas.
    
    ## Usar la tarjeta Marcas para dar profundidad a los análisis
    
    En este paso se muestra cómo puede modificar la vista para aplicar color a las marcas según la región.
    
    1. Arrastre la dimensión Región del panel **Datos** y suéltela en Color.
        
        Al colocar una dimensión en Color, se separan las marcas según los miembros de la dimensión y se asigna un color único a cada miembro.La leyenda de color muestra el nombre de cada miembro y su color asociado.
        
        ![Una visualización con una flecha que indica el arrastre de la dimensión Región desde el panel Datos a la sección Color de la tarjeta Marcas.](/tableau/current/es-es/pro/desktop/es-es/Img/example5a.png)
        
        Cada panel tiene ahora cuatro líneas, una para cada región.Ahora, en la visualización se muestran datos de ganancias resumidos con el nivel de detalle de Región.
        
        En esta vista ahora se muestran las ganancias por cada segmento de clientes y región para los años 2018 y 2019.
        
        ![Un gráfico de líneas que muestra las tendencias de ganancias por región y trimestre para los años 2018 y 2019.](/tableau/current/es-es/pro/desktop/es-es/Img/example5b.png)
        
        Para obtener más información sobre la tarjeta Marcas y el nivel de detalle, consulte [Referencias de estantes y tarjetas](https://help.tableau.com/current/pro/desktop/es-es/buildmanual_shelves.htm#Mark), [Marcas](https://help.tableau.com/current/pro/desktop/es-es/view_parts.htm#Marks) y [Cómo afectan las dimensiones al nivel de detalle de la vista](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles.htm#DimLOD).Consulte también [Comprender la granularidad de sus datos](https://www.tableautim.com/playlist-video/understanding-the-grain-of-your-data-in-tableau) de Tableau Tim.

## Más recursos

Para temas y sitios relacionados, consulte también:

- Tutorial detallado sobre Tableau Desktop: [Introducción a Tableau Desktop](https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-home.htm)
- Seminarios web bajo demanda: [Secretos del análisis visual](https://www.tableau.com/es-es/learn/series/secrets-of-visual-analytics)
- Construir tipos de gráficos básicos: [Crear tipos de gráfico comunes en las vistas de datos](https://help.tableau.com/current/pro/desktop/es-es/dataview_examples.htm) y [Elija el tipo de gráfico adecuado para sus datos](https://help.tableau.com/current/pro/desktop/es-es/what_chart_example.htm)
- Crear mapas: [Mapas y análisis de datos geográficos en Tableau](https://help.tableau.com/current/pro/desktop/es-es/maps.htm)
- Usar Tableau Cloud y Tableau Server para explorar datos y editar vistas: [Usar Tableau en la Web](https://help.tableau.com/current/pro/desktop/es-es/web_author_home.htm)

**Mire un vídeo**: puede ver muchos conceptos y funcionalidades de productos de Tableau analizados y demostrados en el [sitio web](https://www.youtube.com/@TableauTim/videos) y en el [canal de YouTube de Tableau Tim](https://www.tableautim.com/playlist-video/pie-chart-in-tableau-tableau-charts).