---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 777d0d81939e33d96c4afe3aba1d5b1397ba3031a0a2f3a749d191887b296fa5
title: Expresiones de nivel de detalle INCLUDE
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/public/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/es-es/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa03c4e9909d65c934b1f1b14d54f2a04fe9de898122f32f2749573875b03308
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Saltar al contenido principal](#main-content)

# Expresiones de nivel de detalle INCLUDE

Las expresiones de nivel de detalle INCLUDE calculan valores usando las dimensiones especificadas además de las dimensiones que haya en la vista.

Las expresiones de nivel de detalle INCLUDE son útiles para calcular en un nivel de detalle reducido en la base de datos y luego volver a agregar y mostrar en un nivel de detalle más amplio en la vista. Los campos basados en expresiones de nivel de detalle INCLUDE cambiarán cuando agregue o quite dimensiones de la vista.

## Ejemplo 1

La siguiente expresión de nivel de detalle INCLUDE calcula las ventas totales por cliente:

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

Cuando el cálculo se coloca en el estante Filas (agregado como AVG) y la dimensión \[Región\] se coloca en el estante Columnas, la vista muestra el promedio de las ventas por cliente de cada región:

![Un gráfico de barras que muestra las ventas promedio por cliente por región.](/tableau/next/es-es/public/desktop/es-es/Img/calculations_lod_include_ex1.png)

Si luego la medida \[Ventas\] se arrastra al estante Filas, el resultado ilustra la diferencia entre la suma de las ventas (una cantidad entre 390 000 y 700 000 $ por región) y las ventas promedio por cliente (una cantidad entre 750 y 1100 $ por región):

![Gráfico de barras de ventas promedio por cliente y ventas totales por región.](/tableau/next/es-es/public/desktop/es-es/Img/calculations_lod_include_ex1part2.png)

## Ejemplo 2

La siguiente expresión de nivel de detalle INCLUDE calcula la suma de las ventas por estado:

`{ INCLUDE [State] : SUM(Sales)}`

Escriba el cálculo directamente en el estante Filas y, a continuación, cambie la agregación a AVG mediante el menú contextual del campo. La vista resultante calcula el promedio de la suma de ventas por estado entre las categorías.

![Un gráfico de barras que muestra las ventas promedio por categoría.](/tableau/next/es-es/public/desktop/es-es/Img/calculations_lod_include_ex2a.png)

La vista se puede mejorar aún más agregando \[Segmento\] a Columnas y, luego, copiando el cálculo específico de Filas a Etiqueta (con Ctrl+arrastrar). En la imagen inferior, también arrastramos Segmento a Color y, luego, editamos los colores por estética. Ahora podemos ver cómo varía la suma media de las ventas por estado según la categoría y el segmento.

![Un gráfico de barras que muestra las ventas promedio por segmento y categoría.](/tableau/next/es-es/public/desktop/es-es/Img/calculations_lod_include_ex2.png)