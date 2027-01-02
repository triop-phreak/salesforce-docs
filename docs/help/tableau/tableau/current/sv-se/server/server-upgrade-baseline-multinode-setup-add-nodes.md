---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37c75edb9fd9463135a39a1f8ae1c94da8d100134007073c6f423adf7d37c8e9
title: Uppgradering av flera noder -- Kör installationsprogrammet på varje nod
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 645c101991b9ccb86ee65637d29d9590dfb611b77fbf1fb95d98c3cca14ae3d6
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppgradering av flera noder -- Kör installationsprogrammet på varje nod

## Kör installationsprogrammet

Gå till mappen dit Tableau Server-installationsprogrammet kopierades och kör det på varje ytterligare nod, såsom du gjorde på den initiala noden. Detta installerar den nya versionen av Tableau Server på varje nod, sida vid sida med den befintliga versionen.

När installationen är slutförd på alla noder informerar den sista sidan i installationsprogrammet att uppgraderingen ännu inte är slutförd. Se till att Starta uppgraderingsskriptet automatiskt _inte_ är markerat och klicka på OK för att stänga installationsfönstret. Du ska köra uppgraderingsskriptet efter att den nya versionen har installerats på alla noder.

Fortsätt till [Uppgradering av flera noder -- Kör uppgraderingsskript](https://help.tableau.com/current/server/sv-se/server-upgrade-baseline-multinode-run-script.htm).