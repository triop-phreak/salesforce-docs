---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26fe58a77c6f670837a91466c50ac0531471afd6482010c6d7466ed4b8cf1d94
title: Databasestuurprogramma's
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8942f7e0ae58a908b165522153f27e367bc871502bc858cb2779456808d72dc6
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databasestuurprogramma's

Tableau-connectors vereisen een stuurprogramma om met de database te communiceren. Voordat u verbinding kunt maken met databronnen van Tableau Server, moet u stuurprogramma's installeren voor de databronnen waarmee u verbinding wilt maken. Zie de pagina [Technische specificaties van Tableau Server](https://www.tableau.com/nl-nl/products/techspecs#server) voor informatie over ondersteunde databronnen voor Tableau Server op Linux. U vindt stuurprogrammalinks en installatie-instructies voor alle ondersteunde connectors op de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers).

**Belangrijk:** U moet het PostgreSQL-stuurprogramma installeren als u de ingebouwde [beheerweergaven](https://help.tableau.com/current/server-linux/nl-nl/adminview.htm) wilt gebruiken. U vindt deze op de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers).

## Stuurprogramma's installeren op een server met meerdere knooppunten

U moet de stuurprogramma's voor uw databronnen installeren op het initiële knooppunt in een Tableau Server-cluster. Als u Tableau Server op meerdere knooppunten installeert, moet u ook stuurprogramma's installeren op elk knooppunt waarop een van de volgende processen wordt uitgevoerd:

- Toepassingsserver (Vizportal)
- Backgrounder
- Data Server
- VizQL Server

## De server stoppen voordat u stuurprogramma's bijwerkt

Wanneer u een stuurprogramma bijwerkt, raden wij u aan Tableau Server te stoppen voordat u de nieuwe versie van het stuurprogramma installeert en de oude verwijdert. Dit is mogelijk niet voor alle stuurprogramma's vereist, maar het stoppen van de server zorgt ervoor dat alle verbindingen het bijgewerkte stuurprogramma zonder conflicten gebruiken.