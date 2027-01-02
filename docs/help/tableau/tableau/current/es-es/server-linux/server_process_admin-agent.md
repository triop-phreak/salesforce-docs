---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33c031b798b276d70a0eac916b4f656b1cda2a1da1f6e3734c5a4528588ea7ab
title: Agente de administración de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9fb253fa87bbda6c17e1dc9a32c8f050d44ddaa87ae748355b748cbb302c572
description: Understand the Tableau Server Administration Agent process.
---
[Saltar al contenido principal](#main-content)

# Agente de administración de Tableau Server

El agente de administración supervisa el servicio de coordinación para identificar cambios en la configuración o la topología y entrega nuevas configuraciones a cada servicio (configuración) o implementa nuevos servicios y elimina los antiguos (topología). El agente de administración también comprueba el estado de cada uno de los servicios e informa de esto al servicio de coordinación. Este proceso se configurará automáticamente en cada nodo del clúster durante la instalación; no se requiere ninguna configuración explícita, ni se puede realizar.

El agente de administración también puede denominarse el _agente de administración TSM_.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del proceso de  Administration Agent no se ve en la página Estado. Use la interfaz de línea de comandos de TSM para ver el estado. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/service_viewstatus.htm" class="xref">Ver el estado de los procesos de servidor</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Los registros generados por el proceso de  Administration Agent se encuentran en <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code>. Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</td></tr></tbody></table>

¿Qué sucede cuando un proceso de agente de administración falla? Todos los demás procesos de Tableau Server que se ejecutan en el mismo nodo se mostrarán como “no disponible” en la página de estado de TSM. Tableau Server seguirá funcionando según lo esperado, sin embargo, no podrá realizar cambios de configuración o topología en el clúster. Los procesos del agente de administración erróneos se reinician automáticamente siempre y cuando el propio equipo esté en buen estado. Si el agente de administración no se inicia en el nodo, puede intentar iniciar el servicio manualmente ejecutando el siguiente comando:

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`