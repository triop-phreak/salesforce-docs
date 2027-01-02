---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9a0f92e855971015b4d9b5edd5e418981e1d9f690b7a81e64fdf040f836e25b
title: Einstein Discovery-voorspellingen integreren in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/einstein_discovery_predictions.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/einstein_discovery_predictions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47f6c697ecfff5ebb64e0b7e9bc53906223195ac7da6728e0992bc9c802aa376
description: Integrate Einstein Discovery predictions into Tableau views via calculated fields and extensions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Einstein Discovery-voorspellingen integreren in Tableau

Toon dynamische voorspellingen van Einstein Discovery in uw Tableau-weergaven en -dashboards. In Tableau 2021.1 en hoger kunt u op de volgende manieren gebruikmaken van de kracht van Einstein Discovery-voorspellingen:

- Maak verbinding met de [Einstein Discovery-analyse-uitbreiding](#Analytic) om te communiceren met door Einstein Discovery aangestuurde prognosemodellen van Tableau.
- Sluit voorspellingen in een Tableau-werkmap in door gegenereerde [tabelberekeningsscripts van Einstein Discovery](#Access) te plakken in berekende velden in Tableau.
- Geef gebruikers dynamische, on-demand voorspellingen op basis van hun Tableau-data met behulp van de [Einstein Discovery-dashboarduitbreiding](#Einstein).
- [Voeg in Tableau Prep Einstein Discovery-voorspellingsstappen toe aan flows](https://help.tableau.com/current/prep/nl-nl/prep_predictions.htm) om uw flowuitvoer te verrijken met voorspellingen en eventueel met verbeteringen en belangrijke factoren.

**Opmerking**: zie de pagina [Einstein Discovery in Tableau](https://www.tableau.com/nl-nl/products/add-ons/einstein-discovery) en [demo](https://www.tableau.com/nl-nl/learn/webinars/einstein-discovery-tableau-demo) op [tableau.com](https://www.tableau.com/nl-nl/) voor een introductie tot Einstein Discovery in Tableau.

## Wat is Einstein Discovery?

Einstein Discovery is een analysetool die uw data-analyse aanvult met de kracht van kunstmatige intelligentie, met behulp van Machine Learning-modellen en uitgebreide statistische analyses. Einstein Discovery doorzoekt snel miljoenen rijen data om belangrijke correlaties te vinden, resultaten te voorspellen en manieren voor te stellen om de voorspelde resultaten te verbeteren.

Zie het pad [Inzicht krijgen met Einstein Discovery](https://trailhead.salesforce.com/en/content/learn/trails/wave_analytics_einstein_discovery) in [Trailhead](https://trailhead.salesforce.com/en/home) voor meer informatie over Einstein Discovery.

**Opmerking**: Einstein Discovery in Tableau wordt aangestuurd door [salesforce.com](https://www.salesforce.com/). Bekijk uw overeenkomst met [salesforce.com](https://www.salesforce.com/) voor de toepasselijke voorwaarden.

## Vereisten voor toegang

Om Einstein Discovery-voorspellingen in Tableau te configureren en gebruiken, hebben u en iedereen die voorspellingen in een Tableau-werkmap bekijkt, bepaalde licenties, toegang en machtigingen in Salesforce en Tableau nodig.

#### Salesforce-vereisten

Integratie van Tableau met Einstein Discovery wordt ondersteund in Tableau versie 21.1 of hoger. Integratie vereist het volgende:

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">vereiste</th><th class="table--plain" style="text-align: left;">beschrijving</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Salesforce-licentie</b></p></td><td class="table--plain"><p>Een van de volgende licenties:</p><ul><li>Licentie voor Einstein Discovery in Tableau</li><li>Licentie voor Tableau CRM Plus</li><li>Licentie voor Einstein-voorspellingen</li></ul><p>Deze licenties zijn tegen extra kosten verkrijgbaar.</p></td></tr><tr><td class="table--plain"><p><b>Salesforce-gebruikersaccount</b></p></td><td class="table--plain"><p>Account dat is geconfigureerd voor toegang tot Einstein Discovery.</p><p>Als u de licentie voor Einstein Discovery in Tableau gebruikt, moet uw gebruikersaccount de systeemmachtiging hebben die aan <b>Einstein Discovery-aanbevelingen bekijken via de Connect API</b> is toegewezen.</p><p>Als u de licentie voor Tableau CRM Plus of Einstein-voorspellingen gebruikt:</p><ul><li>Om voorspellingen te krijgen met behulp van reeds geïmplementeerde Einstein Discovery-voorspellingen, moet het account de systeemmachtiging hebben die aan <b>Einstein Discovery-aanbevelingen bekijken</b> is toegewezen.</li><li>Om voorspellingen in Einstein Discovery te kunnen opbouwen, implementeren en beheren, moet het account de machtiging hebben die aan <b>Machtiging Einstein Discovery beheren</b> is toegewezen.</li></ul><p>Zie <a href="https://help.salesforce.com/articleView?id=sf.bi_edd_help_setup.htm&amp;type=5" target="_blank" title="Koppeling naar het Help-onderwerp Einstein Discovery instellen in de Help-functie van Salesforce." alt="Link to Set Up Einstein Discovery help topic in Salesforce help.">Einstein Discovery instellen</a> in de Help-functie van Salesforce voor het configureren van gebruikersaccounts.</p></td></tr><tr><td class="table--plain"><p><b>Beheerdersinstellingen</b></p></td><td class="table--plain"><p>Salesforce-beheerders moeten het volgende doen:</p><ul><li><b>Analyse-uitbreiding</b>: configureer Salesforce om <a href="https://help.salesforce.com/articleView?id=sf.connected_app_create.htm&amp;type=5" target="_blank">een verbonden app maken</a> voor Tableau Server (<a href="https://help.salesforce.com/articleView?id=sf.connected_app_create_basics.htm&amp;type=5" target="_blank">basic</a>). Alleen vereist voor Tableau Server.</li><li><b>Dashboarduitbreiding</b>: voeg het Tableau Server- of Tableau Cloud-websitedomein toe aan de toelatingslijst van Salesforce Cross-Origin Resource Sharing (CORS).</li></ul></td></tr></tbody></table>

#### Tableau-vereisten  
  

<table class="table--plain"><colgroup><col style="width: 30%;"><col style="width: 70%;"></colgroup><thead><tr><th class="table--plain" style="text-align: left;">vereiste</th><th class="table--plain" style="text-align: left;">beschrijving</th></tr></thead><tbody><tr><td class="table--plain"><p><b>Tableau-licentie en -machtigingen</b></p></td><td class="table--plain"><p>Auteurs die de Einstein Discovery-dashboarduitbreiding moeten configureren, hebben een Creator- of Explorer-licentie nodig, evenals machtigingen waarmee ze werkmappen kunnen bewerken en opslaan.</p><p>Creators, Explorers en Viewers moeten zijn aangemeld bij het Salesforce-organisatieaccount om toegang te krijgen tot voorspellingen in de Einstein Discovery-dashboarduitbreiding in Tableau.</p></td></tr><tr><td class="table--plain"><p><b>Tableau-gebruikersaccount</b></p></td><td class="table--plain"><p>In Tableau Cloud en Tableau Server kunnen gebruikers de referenties van hun Salesforce-gebruikersaccount opslaan samen met hun Tableau-gebruikersaccount.</p></td></tr><tr><td class="table--plain"><p><b>Beheerdersinstellingen</b></p></td><td class="table--plain"><p>Tableau Server-beheerders moeten Tableau Server configureren voor OAuth (wat toegang tot voorspellingen van Tableau mogelijk maakt). Zie <a href="https://help.tableau.com/current/server/nl-nl/config_einstein_extensions.htm" target="_blank">Einstein Discovery-integratie configureren</a> in de hulpsectie van Tableau Server voor meer informatie.</p><p>Om gebruikers voorspellingen te laten zien in gepubliceerde tabelberekeningen, moeten Tableau Server-beheerders analyse-uitbreidingen voor de site inschakelen. Zie <a href="https://help.tableau.com/current/server/nl-nl/config_r_tabpy.htm" target="_blank">Verbinding configureren met Analyse-uitbreidingen</a> in de hulpsectie van Tableau Server voor meer informatie.</p><p>Zie <a href="https://help.tableau.com/current/server/nl-nl/config_einstein_extensions.htm" target="_blank">Einstein Discovery-integratie configureren (Tableau Server)</a> voor meer informatie over de configuratie van Tableau Server.</p><p>Zie <a href="https://help.tableau.com/current/online/nl-nl/config_einstein_extensions.htm" target="_blank">Einstein Discovery-integratie configureren (Tableau Cloud)</a> voor meer informatie over de configuratie van Tableau Cloud.</p></td></tr></tbody></table>

## Ondersteuning voor Analyse-uitbreiding voor Einstein Discovery-voorspellingen

Einstein Discovery in Tableau biedt vertrouwde, intuïtieve voorspellingen en verbeteringen van Einstein Discovery voor alle Tableau-gebruikers in uw organisatie. Werkmapauteurs kunnen visualisaties en dashboards bouwen en delen die dynamisch voorspellingen integreren van prognosemodellen die in Salesforce [Einstein Discovery](https://help.salesforce.com/articleView?id=sf.bi_edd_about.htm&type=5) zijn geïmplementeerd.

Auteurs stellen de Analyse-uitbreiding van Einstein Discovery in voor gebruik in een werkmap en kunnen vervolgens door Einstein Discovery aangestuurde voorspellingen rechtstreeks in Tableau insluiten met behulp van berekende velden.

![Een dialoogvenster met een bericht om verbinding te maken met Einstein Discovery.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/external_analytics_05.png)

### Toegang tot Einstein Discovery-voorspellingen in berekende velden van Tableau

Als Tableau is verbonden met de Analyse-uitbreiding van Einstein Discovery, kunt u voorspellingen rechtstreeks in berekende velden insluiten. Gebruik in Salesforce de modelmanager om automatisch een Tableau-tabelberekeningsscript te genereren en plak dat script vervolgens in een berekend veld voor gebruik in een Tableau-werkmap. Het tabelberekeningsscript heeft toegang tot prognosemodellen die in Salesforce zijn geïmplementeerd door de voorspellings-ID aan te roepen en de vereiste data voor het model door te geven.

![Een codefragment dat een script weergeeft dat een voorspellingsmodel voor tijdige levering definieert.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/EDpredictions_calcfieldscript.png)

U kunt visualisaties met verbeterde voorspellingen maken in Tableau Desktop, Tableau Cloud of Tableau Server, of deze op het web publiceren.

Zie [Einstein Discovery](https://help.tableau.com/current/pro/desktop/nl-nl/r_connection_manage.htm#Einstein2) in [Expressies met analyse-uitbreidingen doorgeven](https://help.tableau.com/current/pro/desktop/nl-nl/r_connection_manage.htm) voor meer details.

## Einstein Discovery-dashboarduitbreiding in Tableau

Integreer on-demand, interpreteerbare voorspellingen van Einstein Discovery in Tableau-dashboards. Auteurs maken werkbladen en het dashboard en configureren vervolgens de Einstein Discovery-dashboarduitbreiding om een geselecteerde Einstein Discovery-voorspellingsdefinitie te gebruiken. Deze gebruikt brondata die beschikbaar is in het dashboard om voorspellingen af te leiden. Bekijkers en gebruikers van het dasboard kunnen op verschillende markeringen in de Tableau-visualisatie klikken om voorspellingen te bekijken.

![Een voorbeeld van een dashboard met voorspellingen van Einstein Discovery](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/EDpredictions_dashext_intro.gif)

Zie [Voorspellingen verkennen in Tableau met de Einstein Discovery-dashboarduitbreiding](https://help.tableau.com/current/pro/desktop/nl-nl/einstein_discovery_dashboard_extension.htm) voor meer informatie.

## Andere artikelen in deze sectie