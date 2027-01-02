---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c401cad48162df08271767538b589ec55df91974647b9c525d36e9146266a19
title: Uppgradering av flera noder -- Kör installationsprogrammet på varje nod
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 297ff50d16f88dbb00ecaaaf51a64ad56262adcd7241582d5f1b1cbd6049f552
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[Hoppa till huvudinnehåll](#main-content)

# Uppgradering av flera noder -- Kör installationsprogrammet på varje nod

## Kör installationsprogrammet

Gå till mappen dit Tableau Server-installationsprogrammet kopierades och kör det på varje ytterligare nod, såsom du gjorde på den initiala noden. Detta installerar den nya versionen av Tableau Server på varje nod, sida vid sida med den befintliga versionen.

När installationen är slutförd på alla noder informerar den sista sidan i installationsprogrammet att uppgraderingen ännu inte är slutförd. Se till att Starta uppgraderingsskriptet automatiskt _inte_ är markerat och klicka på OK för att stänga installationsfönstret. Du ska köra uppgraderingsskriptet efter att den nya versionen har installerats på alla noder.

Fortsätt till [Uppgradering av flera noder -- Kör uppgraderingsskript](https://help.tableau.com/v0.0/server/sv-se/server-upgrade-baseline-multinode-run-script.htm).