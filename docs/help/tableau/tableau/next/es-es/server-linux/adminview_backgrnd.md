---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06c97f26558be0ceab4dc571f958906493243263593413f6fc63f6518b99baa7
title: Tareas de fondo para extracciones
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/adminview_backgrnd.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 527e7e52854950d5e8ad87040749e8cca1d17f1b70df94468c94b5a61e22643b
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Saltar al contenido principal](#main-content)

# Tareas de fondo para extracciones

La vista Tareas de fondo para extracciones muestra tareas específicas de extracto que se ejecutan en el servidor.

![El gráfico de serie temporal muestra la cantidad de extracciones ejecutadas en el servidor durante los últimos siete días, mientras que el gráfico de barras ilustra el recuento diario de extracciones exitosas y fallidas.](/tableau/next/es-es/server-linux/es-es/Img/adminview_extract.png)

## Entender esta vista

Para comprender mejor esta vista administrativa predefinida, tenga en cuenta lo siguiente:

- En la tabla “¿Qué extracciones se ejecutaron en este servidor?”, se muestran las extracciones que se han ejecutado en el período especificado en Línea de tiempo.
- Puede hacer clic en Correcto o en Error para filtrar la tabla según el estado.
- También puede hacer clic en una tarea específica para actualizar el gráfico “¿Cuánto tiempo tardaron en completarse las extracciones?” de la tarea seleccionada.
- La tabla “Número de extracciones correctas o con errores” se actualiza según el estado de la tarea (correcto o error), pero no se modifica el recuento de extracciones correctas o erróneas.

### Estado

Las tareas pueden tener un estado correcto o de error.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icono</th><th>Descripción</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server-linux/es-es/Img/icon_adminview_error.png" alt="Icono de error de vista de administrador."></td><td><b>Error</b>: el servidor no pudo finalizar la tarea.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/v0.0/server-linux/es-es/Img/icon_adminview_success.png" alt="Icono de éxito de vista de administrador."></td><td><b>Correcto</b>: el servidor finalizó la tarea.</td></tr></tbody></table>

### Consultar la información detallada de una tarea

Para obtener más información sobre una tarea, sitúe el ratón sobre el icono de estado correcto o de error.

![Información sobre el estado de la extracción de datos.](/tableau/next/es-es/server-linux/es-es/Img/adminview_extract_details.png)