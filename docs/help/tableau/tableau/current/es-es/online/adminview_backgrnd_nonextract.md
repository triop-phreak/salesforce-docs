---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d541010990b3cda176ab08253442b4c840b55cb4c8fa413857f865767ac02b0
title: Tareas de fondo para no extractos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/online/es-es/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9ebc03b7d68cd2b81aefff23e6451eacdbad7710d04034f4afbb20d17709fdb
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Saltar al contenido principal](#main-content)

# Tareas de fondo para no extractos

En la vista Tareas en segundo plano no relacionadas con extracciones se muestran las tareas ejecutadas por el servidor que no están relacionadas con la actualización de extracciones en línea estándar. Por ejemplo, trabajos de actualización de Bridge , las conexiones de OAuth editadas, las notificaciones de suscripción, etc. Esta vista le ofrece una instantánea de la actividad de Tableau Cloud durante los últimos 30 días.

En una tabla se muestran las tareas que se ejecutaron en el intervalo de tiempo especificado. Haga clic en Correcto o Error para filtrar la tabla según el estado. Seleccione una tarea específica en la tabla Número de tareas correctas o con errores en este sitio para actualizar el gráfico Tareas de fondo que se ejecutaron en este sitio de la tarea seleccionada.

Las tareas pueden tener un estado correcto o de error. Para obtener más información sobre una tarea, sitúe el ratón sobre el icono de error correspondiente.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icono</th><th>Descripción</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/es-es/Img/icon_adminview_error.png" alt="Icono de error de vista de administrador."></td><td><b>Error</b>: el servidor no pudo finalizar la tarea.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/es-es/Img/icon_adminview_success.png" alt="Icono de éxito de vista de administrador."></td><td><b>Correcto</b>: el servidor finalizó la tarea.</td></tr></tbody></table>

Los detalles que puede ver sobre la tarea son su identificador, estado, prioridad, cuándo se creó, se inició y se completó. También puede ver su tiempo de ejecución: el tiempo de ejecución total del trabajo en segundo plano, que incluye el tiempo de ejecución del trabajo más la sobrecarga del trabajo en segundo plano, como la inicialización y la limpieza. También puede ver en qué procesador en segundo plano se está ejecutando el trabajo.