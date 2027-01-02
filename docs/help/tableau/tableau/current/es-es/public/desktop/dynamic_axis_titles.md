---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 802c6f18c80e33bdc3074c8bb68cd8be3af419546a807821f2f463e80bc9f9bc
title: Usar títulos de ejes dinámicos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/dynamic_axis_titles.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/dynamic_axis_titles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30f645c861b11cd5df41b1e9a9eb78877fe64b3c50da6ed5845d3160da9d959d
description: Use dynamic axis titles that update based on a parameter or field to communicate units accurately.
products:
  - Tableau Server
  - Tableau Cloud
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Usar títulos de ejes dinámicos

La flexibilidad de Tableau permite a los autores analizar rápidamente diferentes conjuntos de datos y visualizarlos de manera diferente para un análisis más profundo. Pero con esa flexibilidad, viene la responsabilidad de comunicar con precisión los datos que se utilizan en una visualización. Por ejemplo, es fundamental comunicar las unidades de medida que cambian según el valor de un parámetro. Imagine que está mirando una visualización del clima que muestra un pronóstico de 25 grados. En Fahrenheit, ese pronóstico podría ser un gran viaje de esquí. Pero en grados Celsius, ese pronóstico podría requerir un viaje a la playa.

Como autor, puede usar Títulos de ejes dinámicos para actualizar el título del eje según el valor de un parámetro o un campo de valor único (por ejemplo, un cálculo de LOD). Si utiliza [intercambios de parámetros](https://help.tableau.com/current/pro/desktop/es-es/parameters_swap.htm), los títulos de los ejes se actualizan para coincidir con los datos que se utilizan.

## Tipos de campo compatibles

Para ser usados como un Título de eje dinámico, los campos deben ser:

- Un [cálculo de LOD fijo](https://help.tableau.com/current/pro/desktop/es-es/calculations_calculatedfields_lod_fixed.htm) con un solo valor
- Un parámetro
- Un campo calculado constante
- Un conjunto superior 1

## Configurar un título de eje dinámico

1. Desde una hoja de Tableau, arrastre un campo continuo a un estante.
2. Haga doble clic en el título para abrir el cuadro de diálogo Editar eje.
3. En la sección Títulos de eje, elija el campo que desea usar para el título de su eje de la lista.
4. Cierre el cuadro de diálogo Editar eje.

Para un caso de uso más complejo, primero siga los pasos en [Ejemplo: intercambiar medidas usando parámetros](https://help.tableau.com/current/pro/desktop/es-es/parameters_swap.htm). Después, siga estos pasos.

1. Haga doble clic en el eje X para abrir el cuadro de diálogo Editar eje.
2. En la sección Títulos de eje, seleccione Parámetro y, a continuación, elija Selector de marcador de posición 2.
3. Cierre el cuadro de diálogo Editar eje.
4. Repita estos pasos para el eje Y usando el Marcador de posición 1.

Ahora, cuando se cambian los parámetros, los títulos de los ejes se actualizan para reflejar los datos que se muestran.

## Comprender las limitaciones y los casos extremos

Los títulos de los ejes dinámicos se borran cuando se cambia el tipo de visualización mediante Mostrarme. Además, si usa subtítulos, el subtítulo aparece después del Título del eje dinámico, tal como lo hace para los títulos personalizados. Los subtítulos automáticos se completan solo cuando tiene un eje de valor de fecha continuo que se filtra a un solo año con al menos dos períodos de tiempo. La funcionalidad de título del eje dinámico no funciona cuando se utiliza la hoja de trabajo en una [historia](https://help.tableau.com/current/pro/desktop/es-es/stories.htm) (una secuencia de visualizaciones que funcionan juntas para transmitir información).