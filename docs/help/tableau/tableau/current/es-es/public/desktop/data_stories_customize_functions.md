---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de2da56ff05039ed134b8667a3f7b40c218b8b64df353fd7c1027d737b555863
title: "Personalizar su Historia con datos de Tableau: funciones"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/data_stories_customize_functions.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/data_stories_customize_functions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a1ae4567e88935554829911bee1567ac17f05630027b828c881126cfc04fe118
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Personalizar su Historia con datos de Tableau: funciones

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

Si desea personalizar su historia con datos de Tableau con una función, es útil saber qué funciones puede usar, qué hace cada función y qué dimensiones y medidas necesitará para cada función.

Aprenda a [Agregar funciones](https://help.tableau.com/current/public/desktop/es-es/data_stories_customize.htm#Add) a su historia con datos.  
  

Haga clic en una letra para ver las funciones que empiezan por dicha letra. Si no hay ninguna función que empiece por esa letra, se mostrarán las funciones que empiecen por la siguiente letra del alfabeto. También puede pulsar Ctrl + F (Comando + F en un Mac) para abrir un cuadro de búsqueda que puede utilizar para buscar una función concreta en la página.

[A](#A) [B](#C) [C](#C) [D](#D) [E](#E) [F](#F) [G](#G) [H](#H) [I](#I) [J](#L) [K](#L) [L](#L) [M](#M) [N](#N) [O](#P) [P](#P) [Q](#R) [R](#R) [S](#S) [T](#T) [U](#U) [V](#V) [W](#W) [X](#X) [Y](#Y) [Z](#Z)

  

#### Promedio

Descripción: el valor absoluto la medida dada.

Sintaxis: Average(dimension, measure, filterDimensionValue)  
  

#### Count (conteo)

Descripción: El número de valores de dimensión dentro de una dimensión determinada.

Sintaxis: Count(dimension)  
  

#### Diferencia

Descripción: la diferencia en los valores de medida entre los dos valores de dimensión proporcionados.

Sintaxis: Difference(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### DifferenceFromMean

Descripción: La diferencia entre la media y el valor de medida para el valor de dimensión dado.

Sintaxis: DifferenceFromMean(dimension, measure, firstDimensionValue, filterDimensionValue)  
  

#### Direction

Descripción: lenguaje que describe la dirección (p. ej., aumento o disminución) entre los valores de medida para los dos valores de dimensión proporcionados.

Sintaxis: Direction(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue, phrase)  
  

#### Ending Label

Descripción: El nombre del último período de la serie.

Sintaxis: Label(measure)  
  

#### EndingValue

Descripción: El valor en el último período de la serie para la medida dada.

Sintaxis: EndingValue(measure, filterDimensionValue)  
  

#### Label

Descripción: La etiqueta para la medida dada.

Sintaxis: Label(measure)  
  

#### LargestNegativeChangeDifference

Descripción: El valor de la mayor diferencia negativa entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestNegativeChangeDifference(measure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingLabel

Descripción: El nombre del período final para la mayor diferencia negativa entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestNegativeChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestNegativeChangeEndingValue

Descripción: El valor final de la mayor diferencia negativa entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestNegativeChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestNegativeChangePercentDifference

Descripción: El cambio porcentual de la mayor diferencia negativa entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestNegativeChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingLabel

Descripción: El nombre del período de inicio de la mayor diferencia negativa entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestNegativeChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestNegativeChangeStartingValue

Descripción: El valor inicial de la mayor diferencia negativa entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestNegativeChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeDifference

Descripción: El valor de la mayor diferencia negativa entre períodos, en términos porcentuales, en la serie dada.

Sintaxis: LargestNegativePercentChangeDifference(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingLabel

Descripción: El nombre del período final para la mayor diferencia negativa entre períodos, en porcentaje, en la serie dada.

Sintaxis: LargestNegativePercentChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeEndingValue

Descripción: El valor final de la mayor diferencia negativa entre períodos, en porcentaje, en la serie dada.

Sintaxis: LargestNegativePercentChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangePercentDifference

Descripción: El cambio porcentual de la mayor diferencia negativa entre períodos, sobre una base porcentual, en la serie dada.

Sintaxis: LargestNegativePercentChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingLabel

Descripción: El nombre del período de inicio de la mayor diferencia negativa entre períodos, sobre una base porcentual, en la serie dada.

Sintaxis: LargestNegativePercentChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestNegativePercentChangeStartingValue

Descripción: El valor inicial de la mayor diferencia negativa entre períodos, en porcentaje, en la serie dada.

Sintaxis: LargestNegativePercentChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestPositiveChangeDifference

Descripción: El valor de la mayor diferencia positiva entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestPositiveChangeDifference(measure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingLabel

Descripción: El nombre del período final para la mayor diferencia positiva entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestPositiveChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestPositiveChangeEndingValue

Descripción: El valor final de la mayor diferencia positiva entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestPositiveChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestPositiveChangePercentDifference

Descripción: El cambio porcentual de la mayor diferencia positiva entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestPositiveChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingLabel

Descripción: El nombre del período de inicio de la mayor diferencia positiva entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestPositiveChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestPositiveChangeStartingValue

Descripción: El valor inicial de la mayor diferencia positiva entre períodos, sobre una base absoluta, en la serie dada.

Sintaxis: LargestPositiveChangeStartingValue(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeDifference

Descripción: El valor de la mayor diferencia positiva entre períodos, sobre una base porcentual, en la serie dada.

Sintaxis: LargestPositivePercentChangeDifference(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingLabel

Descripción: El nombre del período final para la mayor diferencia positiva entre períodos, en porcentaje, en la serie dada.

Sintaxis: LargestPositivePercentChangeEndingLabel(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeEndingValue

Descripción: El valor final de la mayor diferencia positiva entre períodos, en porcentaje, en la serie dada.

Sintaxis: LargestPositivePercentChangeEndingValue(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangePercentDifference

Descripción: El cambio porcentual de la mayor diferencia positiva de un período a otro, sobre una base porcentual, en la serie dada.

Sintaxis: LargestPositivePercentChangePercentDifference(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingLabel

Descripción: El nombre del período de inicio de la mayor diferencia positiva entre períodos, en términos porcentuales, en la serie dada.

Sintaxis: LargestPositivePercentChangeStartingLabel(measure, filterDimensionValue)  
  

#### LargestPositivePercentChangeStartingValue

Descripción: El valor inicial de la mayor diferencia positiva entre períodos, en porcentaje, en la serie dada.

Sintaxis: LargestPositivePercentChangeStartingValue(measure, filterDimensionValue)  
  

#### LongestStreakDifference

Descripción: La diferencia sobre la racha más larga de aumentos o disminuciones consecutivas para la serie dada.

Sintaxis: LongestStreakDifference(measure, filterDimensionValue)  
  

#### LongestStreakDirection

Descripción: La dirección (positiva o negativa) de la racha más larga de aumentos o disminuciones consecutivas para la serie dada.

Sintaxis: LongestStreakDirection(measure, filterDimensionValue)  
  

#### LongestStreakEndingLabel

Descripción: El nombre del período final de la racha más larga de aumentos o disminuciones consecutivas para la serie dada.

Sintaxis: LongestStreakEndingLabel(measure, filterDimensionValue)  
  

#### LongestStreakEndingValue

Descripción: El valor final de la racha más larga de aumentos o disminuciones consecutivas para la serie dada.

Sintaxis: LongestStreakEndingValue(measure, filterDimensionValue)  
  

#### LongestStreakLength

Descripción: El mayor número de periodos de aumento o disminución consecutivos para la serie dada.

Sintaxis: LongestStreakLength(measure, filterDimensionValue)  
  

#### LongestStreakPercentDifference

Descripción: La diferencia porcentual sobre la racha más larga de aumentos o disminuciones consecutivas para la serie dada.

Sintaxis: LongestStreakPercentDifference(measure, filterDimensionValue)  
  

#### LongestStreakStartingLabel

Descripción: El nombre del período de inicio de la racha más larga de aumentos o disminuciones consecutivas para la serie dada.

Sintaxis: LongestStreakStartingLabel(measure, filterDimensionValue)  
  

#### LongestStreakStartingValue

Descripción: El valor inicial de la racha más larga de aumentos o disminuciones consecutivas para la serie dada.

Sintaxis: LongestStreakStartingValue(measure, filterDimensionValue)  
  

#### MaxLabel

Descripción: El nombre de la entidad con el valor máximo para la medida dada.

Sintaxis: MaxLabel(dimension, measure, filterDimensionValue)  
  

#### MaxValue

Descripción: El valor máximo para la medida dada.

Sintaxis: MaxValue(measure)  
  

#### Mediana

Descripción: El valor mediano para la medida dada.

Sintaxis: Median(dimension, measure, filterDimensionValue)  
  

#### MinLabel

Descripción: El nombre de la entidad con el valor mínimo para la medida dada. Sintaxis: MinLabel(dimension, measure, filterDimensionValue)  
  

#### MinValue

Descripción: El valor mínimo para la medida dada.

Sintaxis: MinValue(dimension, measure, filterDimensionValue)  
  

#### PercentDifference

Descripción: La diferencia porcentual en valores de medida entre los dos valores de dimensión proporcionados.

Sintaxis: PercentDifference(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### PercentOfWhole

Descripción: El porcentaje en valores de medida para un valor de dimensión dado sobre los valores de medida totales para esa dimensión.

Sintaxis: PercentOfWhole(dimension, measure, dimensionvalue, filterDimensionValue)  
  

#### PeriodLabel

Descripción: El nombre del enésimo período de la serie, comenzando en 1.

Sintaxis: PeriodLabel(index)  
  

#### PeriodLabelNewest

Descripción: el nombre del enésimo período de la serie, comenzando por el más nuevo y contando hacia atrás.

Sintaxis: PeriodLabelNewest(index)  
  

#### PeriodValue

Descripción: El valor de la medida dada en el período n de la serie, comenzando en 1.

Sintaxis: PeriodValue(measure, index, filterDimensionValue)  
  

#### PeriodValueNewest

Descripción: el valor de la medida dada en el período n de la serie, comenzando por el más reciente y contando hacia atrás.

Sintaxis: PeriodValueNewest(measure, index)  
  

#### Range

Descripción: La diferencia entre los valores máximo y mínimo para la medida dada.

Sintaxis: Range(dimension, measure, filterDimensionValue)  
  

#### SortAscendingLabel

Descripción: El nombre de la entidad de la medida dada clasificada en orden descendente en el rango dado (comenzando en 1).

Sintaxis: SortAscendingLabel(measure, rank, dimension, filterDimensionValue)  
  

#### SortAscendingValue

Descripción: El valor de la medida dada ordenada en orden ascendente en el rango dado (comenzando en 1).

Sintaxis: SortAscendingValue(measure, rank, dimension, filterDimensionValue)  
  

#### SortDescendingLabel

Descripción: El nombre de la entidad de la medida dada clasificada en orden descendente en el rango dado (comenzando en 1).

Sintaxis: SortDescendingLabel(measure, rank, dimension, filterDimensionValue)  
  

#### SortDescendingValue

Descripción: El valor de la medida dada ordenada en orden descendente en el rango dado (comenzando en 1).

Sintaxis: SortDescendingValue(measure, rank, dimension, filterDimensionValue)  
  

#### StartingLabel

Descripción: El nombre del primer período de la serie.

Sintaxis: StartingLabel()  
  

#### StartingValue

Descripción: El valor en el primer período de la serie para la medida dada.

Sintaxis: StartingValue(measure, filterDimensionValue)  
  

#### StartToFinishDifference

Descripción: La diferencia entre los valores del primer y último período de la serie dada.

Sintaxis: StartToFinishDifference(measure, filterDimensionValue)  
  

#### StartToFinishPercentDifference

Descripción: La diferencia porcentual entre los valores del primer y último período de la serie dada.

Sintaxis: StartToFinishPercentDifference(measure, filterDimensionValue)  
  

#### StdDev

Descripción: El valor de desviación estándar para la medida dada.

Sintaxis: StdDev(dimension, measure, filterDimensionValue)  
  

#### Suma

Descripción: la suma de los valores de medida para los dos valores de dimensión proporcionados.

Sintaxis: Sum(dimension, measure, firstDimensionValue, secondDimensionValue, filterDimensionValue)  
  

#### Total

Descripción: El valor total de la suma para la medida dada.

Sintaxis: Total(dimension, measure, filterDimensionValue)  
  

#### Valor

Descripción: El valor de la métrica para una dimensión, medida y valor de dimensión dados.

Sintaxis: Value(dimension, measure, dimension value, filterDimensionValue)  
  

#### Z-Score

Descripción: La puntuación z para la medida dada.

Sintaxis: Z-Score(dimension, measure, firstDimensionValue, filterDimensionValue)