---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77d15c8d15bbb7911c4d388dbc3af3f93a15c1398d7e0db81e419e42e8f2e446
title: Geschiedenis van datakwaliteitswaarschuwingen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c1eb936afd7708397bb9ff9d305db85e9107b3fd3bd9b6a443bf0a4514fa718
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Geschiedenis van datakwaliteitswaarschuwingen

Wanneer Tableau Catalog is ingeschakeld in uw omgeving, kunnen sitebeheerders zien hoe datakwaliteitswaarschuwingen op de site worden gebruikt met de vooraf gebouwde beheerweergave Geschiedenis van datakwaliteitswaarschuwingen.

Zie 'Over Tableau Catalog' in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie over Tableau Catalog, onderdeel van Databeheer.

Selecteer op de pagina Sitestatus het dashboard Geschiedenis van datakwaliteitswaarschuwingen:

![Beheerweergave Geschiedenis van datakwaliteitswaarschuwingen](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_dqw_admin_view0.png)

Het dashboard toont hoeveel datakwaliteitswaarschuwingen gedurende een bepaalde periode actief zijn. Het laat ook zien hoeveel waarschuwingen er in diezelfde periode zijn gewijzigd (aangemaakt, bijgewerkt en verwijderd).

## Gegevens van waarschuwingen bekijken

Onder de lijndiagrammen vindt u de details van de waarschuwingen voor de datakwaliteit, waaronder:

- **Datum en tijd:** wanneer de waarschuwing is aangemaakt of voor het laatst is gewijzigd.
- **Inhoudstype**: het type asset waarvoor de waarschuwing is ingesteld, zoals een database, tabel of databron.
- **Inhoudsnaam**: naam van de asset waarvoor de waarschuwing is ingesteld.
- **Veranderd door**: naam van de persoon die de waarschuwing heeft gemaakt of voor het laatst heeft gewijzigd.
- **Status**: of de waarschuwing actief of inactief is.
- **Type**: het waarschuwingstype kan Verouderde data, Waarschuwing, Verouderd, Gevoelige data of In onderhoud zijn.
- **Zichtbaarheid**: de waarschuwing kan worden geconfigureerd voor normale (standaard) of hoge zichtbaarheid.
- **Bericht**: het bericht dat de maker van de waarschuwing heeft geschreven voor gebruikers wanneer ze de details van de waarschuwing bekijken.

## Waarschuwingsgeschiedenis filteren

Wanneer u de geschiedenis van de datakwaliteitswaarschuwingen bekijkt, kunt u op een markering in de weergave klikken om de details onder de weergave te filteren.

![Dashboard met de geschiedenis van meldingen over de datakwaliteit, dat de hoeveelheid actieve en gewijzigde meldingen over de datakwaliteit in de loop van de tijd weergeeft](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_dqw_admin_view.png)

De cijfers op de Dag-as vertegenwoordigen de datum binnen het tijdsbereik. Als het vandaag bijvoorbeeld 18 november is en u filtert op de afgelopen zeven dagen, wordt op de Dag-as 12-18 weergegeven.

Er zijn meer filters beschikbaar als u op het filterpictogram in de rechterbovenhoek klikt: filteren op tijdsbereik en op inhoudstype.

### Op tijdsbereik filteren

U kunt het tijdsbereik van jaren tot minuten configureren.

![Een filtermenu waarmee u een tijdsbereik kunt selecteren](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_dqw_admin_view_filter_time.png)

### Filteren op inhoudstype

U kunt alle datakwaliteitswaarschuwingen op uw site bekijken, of u kunt filteren om waarschuwingen te zien voor specifieke assettypen, zoals databronnen of tabellen:

![Een filtermenu met opties voor tijdsbereik en inhoudstype](/tableau/current/nl-nl/server-linux/nl-nl/Img/dm_dqw_admin_view_filter_type.png)

## Toegang tot data over geschiedenis van datakwaliteitswaarschuwingen

Naast het gebruik van de beheerweergave Geschiedenis van datakwaliteitswaarschuwingen, hebt u ook toegang tot de geschiedenis van datakwaliteitswaarschuwingen in de PostgreSQL-database 'Werkgroep' van de Tableau Server-opslagplaats. Voordat u toegang krijgt tot deze data, moet u [toegang tot de Tableau Server-opslagplaats inschakelen](https://help.tableau.com/current/server/nl-nl/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository).

Zie [Over het Tableau-datawoordenboek](https://help.tableau.com/current/server/nl-nl/data_dictionary.htm) voor een link om het nieuwste datawoordenboek te openen. Hier kunt u naar deze tabellen zoeken met de geschiedenis van datakwaliteitswaarschuwingen:

- historical\_events
- historical\_event\_types
- hist\_data\_quality\_indicators
- data\_quality\_indicators

## Wie kan dit doen?

Om een datakwaliteitswaarschuwing in te stellen, moet u server- of sitebeheerder zijn.