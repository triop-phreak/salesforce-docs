---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: adfb485773da05bccea4421969762ccd6da3030c6d3cdd133153985e84353873
title: Notas de la versión de Tableau Pulse
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/es-es/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75f557a14fcc73fbc045437ac82a7d42ce8b927515323c6a54fba8b6ab85d3bc
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Notas de la versión de Tableau Pulse

Descubra las novedades de las últimas versiones de Tableau Pulse.Para obtener información más general sobre Tableau Pulse, consulte [Acerca de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_about.htm).Las notas de la versión de esta página son específicas de Tableau Pulse.Para conocer otras funcionalidades de Tableau Cloud, consulte [Notas de la versión de Tableau Cloud](https://help.tableau.com/current/online/es-es/whatsnew_online.htm).

## Notas de la versión

### Añadido el 23 de octubre de 2026

#### Preguntar a Tableau Agent en Pulse sobre cualquier fecha de sus datos (se requiere Tableau+ o Probar IA)

Tanto si pregunta por hace tres días como por hace tres años, Tableau Agent en Pulse filtra los datos para responder a su pregunta sin necesidad de un calendario personalizado o de una comparación.Puede explorar cualquier fecha que exista en su fuente de datos y cualquier fecha de comparación.Anteriormente, solo podía preguntar sobre los períodos de tiempo de período hasta la fecha, período completo y ventana móvil que están disponibles como filtros de métricas.

Tableau Agent en Pulse utiliza información preprocesada para responder a sus preguntas sobre estas fechas, por lo que puede confiar en que la información se basa en el mismo análisis estadístico que respalda otra información de Tableau Pulse.Sin embargo, Tableau Agent en Pulse solo enlaza con una fuente de métricas para una información si se puede generar una métrica para ese periodo de tiempo, lo cual es posible si el periodo de tiempo se alinea con los filtros disponibles de periodo hasta la fecha, periodo completo o ventana móvil.

Para obtener información sobre cómo acceder a Tableau Agent en Pulse, consulte [Hacer preguntas con Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm#quick-query).

![Tableau Agent en Pulse comparando la cuota de mercado de agosto y septiembre con la de junio y julio](/tableau/current/es-es/online/es-es/Img/pulse_agent_specific_time_period.png)

### Añadido el 8 de octubre de 2026

#### Añadir enlaces a los miembros de dimensión de una métrica

Ayude a los lectores de métricas a obtener más información o a tomar medidas añadiendo enlaces a los gráficos de barras de desglose y de información para las métricas.Agregue enlaces a las dimensiones que se muestran en estos gráficos como parte del paso Información detallada al crear o editar una definición de métrica.Los enlaces que defina pueden incluir dimensiones como variables para crear enlaces dinámicos específicos para miembros de dimensión individuales.Por ejemplo, si tiene flujos de trabajo únicos para diferentes territorios de productos, puede insertar una variable para dirigir a los lectores de métricas al flujo de trabajo correcto para cada territorio.Para obtener más información, consulte [Añadir enlaces de dimensión](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#dimension-links).

Al situar el ratón sobre una barra de un gráfico, puede ver si ese miembro de dimensión tiene algún enlace asociado.Haga clic en la barra para acceder a los enlaces.Si un miembro de dimensión no tiene enlaces, al hacer clic en la barra accederá a una métrica filtrada por ese miembro de dimensión.Si un miembro de dimensión tiene enlaces, aparece una opción encima de los enlaces para ir a la métrica filtrada.

![Un enlace a los comentarios de CSAT sobre el miembro Burger para la dimensión Categoría de menú](/tableau/current/es-es/online/es-es/Img/pulse_insight_link.png)

#### Obtener una visión completa de sus métricas en Slack

No necesita salir de Slack para investigar y colaborar con las métricas.Ahora, cuando comparte un enlace de métrica en Slack, ese enlace se despliega para mostrar la métrica completa, incluida la información principal y cualquier alerta.Haga clic en la métrica para abrir más detalles y el historial de conversaciones.En la pestaña Conversaciones, verá todos los hilos públicos en los que se ha compartido el enlace de la métrica, lo que le permite estar al día y hace que los debates sobre los datos sean transparentes para todos los miembros de su organización.Para obtener más información, consulte [Compartir métricas en Slack](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#slack-share).

![La métrica Cuota de mercado desplegada en Slack con el panel de detalles abierto para mostrar los filtros, el valor, la comparación, el estado, las alertas y la información](/tableau/current/es-es/online/es-es/Img/pulse_slack_unfurling.png)

### Añadido el 26 de agosto de 2026

#### Recibir resúmenes de métricas y alertas en Microsoft Teams

Tableau Pulse le ayuda a supervisar sus datos en su flujo de trabajo.Ahora puede recibir actualizaciones importantes sobre sus métricas en Microsoft Teams.Los resúmenes y las alertas de Tableau Pulse aparecen en sus mensajes, por lo que no necesita abrir la aplicación para ver el rendimiento de sus métricas.Para obtener información sobre la aplicación Tableau para Microsoft Teams, consulte [Acceso al contenido de Tableau en Microsoft 365](https://help.tableau.com/current/online/es-es/teams_explore.htm).

![Resumen de Tableau Pulse enviado como mensaje de Microsoft Teams con tres métricas de ventas](/tableau/current/es-es/online/es-es/Img/pulse_teams_digest.png)

Para recibir resúmenes y alertas en Microsoft Teams, debe usar la aplicación Tableau al menos una vez y seguir al menos una métrica.Estos resúmenes se entregan según las preferencias que ha establecido en el sitio web de Tableau Pulse.Si desea recibir resúmenes con una frecuencia diferente, recibir solo sus métricas favoritas en los resúmenes o desactivar las alertas para métricas específicas, seleccione Administrar resumen para ir al sitio web de Tableau Pulse y actualizar sus preferencias.Para obtener más información, consulte [Administrar su resumen de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#manage-digest) y [Desactivar alertas de una métrica](https://help.tableau.com/current/online/es-es/pulse_alerts.htm#turn-off).

#### Organizar métricas con categorías

Ahora puede añadir hasta 10 etiquetas a una definición de métrica al configurar la definición principal.Para saber cómo hacerlo, consulte [Configurar la definición principal](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#create).Las etiquetas que añada aparecen en la definición y en las métricas basadas en esa definición.Con estas etiquetas, puede ordenar métricas y filtrar definiciones de métricas.

Para ordenar sus métricas, en la pestaña Seguidas de la página de inicio de Tableau Pulse, seleccione el menú Ordenar por y, a continuación, seleccione Categorías.

![Métricas en la página de inicio de Tableau Pulse ordenadas por la etiqueta Líderes de ventas](/tableau/current/es-es/online/es-es/Img/pulse_sort_tags.png)

Las etiquetas también aparecen como filtros en la pestaña Explorar métricas de la página de inicio de Tableau Pulse.Para filtrar definiciones de métricas por categoría, seleccione una de las categorías que se encuentran encima de la lista de definiciones.

![Una lista de definiciones de métricas filtradas por la categoría Líderes de ventas](/tableau/current/es-es/online/es-es/Img/pulse_browse_tags.png)

#### Preguntar a Tableau Agent en Pulse sobre los miembros de dimensión superiores o inferiores (se requiere Tableau+ o Probar IA)

¿Quiere saber qué productos se venden mejor o qué cuentas tienen problemas?Pregunte a Tableau Agent en Pulse sobre los colaboradores con mayor o menor volumen, los detractores o los impulsores de una dimensión.Si hay objetivos o umbrales que se pueden desglosar para esa dimensión, puede preguntar cómo rinden los miembros de la dimensión en relación con el objetivo o el umbral.

De forma predeterminada, Tableau Agent en Pulse informa de los siete miembros de dimensión superiores o inferiores si no especifica el número.Puede obtener información sobre hasta 50 miembros de dimensión especificando el número en su pregunta.Para obtener información sobre cómo acceder a Tableau Agent en Pulse, consulte [Hacer preguntas con Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm#quick-query).

![Un gráfico de barras que muestra los 20 principales representantes de ventas por cuota de mercado](/tableau/current/es-es/online/es-es/Img/pulse_discover_top_n.png)

#### Iniciar una conversación con Tableau Agent en Pulse desde un resumen de correo electrónico (se requiere Tableau+ o Probar IA)

Investigue las métricas en su resumen de correo electrónico seleccionando las preguntas que aparecen junto a los nombres de grupo de métricas.Estas preguntas abren Tableau Agent en Pulse, donde puede continuar la conversación para descubrir información adicional sobre ese grupo de métricas.Para que estas preguntas aparezcan en su resumen de correo electrónico, debe tener sus métricas ordenadas por fuente de datos o definición de métrica.

![Un resumen por correo electrónico con la pregunta ¿Qué impulsa estos cambios?Pregunte a Tableau Agent en Pulse.](/tableau/current/es-es/online/es-es/Img/tableau_email_digest_hook.png)

### Añadido el 2 de julio de 2026

#### Ver sus métricas en modo oscuro

Tableau Pulse ahora usa el tema que ha establecido para Tableau Cloud.Puede configurar su tema en la página de configuración de su cuenta de Tableau Cloud.

1. Para configurar su tema, vaya a la página de inicio de Tableau Cloud.Si está viendo Tableau Pulse, para volver a Tableau Cloud, seleccione el icono de flecha junto al título de Tableau Pulse en el encabezado.
2. Seleccione su icono de perfil en la esquina superior derecha.
3. Seleccione Configuración de mi cuenta.
4. En Accesibilidad, para el Tema, seleccione Oscuro.
5. Seleccione Guardar cambios.

![La página de inicio de Tableau Pulse que muestra métricas en modo oscuro](/tableau/current/es-es/online/es-es/Img/pulse_dark_mode.png)

#### Obtenga mejores respuestas con Tableau Agent actualizado en Pulse (Enhanced Q&A)

Tableau Agent en Pulse (anteriormente conocido como Enhanced Q&A o Descubrir) ahora funciona con GPT-5.2.Este modelo de lenguaje grande actualizado permite a Tableau Agent en Pulse manejar datos más complejos con mayor precisión al responder sus preguntas.Para obtener más información sobre Tableau Agent en Pulse, consulte [Realizar preguntas y descubrir información en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm).

Se seleccionó el modelo GPT-5.2 porque es el más adecuado para proporcionar respuestas confiables para Tableau Agent en Pulse.Tenga en cuenta que este modelo no analiza los datos.En su lugar, se basa en información precalculada que se basa en análisis estadísticos realizados por Tableau para responder preguntas sobre sus métricas.

#### Averiguar quién editó una definición de métrica

La nueva etiqueta Última modificación por muestra el usuario que editó por última vez una definición de métrica.Esta etiqueta aparece en la pestaña Explorar métricas en la página de inicio, en la página que enumera las métricas basadas en una definición y en la información de metadatos de una métrica.

![Columna de última modificación en la lista de definiciones de métricas](/tableau/current/es-es/online/es-es/Img/pulse_last_modified_browse.png)

![Listado de última modificación en metadatos de detalles de métricas](/tableau/current/es-es/online/es-es/Img/pulse_last_modified_details.png)

### Añadido el 18 de junio de 2026

#### Pruebe Tableau Agent en Pulse (Enhanced Q&A) de forma gratuita en su sitio de Tableau existente

Si es administrador del sitio de Tableau, ahora puede activar una prueba de Tableau Agent en Pulse (Enhanced Q&A) con la configuración Probar sitio de IA.Probar IA es la única forma de probar las capacidades de AI en un sitio de Tableau existente.Iniciar la versión de prueba es tan sencillo como activar la configuración en Tableau Cloud, sin necesidad de configurar una organización de Salesforce.La prueba dura 60 días y puede limitar el acceso a las sesiones de Tableau Agent en Pulse (Enhanced Q&A) a grupos de usuarios específicos o hacer que estén disponibles para todos los usuarios de un sitio.Para obtener más información, consulte [Probar Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/tableau_gai_trial.htm).

#### Limitar el acceso a Tableau Agent en Pulse (Enhanced Q&A)

Como administrador del sitio de Tableau, cuando activa Tableau Agent en Pulse (Enhanced Q&A), puede limitar el acceso a grupos de usuarios específicos.Esta configuración facilita que un subconjunto de usuarios explore Tableau Agent en Pulse antes de que sea accesible para todos los usuarios de un sitio.Para obtener información sobre cómo ajustar la configuración del sitio, consulte [Activar Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#tableau-enhancedQA-discover).

**Nota:** Enhanced Q&A (Descubrir) ha cambiado de nombre a Tableau Agent en Pulse.La funcionalidad sigue siendo la misma.Solo ha cambiado el nombre.Verá el cambio de nombre en las próximas versiones.

### Añadido el 4 de junio de 2026

#### Cree métricas puntuales para realizar un seguimiento de las instantáneas de sus datos

La nueva configuración de temporalidad en una definición de métrica tiene dos opciones: a lo largo del tiempo y más reciente en el tiempo.Esta configuración de temporalidad controla si un valor de métrica es acumulativo durante todo el período o una instantánea de los datos en la fecha más reciente.Para obtener más información sobre cómo configurar la definición de métrica principal, consulte [Definir el valor de la métrica](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#Define).

![Configuración de temporalidad en la definición de métrica principal](/tableau/current/es-es/online/es-es/Img/pulse_point_in_time_setting.png)

Cuando establece la temporalidad en el último punto en el tiempo, el valor de la métrica es la agregación de los datos en la última fecha del período.En el caso de que los puntos en el gráfico de métricas representen más de un día, el valor de cada punto en el gráfico es para la última fecha del período representado por el punto.Esta configuración es útil para los datos en los que un valor de métrica acumulado para todo el período de tiempo no tiene sentido, como los datos de inventario.En las métricas de este tipo aparece una insignia “Último punto en el tiempo”.

![Insignia de punto en el tiempo en la página de detalles de la métrica](/tableau/current/es-es/online/es-es/Img/pulse_point_in_time_badge.png)

A lo largo del tiempo es la temporalidad predeterminada.El valor de las métricas con una temporalidad en el tiempo es acumulativo para todo el período de tiempo, y cada punto en un gráfico de métricas no acumulativo es el valor agregado para el período cubierto por ese punto.Antes de la introducción de la configuración de temporalidad, todas las métricas tenían temporalidad extratemporal, a menos que utilizara el editor avanzado para calcular una métrica de un momento dado.

### Añadido el 14 de abril de 2026

#### Supervisar las métricas de Pulse en su pantalla de inicio

Para estar al tanto de sus métricas de Pulse favoritas, agregue el widget de Tableau a su pantalla de inicio.Para que el widget muestre métricas de Pulse, deberá agregar métricas como favoritas y ajustar la configuración de la aplicación para que el widget pueda acceder a sus datos.Para obtener información sobre cómo configurar los ajustes y seleccionar métricas para el widget, consulte [Configurar el widget de Tableau para que muestre métricas en la pantalla de inicio](https://help.tableau.com/current/mobile/mobile-user/es-es/tableau_mobile_interact.htm#widget).

![Widget que muestra métricas de tiempo de conversación y espera](/tableau/current/es-es/online/es-es/Img/pulse_mobile_widget.png)

### Añadido el 26 de marzo de 2026

#### Filtrar métricas de Pulse en dashboards

El objeto Pulse le permite agregar métricas a los dashboards junto con las visualizaciones.Ahora puede configurar el objeto Pulse para que responda cuando seleccione un filtro de entrada en el dashboard.Para que el objeto Pulse responda a un filtro, el filtro debe ser una dimensión de la misma fuente de datos a la que se conecta la definición de métrica, y esa dimensión debe ser un filtro de métrica ajustable en la definición de métrica.Para obtener información sobre cómo configurar el objeto Pulse y sobre cómo funcionan los filtros con el objeto Pulse, consulte [Añadir métricas a un dashboard](https://help.tableau.com/current/online/es-es/pulse_dashboard.htm#dashboard-object).

![Opción de filtro de objetos del dashboard de Pulse](/tableau/current/es-es/online/es-es/Img/pulse_dashboard_object_filters.png)

#### Ver métricas de Pulse en la suscripción al dashboard y exportar imágenes

Si recibe una suscripción a un dashboard que contiene una imagen, o si exporta una imagen de un dashboard, las métricas de Pulse ahora se incluyen en la imagen del dashboard.Tenga en cuenta que las exportaciones de PDF y PowerPoint de los dashboards aún no admiten métricas de Pulse.Para obtener más información sobre cómo suscribirse a un dashboard, consulte [Crear una suscripción a una vista o libro de trabajo](https://help.tableau.com/current/online/es-es/subscribe_user.htm).

![Métricas de ventas de Pulse en una imagen de suscripción de correo electrónico](/tableau/current/es-es/online/es-es/Img/pulse_dashboard_subscription.png)

### Añadido el 12 de marzo de 2026

#### Obtener una descripción general de sus métricas con resúmenes de correo electrónico optimizados

Los resúmenes de correo electrónico de Tableau Pulse tienen un nuevo diseño que lo ayuda a ponerse al día rápidamente con sus métricas.El diseño compacto muestra en la pantalla información clave sobre más métricas.Para asegurarse de que recibe los resúmenes de correo electrónico, consulte [Administrar su resumen de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#manage-digest).

![Una lista compacta de métricas en un resumen de correo electrónico](/tableau/current/es-es/online/es-es/Img/pulse_digest_redesign.png)

#### Comprender la información de Enhanced Q&A con visualizaciones en línea (se requiere una licencia de Tableau+)

Cuando la sección de Enhanced Q&A responde a su pregunta, proporciona un resumen de información con citas de cada fuente de información.Ese resumen de información ahora se ilustra con una visualización en línea de la fuente de información más importante.Anteriormente, tenía que hacer clic en cada cita para ver la fuente de información.Si hay varias fuentes de información, aún puede hacer clic en los números de citas para ver las otras fuentes de información y sus visualizaciones.Para obtener más información sobre cómo usar Enhanced Q&A consulte [Explorar grupos de métricas con Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm#Explore).

![Un gráfico de barras en línea que admite información sobre los ingresos totales](/tableau/current/es-es/online/es-es/Img/pulse_inline_viz.png)

### Añadido el 6 de febrero de 2026

#### Acceder fácilmente a sus datos desde su página de inicio de Tableau Pulse (se requiere la edición de licencia de Tableau+)

El nuevo botón Descubrir con IA en la página de inicio de Tableau Pulse le brinda acceso rápido a la experiencia Enchanced Q&A.Enhanced Q&A, también conocido como Descubrir, es una forma conversacional impulsada por IA de investigar sus datos.Haga una pregunta utilizando lenguaje natural y las preguntas y respuestas mejoradas analizarán las métricas de un grupo para descubrir información.Para que el botón Analizar con IA aparezca en su página de inicio, sus métricas deben estar ordenadas por fuente de datos o definición.Para obtener más información sobre Enhanced Q&A consulte [Explorar grupos de métricas con Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm#Explore).

![Botón Analizar con IA situado encima de un grupo de métricas](/tableau/current/es-es/online/es-es/Img/pulse_discover_quick_query.png)

### Añadido el 29 de enero de 2026

#### Desactivar alertas de una métrica

Recibirá una alerta cuando una métrica que está siguiendo cruce un rango de umbral desfavorable o tenga una nueva tendencia desfavorable.Si no desea recibir alertas para una métrica específica, desactive las alertas para esa métrica.Para desactivar las alertas, seleccione el menú de acciones (⋮ o ⋯) de esa métrica y, a continuación, seleccione Desactivar alertas.

![Opción de menú Desactivar alertas para una métrica](/tableau/current/es-es/online/es-es/Img/pulse_turn_off_alert.png)

Para ver una lista de las métricas para las que ha desactivado las alertas, seleccione su icono de usuario en la esquina superior derecha de cualquier página de Tableau Pulse.Seleccione Preferencias y luego seleccione la pestaña Alertas.Si decide que desea volver a recibir alertas, haga clic en una métrica de esta lista para abrirla, seleccione el menú de acciones y, a continuación, seleccione Activar alertas.

![Lista de métricas con alertas que están desactivadas](/tableau/current/es-es/online/es-es/Img/pulse_alert_preferences.png)

#### Asignar un nombre personalizado a su objetivo o umbral

Si la etiqueta predeterminada “objetivo” o “umbral” no representa los datos de su organización, puede introducir una etiqueta personalizada para que se muestre a los observadores de métricas.Puede establecer una etiqueta personalizada para los objetivos de fuente de datos y umbrales, así como para objetivos manuales y umbrales.Para obtener más información sobre cómo establecer objetivos y umbrales, consulte [Configurar los objetivos y umbrales de las fuentes de datos](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#ds-goal) y [Establecer objetivos y umbrales manuales con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_goals.htm).

![Opción de etiqueta de objetivo personalizada](/tableau/current/es-es/online/es-es/Img/pulse_custom_goal_label.png)

Esta etiqueta personalizada aparece en el indicador de progreso de objetivo o umbral, en el gráfico de métricas y en las estadísticas.Por ejemplo, un objetivo con la etiqueta personalizada “objetivo” indica la cantidad del objetivo alcanzado.

![Etiqueta personalizada que muestra la cantidad de indicador de objetivo cumplido](/tableau/current/es-es/online/es-es/Img/pulse_custom_goal_progress.png)

#### Obtener información sobre las métricas correlacionadas con Enhanced Q&A (se requiere una licencia de Tableau+)

Ahora puede realizar preguntas y respuestas mejoradas sobre las similitudes entre las métricas.Enhanced Q&A proporciona información sobre la fuerza y la dirección de la correlación, y sobre si es positiva o negativa.Para acceder a Enhanced Q&A, seleccione el botón Preguntar en una métrica y luego seleccione una pregunta de preguntas y respuestas mejorada.O bien, desde la página de inicio de Pulse, seleccione una de las preguntas y respuestas mejoradas para un grupo de métricas.

![El resumen de información de métrica correlacionada muestra la relación entre el COGS y el precio del material por unidad](/tableau/current/es-es/online/es-es/Img/pulse_discover_correlation.png)

Enhanced Q&A busca correlaciones solo en definiciones de métricas que tienen candidatos de correlación identificados.Para que Enhanced Q&A explique una correlación, el coeficiente de correlación debe ser de al menos 0,7, y la correlación debe ocurrir dentro del período de tiempo específico sobre el que pregunta.Para obtener más información sobre cómo configurar candidatos de correlación, consulte [Configurar información](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#configure-insights).

### Añadido el 8 de enero de 2026

#### Supervisar si una métrica está en vías de alcanzar su objetivo (se requiere una licencia de Tableau+)

Para las métricas que tienen un objetivo establecido, ahora puede ver si se espera que la métrica cumpla su objetivo al final del período actual.El estado Hacia el camino o Fuera del camino de una métrica aparece junto al progreso del objetivo, y la línea de pronóstico en el gráfico se vuelve verde o roja para reflejar este estado.Si no desea que esta información aparezca en una métrica, desactive el tipo de información Ritmo para conseguir el objetivo en la definición de métrica.Para obtener más información, consulte [Configurar información](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#configure-insights).

![Información sobre el ritmo hacia el objetivo que muestra un objetivo en buen camino para el trimestre](/tableau/current/es-es/online/es-es/Img/pulse_pace_to_goal.png)

#### Realizar un seguimiento de tus métricas favoritas

Si hay métricas clave que desea supervisar, seleccione el icono de estrella para agregarlas a sus favoritos.Para agregar una métrica como favorita, debe seguirla.

![Icono de estrella Favorito en una métrica](/tableau/current/es-es/online/es-es/Img/pulse_favorite_metric.png)

Puede filtrar las métricas que aparecen en su página de inicio de Tableau Pulse para ver solo favoritos.También puede ajustar sus preferencias de resumen para mostrar solo las métricas favoritas en el correo electrónico y los resúmenes de Slack.Tenga en cuenta que si configura sus resúmenes para mostrar solo favoritos, seguirá recibiendo alertas para cualquier métrica que siga.Para obtener información sobre cómo configurar sus preferencias de resumen, consulte [Administrar su resumen de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#manage-digest).

![Filtrar por todas las opciones de métrica o favoritas](/tableau/current/es-es/online/es-es/Img/pulse_favorite_filter.png)

### Añadido el 18 de diciembre de 2025

#### Validar su calendario personalizado

Cuando configura un calendario personalizado como parte de una definición de métrica, Tableau Pulse valida los datos para asegurarse de que estén en el formato correcto.Si su calendario personalizado no pasa esta validación, verá un mensaje de error que le ayudará a solucionar problemas del calendario.El error que se muestra es el primer error que encuentra Tableau Pulse.Para comprender cómo Tableau Pulse valida los campos en su calendario personalizado, consulte [Requisitos para calendarios personalizados](https://help.tableau.com/current/online/es-es/pulse_data_source_requirements.htm#ds-requirement-calendar).

![Mensaje de error de calendario personalizado para el mes que ya está en uso](/tableau/current/es-es/online/es-es/Img/pulse_custom_calendar_validation.png)

### Añadido el 20 de noviembre de 2025

#### Recibir notificaciones móviles de cambios importantes en sus métricas

Tableau Mobile ahora le envía alertas como notificaciones push cuando detecta cambios desfavorables en las métricas que sigue.Estas alertas incluyen cuando una métrica cruza un rango de umbral desfavorable y cuando se detecta una nueva tendencia desfavorable.Pulse en una alerta para obtener más información sobre estos cambios en sus datos.

![Notificación móvil de tendencia desfavorable](/tableau/current/es-es/online/es-es/Img/pulse_mobile_push_notification.png)

Para recibir notificaciones push, debe activarlas para la aplicación Tableau en su dispositivo.Recibirá estas notificaciones aunque la aplicación Tableau Mobile esté cerrada, siempre que tenga las notificaciones activadas.Si tiene un dispositivo Android, cuando instale la aplicación de Tableau, estas notificaciones se desactivarán de manera predeterminada.

##### Activar notificaciones en Android

1. En su dispositivo Android, vaya a Ajustes > Notificaciones > Notificaciones de aplicaciones.
2. En el menú, seleccione Todas las aplicaciones.
3. Seleccione Tableau.
4. En Categorías de notificación, seleccione Mostrar categorías no utilizadas.
5. Seleccione Otro.
6. Asegúrese de que el botón de Tableau Pulse esté activado.

##### Activar notificaciones en iOS

1. En su dispositivo iOS, vaya a Ajustes > Notificaciones.
2. Seleccione Tableau.
3. Asegúrese de que el botón Permitir notificaciones esté activado.

#### Obtener información de Enhanced Q&A sobre objetivos y umbrales (se requiere una licencia de Tableau+)

Si una métrica tiene un objetivo o un umbral, Enhanced Q&A ahora tiene ese contexto y le proporciona información sobre el rendimiento de los datos en relación con el objetivo o el umbral.Para acceder a Enhanced Q&A, seleccione el botón Preguntar en una métrica y luego seleccione una pregunta de preguntas y respuestas mejorada.O bien, desde la página de inicio de Tableau Pulse, seleccione una de las preguntas y respuestas mejoradas para un grupo de métricas.

![Información sobre la probabilidad de alcanzar el objetivo](/tableau/current/es-es/online/es-es/Img/pulse_discover_goal.png)

#### Consultar los objetivos y los umbrales en la página de inicio de Tableau Pulse

Las tarjetas de métricas que se muestran en la pestaña Siguiente de la página de inicio ahora muestran información sobre objetivos y umbrales.De un vistazo, puede ver el rendimiento de todas sus métricas tanto en comparación con el período anterior como en relación con los objetivos o umbrales.

![Objetivo para el trimestre mostrado en la tarjeta de métricas](/tableau/current/es-es/online/es-es/Img/pulse_home_card_goal.png)

#### Ir a la fuente de datos conectada para una métrica

Las métricas y las definiciones de métricas ahora se vinculan a la fuente de datos a la que están conectadas, lo que le permite abrir fácilmente esa fuente de datos en Tableau Cloud.

- En una definición de métrica, vaya al paso de definición principal y, a continuación, seleccione el nombre de la fuente de datos.
    
    ![Vincular una fuente de datos en una definición de métrica](/tableau/current/es-es/online/es-es/Img/pulse_definition_data_source_link.png)
- En una métrica, seleccione el icono de información para ver los metadatos de la métrica y luego seleccione el nombre de la fuente de datos.
    
    ![Vincular una fuente de datos en métrica](/tableau/current/es-es/online/es-es/Img/pulse_metric_data_source_link.png)

### Añadido el 6 de noviembre de 2025

#### Ver una leyenda descriptiva en los gráficos

El gráfico general de una métrica ahora muestra una leyenda que etiqueta cada uno de los elementos del gráfico.La leyenda le ayuda a comprender qué datos del gráfico están completos, cuáles aún están en curso y cuáles son un pronóstico, así como cualquier objetivo o umbral.

![Leyenda del gráfico que muestra los valores completados y en curso y el pronóstico](/tableau/current/es-es/online/es-es/Img/pulse_legend.png)

#### Filtrar datos con funciones de usuario en definiciones avanzadas

Cuando crea una definición de métrica con el editor avanzado, ahora puede agregar funciones de usuario que filtran los datos por usuarios o grupos específicos.Estas funciones son una alternativa útil si no tiene seguridad a nivel de fila en la fuente de datos a la que está conectada la definición de métrica.Para obtener más información sobre cómo redactar funciones de usuario, consulte [Funciones de usuario](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_user.htm).

### Añadido el 23 de octubre de 2025

#### Controlar los canales en los que los usuarios pueden recibir resúmenes

Como administrador de Tableau Cloud, ahora puede desactivar la capacidad de los usuarios para recibir resúmenes y alertas de Tableau Pulse por correo electrónico y Slack.Cuando se desactiva un canal, aparece un mensaje que informa a los usuarios de ello en sus preferencias de Tableau Pulse.Para obtener más información, consulte [Configurar resúmenes](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#digest-time).

![Configuración del sitio para canales de resumen](/tableau/current/es-es/online/es-es/Img/pulse_channel_setting.png)

#### Establecer el día en que se generan los resúmenes

Como administrador de Tableau Cloud, ahora puede establecer el día de la semana y el día del mes en que se generan los resúmenes semanales y mensuales.Tableau Pulse comienza a generar resúmenes a la hora de inicio designada en estos días.Para obtener más información, consulte [Configurar resúmenes](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#digest-time).

![Configuración del sitio para la programación del resumen](/tableau/current/es-es/online/es-es/Img/pulse_schedule_setting.png)

### Añadido el 3 de octubre de 2025

#### Comprobar el pronóstico de una métrica

El gráfico general de una métrica ahora muestra un pronóstico de cómo se espera que se desempeñe la métrica durante el resto del período.Los pronósticos están disponibles para sitios con una edición de licencia de Tableau+ y aparecen solo en métricas con rangos de tiempo de período hasta la fecha.Si Tableau Pulse no confía en un pronóstico, el pronóstico no aparece en el gráfico de descripción general, pero aún puede usar el botón Preguntar para ver el pronóstico.Si no desea que una métrica muestre un pronóstico, desactive el tipo de información del pronóstico en la definición de métrica.Para obtener más información sobre el tipo de información del pronóstico, consulte [Tipos de información de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_insights_platform_insight_types.htm#InsightTypesList).

![Pronóstico de métricas para fin de mes](/tableau/current/es-es/online/es-es/Img/pulse_forecast.png)

#### Clonar una definición de métrica existente

Obtenga una ventaja a la hora de crear una definición de métrica clonando una definición existente.Cuando clona una definición, toda la configuración de la definición original se transfiere, excepto el paso de gobernanza.La clonación es especialmente útil si necesita configurar definiciones para diferentes medidas de la misma fuente de datos.Para guardar una definición clonada, debe cambiar uno o varios de los filtros de medida, agregación, dimensión Tiempo o métrica ajustable para que la definición clonada no sea idéntica a la definición original.Para obtener más información, consulte [Clonar una definición de métrica](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#clone).

![Botón Clonar definición](/tableau/current/es-es/online/es-es/Img/pulse_clone_definition.png)

#### Hacer preguntas sobre los períodos de tiempo continuos con Enhanced Q&A

Ahora puede hacer preguntas sobre lo que ha sucedido con sus datos en los últimos 7, 14, 30, 60 o 90 días.Enhanced Q&A proporcionará una respuesta que analiza ese período preciso, utilizando el mismo filtro de ventana de fecha móvil que puede aplicar a las métricas.Para acceder a Enhanced Q&A, seleccione el botón Preguntar en una métrica y luego seleccione una pregunta de preguntas y respuestas mejorada.O bien, desde la página de inicio de Pulse, seleccione una de las preguntas y respuestas mejoradas para un grupo de métricas.Enhanced Q&A requiere una edición de licencia de Tableau+.

![Resultados de Enhanced Q&A de los últimos 14 días](/tableau/current/es-es/online/es-es/Img/pulse_discover_last_14_days.png)

### Añadido el 11 de septiembre de 2025

#### Establecer un desplazamiento de fechas que se ajuste dinámicamente a sus datos

En el caso de las métricas que abarcan un periodo de tiempo hasta la fecha, el valor que se muestra para una métrica es para la fecha de hoy.Si la fuente de datos de la métrica no tiene datos para hoy, el valor de la métrica es nulo.Establezca un desplazamiento de fecha dinámico en la definición de métrica para que esta muestre el valor de una fecha del pasado en lugar de ser nula.Con un desplazamiento dinámico, Tableau Pulse ajusta la serie temporal de una métrica para que finalice con la fecha más reciente que tiene datos.Para obtener más información, consulte [Establecer un desplazamiento de fechas](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#date-offset).

![Ajuste de desplazamiento dinámico de tiempo](/tableau/current/es-es/online/es-es/Img/pulse_dynamic_offset.png)

#### Resúmenes simplificados de Descubrir

Enhanced Q&A (Descubrir) ahora utiliza un formato de Markdown inteligente para generar resúmenes de información fáciles de leer.Los resúmenes de información generados por IA se estructuran automáticamente con encabezados, viñetas y resúmenes, lo que le facilita escanear y comprender su información rápidamente.

**Nota:** Los controles de formato personalizados no se admiten actualmente para los resúmenes de información en Descubrir.

![Resumen de información de Descubrir](/tableau/current/es-es/online/es-es/Img/pulse_discover_formatted_briefs.png)

### Añadido el 28 de agosto de 2025

#### Mostrar más colaboradores en el gráfico de desglose

¿Tiene curiosidad por saber cómo contribuyen los diferentes miembros de una dimensión a una métrica?Seleccione Mostrar más para incluir más colaboradores en el gráfico de desglose.El gráfico de desglose muestra 7 colaboradores para empezar, y se muestran 7 más cada vez que selecciona mostrar más, hasta 50 colaboradores en total.

![Botón Mostrar más colaboradores](/tableau/current/es-es/online/es-es/Img/pulse_show_more.png)

#### Establecer el rango de tiempo de una métrica en una ventana de tiempo continuo

Una ventana continua muestra los datos más recientes de 7, 14, 30, 60 o 90 días.También puede seleccionar una ventana que muestre los datos de 1 año en meses y esa ventana termine con el mes completo más reciente.El periodo de comparación de estas métricas sigue el mismo periodo de tiempo móvil.

Para ajustar el intervalo de tiempo, seleccione la opción Filtrar en una métrica.Cuando configura este filtro, crea una nueva métrica si aún no existe una con esos filtros.Asegúrese de seguir la métrica filtrada para realizar un seguimiento de ella.Los seguidores no se transfieren de la métrica anterior.

![Opciones de la ventana de tiempo móvil](/tableau/current/es-es/online/es-es/Img/pulse_rolling_window.gif)

#### Utilice la IA generativa para hacer preguntas al explorar una métrica (Tableau+)

Para cualquier métrica, puede hacer clic en Preguntar para hacer preguntas mediante la búsqueda semántica o profundizar en la IA generativa.En la misma interfaz, utilice Ask Q&A y respuestas para encontrar información de confianza rápidamente, o utilice Enhanced Q&A (Descubrir) para una exploración más conversacional guiada por el LLM en el mismo contexto.

![Preguntas de IA generativa sobre una métrica](/tableau/current/es-es/online/es-es/Img/pulse_insight_ask_discover.png)

Desde cualquier página de detalles de métricas en Tableau Pulse, en Descubrir información importante, haga clic en el botón Preguntar.Escriba una pregunta en la primera barra de búsqueda para ejecutar la búsqueda semántica en la información detectada.En los resultados de búsqueda, haga clic en una pregunta con el icono de destello para utilizar las preguntas y respuestas mejoradas con la exploración guiada por el LLM.En la página Descubrir que se abre, haga preguntas de seguimiento sobre la misma métrica o métricas relacionadas que sigue, todo en el mismo flujo de conversación.

Puede hacer preguntas sobre métricas que comparten la misma fuente de datos.Las respuestas del LLM pueden variar en función de los datos disponibles y la cobertura de información.Disponible solo en Tableau+.

#### El enrutamiento de solicitudes de LLM con reconocimiento geográfico ahora es compatible con la experiencia de Enhanced Q&A (Descubrir) y los resúmenes de información

Tableau Pulse Enhanced Q&A (Descubrir) ahora admite el enrutamiento de LLM con reconocimiento geográfico a través de Einstein GPT Gateway mediante Azure Open AI.(Se requiere Tableau+ o Einstein 1).Las solicitudes de LLM se enrutan a la región admitida más cercana según su organización de Salesforce, lo que mejora la latencia y admite los requisitos de residencia de datos.Las solicitudes de detección se realizan con su ID de organización de Salesforce, que permite enmascarar y enrutar controles cuando se utiliza el derecho necesario.Los resúmenes de información de Tableau Pulse, que utilizan ID de organización administrados por Tableau, también admiten consultas de LLM con reconocimiento geográfico.

No se requiere configuración manual ni selección de región más allá de los derechos necesarios.El enmascaramiento se puede controlar cuando está vinculado a un derecho pagado.

Si la región más cercana no está disponible o está sobrecargada, el tráfico vuelve automáticamente a la ubicación de Azure OpenAI en los EE. UU.La reserva de cualquier región de Azure OpenAI siempre se dirige a la región de Azure OpenAI de EE. UU., nunca a OpenAI directamente.Para obtener más información, consulte [Enrutamiento de solicitudes de LLM con reconocimiento geográfico en la plataforma de IA generativa de Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm).

La configuración alternativa no se puede deshabilitar.Solo los clientes de Tableau+ tienen acceso al registro de auditoría para ver cuándo se produce la reserva y pueden obtener los datos del evento de reserva de los registros de auditoría.

### Añadido el 14 de agosto de 2025

#### Vea en qué se parecen o difieren las métricas relacionadas con la información Métrica correlacionada

Métricas correlacionadas es un nuevo tipo de información que puede responder preguntas como “¿Cómo se relaciona la satisfacción del cliente con el tiempo de espera?”Tableau Pulse ahora puede mostrar en qué se parecen o no una métrica a otra métrica que se ha marcado como candidata para su consideración.

![Gráfico de métricas que muestra la correlación](/tableau/current/es-es/online/es-es/Img/pulse_insight_correlated_metric.png)

Al editar una definición de métrica, puede elegir hasta cinco candidatos para que Tableau Pulse los tenga en cuenta para la correlación con la métrica.Estos candidatos son definiciones de métrica que usted considera que están relacionadas con la métrica y que se espera que se muevan de manera similar o muy diferente.

![Opciones para seleccionar candidatos de correlación](/tableau/current/es-es/online/es-es/Img/pulse_insight_correlated_metric_candidates.png)

Para obtener más información sobre la configuración de métricas correlacionadas, consulte [Configurar información](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#configure-insights).

#### Póngase al día con la información y las alertas de Tableau Pulse en la aplicación Tableau para Microsoft Teams

Más funcionalidades de Tableau Pulse ahora están disponibles en la aplicación Tableau.

- Resumen de información: consulte el resumen de información en la página de inicio de Tableau Pulse para obtener una descripción general de los cambios importantes en sus datos.
- Alertas: vea alertas de cambios desfavorables en las métricas que sigue.
- Información de métricas en su idioma preferido: la información que se muestra para las métricas individuales refleja automáticamente el idioma establecido para Microsoft Teams.Tenga en cuenta que el resumen de información utiliza el idioma establecido para la aplicación Tableau, que es una configuración independiente de la configuración de idioma de Microsoft Teams.

![Tableau Pulse en la aplicación Microsoft Teams](/tableau/current/es-es/online/es-es/Img/pulse_teams_app.png)

Para obtener información sobre la aplicación Tableau para Microsoft Teams, consulte [Guía de configuración: Aplicación Tableau para Microsoft Teams](https://github.com/tableau/tableau-app-msft-teams).

### Añadido el 7 de agosto de 2025

#### Mostrar objetivos o umbrales en el gráfico de desglose de métricas

En la pestaña Desglose de una métrica, puede cambiar los detalles del gráfico para mostrar los datos de objetivo o umbral.Esta opción solo aparece si hay un objetivo o un umbral de fuente de datos establecido en la definición de una métrica.Puede desactivar esta opción ajustando la información Desglose de objetivos y umbrales en la configuración de información de una definición de métrica.Para obtener más información sobre cómo ajustar la información, consulte [Configurar información](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#configure-insights).Para obtener más información sobre los detalles de las métricas, consulte [Explorar métricas en detalle, ajustar el rango de tiempo o aplicar filtros](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#explore-detail).

![Opciones de detalles del gráfico](/tableau/current/es-es/online/es-es/Img/pulse_chart_detail.png)

#### Recibir alertas de Slack fuera de ciclo

Si no está programado para recibir un resumen de Slack el día en que Tableau Pulse identifica una alerta, ahora recibirá un mensaje de Slack con esa alerta.Tableau Pulse comprueba las métricas que sigue cada 24 horas para ver si han cruzado un rango de umbral desfavorable o si hay una nueva tendencia desfavorable para los datos.En los días en que recibe un resumen de Slack, la alerta aparece en la parte superior del resumen en lugar de como un mensaje separado.Para obtener más información sobre las alertas, consulte [Recibir alertas de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_alerts.htm).

![Alerta de Tableau Pulse en Slack](/tableau/current/es-es/online/es-es/Img/pulse_slack_alert.png)

### Añadido el 24 de julio de 2025

#### Recibir alertas de umbral

Cuando una métrica que sigue cruza un rango de umbral desfavorable, recibe una notificación por correo electrónico, Slack y Tableau Mobile, y aparece una alerta en el sitio de Tableau Pulse.Para obtener más información, consulte [Recibir alertas de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_alerts.htm).

![Alerta de umbral cruzado](/tableau/current/es-es/online/es-es/Img/pulse_threshold_crossed_alert.png)

#### Establecer un rango de umbral desfavorable

Defina si una métrica debe mantenerse por encima o por debajo de un umbral.Puede establecer un rango desfavorable tanto para los umbrales de la fuente de datos como para los umbrales manuales.Cuando el valor agregado de una métrica cruza el rango desfavorable, Tableau Pulse genera una alerta de umbral.Para obtener más información, consulte [Configurar los objetivos y umbrales de las fuentes de datos](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#ds-goal) y [Crear un objetivo o umbral manual](https://help.tableau.com/current/online/es-es/pulse_goals.htm#create-goal).

![Ajuste de rango de umbral desfavorable](/tableau/current/es-es/online/es-es/Img/pulse_threshold_unfavorable_range.png)

#### Buscar y ordenar definiciones de métricas

En la pestaña Explorar métricas, seleccione el icono de búsqueda para buscar en la lista de definiciones de métricas.Seleccione los encabezados de columna Certificado, Definición de métrica o Métricas para ordenar por esas columnas.

![Buscar definiciones de métricas](/tableau/current/es-es/online/es-es/Img/pulse_search_definitions.png)

### Añadido el 10 de julio de 2025

#### Descubrir información de diferentes métricas con el análisis entre métricas

Enhanced Q&A (Descubrir) ahora admite análisis de métricas cruzadas, lo que le permite comparar métricas una al lado de la otra y mostrar patrones significativos.Puede resaltar colaboradores compartidos, detectar cuándo las tendencias se mueven juntas o en direcciones opuestas, marcar entidades que son atípicas en múltiples métricas e identificar métricas que están juntas por encima o por debajo de los rangos esperados, todo en una única respuesta de lenguaje natural.Para obtener más información, consulte [Realizar preguntas y descubrir información en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm).

### Añadido el 5 de junio de 2025

#### Manténgase informado con los correos electrónicos de alerta fuera de ciclo

Tableau Pulse ahora envía un correo electrónico si identifica alertas en un día en el que no está programado recibir un resumen.Anteriormente, las alertas solo se enviaban como parte de los resúmenes.Si la frecuencia de su resumen se estableció como semanal o mensual, no recibió notificaciones por correo electrónico sobre las alertas encontradas en días sin un resumen.Para obtener más información sobre alertas, consulte [Recibir alertas de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_alerts.htm).

![Correo electrónico de alertas de Tableau Pulse](/tableau/current/es-es/online/es-es/Img/pulse_alert_email.png)

### Añadido el 22 de mayo de 2025

#### Configuración de umbrales para métricas

Mida el rendimiento de una métrica en relación con un valor de umbral estableciendo una fuente de datos o un umbral manual.Los umbrales de la fuente de datos son valores dinámicos que se establecen en una definición de métrica.Los umbrales manuales son un único valor estático que se establece en una métrica concreta.Cualquiera que vea una métrica verá el valor del umbral.Para obtener más información, consulte [Configurar los objetivos y umbrales de las fuentes de datos](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#ds-goal) y [Establecer objetivos y umbrales manuales con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_goals.htm).

![Umbral establecido en una métrica](/tableau/current/es-es/online/es-es/Img/pulse_threshold.png)

### Añadido el 7 de mayo de 2025

#### Establecer un calendario personalizado

Si el calendario gregoriano estándar no se ajusta a los datos de su organización, establezca un calendario personalizado.Ahora tiene la flexibilidad de configurar calendarios como un calendario minorista 4-5-4.Tableau Pulse agrega datos de métricas para diferentes rangos de tiempo y períodos de comparación en función del calendario personalizado.Para obtener más información, consulte [Establecer un calendario personalizado](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#custom-calendar).

![Configuración de calendario personalizada](/tableau/current/es-es/online/es-es/Img/pulse_custom_calendar.png)

#### Hacer preguntas basadas en miembros de dimensión en Enhanced Q&A (Descubrir)

Permita que los usuarios sigan su curiosidad libremente, explorando diferentes regiones, segmentos o períodos de tiempo, todo a través del lenguaje natural en Enhanced Q&A (Descubrir).Descubrir ahora puede gestionar preguntas que filtran las métricas en función de los valores de dimensión (región, producto, segmento) o comparan miembros de dimensión (Occidente frente a Oriente) para descubrir patrones significativos.

Por ejemplo, puede solicitar “Mostrar ventas para California” o “Comparar APAC con EMEA” para expandir automáticamente su exploración al conjunto completo de métricas compatibles.Para obtener más información, consulte [Realizar preguntas y descubrir información en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm#top).

![La página Descubrir con una pregunta sobre los miembros de dimensión para analizar el contexto](/tableau/current/es-es/online/es-es/Img/pulse_discover_dimension_question.png)

#### Haga preguntas y obtenga respuestas en su idioma preferido con Enhanced Q&A (Descubrir)

Enhanced Q&A (Descubrir) ahora admite preguntas y respuestas multilingües, alineadas con los idiomas admitidos por Tableau Cloud.Las preguntas sugeridas, las preguntas de seguimiento y los resúmenes de información se adaptan al entorno lingüístico del sitio.Descubrir detecta el idioma de entrada a medida que realiza preguntas y devuelve las respuestas de LLM en ese idioma, incluso si difiere del sitio o del idioma de datos.Los nombres de las métricas y los filtros siempre se conservan en el idioma original de su creación para que sean más claros y coherentes.Para obtener más información, consulte [Soporte multilingüe para preguntas y respuestas en Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm#Multilin).

![Página Enhanced Q&A (Descubrir) con resumen de información y preguntas en español](/tableau/current/es-es/online/es-es/Img/pulse_discover_multilingual.png)

### Añadido el 24 de abril de 2025

#### Certificar definiciones de métricas

Diga a los demás que una definición de métrica es de confianza y que se recomienda certificándola.Aparece una insignia certificada en métricas basadas en definiciones certificadas.Esa insignia ayuda a los usuarios a sentirse seguros al confiar en esas métricas para tomar decisiones comerciales.

Certifica una definición de métrica en el nuevo paso de gobernanza que forma parte de la edición o creación de definiciones.Las configuraciones de permisos existentes para las definiciones de métricas también se han trasladado al paso de gobernanza.Para obtener más información, consulte [Configurar la gobernanza](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#configure-governance).

![Alternador de definición certificada](/tableau/current/es-es/online/es-es/Img/pulse_certified_definition.png)

### Añadido el 10 de abril de 2025

#### Personalizar las métricas de su resumen de información

Cuando sigue una métrica, pueden aparecer cambios notables sobre esa métrica en el resumen de información en la parte superior de su página de inicio de Tableau Pulse y en sus resúmenes de Slack y correo electrónico.Ahora puede personalizar aún más estos resúmenes silenciando las métricas.Cuando silencia una métrica, la información sobre esa métrica específica se elimina de su resumen sin dejar de seguir la métrica.Para obtener más información, consulte [Personalizar la página de inicio y los resúmenes](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#Grouping).

### Añadido el 27 de marzo de 2025

#### Establezca una fecha de comparación personalizada para las métricas

Para las métricas filtradas a hoy o ayer, una comparación personalizada anula la comparación con el día anterior o el mismo día de hace un año.Esta opción de comparación le permite comparar datos de eventos que no caen en la misma fecha cada año.Para obtener más información, consulte [Establecer una comparación diaria personalizada](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#custom-daily).

![Comparación diaria personalizada y configuración de fechas de referencia](/tableau/current/es-es/online/es-es/Img/pulse_custom_comparison.png)

#### Elegir el número de decimales para los valores métricos

Si es necesario dar formato a los datos con un número coherente de decimales, puede elegir el número preciso, de 0 a 5.De forma predeterminada, Tableau Pulse determina automáticamente el número de decimales que se deben mostrar, y los valores más grandes muestran menos decimales.Para obtener más información, consulte [Definir opciones de métricas](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#options).

![Opciones decimales de 0 a 5](/tableau/current/es-es/online/es-es/Img/pulse_decimal_places.png)

Añadido el 13 de marzo de 2025

#### Descubrir más información con Enhanced Q&A (Tableau+)

Las preguntas y respuestas mejoradas (Descubrir) permiten explorar con mayor facilidad información en grupos de métricas cruciales para el negocio y luego profundizar en la página Descubrir.Cuando las métricas en Tableau Pulse se agrupan por fuente de datos, definición o rango de tiempo, Descubrir utiliza algoritmos estadísticos para examinar las métricas agrupadas y mostrar información que es relevante, interesante y que vale la pena investigar.

![La página Descubrir en Tableau Pulse con un resumen de información, fuentes de métricas y una nueva pregunta escrita por un usuario](/tableau/current/es-es/online/es-es/Img/pulse_discover_intro.png)

La experiencia de Enhanced Q&A proporciona información clave intuitiva, visualizaciones relevantes, referencias de fuentes y preguntas de seguimiento sugeridas para ayudarlo a profundizar.Como Tableau está impulsado por IA, puede hacer preguntas con sus propias palabras para obtener respuestas relevantes en lenguaje natural sobre sus datos.

Enhanced Q&A (Descubrir) está disponible como una funcionalidad premium de Tableau+ en Tableau Pulse tanto en la web como en dispositivos móviles.Enhanced Q&A (Descubrir) deben estar activadas en la configuración del sitio de Tableau Cloud y requieren una conexión a una organización de Salesforce que tenga configurada la IA generativa de Einstein para la organización de Salesforce seleccionada.Para obtener más información, consulte [Realizar preguntas y descubrir información en Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_ask_discover_qa.htm) y [Activar Tableau Agent en Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#tableau-enhancedQA-discover).

#### Mejores coincidencias semánticas en cualquier idioma para Ask Q&A

Al activar esta configuración se mejora la coincidencia semántica para cualquier idioma cuando usa Ask Q&A.Cuando esta configuración está activada, las preguntas y los textos de información se envían a OpenAI como parte de la coincidencia semántica.Todas las llamadas a OpenAI pasan por la [Capa de confianza de Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).Para obtener más información, consulte [Activar mejores coincidencias semánticas para Ask Q&A en Tableau](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#tableau-better-semantic-match-ask)

#### Recibir alertas sobre nuevas tendencias desfavorables

Si Tableau Pulse detecta una nueva tendencia desfavorable en los datos de una métrica que usted sigue, recibirá una alerta sobre esa tendencia en su correo electrónico y en los resúmenes de Slack.Si utiliza Tableau Mobile, también recibirá una notificación en su dispositivo móvil.Para obtener más información, consulte [Recibir alertas de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_alerts.htm).

![Alerta de Pulse de Tableau Mobile sobre nueva tendencia desfavorable](/tableau/current/es-es/online/es-es/Img/pulse_mobile_alert.png)

#### Controlar quién puede crear definiciones de métricas a partir de una fuente de datos

Las fuentes de datos tienen una nueva capacidad de permiso Crear definiciones de métricas.Con esta capacidad, ahora puede controlar por separado quién puede crear definiciones de métricas a partir de una fuente de datos y quién puede ver las métricas que utilizan esa fuente de datos.Para obtener más información, consulte [Permisos para crear definiciones de métricas](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#permissions-create-definition).

![Permiso de fuente de datos para crear definiciones de métricas](/tableau/current/es-es/online/es-es/Img/pulse_data_source_permission.png)

#### Ajustar cuándo Tableau Pulse comienza a generar resúmenes

Los administradores del sitio de Tableau pueden establecer la hora en la que Tableau Pulse comienza a generar correos electrónicos y resúmenes de Slack.De esa manera, si sus datos se actualizan en un momento específico, los resúmenes reflejarán los datos más recientes.Para obtener más información, consulte [Configurar resúmenes](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#digest-time).

![Configuración del sitio para la hora de inicio del resumen](/tableau/current/es-es/online/es-es/Img/pulse_digest_site_setting.png)

#### Establecer el tipo de agregación para los objetivos de la fuente de datos

Ahora puede elegir cómo Tableau Pulse agrega los datos para un objetivo de fuente de datos.Las medidas se pueden agregar como suma, promedio, mediana, máximo o mínimo, y las dimensiones se pueden agregar como un recuento o recuento (distinto) para producir una medida.Anteriormente, todos los objetivos de las fuentes de datos se agregaban como una suma.Además, ahora puede establecer objetivos de fuente de datos para definiciones de métricas que utilicen cualquier agregación.Anteriormente, solo se podían crear objetivos de fuentes de datos para definiciones de métricas donde la medida se agregaba como una suma o un recuento.Para obtener más información, consulte [Configurar los objetivos y umbrales de las fuentes de datos](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#ds-goal).

![Selector de agregación de objetivos de fuentes de datos](/tableau/current/es-es/online/es-es/Img/pulse_ds_goal_aggregation.png)

#### Crear un objetivo de fuente de datos avanzado

El editor avanzado le permite crear objetivos de fuentes de datos utilizando el entorno de creación de visualizaciones familiar de Tableau.Puede utilizar el editor avanzado para crear objetivos basados en campos calculados.Para obtener más información, consulte [Configurar los objetivos y umbrales de las fuentes de datos](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#ds-goal).

![Opción de objetivo avanzado de la fuente de datos](/tableau/current/es-es/online/es-es/Img/pulse_ds_goal_advanced.png)

Agregado en enero de 2025

#### Objetivos de fuente de datos de Tableau Pulse

Cuando se crea o edita una definición de métrica, puede establecer un objetivo que use un campo de su fuente de datos para especificar los valores objetivo.Este objetivo aparece en las métricas según la definición y se suma en función del rango de tiempo de una métrica.Para obtener más información, consulte [Configurar los objetivos y umbrales de las fuentes de datos](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#ds-goal) y [Requisitos de fuente de datos para definiciones de métricas](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#ds-requirement-goals).

#### Tableau Pulse disponible en 14 idiomas

Tableau Pulse ahora refleja el idioma y la configuración regional configurados por el usuario en Tableau Cloud y el idioma configurado para el dispositivo en Tableau Mobile.Tableau está disponible en los siguientes idiomas: inglés (EE. UU.), inglés (Reino Unido), francés (Francia), francés (Canadá), alemán, italiano, español, portugués brasileño, sueco, japonés, coreano, chino tradicional, chino simplificado y tailandés.Para obtener más información, consulte [Especificaciones técnicas para Tableau Cloud](https://www.tableau.com/es-es/products/techspecs).

#### Enlaces de Tableau Pulse a contenido relacionado

Al crear o editar una definición de métrica, puede agregar enlaces a contenido relacionado.Estos enlaces aparecen en la página de exploración de información de cada métrica.Considere incluir enlaces a paneles relacionados, canales de Slack o flujos de trabajo para ayudar a otros a realizar un seguimiento de los datos.Para obtener más información, consulte [Configurar la definición principal](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#create).

#### Nuevo estilo de borde de Tableau Pulse para el objeto de dashboard

Al incorporar una métrica en un dashboard, puede seleccionar la opción de estilo Tableau Pulse para que el objeto del dashboard se parezca a las tarjetas de métricas con esquinas redondeadas en Tableau Pulse.Sin esta opción de estilo, las métricas de un dashboard se parecen a otros objetos de dashboard sin bordes.Para obtener más información, consulte [Añadir métricas a dashboards y crear métricas a partir de dashboards](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#dashboard-object).

Añadido en diciembre de 2024

#### Desactivar la información Valores inesperados en Tableau Pulse

En la configuración de definición de métricas (pestaña Información), puede desactivar la información Valores inesperados para ocultar la descripción del texto y el rango esperado (banda sombreada en azul en el gráfico).Para obtener más información, consulte [Tipos de información de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_insights_platform_insight_types.htm#InsightTypesList).

Añadido en noviembre de 2024

#### Configuración personalizada de clasificación de información de Tableau Pulse

Los administradores pueden activar o desactivar la clasificación de información personalizada de Tableau Pulse en la configuración del sitio, independientemente de la configuración para implementar Tableau Pulse.Para obtener más información, consulte [Desactivar la clasificación de información personalizada](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#PersonalizedInsightRankingSet).

Añadido en septiembre de 2024

#### Configuración de divisa de Tableau Pulse

Cuando configura su definición para utilizar el formato de número de moneda, ahora puede establecer la moneda de qué nación utilizar, y Tableau Pulse mostrará ese símbolo de moneda y formato de número.

### Añadido en agosto de 2024

#### Objeto de dashboard de Tableau Pulse

Ahora puede añadir un objeto Métrica de Pulse a sus dashboards.Cuando añada este objeto, podrá elegir entre métricas que están conectadas a las mismas fuentes de datos publicadas que utiliza el libro de trabajo.Para obtener más información, consulte [Añadir métricas a dashboards y crear métricas a partir de dashboards](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#dashboard-object).

#### Agrupación y ordenación de Tableau Pulse

Personalice su página de inicio de Tableau Pulse y sus resúmenes de Tableau Pulse ordenando y agrupando las métricas.Ahora puede ordenar las métricas según la fecha reciente en que siguió la métrica o agrupe las métricas que comparten una definición de métrica o una fuente de datos.Para obtener más información, consulte [Personalizar la página de inicio y los resúmenes](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#Grouping).

#### Objetivos de Tableau Pulse

Cree un objetivo en Tableau Pulse para supervisar el progreso de una métrica hacia ese objetivo.Una vez creado un objetivo, verá su progreso hacia ese objetivo en los resúmenes de Tableau Pulse y en su página de inicio de Tableau Pulse.Para obtener más información, consulte [Establecer objetivos y umbrales manuales con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_goals.htm).

#### Tableau Pulse mejoró la experiencia de Ask para explorar información

Haga más preguntas sobre una métrica para obtener sugerencias de información basadas en la misma definición de métrica.Ahora puede realizar preguntas que ajusten la granularidad del tiempo y aplicar filtros dimensionales para la vista de métricas actual.Por ejemplo, "Ventas en California la semana pasada", "Zoom en la tecnología" o "¿Qué pasó ayer?".Para obtener más información, consulte [Cómo Tableau Pulse aborda el procesamiento del lenguaje natural con preguntas y respuestas para ayudar a todo el mundo](https://www.tableau.com/es-es/blog/how-tableau-pulse-approaches-nlp-with-qa).

#### Aplicación Tableau Pulse para Salesforce

La aplicación de Pulse para Salesforce conecta su organización de Salesforce con Tableau, crea métricas basadas en sus datos de Salesforce y muestra estas métricas en Salesforce.Para obtener más información, consulte [Configurar la aplicación Pulse para Salesforce](https://help.tableau.com/current/online/es-es/pulse_salesforce.htm).

Añadido en julio de 2024

#### Granularidad de tiempo mínima de Tableau Pulse

Ahora puede establecer una granularidad de tiempo mínima para una definición de métrica, lo que limita los rangos de tiempo que los usuarios pueden seleccionar al filtrar para crear métricas.Esto evita que los usuarios seleccionen rangos de tiempo que darían como resultado un gráfico vacío porque no existen datos para esa granularidad.Para obtener más información, consulte [Definir el valor de la métrica](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#Define).

#### Inicio de semana de Tableau Pulse según la fuente de datos

Si la fuente de datos a la que se conecta una métrica tiene un día de inicio de semana diferente al predeterminado (domingo), la métrica refleja ese día de inicio.Ese día aparece como el primer día de la semana para los gráficos de métricas y las estadísticas que tratan los valores semanales.

#### Edición de definiciones de métricas restringidas de Tableau Pulse

Puede restringir quién puede editar o eliminar una definición de métrica para que solo usuarios y grupos específicos tengan acceso.Para obtener más información, consulte [Restringir la edición de definiciones, objetivos y umbrales manuales](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#edit-permissions).

#### Tipo de información sobre valores atípicos a nivel de registro de Tableau Pulse

Ahora está disponible un nuevo tipo de información: valores atípicos a nivel de registro, para ayudarlo a detectar fácilmente valores atípicos en sus datos que afectan los valores de las métricas.El tipo de información muestra valores significativamente altos o bajos para una métrica, en el contexto de los valores de nivel de fila de la métrica durante un período de tiempo.Para obtener más información, consulte [Tipos de información de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_insights_platform_insight_types.htm#InsightTypesList).

#### Configuración de información de valor atípico de Tableau Pulse

Active o desactive el tipo de información de valores atípicos a nivel de registro para controlar si Tableau Pulse busca valores extremadamente altos o bajos en sus datos.Para obtener más información, consulte [Configurar información](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#configure-insights).

Añadido en junio de 2024

#### Compensaciones de fechas de Tableau Pulse

Ahora puede agregar una compensación de fecha a su definición de métrica para cambiar el punto final de la serie temporal de "Hoy" a una cantidad determinada de días en el pasado.Para obtener más información, consulte [Definir el valor de la métrica](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#Define).

#### Mejoras en el filtro de métricas ajustables de Tableau Pulse

Las opciones de filtro de métricas que puede seleccionar ahora muestran solo valores relevantes cuando se han aplicado filtros de definición a una definición de métrica.Esto significa que si una definición de métrica tiene un filtro de definición configurado para limitar los datos a una determinada región, por ejemplo, solo las ciudades de esa región aparecerán como opciones para filtros de métricas ajustables.

#### Clasificación de información personalizada de Tableau Pulse

Mejore su experiencia con información indicando a Tableau Pulse qué información considera más valiosa.Sus comentarios positivos y negativos sobre la información influyen en la que aparecerá primero.

#### Gráficos de Tableau Pulse en Slack

Cuando consulte su resumen de Tableau Pulse en Slack, ahora verá un minigráfico que muestra los datos de ese período.

Añadido en marzo de 2024

#### Tableau Pulse mejoró las recomendaciones de métricas para dashboards

Cuando explora métricas recomendadas para dashboards, Tableau ahora muestra recomendaciones más relevantes e informativas.Además, los campos calculados de la fuente de datos ahora aparecen en las recomendaciones.

#### Campos preagregados de Tableau Pulse en definiciones de métricas

Al crear una definición, ahora puede seleccionar un campo que esté preagregado en la fuente de datos y usarlo como medida.

#### Se muestran los filtros aplicados de Tableau Pulse para métricas

Cuando visita la página Insights Exploration para una métrica, los filtros específicos que se aplican a esa métrica ahora se enumeran encima del gráfico.

#### Opciones de navegación de Tableau Pulse mejoradas

El icono de Tableau Pulse (esquina superior izquierda de la página Exploración de información) ahora incluye opciones desplegables para navegar a la página de inicio de Tableau Cloud y a las métricas seguidas.

#### Preguntas ad hoc de Tableau Pulse para obtener información valiosa

En la experiencia de información guiada, haga clic en el botón Preguntar e introduzca sus propias preguntas relacionadas con la información de una métrica.Reciba sugerencias semánticamente coincidentes para obtener más información.Para obtener más información, consulte [Cómo Tableau Pulse aborda el procesamiento del lenguaje natural con preguntas y respuestas para ayudar a todo el mundo](https://www.tableau.com/es-es/blog/how-tableau-pulse-approaches-nlp-with-qa).

Añadido en febrero de 2024

#### Métricas de seguimiento de Tableau Pulse

Ajuste los valores del filtro y siga diferentes métricas basadas en la misma definición.Cuando sigue una métrica, el período de tiempo y las selecciones de filtro se conservan en su página de inicio de Tableau Pulse y en los resúmenes.Para obtener más información, consulte [Seguir métricas](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#follow).

#### Información guiada de Tableau Pulse

Tableau Pulse proporciona una ruta para explorar sus datos al generar preguntas para cada información que detecta para una métrica.Al hacer clic en las preguntas sugeridas sobre sus datos, las respuestas se revelan en gráficos fáciles de leer con información sobre los datos subyacentes.Para obtener más información, consulte [Explorar métricas en detalle, ajustar el rango de tiempo o aplicar filtros](https://help.tableau.com/current/online/es-es/pulse_explore_metrics.htm#explore-detail).

#### Plataforma Insights de Tableau Pulse

La plataforma de información detecta indicadores, tendencias, factores involucrados y valores atípicos de las métricas.Destaca de forma proactiva los cambios que le interesan utilizando un lenguaje natural y explicaciones visuales.Para obtener más información, consulte [La plataforma Insights y los tipos de información de Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_insights_platform_insight_types.htm).

#### Resúmenes de información de Tableau Pulse

Tableau Pulse analiza las métricas que usted sigue y aprovecha IA en Tableau para elaborar un resumen de la información más significativa.Los resúmenes de información utilizan un modelo de lenguaje de gran tamaño (LLM) para ofrecer una descripción general personalizada en un lenguaje sencillo.IA en Tableau se basa en la capa de confianza de Einstein, lo que significa que proporciona experiencias impulsadas por IA de confianza, éticas y abiertas sin comprometer la seguridad y la privacidad de los datos.Para obtener más información, consulte [Los resúmenes de Insights resaltan las métricas de interés](https://help.tableau.com/current/online/es-es/pulse_insights_platform_insight_types.htm#insight-summaries).

#### Capa de métricas de Tableau Pulse

La capa de métricas proporciona una única fuente de información veraz para sus datos.Cree definiciones de métricas para especificar los metadatos principales en los que se basan las métricas y luego ajuste los filtros y las opciones de tiempo para crear métricas para diferentes grupos de seguidores.Para obtener más información, consulte [Crear métricas con Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm).

#### Métricas recomendadas de Tableau Pulse para dashboards

Obtenga una ventaja a la hora de crear métricas seleccionando las métricas recomendadas que se muestran en los dashboards de Tableau.Para obtener más información, consulte [Añadir métricas a dashboards y crear métricas a partir de dashboards](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#recommended-metrics).

#### Configuración de la implementación de Tableau Pulse

Puede implementar Tableau Pulse para un único grupo de usuarios o para todos los usuarios de su sitio de Tableau.Para obtener más información, consulte [Implementar Tableau Pulse en su sitio](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#site-setting).

#### Configuración de los resúmenes de información de Tableau Pulse

Los resúmenes de información se pueden activar o desactivar independientemente de la configuración del sitio utilizada para implementar Tableau Pulse.Para obtener más información, consulte [IA en Tableau para Tableau Pulse](https://help.tableau.com/current/online/es-es/pulse_set_up.htm#tableau-ai).

#### Compatibilidad con los calendarios fiscales de Tableau Pulse

Ahora Tableau Pulse muestra los calendarios fiscales que se han configurado en una fuente de datos o en campos específicos de una fuente de datos.Para obtener más información, consulte [¿Cómo funcionan los calendarios fiscales con las métricas?](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#fiscal).

#### Información de administración de Tableau Pulse

Los metadatos de Tableau Pulse se agregaron a las fuentes de datos de Contenido del sitio, Usuarios y Suscripciones para Información de administración.Los administradores pueden utilizar estas fuentes de datos para conocer las definiciones y métricas de un sitio.Para obtener más información, consulte [Utilizar Información de administración para crear vistas personalizadas](https://help.tableau.com/current/online/es-es/adminview_insights.htm).

#### Comparación temporal primaria de Tableau Pulse

Ahora puede configurar una comparación temporal primaria como parte de una definición de métrica, y todas las métricas basadas en la definición utilizarán esa comparación en los resúmenes y la información.Para obtener más información, consulte [Definir el valor de la métrica](https://help.tableau.com/current/online/es-es/pulse_create_metrics.htm#Define).