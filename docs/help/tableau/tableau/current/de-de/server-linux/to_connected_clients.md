---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8744b518e5d7f652d1d237df12aaf221e81a485e8b1e5f9d13746e69c8e8f075
title: Direktzugriff auf Sites von verbundenen Clients aus
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/to_connected_clients.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/to_connected_clients.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7dfd8c43853d2583ef6f42222ad791fa1db2c584f14d9f84c05706d2b9c089b
description: Manage direct access to sites from connected Tableau clients.
---
[Zum Hauptinhalt springen](#main-content)

# Zugriff auf Sites von verbundenen Clients aus

Standardmäßig können die Benutzer in Tableau Server direkt über einen Tableau-_Client_ auf ihre Sites zugreifen. Dieser Zugriff wird gestattet, nachdem der Benutzer bei der erstmaligen Anmeldung von dem Client aus seine Anmeldeinformationen angegeben hat. Ein Client ist in diesem Fall eine Tableau-Anwendung oder ein Dienst, die oder der Daten mit Tableau Server austauschen kann. Beispiele für Tableau-Clients sind Tableau Desktop, Tableau Prep Builder und Tableau Mobile.

Durch Tableau Server wird ein _verbundener Client_ eingerichtet, indem ein sicheres -Aktualisierungstoken erstellt wird, über den ein Benutzer beim Anmelden von dem Client aus eindeutig identifiziert werden kann.