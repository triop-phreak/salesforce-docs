---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0a35b25b4eebb41daa8551c3609e38d836bea49943c820904a34f677fbba84d
title: Funciones de modelado predictivo en visualizaciones de series temporales
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/predictions_future.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/predictions_future.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0629afde14c0bcbc5bc084cfd70a0467e6880fbc5036ba9edff695249f7ab9b0
description: Use predictive modeling functions to make predictions for future dates in time series.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Funciones de modelado predictivo en visualizaciones de series temporales

Este documento describe los pasos necesarios para extender un eje de tiempo en el futuro, de modo que usted pueda hacer predicciones para las fechas futuras usando las funciones del modelado predictivo.

Para ver cómo, siga el siguiente ejemplo.

## Paso 1: crear una visualización

1. En Tableau Desktop, conéctese a la fuente de datos guardada Muestra - Supertienda, que se incluye con Tableau.
2. Vaya a la hoja de cálculo Hoja 1.
3. Desde el panel Datos, arrastre la dimensión Fecha de pedido al estante Columnas.
4. Abra el menú contextual de la medida para cambiar su nivel de lista a Mes y Año:
    
    ![menú contextual de medida](/tableau/current/es-es/public/desktop/es-es/Img/predict-pill-list-level.png)
5. Arrastre Ganancias al estante Filas.

## Paso 2: crear un cálculo de predicción

1. Haga clic para abrir el menú Análisis en la parte superior y, a continuación, seleccione Crear campo calculado.
2. En el editor de cálculo, haga lo siguiente:
    
    - Nombre el cálculo: **Ganancia media del cuantil de predicción**.
    - Escriba la fórmula siguiente:
    
    `MODEL_QUANTILE(0.5, SUM([Profit]),ATTR(DATETRUNC('month', [Order Date])))`
    
    La función MODEL\_QUANTILE toma un cuantil determinado y predice valores basados en los predictores que introduzca. En este caso, el cuantil es 0,5, que predice y media. Queremos predecir el beneficio, por lo que la expresión de destino es SUM(\[Beneficio\]). Y puesto que queremos basar la predicción en el rendimiento pasado, necesitamos incluir la fecha como un predictor.
    
    **Nota:** Con las funciones de modelado predictivo, no puede mezclar argumentos agregados y no agregados. Puesto que la expresión de destino debe ser un agregado, también debe serlo el predictor. En este caso, usamos ATTR(DATETRUNC('mes', \[Fecha de pedido\])). Para obtener más información sobre el uso de funciones ATTR, consulte [Cuándo utilizar la función Atributo (ATTR)](https://kb.tableau.com/articles/howto/when-to-use-the-attribute-attr-function?lang=es-es).
3. Cuando haya terminado, haga clic en Aceptar.
    
    El cálculo de predicción ahora se agrega como un campo calculado en el panel Datos.

## Paso 3: añadir el cálculo de predicción a la vista

1. Arrastre el cálculo de predicción al estante Filas, a la derecha de SUM(Beneficio).
2. Haga clic con el botón derecho (Control + clic en un Mac) en la medida y seleccione Eje doble.
3. Para alinear los dos ejes de una gráfica de ejes dobles y lograr que tengan la misma escala, haga clic con el botón derecho (Control + clic en Mac) en el eje secundario, en este caso **Ganancia media del cuantil de predicción**, y seleccione Sincronizar ejes. Esto alinea la escala de los dos ejes.
    
    ![gráfico de líneas con curva de predicción y utilidad](/tableau/current/es-es/public/desktop/es-es/Img/predict-future-rev1.png)

## Paso 4: ampliar el intervalo de fechas y densificar los datos

El último paso es extender el eje horizontal hacia el futuro para que pueda agregar marcas más allá del intervalo de fechas actual.

1. Para ello, abra el menú contextual de la píldora MONTH(Order Date) y seleccione Extender rango de fechas.
2. En el cuadro de diálogo Extender rango de fechas, extienda el eje 16 meses:
    
    ![Extender el cuadro de diálogo Rango de fechas](/tableau/current/es-es/public/desktop/es-es/Img/predict-future-rev2.png)
    
    Tableau ha actualizado automáticamente la vista ampliando el eje horizontal e incluye predicciones sobre estas fechas futuras:
    
    ![gráfico de líneas con eje de fecha extendido hacia el futuro](/tableau/current/es-es/public/desktop/es-es/Img/predict-future-rev3.png)
    
    Observe que la línea de beneficio azul no se extiende hasta el final del gráfico. Sin embargo, la línea naranja que representa el cálculo de predicción, Quantile Predict Median Profit, se _extiende_ hasta el final del gráfico. Calcular los beneficios estimados para fechas futuras es un ejemplo de densificación de datos, que se produce cuando Tableau crea marcas adicionales en la vista para compensar [la falta de datos](https://help.tableau.com/current/pro/desktop/es-es/missing_values.htm). Los datos no se agregan a la fuente de datos subyacente. Las marcas simplemente se generan y se agregan a la vista.

**Nota:** Al ampliar un intervalo de fechas en el futuro, Tableau habilita automáticamente la opción Inferir propiedades de valores que faltan en el menú Análisis. Esto garantiza que los cálculos de predicción funcionarán en los valores que faltan. Para obtener más detalles sobre esta opción de menú, consulte [Modelado predictivo con marcas generadas](https://help.tableau.com/current/public/desktop/es-es/predictions_generated_marks.htm).  
  
Para obtener más información sobre la densificación de datos, consulte esta [publicación sobre densificación de datos](https://www.dataplusscience.com/DataDensification.html) de [Data Plus Science](https://www.dataplusscience.com/index.html).