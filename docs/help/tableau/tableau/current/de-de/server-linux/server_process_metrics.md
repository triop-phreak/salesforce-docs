---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63d7d77105723d081fb7639796ea85c7850e5009e82bb54c9d165257d8d04f1b
title: Tableau Server-Metrikendienst
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0abdb62d306036a37f63bfa9f496665f6d11e168c6e967620015f2e3d87d26b9
description: Understand the retired Tableau Server Metrics Service.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Server-Metrikendienst

**Einstellung der alten Metrikfunktion**

Das alte Metrikfeature von Tableau wurde in Tableau Cloud im Februar 2024 und in Tableau Server in der Version 2024.2 eingestellt. Im Oktober 2023 hat Tableau die Möglichkeit zum Einbetten von alten Metriken in Tableau Cloud und in Tableau Server in der Version 2023.3 eingestellt. Mit Tableau Pulse haben wir eine verbesserte Erfahrung zum Verfolgen von Metriken und zum Stellen von Fragen zu Ihren Daten entwickelt. Weitere Informationen finden Sie unter [Erstellen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm), um etwas über die neue Erfahrung zu lernen, und unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/online/de-de/metrics_create.htm), wo es um die eingestellte Funktion geht.

Der Metrikendienst ist für das Lesen und Schreiben von Kennzahldaten in Tableau Server verantwortlich. Der Dienst ist erforderlich, damit Kennzahlen ordnungsgemäß funktionieren. Um den Metrikendienst hochverfügbar zu machen, konfigurieren Sie eine oder mehrere Instanzen des Diensts für mehrere Knotenpunkte des Clusters. Es wird empfohlen, mindestens eine Instanz auf jedem Knotenpunkt zu konfigurieren, auf dem der Anwendungsserver (VizPortal) ausgeführt wird.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Prozess</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>Status</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Der Status des Metrics Service kann auf der TSM-Statusseite und über die Befehlszeile mit dem Befehl <code>tsm status -v</code> abgerufen werden. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm" class="xref">Anzeigen des Status eines Serverprozesses</a>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>Protokollierung</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Durch den  Metrics Service-Prozess generierte Protokolle befinden sich unter <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code>. Weitere Informationen finden Sie unter <a href="https://help.tableau.com/current/server-linux/de-de/logs_loc.htm" class="xref">Speicherorte der Tableau&nbsp;Server-Protokolle und -Protokolldateien</a>.</td></tr></tbody></table>

## Auswirkungen, wenn der Metrikendienst fehlschlägt

Der Metrikendienst ist erforderlich, damit Kennzahlen auf Tableau Server ordnungsgemäß funktionieren. Zum Minimieren von Problemen installieren Sie mehrere Instanzen des Diensts bei der Serverinstallation. Wenn Sie über eine Tableau Server-Instanz mit einem Knotenpunkt verfügen, konfigurieren Sie mindestens zwei Instanzen des Diensts auf Ihrem Knotenpunkt. Wenn der Metrikendienst nicht mehr funktioniert, schlagen alle Kennzahlanforderungen fehl, die noch in Bearbeitung sind. Nachfolgende Anforderungen werden an eine fehlerfreie Instanz des Diensts weitergeleitet.

## Metrikendienst auf einem Cluster mit mehreren Knotenpunkten

Der Metrikendienst ist erforderlich, damit Kennzahlen auf Tableau Server ordnungsgemäß funktionieren. Zum Minimieren von Problemen installieren Sie mehrere Instanzen des Diensts bei der Serverinstallation. Bei Installationen auf mehreren Knotenpunkten wird empfohlen, mindestens eine Instanz des Metrikendiensts auf jedem Knotenpunkt zu konfigurieren, auf dem der Anwendungsserver (VizPortal) ausgeführt wird. Dies bietet Redundanz und maximale Leistung.

## Protokolldateien für den Metrikendienst

Der Metrikendienst erstellt zwei Sätze mit Protokolldateien:

- `control-metrics*.log`. Diese Protokolle enthalten Informationen zum Starten und Aktivieren des Diensts.
- `metrics_*.log`. Fehler oder Probleme werden hier protokolliert.

Weitere Informationen finden Sie unter [Protokolldatei-Momentaufnahmen (Archivprotokolle)](https://help.tableau.com/current/server-linux/de-de/logs_archive.htm).