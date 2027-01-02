---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26b49e27225dff5a10ac9e21722e523463a1292a254156cce7413df5ced10b42
title: Hoe imitatie werkt
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/impers_how.md
canonical_url: https://help.tableau.com/current/server/nl-nl/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c88c012e2b9da575477f8ff689ced9dcdebc77624abc0f4a2aea86450a38b43a
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hoe imitatie werkt

Hier ziet u een illustratie van hoe het imiteren van databasegebruikers werkt:

![Een diagram dat illustreert hoe Tableau Server en SQL Server samenwerken om werkmapviewers te imiteren.](/tableau/current/nl-nl/server/nl-nl/Img/impersonate.png)

In de bovenstaande afbeelding is Jane Smith (MyCo\\jsmith) een salesmedewerkster aan de westkust en Henry Wilson (MyCo\\hwilson) is verantwoordelijk voor de oostkust.In de SQL Server-database geven de accountmachtigingen voor het account van Jane, MyCo\\jsmith, haar alleen toegang tot data van de westkust.Het account van Henry, MyCo\\hwilson, heeft alleen toegang tot data van de oostkust.

Er is een weergave gemaakt waarin data voor het gehele land worden weergegeven.Er is een liveverbinding met een SQL Server-database.Beide gebruikers melden zich aan bij Tableau Server en klikken op de weergave.Tableau Server maakt verbinding met SQL Server via een database-account met de machtiging IMPERSONATE voor het database-account van elke gebruiker.Dit account is actief namens het database-account van elke gebruiker.

Wanneer de weergave wordt weergegeven, wordt deze beperkt door de individuele databasemachtigingen van elke gebruiker: Jane ziet alleen de verkoopdata van de westkust, Henry ziet alleen de data van de oostkust.

**Opmerking:**Tableau Bridge ondersteunt geen SQL-imitatie met behulp van initiële SQL.