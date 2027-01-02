---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78622aa195ba5d2d7648b720f49d52dde40269ae604eafad4fc73cdb4002cded
title: Geschiedenis van datakwaliteitswaarschuwingen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/online/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/v0.0/online/nl-nl/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2edb84ed48a75cf81c1a268a43950ad3a751a7d14ffcfac03b43df69a7c3b327
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Geschiedenis van datakwaliteitswaarschuwingen

Wanneer Tableau Catalog is ingeschakeld in uw omgeving, kunnen sitebeheerders zien hoe datakwaliteitswaarschuwingen op de site worden gebruikt met de vooraf gebouwde beheerweergave Geschiedenis van datakwaliteitswaarschuwingen.

Zie 'Over Tableau Catalog' in de Help van [Tableau Server](https://help.tableau.com/current/server/nl-nl/dm_catalog_overview.htm) of [Tableau Cloud](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie over Tableau Catalog, onderdeel van Databeheer.

Selecteer op de pagina Sitestatus het dashboard Geschiedenis van datakwaliteitswaarschuwingen:

![Beheerweergave Geschiedenis van datakwaliteitswaarschuwingen](/tableau/next/nl-nl/online/nl-nl/Img/dm_dqw_admin_view0.png)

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

![Dashboard met de geschiedenis van meldingen over de datakwaliteit, dat de hoeveelheid actieve en gewijzigde meldingen over de datakwaliteit in de loop van de tijd weergeeft](/tableau/next/nl-nl/online/nl-nl/Img/dm_dqw_admin_view.png)

De cijfers op de Dag-as vertegenwoordigen de datum binnen het tijdsbereik. Als het vandaag bijvoorbeeld 18 november is en u filtert op de afgelopen zeven dagen, wordt op de Dag-as 12-18 weergegeven.

Er zijn meer filters beschikbaar als u op het filterpictogram in de rechterbovenhoek klikt: filteren op tijdsbereik en op inhoudstype.

### Op tijdsbereik filteren

Het maximale tijdsbereik dat u kunt configureren is de afgelopen 30 dagen.

![Een filtermenu waarmee u een tijdsbereik kunt selecteren](/tableau/next/nl-nl/online/nl-nl/Img/dm_dqw_admin_view_filter_time.png)

### Filteren op inhoudstype

U kunt alle datakwaliteitswaarschuwingen op uw site bekijken, of u kunt filteren om waarschuwingen te zien voor specifieke assettypen, zoals databronnen of tabellen:

![Een filtermenu met opties voor tijdsbereik en inhoudstype](/tableau/next/nl-nl/online/nl-nl/Img/dm_dqw_admin_view_filter_type.png)

## Wie kan dit doen?

Om een datakwaliteitswaarschuwing in te stellen, moet u server- of sitebeheerder zijn.