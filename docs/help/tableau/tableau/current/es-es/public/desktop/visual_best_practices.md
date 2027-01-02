---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f5a21780d9b50c59ff13a72f8269a70cc0923bb82f34bc9237f70bd96b1a26b
title: Practicas recomendadas sobre la visualización
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/visual_best_practices.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/visual_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5dd473ed92b64f42c3ab96a8c9f78c54a6418f056fb67c7fbcc07f5103fc2b75
description: Apply visual best practices for fonts, colors, and layout in Tableau.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Practicas recomendadas sobre la visualización

Las fuentes, los colores, el sombreado, la alineación, los bordes y las líneas de cuadrícula de la visualización son un elemento importante del análisis y de la historia que está contando. Los productos de Tableau están diseñados para que pueda crear visualizaciones atractivas que emplean los procedimientos recomendados de forma predeterminada para que no tenga que dedicar tiempo a pensar en elementos como fuentes y colores, a menos que quiera.

Si quiere personalizar la visualización, puede controlar la apariencia de prácticamente todo lo que ve en una hoja de trabajo. Este artículo pone de manifiesto los procedimientos recomendados y consejos visuales que debe tener en cuenta durante la personalización, desde el flujo de trabajo ideal hasta cómo aprovechar al máximo las descripciones emergentes.

## Formato de mayor a menor

Cuando vaya a cambiar la apariencia de su trabajo, use un flujo de trabajo de mayor a menor. Para empezar, cambie el formato de las fuentes y los títulos del libro de trabajo y, a continuación, siga en el nivel de la hoja de trabajo. Deje para el final el formato de los elementos individuales de una vista. Un libro de trabajo es el mayor "contenedor" de cambios de formato que existe y realizar cambios a ese nivel en primer lugar le ahorrará tiempo.

![Ruta de formato desde la barra de herramientas de navegación al menú Formato de libro de trabajo.](/tableau/current/es-es/public/desktop/es-es/Img/format_workbook1.png)

Para obtener información detallada, consulte [Dar formato en el nivel del libro de trabajo](https://help.tableau.com/current/public/desktop/es-es/formatting_workbook.htm), [Dar formato en el nivel de la hoja de trabajo](https://help.tableau.com/current/public/desktop/es-es/formatting_worksheet.htm) y [Dar formato a texto y números](https://help.tableau.com/current/public/desktop/es-es/formatting_specific.htm).

## Cambiar el color con una finalidad

Si quiere cambiar los colores que se utilizan en su visualización, Tableau se lo pone fácil: haga clic en la tarjeta Color y, después, en Editar Colores. Por ejemplo, es posible que quiera realzar un dato clave. Para ello, puede emplear colores neutros con un solo color brillante que resalte aquello en lo que quiere que se fijen los demás. Si desea que esté a juego con la marca de su empresa, puede crear una paleta personalizada. Consulte los pasos en [Crear paletas de colores personalizadas](https://help.tableau.com/current/public/desktop/es-es/formatting_create_custom_colors.htm).

Cuando cambie los colores, tenga en cuenta los siguientes procedimientos.

#### Campos discretos y paletas categóricas

Los campos discretos son aquellos en los que los valores son únicos. Un ejemplo serían los nombres de clientes. Tableau asocia automáticamente los campos discretos con paletas _categóricas_, que poseen colores diseñados para diferenciarse de los demás, pero que también funcionan bien en la visualización de forma conjunta.

![La ventana Editar colores le permite seleccionar elementos de datos y aplicar una paleta de colores. Se selecciona el color morado.](/tableau/current/es-es/public/desktop/es-es/Img/color4.png)

#### Cambiar colores de campos individuales

Una vez seleccionada una paleta de categoría, puede cambiar manualmente los colores asociados a campos específicos.

1. Desde el cuadro de diálogo Editar colores, haga doble clic (Control + clic en Mac) en cualquiera de los campos del panel Seleccionar elemento de datos.
2. La paleta de colores del sistema operativo se abrirá para permitirle definir un nuevo color para el elemento seleccionado.

#### Campos continuos y paletas cuantitativas

Con los campos continuos, los valores del campo forman parte de un conjunto (como las ventas en el tiempo). Tableau asocia automáticamente estos campos con paletas _cuantitativas_, donde los colores se muestran a lo largo de una sucesión continua o rango. Si los valores del campo son positivos, la mejor opción es un rango de un solo color:

![La suma de los artículos de la leyenda de ventas muestra un rango de color azul que progresa desde el azul claro en el extremo inferior a partir de 545 USD hasta el azul oscuro en el extremo superior y termina en 105 643 USD.](/tableau/current/es-es/public/desktop/es-es/Img/color5.png)

Si hay valores positivos y negativos, elija un rango de dos colores:

![Editar colores para la ventana de medida Ganancias con una paleta de colores automática seleccionada.](/tableau/current/es-es/public/desktop/es-es/Img/color6.png)

## Limitar los colores

Si se utilizan los colores de forma adecuada, se puede mejorar el análisis. Si hay demasiados colores, se puede crear una sobrecarga visual para los usuarios, lo que dificultaría el análisis. En la siguiente vista, las barras apiladas representan las suscripciones a teléfonos móviles y la línea de tendencia es el uso de Internet con el tiempo. En la primera imagen, Años se encuentra en el estante Colores. Observe lo complicado que resulta distinguir la línea de tendencia de entre el resto de los colores y lo fácil que es localizarla en la segunda imagen, en la que solo hay dos colores.

![El dashboard tiene demasiados valores en los colores.](/tableau/current/es-es/public/desktop/es-es/Img/dashboard_best_practice2.gif)  
Haga clic en la imagen para reproducirla.

## Usar fuentes que favorezcan la legibilidad en Internet  

Las fuentes de la tipografía de Tableau se diseñaron para que se emparejasen con visualizaciones de datos y están optimizadas para que resulten legibles con tamaños pequeños. Las visualizaciones de Tableau las utilizan de forma predeterminada.

![Un menú que muestra diferentes fuentes disponibles para elegir en el menú Fuente, con la familia de fuentes de Tableau resaltada.](/tableau/current/es-es/public/desktop/es-es/Img/format_font_best_practices.png)

Si necesita utilizar una fuente distinta, elija una que optimice la legibilidad en línea, como la siguiente:

- Arial
- Trebuchet MS
- Verdana
- Times New Roman
- Lucida sans

## Reforzar su historia con las descripciones emergentes  

Las personas que se fijen en el dashboard utilizarán el ratón de forma intuitiva para explorar marcas, y así es como aparecen las descripciones emergentes. Las descripciones emergentes se muestran de forma predeterminada para la mayoría de las vistas y, gracias a ellas, puede reforzar su historia de datos. Para personalizar las descripciones emergentes, haga clic en Hoja de trabajo > Descripción emergente.

Por ejemplo, a continuación se muestra una descripción emergente de una vista en número de páginas vistas para un sitio web:

![Descripción emergente en un gráfico de líneas.](/tableau/current/es-es/public/desktop/es-es/Img/tooltip_best_practice1.jpg)

A continuación se muestra un ejemplo de cómo se podría reescribir y formatear la descripción emergente anterior con el objetivo de resaltar lo importante para aquellas personas que observan esta vista:

![Descripción emergente en un gráfico de líneas.](/tableau/current/es-es/public/desktop/es-es/Img/tooltip_best_practice2.jpg)

También puede reescribir sus descripciones emergentes para contar una pequeña historia. Por ejemplo, a continuación se muestra una descripción emergente del número de plataformas petrolíferas situadas en Italia.

![Descripción emergente en un gráfico de líneas.](/tableau/current/es-es/public/desktop/es-es/Img/tooltip_best_practice3.jpg)

En el siguiente ejemplo, la información sobre herramientas se vuelve a escribir como una oración y los elementos clave están en negrita para llamar la atención del espectador.

![Descripción emergente en un gráfico de líneas.](/tableau/current/es-es/public/desktop/es-es/Img/tooltip_best_practice4.jpg)

## Tenga en cuenta los ejes

De forma predeterminada, los rangos de ejes de Tableau se ajustan automáticamente, en función de los datos de la visualización. Los filtros y otras acciones pueden modificar el rango de ejes. Si está intentando crear una comparación específica entre dos vistas, el cambio de los rangos de ejes puede hacer que la lectura del análisis sea más complicada para los usuarios. Si es el caso, puede establecer los ejes en un rango fijo y específico. Para consultar los pasos sobre cómo hacerlo, consulte [Ejemplos: usar diferentes rangos de ejes (uniforme, independiente, fijo)](https://help.tableau.com/current/public/desktop/es-es/formatting_editaxes.htm#Examples).

Si está trabajando con datos que presentan un rango muy extenso, usar un eje fijo podría ser poco práctico. Si es el caso, añada líneas de cuadrícula a la visualización. Gracias a las líneas de cuadrícula, los usuarios no se perderán cuando el eje se ajuste automáticamente. Para obtener más información, consulte [Dar formato a líneas](https://help.tableau.com/current/public/desktop/es-es/formatting_worksheet.htm#Format_lines_).