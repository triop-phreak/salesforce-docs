---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ab5215d913aef270f74a946e5095c8041d2e5cc06bfda5d2d765758186b0885
title: De standaardstartpagina voor alle gebruikers instellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/maintenance_startpg.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/maintenance_startpg.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf1578769fec13e5cfb4622b545b1c2da4409229161d1611a9f90ec43489cf36
description: Set the default start page for all users on a Tableau Cloud site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# De standaardstartpagina voor alle gebruikers instellen

Als u een nieuwe implementatie toepast waarin uw gebruikers zich op de Tableau Server\-webauthoringomgeving aanmelden, worden ze naar de startpagina geleid. Hier zien ze een welkomstbanner op basis van hun rol. Op de startpagina worden ook recente weergaven, favorieten en de meest bekeken inhoud van de site weergegeven. Als serverbeheerder kunt u de standaardlandingspagina van gebruikers op server- en siteniveau wijzigen. Zo kunt u bijvoorbeeld alle werkmappen weergeven. Wanneer de gebruiker zich vervolgens aanmeldt, ziet de gebruiker de werkmappen waartoe hij of zij toegang heeft.

### De standaardstartpagina voor alle gebruikers instellen

1. Stel de pagina of gefilterde weergave in die u wilt laten weergeven als standaardpagina voor gebruikers die zich bij de site aanmelden.
2. Selecteer uw profielpictogram in de rechterbovenhoek van de pagina.
3. Zo stelt u de startpagina in voor:
    
    - Alle gebruikers op een site: klik op Instellen als startpagina en Voor gebruikers op deze site.
    - Alle gebruikers op de server: klik op Instellen als startpagina en Voor alle servergebruikers.
    
    ![Menu om de startpagina voor alle servergebruikers in te stellen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/maintenance_set_defaultpg.png)

## Door de gebruiker ingestelde startpagina's en hiërarchie

Gebruikers kunnen hun eigen startpagina's instellen via hun profielpictogram en kunnen hun startpagina's opnieuw instellen in hun accountinstellingen (zie [Toegang tot uw profiel en accountinstellingen](https://help.tableau.com/current/pro/desktop/nl-nl/help.htm#useracct.htm) – in het Engels).

Als een gebruiker een eigen startpagina instelt, overschrijft dit de startpagina die door de serverbeheerder is ingesteld. De volgende keer dat de gebruiker zich aanmeldt, wordt de startpagina geopend die de gebruiker heeft ingesteld. Als een serverbeheerder een startpagina instelt voor zowel een server als een site, krijgen gebruikers standaard de startpagina te zien die ze zelf hebben ingesteld (indien van toepassing). In het geval dat de gebruikers geen startpagina hebben ingesteld, krijgen ze de startpagina van de site te zien en anders de startpagina van de server. Als de gebruiker en beheerder geen aangepaste startpagina hebben ingesteld, worden gebruikers standaard naar de normale startpagina geleid.