---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1aa6cda47bfe82254521e50e208746c699e8b5bd411b45ed1a04a0708eec145f
title: Tareas de fondo para no extractos
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/online/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/v0.0/online/es-es/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c82b0710341d7565cbfc46417db0e90c15cd99c5b66ac032a5ab4441be6f0271
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Saltar al contenido principal](#main-content)

# Tareas de fondo para no extractos

En la vista Tareas en segundo plano no relacionadas con extracciones se muestran las tareas ejecutadas por el servidor que no están relacionadas con la actualización de extracciones en línea estándar. Por ejemplo, trabajos de actualización de Bridge , las conexiones de OAuth editadas, las notificaciones de suscripción, etc. Esta vista le ofrece una instantánea de la actividad de Tableau Cloud durante los últimos 30 días.

En una tabla se muestran las tareas que se ejecutaron en el intervalo de tiempo especificado. Haga clic en Correcto o Error para filtrar la tabla según el estado. Seleccione una tarea específica en la tabla Número de tareas correctas o con errores en este sitio para actualizar el gráfico Tareas de fondo que se ejecutaron en este sitio de la tarea seleccionada.

Las tareas pueden tener un estado correcto o de error. Para obtener más información sobre una tarea, sitúe el ratón sobre el icono de error correspondiente.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icono</th><th>Descripción</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/online/es-es/Img/icon_adminview_error.png" alt="Icono de error de vista de administrador."></td><td><b>Error</b>: el servidor no pudo finalizar la tarea.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/online/es-es/Img/icon_adminview_success.png" alt="Icono de éxito de vista de administrador."></td><td><b>Correcto</b>: el servidor finalizó la tarea.</td></tr></tbody></table>

Los detalles que puede ver sobre la tarea son su identificador, estado, prioridad, cuándo se creó, se inició y se completó. También puede ver su tiempo de ejecución: el tiempo de ejecución total del trabajo en segundo plano, que incluye el tiempo de ejecución del trabajo más la sobrecarga del trabajo en segundo plano, como la inicialización y la limpieza. También puede ver en qué procesador en segundo plano se está ejecutando el trabajo.