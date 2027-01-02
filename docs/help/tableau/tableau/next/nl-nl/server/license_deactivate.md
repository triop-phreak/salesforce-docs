---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a71b6f8740831dc842acddcfba18fd6bd61d8744326da4af7cbfe7b4d543758a
title: Productcode deactiveren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/license_deactivate.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65c110bdd714a0b15b758e250ab8070a4eff3f224d8a249d9dc463f72cc4b6ea
description: Deactivate a Tableau Server product key when needed.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Productcode deactiveren

Er zijn enkele scenario's waarin u een productcode moet deactiveren:

- Een hardwareconfiguratie wijzigen
- Productcodes wijzigen
- Een productcode verplaatsen naar een nieuwe installatie

## Voordat u begint

Controleer of u de juiste productcode(s) verwijdert. U kunt licentiegegevens bekijken door [tsm licenses list](https://help.tableau.com/v0.0/server/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) uit te voeren in de CLI.

1. Als de computer waarop Tableau Server draait, is geconfigureerd om verbinding te maken met internet via een forward-proxy, volg dan de procedure in het onderwerp [Productcodebewerkingen configureren met forward-proxy](https://help.tableau.com/v0.0/server/nl-nl/activate_proxy.htm) voordat u verdergaat.
2. Open TSM in een browser:
    
    https://<tsm-computer-name>:8850
3. Klik op **Configuratie** en Licentieverlening .
    
    ![In het licentievenster wordt een licentie weergegeven die binnenkort verloopt.](/tableau/next/nl-nl/server/nl-nl/Img/license_deactivate.png)
4. Selecteer de productcode die u wilt deactiveren en klik vervolgens op Licentie deactiveren.
5. Nadat de code is gedeactiveerd, start u Tableau Server opnieuw op.
    
    **Opmerking:** als er geen andere productcodes geactiveerd blijven voordat u opnieuw opstart, start Tableau Server niet opnieuw op in een bruikbare staat. Als dit gebeurt, kunt u Tableau Server pas gebruiken nadat u een nieuwe productcode in TSM hebt geactiveerd.

1. Open een opdrachtprompt als beheerder op het initiële knooppunt (het knooppunt waarop TSM is geïnstalleerd).
2. Voer de volgende opdrachten uit:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`