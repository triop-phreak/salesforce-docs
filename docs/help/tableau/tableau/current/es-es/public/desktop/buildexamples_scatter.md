---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d07453a2b9196b124e3ffa21cec70b20b336790aec3740b75bf529aa0ef2f38
title: Crear un diagrama de dispersión
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_scatter.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_scatter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e31823ca90e4357f6a308dfb83d397a7e42156139d3bc257413a5d9334ac9b87
description: Build a scatter plot to visualize relationships between numerical measures.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear un diagrama de dispersión

Utilice diagramas de dispersión para visualizar las relaciones entre variables numéricas.

En Tableau, puede crear un diagrama de dispersión ubicando al menos una medida en el estante Columnas y al menos una medida en el estante Filas. Si estos estantes contienen dimensiones y medidas, Tableau coloca las medidas como los campos más internos, lo que significa que las medidas siempre están a la derecha de las dimensiones que también haya colocado en esos estantes. La palabra "más internos" en este caso se refiere a la estructura de la tabla.

<table align="center" style="margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Crea un diagrama de dispersión simple</b></td><td><b>Crea una matriz de diagramas de dispersión</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/dataview_examples_scatter1a.png" alt="Medida Suma de ventas en el estante Columnas y medida de suma de ganancias en el estante Filas."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/dataview_examples_scatter1b.png" alt="Medidas Región y Suma de ventas en el estante Columnas y medidas Categoría y Suma de ganancias en el estante Filas."></td></tr></tbody></table>

Un diagrama de dispersión puede usar varios tipos de marcas. De manera predeterminada, Tableau usa el tipo de marca de forma. Dependiendo de los datos, puede que le convenga usar otro tipo de marca como, por ejemplo, un círculo o un cuadrado. Para obtener más información, consulte [Cambiar el tipo de marca en la vista](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_marktypes.htm).

Si quiere usar diagramas de dispersión y líneas de tendencia para comparar las ventas con las ganancias, siga estos pasos:

1. Abra la fuente de datos Muestra - Supertienda (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arrastre la medida Ventas a Columnas.
    
    Tableau agrega la medida como una suma y crea un eje horizontal.
3. Arrastre la medida Ganancias a Filas.
    
    Tableau agrega la medida como una suma y crea un eje vertical.
    
    Las medidas pueden ser datos numéricos continuos. Cuando crea un diagrama de un número con respecto a otro, se realiza una comparación de dos números; el gráfico resultante es análogo al gráfico Cartesiano, con coordenadas x e y.
    
    Ahora tiene un diagrama de dispersión de una marca:
    
    ![Un diagrama de dispersión que muestra la suma de ventas y ganancias con una marca.](/tableau/current/es-es/public/desktop/es-es/Img/scatter_16.png)
4. Arrastre la dimensión Category a Color, en la tarjeta Marcas.
    
    Esto separa los datos en tres marcas, una para cada miembro de dimensión, y luego las codifica usando colores.
    
    ![Un diagrama de dispersión que muestra la suma de ventas y ganancias con tres marcas.](/tableau/current/es-es/public/desktop/es-es/Img/scatter_18.png)
5. Arrastre la dimensión Region a Detalle en la tarjeta Marcas.
    
    Ahora existen muchas más marcas en la vista. El número de marcas es idéntico al número de regiones definidas en la fuente de datos multiplicado por la cantidad de categorías. (Si tiene curiosidad, use el botón Deshacer de la barra de herramientas para ver lo que pasaría si hubiera soltado la dimensión Región en **Forma** en lugar de en Detalle).
    
    ![Un diagrama de dispersión de ventas y ganancias por categoría de producto.](/tableau/current/es-es/public/desktop/es-es/Img/scatter_19.png)
6. Para añadir líneas de tendencias, desde el panel Análisis, arrastre el modelo Línea de tendencia a la vista y colóquelo en un tipo de modelo.
    
    ![Proceso de agregar una línea de tendencia lineal en un gráfico de dispersión.](/tableau/current/es-es/public/desktop/es-es/Img/scatter_22.png)
    
    Una línea de tendencia puede ofrecer una definición estadística de la relación entre dos valores numéricos. Para agregar líneas de tendencia a una vista, ambos ejes deben contener un campo que se pueda interpretar como un número; por definición, este siempre es el caso de los diagramas de dispersión.
    
    Tableau agrega tres líneas de tendencia, una por cada color que utiliza para distinguir las tres categorías.
    
    ![Un diagrama de dispersión de ventas y ganancias por categoría de producto con líneas de tendencia.](/tableau/current/es-es/public/desktop/es-es/Img/scatter_20.png)
7. Sitúe el cursor sobre una de dichas líneas de tendencia para ver información estadística sobre el modelo que se utilizó para crear la línea:
    
    ![Una descripción emergente en un diagrama de dispersión con líneas de tendencia.](/tableau/current/es-es/public/desktop/es-es/Img/scatter_21.png)
    
    Para obtener más información, consulte [Evaluar la importancia de las líneas de tendencia](https://help.tableau.com/current/public/desktop/es-es/trendlines_add.htm#significance). También puede personalizar la línea de tendencia para usar un tipo de modelo distinto o para incluir bandas de confianza. Para obtener más información, consulte [Añadir líneas de tendencia a una visualización](https://help.tableau.com/current/public/desktop/es-es/trendlines_add.htm).
    
    ### Consulte también
    
    [Ejemplo: diagramas de dispersión, agregación y granularidad](https://help.tableau.com/current/public/desktop/es-es/calculations_aggregation.htm#ExampleScatter)