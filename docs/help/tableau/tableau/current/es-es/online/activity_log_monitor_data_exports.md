---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a943fe57041b9e451fc81b5eff64b326e3ae545f43822aea753bfe2e3155b9ee
title: Supervisar exportaciones de datos mediante el registro de actividad
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/activity_log_monitor_data_exports.md
canonical_url: https://help.tableau.com/current/online/es-es/activity_log_monitor_data_exports.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fc6d3c4dc293e8fffcac4d8c3c632bf62d2cc16c4780f816dca2058c4dbe89a
description: Identify which users exported data by monitoring Activity Log events.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Supervisar exportaciones de datos mediante el registro de actividad

Supervisar cómo se utilizan los datos de su empresa es una parte importante de ser administrador. Con el registro de actividad, puede ver las exportaciones de datos en tiempo real para mantener la seguridad y el cumplimiento de los datos.

En este tema se describe cómo los administradores pueden usar diferentes tipos de eventos para ver qué usuarios han exportado datos, entre ellos:

- **Descargar contenido publicado:** Esto hace referencia a la descarga de libros de trabajo, fuentes de datos y flujos publicados en su sitio de Tableau Cloud.
- **Acceder a datos o exportación de datos desde contenido publicado:** Esto hace referencia a la exportación de datos desde vistas o dashboards publicados. Por ejemplo, descargar una imagen de la vista en formato .png o exportar datos como un archivo de valores separados por comas (.csv).

## Requisitos previos

Para supervisar las exportaciones de datos, los datos de su registro de actividad deben estar en un formato estructurado y consultable. Asegúrese de que se cumplen estos requisitos previos antes de continuar:

- **Configuración del registro de actividad:** Configure el registro de actividad para escribir archivos de registro en su depósito de AWS S3.
- **Importación de datos:** Importe los archivos de registro generados por Activity Log en una herramienta de supervisión, como Splunk o Amazon EventBridge. También puede importarlos a un almacén de datos en la nube como Snowflake o Google BigQuery. El objetivo es obtener los datos en un formato que pueda consultar y analizar fácilmente.

**Nota:** El proceso de importación de los datos del registro de actividad a un almacén de datos no se trata en este tema. Para obtener instrucciones detalladas, consulte [Configurar registro de actividad](https://help.tableau.com/current/online/es-es/activity_log_setup.htm) y la documentación de la plataforma de datos elegida.

## Motivos para supervisar las exportaciones de datos

Puede usar el registro de actividad para supervisar las exportaciones de datos en los casos siguientes:

- **Mejorar la seguridad y el cumplimiento:** Identifique si se exportó información confidencial sin autorización. Esto ayuda a garantizar que se cumplan las políticas de seguridad internas y los requisitos de cumplimiento normativo externos, como GxP, RGPD o HIPAA.
- **Gobernanza de datos:** Saber quién exporta qué datos le ayuda a controlar sus recursos de datos. Con más visibilidad, puede encontrar casos de replicación de datos, uso indebido o expansión involuntaria de datos. Esto ayuda a garantizar que se sigan las directivas de gobernanza de datos.
- **Comprender el comportamiento del usuario:** El análisis de los patrones de exportación de datos puede mostrar cómo interactúan los usuarios con sus datos. Esto puede ayudarlo a decidir sobre las directivas de acceso a los datos, identificar áreas para capacitación adicional o formas de hacer que los datos sean más fáciles de encontrar.

## Comprender los eventos de exportación en el registro de actividad

Ya hemos explicado por qué es importante supervisar las exportaciones de datos, pero vamos a analizar cómo aparecen las acciones del usuario en el registro de actividad. Esta sección le ayuda a identificar las acciones específicas que realizan los usuarios en un sitio y sus correspondientes eventos del registro de actividad.

En función de cómo se hayan exportado los datos, es posible que necesite un filtro de punto final para el tipo de evento.

### Descargar desde los menús de acciones

Esta tabla muestra cómo aparecen en el registro de actividad las acciones de descarga realizadas en los menús de contenido de Tableau Cloud.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Interacción del usuario</th><th>Nombre del evento del registro de actividad</th><th>Nombre del extremo (endpointName)</th></tr><tr><td>Descargar libro de trabajo</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>N/D</td></tr><tr><td>Descargar fuente de datos</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#hist-download-datasource" class="xref">hist_download_datasource</a></td><td>N/D</td></tr><tr><td>Descargar flujo</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#hist-download-flow" class="xref">hist_download_flow</a></td><td>N/D</td></tr></tbody></table>

**Ejemplo**

Para ver qué usuarios han exportado un libro de trabajo:

1. Abra la herramienta de supervisión que haya configurado, como Splunk o Amazon EventBridge.
2. Filtre `endpointName = hist_download_workbook`.

![Un menú desplegable muestra opciones para editar, compartir, descargar y mover un libro de trabajo.](/tableau/current/es-es/online/es-es/Img/export_from_action_menu.png)

### Exportar desde vistas

Esta tabla muestra cómo las acciones de exportación realizadas en las vistas aparecen en el registro de actividad. Para obtener más información sobre determinados formatos de exportación, consulte [Descargar vistas y libros de trabajo](https://help.tableau.com/current/pro/desktop/es-es/export.htm) en la ayuda de Tableau Desktop y de la creación web.

**Nota:** El registro de actividad no registra las exportaciones (como PNG, CSV o PDF) iniciadas con la API de REST de Tableau.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Interacción del usuario</th><th>Nombre del evento del registro de actividad</th><th>Nombre del extremo (endpointName)</th></tr><tr><td>Exportar datos resumidos</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#hist-export-summary-data" class="xref">hist_export_summary_data</a></td><td>N/D</td></tr><tr><td>Exportar datos subyacentes</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#hist-export-underlying-data" class="xref">hist_export_underlying_data</a></td><td>N/D</td></tr><tr><td>Exportar libro de trabajo*</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>N/D</td></tr><tr><td>Exportar a imagen</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-image-server</td></tr><tr><td>Exportar a tabulación cruzada*</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-excel-server</td></tr><tr><td>Exportar a CSV*</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-csvserver</td></tr><tr><td>Exportar a PDF*</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-pdf-server</td></tr><tr><td>Exportar a PowerPoint*</td><td><a href="https://help.tableau.com/current/online/es-es/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.power-point-export-server</td></tr></tbody></table>

\* Se muestra un cuadro de diálogo de confirmación para este formato de descarga. Si los usuarios continúan, se registra un extremo `getSessionTempFile` en los registros. No se registra ningún valor si los usuarios cierran el cuadro de diálogo sin confirmar.

**Ejemplo**

Para buscar usuarios que han exportado a CSV:

1. Abra la herramienta de supervisión que haya configurado, como Splunk o Amazon EventBridge.
2. Filtre estos valores:
    
    1. `eventType = vizql_http_request`.
    2. `endpointName = executeCommand.tabsrv.export-crosstab-to-csvserver`.
    3. `endpointName = getSessionTempFile`.

![Un menú desplegable incluye opciones de formato de archivo, como imagen, datos o PDF.](/tableau/current/es-es/online/es-es/Img/export_from_view.png)