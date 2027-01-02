---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e455c817755b38333b53f858ce32d67fd0815196e9b5cc7e16455b5d5b5a6251
title: Interner Datenquelleneigenschaftendienst für Tableau Server
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0712db77853a921719843b6d1893ac8d36b1a8d9cb61b813ecfb41dd58990e1c
description: Understand the Tableau Server Internal Data Source Properties service.
---
[Zum Hauptinhalt springen](#main-content)

# Interner Datenquelleneigenschaftendienst für Tableau Server

Der interne Datenquelleneigenschaftendienst wurde in Version 2020.1.0 eingeführt und kommuniziert mit dem Datenquelleneigenschaftendienst. Sie wird intern von Tableau Server verwaltet und kann nicht von einem Administrator konfiguriert werden.

Eine Instanz des internen Datenquelleneigenschaftendiensts wird automatisch auf jedem Knotenpunkt konfiguriert, der über eine Instanz des Datenquelleneigenschaftendiensts verfügt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Interner Datenquelleneigenschaftendienst</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status von "Interner Datenquelleneigenschaftendienst" kann auf der Statusseite und über die Befehlszeile mit dem Befehl<code> tsm status -v</code> abgerufen werden. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Die vom internen Datenquelleneigenschaftendienst generierten Protokolle befinden sich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsnativeservice</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Protokolldateien für den internen Datenquelleneigenschaftendienst

Der interne Datenquelleneigenschaftendienst erstellt zwei Sätze von Protokolldateien:

- `control-tdsnativeservice_*.log`. Diese Protokolle enthalten Informationen zum Starten und Aktivieren des Diensts.
- `nativeapi_tdsnativeservice_*.log`. Fehler oder Probleme werden hier protokolliert.

Weitere Informationen finden Sie unter [Protokolldatei-Momentaufnahmen (Archivprotokolle)](https://help.tableau.com/current/server-linux/de-de/logs_archive.htm).

## Interner Datenquelleneigenschaftendienst in einem Cluster mit mehreren Knotenpunkten

Eine Instanz der internen Datenquelleneigenschaftendienste wird jedem Knotenpunkt hinzugefügt, für den eine Instanz von Datenquelleneigenschaften konfiguriert ist. Da der interne Datenquelleneigenschaftendienst intern von Tableau verwaltet wird, kann ein Administrator nichts im Zusammenhang mit dem Dienst konfigurieren.