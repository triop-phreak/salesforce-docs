---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa0a42bd6d09214bc6ed300a575c8168d06e756e1faa233b3e7c5401ba2eb885
title: Servidor de datos de Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/server_process_data-server.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 192b154ebc62fc0df31b5d1db6eb1f9c05e30e334fdcb5d38b9bc01ad8741e28
description: Understand the Tableau Server Data Server process for published data sources.
---
[Saltar al contenido principal](#main-content)

# Servidor de datos de Tableau Server

El servidor de datos administra conexiones a fuentes de datos publicadas en Tableau Server. Para que el servidor de datos tenga una alta disponibilidad, configure uno o más procesos del servidor de datos para que se ejecuten en varios nodos del clúster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de  Data Server se ve en la página Estado. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Data Server se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>dataserver</code>. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

¿Qué sucede si se genera un error en un proceso del servidor de datos? Las consultas que se ejecuten mediante el proceso del servidor de datos generarán errores, lo que dará lugar a una representación de vista, una actualización de extracción o una alerta erróneas. Las solicitudes posteriores, incluido un reintento de la operación fallida, deben tener éxito siempre y cuando un servidor de datos de trabajo esté disponible para aceptar solicitudes redirigidas.

Tableau Server no depende del servidor de datos para funcionar; sin embargo, si no hay un servidor de datos en ejecución, los libros de trabajo del servidor perderán la capacidad de consultar fuentes de datos publicadas o de conectarse a ellas. Cualquier vista que no use el servidor de datos para ninguna de sus fuentes de datos seguirá funcionando correctamente.