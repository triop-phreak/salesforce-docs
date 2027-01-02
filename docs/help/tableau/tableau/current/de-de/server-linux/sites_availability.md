---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1c748ecfac5f13f9ae314f4a87427c637981495fae100fdbd22c5ac367388dc
title: Site-Verfügbarkeit
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/sites_availability.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/sites_availability.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0a5e11a4f9663e26f98927f92378b0092319774fd37ef890cf40842b9effbd5
description: Activate or suspend a Tableau Server site.
---
[Zum Hauptinhalt springen](#main-content)

# Site-Verfügbarkeit

Eine Site kann aufgrund eines Site-Importfehlers außer Kraft gesetzt oder gesperrt werden oder weil ein Administrator auswählt, die Site für einen bestimmten Zeitraum außer Kraft zu setzen.

Wenn eine Site suspendiert ist, kann nur der Serveradministrator diese Site aktivieren, um sie wieder verfügbar zu machen.

**Hinweis:** Wenn eine Site gesperrt wird und Sie nicht mehr über die Serverschnittstelle auf die Seite "Sites" zugreifen können, verwenden Sie den Befehl [tsm sites unlock](https://help.tableau.com/current/server-linux/de-de/cli_sites_tsm.htm#TSMUnlock), um den Status in "aktiv" zu ändern.

## So aktivieren Sie eine Site oder setzen sie außer Kraft

1. Klicken Sie im Site-Menü auf Alle Sites verwalten, und wählen Sie dann die Option Sites.
2. Wählen Sie die Site und dann Aktionen > Aktivieren oder Suspendieren aus.
    
    ![Eine Liste von Tableau-Sites mit einem geöffneten Dropdown-Menü und der ausgewählten Aktion „Aktivieren...“.](/tableau/current/de-de/server-linux/de-de/Img/sites_activate.png)