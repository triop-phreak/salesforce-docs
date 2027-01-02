---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4873c4ae23857ce88cf6fcdc55035a1bbaba7259bc5656895a3cfc0bb9b67a7e
title: Crear un campo calculado simple
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/calculations_calculatedfields_formulas.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_formulas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6350c80363dad24975654a41b05fec36548aa129acd0d5effb9e8163115ada7d
description: Create a simple calculated field, such as Profit Ratio, using a formula from existing fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Crear un campo calculado simple

En ocasiones, la fuente de datos no contiene un campo (o una columna) que es necesario para el análisis. Por ejemplo, puede que contenga los campos de los valores de Ventas y Ganancias, pero no los de Coeficiente de ganancias. Si es el caso, puede crear un campo calculado para Coeficiente de ganancias usando datos de los campos Ventas y Ganancias.

En este tema se muestra un ejemplo de cómo crear un campo calculado simple.

## Paso 1: crear el campo calculado

1. En una hoja de trabajo de Tableau, seleccione Análisis > Crear campo calculado.
2. En el editor de cálculo que se abre, póngale un nombre al campo calculado. En este ejemplo, el campo calculado se llama **Coeficiente de ganancias**.

## Paso 2: escribir la fórmula

1. En el editor de cálculo, escriba la siguiente fórmula:
    
    SUM(\[Profit\])/SUM(\[Sales\])
    
    Las fórmulas son una combinación de funciones, campos y operadores. Si desea más información sobre la creación de fórmulas en Tableau, consulte [Redactar cálculos en Tableau](https://help.tableau.com/current/public/desktop/es-es/functions_operators.htm) y [Funciones en Tableau](https://help.tableau.com/current/public/desktop/es-es/functions.htm).
2. Cuando haya terminado, haga clic en **Aceptar**. El nuevo campo calculado se añade al panel Datos con un = delante del icono del tipo de datos para indicar que es un campo calculado.

Ahora ya puede usar el campo calculado en la vista.

## Compruebe su trabajo. Observe cómo se crea un campo calculado simple en acción:

## Consulte también

[Comenzar a usar los cálculos en Tableau](https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_create.htm)

[Redactar cálculos en Tableau](https://help.tableau.com/current/public/desktop/es-es/functions_operators.htm)

[Funciones en Tableau](https://help.tableau.com/current/public/desktop/es-es/functions.htm)

[Crear expresiones de nivel de detalle en Tableau](https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_lod.htm)

[Transformar valores con cálculos de tablas](https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations.htm)