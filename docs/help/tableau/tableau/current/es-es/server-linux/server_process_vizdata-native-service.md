---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b53b50b5b2c36430d65a0711f50024e082455d088b7ce1bac23055c0416ed24
title: Tableau Server VizData Native Service
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_vizdata-native-service.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_vizdata-native-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 597ef088e5007d0ad3b6b4c94d6f63f6c47c74fbf32dedcd3caed639af47cb75
description: Understand the Tableau Server VizData Native Service.
---
[Saltar al contenido principal](#main-content)

# Tableau Server VizData Native Service

El VizData Native Service es el servicio principal que se comunica con VizData Service y administra la conexión y la sesión de la fuente de datos publicada en Tableau Server. El servicio lo administra internamente Tableau Server y no lo puede configurar un administrador. Las instancias de VizData Native Service se configuran automáticamente en cualquier nodo que tenga instancias de VizData Service, con un mapeo de uno a uno.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Native Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de  VizData Native Service se ve en la página Estado. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  VizData Native Service se encuentran en <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdatanativeservice</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

Si falla VizData Native Service, Tableau Server reinicia automáticamente el proceso en unos segundos. Cualquier error o problema se registra en `nativeapi_vizdatanativeservice_*.txt`.

`control_vizdatanativeservice_node*.log` contiene información sobre los servicios que se van a iniciar y habilitar.

Las instancias de VizData Native Service se escalan automáticamente hacia arriba o hacia abajo en cada nodo para que coincidan con la cantidad de instancias de VizData Service y son administradas internamente por Tableau. No hay nada que un administrador pueda configurar relacionado con el servicio.

Para garantizar una conexión de fuente de datos de publicación saludable, tanto VizData Service como VizData Native Service deben ejecutarse en estados saludables para atender las solicitudes. De forma predeterminada, ambos servicios se agregan a los nodos que tienen el Servidor de datos instalado después de una actualización o una instalación limpia.