---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2fe1e61d236dc86de2307c682cd53c929fa85cfe60da89ea7c4ea864d7044f5
title: Server-upgrade - Geplande taken uitschakelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94eaa2a8b75ed453e6de2247816cdc393b29312c6d569ae750b65f43ae5cf5e2
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-upgrade - Geplande taken uitschakelen

**Belangrijk:** Wij raden u ten zeerste aan geplande taken uit te schakelen voordat u een upgrade uitvoert. Dit omvat alle updates van de data-inhoud en moet worden uitgevoerd voordat u uw back-up van vóór de upgrade maakt. Dit kan betekenen dat u jobs moet uitschakelen die buiten Tableau Server worden geactiveerd, zoals jobs die worden geïnitieerd via op REST API gebaseerde extractvernieuwingen of via tabcmd.

Voer de volgende procedure uit om alle geplande extractvernieuwingen, flows en abonnementen uit te schakelen.

1. [Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/current/server/nl-nl/sign_in_server_admin.htm) als beheerder van Tableau Server.
2. Ga naar de serverbrede pagina Planningen:
    
    - Klik voor een Tableau Server met slechts één (standaard)site op Planningen in het linkerdeelvenster.
    - Klik voor een Tableau Server met meer dan één site op Alle sites beheren in het vervolgkeuzemenu bovenaan het linkerdeelvenster en klik vervolgens op Planningen.
3. Klik op de pagina Planningen op Alles selecteren.
4. Selecteer in het menu Acties de optie Uitschakelen en klik vervolgens op Uitschakelen in de resulterende prompt.

Ga door naar: [Upgrade van één server -- Set-up uitvoeren](https://help.tableau.com/current/server/nl-nl/server-upgrade-baseline-singlenode-setup.htm) of [Upgrade van meerdere knooppunten -- Set-up uitvoeren](https://help.tableau.com/current/server/nl-nl/server-upgrade-baseline-multinode-setup.htm)