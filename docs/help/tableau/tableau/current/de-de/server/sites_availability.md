---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe66ef0b1c6f750d79717171953fec27e0310ca2a8a11ba1443ed183263dfa7f
title: Site-Verfügbarkeit
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/sites_availability.md
canonical_url: https://help.tableau.com/current/server/de-de/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9985228e474935a54b2ae4c1985c387b69d4a74686c75d09487492ede12c1b9
description: Activate or suspend a Tableau Server site.
---
[Zum Hauptinhalt springen](#main-content)

# Site-Verfügbarkeit

Eine Site kann aufgrund eines Site-Importfehlers außer Kraft gesetzt oder gesperrt werden oder weil ein Administrator auswählt, die Site für einen bestimmten Zeitraum außer Kraft zu setzen.

Wenn eine Site suspendiert ist, kann nur der Serveradministrator diese Site aktivieren, um sie wieder verfügbar zu machen.

**Hinweis:** Wenn eine Site gesperrt wird und Sie nicht mehr über die Serverschnittstelle auf die Seite "Sites" zugreifen können, verwenden Sie den Befehl [tsm sites unlock](https://help.tableau.com/current/server/de-de/cli_sites_tsm.htm#TSMUnlock), um den Status in "aktiv" zu ändern.

## So aktivieren Sie eine Site oder setzen sie außer Kraft

1. Klicken Sie im Site-Menü auf Alle Sites verwalten, und wählen Sie dann die Option Sites.
2. Wählen Sie die Site und dann Aktionen > Aktivieren oder Suspendieren aus.
    
    ![Eine Liste von Tableau-Sites mit einem geöffneten Dropdown-Menü und der ausgewählten Aktion „Aktivieren...“.](/tableau/current/de-de/server/de-de/Img/sites_activate.png)