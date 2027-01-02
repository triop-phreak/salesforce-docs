---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 993b994e52c6c46a6e1373ac0e8d984949703aa258832d18fcf7d87dcbe42a88
title: Site-Verfügbarkeit
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/sites_availability.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c91f21e261b96b75a858ec7142185c6efb7b9d8c3a18593c9e27703f7640140
description: Activate or suspend a Tableau Server site.
---
[Zum Hauptinhalt springen](#main-content)

# Site-Verfügbarkeit

Eine Site kann aufgrund eines Site-Importfehlers außer Kraft gesetzt oder gesperrt werden oder weil ein Administrator auswählt, die Site für einen bestimmten Zeitraum außer Kraft zu setzen.

Wenn eine Site suspendiert ist, kann nur der Serveradministrator diese Site aktivieren, um sie wieder verfügbar zu machen.

**Hinweis:** Wenn eine Site gesperrt wird und Sie nicht mehr über die Serverschnittstelle auf die Seite "Sites" zugreifen können, verwenden Sie den Befehl [tsm sites unlock](https://help.tableau.com/v0.0/server/de-de/cli_sites_tsm.htm#TSMUnlock), um den Status in "aktiv" zu ändern.

## So aktivieren Sie eine Site oder setzen sie außer Kraft

1. Klicken Sie im Site-Menü auf Alle Sites verwalten, und wählen Sie dann die Option Sites.
2. Wählen Sie die Site und dann Aktionen > Aktivieren oder Suspendieren aus.
    
    ![Eine Liste von Tableau-Sites mit einem geöffneten Dropdown-Menü und der ausgewählten Aktion „Aktivieren...“.](/tableau/next/de-de/server/de-de/Img/sites_activate.png)