---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6a298203b1bc496123e4b8ae2eae4978f4a4f3f7475496751369905a795919ac
title: Databasestuurprogramma's
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/dbdriver.md
canonical_url: https://help.tableau.com/current/server/nl-nl/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c8113eea05f59ff9b5019c22f8bbda6be86993642e03be35c65204033096e3f
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Databasestuurprogramma's

Tableau-connectors vereisen een stuurprogramma om met de database te communiceren. Voordat u verbinding kunt maken met databronnen van Tableau Server, moet u stuurprogramma's installeren voor de databronnen waarmee u verbinding wilt maken. U vindt stuurprogrammalinks en installatie-instructies voor alle ondersteunde connectors op de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers).

**Belangrijk:** Vanaf versie 2023.1.0 moet u het PostgreSQL-stuurprogramma installeren als u de [beheerweergave](https://help.tableau.com/current/server/nl-nl/adminview.htm) wilt gebruiken. U vindt deze op de pagina [Stuurprogramma's downloaden](https://www.tableau.com/nl-nl/support/drivers).

## Stuurprogramma's installeren op een server met meerdere knooppunten

U moet de stuurprogramma's voor uw databronnen installeren op het initiële knooppunt in een Tableau Server-cluster. Als u Tableau Server op meerdere knooppunten installeert, moet u ook stuurprogramma's installeren op elk knooppunt waarop een van de volgende processen wordt uitgevoerd:

- Toepassingsserver (Vizportal)
- Backgrounder
- Data Server
- VizQL Server

## De server stoppen voordat u stuurprogramma's bijwerkt

Wanneer u een stuurprogramma bijwerkt, raden wij u aan Tableau Server te stoppen voordat u de nieuwe versie van het stuurprogramma installeert en de oude verwijdert. Dit is mogelijk niet voor alle stuurprogramma's vereist, maar het stoppen van de server zorgt ervoor dat alle verbindingen het bijgewerkte stuurprogramma zonder conflicten gebruiken.