---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1425a28579cc02a7d1b11f8eea06a8bb59e747af14f7ad4caaca2294aece8a30
title: Tableau Statistical Service
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3269b9714edd6fff99e973595e5f4dddcedc1d58aecd101b272882889ec85ca2
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Statistical Service

Der Tableau Statistical Service verwaltet die statistische Engine hinter dem Feature „Erklär die Daten“ und den Prognosemodellierungsfunktionen in Tableau Server. Dieser Dienst ist in Tableau Server 2022.1 bis 2023.1.x verfügbar.

**Hinweis:** Der Statistical Service wurde in Version 2023.3.0 eingestellt und wird auf der Statusseite oder in der Ausgabe des Befehls „tsm status“ nicht mehr angezeigt.

## Serverkonfiguration

Der Tableau Statistical Service wird automatisch auf jedem Knoten installiert, auf dem VizQL installiert ist.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des  Tableau Statistical Service-Prozesses ist auf der Statusseite sichtbar und kann mithilfe der TSM-Befehlszeilenschnittstelle angezeigt werden. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Tableau Statistical Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>statsservice</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Auswirkungen, wenn der Tableau Statistical Service fehlschlägt

Wenn der Tableau Statistical Service nicht mehr funktioniert, ist "Frag die Daten" nicht mehr verfügbar, und Ansichten, die Berechnungen mit den Vorhersagefunktionen MODEL\_PERCENTILE und MODEL\_QUANTILE enthalten, können nicht mehr dargestellt werden.

## Leistung

Bei einer verstärkten Nutzung von "Frag die Daten" oder Vorhersagemodellierungsfunktionen auf Tableau Server können Sie von der Installation zusätzlicher Instanzen des Tableau Statistical Service auf Knoten profitieren, auf denen VizQL ausgeführt wird. Weitere Informationen zum Konfigurieren der Topologie eines Tableau Server\-Knotens finden Sie unter [Konfigurieren von Knoten](https://help.tableau.com/current/server-linux/de-de/config_nodes.htm).

## Protokolldateien

Der Statistical Service erstellt zwei Sätze mit Protokolldateien:

- `control_statsservice*.log`: Diese Protokolle enthalten Informationen zum Starten und Aktivieren des Services.
- `stdout_statsservice_*.log`: Diese Protokolle enthalten Informationen zu Status und Fehlern.

Weitere Informationen finden Sie unter [Speicherorte der Tableau Server-Protokolle und -Protokolldateien](https://help.tableau.com/current/server-linux/de-de/logs_loc.htm).