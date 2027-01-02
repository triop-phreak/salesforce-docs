---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c611e07b8c320a5cb70a88fb7cec5da23e5554899c08dca9f99f19078086161a
title: Tableau Server-Datenquelleneigenschaftendienst
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a72b583beae9d77fd90165125e871678e3de72722d23db37582250b3e50b46e5
description: Understand the Tableau Server Data Source Properties service.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Datenquelleneigenschaftendienst

Der Tableau Server-Datenquelleneigenschaftendienst wurde in Version 2020.1.0 eingeführt und stellt Metadaten für veröffentlichte Datenquellen aus dem Anwendungsserver (VizPortal) für Client-Dienste wie "Frag die Daten" bereit.

> [!WARNING]
> 
> **Hinweis**: Das Tableau-Feature „Frag die Daten“ wurde in Tableau Cloud im Februar 2024 und in Tableau Server in der Version 2024.2 eingestellt.

Eine Instanz des Datenquelleneigenschaftendiensts wird auf dem ursprünglichen Knotenpunkt von Tableau Server konfiguriert. Sie können zusätzliche Instanzen auf dem ursprünglichen Knotenpunkt oder auf anderen Knotenpunkten in einer Installation mit mehreren Knotenpunkten hinzufügen. Sie müssen mindestens eine Instanz des Datenquelleneigenschaftendiensts auf jedem Knoten konfigurieren, der über eine Instanz des Anwendungsservers verfügt.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Datenquelleneigenschaftendienst</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Datenquelleneigenschaftendiensts kann auf der Statusseite und über die Befehlszeile mit dem Befehl<code> tsm status -v</code> abgerufen werden. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Die vom Datenquelleneigenschaftendienst generierten Protokolle befinden sich in <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/v0.0/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Protokolldateien für den Datenquelleneigenschaftendienst

Der Datenquelleneigenschaftendienst erstellt zwei Sätze von Protokolldateien:

- `control-tdsservice*.log`. Diese Protokolle enthalten Informationen zum Starten und Aktivieren des Diensts.
- `tdsservice_*.log`. Fehler oder Probleme werden hier protokolliert.

Weitere Informationen finden Sie unter [Protokolldatei-Momentaufnahmen (Archivprotokolle)](https://help.tableau.com/v0.0/server-linux/de-de/logs_archive.htm).

## Datenquelleneigenschaftendienst in einem Cluster mit mehreren Knotenpunkten

Wie Sie den Datenquelleneigenschaftendienst in einem Cluster mit mehreren Knotenpunkten konfigurieren, hängt davon ab, wie Sie Ihre Knotenpunkte konfigurieren. Bei jeder Installation von Tableau Server müssen Sie über mindestens eine Instanz des Diensts verfügen. Darüber hinaus müssen Sie mindestens eine Instanz von Datenquelleneigenschaften auf jedem Knoten konfigurieren, der mit dem Anwendungsserver (VizPortal) konfiguriert ist.