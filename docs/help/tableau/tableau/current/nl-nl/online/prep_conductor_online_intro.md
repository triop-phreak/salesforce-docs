---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 129cbf3902231536b95fe5aa9148f3d334eb4d2508de22d7f40644c9c93e9fe5
title: Tableau Prep Conductor
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/nl-nl/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8993f0bc231249f935e8942020a2206e0e7078d9fc8f8bc5a12e0eddbb84891c
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Prep Conductor

Met Tableau Prep Conductor kunt u de plannings- en trackingfunctionaliteit benutten die beschikbaar is in Tableau Cloud om uw flows automatisch uit te voeren en de flowuitvoer bij te werken. Tableau Prep Conductor is onderdeel van Databeheer en moet zijn ingeschakeld om de uitvoering van uw flows te plannen.

**Opmerking**: de Databeheer is alleen vereist als u van plan bent om flows volgens een planning uit te voeren of als u e-mailmeldingen instelt. U hebt de Databeheer\-licentie niet nodig om flows te publiceren en deze handmatig op het web uit te voeren. Als Creator kunt u ook rechtstreeks op uw server flows maken en bewerken. Zie [Tableau Prep op het web](https://help.tableau.com/current/online/nl-nl/prep_web_auth.htm) voor meer informatie over het schrijven van flows op het web.

Flows die in Tableau Prep Builder zijn gemaakt, moeten worden gepubliceerd naar Tableau Cloud voordat deze kunnen worden gepland. Het publiceren van flows is vergelijkbaar met het publiceren van databronnen en werkmappen. U kunt bestanden in de flow inpakken of een directe verbinding met databronnen opgeven om de flowinvoer bij te werken wanneer de data veranderen. Als uw flow verbinding maakt met databases, geeft u het verificatietype op en stelt u referenties in om toegang te krijgen tot de data.

U kunt een flow ook publiceren om deze met anderen te delen of om deze verder te bewerken op het web. Publiceer bijvoorbeeld een onvolledige flow naar Tableau Cloud en open de flow vervolgens op het web in de bewerkingsmodus om er verder aan te werken. U kunt ook een flow maken met alleen invoerstappen (die correct zijn geconfigureerd) en deze delen met collega's. Zij kunnen de flow vervolgens downloaden naar hun computer en hun eigen flows maken en publiceren.

Als u flows wilt uitvoeren, moeten er uitvoerstappen in zijn opgenomen en mogen ze geen fouten of incompatibele functies bevatten. Zie [Een flow publiceren op Tableau Server of Tableau Cloud](https://help.tableau.com/current/prep/nl-nl/prep_conductor_publish_flow.htm) voor meer informatie over het publiceren van een flow. Zie [Versiecompatibiliteit met Tableau Prep](https://help.tableau.com/current/prep/nl-nl/prep_conductor_compatibility.htm) voor meer informatie over incompatibiliteit.

In de volgende tabel staan de flowbeheerfuncties die beschikbaar zijn met en zonder de Databeheer en Tableau Prep Conductor ingeschakeld.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Databeheer</span> met Tableau Prep Conductor ingeschakeld</th><th>Geen <span class="mc-variable Variables.DM_sku variable">Databeheer</span></th></tr><tr><td><ul><li><p>Bekijk en controleer de flowdetails, waaronder recente activiteit in de pagina's met <span class="uicontrol">inhoud</span>.</p></li><li>Bewerk uw flow (vanaf versie 2020.4).</li><li><p>Bekijk de resultaten van de flowuitvoeringen en eventuele fouten op het tabblad <span class="uicontrol">Uitvoeringsgeschiedenis</span>.</p></li><li><p>Gebruik <span class="uicontrol">Beheerweergaven</span> om de server- en siteactiviteit te bewaken, waaronder een nieuw overzicht waarin de geschiedenis van de flowprestaties wordt bijgehouden.</p></li><li><p>Flows uitvoeren met de REST-API</p></li><li><p>Bekijk gedetailleerde waarschuwingen voor mislukte flowuitvoeringen.</p></li><li><p>Stel e-mailmeldingen in om e-mails naar floweigenaren te sturen waarin ze worden gemeld wanneer de flow niet is uitgevoerd en waarom.</p><p>Zie <a href="https://help.tableau.com/current/online/nl-nl/prep_conductor_monitor_flow.htm">Status en prestaties van de flow bewaken</a> voor meer informatie over het instellen van waarschuwingen.</p></li></ul></td><td><ul><li><p>Bekijk de details van uw flow, waaronder recente activiteit in de pagina's met <span class="uicontrol">inhoud</span>.</p></li><li><p>Bewerk uw flow (vanaf versie 2020.4).</p></li><li><p>Bekijk en bewerk uw verbindingen op het tabblad <span class="uicontrol">Verbindingen</span>.</p></li></ul></td></tr></tbody></table>

## Tableau Prep Conductor inschakelen in Tableau Cloud

Na aankoop en licentiëring van Databeheer moet u Prep Conductor inschakelen in Tableau Cloud. Zie [](https://help.tableau.com/current/online/nl-nl/prep_conductor_configure_online)[Tableau Prep Conductor inschakelen op uw Tableau Cloud-site](https://help.tableau.com/current/online/nl-nl/prep_conductor_configure_online.htm) en [Licentie voor Databeheer](https://help.tableau.com/current/online/nl-nl/dm_license.htm) voor meer informatie.

## Andere artikelen in deze sectie