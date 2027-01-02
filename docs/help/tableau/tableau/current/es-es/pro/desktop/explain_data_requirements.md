---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 990b3c3931be12ce60cfb8564af2774ab02ba64e22a3533d55c24ae4b41918ec
title: Requisitos y consideraciones para Explique los datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/explain_data_requirements.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/explain_data_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4aad1ff11e4049abfa796ccd077b0e29838cafb88b8d3ea9ceb3dd71e4ee34a
description: Understand requirements and considerations for getting good results from Explain Data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Requisitos y consideraciones para Explique los datos

Explique los datos siempre está disponible para los autores en Tableau Desktop.

En Tableau Cloud y Tableau Server, cuando Explique los datos se habilita en un sitio, los usuarios Creator y Explorer que cuenten con los permisos adecuados pueden ejecutar Explique los datos al editar un libro de trabajo. Todos los usuarios con los permisos adecuados pueden ejecutar Explique los datos en modo de visualización en los libros de trabajo publicados. Para obtener más información, consulte [Controlar el acceso a Explique los datos](https://help.tableau.com/current/pro/desktop/es-es/explain_data_control_access.htm).

## Qué hace que una visualización sea adecuada para Explique los datos

Explique los datos funciona mejor en visualizaciones que requieren exploración y análisis más profundos, en lugar de visualizaciones descriptivas de estilo infográfico que muestran datos resumidos.

- Los datos a nivel de fila son necesarios para que Explique los datos pueda crear modelos de sus datos y generar explicaciones. Las visualizaciones con datos subyacentes a nivel de fila, donde pueden aparecer relaciones en campos no visualizados, son adecuadas para Explique los datos.
- Las visualizaciones basadas en datos preagregados sin acceso a datos de nivel de fila no son ideales para el análisis estadístico realizado por Explique los datos.

## Qué datos funcionan mejor para Explique los datos

Cuando use Explique los datos en una hoja de trabajo, recuerde que Explique los datos trabaja con los siguientes componentes:

- **Solo marcas individuales**: Explique los datos analiza marcas individuales. No se admite el análisis de varias marcas.
- **Datos agregados**: la vista debe contener una o más medidas agregadas mediante SUM, AVG, COUNT o COUNTD. Al menos una dimensión también debe estar presente en la vista.
- **Solo fuentes de datos individuales**: los datos deben proceder de una única fuente de datos primaria. Explique los datos no funciona con fuentes de datos combinadas o multidimensionales.

Al preparar una fuente de datos para un libro de trabajo, tenga en cuenta las siguientes consideraciones si piensa utilizar Explique los datos durante el análisis.

- Utilice una fuente de datos con datos subyacentes que sea lo suficientemente amplia. Un dato ideal tiene al menos 10-20 columnas, además de una (o más) medidas agregadas a explicar.
- Asigne nombres a las columnas (campos) que sean fáciles de entender.
- Elimine las columnas redundantes y los artefactos de preparación de datos. Para obtener más información, consulte [Cambiar los campos utilizados para el análisis estadístico](https://help.tableau.com/current/pro/desktop/es-es/explain_data_lm_status.htm#IncludeExcludeFields).
- No descarte columnas no visualizadas en la fuente de datos. Explique los datos considera campos en los datos subyacentes cuando se analiza una marca.
- Las dimensiones de baja cardinalidad funcionan mejor. La explicación de una dimensión categórica es más fácil de interpretar si su cardinalidad no es demasiado alta (menos de 20 categorías). No se tendrán en cuenta para el análisis las dimensiones con más de 500 valores únicos.
- No agregue datos previamente como regla general. Pero si la fuente de datos es demasiado grande, considere la posibilidad de agregar previamente los datos a un nivel de detalle apropiado.
- Utilice extracciones sobre fuentes de datos en tiempo real. Las extracciones se ejecutan más rápido que las fuentes de datos en vivo. En el caso de las fuentes de datos en vivo, el proceso de creación de explicaciones puede generar muchas consultas (aproximadamente una por cada posible explicación), lo que puede tener como resultado que las explicaciones tarden más en generarse.

## Situaciones en las que la opción Explique los datos no está disponible

En ocasiones, "Explique los datos" no estará disponible para una marca seleccionada, dependiendo de las características de la fuente de datos o de la vista. Si Explique los datos no puede analizar la marca seleccionada, el icono de Explique los datos y el comando del menú contextual no estarán disponibles.

<table class="table--stripes"><colgroup><col style="width: 40%;"><col style="width: 60%;"></colgroup><tbody><tr><td>"Explique los datos" no se pueden ejecutar en vistas que utilicen:</td><td><ul><li>Asignar filtros de coordenadas</li><li>Fuentes de datos combinadas</li><li>Fuentes de datos con parámetros</li><li>Fuentes de datos que no son compatibles con la sintaxis COUNTD o COUNT(DISTINCT ...), como Acceso.</li><li>Filtros en medidas agregadas</li><li>Objetos de análisis (cualquiera de los elementos enumerados en el <a href="https://help.tableau.com/current/pro/desktop/es-es/environ_workspace_analytics_pane.htm" target="_blank">panel Análisis</a>)<br></li><li>Medidas desasociadas<br></li></ul></td></tr><tr><td><p>"Explique los datos" no se pueden ejecutar si se selecciona:</p></td><td><ul><li>Marcas múltiples</li><li>Eje</li><li>Leyenda</li><li>Total general</li><li>Línea de tendencia o línea de referencia</li><li>Una marca en una vista que contiene un número muy bajo de marcas</li></ul></td></tr><tr><td>"Explique los datos" no se pueden ejecutar cuando la medida que se utiliza para una explicación:</td><td><ul><li>No se ha agregado mediante SUM, AVG, COUNT o COUNTD</li><li>Es un cálculo de tabla</li><li>Se utiliza en valores de medida</li></ul></td></tr><tr><td><p>"Explique los datos" no puede ofrecer explicaciones para una dimensión cuando:</p></td><td><ul><li>Es un campo calculado</li><li>Es un parámetro</li><li>Se utiliza en nombres y valores de medida</li><li>Un campo con más de 500 valores únicos. No se tendrán en cuenta para el análisis las dimensiones con más de 500 valores únicos.</li></ul></td></tr></tbody></table>