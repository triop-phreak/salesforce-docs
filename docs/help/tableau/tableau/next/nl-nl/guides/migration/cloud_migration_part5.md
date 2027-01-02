---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c32cf717f6283d8a5ab19884ed8beaa18c6059e3096f483646a7a1d9762f0607
title: Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/v0.0/guides/migration/nl-nl/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e56aa679971c82d1b4ba80daf776ff0e2a14b8a8114c745df25ebde714d69aa
description: U bekijkt de Gids voor handmatige migratie naar Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers

U bekijkt de [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm). In deze gids wordt beschreven hoe u Tableau Server-implementaties met minder dan 100 gebruikers handmatig naar Tableau Cloud kunt migreren.

Nu u uw databronnen, werkmappen en Prep-flows aan Tableau Cloud hebt toegevoegd, bent u klaar om uw gebruikers toe te voegen. Voordat we dat doen, is het belangrijk om te begrijpen hoe Tableau bepaalt wie toegang heeft tot welke data. Met Tableau Cloud kunt u bepalen wie toegang heeft tot inhoud en kunt u de datatoegang binnen een databron beperken.

We zullen tools voor toegang tot inhoud gebruiken om te beperken wie toegang heeft tot een inhoudsitem en zullen beveiligingshulpmiddelen op rijniveau gebruiken om de data te beperken die een gebruiker binnen een databron kan zien.

## Toegang tot inhoud

Projecten, geneste projecten en individuele inhoudsitems zijn allemaal onderworpen aan machtigingsregels. U kunt zien hoe deze regels worden gebruikt in uw Tableau Server-omgeving en ze vervolgens opnieuw maken in Tableau Cloud. Zie [Machtigingen](https://help.tableau.com/current/online/nl-nl/permissions.htm).

## Beveiliging op rijniveau

Als u databronnen of werkmappen hebt met beveiliging op rijniveau, moeten uw beveiligingsmachtigingen en berekeningen op rijniveau worden bijgewerkt voor Tableau Cloud, omdat gebruikers- en groepsnamen tijdens een conversie kunnen veranderen. Zie [Toegang beperken op datarijniveau](https://help.tableau.com/current/pro/desktop/nl-nl/publish_userfilters.htm) en [Een databeleid maken voor beveiliging op rijniveau](https://help.tableau.com/current/online/nl-nl/dm_vconn_create_rlspolicy.htm).

## Migratieworkflow

Deze gids is opgebouwd volgens een stapsgewijs proces voor het migreren naar Tableau Cloud:

1. [De migratie plannen](https://help.tableau.com/v0.0/guides/migration/nl-nl/cloud_migration_part1.htm)
2. [Een Tableau Cloud-site maken en configureren](https://help.tableau.com/v0.0/guides/migration/nl-nl/cloud_migration_part2.htm)
3. [Virtuele verbindingen migreren](https://help.tableau.com/v0.0/guides/migration/nl-nl/cloud_migration_part2-5.htm)
4. [Databronnen, werkmappen en Prep-flows naar Tableau Cloud migreren](https://help.tableau.com/v0.0/guides/migration/nl-nl/cloud_migration_part3.htm)
5. [Vernieuwingsschema's opnieuw maken voor Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/nl-nl/cloud_migration_part4.htm)
6. **U bent hier**: Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers
7. [Resterende gebruikers toevoegen aan Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/nl-nl/cloud_migration_part6.htm)
8. [Checklist voor migratie van eindgebruikers](https://help.tableau.com/v0.0/guides/migration/nl-nl/cloud_migration_part7.htm)