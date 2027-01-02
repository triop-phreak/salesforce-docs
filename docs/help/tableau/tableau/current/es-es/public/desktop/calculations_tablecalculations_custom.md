---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 001d66e604918fdc9db32dc77b5c0874a9555cb031bf991b7a23f4add701efcb
title: Personalizar cálculos de tablas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/calculations_tablecalculations_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/calculations_tablecalculations_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 070ee2547b99f5e6ecc4f456ac42fa106471e1d71924687a8e157d40be5e6642
description: Customize table calculations with the Compute Using dropdown and build nested table calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Personalizar cálculos de tablas

Puede personalizar en cualquier momento un cálculo de tablas editando el cuadro de diálogo Cálculos de tablas, pero existen otras formas, más especializadas, de personalizar un cálculo de tablas.

## Personalizar un cálculo de tablas usando el menú contextual

Haga clic en un campo en la vista para ver un menú contextual con las formas de personalizar el campo. En un campo de la vista que tenga un cálculo de tablas, puede cambiar la opción de Calcular usando, es decir, la opción que determina la dirección y el alcance del cálculo con respecto a la estructura visual de la vista. Para hacerlo, haga clic en el campo y seleccione una opción de la lista Calcular usando.

Para los cálculos de tablas Diferencia desde, Diferencia de porcentaje desde y Porcentaje desde, también puede especificar un campo diferente a partir del cual se debe calcular la diferencia. Para hacerlo, haga clic en el campo y seleccione una opción de la lista Con respecto a. Las opciones son Anterior, Siguiente, Primero y Último.

## Personalizar un cálculo de tablas usando el editor de cálculo

Puede personalizar un cálculo de tablas arrastrándolo en el editor de cálculo.

![El editor de cálculos que muestra el cálculo subyacente para un cálculo de tabla](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_customize1.png)

Al editar un cálculo de tablas en el editor de cálculo, puede hacer clic en Cálculo de tabla predeterminada en la esquina inferior derecha del editor para abrir el cálculo en el cuadro de diálogo Cálculos de tablas. Esto le permitirá crear un campo calculado nuevo con nombre que utilice el mismo cálculo de tablas sobre el que se basa el cálculo.

## Cálculos de tablas anidados

Un cálculo de tablas anidado puede corresponderse a uno de dos tipos de campos calculados:

- Un campo calculado que incluye más de un campo calculado con un cálculo de tablas (como en el siguiente ejemplo) o
- un campo calculado que tiene él mismo un cálculo de tablas e incluye al menos un campo calculado con un cálculo de tablas.

Con los cálculos de tablas anidados, puede establecer configuraciones de Calcular usando para cálculos individuales por separado.

Este es un escenario que puede probar usando la fuente de datos Muestra - Supertienda que se incluye con Tableau Desktop, que produce un cálculo de tablas anidado.

1. Arrastre Subcategoría a Columnas y Región a Filas.
2. Cree un campo calculado, _Nido 1_, con la definición `TOTAL(SUM([Sales]))`.
    
    TOTAL es una función de cálculo de tablas, por lo que este campo calculado tiene automáticamente un cálculo de tablas y, cuando lo use en la vista, el campo tendrá el triángulo de tabla que señala la presencia de un cálculo de tablas:
    
    ![Un óvalo de medida con el icono de triángulo que indica un cálculo de tabla](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_indicator.png)
    
    Para obtener información sobre las funciones de cálculo de tablas, consulte [Funciones de cálculo de tablas](https://help.tableau.com/current/public/desktop/es-es/functions_functions_tablecalculation.htm).
3. Cree un segundo campo calculado, _Nido 2_, con la definición `TOTAL(SUM([Profit]))`.
4. Cree un tercer campo calculado, _Nido 3_, con la definición `[1-nest] + [2-nest]`.
5. Arrastre _Nido 3_ y suéltelo a la derecha de `Sub-Category`, en Columnas.
6. Haga clic en _Nido 3_ en Columnas y elija Editar cálculo de tablas.
    
    En el cuadro de diálogo Cálculos de tablas, ahora puede configurar por separado los cálculos de tablas subyacentes:
    
    ![El menú de opciones de cálculo de tabla que muestra el menú desplegable de cálculo anidado](/tableau/current/es-es/public/desktop/es-es/Img/table_calculations_nest.png)