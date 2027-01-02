---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f06f79aa2daf5d974c876c37a16a3a0ed498fc250c0c0ee7782dfd3cce386c7
title: Hoe imitatie werkt
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/impers_how.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 14a53709d9153c6580f6d90fa625a452780434ec95d7f8d7ee34babf27295d0e
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Hoe imitatie werkt

Hier ziet u een illustratie van hoe het imiteren van databasegebruikers werkt:

![Een diagram dat illustreert hoe Tableau Server en SQL Server samenwerken om werkmapviewers te imiteren.](/tableau/next/nl-nl/server-linux/nl-nl/Img/impersonate.png)

In de bovenstaande afbeelding is Jane Smith (MyCo\\jsmith) een salesmedewerkster aan de westkust en Henry Wilson (MyCo\\hwilson) is verantwoordelijk voor de oostkust.In de SQL Server-database geven de accountmachtigingen voor het account van Jane, MyCo\\jsmith, haar alleen toegang tot data van de westkust.Het account van Henry, MyCo\\hwilson, heeft alleen toegang tot data van de oostkust.

Er is een weergave gemaakt waarin data voor het gehele land worden weergegeven.Er is een liveverbinding met een SQL Server-database.Beide gebruikers melden zich aan bij Tableau Server en klikken op de weergave.Tableau Server maakt verbinding met SQL Server via een database-account met de machtiging IMPERSONATE voor het database-account van elke gebruiker.Dit account is actief namens het database-account van elke gebruiker.

Wanneer de weergave wordt weergegeven, wordt deze beperkt door de individuele databasemachtigingen van elke gebruiker: Jane ziet alleen de verkoopdata van de westkust, Henry ziet alleen de data van de oostkust.

**Opmerking:**Tableau Bridge ondersteunt geen SQL-imitatie met behulp van initiële SQL.