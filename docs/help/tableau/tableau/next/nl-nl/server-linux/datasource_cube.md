---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e733c12ff8bbcd14bb3bcf51f75265b660f22083185d61f7cc42de502cba1bb
title: Kubusdatabronnen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/datasource_cube.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a90eac13d59b7b0482d1067c0bac0bf527f52783cf21e620d989797f2e716e1
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kubusdatabronnen

Kubusdatabronnen (multidimensionale) hebben bepaalde kenmerken die ze uniek maken in Tableau.

Kubusdatabronnen ondersteunen geen pass-through-verbindingen. Dit betekent dat wanneer een kubusdatabron wordt gepubliceerd, u vanuit Tableau Server geen verbinding kunt maken met de databron. Het betekent ook dat u in Tableau Server geen werkmap kunt maken met de databron.

Door een kubusdatabron naar Tableau Server te publiceren, kunt u de databron op de server opslaan. Als u de databron echter wilt gebruiken, moet u de databron downloaden naar Tableau Desktop en deze lokaal gebruiken. Om een gepubliceerde databron te downloaden hebt u het volgende nodig:

- De toestemming Downloaden/opslaan als voor de databron. Zie [Machtigingen](https://help.tableau.com/v0.0/server-linux/nl-nl/permissions.htm#permissioncapabilities) voor meer informatie.
- Correcte stuurprogramma's geïnstalleerd en poorten geopend op een computer waarop Tableau Desktop wordt uitgevoerd.

Zie [Kubusdatabronnen](https://help.tableau.com/current/pro/desktop/nl-nl/cubes.htm) voor informatie over het gebruik van kubusdatabronnen met Tableau Desktop.