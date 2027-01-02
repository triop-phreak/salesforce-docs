---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4e450c610fab31c141ee94ccd8b0cf394fe9719dae8862fe1822fc656f669dd
title: Interacción de los usuarios de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/blueprint/bp_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/es-es/bp_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 067ee6db649a67e7e43905b6ef3bcb87c343cefb1e595704715083efb56cc0c4
description: Blueprint guidance on measuring direct and indirect user engagement such as logins and subscriptions.
---
[Saltar al contenido principal](#main-content)

# Interacción de los usuarios de Tableau

> [!TIP]
> 
> Este contenido es parte de Tableau Blueprint, un marco de madurez que le permite ampliar y mejorar la forma en que su organización utiliza los datos para generar impacto. Para comenzar su recorrido, complete nuestra [evaluación](https://www.tableau.com/es-es/learn/webinars/tableaus-blueprint-self-assessment).

La interacción es una medida del comportamiento directo e indirecto de los usuarios. La interacción directa incluye la visualización de dashboards y la interacción con ellos, la conexión a una fuente de datos y la creación web. Por su parte, la interacción indirecta abarca las suscripciones y las alertas que recibe el usuario. Las implementaciones de Tableau Server utilizan el repositorio de Tableau Server para [crear vistas personalizadas](https://help.tableau.com/current/server/es-es/adminview_postgres.htm) con [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights). Los administradores de sitios de Tableau Cloud tienen acceso a fuentes de datos seleccionadas, llamadas [Información de administración](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

### Frecuencia de inicio de sesión

¿Cuántas veces iniciaron sesión los usuarios? Cada mes: para medir la interacción de los usuarios, primero debe cuantificar el número de inicios de sesión, los usuarios que inician sesión una única vez y aquellos que nunca iniciaron sesión. Por ejemplo, si doce usuarios inician sesión una única vez, debe determinar por qué. Utilice TS Events (Eventos de Tableau Server) tanto en Tableau Server Insights como en Información de administración de Tableau Cloud.

![Un gráfico de barras muestra la frecuencia de inicios de sesión, y la mayoría de los usuarios inician sesión una vez.](/tableau/current/es-es/blueprint/es-es/Img/bp_user_engagement.png)

### Días desde el último inicio de sesión

¿El uso del contenido se está convirtiendo en un hábito? Cada mes: calcular el número de días que transcurrieron desde el último inicio de sesión es un indicador útil de la interacción de los usuarios con Tableau. Por ejemplo, si 4065 usuarios inician sesión en Tableau durante 0 a 49 días, el uso de Tableau es alto. Esto puede resultar extremadamente útil si se combina con los datos de RR. HH. para analizar la interacción dentro de un departamento o equipo. Utilice TS Users (Usuarios de Tableau Server) tanto en Tableau Server Insights como en Información de administración de Tableau Cloud.

![Un gráfico de barras representa visualmente la frecuencia de inicios de sesión a lo largo del tiempo, con una concentración notable en los primeros 50 días.](/tableau/current/es-es/blueprint/es-es/Img/bp_user_engagement_1.png)

### Suscripciones y alertas

¿Se están enviando las suscripciones y alertas a los usuarios? Cada mes: es importante considerar la actividad directa (publicar, ver e interactuar) y la indirecta (suscripciones y alertas) de Tableau. Incluso si los usuarios no interactúan directamente con el contenido, podrían estar recibiendo correos electrónicos de las suscripciones y las alertas. Esto se puede calcular con los filtros de los eventos de envío de suscripciones y alertas basadas en datos. Utilice TS Events (Eventos de Tableau Server) tanto en Tableau Server Insights como en Información de administración de Tableau Cloud.

![Un gráfico de barras horizontales muestra la cantidad de suscripciones y alertas a las que está suscrito una lista de usuarios.](/tableau/current/es-es/blueprint/es-es/Img/bp_user_engagement_3.png)

### Participación de la comunidad

¿Obtienen los usuarios el soporte que precisan? Cuantificar los datos de participación de los usuarios de su comunidad interna de Tableau puede ayudar a detectar cuestiones recurrentes, así como problemas de adopción generales. En este ejemplo, mediremos a fondo el impacto de un programa de Data Doctor en una comunidad interna.

Las métricas más utilizadas serían, por ejemplo, el número de citas de Data Doctor durante un tiempo determinado y el porcentaje de compañeros recurrentes que formulan preguntas, así como obtener una información básica sobre la cantidad y la temática de los problemas de los usuarios. Otras métricas podrían ser el crecimiento del equipo de Data Doctor o el equipo de campeones de Tableau, o el número de asistentes al Día de Tableau.

![Métricas de participación de la comunidad](/tableau/current/es-es/blueprint/es-es/Img/bp_community_engagement_metrics.jpg)