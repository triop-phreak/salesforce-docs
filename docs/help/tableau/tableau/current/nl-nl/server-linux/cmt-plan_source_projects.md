---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2e5604b73535166d145564bb0f1e9071e94773f8e1823554d1f44ae905c7057
title: "Migratieplannen: Bronprojecten"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cmt-plan_source_projects.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_source_projects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 62d1d6a14a1af042d03493e8aa485a69215d156d7219df1c86288645f38f53a8
description: Select source projects that determine which content is available to migrate in a plan.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Migratieplannen: Bronprojecten

De volgende stap voor het maken van een migratieplan in de Content Migration Tool van Tableau is het selecteren van de bronprojecten. Bronprojecten zijn de projecten waaruit de werkmappen en gepubliceerde databronnen worden gemigreerd. De projecten die u kiest, bepalen welke werkmappen beschikbaar zijn om te migreren in de volgende stap van het migratieplan.

## Stap 1: Het bronproject selecteren

Er zijn twee opties voor het selecteren van bronprojecten: All Projects en Specific Projects:

![Interface voor het selecteren van alle projecten voor migratie met een vernieuwingsoptie.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-source-proj-select-all.png)

Met de optie All Projects selecteert u alle projecten van de bronsite die u hebt opgegeven in de stap Servers. Met de optie Specific Projects kunt u specifieke projecten van de bronsite selecteren.

**Opmerking:** Bronprojecten moeten werkmappen of databronnen bevatten. Content Migration Tool zal geen lege projecten migreren.

![Interface voor projectselectie met opties om specifieke projecten te selecteren voor migratie.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-source-proj-select-specific.png)

U kunt elk project afzonderlijk selecteren of de knop Select All gebruiken en de selecties wissen voor de projecten die u niet wilt opnemen. Als u tijdens deze stap wijzigingen aanbrengt op de bronsite, kunt u de knop Refresh gebruiken om de projectenlijst bij te werken.

![Een knop met het label 'Vernieuwen'.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-source-proj-refresh.png)

## Stap 2: Projectopties selecteren

Nadat de bronprojecten zijn geselecteerd, selecteert u welke projectopties u wilt toepassen voor de bestemmingslocatie. Er zijn opties om projecten te maken die niet bestaan, naast het kopiëren van projectmachtigingen en eigendom van de bronlocatie. Als u nieuw inhoudseigendom wilt toewijzen op basis van gebruikerstoewijzingen, selecteert u Gebruikerstoewijzingen toewijzen.

![Optiemenu voor het maken van projecten en het toewijzen van gebruikers in een migratieproject.](/tableau/current/nl-nl/server-linux/nl-nl/Img/cmt-plan-source-proj-options.png)

- Bestemmingsprojecten maken: Maak automatisch projecten die niet bestaan op de bestemmingslocatie. Content Migration Tool zal geen bestemmingsprojecten maken als het bronproject leeg is of als er geen werkmappen of databronnen zijn geselecteerd. Pogingen om naar een niet-bestaand project te migreren, resulteren standaard in een mislukte migratie.
- Projectmachtigingen kopiëren: Kopieer de bronprojectmachtigingen zo nauwkeurig mogelijk.
- Projecteigenaar kopiëren: Kopieer de projecteigendomsinstellingen van de bronlocatie om de projecteigenaar toe te wijzen.
- Gebruikerstoewijzingen toewijzen: Wijs gebruikerstoewijzingen toe om inhoudseigendom van projecten op de bestemmingslocatie toe te wijzen. Inhoudseigendom wordt niet toegepast als het bestemmingsproject al bestaat. Zie [Migratieplannen: Machtigingen en eigendom](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_users.htm) voor meer informatie.

## Stap 3: Doorgaan met de volgende stap

Nadat u de bronprojecten hebt geselecteerd, klikt u op Next om door te gaan naar het onderdeel [Migratieplannen: Werkmappen](https://help.tableau.com/current/server-linux/nl-nl/cmt-plan_workbooks.htm) van de planningsfase. Als u werkmappen migreert tussen twee projecten op dezelfde Tableau-site, kiest u het bestemmingsproject in de volgende sectie.

## Wie kan dit doen?

Tableau-sitegebruiker met een Explorer-rol of hoger. Als u inhoud wilt migreren, moeten de opties **Weergave** en **Een kopie downloaden/opslaan** beschikbaar zijn voor werkmappen op de bronsite en **Weergave** en **Publiceren** voor doelprojecten op de bestemmingssite. Zie [Machtigingen](https://help.tableau.com/current/server-linux/nl-nl/permissions.htm) voor meer informatie.