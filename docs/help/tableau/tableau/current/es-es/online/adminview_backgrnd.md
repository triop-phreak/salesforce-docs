---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a3d3eea866abd3080a459b30c8ce86134b59353220412cf4f5e14979500e042
title: Tareas de fondo para extracciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/online/es-es/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d4a11f1833c617d04d19dce9ca54dea0a8fe265a8398973b16de69e1b666012
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Saltar al contenido principal](#main-content)

# Tareas de fondo para extracciones

La vista Tareas de fondo para extracciones muestra tareas específicas de extracto que se ejecutan en el servidor. Esta vista le ofrece una instantánea de la actividad de Tableau Cloud durante los últimos 30 días.

![El gráfico de serie temporal muestra la cantidad de extracciones ejecutadas en el servidor durante los últimos siete días, mientras que el gráfico de barras ilustra el recuento diario de extracciones exitosas y fallidas.](/tableau/current/es-es/online/es-es/Img/adminview_extract.png)

## Entender esta vista

Para comprender mejor esta vista administrativa predefinida, tenga en cuenta lo siguiente:

- En la tabla “¿Qué extracciones se ejecutaron en este servidor?”, se muestran las extracciones que se han ejecutado en el período especificado en Línea de tiempo.
- Puede hacer clic en Correcto o en Error para filtrar la tabla según el estado.
- También puede hacer clic en una tarea específica para actualizar el gráfico “¿Cuánto tiempo tardaron en completarse las extracciones?” de la tarea seleccionada.
- La tabla “Número de extracciones correctas o con errores” se actualiza según el estado de la tarea (correcto o error), pero no se modifica el recuento de extracciones correctas o erróneas.

### Estado

Las tareas pueden tener un estado correcto o de error.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icono</th><th>Descripción</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/es-es/Img/icon_adminview_error.png" alt="Icono de error de vista de administrador."></td><td><b>Error</b>: el servidor no pudo finalizar la tarea.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/online/es-es/Img/icon_adminview_success.png" alt="Icono de éxito de vista de administrador."></td><td><b>Correcto</b>: el servidor finalizó la tarea.</td></tr></tbody></table>

### Consultar la información detallada de una tarea

Para obtener más información sobre una tarea, sitúe el ratón sobre el icono de estado correcto o de error.

![Información sobre el estado de la extracción de datos.](/tableau/current/es-es/online/es-es/Img/adminview_extract_details.png)

#### Errores en la información de una tarea

Si una tarea de actualización llega al límite de tiempo de espera, puede que vea uno de los siguientes errores en la información de la tarea:

- _The query time resource limit (7200 seconds) was exceeded (Se ha superado el límite del recurso de hora de consulta \[7200 segundos\])._
- _com.tableau.nativeapi.dll.TableauCancelException: Operation cancelled (Operación cancelada)._
- _The query time resource limit (8100 seconds) was exceeded (Se ha superado el límite del recurso de hora de consulta \[8100 segundos\])._

Para obtener más información sobre el límite de tiempo de espera de las tareas de actualización y ver sugerencias para resolver estos errores, consulte [Límite de tiempo para actualizaciones de extracciones](https://help.tableau.com/current/online/es-es/schedule_add.htm#timeout).