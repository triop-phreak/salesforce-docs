---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61d5e13ec4fe7f7e191d2fadf2206901619d111a39dcd58d6a075d38a25ae01b
title: Resource Limits Manager von Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cc93bd06fc8929fb4612daff3e8bb10acc6120eab59bb01d8acaa854023c2c2
description: Understand the Tableau Server Resource Limits Manager process.
---
[Zum Hauptinhalt springen](#main-content)

# Resource Limits Manager von Tableau Server

Diese Prozess wurde in Tableau Server 2022.1 eingeführt.

Der Resource Limits Manager von Tableau Server verfolgt die Ressourcennutzung der Hintergrundprozesskomponente in Bezug auf die festgelegten Ressourcenlimits, um sicherzustellen, dass die Ressourcenlimits korrekt angewendet werden.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des  Resource Limits Manager ist nur in der TSM-Befehlszeilenschnittstelle sichtbar.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>Durch den  Content Exploration Service generierte Protokolle befinden sich unter <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>allegro</code>.</p><ul><li>Die Konfigurationsprotokolle sind in den Hintergrundprozesskomponenten-Protokollen enthalten.</li><li>Die Ressourcenverbrauchsprotokolle sind in den VizPortal-Protokollen enthalten.</li></ul><p>Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</p></td></tr></tbody></table>

Der Resource Limits Manager wird automatisch und standardmäßig auf dem Anfangsknoten von Tableau Server installiert. Wir empfehlen nicht, weitere Prozesse hinzuzufügen oder dies auf zusätzlichen Knoten von Tableau Server zu konfigurieren.

Die maximale Speichernutzung ist auf 512 MB festgelegt.

**Was passiert, wenn der Resource Limits Manager ausfällt?**

Die Ressourcenlimits werden nicht mehr angewendet, aber die Aufträge werden weiterhin mit den verfügbaren Hintergrundprozesskomponenten-Ressourcen ausgeführt. Das Verhalten ähnelt dem Szenario, in dem es keine festgelegten Ressourcenlimits gibt.

Sie können den Status mit dem tsm-Befehl "- tsm status -v" anzeigen.