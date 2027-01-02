---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9579b8ffaaa0cbb5c67667d39f1c8d860c5c95e9e7b0b2ff2321de6f6f55f178
title: VizQL Data Service de Tableau Server
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7132f0224f25f44457598512dc85c1076e42f7800a1921043aa7d314ce9c4cb4
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[Saltar al contenido principal](#main-content)

# VizQL Data Service de Tableau Server

VizQL Data Service (VDS) es una API que le permite acceder a fuentes de datos publicadas en Tableau a través de consultas programáticas en lugar de visualizaciones.

Para que VizQL Data Service tenga una alta disponibilidad, configure uno o más procesos de VizQL Data Service para que se ejecuten en varios nodos del clúster.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de VizQL Data Service se ve en la página Estado, salvo que se haya deshabilitado el servicio. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de VizQL Data Service se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizqldataservice</code>. Para obtener más información, consulte <a href="https://help.tableau.com/v0.0/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

¿Qué sucede si se genera un error en un proceso de VizQL Data Service? Las consultas que se ejecutan a través del proceso de VizQL Data Service fallarán, lo que provocará que todas las consultas programáticas pierdan el acceso directo a las fuentes de datos publicadas en las aplicaciones del cliente, automatizan los flujos de trabajo, etc. La interfaz de usuario de Tableau Server y la creación de visualizaciones no dependen de VizQL Data Service para funcionar.

El proceso de VizQL Data Service predeterminado que se ejecuta en un nodo es uno. La alta disponibilidad requiere configurar instancias redundantes de VizQL Data Service y VizData Service. Si se ejecutan varios procesos de VizQL Data Service, el error de un único proceso hará que las consultas generen errores y que se pierdan los resultados de la consulta en el momento de producirse el error. Cualquier solicitud futura se dirigirá a los demás procesos de VizQL Data Service en funcionamiento del clúster de Tableau Server.