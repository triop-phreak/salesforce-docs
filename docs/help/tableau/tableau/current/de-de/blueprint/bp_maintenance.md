---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3539f28b7d378a4d509cc81affa60862f6be5def7e68f7fedc26310334907009
title: Tableau-Wartung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 984efb77ff8cbb448ef48fa47ed12b0fe0aa9ce235cc084553a8a9fb616fee60
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau-Wartung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Mit der zunehmenden Nutzung von Analysen in Ihrem Unternehmen wird Tableau schnell unverzichtbar, wenn es darum geht, datengesteuerte Geschäftsentscheidungen zu treffen. Durch regelmäßige Wartung können Sie die optimale Leistung Ihrer Tableau-Bereitstellung sicherstellen. Viele Wartungsentscheidungen orientieren sich dabei an der Datenüberwachung.

Dabei werden auch Prozesse des Änderungsmanagements zur Unterstützung der steigenden Analytics-Anwendung umgesetzt, inklusive Leistungsoptimierung, Belastungstests und Kapazitätsplanung für Tableau Server. Sowohl für Tableau Server als auch für Tableau Cloud müssen Upgrades in Abstimmung mit den Kommunikations-, Schulungs- und Supportplänen geplant und ausgeführt werden, um auf eine neue Version von Tableau umzusteigen.

## Tableau Server

Tableau Server-Administratoren prüfen den Status von Server, analysieren und überwachen die Server-Aktivität, verwalten geplante Aufgaben und führen weitere Wartungsaktivitäten durch. In der folgenden Tabelle sind die Wartungsaktivitäten für Tableau Server aufgeführt:

<table class="table--plain"><thead><tr><th><p>Aufgabe</p></th><th><p>Beschreibung</p></th><th><p>Mithilfe von</p></th><th><p>Häufigkeit</p></th></tr></thead><tbody><tr><td><p>Active Directory-Synchronisierung</p></td><td><p>Synchronisierung der Active Directory-Gruppen</p></td><td><p>Tableau Server-Einstellungen</p></td><td><p>Täglich</p></td></tr><tr><td><p>Sicherung der Produktionsumgebung</p></td><td><p>Erstellung einer Kopie der Inhalte und Einstellungen an einem Speicherort außerhalb des Tableau Server-Clusters, die mindestens sieben Tage aufbewahrt wird</p></td><td><p>TSM-Befehlszeile</p></td><td><p>Täglich</p></td></tr><tr><td><p>Wiederherstellung der Produktion für die Testumgebung</p></td><td><p>Anpassung der Testumgebung an den aktuellen Stand der Produktionsumgebung</p></td><td><p>TSM-Befehlszeile</p></td><td><p>Vor jedem Belastungstest, bei einem Upgrade-Test oder im Rahmen eines Betaprogramms</p></td></tr><tr><td><p>Datenbankwartung/</p><p>Bereinigung der Protokolldatei</p></td><td><p>Entfernung und Archivierung der Protokolldateien von Tableau Server, der temporären Dateien und von Zeilen aus der Tabelle „http_requests“ in der PostgreSQL-Datenbank von Tableau Server</p></td><td><p>TSM-Befehlszeile</p></td><td><p>Monatlich</p><p>&nbsp;</p></td></tr><tr><td><p>Belastungstest/<br>Kapazitätsplanung</p></td><td><p>Ermittlung der Kapazität von Tableau Server unter Berücksichtigung der Umgebung, der Daten, der Auslastung und des Nutzungsprofils</p></td><td><p>TabJolt (nur Windows)</p></td><td><p>Vierteljährlich</p></td></tr><tr><td><p>Ressourcenverwaltung</p></td><td><p>Archivierung veralteter Inhalte, auf die seit 180&nbsp;Tagen nicht mehr zugegriffen wurde</p></td><td><p>Verwaltungsansicht</p></td><td><p>Zwei- bis viermal pro Jahr vor einem Upgrade</p></td></tr><tr><td><p>Upgrades</p></td><td><p>Evaluierung neuer Versionen und Planung/Ausführung des Upgrades</p></td><td><p>TSM-Befehlszeile</p></td><td><p>Entsprechend der mit Sponsoren und Projektteam vereinbarten regelmäßigen Durchführung</p></td></tr></tbody></table>

## Tableau Cloud

Einer der Vorteile von Tableau Cloud ist, dass es als SaaS-Analytics-Plattform von Tableau gewartet wird. Deshalb sind nur minimale Wartungsaktivitäten erforderlich:

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>Aufgabe</p></th><th><p>Beschreibung</p></th><th><p>Mithilfe von</p></th><th><p>Häufigkeit</p></th></tr></thead><tbody><tr><td><p>Verwaltung veralteter Inhalte</p></td><td><p>Archivierung veralteter Inhalte, auf die seit 180&nbsp;Tagen nicht mehr zugegriffen wurde</p></td><td><p>Verwaltungsansicht</p></td><td><p>Zwei- bis viermal pro Jahr</p></td></tr><tr><td><p>Clientupgrades</p></td><td><p>Evaluierung neuer Versionen und Planung/Ausführung des Clientupgrades</p></td><td><p>Clienttests</p></td><td><p>Zeitplan für Versionen</p></td></tr></tbody></table>

## Andere Artikel in diesem Abschnitt