---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d82a70e9056105591a63c27a7cecb1a2de2002819203fecd8d0c5aa9d857290b
title: Inaktivera produktnycklar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c99ddf6a088dd1ef548a6ef9c8b38cfd3933666f1f10da8348a0014df7bff354
description: Deactivate a Tableau Server product key when needed.
---
[Hoppa till huvudinnehåll](#main-content)

# Inaktivera produktnycklar

Det kan hända att du i vissa situationer måste inaktivera en produktnyckel:

- Maskinvarukonfigurationen ändras
- Produktnycklarna ändras
- En produktnyckel flyttas till en ny installation

## Innan du börjar

Kontrollera att du tar bort rätt produktnycklar. Du kan visa licensinformation genom att köra [tsm licenses list](https://help.tableau.com/current/server-linux/sv-se/cli_licenses_tsm.htm#TSMLicenseList) i kommandoradsgränssnittet.

1. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850
2. Klicka på **Konfiguration** och Licensiering.
    
    ![Ett licensieringsfönster som visar en licens som snart upphör att gälla.](/tableau/current/sv-se/server-linux/sv-se/Img/license_deactivate.png)
3. Välj den produktnyckel som du vill inaktivera och klicka sedan på Inaktivera licens.
4. När nyckeln har inaktiverats startar du om Tableau Server.
    
    **Obs!** Om inga andra produktnycklar förblir aktiverade innan omstart kommer Tableau Server inte att starta om i ett användbart tillstånd. Om detta inträffar kommer du inte att kunna använda Tableau Server förrän du aktiverar en ny produktnyckel i TSM.

1. Öppna en kommandotolk som administratör på den ursprungliga noden (noden där TSM är installerad).
2. Kör följande kommandon:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`