---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f8f9ecd17f0408a2e57db1d0605902dee0e5e014cd7bfab9c28de2af61b85d30
title: Tareas de fondo para extracciones
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/online/adminview_backgrnd.md
canonical_url: https://help.tableau.com/v0.0/online/es-es/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab935a5a7a2a2f0ba5f1fd5b9c235840b1ed99e296fb9e32b83fcee7f43dbc5f
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Saltar al contenido principal](#main-content)

# Tareas de fondo para extracciones

La vista Tareas de fondo para extracciones muestra tareas específicas de extracto que se ejecutan en el servidor. Esta vista le ofrece una instantánea de la actividad de Tableau Cloud durante los últimos 30 días.

![El gráfico de serie temporal muestra la cantidad de extracciones ejecutadas en el servidor durante los últimos siete días, mientras que el gráfico de barras ilustra el recuento diario de extracciones exitosas y fallidas.](/tableau/next/es-es/online/es-es/Img/adminview_extract.png)

## Entender esta vista

Para comprender mejor esta vista administrativa predefinida, tenga en cuenta lo siguiente:

- En la tabla “¿Qué extracciones se ejecutaron en este servidor?”, se muestran las extracciones que se han ejecutado en el período especificado en Línea de tiempo.
- Puede hacer clic en Correcto o en Error para filtrar la tabla según el estado.
- También puede hacer clic en una tarea específica para actualizar el gráfico “¿Cuánto tiempo tardaron en completarse las extracciones?” de la tarea seleccionada.
- La tabla “Número de extracciones correctas o con errores” se actualiza según el estado de la tarea (correcto o error), pero no se modifica el recuento de extracciones correctas o erróneas.

### Estado

Las tareas pueden tener un estado correcto o de error.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icono</th><th>Descripción</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/online/es-es/Img/icon_adminview_error.png" alt="Icono de error de vista de administrador."></td><td><b>Error</b>: el servidor no pudo finalizar la tarea.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/online/es-es/Img/icon_adminview_success.png" alt="Icono de éxito de vista de administrador."></td><td><b>Correcto</b>: el servidor finalizó la tarea.</td></tr></tbody></table>

### Consultar la información detallada de una tarea

Para obtener más información sobre una tarea, sitúe el ratón sobre el icono de estado correcto o de error.

![Información sobre el estado de la extracción de datos.](/tableau/next/es-es/online/es-es/Img/adminview_extract_details.png)

#### Errores en la información de una tarea

Si una tarea de actualización llega al límite de tiempo de espera, puede que vea uno de los siguientes errores en la información de la tarea:

- _The query time resource limit (7200 seconds) was exceeded (Se ha superado el límite del recurso de hora de consulta \[7200 segundos\])._
- _com.tableau.nativeapi.dll.TableauCancelException: Operation cancelled (Operación cancelada)._
- _The query time resource limit (8100 seconds) was exceeded (Se ha superado el límite del recurso de hora de consulta \[8100 segundos\])._

Para obtener más información sobre el límite de tiempo de espera de las tareas de actualización y ver sugerencias para resolver estos errores, consulte [Límite de tiempo para actualizaciones de extracciones](https://help.tableau.com/v0.0/online/es-es/schedule_add.htm#timeout).