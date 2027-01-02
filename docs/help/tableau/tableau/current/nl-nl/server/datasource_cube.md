---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 354b2a4546851db7834d6768278bf78d2b38a23571594055e79b8a7e2efd1780
title: Kubusdatabronnen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/datasource_cube.md
canonical_url: https://help.tableau.com/current/server/nl-nl/datasource_cube.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36fd28ab054208c186ac148e056b9ea0b56964e8ccc4470f9b3481b3ee02f26e
description: Understand the limitations of publishing cube (multidimensional) data sources to Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Kubusdatabronnen

Kubusdatabronnen (multidimensionale) hebben bepaalde kenmerken die ze uniek maken in Tableau.

Kubusdatabronnen ondersteunen geen pass-through-verbindingen. Dit betekent dat wanneer een kubusdatabron wordt gepubliceerd, u vanuit Tableau Server geen verbinding kunt maken met de databron. Het betekent ook dat u in Tableau Server geen werkmap kunt maken met de databron.

Door een kubusdatabron naar Tableau Server te publiceren, kunt u de databron op de server opslaan. Als u de databron echter wilt gebruiken, moet u de databron downloaden naar Tableau Desktop en deze lokaal gebruiken. Om een gepubliceerde databron te downloaden hebt u het volgende nodig:

- De toestemming Downloaden/opslaan als voor de databron. Zie [Machtigingen](https://help.tableau.com/current/server/nl-nl/permissions.htm#permissioncapabilities) voor meer informatie.
- Correcte stuurprogramma's geïnstalleerd en poorten geopend op een computer waarop Tableau Desktop wordt uitgevoerd.

Zie [Kubusdatabronnen](https://help.tableau.com/current/pro/desktop/nl-nl/cubes.htm) voor informatie over het gebruik van kubusdatabronnen met Tableau Desktop.