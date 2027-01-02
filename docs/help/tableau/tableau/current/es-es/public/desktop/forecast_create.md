---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbce6d84bfabaa3e39802895e63084af263a2c45fd348ed432eaba35a2e57f77
title: Crear un pronóstico
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2593513a9eb8bb2b5a39f4cfcd2b9d8cff74aaf4132486673b73f02ea05e3723
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Crear un pronóstico

Para crear un pronóstico, su vista debe usar al menos una dimensión de fecha y una medida.

Para activar el pronóstico, haga clic con el botón derecho (Control clic en Mac) sobre la visualización y seleccione Pronóstico > Mostrar pronóstico o bien elija Análisis > Pronóstico > Mostrar pronóstico.

En los siguientes ejemplos se indica la estructura admitida al crear un pronóstico.

- El campo que desea pronosticar se encuentra en el estante Filas y un campo de fecha continua está en el estante Columnas.
- El campo que desea pronosticar se encuentra en el estante Columnas y un campo de fecha continua está en el estante Filas.
- El campo que desea pronosticar en los estantes Filas o Columnas y las fechas discretas están en los estantes Filas o Columnas. Al menos uno de los niveles de fecha incluidos debe ser Año.
- El campo que desea pronosticar se encuentra en la tarjeta Marcas y en Filas, Columnas y Marcas se encuentra un conjunto de fechas continuas o fechas discretas.

**Nota**: También puede crear un pronóstico cuando no hay ninguna dimensión de fecha, siempre y cuando haya una dimensión en la vista que contenga valores enteros. Consulte [Pronóstico cuando no hay fechas en la vista](https://help.tableau.com/current/public/desktop/es-es/forecast_no_date.htm).

Con el pronóstico activado, Tableau visualiza los valores futuros estimados de la medida, adicionalmente a los valores históricos reales. Los valores estimados se muestran de manera predeterminada con un tono más claro del mismo color utilizado para los datos históricos.

![Un gráfico de líneas que representa las tendencias de ventas de 2011 a 2016.](/tableau/current/es-es/public/desktop/es-es/Img/forecast.png)

## Intervalos de predicción

El área sombreada en la imagen anterior muestra un intervalo de predicción de un 95% para el pronóstico. Es decir, el modelo determinó que existe una probabilidad de un 95% de que el valor de venta esté en el área sombreada para el período del pronóstico. Puede configurar el percentil de nivel de confianza para las bandas de predicción y si las bandas de predicción se incluyen en el pronóstico mediante la opción Mostrar intervalos de predicción del cuadro de diálogo Opciones de pronóstico:

![Un menú desplegable con opciones para intervalos de predicción: 90 %, 95 % y 99 %.](/tableau/current/es-es/public/desktop/es-es/Img/forecast_prediction_intervals.png)

Desmarque la casilla de verificación si no desea mostrar las bandas de predicción en los pronósticos. Para configurar el intervalo de predicción, seleccione uno de los valores o ingrese un valor personalizado. Entre más bajo sea el percentil que configure para el nivel de confianza, más estrechas serán las bandas de predicción.

La forma en que se muestren sus intervalos de predicción depende del tipo de marca de sus marcas pronosticadas:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo de marca de pronóstico</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Intervalos de predicción mostrados usando</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Línea</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Bandas</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Forma, cuadrado, círculo o barra</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Bigotes</td></tr></tbody></table>

En el siguiente ejemplo, los datos de pronóstico se indican con círculos de sombreado más claro, y los intervalos de predicción se indican con líneas que terminan en bigotes:

![Un diagrama de dispersión que muestra las ganancias por ventas para los años fiscales 2010 a 2015.](/tableau/current/es-es/public/desktop/es-es/Img/forecast_scatterplot.png)

## Mejora de los pronósticos

Para cada valor de pronóstico, considere verificar la calidad o precisión de su pronóstico; para ello, arrastre otra instancia de la medida del pronóstico desde la ventana Datos al estante Detalles de la tarjeta Marcas y luego, tras hacer clic con el botón derecho en el cambpo para abrir el menú contextual, elija una de las opciones disponibles:

![Un menú desplegable que muestra opciones para editar la fórmula de pronóstico, ver los resultados del pronóstico y controlar la descripción emergente.](/tableau/current/es-es/public/desktop/es-es/Img/ForecastEnhance2.png)

Para obtener las descripciones de estas opciones, consulte [Resultados del campo Pronóstico](https://help.tableau.com/current/public/desktop/es-es/forecast_field_results.htm).

Puede repetir el proceso y agregar otros tipos de resultado para cada valor de pronóstico. Consulte "Cambiar el tipo de resultado del pronóstico" en [Resultados del campo Pronóstico](https://help.tableau.com/current/public/desktop/es-es/forecast_field_results.htm) para obtener información sobre cómo cambiar el tipo de resultado.

Al agregar estos tipos de resultados al estante Detalles, agrega información sobre el pronóstico a la descripción emergente para todas las marcas que están basadas en datos pronosticados.

![Una descripción emergente del pronóstico para abril de 2015 muestra ventas por valor de 54 753 USD.](/tableau/current/es-es/public/desktop/es-es/Img/ForecastEnhance.png)