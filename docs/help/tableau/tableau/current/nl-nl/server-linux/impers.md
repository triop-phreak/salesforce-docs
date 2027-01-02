---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc4c4372be272e8af554918e243b456bdf2f9bd6df00d3b18e091176ce5b6028
title: SQL Server-imitatie
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/impers.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e586bcf7acb107dd5fc9b2c738434d2e3e0f90b85bee1ef6a84a0ab96c5ade0
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[Doorgaan naar hoofdinhoud](#main-content)

# SQL Server-imitatie

Imitatie in de context van Tableau Server betekent dat één gebruikersaccount namens een ander gebruikersaccount mag handelen. U kunt Tableau en Microsoft SQL Server zodanig configureren dat databasegebruikers worden geïmiteerd, zodat het SQL Server-databaseaccount dat door Tableau Server wordt gebruikt, query's uitvoert namens SQL Server-databasegebruikers die ook Tableau-gebruikers zijn.

Het belangrijkste voordeel van deze functie is dat beheerders hun databeveiligingsbeleid op één plek kunnen implementeren en beheren: in hun databases. Wanneer Tableau-gebruikers een weergave via een liveverbinding met een SQL Server-database openen, worden in de weergave alleen de data weergegeven die door de databasemachtigingen van de gebruikers worden toegestaan. Een bijkomend voordeel is dat gebruikers niet hoeven te reageren op een aanmeldingsprompt bij de database wanneer ze de weergave openen. Bovendien hoeven uitgevers van werkmappen geen gebruik te maken van gebruikerspecifieke filters om te beperken wat er in de weergaven wordt weergegeven.

## Andere artikelen in deze sectie