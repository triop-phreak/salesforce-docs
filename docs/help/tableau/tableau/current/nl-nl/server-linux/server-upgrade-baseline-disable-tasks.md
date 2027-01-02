---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03a4bf21b0c79d3a95b367d94eab4df457188e601897d9fb6e06af3db5fb4d60
title: Server-upgrade - Geplande taken uitschakelen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server-upgrade-baseline-disable-tasks.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-disable-tasks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55fa604be92f306983bb7cd3be8fc1311a26731439fe5d6c1f6b4b7b8e43dd15
description: Disable scheduled tasks before upgrading Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-upgrade - Geplande taken uitschakelen

**Belangrijk:** Wij raden u ten zeerste aan geplande taken uit te schakelen voordat u een upgrade uitvoert. Dit omvat alle updates van de data-inhoud en moet worden uitgevoerd voordat u uw back-up van vóór de upgrade maakt. Dit kan betekenen dat u jobs moet uitschakelen die buiten Tableau Server worden geactiveerd, zoals jobs die worden geïnitieerd via op REST API gebaseerde extractvernieuwingen of via tabcmd.

Voer de volgende procedure uit om alle geplande extractvernieuwingen, flows en abonnementen uit te schakelen.

1. [Aanmelden bij het beheergebied Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/sign_in_server_admin.htm) als beheerder van Tableau Server.
2. Ga naar de serverbrede pagina Planningen:
    
    - Klik voor een Tableau Server met slechts één (standaard)site op Planningen in het linkerdeelvenster.
    - Klik voor een Tableau Server met meer dan één site op Alle sites beheren in het vervolgkeuzemenu bovenaan het linkerdeelvenster en klik vervolgens op Planningen.
3. Klik op de pagina Planningen op Alles selecteren.
4. Selecteer in het menu Acties de optie Uitschakelen en klik vervolgens op Uitschakelen in de resulterende prompt.

Ga door naar: [Upgrade van één server -- Set-up uitvoeren](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-singlenode-setup.htm) of [Upgrade van meerdere knooppunten -- Set-up uitvoeren](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-baseline-multinode-setup.htm)