---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 79c744f0499253994e9f34d9f894a3ee79a5dfda1e4c0b0748c142b259a5dec2
title: Entender los cálculos en Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35f662a132b0b92e5e0a35cde257f25baa3fd52318bb1f0af409bf5747e3b7d4
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Entender los cálculos en Tableau

En esta serie se presentan los aspectos básicos para entender los cálculos en Tableau. En este tema aprenderá por qué y cuándo usar cálculos.

## Por qué usar cálculos

Los cálculos le permiten crear nuevos datos a partir de los que ya existen en su fuente de datos, así como realizar cálculos sobre sus datos. Esto le permite realizar un análisis complejo y añadir campos a su fuente de datos del modo que quiera y al instante.

## Cuándo usar los cálculos

El primer obstáculo para aprender a usar cálculos en Tableau es reconocer cuándo necesita usarlos de verdad. Puede utilizar los cálculos por muchos motivos. Estos son algunos ejemplos:

- Para segmentar datos
- Para convertir el tipo de datos de un campo; por ejemplo, convertir una cadena en una fecha.
- Para agregar datos
- Parar filtrar resultados
- Para calcular relaciones

Algunas situaciones comunes pueden ser:

- En su fuente de datos faltan los datos que necesita para su análisis.
    
    Por ejemplo, si tiene un campo de Sales (ventas) y Profit (ganancias) en su fuente de datos, pero quiere calcular el coste, puede _crear_ un campo de Cost (costes) usando una fórmula similar a la siguiente:
    
    `[Sales] - [Profit]`
    
    ![Crear un campo de coste utilizando una fórmula.](/tableau/current/es-es/pro/desktop/es-es/Img/calcs_understand_when2.gif)
- Quiere transformar los valores en la visualización.
    
    Por ejemplo, le puede interesar calcular la diferencia de ganancias de un año al otro. Puede usar un cálculo de tabla rápido para mostrar la diferencia de ganancias en la visualización.
    
    ![Crear un cálculo de tabla rápido.](/tableau/current/es-es/pro/desktop/es-es/Img/calcs_understand_when3.gif)
- Quiere clasificar los datos rápidamente.
    
    Por ejemplo, le puede interesar aplicar color rápidamente a los datos de la visualización como ganancias o pérdidas. Puede crear un campo calculado usando un cálculo similar al siguiente y después añadirlo a Color en la tarjeta Marcas.
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![Crear un campo calculado en Tableau.](/tableau/current/es-es/pro/desktop/es-es/Img/calcs_understand_when1.gif)

  

## Otros artículos de esta sección