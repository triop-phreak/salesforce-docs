---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29e4cf6e4adc5baed24d8006936162f349613253a63797327e42d65553e29389
title: Crear gráficos de líneas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/buildexamples_line.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/buildexamples_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 947888624bcaa9ce2d9498ef272489654ddd651fab915f272067bfe41f4784d1
description: Build a line chart to visualize a sequence of values and trends over time.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear gráficos de líneas

Los gráficos de líneas conectan puntos de datos individuales en una vista. Proporcionan una forma sencilla de visualizar una secuencia de valores y son útiles para visualizar tendencias a lo largo del tiempo o para pronosticar valores futuros. Para obtener más información sobre el tipo de marcas de línea, consulte [Marca de línea](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_marktypes.htm#LineMark).

**Nota:** en las vistas que utilizan el tipo de marca de línea, puede usar la propiedad Ruta en la tarjeta Marcas para cambiar el tipo de marca de línea (lineal, paso o salto) o codificar datos conectando marcas en un orden de trazado concreto. Para obtener más información, consulte [Propiedades de ruta](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_markproperties.htm#PathProp) en la [Controlar la apariencia de las marcas en la vista](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_markproperties.htm).

Para crear una vista que muestre la suma de las ventas y la suma de las ganancias para todos los años y que, además, use el pronóstico para determinar una tendencia, siga estos pasos:

1. Conéctese a la fuente de datos Muestra - Supertienda (si es necesario, puede descargarla desde la [página de datos de muestra de Tableau Public](https://public.tableau.com/app/learn/sample-data)).
2. Arrastre la dimensión Fecha de envío hasta Columnas. Tableau agrega las fechas por año y crea encabezados de columna.
3. Arrastre la medida Ventas hasta Filas. Tableau agrega Ventas como SUM y muestra un gráfico de líneas simple.
4. Arrastre la medida Ganancias a Filas y suéltela a la derecha de la medida Ventas. Tableau crea ejes separados a lo largo del margen izquierdo para Ventas y Ganancias.
    
    ![Gráfico de líneas con ejes separados a lo largo del margen izquierdo para Ventas y Ganancias.](/tableau/current/es-es/public/desktop/es-es/Img/line_1.png)

Como puede observar, la escala de los dos ejes es diferente: el eje Ventas se escala desde 0 $ a 700 000 $, mientras que el eje Ganancias se escala desde 0 $ hasta 100 000 $. Esto puede hacer que sea más difícil ver que los valores de ventas son mucho mayores que los valores de ganancias.

Puede crear un gráfico de líneas con dimensiones discretas o continuas.

- Las dimensiones _continuas_ muestran los datos con un eje lineal y continuo. Estos gráficos son útiles para mostrar tendencias y cambios proporcionales, especialmente cuando los puntos de datos no están espaciados uniformemente.
- Las dimensiones _discretas_ muestran datos con encabezados categóricos discretos. Estos gráficos son útiles para mostrar datos incrementales, como los períodos fiscales.

Para obtener más información sobre los tipos de datos discretos y continuos, consulte [Dimensiones y medidas, azul y verde.](https://help.tableau.com/current/pro/desktop/es-es/datafields_typesandroles.htm)

Al mostrar varias medidas en un gráfico de líneas, se pueden alinear o combinar ejes para que los usuarios puedan comparar los valores con mayor facilidad.

- Para obtener más información sobre cómo alinear los ejes, consulte [Comparar dos medidas usando ejes dobles](https://help.tableau.com/current/public/desktop/es-es/multiple_measures.htm#Dual).
- Para obtener más información sobre cómo obligar a usar el mismo eje en varias medidas, consulte [Combinar los ejes de múltiples medidas en un único eje](https://help.tableau.com/current/public/desktop/es-es/multiple_measures.htm#Blended).

Con cualquiera de estas opciones se puede crear un gráfico combinado para cambiar el tipo de marcas de una medida. Para obtener más información, consulte [Crear un gráfico de combinación (asignar diferentes tipos de marcas a las medidas)](https://help.tableau.com/current/public/desktop/es-es/multiple_measures.htm#Combo).

1. Arrastre el campo SUM(Ganancias) de Filas al eje Ventas para crear un eje combinado. Las dos barras paralelas de color verde claro indican que Ganancias y Ventas usarán un eje combinado cuando suelte el botón del ratón.
    
    ![Dos barras paralelas de color verde claro que indican que Ganancias y Ventas usarán un eje combinado en la visualización.](/tableau/current/es-es/public/desktop/es-es/Img/line_8.png)
    
    La vista se actualizará y será similar a la siguiente:
    
    ![Gráfico de líneas con ganancias y ventas utilizando un eje combinado.](/tableau/current/es-es/public/desktop/es-es/Img/line_9.png)
    
    La vista está parcialmente dispersa porque se trata de una suma de valores anuales. Además, la tendencia parece caer al final porque hay datos limitados para 2025.
2. Haga clic en la flecha desplegable del campo Año(\[Fecha de envío\]) en el estante Columnas y seleccione Mes en la parte inferior del menú de contenido para ver un rango continuo de valores durante el periodo de cuatro años.
    
    ![Menú contextual de la medida AÑO(fecha de envío) con la opción mes resaltada.](/tableau/current/es-es/public/desktop/es-es/Img/line_10.png)
    
    La vista resultante es mucho más detallada que la vista original:
    
    ![Gráfico de líneas que muestra un rango continuo de valores durante un período de cuatro años para ganancias de pedidos y ventas.](/tableau/current/es-es/public/desktop/es-es/Img/line_11.png)
    
    Como puede ver, los valores son mucho más elevados justo antes del final de cada año. Este patrón se conoce como _temporalidad_. Si habilita la característica de pronóstico en la vista, podrá ver si la tendencia (que parece ser temporal) continuará en el futuro.
3. Para añadir un pronóstico, en el panel Análisis, arrastre el modelo Pronóstico a la vista y, a continuación, suéltelo en Pronóstico.
    
    ![Modelo de pronóstico arrastrado desde el panel de Análisis a una vista.](/tableau/current/es-es/public/desktop/es-es/Img/line_13.png)
    
    De este modo, según el pronóstico de Tableau, la tendencia temporal continuará en el futuro:
    
    ![Gráfico de líneas que muestra un rango continuo de valores durante un período de cuatro años para ganancias de pedidos y ventas con pronósticos aplicados para mostrar una tendencia estacional en el futuro.](/tableau/current/es-es/public/desktop/es-es/Img/line_12.png)