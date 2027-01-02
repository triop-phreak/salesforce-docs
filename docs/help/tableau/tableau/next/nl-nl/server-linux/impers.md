---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 70f1861a64b2bf45df134b77b94582ae7a9ff26cf22b637e6711741375b479a9
title: SQL Server-imitatie
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/impers.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/impers.htm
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