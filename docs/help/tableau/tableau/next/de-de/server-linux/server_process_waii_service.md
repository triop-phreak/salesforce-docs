---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c1b49184c0cba64b6bd21d20c880bd4c73f56d26bc32868617b5d4d53b6921e
title: Tableau Server WAII-Dienst
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server_process_waii_service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8bc9ee176d1cf4ba69e1f87e37003483b69bbf1045849b64c5267b985ec89670
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server WAII-Dienst

Der WAII-Dienst wird ab Tableau Server 2026.3.0 installiert und unterstützt die Funktion „Dialogorientierte Analysen für Geschäftsanwender“.

Der WAII-Dienst ist verfügbar, wenn Sie eine Server+-Lizenz besitzen.

**Wichtig:** Dieser Dienst erfordert eine spezifische Konfiguration von PostgreSQL (dem Repository). Andernfalls kann er nicht installiert oder aktiviert werden.Weitere Informationen finden Sie unter [Über Tableau Server und die pgvector-Erweiterung in PostgreSQL](https://help.tableau.com/v0.0/server-linux/de-de/server_repository_pgvector.htm).

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Tableau Server WAII Service-Prozesses kann auf der Statusseite angezeigt und über die TSM-Befehlszeile mit dem Befehl <code>tsm status -v</code> abgerufen werden.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Tableau Statistical Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>waiiservice</code>.Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Auswirkungen, wenn der WAII-Dienst fehlschlägt

Wenn der WAII-Dienst nicht mehr funktioniert, wird Tableau Agent in Dashboards Fehler anzeigen und nicht mehr verfügbar sein.

## Topologie und Konfiguration

Standardmäßig wird der WAII-Dienst auf dem Primärknoten neben dem Dienst [Hyper HBI-Dienst](https://help.tableau.com/v0.0/server-linux/de-de/server_process_hyper-hbi.htm) installiert.Wir empfehlen Ihnen, diese Dienste auf einen anderen Knoten zu verschieben (d.h. auf einen, auf dem der Tableau-Verwaltungsdienst nicht gehostet wird), und beide auf demselben Knoten zusammenzulegen.

Sie sind auf eine einzelne Instanz des WAII-Dienstes beschränkt.Weitere Informationen zum Konfigurieren der Topologie eines Tableau Server\-Knotens finden Sie unter [Konfigurieren von Knoten](https://help.tableau.com/v0.0/server-linux/de-de/config_nodes.htm).

## Empfehlungen zu Leistung und Skalierung

Der WAII-Dienst kann CPU- und RAM-intensiv sein.Wir empfehlen Ihnen, Tableau Server zu überwachen und Ihre Bereitstellung bei Bedarf anzupassen, indem Sie die WAII- und den HyperHBI-Dienst auf einem separaten Knoten isolieren oder Serverressourcen hinzufügen.Für einen großen Cluster wird ein Knoten mit 64 GB RAM empfohlen.