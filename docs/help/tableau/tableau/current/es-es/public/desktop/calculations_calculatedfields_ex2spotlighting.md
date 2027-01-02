---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3628bba01c4c985968e403ddc9cd9a1f33ce03ef7d9ef2af509b42beb5e10c56
title: "Ejemplo: destacar mediante cálculos"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a28834af4ef22017d0038b7a41cccadd2e8539b8ae2d85f13bc2fee9f930cc67
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Ejemplo: destacar mediante cálculos

Destacar (spotlighting) es una técnica para mostrar umbrales discretos basados en los valores de una medida. Por ejemplo, le conviene codificar las ventas por color para que aquellas que superan los 10 000 aparezcan en verde y aquellas por debajo de esta cifra aparezcan en rojo. Un cálculo de enfoque es solo un caso de cálculo especial que da como resultado una medida discreta. Un cálculo de enfoque es simplemente un caso especial de un cálculo que deriva en una medida discreta. Una medida discreta es un cálculo que es una variable dependiente (y, por tanto, una medida), pero que arroja un resultado discreto (lo opuesto a un resultado continuo). De allí el nombre de medida discreta. Este es un ejemplo:

![Cuadro de diálogo que muestra una fórmula que usa la función IIF para comprobar si se cumple una condición e indica un valor si es TRUE, otro valor si es FALSE y un tercer valor opcional o NULL si se desconoce.](/tableau/current/es-es/public/desktop/es-es/Img/calc_spotlight1.png)

La fórmula de este ejemplo define una medida discreta denominada Foco de ventas. Las medidas discretas siempre aparecen con un icono abc de color azul en el panel Datos. Foco de ventas se clasifica como una medida en Tableau porque es una función de otra medida; es discreta porque genera valores discretos (“Bueno” y “Malo”). Este es un ejemplo de esta medida categórica en uso:

![Una tabla en una visualización que muestra las ventas de varias categorías y subcategorías en tres segmentos: consumidor, corporativo y oficina en el hogar.](/tableau/current/es-es/public/desktop/es-es/Img/calc_spotlight2.png)

Aquí, el campo Foco de ventas está en Color, en la tarjeta Marcas. Aparece con el prefijo AGG debido a que es un cálculo de agregación. Los valores superiores a 10 000 y por debajo de esta cifra tienen asignados colores distintos.