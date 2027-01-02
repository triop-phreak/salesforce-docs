---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07864e783b7f8714d4d571856babae9dfd6748efe56e40ddc9eddf954ef1d2aa
title: Seleccionar un modelo predictivo
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/predictions_choosing_model.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/predictions_choosing_model.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b42dfd1463b630697e8bf60d9501ddb133b8a660bd57b0fb2b83a9d2dc563e8
description: Choose a predictive model among linear, regularized, and Gaussian process regression.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Seleccionar un modelo predictivo

Las funciones de modelado predictivo admiten regresión lineal, regresión lineal regularizada y regresión de proceso gaussiano. Estos modelos admiten diferentes casos de uso y tipos de predicción y tienen diferentes limitaciones.

## Modelos compatibles

### Regresión lineal

[La regresión lineal](https://en.wikipedia.org/wiki/Linear_regression) (también conocida como regresión de mínimos cuadrados ordinarios, u OLS) se suele utilizar cuando hay uno o más predictores que tienen una relación lineal entre la predicción y el destino de predicción, no se ven afectados por las mismas condiciones subyacentes y no representan dos instancias de los mismos datos (por ejemplo, ventas expresadas en dólares y euros). La regresión lineal es el modelo predeterminado para las funciones de modelado predictivo en Tableau; si no especifica un modelo, se utilizará la regresión lineal. Puede especificar explícitamente este modelo mediante la inclusión de **"model=linear"** como primer argumento en el cálculo de la tabla.

#### Ejemplo:

`MODEL_QUANTILE(   "model=linear",   0.5,   SUM([Sales]),   ATTR(DATETRUNC('month',([Order Date]))   )`

### Regresión lineal regularizada

[La regresión lineal regularizada](https://en.wikipedia.org/wiki/Regularized_least_squares) se suele utilizar cuando hay una relación lineal aproximada entre dos o más variables independientes, también conocida como [multicolinealidad](https://en.wikipedia.org/wiki/Multicollinearity). Esto se observa con frecuencia en conjuntos de datos del mundo real. Para utilizar este modelo en lugar de la regresión lineal predeterminada, incluya **"model=rl"** como primer argumento en el cálculo de la tabla.

#### Ejemplo:

`MODEL_QUANTILE(   "model=rl",   0.5,   SUM([Sales]),   ATTR(DATETRUNC('month',([Order Date]))   )`

### Regresión del proceso gaussiano

[La regresión del proceso gaussiano](https://en.wikipedia.org/wiki/Gaussian_process) se suele utilizar al generar predicciones en un dominio continuo, como el tiempo o el espacio, o cuando hay una relación no lineal entre la variable y el destino de predicción. La regresión del proceso gaussiano en Tableau debe tener una única dimensión **ordenada** como predictor, pero puede incluir varias dimensiones **desordenadas** como predictores. Tenga en cuenta que las medidas no se pueden utilizar como predictores en la regresión de procesos gaussianos en Tableau. Para utilizar este modelo en lugar de la regresión lineal predeterminada, incluya **"model=gp"** como primer argumento en el cálculo de la tabla.

**Nota:** Una dimensión _ordenada_ es cualquiera cuyos valores se pueden secuenciar, como un mes. Una dimensión _desordenada_ es cualquiera cuyos valores no tienen una secuencia inherente, como el género o el color.

#### Ejemplo:

`MODEL_PERCENTILE(   "model=gp",   AVG([Days to Ship Actual]),   ATTR(DATETRUNC('month',([Order Date])))   )`

  

Como guía, puede utilizar los siguientes criterios para seleccionar su modelo:

- **Regresión lineal (predeterminada):** se usa cuando solo tiene un predictor y ese predictor tiene una relación lineal con la métrica de destino.
- **Regresión lineal regularizada:** se usa cuando tiene varios predictores, especialmente cuando esos predictores tienen una relación lineal con la métrica de destino y esos predictores probablemente se ven afectados por relaciones o tendencias subyacentes similares.
- **Regresión del proceso gaussiano:** se usa cuando se tienen predictores de tiempo o espacio, o cuando se utilizan predictores que podrían no tener una relación lineal con la métrica de destino.