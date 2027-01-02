---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17337746b621100a562476cd8876f51be982614dd3e9da2187bec6b320ee40af
title: SQL Server-impersonering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/impers.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd08f6afc2990fdff83ccce8005c1c6b517d0bf47be62c6f8e85a8daca75a8d7
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[Hoppa till huvudinnehåll](#main-content)

# SQL Server-impersonering

Impersonering i ett Tableau Server-sammanhang innebär att ett användarkonto kan agera för ett annat användarkontos räkning. Du kan konfigurera Tableau och Microsoft SQL Server till att utföra impersonering av databasanvändare, så att SQL Server-databaskontot som används av Tableau Server gör förfrågningar på uppdrag av SQL Server-databasanvändare, som också är Tableau-användare.

Den största fördelen med den här funktionen är att administratörer kan implementera och styra sina datasäkerhetsprinciper på ett och samma ställe: sina databaser. När Tableau-användare öppnar en vy med en liveanslutning till en SQL Server-databas visar vyn endast det som användarnas databasbehörigheter anger att de får se. Ytterligare en fördel är att användarna inte måste agera på en uppmaning att logga in på databasen när de öppnar vyn. Dessutom behöver arbetsboksutgivare inte förlita sig på användarspecifika filter för att begränsa vad som visas i vyerna.

## Andra artiklar i det här avsnittet