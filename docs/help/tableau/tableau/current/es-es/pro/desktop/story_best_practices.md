---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 019ce146cf12775b04adf5df712bc9b8589d9f0ce7921ccd1367bcc7fa2be832
title: Procedimientos recomendados para contar las mejores historias
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/story_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/story_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e6e813aef754f23b99678925d1c66e603f5745433f5ac18568cc1c855fe0c64
description: Best practices for telling great data stories in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Procedimientos recomendados para contar las mejores historias

Una buena historia de datos da vida a los datos y los hechos. En este artículo obtendrá consejos sobre procedimientos recomendados que se pueden usar con la característica de puntos de la historia de Tableau.

## ¿Cuál es el objetivo de su historia?

Antes de empezar a crear la historia, dedique algo de tiempo a pensar en el fin de esta y en cómo quiere que sea el recorrido de los usuarios. ¿Es una llamada a la acción, una mera narrativa o está presentando un caso?

Si va a presentar un caso, decida si quiere presentar puntos de datos que lleven a una conclusión al final o empezar con una conclusión y luego mostrar los puntos de datos que la sustentan. El último enfoque funciona bien con audiencias ocupadas.

Por último, hacer un boceto de la historia en papel o en una pizarra puede ayudarle a identificar problemas de la secuencia con rapidez.

## Los siete tipos de historias de datos

Cuando usa la característica de historia, está creando una secuencia de puntos. Cada punto puede contener una vista, un dashboard o simplemente texto. Algunas historias muestran la misma vista a lo largo de toda la historia, con anotaciones de texto y distintos filtros aplicados a diferentes puntos para apoyar el arco narrativo.

En la siguiente tabla se describen siete enfoques distintos de historias de datos y se proporciona un ejemplo de cada uno. Cada tipo de historia de datos también se ilustra en el [Libro de trabajo de ejemplos Historia de datos](http://public.tableau.com/profile/ben.jones#!/vizhome/WorldPopulationDay/1_ChangeOverTime?:embed=y&amp;:display_count=yes) de Tableau Public. Una sola historia también puede usar más de un enfoque: consulte [Ejemplo: historia de tendencias de terremotos](https://help.tableau.com/current/pro/desktop/es-es/story_example.htm).

<table class="table--plain"><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>Tipo de historia de datos</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Descripción</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/story_best_practices_changeovertime.png" alt="Un tipo de historia con datos que cambia con el tiempo."></p><p style="text-align: center;">Cambio a lo largo del tiempo</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Qué hace</b>: usa una cronología para ilustrar una tendencia.</p><p><b>Temas que inicia</b>: ¿por qué sucedió? o ¿por qué sigue sucediendo? ¿Qué podemos hacer para evitar o hacer que suceda?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/story_best_practices_drilldown.png" alt="Un tipo de historia con datos con análisis en profundidad."></p><p style="text-align: center;">Desglose</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Qué hace</b>: establece el contexto para que la audiencia entienda mejor lo que sucede en una categoría concreta.</p><p><b>Temas que inicia</b>: ¿por qué es diferente esta persona, lugar o elemento? ¿En qué ha cambiado el rendimiento de esta persona, este lugar o elemento?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/story_best_practices_zoomout.png" alt="Un tipo de historia con datos con zoom de alejamiento."></p><p style="text-align: center;">Alejamiento</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Qué hace</b>: describe la relación entre algo que importa a la audiencia y la imagen general.</p><p><b>Debate que genera</b>: ¿cuál es la relación entre algo que le importa y la imagen general? ¿Qué efecto tiene una parte en la imagen general?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/story_best_practices_contrast.png" alt="Una historia con datos que muestra el contraste entre dos temas."></p><p style="text-align: center;">Contraste</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Qué hace</b>: muestra la diferencia entre dos o más elementos.</p><p><b>Temas que inicia</b>: ¿por qué son distintos estos elementos? ¿Cómo podemos conseguir que el rendimiento de A sea como el de B? ¿En qué aspectos debemos centrarnos y cuáles están bien?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/story_best_practices_intersections.png" alt="Un tipo de historia con datos de intersecciones."></p><p style="text-align: center;">Intersecciones</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Qué hace</b>: resalta cambios importantes cuando una categoría supera a otra.</p><p><b>Temas que inicia</b>: ¿qué provoca estos cambios? ¿Los cambios son buenos o malos? ¿Cómo afectan estos cambios a otros aspectos de nuestro plan?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/story_best_practices_factors.png" alt="Un tipo de historia con datos de factores."></p><p style="text-align: center;">Factores</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><b>Qué hace</b>: explica un tema al dividirlo en tipos o categorías.</p><p><b>Temas que inicia</b>: ¿hay alguna categoría concreta en la que debamos centrarnos más? ¿Cuánto afectan estos elementos a la métrica que nos importa?</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p style="text-align: center;"><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/story_best_practices_outliers.png" alt="Un tipo de historia con datos de valores atípicos."></p><p style="text-align: center;">Datos inusuales</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><b>Qué hace</b>: muestra anomalías o ubicaciones en las que las cosas son diferentes excepcionalmente.</p><p><b>Temas que inicia</b>: ¿por qué es distinto este elemento?</p></td></tr></tbody></table>

## Hágalo fácil

Un error habitual es incluir demasiadas vistas y dashboards en una sola historia. El resultado es que se generan demasiados puntos como para que los usuarios los asimilen.

La claridad de cada punto de la historia también es importante. Dé un paso atrás y observe la historia desde la perspectiva de alguien que nunca la ha visto. Cada elemento debe tener un fin. Si los subtítulos, los títulos, las leyendas o las líneas de cuadrícula no son necesarios, elimínelos.

<table class="table--plain"><tbody><tr><th style="text-align: center;">Antes</th><th style="text-align: center;">Después</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/story_best_practices_declutter_before.png" alt="Una historia con datos desordenados."></td><td><img src="https://help.tableau.com/current/pro/desktop/es-es/Img/story_best_practices_declutter_after.png" alt="Una historia con datos despejados."></td></tr></tbody></table>

## Usar "Ajustar a" en sus dashboards

Los dashboards son un ingrediente común de las historias de Tableau. Para los dashboards que piense incluir en su historia, puede usar la opción Ajustar a situada debajo de Tamaño en el panel Dashboard. Cambiará el tamaño del dashboard para que tenga el adecuado para la historia que está creando.

![Un menú desplegable que enumera tamaños fijos para mostrar su dashboard.](/tableau/current/es-es/pro/desktop/es-es/Img/story_fit_to_story.png)

## Prepararse acortar los tiempos de carga

La historia más maravillosa del mundo no tendrá mucho impacto si tarda demasiado en cargarse una vez publicada. A los usuarios les frustran las largas esperas.

El filtrado es un culpable habitual de los tiempos de carga lentos. Aunque los filtros son eficaces a la hora de restringir la cantidad de datos que se analizan, también afectan al rendimiento de las consultas. Por ejemplo, los filtros Excluir suelen ser más lentos que los filtros Mantener solamente. Esto se debe a que los filtros Excluir cargan todos los datos de una dimensión en lugar de solo lo que se quiere mantener. Conocer el [Orden de las operaciones en Tableau](https://help.tableau.com/current/pro/desktop/es-es/order_of_operations.htm) también puede ahorrar tiempo de carga.

Algunas de las decisiones de rendimiento más importantes que tome como autor comenzarán incluso antes de crear la primera vista o historia, en la fase de preparación de los datos. Dedique un momento a familiarizarse con los datos con los que va a trabajar. Consulte [Conocer los datos de la base de datos](https://help.tableau.com/current/pro/desktop/es-es/perf_data.htm) y [Probar los datos y usar extracciones](https://help.tableau.com/current/pro/desktop/es-es/perf_extracts.htm) en la ayuda en línea de Tableau Desktop para obtener consejos sobre lo que buscar y formas eficaces de trabajar con los datos.