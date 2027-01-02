---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5d383cb19922e6de82f13901fa46a37216ab432e0a24ab13d73ef1b41f4933e
title: Inaktivera produktnycklar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/license_deactivate.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 742db35c1b7a9d2285c70b1c76fda85abb8112aae548ba4fa1693c9a307a020c
description: Deactivate a Tableau Server product key when needed.
---
[Hoppa till huvudinnehåll](#main-content)

# Inaktivera produktnycklar

Det kan hända att du i vissa situationer måste inaktivera en produktnyckel:

- Maskinvarukonfigurationen ändras
- Produktnycklarna ändras
- En produktnyckel flyttas till en ny installation

## Innan du börjar

Kontrollera att du tar bort rätt produktnycklar. Du kan visa licensinformation genom att köra [tsm licenses list](https://help.tableau.com/v0.0/server/sv-se/cli_licenses_tsm.htm#TSMLicenseList) i kommandoradsgränssnittet.

1. Om den dator på vilken du kör Tableau Server har konfigurerats för att ansluta till internet via en proxy för vidarebefordran följer du stegen i avsnittet [Konfigurera produktnyckelåtgärder med proxy för vidarebefordran](https://help.tableau.com/v0.0/server/sv-se/activate_proxy.htm) innan du fortsätter.
2. Öppna TSM i en webbläsare:
    
    https://<tsm-computer-name>:8850
3. Klicka på **Konfiguration** och Licensiering.
    
    ![Ett licensieringsfönster som visar en licens som snart upphör att gälla.](/tableau/next/sv-se/server/sv-se/Img/license_deactivate.png)
4. Välj den produktnyckel som du vill inaktivera och klicka sedan på Inaktivera licens.
5. När nyckeln har inaktiverats startar du om Tableau Server.
    
    **Obs!** Om inga andra produktnycklar förblir aktiverade innan omstart kommer Tableau Server inte att starta om i ett användbart tillstånd. Om detta inträffar kommer du inte att kunna använda Tableau Server förrän du aktiverar en ny produktnyckel i TSM.

1. Öppna en kommandotolk som administratör på den ursprungliga noden (noden där TSM är installerad).
2. Kör följande kommandon:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`