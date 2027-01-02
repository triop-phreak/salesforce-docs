---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3f9130c44a8932f962a2f9e439a87f16ad533a7db551a51fd283bd8c3de77f03
title: Tableau Server installeren op een cluster met twee knooppunten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/config_2node.htm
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