---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7f8a786e05e00002d42891244617f60c4393641d05f002c6e8de9a1cf8c216a
title: Elegir el tipo de historia adecuado para su historia con datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/data_stories_story_types.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/data_stories_story_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f08c907a59ef044ccceb6a0828556a0c9ac3e5097d83b88e3bceeaeb984f4235
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Elija el tipo de historia adecuado para su historia con datos de Tableau Desktop

**Cambios importantes en las historias con datos de Tableau**

Historias con datos de Tableau se retiró en Tableau Desktop, Tableau Cloud, y Tableau Server en enero de 2025 (2025.1). Con los avances en las tecnologías del lenguaje natural, estamos desarrollando una interfaz mejorada que hará que sea más fácil hacer preguntas sobre sus datos y estar al tanto de los cambios. Para obtener más información, consulte [Cómo Tableau Pulse con Tableau AI está reinventando la experiencia de los datos.](https://www.tableau.com/es-es/blog/tableau-pulse-and-tableau-ai)

Cuando [Agregar una historia con datos de Tableau a un dashboard](https://help.tableau.com/current/public/desktop/es-es/data_stories_create.htm), es importante elegir el tipo correcto de historia para sus datos. ¿Quiere su historia sobre las tendencias a lo largo del tiempo? ¿O quiere su historia sobre dos valores que está comparando? Para ayudarlo a elegir la historia correcta, este tema describe los diferentes tipos de historias, incluido un ejemplo de cada tipo de historia.

## Continuo

Las historias continuas son mejores para analizar tendencias o avances a lo largo del tiempo.

Cuando crea una historia continua, incluye contenido para el rendimiento, los segmentos, la volatilidad y las líneas de tendencia. La historia también incluye análisis de contribución y correlación para historias que usan más de una dimensión. Para usar una historia continua, su hoja de trabajo debe tener:

- 1 dimensión que tiene entre 1 y 10 medidas
- 2 dimensiones y hasta 3 medidas

El siguiente ejemplo es una historia continua para un gráfico de líneas que tiene una sola dimensión y varias medidas:

![Gráficos de tres líneas con un ejemplo de historia continua](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_continuous.png)

## Discreto

Las historias discretas son mejores para comparar valores y comprender la distribución de datos en cada valor. Cuando crea una historia discreta, la historia incluye contenido sobre la distribución y las agrupaciones o clústeres en los datos. Y la historia incluye análisis de contribución para hojas de trabajo que usan múltiples dimensiones.

Considere usar una historia discreta cuando desee:

- Comprender los impulsores de sus indicadores clave de rendimiento (KPI) en los informes de ventas.
- Identificar y comprenda los valores atípicos rápidamente durante el descubrimiento de datos.
- Identificar tendencias que no son fácilmente observables en lo visual al realizar una auditoría.
- Descubrir información de utilización compleja al instante para el análisis geográfico.
- Identificar y mencionar relaciones clave, por ejemplo, entre ventas y ganancias.

Para usar una historia discreta, su hoja de trabajo debe tener:

- 1 dimensión que tiene entre 1 y 10 medidas
- 2 dimensiones y hasta 3 medidas

El siguiente ejemplo es una historia discreta para un gráfico de barras que tiene una sola dimensión y dos medidas:

![Un gráfico de barras con un ejemplo de historia discreta](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_discrete.png)

## Porcentaje del total

El porcentaje de historias completas es mejor para los gráficos circulares. Para usar un porcentaje de la historia completa, su hoja de trabajo debe tener:

- 1 dimensión
- 1 medida

El siguiente ejemplo es un porcentaje de toda la historia que usa un gráfico circular con una sola dimensión y una sola medida:

![Ejemplo de un gráfico circular con un porcentaje de la historia completa](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_percent.png)

## Diagrama de dispersión

Las historias de diagramas de dispersión son mejores para comprender la relación entre dos medidas. Cuando crea una historia de diagrama de dispersión, la historia incluye contenido sobre la relación (regresión) entre dos medidas. Y la historia incluye contenido sobre grupos (clústeres) dentro de los datos, cuando existen.

Considere usar una historia de diagrama de dispersión cuando desee:

- Señalar las relaciones entre dos medidas para identificar el impacto (análisis de regresión).
- Identificar y comprenda los valores atípicos que están por encima o por debajo de los umbrales definidos.
- Analizar cómo se distribuyen tus datos.

Para usar una historia de diagrama de dispersión, su hoja de trabajo debe tener:

- 1 dimensión
- 2 o 3 medidas

**Nota:** Cuando crea su historia de diagrama de dispersión, la primera medida que selecciona se trata como la variable independiente y la segunda medida es la variable dependiente.

El siguiente ejemplo es una historia de diagrama de dispersión que utiliza un diagrama de dispersión que tiene una sola dimensión y dos medidas:

![Un gráfico de diagramas de dispersión con un ejemplo de historia de diagramas de dispersión](/tableau/current/es-es/public/desktop/es-es/Img/data_stories_scatter.png)