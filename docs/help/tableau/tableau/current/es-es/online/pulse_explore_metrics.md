---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7020a01a62f3b0fba15518887895d03057aba5a08e7bb9b0e322297ccb4c95d7
title: Explorar métricas con Tableau Pulse
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83880c025dbd47c21e7d7c5c694c48300d65266517bbaf0158fc8f66c355639a
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Explorar métricas con Tableau Pulse

Tableau Pulse le permite tomar decisiones basadas en datos directamente en su flujo de trabajo enviándole información sobre las métricas que sigue.Por ejemplo, si crea informes sobre una métrica periódicamente, Tableau Pulse puede enviarle información sobre cambios importantes en sus datos.Con Tableau Pulse, los usuarios que tienen roles en el sitio de Creator, Explorer del administrador de sitio o Explorer (puede publicar) pueden crear una definición de métrica que proporcione los metadatos para todas las métricas relacionadas.Todos los usuarios pueden seguir e interactuar con métricas, que utilizan la definición principal más filtros opcionales para abarcar los datos para diferentes audiencias y propósitos.Cuando sigue una métrica, la información sobre sus datos se entrega directamente donde está trabajando: por correo electrónico o Slack.

Cada resumen incluye información contextual sobre las métricas que sigue y puede explorar métricas individuales para obtener más información.Para obtener más información sobre IA en Tableau, consulte [IA generativa de Einstein para Tableau](https://help.tableau.com/current/tableau/es-es/about_tableau_gai.htm).

## Introducción a Tableau Pulse

1. Desde la página de inicio de Tableau Cloud, expanda el panel lateral izquierdo y elija Pulse.
2. Desde Tableau Pulse, [Crear métricas con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm), si aún no se han creado las métricas.
3. Utilice la barra Buscar o la pestaña Explorar métricas para buscar métricas existentes y seleccione Seguir para comenzar a recibir información sobre métricas específicas.
4. Desde el menú Mas acciones (...) de una tarjeta de métricas, puede administrar seguidores, ver detalles o ver métricas relacionadas (métricas que comparten una definición de métrica principal pero tienen diferentes filtros o contextos de tiempo).

Para ver una explicación detallada y un ejemplo de cómo funcionan las métricas y las definiciones de métricas, consulte [Definiciones de métricas y métricas](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#Metric).

## Explorar métricas en detalle, ajustar el rango de tiempo o aplicar filtros

Desde la página Exploración de información, puede comprender la métrica de un vistazo, que incluye:

- El valor de la métrica actual.
- El cambio porcentual respecto al período anterior que se compara.
- Filtros aplicados a la definición de métrica.
- Y conocimientos sobre esa métrica.

En la página Métricas, seleccione Filtrar para cambiar el período de tiempo que se está analizando.También puede ajustar los valores filtrados aplicados a la métrica.

Todos los usuarios pueden ajustar los valores del filtro y seguir diferentes métricas basadas en la misma definición.Cuando un usuario sigue una métrica, el período de tiempo y las selecciones de filtro se conservan en su página de inicio y en los resúmenes.

La pestaña Descripción general muestra un gráfico de líneas del rendimiento de su métrica, incluida la dirección en la que tiende la métrica.Pase el cursor sobre diferentes puntos del gráfico de líneas para ver el valor de la métrica en diferentes momentos.

![La página Exploración de información con un gráfico de líneas de las ventas de Superstore.](/tableau/current/es-es/online/es-es/Img/pulse_explore_insights.png)

La pestaña Desglose muestra cómo los diferentes valores de su métrica contribuyen al valor total.Además, puede elegir la dimensión por la que ve su métrica desglosada.Por ejemplo, esta métrica muestra Región de forma predeterminada, pero también puede desglosar la métrica por Director regional o Segmento.

![La pestaña Desglose con un gráfico de barras de las ventas de Superstore por región.](/tableau/current/es-es/online/es-es/Img/pulse_breakdown.png)

Si hay un objetivo o un umbral de fuente de datos establecido en la definición de una métrica, puede ajustar los detalles del gráfico para mostrar los datos del objetivo o del umbral de cada colaborador.De forma predeterminada, el gráfico de desglose muestra una comparación con los datos del período anterior.La opción Detalles del gráfico no aparece para métricas con objetivos o umbrales manuales establecidos.

![Opciones de detalles del gráfico](/tableau/current/es-es/online/es-es/Img/pulse_chart_detail.png)

Tableau Pulse proporciona una ruta para explorar sus datos al generar preguntas para cada información que detecta para una métrica.Al hacer clic en las preguntas sugeridas sobre sus datos, las respuestas se revelan en gráficos fáciles de leer con información sobre los datos subyacentes.

![Una experiencia guiada de preguntas y respuestas con un gráfico de barras que muestra las principales ventas por gerente regional.](/tableau/current/es-es/online/es-es/Img/pulse_q_and_a.png)

Si no ve la información que está buscando, haga clic en el botón Preguntar que aparece a la izquierda de las preguntas disponibles y, a continuación, escriba una nueva pregunta sobre la métrica.Utilizando su pregunta como base, Tableau Pulse buscará y clasificará las coincidencias semánticas en la información que detecta sobre la misma métrica que está investigando.A continuación, mostrará una pregunta por cada información detectada.La configuración de los filtros y los datos disponibles para una métrica afectan a la información que Tableau Pulse puede detectar.

Cuando Tableau Agent en Pulse está activado en Tableau Pulse, puede ver preguntas sugeridas en la página de inicio de Tableau Pulse según métricas agrupadas por fuente de datos, definición o rango de tiempo.Al seleccionar una pregunta, accederá a una página con información clave, visualizaciones relevantes, referencias de fuentes y preguntas de seguimiento sugeridas para ayudarlo a profundizar.Tableau Agent en Pulse usa IA en Tableau, por lo que puede hacer preguntas con sus propias palabras para obtener respuestas en lenguaje natural sobre sus datos.Para obtener más información, consulte [Realizar preguntas y descubrir información en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm).

## Seguir métricas

Siga una métrica para realizar un seguimiento de ella en su página de inicio de Tableau Pulse y en los resúmenes.Para obtener información sobre las siguientes métricas, consulte [Seguir métricas y Administrar seguidores en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_manage_followers.htm).

## Compartir métricas en Slack

Pegue el enlace de una métrica en un mensaje directo, canal o lienzo de Slack, y la métrica se desplegará para mostrar una instantánea de la métrica, el valor de la métrica y la comparación, la información principal y cualquier alerta.Haga clic en la instantánea de la métrica para ver más detalles sobre la métrica.En el mismo panel que los detalles, la pestaña Conversaciones enumera todos los hilos públicos en los que se ha compartido la métrica en Slack.Para obtener más información sobre la métrica, haga clic en el enlace para abrir la métrica en Tableau.También puede seleccionar el menú Más acciones (⋮) para acceder a enlaces directos con los que establecer un objetivo o umbral, o administrar seguidores de la métrica.

**Nota:** Para que se despliegue una métrica, el espacio de trabajo de Slack en el que comparte la métrica debe estar conectado a su sitio de Tableau.

### Cómo afectan los filtros de usuario a las métricas compartidas

La imagen de la instantánea de la métrica que se muestra en el mensaje que comparte refleja la métrica tal como la ve.Si hay filtros de usuario en los datos, otros usuarios de Slack verán su vista filtrada de los datos.Cuando otra persona abre el panel de detalles de una métrica, la instantánea de la métrica se genera en función de los permisos de esa persona.Si hay filtros de usuario y los filtros de esa persona difieren de sus filtros, la instantánea de la métrica puede ser diferente.

## Personalizar la página de inicio y los resúmenes

Personalice su página de inicio de Tableau Pulse ordenando, agrupando o filtrando métricas.Ordene las métricas por intervalo de tiempo o por las que ha seguido recientemente.Agrupe las métricas que comparten una definición de métrica o una fuente de datos.Filtre las métricas para mostrar solo sus favoritas.

1. En la página de inicio de Tableau Pulse, seleccione Ordenar por o Filtrar por.
2. Seleccione cómo desea que se filtren u ordenen sus métricas, por ejemplo, agrupadas por definición de métrica.
3. Para el orden, seleccione Establecer como orden predeterminado para aplicar esto a su página de inicio de Tableau Pulse, a la pestaña de Tableau Mobile Pulse, al resumen de Slack y al resumen de correo electrónico.Para filtrar las métricas que recibe en los resúmenes, consulte [Administrar su resumen de Tableau Pulse](#manage-digest).

También puede ignorar métricas de su resumen de información sin dejar de seguir la métrica.El resumen de la información aparece en la parte superior de la página de inicio y en los resúmenes.Las tarjetas de las métricas ignoradas siguen apareciendo en la página de inicio de Tableau Pulse y en los resúmenes.

1. Abra la página de inicio de Tableau Pulse.
2. Desde la métrica que desea silenciar, seleccione la opción Más acciones (tres puntos verticales).
3. Seleccione Silenciar en el resumen de información.

Para dejar de silenciar una métrica, búsquela en la página de inicio de Tableau Pulse y seleccione la opción Más acciones (tres puntos verticales).Después, seleccione Incluir en el resumen de información.

**Nota:** Su resumen de información se genera cuando sigue dos o más métricas.Si el resumen de información no se genera, siga más métricas o deje de ignorar las métricas que sigue.

## Administrar su resumen de Tableau Pulse

Puede elegir los canales en los que recibe resúmenes de Tableau Pulse y la frecuencia con la que los recibe.De forma predeterminada, los resúmenes se envían semanalmente.Los resúmenes incluyen información sobre cambios importantes en sus datos para que pueda mantenerse actualizado.

1. Desde Tableau Pulse, seleccione su icono de usuario en la esquina superior derecha y luego seleccione Preferencias.
2. Elija cómo desea recibir resúmenes (correo electrónico, Slack y Microsoft Teams).Si su administrador ha desactivado los resúmenes para un canal en particular, no podrá activar ese canal.
3. Elija la frecuencia con la que desea recibir resúmenes (diaria, semanal o mensual).
4. Elija si desea recibir todas las métricas que sigue o solo favoritos.Esta configuración solo afecta a las tarjetas de métricas que aparecen en los resúmenes.Seguirá recibiendo alertas de todas las métricas que sigue.
5. Seleccione Guardar.

Los resúmenes de Slack y correo electrónico se envían a la dirección de correo electrónico asociada con su sitio de Tableau.Los resúmenes de Teams se envían a la cuenta de Teams que se ha asignado a su cuenta de Tableau.Esta asignación la realiza su administrador de Teams cuando configura la aplicación de Tableau para Microsoft 365.

Para recibir resúmenes de Tableau Pulse en Slack, su administrador primero debe [Integrar Tableau con un espacio de trabajo de Slack](https://help.tableau.com/current/online/es-es/slack_admin.htm).Recibirá resúmenes de Tableau Pulse en la aplicación Tableau para Slack automáticamente.Estos resúmenes aparecen en la pestaña Mensajes de la aplicación Tableau para Slack.Para experimentar todo lo que la aplicación Tableau para Slack puede ofrecer, como buscar visualizaciones, compartir visualizaciones y recibir notificaciones, debe conectar la aplicación Tableau para Slack a su sitio de Tableau.Para obtener más información sobre la aplicación de Tableau para Slack, consulte [Recibir notificaciones, buscar y compartir con la aplicación de Tableau para Slack](https://help.tableau.com/current/online/es-es/slack_tableau.htm).

Para recibir resúmenes de Tableau Pulse en Microsoft Teams, su administrador primero debe configurar la aplicación Tableau para Microsoft 365.Además, debe abrir la aplicación Tableau al menos una vez y seguir al menos una métrica para recibir resúmenes.Estos resúmenes aparecen en la pestaña Actividad de la aplicación Tableau para Microsoft Teams.Para obtener información sobre cómo acceder a la aplicación Tableau en Teams, consulte [Usar la aplicación Teams](https://help.tableau.com/current/online/es-es/teams_explore.htm#explore).Para obtener información sobre cómo configurar la aplicación como administrador, consulte [Configurar la aplicación de Tableau para Microsoft 365](https://help.tableau.com/current/online/es-es/teams_set_up.htm).

## Solucionar problemas de Tableau Pulse

Tableau Pulse solo está disponible en Tableau Cloud.Si no tiene información generada por IA en sus resúmenes de Tableau Pulse, es posible que su administrador no haya activado estas funcionalidades para su sitio.Para obtener más información, consulte [Configurar su sitio para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm).

Confirme que sus canales preferidos (correo electrónico, Slack y Microsoft Teams) estén activados para recibir su resumen de Tableau Pulse.Los resúmenes de Slack y correo electrónico se envían a la dirección de correo electrónico asociada con su cuenta de Tableau.Si no recibe su resumen, verifique la dirección de correo electrónico asociada con su cuenta.Es posible que los resúmenes de correo electrónico de Tableau Pulse no tengan el formato adecuado si utiliza determinados clientes de correo electrónico, como Thunderbird o versiones anteriores de Outlook.

También puede consultar sus preferencias de Tableau Pulse para confirmar que su resumen se envía con la frecuencia deseada (diaria, semanal o mensual) a través de correo electrónico, Slack y Microsoft Teams.Si su resumen de Tableau Pulse no estuvo listo a tiempo, puede ver sus métricas en la página de inicio de Tableau Pulse.

Si una métrica que siguió ya no está en su resumen o en su página de inicio de Tableau Pulse, significa que la métrica se ha eliminado.