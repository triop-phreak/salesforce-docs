---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c51ea4ce4a5f79651c6a7730d4da301f00a451d04f1d883d0a65da832b6c9575
title: Servidor de datos de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ddda9d2280f3e8802000ef26900f772b974967e12a7d11d3f60dce735e0a723
description: Understand the Tableau Server Data Server process for published data sources.
---
[Saltar al contenido principal](#main-content)

# Servidor de datos de Tableau Server

El servidor de datos administra conexiones a fuentes de datos publicadas en Tableau Server. Para que el servidor de datos tenga una alta disponibilidad, configure uno o más procesos del servidor de datos para que se ejecuten en varios nodos del clúster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de  Data Server se ve en la página Estado. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Data Server se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

¿Qué sucede si se genera un error en un proceso del servidor de datos? Las consultas que se ejecuten mediante el proceso del servidor de datos generarán errores, lo que dará lugar a una representación de vista, una actualización de extracción o una alerta erróneas. Las solicitudes posteriores, incluido un reintento de la operación fallida, deben tener éxito siempre y cuando un servidor de datos de trabajo esté disponible para aceptar solicitudes redirigidas.

Tableau Server no depende del servidor de datos para funcionar; sin embargo, si no hay un servidor de datos en ejecución, los libros de trabajo del servidor perderán la capacidad de consultar fuentes de datos publicadas o de conectarse a ellas. Cualquier vista que no use el servidor de datos para ninguna de sus fuentes de datos seguirá funcionando correctamente.