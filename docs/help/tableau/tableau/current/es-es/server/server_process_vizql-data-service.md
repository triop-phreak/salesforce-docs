---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 805721db630f23776b6508467ac8c0eb2685bf9015520d3da857f17438c6cbfa
title: VizQL Data Service de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server/es-es/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd0b22c9ca570a6d08573b8c6134e6592236c939c0ebfbdd63a2691b6a18458c
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[Saltar al contenido principal](#main-content)

# VizQL Data Service de Tableau Server

VizQL Data Service (VDS) es una API que le permite acceder a fuentes de datos publicadas en Tableau a través de consultas programáticas en lugar de visualizaciones.

Para que VizQL Data Service tenga una alta disponibilidad, configure uno o más procesos de VizQL Data Service para que se ejecuten en varios nodos del clúster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de VizQL Data Service se ve en la página Estado, salvo que se haya deshabilitado el servicio. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de VizQL Data Service se encuentran en <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>vizqldataservice</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

¿Qué sucede si se genera un error en un proceso de VizQL Data Service? Las consultas que se ejecutan a través del proceso de VizQL Data Service fallarán, lo que provocará que todas las consultas programáticas pierdan el acceso directo a las fuentes de datos publicadas en las aplicaciones del cliente, automatizan los flujos de trabajo, etc. La interfaz de usuario de Tableau Server y la creación de visualizaciones no dependen de VizQL Data Service para funcionar.

El proceso de VizQL Data Service predeterminado que se ejecuta en un nodo es uno. La alta disponibilidad requiere configurar instancias redundantes de VizQL Data Service y VizData Service. Si se ejecutan varios procesos de VizQL Data Service, el error de un único proceso hará que las consultas generen errores y que se pierdan los resultados de la consulta en el momento de producirse el error. Cualquier solicitud futura se dirigirá a los demás procesos de VizQL Data Service en funcionamiento del clúster de Tableau Server.