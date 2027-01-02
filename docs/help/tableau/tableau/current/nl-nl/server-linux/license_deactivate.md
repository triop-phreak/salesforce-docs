---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2a07f3e4814b4e4f2676dda2dfe77fe0ed770cb95c7ac404dc87710d77ea117
title: Productcode deactiveren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 494a9a32b9755cdc391bb544b7fec58247b59cb4a1f908c5c88d49209d4068cb
description: Deactivate a Tableau Server product key when needed.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Productcode deactiveren

Er zijn enkele scenario's waarin u een productcode moet deactiveren:

- Een hardwareconfiguratie wijzigen
- Productcodes wijzigen
- Een productcode verplaatsen naar een nieuwe installatie

## Voordat u begint

Controleer of u de juiste productcode(s) verwijdert. U kunt licentiegegevens bekijken door [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) uit te voeren in de CLI.

1. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850
2. Klik op **Configuratie** en Licentieverlening .
    
    ![In het licentievenster wordt een licentie weergegeven die binnenkort verloopt.](/tableau/current/nl-nl/server-linux/nl-nl/Img/license_deactivate.png)
3. Selecteer de productcode die u wilt deactiveren en klik vervolgens op Licentie deactiveren.
4. Nadat de code is gedeactiveerd, start u Tableau Server opnieuw op.
    
    **Opmerking:** als er geen andere productcodes geactiveerd blijven voordat u opnieuw opstart, start Tableau Server niet opnieuw op in een bruikbare staat. Als dit gebeurt, kunt u Tableau Server pas gebruiken nadat u een nieuwe productcode in TSM hebt geactiveerd.

1. Open een opdrachtprompt als beheerder op het initiële knooppunt (het knooppunt waarop TSM is geïnstalleerd).
2. Voer de volgende opdrachten uit:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`