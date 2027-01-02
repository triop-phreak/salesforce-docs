---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c76fdae18cca71bac08011bd552996c04acd5bf9fa93b47bf88e5c76808f26ba
title: Warten einer verteilten Umgebung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26068c6441c9b893661e90c843bae03b4e1276b5e5dfd0233ea3ed9846ede86b
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Zum Hauptinhalt springen](#main-content)

# Warten einer verteilten Umgebung

Nach der Einrichtung des Ausgangsknotens und eines oder mehrerer weiterer Knoten für eine verteilte Installation können Sie alle nachfolgenden Konfigurations- und Aktualisierungsaufgaben vom Ausgangsknoten aus über die TSM-Befehlszeile (CLI) oder auf jedem Computer über einen Browser und die Webschnittstelle von TSM ausführen.

Wenn Sie zusätzliche Knoten installieren, werden diese nach Computernamen hinzugefügt. Wenn sich der Computername eines Knotens ändert, müssen Sie den Knoten entfernen und neu installieren. Für weitere Details zum Entfernen eines Knotens, siehe [Entfernen eines Knotens](https://help.tableau.com/current/server-linux/de-de/distrib_worker_remove.htm).

Sie können den Status des Tableau Server-Clusters auf der TSM-Status-Seite überwachen. Siehe [Anzeigen des Status eines Serverprozesses](https://help.tableau.com/current/server-linux/de-de/service_viewstatus.htm) für weitere Details.

Zu den weiteren Wartungsaktionen innerhalb einer verteilten Umgebung gehören die folgenden Aktionen:

## Andere Artikel in diesem Abschnitt