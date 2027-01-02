---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f382068d258a8ff17d7749a336852cc4bc0ad986106db6e0db84f215884afef
title: Tableau Server installeren op een cluster met twee knooppunten
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/config_2node.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bf9f13039f65e710b6a4dba60c082fe9b9e1edd3aeeb29be5bfb07abeb8a8fa
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Server installeren op een cluster met twee knooppunten

Wanneer u Tableau Server installeert op een cluster met twee knooppunten, kunt u serverprocessen op een of beide knooppunten installeren. Een cluster met twee knooppunten kan de prestaties van Tableau Server verbeteren, omdat het werk over meerdere machines wordt verspreid.

Houd bij clusters met twee knooppunten rekening met het volgende:

- Een cluster met twee knooppunten biedt geen failover of ondersteuning voor hoge beschikbaarheid.
- U kunt op een cluster met twee knooppunten maximaal één instantie van de opslagplaats installeren, en de opslagplaats moet zich op het oorspronkelijke knooppunt bevinden.

Als u failover of hoge beschikbaarheid nodig hebt, of een tweede instantie van de opslagplaats wilt hebben, moet u Tableau Server installeren op een cluster van minimaal drie computers. In een cluster dat ten minste drie knooppunten bevat, kunt u twee instanties van de opslagplaats configureren, waardoor uw cluster failovermogelijkheden krijgt.