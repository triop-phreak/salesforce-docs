---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29a4fa46b1c5407096b2fcaac400eb2c2029b5ca96d11427a4317b757488fabd
title: Upgrade van meerdere knooppunten -- Set-up uitvoeren op elk knooppunt
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 077877a4938a69d3949a49c42631af09ea210e7587046e42c63fd11003acc718
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Upgrade van meerdere knooppunten -- Set-up uitvoeren op elk knooppunt

## Set-up uitvoeren

Navigeer op elk extra knooppunt naar de map waarnaar u het installatieprogramma van Tableau Server hebt gekopieerd en voer het installatieprogramma uit zoals u dat op het eerste knooppunt hebt gedaan. Hiermee wordt de nieuwe versie van Tableau Server op elk knooppunt geïnstalleerd, naast uw bestaande, actieve versie.

Zodra de installatie op elk extra knooppunt is voltooid, meldt de laatste pagina van het installatieprogramma dat de upgrade nog niet is voltooid. Zorg ervoor dat Lanceer het upgrade-script automatisch _niet_ is geselecteerd en klik op OK om het configuratievenster te sluiten. U voert het upgrade-script uit nadat de nieuwe versie is geïnstalleerd op alle knooppunten.

Ga door naar [Upgrade van meerdere knooppunten -- Upgrade-script uitvoeren](https://help.tableau.com/current/server/nl-nl/server-upgrade-baseline-multinode-run-script.htm).