---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cdc40f4d1a8ccd1359392845c0aea04080e3c18e2589c98ecde611e310c73332
title: "Configurar los ajustes de Historias con datos: análisis"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/data_stories_analytics.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/data_stories_analytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1427a67d2d9aa971bfe5992d5390e423973d1a9e4cc2edbb801d4844ec521255
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Configurar los ajustes de Historias con datos: análisis

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

Dentro de su historia con datos de Tableau, puede elegir sobre qué análisis escribir y cuándo escribir esos análisis. Hay diferentes tipos de análisis disponibles según su tipo de historia y cuántas dimensiones y medidas tiene su historia. Sin embargo, los análisis no se admiten actualmente para tipos de historias de diagramas de dispersión. Para obtener más información, consulte [Elija el tipo de historia adecuado para su historia con datos de Tableau Desktop](https://help.tableau.com/current/public/desktop/es-es/data_stories_story_types.htm).

## Configurar análisis para su historia

1. [Agregar una historia con datos de Tableau a un dashboard](https://help.tableau.com/current/public/desktop/es-es/data_stories_create.htm).
2. Desde su dashboard, haga clic en el ícono de Configuración en la esquina superior izquierda de su objeto Historia con datos.
3. En el cuadro de diálogo Historia con datos, haga clic en la pestaña Análisis.
4. Haga clic en los interruptores para activar diferentes tipos de análisis.
5. Para Segmentos y Línea de tendencia, expanda Configuración para establecer umbrales para realizar esos análisis.
6. Haga clic en Guardar.

## Comprender los diferentes tipos de análisis

### Correlación

Utilice Correlación para identificar correlaciones estadísticas verdaderas entre dos series. Si tiene más de dos series, todas las combinaciones se analizan en busca de correlaciones. Por ejemplo, puede activar Correlación para identificar cuándo dos productos se compran juntos a menudo.

### Agrupación

Utilice la agrupación en clústeres para identificar distintos grupos de puntos de datos (conglomerados) mediante un único análisis estadístico. Por ejemplo, puede activar la agrupación en clústeres para identificar cuándo un producto es muy popular en una región geográfica específica.

### Distribución

Utilice Distribución para clasificar los puntos de datos entre sí utilizando observaciones no estadísticas, como la media, la mediana, el sesgo, etc. Por ejemplo, puede activar la Distribución para identificar qué producto tiene el índice de beneficio más alto.

### Segmentos

Use Segmentos para resaltar cambios notables en puntos de datos dentro de una serie. Primero, establezca el porcentaje mínimo de cambio sobre el que desea que se escriba en un segmento. Los cambios que caen por debajo de su umbral definido no se mencionan. Por ejemplo, si establece el umbral de su segmento para cambios superiores al 60 %, entonces su historia no escribe sobre un punto mínimo en una serie temporal que presenta una disminución del 30 %.

Una vez que haya establecido su umbral, elija Aplicar formato y establezca el porcentaje mínimo de cambio que desea formatear.

### Línea de tendencia

Utilice la línea de tendencia para calcular una línea de mejor ajuste lineal e identificar los datos que se encuentran dentro de un porcentaje definido de confianza. Los datos que tienen una alta variabilidad tienen un nivel de confianza más bajo que los datos que son más consistentes, y ese nivel de confianza afecta si se escriben las líneas de tendencia. Puede usar líneas de tendencia para historias que tienen una dimensión y una medida, o puede usar líneas de tendencia en un desglose. Para obtener más información acerca de los desgloses, consulte [Configurar los ajustes de Historia con datos de Tableau: narrativa](https://help.tableau.com/current/public/desktop/es-es/data_stories_narrative.htm).

Establezca el porcentaje mínimo de confianza para su línea de tendencia. Si establece su umbral en 95 %, pero se puede dibujar una línea de tendencia con un 90 % de confianza, entonces su historia no escribe sobre líneas de tendencia. Una vez que haya establecido su umbral, elija si Aplicar formato. Luego establezca el porcentaje mínimo de cambio que desea formatear.

Historias con datos de Tableau sobre líneas de tendencia comunican el cambio absoluto durante un período. La historia escrita sobre su línea de tendencia varía según el nivel de detalle que establezca para su historia. Si su historia usa mucha verbosidad, entonces su historia escribe sobre el valor R-cuadrado, que es un concepto estadístico que cuantifica qué tan bien se ajustan sus datos a la línea de tendencia. Para obtener más información sobre la configuración de verbosidad, consulte [Configurar los ajustes de Historia con datos de Tableau: narrativa](https://help.tableau.com/current/public/desktop/es-es/data_stories_narrative.htm).

Dentro de la configuración de la línea de tendencia, también puede elegir cuántos períodos en el futuro desea que su historia escriba predicciones. Cuando usa predicciones, su historia usa la pendiente y la intersección de la línea de tendencia para calcular los valores pronosticados para períodos futuros. La confianza de la predicción agrega límites superior e inferior al umbral de confianza que establece para las líneas de tendencia. Puede usar predicciones cuando su historia tiene al menos 30 puntos de datos que son lineales.

### Volatilidad

Utilice la volatilidad para analizar las desviaciones estándar a lo largo del tiempo. Por ejemplo, use Volatilidad cuando desee que su historia escriba sobre valores que se encuentran fuera del rango promedio para sus datos.

## Desglosar cómo se utilizan los análisis para generar historias

En este punto, es posible que se pregunte cómo funcionan los análisis para diferentes tipos de historias. Echemos un vistazo a un ejemplo para cada tipo de historia y analicemos cada oración de la historia.

### Comprender el análisis para historias discretas

Debido a que las historias continuas miden las tendencias a lo largo del tiempo, Historias con datos escribe sobre rendimiento, progresión, promedios, totales, rachas, volatilidad, segmentos y predicciones.

El siguiente ejemplo de una historia continua es sobre las ventas por mes:

![Una historia de ejemplo con información de texto sobre las ventas por mes. El texto de esta imagen se transcribe en la siguiente tabla.](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_continuous_analytics.png)

<table style="border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ejemplo de historia</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Desglose de la historia</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Las ventas promedio fueron de <b>47&nbsp;858 $</b> en los <b>48</b> meses.</li><li>El valor mínimo fue de <b>4520 $</b> (febrero de 2014) y el máximo de <b>118&nbsp;448&nbsp;$</b> (noviembre de 2017).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Las primeras dos oraciones usan funciones de promedio y rango para escribir sobre los valores promedio, máximo y mínimo a lo largo del período que está analizando.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Las ventas aumentaron un <b>489 %</b> en el transcurso de la serie, pero terminaron con una tendencia a la baja, disminuyendo en el último mes.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La tercera oración se refiere al rendimiento general de la medida durante el período. Por ejemplo, una oración puede referirse a si las ventas aumentaron, disminuyeron o tuvieron una tendencia diferente durante un período específico.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>El mayor aumento individual en porcentaje se produjo en marzo de 2014 (<b>+1132 %</b>). Sin embargo, el aumento individual más grande en términos absolutos ocurrió en septiembre de 2014 (<b>+53&nbsp;868 $</b>).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La cuarta oración utiliza el análisis de progresión. Esta oración escribe sobre el mayor aumento y disminución con base en la medida durante el período utilizando tanto una base porcentual como una base absoluta.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>De las <b>tres</b> series, la relación más fuerte fue entre Corporate y Home Office, que tuvo una correlación positiva moderada, lo que sugiere que a medida que uno (Corporate) aumenta, el otro (Home Office) generalmente también lo hace, o viceversa.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Esta oración es una idea de <b>correlación</b>. Este tipo de información analítica escribe sobre correlaciones notables entre diferentes series en sus datos.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Las ventas experimentaron un carácter cíclico, repitiendo cada ciclo aproximadamente cada <b>12</b> meses. También hubo un patrón de ciclos más pequeños que se repetían cada <b>tres</b> meses.</li><li>Las ventas tuvieron un <b>pico positivo significativo entre octubre de 2014 (31&nbsp;453 $) y febrero de 2015 (11&nbsp;951&nbsp;$), aumentando a 78&nbsp;629 $ en noviembre de 2014</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Esta oración es una percepción del <b>segmento</b>. Este tipo de información analítica escribe sobre aumentos y disminuciones notables a lo largo del tiempo.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>La <b>tendencia lineal general de la serie aumentó a 902 $ por mes</b> para un cambio absoluto de <b>42&nbsp;394 $</b> en el transcurso de la serie. Si esta tendencia continúa durante el próximo mes, se <b>pronostica que las ventas rondarán los 69&nbsp;958 $</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Esta frase es una idea de la <b>línea de tendencia</b>. Este tipo de información escribe sobre qué tan bien las tendencias se ajustan a sus datos con un cierto porcentaje de confianza, y las líneas de tendencia le permiten hacer predicciones basadas en tendencias históricas.</td></tr></tbody></table>

### Comprender el análisis para historias discretas

Dado que las historias discretas le permiten comparar valores y comprender la distribución de los datos, la historia escribe sobre distribución, promedios, totales y agrupaciones o conglomerados en los datos.

El siguiente ejemplo de una historia discreta es sobre ventas por producto:

![Una historia de ejemplo con información de texto sobre las ventas por producto. El texto de esta imagen se transcribe en la siguiente tabla.](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_discrete_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ejemplo de historia</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Desglose de la historia</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Las ventas totales son de <b>2,3</b> millones de dólares en los <b>17</b> productos.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La primera oración calcula el valor total de su medida.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Las Ventas de <b>2,3</b> millones de dólares fueron impulsadas por <u>Teléfonos</u> con <b>330&nbsp;007&nbsp;$</b>, <u>Sillas</u> con <b>328&nbsp;449 $</b>, y <u>Almacenamiento</u> con <b>223&nbsp;844 $</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La segunda oración escribe sobre los controladores de dimensión. En este ejemplo, los impulsores de dimensión son los productos que más contribuyeron a las ventas totales.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>La distribución tiene un sesgo positivo, ya que el promedio de <b>135&nbsp;129&nbsp;$</b> es mayor que la mediana de <b>114&nbsp;880&nbsp;$</b>.</li><li>Las ventas están relativamente concentradas con el <b>78&nbsp;%</b> del total representado por <b>ocho</b> de los <b>17</b> productos (<b>47&nbsp;%</b>).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Las oraciones tercera y cuarta analizan la distribución de los datos. Esto analiza los promedios, las medianas, la concentración de datos (si existe) y cómo los datos están sesgados. Esto ayuda a identificar cuán equilibradas se comparan estas variables agrupadas entre sí.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Los <b>dos</b> productos principales se combinan para más de una cuarta parte (<b>29 %</b>) de las ventas totales.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Esta oración usa <span class="uicontrol">Agrupación</span> para escribir sobre medidas que se pueden agrupar. Esto ayuda a identificar si hay grupos distintos que se destacan en los datos.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li><u>Teléfonos</u> (<b>330&nbsp;007 $</b>) es más de dos veces mayor que el promedio de los <b>17</b> productos.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">La oración final escribe sobre valores atípicos notables.</td></tr></tbody></table>

### Comprender los análisis para historias de diagramas de dispersión

Los tipos de historias de diagramas de dispersión se utilizan para comprender la relación entre dos medidas y, por ese motivo, las historias de diagramas de dispersión requieren 2 o 3 medidas. El análisis de diagrama de dispersión escribe sobre la relación (regresión) entre dos medidas, y escribe sobre grupos (clústeres) dentro de los datos, si existen.

El siguiente ejemplo de una historia de diagrama de dispersión trata sobre las ganancias y las ventas en una dimensión:

![Una historia de ejemplo con información de texto sobre ganancias y ventas. El texto de esta imagen se transcribe en la siguiente tabla.](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_scatter_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ejemplo de historia</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Desglose de la historia</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>A medida que aumentó la cantidad y aumentaron las ganancias, las ventas aumentaron según los datos proporcionados. Específicamente, cuando la cantidad aumentó en <b>1</b>, las ventas aumentaron <b>49,55&nbsp;$</b>, y cuando las ganancias aumentaron en <b>1,00&nbsp;$</b>, las ventas aumentaron <b>1,20&nbsp;$</b>.</li><li>Pocos clientes se desviaron de esta relación general, lo que indica un buen ajuste.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Las dos primeras oraciones funcionan con análisis de regresión. La regresión muestra cómo una medida afecta a otra. Note que en la primera oración, la historia ha identificado una relación entre ganancias y ventas.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Cuando se organizan en grupos de ganancias, cantidades y valores de ventas similares, se destaca un grupo distinto. Hubo <b>651</b> clientes que tuvieron valores de utilidad entre <b>-6626&nbsp;$</b> y <b>1488&nbsp;$</b>, cantidad entre <b>2</b> y <b>122</b> y ventas entre <b>4,83&nbsp;$</b> y <b>5690&nbsp;$</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La tercera oración se deriva de la agrupación. El análisis de agrupamiento intenta identificar grupos o agrupaciones clave en todas las variables de los datos.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><u>Tamara Chand</u>, <u>Raymond Buch</u> y <u>Sanjit Chand</u>, entre otros, fueron valores atípicos con altos valores de ganancias y ventas. Sean Miller se destacó con una baja ganancia y un alto valor de ventas.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La cuarta oración está escrita sobre valores atípicos: valores que caen significativamente por encima o por debajo del promedio.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>El valor mínimo de ganancia es <b>-6626&nbsp;$</b> (<u>Cindy Stewart</u>) y el valor máximo es de <b>8981&nbsp;$</b> (<u>Tamara Chand</u>), una diferencia de <b>15&nbsp;608&nbsp;$</b>. La ganancia promedio por cliente es de <b>361&nbsp;$</b> y la mediana es de <b>228&nbsp;$</b>.</li><li>El valor mínimo para la cantidad es <b>2</b> (<u>Anthony O'Donnell</u>) y el valor máximo es <b>150</b> (<u>Jonathan Doherty</u>), una diferencia de <b>148</b>. La cantidad media por cliente es <b>47,76</b> y la mediana es <b>44</b>.</li><li>La distribución de las ventas oscila entre <b>4,83&nbsp;$</b> (<u>Thais Sissman</u>) y <b>25&nbsp;043&nbsp;$</b> (<u>Sean Miller</u>), una diferencia de <b>25&nbsp;038&nbsp;$</b>. El promedio de ventas por cliente es de <b>2897&nbsp;$</b> y la mediana es <b>de 2256&nbsp;$</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Las oraciones restantes para las historias de diagramas de dispersión usan análisis de rango y promedio para escribir ideas.</td></tr></tbody></table>

### Comprender el análisis del porcentaje de historias completas

Los tipos de porcentaje de historia completa son mejores para comprender qué parte de un todo representa una dimensión o medida.

El siguiente ejemplo de un porcentaje de toda la historia se trata de ventas por segmento:

![Una historia de ejemplo con información de texto sobre las ventas por segmento. El texto de esta imagen se transcribe en la siguiente tabla.](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_pie_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Ejemplo de historia</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Desglose de la historia</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>La suma total (ventas) es de 2,3 millones en las tres entidades.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La primera oración calcula el valor total de su medida.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>El SUM(Ventas) de 2,3 millones fue impulsado por Consumer con 1,2 millones, Corporate con 706&nbsp;146 y Home Office con 429&nbsp;653.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">La segunda oración escribe sobre los impulsores. En este ejemplo, los impulsores son los segmentos que más contribuyeron a las ventas totales.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>El valor mínimo es de 429&nbsp;653 (Home Office) y el máximo de 1,2 millones (Consumer), una diferencia de 731&nbsp;748, promediando 765&nbsp;734.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">La oración final analiza la distribución de los datos.</td></tr></tbody></table>