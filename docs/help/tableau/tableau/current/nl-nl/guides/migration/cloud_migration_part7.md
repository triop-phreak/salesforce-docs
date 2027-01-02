---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a53d7b00ed27b8a992239af1f8f2eb94e3ff11b878b941f1fd90b1398a945c60
title: Checklist voor migratie van eindgebruikers
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56fa80fe40e5cb43ce3a28723147ffa5e010426d3305d5187e2e9b07875518b5
description: U bekijkt de Gids voor handmatige migratie naar Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Checklist voor migratie van eindgebruikers

U bekijkt de [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm). In deze gids wordt beschreven hoe u Tableau Server-implementaties met minder dan 100 gebruikers handmatig naar Tableau Cloud kunt migreren.

Welkom bij Tableau Cloud!

U bent hier omdat uw Tableau-beheerder onlangs uw Tableau Server-omgeving heeft gemigreerd naar [Tableau Cloud](https://online.tableau.com/), het volledig beheerde analyseplatform van Tableau.

Als onderdeel van uw migratie hebben de volgende taken een paar minuten van uw tijd nodig om ervoor te zorgen dat de overgang naar Tableau Cloud soepel verloopt. Als u een van de onderstaande functies op Tableau Server gebruikte, moeten deze opnieuw worden aangemaakt in Tableau Cloud. Bekijk deze lijst om te begrijpen welke functies opnieuw moeten worden aangemaakt en volg de aangegeven stappen.

Werk samen met uw Tableau-beheerder om toegang te krijgen tot zowel Tableau Server als Tableau Cloud terwijl u deze items migreert.

- **URL-acties**: u moet URL-acties bijwerken die afkomstig zijn van Tableau Server, zodat ze naar Tableau Cloud-URL's verwijzen, of u kunt bijgewerkte veldvariabelen gebruiken. Zie [URL-acties](https://help.tableau.com/current/pro/desktop/nl-nl/actions_url.htm).
- **Abonnementen**: u moet zich opnieuw abonneren op weergaven, werkmappen en flows op de Tableau Cloud-site. Zie [Een abonnement voor een weergave of werkmap maken](https://help.tableau.com/current/online/nl-nl/subscribe_user.htm).
- **Aangepaste weergaven**: een aangepaste weergave is een kopie van een weergave waarop uw selecties en filters zijn toegepast. U moet aangepaste weergaven opnieuw toepassen op uw Tableau Cloud-site. Zie [Aangepaste weergaven gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/customview.htm).
- **Beveiliging op rijniveau**: gebruikers- en groepsnamen kunnen tijdens een migratie veranderen. Als u groeps- en gebruikersnamen hebt gebruikt in beveiligingsoplossingen op rijniveau binnen het databeleid, de databronnen of de werkmappen van Tableau, moeten deze na een migratie worden bijgewerkt.
- **Data opvragen-lenzen**: u moet Data opvragen-lenzen opnieuw configureren in Tableau Cloud. Zie [Concrete lenzen maken voor Data opvragen voor specifieke doelgroepen](https://help.tableau.com/current/pro/desktop/nl-nl/ask_data_lenses.htm).
- **Favorieten**: u moet uw favorieten opnieuw maken. U kunt elk type inhoud aan uw favorieten toevoegen, behalve ingesloten databronnen. Zie [Favorieten markeren](https://help.tableau.com/current/pro/desktop/nl-nl/favorites.htm).
- **Verzamelingen**: verzamelingen moeten opnieuw worden gemaakt door gebruikers in Tableau Cloud.
- **Gebruikersaccountinstellingen**: werk uw e-mailinstellingen en gebruikersinterface-opties bij. Zie [Uw accountinstellingen beheren](https://help.tableau.com/current/pro/desktop/nl-nl/useracct.htm).
- **Opgeslagen referenties voor databronnen**: u moet alle databronnen en flows bijwerken die eerder uw opgeslagen referenties bevatten. Zie [Opgeslagen referenties voor dataverbindingen beheren](https://help.tableau.com/current/pro/desktop/nl-nl/manage_stored_credentials.htm).
- **Webhooks**: u moet webhooks opnieuw maken in Tableau Cloud. Zie [Tableau-webhooks](https://help.tableau.com/current/developer/webhooks/nl-nl/index.html).
- **Oplossingen insluiten**: als Tableau Server-weergaven in andere toepassingen zijn ingesloten, moeten die oplossingen worden bijgewerkt om Tableau Cloud-configuraties te kunnen gebruiken. Dit omvat, maar is niet beperkt tot, de URL van het inhoudsitem, hoe de webpagina met de items communiceert en verificatie van de visualisatie.
- **Dashboarduitbreidingen**: afhankelijk van de gebruikscase moeten dashboarduitbreidingen mogelijk worden aangepast aan de nieuwe Tableau Cloud-omgeving. Zie [Dashboarduitbreidingen](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard_extensions.htm). Het kan zijn dat uw Tableau-beheerder [ondersteuning voor dashboarduitbreidingen moet instellen op uw Cloud-site](https://help.tableau.com/current/online/nl-nl/dashboard_extensions_server.htm).
- **Databeheer**: als uw organisatie over databeheermogelijkheden beschikt (door eerder aangeschaft Tableau Data Management of door de aankoop van Tableau Enterprise), moet u datakwaliteitswaarschuwingen en veldbeschrijvingen bijwerken. Zie [Virtuele verbindingen en databeleid](https://help.tableau.com/current/online/nl-nl/dm_vconn_overview.htm).

## Migratieworkflow

Deze gids is opgebouwd volgens een stapsgewijs proces voor het migreren naar Tableau Cloud:

1. [De migratie plannen](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part1.htm)
2. [Een Tableau Cloud-site maken en configureren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2.htm)
3. [Virtuele verbindingen migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part2-5.htm)
4. [Databronnen, werkmappen en Prep-flows naar Tableau Cloud migreren](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part3.htm)
5. [Vernieuwingsschema's opnieuw maken voor Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part4.htm)
6. [Machtiging en toegang tot inhoud configureren voor gemigreerde gebruikers](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part5.htm)
7. [Resterende gebruikers toevoegen aan Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/cloud_migration_part6.htm)
8. **U bent hier**: Checklist voor migratie van gebruikers