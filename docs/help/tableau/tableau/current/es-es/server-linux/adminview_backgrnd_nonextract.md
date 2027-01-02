---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cec007d9a161b1c3c072acd826556f7e1f1207a2b34b65554327c1cded500bab
title: Tareas de fondo para no extractos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/adminview_backgrnd_nonextract.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/adminview_backgrnd_nonextract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47b67c62c77a7731c321f8a3845dbdd018c28dc5f8d282a8254b35fe2015f7e8
description: Use the Background Tasks for Non-Extracts admin view to monitor server jobs that are not related to standard extract refreshes.
---
[Saltar al contenido principal](#main-content)

# Tareas de fondo para no extractos

En la vista Tareas en segundo plano no relacionadas con extracciones se muestran las tareas ejecutadas por el servidor que no están relacionadas con la actualización de extracciones . Por ejemplo, , las conexiones de OAuth editadas, las notificaciones de suscripción, etc.

![Un gráfico de series de tiempo muestra el recuento de tareas en segundo plano realizadas y canceladas en las últimas 24 horas, mientras que una tabla completa detalla cada tarea y su frecuencia de ejecución.](/tableau/current/es-es/server-linux/es-es/Img/adminview_nonextract.png)

En una tabla se muestran las tareas que se ejecutaron en el intervalo de tiempo especificado. Haga clic en Correcto o Error para filtrar la tabla según el estado. Seleccione una tarea específica en la tabla Número de tareas correctas o con errores en este sitio para actualizar el gráfico Tareas de fondo que se ejecutaron en este sitio de la tarea seleccionada.

Las tareas pueden tener un estado correcto o de error. Para obtener más información sobre una tarea, sitúe el ratón sobre el icono de error correspondiente.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icono</th><th>Descripción</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/icon_adminview_error.png" alt="Icono de error de vista de administrador."></td><td><b>Error</b>: el servidor no pudo finalizar la tarea.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server-linux/es-es/Img/icon_adminview_success.png" alt="Icono de éxito de vista de administrador."></td><td><b>Correcto</b>: el servidor finalizó la tarea.</td></tr></tbody></table>

Los detalles que puede ver sobre la tarea son su identificador, estado, prioridad, cuándo se creó, se inició y se completó. También puede ver su tiempo de ejecución: el tiempo de ejecución total del trabajo en segundo plano, que incluye el tiempo de ejecución del trabajo más la sobrecarga del trabajo en segundo plano, como la inicialización y la limpieza. También puede ver en qué procesador en segundo plano se está ejecutando el trabajo.

## Otros artículos de esta sección