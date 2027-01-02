---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69865f7ecec3e6de53e1ecc0546eeca1ff53332eeaba4968e0670903015a02e0
title: Warten einer verteilten Umgebung
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2d148b3b308b8073fae992fc0dab2005d6da70ed415628c9d2dd6982b5e2734
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[Zum Hauptinhalt springen](#main-content)

# Warten einer verteilten Umgebung

Nach der Einrichtung des Ausgangsknotens und eines oder mehrerer weiterer Knoten für eine verteilte Installation können Sie alle nachfolgenden Konfigurations- und Aktualisierungsaufgaben vom Ausgangsknoten aus über die TSM-Befehlszeile (CLI) oder auf jedem Computer über einen Browser und die Webschnittstelle von TSM ausführen.

Wenn Sie zusätzliche Knoten installieren, werden diese nach Computernamen hinzugefügt. Wenn sich der Computername eines Knotens ändert, müssen Sie den Knoten entfernen und neu installieren. Für weitere Details zum Entfernen eines Knotens, siehe [Entfernen eines Knotens](https://help.tableau.com/v0.0/server/de-de/distrib_worker_remove.htm).

Sie können den Status des Tableau Server-Clusters auf der TSM-Status-Seite überwachen. Siehe [Anzeigen des Status eines Serverprozesses](https://help.tableau.com/v0.0/server/de-de/service_viewstatus.htm) für weitere Details.

Zu den weiteren Wartungsaktionen innerhalb einer verteilten Umgebung gehören die folgenden Aktionen:

## Andere Artikel in diesem Abschnitt