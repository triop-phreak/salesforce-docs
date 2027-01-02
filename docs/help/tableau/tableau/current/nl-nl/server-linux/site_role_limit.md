---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53aa24bae3152a3cd0e79e6e2b3ade027ff731b5da12f64481fe9fff2b6caf1a
title: Limieten voor siterollen beheren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/site_role_limit.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/site_role_limit.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eca583b9624e2b9a88d60daadd48898e82489e335d53bda2008d14fb9a6ec5cb
description: Set maximum license limits per site role on a Tableau Server site.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Limieten voor siterollen beheren

Serverbeheerders kunnen limieten voor siterollen maken om een maximumaantal licenties van elk type (Creator, Explorer of Viewer) in te stellen dat op een bepaalde site kan worden gebruikt. Nadat een serverbeheerder een limiet voor siterollen heeft ingesteld, kunnen sitebeheerders gebruikers toevoegen (waardoor automatisch licenties worden verbruikt) tot aan die limiet voor siterollen. Als een gebruiker lid is van meerdere sites op de server, dan telt die gebruiker mee voor de limiet voor rollen van elke site, maar wordt er slechts één licentie verbruikt (die overeenkomt met de hoogste siterol die is toegewezen op de server). Serverbeheerders tellen niet mee voor de limieten voor siterollen.

Zie Rolgebaseerde licentiëring in [Licentieverleningsoverzicht](https://help.tableau.com/current/server-linux/nl-nl/license_server_overview.htm#userbased-licenses) in de Help bij Tableau Server voor meer informatie over de mogelijkheden van elke siterol. Zie [Referentie site-instellingen](https://help.tableau.com/current/server-linux/nl-nl/sites_add.htm) voor informatie voor serverbeheerders over het instellen van limieten voor siterollen.

## Limieten voor rollen op een site maken

Voordat u sitebeheerders in staat stelt hun gebruikers te beheren, kunt u Serverlicenties weergeven raadplegen om te bepalen hoe u licenties aan de server toewijst, of Capaciteit toevoegen voor nieuwe gebruikers aan de server.

Serverbeheerders kunnen limieten voor siterollen configureren via de pagina Instellingen in de webgebruikersinterface of via de [REST API.](https://help.tableau.com/current/server-linux/nl-nl/%3Chttps://help.tableau.com/v2020.1/api/rest_api/en-us/REST/rest_api_whats_new.htm#whats-new-rest-api-37-for-tableau-server-20201-and-tableau- online>)

Om een limiet voor siterollen in te stellen op een site:

1. Ga naar het tabblad Algemeen van de pagina Instellingen voor uw site.
    - Als u één site hebt, klikt u op de navigatie aan de zijkant op Instellingen en Algemeen.
    - Als u meerdere sites hebt, selecteert u de site die u wilt configureren en klikt u op Instellingen en Algemeen.
2. Geef onder Gebruikers beheren aan dat server- en sitebeheerders gebruikers kunnen toevoegen en verwijderen.
3. Onder Het aantal gebruikers beperken tot: selecteert u een limiet voor de siterollen
4. Stel een limiet in voor Creators, Explorers en Viewers.
5. Klik op Opslaan.

Serverbeheerders kunnen limieten voor siterollen instellen binnen de volgende beperkingen:

- Een limiet voor siterollen kan niet groter zijn dan het aantal licenties van dat type dat op de server is geactiveerd
- Een limiet voor siterollen kan niet lager zijn dan het aantal gebruikers met die siterol dat al aanwezig is voor die site.
- Als er voor een bepaald licentietype een limiet is ingesteld, moet er voor elk licentietype een limiet worden ingesteld.
- Als de limiet voor een rol leeg wordt gelaten, wordt de limiet van de serverlicentie gebruikt.

## Wanneer de limieten voor siterollen worden bereikt

Als een gebruiker als Explorer aan een site wordt toegevoegd, wordt er een Explorer-licentie gebruikt, tenzij de site de limiet voor de rol Explorer heeft bereikt. Wanneer dit gebeurt, kunnen er verschillende dingen gebeuren:

- Als er licenties op een hoger niveau beschikbaar zijn, wordt de gebruiker aan de site toegevoegd als Explorer, maar wordt hiervoor een Creator-licentie gebruikt.
- Als er geen licenties op een hoger niveau beschikbaar zijn, wordt de gebruiker aan de site toegevoegd als een Niet-gelicentieerde gebruiker.

Limieten voor siterollen kunnen worden beïnvloed door gebruikers die licenties gebruiken die afwijken van de siterollen die aan hen zijn toegewezen (bijvoorbeeld Viewers die Explorer-licenties gebruiken). In dit geval kunnen beheerders de licenties van die gebruikers intrekken en vervolgens de quota van de siterol bijwerken. Zie [Problemen met licentieverlening oplossen](https://help.tableau.com/current/server-linux/nl-nl/unlicensed.htm) voor meer informatie over het oplossen van problemen met licentieverlening.