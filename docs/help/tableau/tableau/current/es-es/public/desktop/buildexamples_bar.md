---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7cd1ccf6475eb9fffd358b38ba6737831253acd8ce4255e87949bc434c04e91b
title: Crear un gráfico de barras
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4cc9253041f0e0d49a616a2aa67b8653fe31e871b3aabc507d6fc26119d1c14
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[Saltar al contenido principal](#main-content)

# Crear un gráfico de barras

Use los gráficos de barras para comparar datos entre categorías. Un gráfico de barras se crea colocando una dimensión en el estante Filas y una medida en el estante Columnas o viceversa.

Un gráfico de barras usa el tipo de marcas Barra. Tableau selecciona este tipo de marcas cuando la vista de datos coincide con una de las dos disposiciones de campos mostradas a continuación. Puede agregar más campos a estos estantes. Para obtener más información sobre el tipo de marcas de barras, consulte [Marca de barra](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_marktypes.htm#BarMark).

<table align="center" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Crea barras verticales</b></td><td><b>Crea barras horizontales</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/dataview_examples_bar1a.png" alt="Medida de categoría en el estante Columnas y medida de suma de ganancias en el estante Filas."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/dataview_examples_bar1b.png" alt="Medida de suma de ganancias en el estante Columnas y medida de Categoría en el estante Filas."></td></tr></tbody></table>

Para crear un gráfico de barras donde se muestre el total de ventas en un período de cuatro años, siga estos pasos:

**Nota:** Al final del procedimiento hay un paso adicional que puede seguir para visualizar los totales en la parte superior de las barras.

1. Conéctese a la fuente de datos Muestra - Supertienda (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arrastre la dimensión Fecha de pedido a Columnas y arrastre la medida de Ventas a Filas.

Tenga en cuenta que los datos se agregan por año y aparecen los encabezados de columna. La medida Ventas se agrega como una suma y se crea un eje, mientras que los encabezados de las columnas se desplazan hacia la parte inferior de la vista. Tableau usa Línea como tipo de marcas porque se añadió la dimensión de fecha.

![Un gráfico de líneas muestra la tendencia ascendente en las ventas.](/tableau/current/es-es/public/desktop/es-es/Img/bar_1.png)

5. En la tarjeta **Marcas**, seleccione Barra en la lista desplegable.

![La opción desplegable del gráfico de barras en la tarjeta Marcas.](/tableau/current/es-es/public/desktop/es-es/Img/bar_2.png)

La vista cambia a un gráfico de barras.

![Un gráfico de barras que muestra las cifras de ventas anuales de 2011 a 2014.](/tableau/current/es-es/public/desktop/es-es/Img/bar_3.png)

Las marcas (que en este caso son barras) son verticales, ya que el eje es vertical. La longitud de cada marca representa la suma de las ventas del año. Los números reales que ve aquí podrían no coincidir con los números que ve (los datos de muestra varían de vez en cuando).

![Una información sobre herramientas muestra el año y las ventas totales de la barra seleccionada.](/tableau/current/es-es/public/desktop/es-es/Img/bar_4.png)

11. Arrastre la dimensión Modo de envío hasta Color, en la tarjeta **Marcas**.

En la vista se muestra cómo los diferentes modos de envío han contribuido al total de ventas a lo largo del tiempo. Los porcentajes interanuales parecen coherentes.

![Un gráfico de barras apiladas que muestra las ventas por modo de envío y año.](/tableau/current/es-es/public/desktop/es-es/Img/bar_21.png)

14. Arrastre la dimensión Región a Filas y suéltela en la parte izquierda de Ventas para producir varios ejes de ventas por región.

![Un gráfico de barras apiladas que muestra las ventas por región y año.](/tableau/current/es-es/public/desktop/es-es/Img/bar_22.png)

16. Para ver datos solo de la región oeste, puede eliminar las otras regiones mediante un filtro. Para ello, vuelva a arrastrar la dimensión Región, esta vez desde el panel Datos hasta el estante Filtros.

![El panel Datos, el estante Páginas, el estante Filtros y la tarjeta Marcas.](/tableau/current/es-es/public/desktop/es-es/Img/bar_23.png)

18. En el cuadro de diálogo Filtrar \[región\], desactive las casillas de verificación Central, Este y Sur, y haga clic en Aceptar.

![Un gráfico de barras apiladas que muestra las ventas por modo de envío y año para la región Oeste.](/tableau/current/es-es/public/desktop/es-es/Img/bar_25.png)

Esta vista ofrece información sobre los datos: por ejemplo, cómo ha cambiado el modo de envío en el oeste a lo largo de un período de cuatro años.

## Paso adicional: añadir totales a las barras apiladas

A veces, añadir totales en la parte superior de las barras de un gráfico es tan fácil como hacer clic en el icono Mostrar etiquetas de marca de la barra de herramientas. Sin embargo, cuando las barras están desglosadas por color o por tamaño, se etiquetaría cada segmento, y no el total de la barra. Siguiendo unos pocos pasos, puede añadir una etiqueta de total en la parte superior de todas las barras, aunque estén subdivididas. Técnicamente, en el siguiente procedimiento añadirá una línea de referencia. Pero si configura esa "línea" de una manera determinada, conseguirá las etiquetas que desea.

1. En el panel Análisis, arrastre una Línea de referencia hacia la vista y suéltela en Celda.
    
    ![El panel Análisis que muestra la opción para agregar una línea de referencia personalizada.](/tableau/current/es-es/public/desktop/es-es/Img/bar_26.png)
2. En el cuadro de diálogo, establezca la agregación para SUM(Sales) en Suma, establezca Etiqueta en Valor y establezca Línea, situada en Formato, en Ninguno:
    
    ![Cuadro de diálogo para editar la línea de referencia, la banda o el cuadro de un gráfico.](/tableau/current/es-es/public/desktop/es-es/Img/bar_27.png)
    
    Luego, haga clic en Aceptar para cerrar el cuadro de diálogo Editar línea de referencia, banda o cuadro.

Ahora la vista tiene totales de moneda en la parte superior de cada barra.

![Un gráfico de barras apiladas muestra las ventas en la región Oeste por año.](/tableau/current/es-es/public/desktop/es-es/Img/bar_28.png)

Puede que deba ajustar la vista para que se vea bien. Si las barras son muy estrechas, los números se truncarán. Para solucionarlo, pulse Ctrl + flecha derecha del teclado para ensanchar las barras. Por otro lado, puede centrar los totales sobre las barras (de forma predeterminada están alineadas a la izquierda). Haga lo siguiente:

6. Haga clic con el botón derecho en cualquiera de los totales del gráfico de barras y seleccione Formato.
7. En la ventana Formato, en el área Etiqueta de línea de referencia, abra el control Alineación y seleccione la opción Centro de la alineación horizontal:
    
    ![Cuadro de diálogo para aplicar formato a una línea de referencia y establecer una alineación personalizada para las etiquetas de la línea de referencia.](/tableau/current/es-es/public/desktop/es-es/Img/bar_29.png)

## Otros recursos

[Creación de un gráfico de barras agrupadas](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=es-es) Artículo de la Base de conocimiento con vídeos insertados en el que se explica cómo crear gráficos de barras agrupadas, también conocidos como gráficos de barras paralelas.