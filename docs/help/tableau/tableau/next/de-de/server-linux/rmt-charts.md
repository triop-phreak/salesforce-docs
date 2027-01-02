---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9904ac27c9e3dbc274796d7ded7fee1a6b75586162dbd20c38b4b37a12b52a27
title: Überwachen der Tableau Server-Leistung mit dem Tableau Resource Monitoring Tool
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 140350ef18d59b16d20ebd82d388c3b5943943df80a2b8593f44ad9cfe2725ad
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Überwachen der Tableau Server-Leistung mit dem Tableau Resource Monitoring Tool

Tableau Resource Monitoring Tool macht es einfach, Zustands- und Leistungsprobleme in Ihren Tableau Server-Umgebungen zu erkennen und zu beheben. Eine Instanz des Resource Monitoring Tool kann eine einzige einheitliche Schnittstelle für Administratoren zur Überwachung mehrerer Tableau Server bieten.

Resource Monitoring Tool besteht aus zwei Komponenten:

- Der Agent, der die Ressourcennutzung und die Leistungsaufzeichnung von Interaktionen auf Tableau Server erfasst.
- Der RMT-Server, der diese Leistungsdaten zusammenfasst und in Form von Diagrammen auf einer Weboberfläche anzeigt.

Das Resource Monitoring Tool kann möglicherweise keine Informationen für den Tableau Server-Prozess bereitstellen, die extern sind:

- Externes Repository: Der Prozessstatus wird nicht überwacht und ist in den Diagrammen nicht enthalten.
- Externer Dateispeicher: Der Prozessstatus wird nicht überwacht und die Informationen zur Größe der extrahierten Datei werden nicht nachverfolgt. Der Extraktfehler und die bis zum Abschluss benötigte Zeit sind weiterhin verfügbar.
- Externes Gateway: Der Prozessstatus wird nicht überwacht und ist in den Diagrammen nicht enthalten.

## Vorgefertigte Diagramme

Die Weboberfläche des RMT-Servers verfügt über integrierte Dashboards und Diagramme, die zur Ermittlung von Leistungsengpässen und Problemen verwendet werden können. Diese integrierten Diagramme und Metriken finden Sie auf den Seiten **Leistung**, **Aktivität** und **Inhalt.** Sie können auch Warnungen (so genannte **Vorfälle** ) einrichten, um Ausreißer oder ungewöhnliches Verhalten basierend auf von Ihnen konfigurierten Schwellenwerten zu melden.

Hier finden Sie eine vollständige Liste der Funktionen, die Resource Monitoring Tool für die Überwachung Ihres Tableau Servers bietet:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Funktionalität</th><th>Komponente</th><th>Wo es auf dem RMT-Server zu finden ist</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/v0.0/server-linux/de-de/rmt-incidents-index-incidents.htm">Konfigurieren von Vorfällen/Warnungen</a></td><td><ul><li>Hardwareressourcen auf Tableau Server-Knoten- und Prozessebene.</li><li>Ladezeiten anzeigen.</li><li>Abfragezeiten.</li><li>Tableau Server-Knotenausfallereignisse.</li></ul></td><td><p><b>Admin</b> -&gt; <b>Umgebungen</b> -&gt; <b>Umgebung bearbeiten</b> -&gt; Registerkarten <b>Vorfälle</b> oder <b>Benachrichtigungen.</b></p><ul><li><p>Verwenden Sie die Registerkarte <b>Vorfälle</b>, um Vorfallschwellenwerte zu konfigurieren.</p></li><li>Verwenden Sie die Registerkarte <b>Benachrichtigungen</b>, um zu konfigurieren, wann und wie Sie Benachrichtigungen erhalten möchten.</li></ul></td></tr><tr><td><a href="https://help.tableau.com/v0.0/server-linux/de-de/rmt-performance-charts.htm">Hardwareressourcen</a></td><td><ul><li>CPU</li><li>Arbeitsspeicher</li><li>Festplatte</li><li>Netzwerk</li></ul></td><td><p>Für eine Übersicht gehen Sie zu <b>Leistung</b> -&gt; <b>Umgebung auswählen</b> -&gt; <b>Umgebung</b></p><p>Für eine detailliertere Ansicht gehen Sie zu <b>Leistung</b> -&gt; <b>Umgebung auswählen</b> -&gt; <b>Server</b></p></td></tr><tr><td><a href="https://help.tableau.com/v0.0/server-linux/de-de/rmt-performance-charts.htm">Nutzung von Tableau Server</a></td><td><ul><li>Gleichzeitige Benutzer</li><li>Aggregierte Ansichtsladezeiten auf dem gesamten Server</li><li>Hintergrundaufgaben<ul><li>Dauer, Status und detaillierte Fehler für fehlgeschlagene Aufgaben.</li><li>Protokollausschnitte für fehlgeschlagene Aufgaben.</li></ul></li><li>Abfragedetails<ul><li>Dauer, Status und Abfragetext für langwierige oder umfangreiche Abfragen.</li></ul></li><li>Protokollinformationen für:<ul><li>Einzelne Ansicht für Ladezeiten.</li><li>VizQL-Sitzungsinformationen.</li><li>Dauer der Ereignisse beim Laden von Ansichten.</li><li>Abfragetext, Ladezeit und Anzahl der zurückgegebenen Zeilen</li><li>Hintergrundaufgaben und Laufzeiten.</li></ul></li></ul></td><td><p>Die meisten dieser Informationen befinden sich auf der Registerkarte "<b>Umgebung</b>" des Dashboards "Leistung".</p><p><b>Leistung</b> -&gt; <b>Umgebung auswählen</b> -&gt; <b>Umgebung</b></p><p>Um Abfragedetails anzuzeigen, gehen Sie zu <b>Aktivität</b> -&gt; <b>Datenabfragen</b> und wählen Sie eine Abfrage für weitere Details aus.</p><p>Um Protokollinformationen anzuzeigen, gehen Sie zu <b>Aktivität</b> -&gt; und treffen Sie eine Auswahl aus der Liste, um weitere Details anzuzeigen.</p></td></tr></tbody></table>

## Benutzerdefinierte Diagramme

Sie können auch die Daten herunterladen, die zum Erstellen der vorgefertigten Diagramme verwendet werden, und sie weiter in Tableau untersuchen. Weitere Informationen finden Sie unter [Erkunden der Überwachung von Daten mithilfe von Tableau-Datenquellendateien](https://help.tableau.com/v0.0/server-linux/de-de/rmt-tds-files.htm).

## Wer kann dies tun?

Jeder Benutzer des Resource Monitoring Tools kann die Diagramme anzeigen.

## Andere Artikel in diesem Abschnitt