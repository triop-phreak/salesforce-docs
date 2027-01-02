---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2436f7cc4082f8c29db9f5745322c0137ff45fc4361342eaa956c38905d43a32
title: Tableau Prep Conductor
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/prep_publishserver_overview.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/prep_publishserver_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82ebc920d8b2b79a80203ce8313165d197df9f10bffe56a4f598be73dc72986b
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Server.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Data Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Prep Conductor

Met Tableau Prep Conductor kunt u de plannings- en trackingfunctionaliteit benutten die beschikbaar is in Tableau Server om uw flows automatisch uit te voeren en de flowuitvoer bij te werken. Tableau Prep Conductor is onderdeel van Tableau Databeheer die is geïntroduceerd in Tableau Server versie 2019.1 en die moet zijn ingeschakeld om de uitvoering van uw flows te plannen.

Zie [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/nl-nl/server_process_prep_conductor.htm) voor meer informatie over het Tableau Prep Conductor-proces op Tableau Server

**Opmerking**: Vanaf versie 2020.4 is de Databeheer\-licentie vereist om flows volgens een schema uit te voeren en bij het gebruik van REST-API om flows uit te voeren.  
Databeheer hoeft geen flows te publiceren en ook niet handmatig op het web uit te voeren. Als Creator kunt u flows rechtstreeks op uw server maken en bewerken.  

Flows die in Tableau Prep Builder zijn gemaakt, moeten worden gepubliceerd naar Tableau Server voordat deze kunnen worden gepland.

Het publiceren van flows is vergelijkbaar met het publiceren van databronnen en werkmappen met Tableau Desktop. U kunt bestanden in de flow inpakken of een directe verbinding met databronnen opgeven om de flowinvoer bij te werken wanneer de data veranderen. Als uw flow verbinding maakt met databases, geeft u het verificatietype op en stelt u referenties in om toegang te krijgen tot de data.

U kunt een flow ook publiceren om deze met anderen te delen of om deze verder te bewerken op het web. Publiceer bijvoorbeeld een onvolledige flow naar Tableau Server en open de flow vervolgens op het web in de bewerkingsmodus om er verder aan te werken. U kunt ook een flow maken met alleen invoerstappen (die correct zijn geconfigureerd) en deze delen met collega's. Zij kunnen de flow vervolgens downloaden naar hun computer en hun eigen flows maken en publiceren.

Als u flows wilt uitvoeren, moeten er uitvoerstappen in zijn opgenomen en mogen ze geen fouten of incompatibele functies bevatten. Zie [Een flow publiceren op Tableau Server of Tableau Cloud](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm) voor meer informatie over het publiceren van een flow. Zie [Versiecompatibiliteit met Tableau Prep](https://help.tableau.com/current/prep/nl-nl/prep_conductor_compatibility.htm) voor meer informatie over incompatibiliteit.

U kunt de status van uw flows eenvoudig in de gaten houden. Als een flow niet kan worden uitgevoerd vanwege fouten, zoals een berekening die niet geldig is of een verbinding die is mislukt, kunt u de fout direct oplossen in Tableau Server. U kunt de verbinding of de flow bewerken om de fout te verhelpen en deze vervolgens opnieuw publiceren om verder te gaan waar u was gebleven.

In de volgende tabel staan de flowbeheerfuncties die beschikbaar zijn met en zonder de Databeheer en Tableau Prep Conductor ingeschakeld.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Databeheer</span> met Tableau Prep Conductor ingeschakeld</th><th>Geen <span class="mc-variable Variables.DM_sku variable">Databeheer</span></th></tr><tr><td><ul><li><p>Bekijk en controleer de flowdetails, waaronder recente activiteit in de pagina's met <span class="uicontrol">inhoud</span>.</p></li><li><p>Bewerk uw flow (vanaf versie 2020.4).</p></li><li><p>Bekijk de resultaten van de flowuitvoeringen en eventuele fouten op het tabblad <span class="uicontrol">Uitvoeringsgeschiedenis</span>.</p></li><li><p>Gebruik <span class="uicontrol">Beheerweergaven</span> om de server- en siteactiviteit te bewaken, waaronder een nieuw overzicht waarin de geschiedenis van de flowprestaties wordt bijgehouden.</p></li><li><p>Voer de flows uit met de REST-API.</p></li><li><p>Bekijk gedetailleerde waarschuwingen voor mislukte flowuitvoeringen.</p></li><li><p>Stel e-mailmeldingen in om e-mails naar floweigenaren te sturen waarin ze worden gemeld wanneer de flow niet is uitgevoerd en waarom.</p><p>Zie <a href="https://help.tableau.com/current/server/nl-nl/prep_conductor_monitor_flow.htm">Status en prestaties van de flow bewaken</a> voor meer informatie over het instellen van waarschuwingen.</p></li></ul></td><td><ul><li><p>Bekijk de details van uw flow, waaronder recente activiteit in de pagina's met <span class="uicontrol">inhoud</span>.</p></li><li><p>Bewerk uw flow (vanaf versie 2020.4).</p></li><li><p>Bekijk en bewerk uw verbindingen op het tabblad <span class="uicontrol">Verbindingen</span>.</p></li></ul></td></tr></tbody></table>

## Tableau Prep Conductor inschakelen op Tableau Server

Voordat u flows naar uw Tableau Server kunt publiceren, moet u een aantal instellingen op server- en siteniveau configureren of verifiëren om uw Tableau Server voor te bereiden op het publiceren, plannen en bewaken van flows.

Bekijk de volgende onderwerpen om Tableau Prep Conductor-licenties te begrijpen en te leren hoe u Tableau Prep Conductor inschakelt:

- [Tableau Prep Conductor inschakelen en configureren op Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/prep_conductor_config_server_overview.htm): Dit onderwerp bevat stapsgewijze instructies voor het inschakelen en configureren van Tableau Prep Conductor en het voorbereiden van uw Tableau Server voor het publiceren, plannen, beheren en onderhouden van flows.
- [Licentie voor Databeheer](https://help.tableau.com/current/server-linux/nl-nl/dm_license.htm)

## Andere artikelen in deze sectie