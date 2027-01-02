---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2adc423789c37caca8454a8afcb3000a5b8a4bafa40944052e3cf039e25e01e0
title: Tareas de fondo para extracciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/adminview_backgrnd.md
canonical_url: https://help.tableau.com/current/server/es-es/adminview_backgrnd.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22a9129105302d48f9cd9d25a16be38442b883bc77eef28c9755ace5c1a1c001
description: Use the Background Tasks for Extracts admin view to monitor extract refresh task status and errors.
---
[Saltar al contenido principal](#main-content)

# Tareas de fondo para extracciones

La vista Tareas de fondo para extracciones muestra tareas específicas de extracto que se ejecutan en el servidor.

![El gráfico de serie temporal muestra la cantidad de extracciones ejecutadas en el servidor durante los últimos siete días, mientras que el gráfico de barras ilustra el recuento diario de extracciones exitosas y fallidas.](/tableau/current/es-es/server/es-es/Img/adminview_extract.png)

## Entender esta vista

Para comprender mejor esta vista administrativa predefinida, tenga en cuenta lo siguiente:

- En la tabla “¿Qué extracciones se ejecutaron en este servidor?”, se muestran las extracciones que se han ejecutado en el período especificado en Línea de tiempo.
- Puede hacer clic en Correcto o en Error para filtrar la tabla según el estado.
- También puede hacer clic en una tarea específica para actualizar el gráfico “¿Cuánto tiempo tardaron en completarse las extracciones?” de la tarea seleccionada.
- La tabla “Número de extracciones correctas o con errores” se actualiza según el estado de la tarea (correcto o error), pero no se modifica el recuento de extracciones correctas o erróneas.

### Estado

Las tareas pueden tener un estado correcto o de error.

<table class="table--plain"><thead><tr class="Head-Header1"><th>Icono</th><th>Descripción</th></tr></thead><tbody><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/es-es/Img/icon_adminview_error.png" alt="Icono de error de vista de administrador."></td><td><b>Error</b>: el servidor no pudo finalizar la tarea.</td></tr><tr class="Body-Body1"><td><img src="https://help.tableau.com/current/server/es-es/Img/icon_adminview_success.png" alt="Icono de éxito de vista de administrador."></td><td><b>Correcto</b>: el servidor finalizó la tarea.</td></tr></tbody></table>

### Consultar la información detallada de una tarea

Para obtener más información sobre una tarea, sitúe el ratón sobre el icono de estado correcto o de error.

![Información sobre el estado de la extracción de datos.](/tableau/current/es-es/server/es-es/Img/adminview_extract_details.png)