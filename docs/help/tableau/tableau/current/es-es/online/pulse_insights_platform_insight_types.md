---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b45a0b6bbffc108ddc13bd08a562dfa969ec926e79aaaa82ccaee918299aa5e9
title: La plataforma Insights y los tipos de información de Tableau Pulse
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/pulse_insights_platform_insight_types.md
canonical_url: https://help.tableau.com/current/online/es-es/pulse_insights_platform_insight_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a86b93f23c0656c2e1269b0bfd6059c4c35c7f4012c880d7bf3fbe153b78e53
description: Understand the insight types detected by Tableau Pulse.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# La plataforma Insights y los tipos de información de Tableau Pulse

Cuando crea una métrica en Tableau Pulse, obtiene automáticamente la información que Tableau Pulse detecta sobre cada métrica. La plataforma Insights de Tableau Pulse detecta indicadores, tendencias, colaboradores y valores atípicos de las métricas. Destaca de forma proactiva los cambios que le interesan utilizando un lenguaje natural y explicaciones visuales. Cada métrica aparece acompañada de la información más importante sobre ella.

Tableau Pulse muestra preguntas para la información que detecta sobre una métrica. Esta experiencia guiada de preguntas y respuestas revela progresivamente la información relacionada con la métrica. Al hacer clic en las preguntas sugeridas sobre sus datos, las respuestas se revelan en gráficos con información sobre los datos subyacentes.

Para obtener más información, consulte [Tableau Pulse: obtenga respuestas proactivas a las preguntas más frecuentes sobre su negocio mediante información automatizada (en inglés)](https://www.tableau.com/es-es/blog/tableau-pulse-automated-business-insights) y [Cómo Tableau Pulse aborda el NLP con preguntas y respuestas para empoderar a todo el mundo](https://www.tableau.com/es-es/blog/how-tableau-pulse-approaches-nlp-with-qa).

## Tipos de información detectados por Tableau Pulse

Las preguntas que los usuarios suelen hacer sobre las métricas se pueden agrupar en una serie de patrones de análisis bien conocidos: descriptivo, diagnóstico, predictivo y prescriptivo.

- Preguntas descriptivas: ¿Qué ha pasado con la métrica?
- Preguntas diagnósticas: ¿Por qué ha pasado?
- Preguntas predictivas: ¿Qué es lo más probable que suceda ahora?
- Preguntas prescriptivas: ¿Qué medidas debo tomar?

El objetivo de la plataforma Insights de Tableau Pulse es ayudar a los usuarios a responder las preguntas descriptivas más importantes sobre sus métricas, como por ejemplo:

- ¿Cómo ha cambiado el valor de una métrica desde el último período o desde el mismo período del año pasado?
- ¿Cómo varía la tendencia de una métrica a lo largo del tiempo?
- ¿Qué miembros de una dimensión contribuyen más al valor de una métrica?
- ¿Qué otras dimensiones impulsan el valor de una métrica en una dirección favorable?

La plataforma Insights de Tableau Pulse puede alertar a los usuarios de la existencia de cambios ocultos o anomalías en las métricas de Tableau Pulse para que puedan diagnosticar mejor los problemas. Por ejemplo:

- ¿El valor de la métrica es superior o inferior a lo normal?
- ¿El valor de la métrica se concentra de forma inusual en un pequeño grupo de entidades de una dimensión?
- ¿La tendencia de la métrica ha experimentado algún cambio recientemente?
- ¿Hay registros superiores a lo normal o valores atípicos que afecten al valor de la métrica?

## Tipos de información de Tableau Pulse

En Tableau Pulse se utilizan los siguientes tipos de información:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody class="table--plain"><tr><td><b>Tipo de información</b></td><td><b>Descripción</b></td><td><b>¿Configurable?</b></td></tr><tr><td><p>Cambio período tras período</p></td><td><p>Indica cómo ha cambiado una métrica entre dos períodos.</p><p>Esta información se muestra como parte de cada una de las métricas.</p></td><td><p>Está siempre activa de forma predeterminada.</p><p>Tableau Pulse tiene en cuenta la información de la sección Cambio período tras período para elaborar los resúmenes de información.</p></td></tr><tr><td>Métricas correlacionadas (se requiere la edición de licencia de Tableau+)</td><td>Muestra una relación entre dos métricas en función de los candidatos que se tienen en cuenta para la correlación.</td><td>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas. Requiere la selección de hasta cinco posibles candidatos de correlación para compararlos con una única definición de métrica. Para obtener más información, consulte <a href="https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Configurar información</a>.</td></tr><tr><td><p>Valores atípicos a nivel de registro</p></td><td><p>Muestra valores extremadamente altos o bajos para una métrica, en el contexto de los valores de nivel de fila de la métrica durante un período de tiempo.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas. Requiere la selección de un campo de identificador de registro. Para obtener más información, consulte <a href="https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">Configurar información</a>.</p></td></tr><tr><td><p>Pronóstico (se requiere la edición de licencia de Tableau+)</p></td><td><p>Muestra los valores esperados de una métrica para el resto del período, junto con un rango de confianza pronosticado. Los pronósticos se calculan sobre la base de datos de métricas históricas y aparecen en el gráfico general de una métrica solo si Tableau Pulse confía en el pronóstico. La confianza en los pronósticos se ve afectada por la calidad de los datos, su varianza y su actualidad, así como por el número de períodos de fechas que se pronosticarán. Puede ver un pronóstico de poca confianza usando el botón Preguntar en la página de exploración de información de una métrica.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas.</p></td></tr><tr><td><p>Tendencia actual</p></td><td><p>Muestra las tendencias actuales para comunicar la tasa de variación, la dirección y las fluctuaciones del valor de la métrica.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas.</p></td></tr><tr><td><p>Alerta de cambio de tendencia</p></td><td><p>Muestra nuevas tendencias que varían significativamente de la tendencia actual. Esta información comunica la tasa de variación, la dirección y las fluctuaciones del valor de la métrica.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas.</p></td></tr><tr><td><p>Valores inesperados</p></td><td><p>Indica que el valor de una métrica durante un rango de tiempo específico es superior o inferior al rango previsto en base a las observaciones históricas de la métrica.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas.</p><p>Desactive esta información para ocultar la descripción del texto y el rango esperado (banda sombreada en azul en el gráfico) para la información Valores inesperados.</p><p>Tableau Pulse tiene en cuenta la información de la sección Valores inesperados para elaborar los resúmenes de información.</p></td></tr><tr><td><p>Desglose de objetivos y umbrales</p></td><td><p>Muestra el progreso hacia el objetivo o el umbral en el gráfico de desglose de una métrica.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas.</p></td></tr><tr><td><p>Ritmo para alcanzar el objetivo (se requiere la edición de licencia de Tableau+)</p></td><td><p>Muestra si una métrica con una suma o una agregación de recuento está en camino de alcanzar su objetivo al final del período. Requiere que la información de pronóstico esté activada.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas. Si desactiva la información Pronóstico, también se desactiva la información Ritmo para alcanzar el objetivo.</p></td></tr><tr><td><p>Principales controladores</p></td><td><p>Muestra los valores de los miembros de dimensión que más variaron en la dirección de la variación observada en la métrica.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas.</p></td></tr><tr><td><p>Principales detractores</p></td><td><p>Muestra los valores de los miembros de dimensión que más variaron en la dirección opuesta a la variación observada en la métrica.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas.</p></td></tr><tr><td><p>Alerta de contribución concentrada (Monopolio de riesgo)</p></td><td><p>Indica que un pequeño número de miembros de dimensión constituye la mayor parte (el 50&nbsp;% o más) de la contribución a una métrica.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas.</p></td></tr><tr><td><p>Colaboradores con mayor volumen</p></td><td><p>Muestra los valores más altos de la dimensión de una métrica dentro de un rango de tiempo específico.</p><p>Un colaborador con mayor volumen es un miembro de dimensión que se clasifica entre los N principales que contribuyen al valor de la métrica de alcance, agregado en un rango de tiempo específico.</p></td><td><p>Está siempre activa de forma predeterminada.</p><p>Tableau Pulse utiliza la información de Colaboradores con mayor volumen en métricas para desgloses.</p></td></tr><tr><td><p>Colaboradores con menor volumen</p></td><td><p>Muestra los valores más bajos de la dimensión de una métrica dentro de un rango de tiempo específico.</p><p>Un colaborador con menor volumen es un miembro de dimensión que se encuentra entre los N últimos que contribuyen al valor de la métrica de alcance, agregado en un rango de tiempo específico.</p></td><td><p>Se puede activar o desactivar en la pestaña Información de la configuración de definición de métricas.</p></td></tr></tbody></table>

## ¿Cómo genera y mantiene Tableau Pulse información fiable?

A continuación se describen algunas de las formas en las que la plataforma Insights genera información de negocios automatizada en la que los usuarios pueden confiar:

- En primer lugar, el servicio Insights de Tableau Pulse utiliza modelos estadísticos deterministas estandarizados para detectar datos sobre métricas cuya precisión está garantizada. Estos datos actúan como verdad fundamental a la hora de generar información.
- Cada información que se genera está restringida al contexto de seguridad de datos (como la configuración de RLS) del usuario que ha realizado la solicitud. Este enfoque garantiza que los usuarios puedan ver solamente los datos que están autorizados a ver.
- Los analistas pueden habilitar o deshabilitar las diferentes informaciones detectadas para cada métrica con el fin de controlar el contenido que se entrega a sus usuarios.

Así es como Tableau Pulse reúne todo: el servicio estadístico de la plataforma Insights utiliza el contexto analítico de la métrica seguida o visualizada para ejecutar un análisis estadístico automático que genera datos sobre esa métrica. Estos datos permiten responder a las diferentes preguntas a partir del contexto de seguridad de datos del usuario.

Los resúmenes de información se generan utilizando un lenguaje natural basado en verdades estadísticas. IA en Tableau se encarga de procesar los datos más relevantes. Estos datos se utilizan como verdades fundamentales para contextualizar la generación del lenguaje. Los datos resultantes generados se agrupan y se muestran en varias funciones de Tableau Pulse en forma de resúmenes de información cuando se activa IA en Tableau en un sitio.

## ¿Cómo determina la plataforma Insights la relevancia?

Para minimizar el ruido, Tableau Pulse muestra únicamente la información más relevante y útil y evita incluir hallazgos irrelevantes o falsos. La plataforma Insights considera los siguientes factores para asegurarse de que la información que ven los usuarios sea relevante y útil:

- **El contexto analítico de la información se basa en la definición de métricas de Tableau Pulse.** A diferencia de otras soluciones que buscan información en todas las columnas de los datos, la plataforma de Insights restringe el análisis a las medidas y las dimensiones a las que hace referencia la definición de métrica seleccionada por los analistas. Además, a la hora de generar información solo se tiene en cuenta el contexto filtrado de la métrica que el usuario está viendo o siguiendo.
- **La información se clasifica según el impacto que tenga en la métrica**. Cada uno de los datos detectados por la plataforma de Insights se evalúa en función del impacto que tiene sobre el valor de la métrica. Siempre se devuelven primero los datos considerados de mayor impacto estadístico en el valor de la métrica.
- **Los comentarios permiten personalizar aún más la información**. Los usuarios pueden proporcionar comentarios positivos o negativos sobre la información que ven para indicar si les ha resultado útil o no. La plataforma Insights utiliza estos comentarios para aprender a personalizar aún más los tipos de información que muestra al usuario.
    
    **Nota**: Cuando la configuración del sitio Clasificación de información personalizada está activada para su sitio de Tableau, los usuarios pueden proporcionar comentarios positivos o negativos sobre la información. Esta configuración está habilitada de forma predeterminada. Para obtener más información, consulte [Desactivar la clasificación de información personalizada](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#PersonalizedInsightRankingSet).

Cuando se aplican de forma conjunta, estos factores garantizan que, de toda la información detectada sobre una métrica, solo se muestre a los usuarios de Tableau Pulse aquella que se considera más útil.

## Cómo IA en Tableau destaca la información en Tableau Pulse

Cuando se activa la configuración del sitio de IA en Tableau requerida, Tableau Pulse presenta información en resúmenes en lenguaje natural y una experiencia de exploración de datos conversacional.

### Los resúmenes de Insights resaltan las métricas de interés

Si activa los resúmenes de información y sigue dos o más métricas, Tableau Pulse proporciona una descripción general para ayudarle a visualizar rápidamente la información más reciente sobre las métricas. El resumen de la información aparece en la parte superior de la sección de resúmenes y en la página de inicio de Tableau Pulse. Para obtener más información sobre cómo activar los resúmenes de información, consulte [Activar los resúmenes de información sobre métricas](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#pulse-insight-summaries).

Tableau Pulse analiza las métricas que usted sigue y aprovecha IA en Tableau para elaborar un resumen de los cambios más significativos. Para elaborar los resúmenes de información se consideran los tipos de información Cambio período tras período y Valores inesperados.

Los resúmenes de información utilizan un modelos grandes de lenguaje para ofrecer una descripción general personalizada en un lenguaje sencillo. IA en Tableau se basa en la capa de confianza de Einstein, lo que significa que proporciona experiencias impulsadas por IA de confianza, éticas y abiertas sin comprometer la seguridad y la privacidad de los datos. Para obtener más información, consulte [IA en Tableau para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#tableau-ai) e [IA generativa de Einstein para Tableau](https://help.tableau.com/current/tableau/es-es/about_tableau_gai.htm).

### Tableau Agent en Pulse presenta información relevante para grupos de métricas

Cuando la Tableau Agent en Pulse está activado, aparece en la página de inicio de Tableau Pulse para las métricas agrupadas por fuente de datos, definición o rango de tiempo. Al seleccionar una pregunta, accederá a una página con información clave, visualizaciones relevantes, referencias de fuentes y preguntas de seguimiento sugeridas. Como Tableau está impulsado por IA, puede hacer preguntas con sus propias palabras para obtener respuestas en lenguaje natural sobre sus datos.

Tableau Agent en Pulse es una funcionalidad de Tableau+ que debe activarse en la configuración del sitio de Tableau Cloud. Para obtener más información, consulte [Realizar preguntas y descubrir información en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm) y [Activar Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#tableau-enhancedQA-discover).