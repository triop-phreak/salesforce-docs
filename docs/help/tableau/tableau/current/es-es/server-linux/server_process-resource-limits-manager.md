---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5ee016dfb6d61ccaa69ce0d9a8cbadbbbb949881cf07db93dcf70167ea8858c
title: Administrador de límites de recursos de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1aef94ad6c6c742ed17163b5f4fbb6e01f9b74ffd9fb5954170a6a1106d534c
description: Understand the Tableau Server Resource Limits Manager process.
---
[Saltar al contenido principal](#main-content)

# Administrador de límites de recursos de Tableau Server

Este proceso se introdujo en Tableau Server 2022.1.

El administrador de límites de recursos de Tableau Server realiza un seguimiento del uso de recursos en segundo plano en relación con los límites de recursos establecidos para garantizar que los límites de recursos se apliquen correctamente.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Proceso</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Estado</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">El estado del  Resource Limits Manager solo está visible en la interfaz de línea de comandos de TSM.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Registro</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Los registros generados por  Content Exploration Service se encuentran en <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code>.</p><ul><li>Los registros de configuración se incluyen en los registros del procesador en segundo plano</li><li>Los registros de consumo de recursos se incluyen en los registros de vizportal.</li></ul><p>Para obtener más información, consulte <a href="https://help.tableau.com/current/server-linux/es-es/logs_loc.htm" class="xref">Registros de Tableau Server y ubicación del archivo de registro</a>.</p></td></tr></tbody></table>

El Administrador de límites de recursos se instala automáticamente y de forma predeterminada en el nodo inicial de Tableau Server. No recomendamos añadir más procesos o configurar esto en nodos adicionales de Tableau Server.

El uso máximo de memoria está configurado en 512 MB.

**¿Qué sucede cuando se produce un error en el Administrador de límites de recursos?**

Se dejarán de aplicar los límites de recursos, pero los trabajos seguirán ejecutándose utilizando los recursos disponibles en el procesador en segundo plano. El comportamiento será similar a los casos en los que no haya límites de recursos establecidos.

Puede ver el estado con el comando tsm - tsm status -v