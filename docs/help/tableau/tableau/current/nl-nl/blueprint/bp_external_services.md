---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20a7269f4d197d7a77154479bb07c96d4a7b7f466a9cbc7f2c16fb1beb3eeb57
title: Integratie van datawetenschap
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_external_services.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_external_services.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e78b8e33dd55472ad541b4b12774d8707ff7227230757da49919e2a287758c0d
description: Blueprint overview of integrating data science tools and external services with Tableau.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Integratie van datawetenschap

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Datawetenschapsteams gebruiken een snel evoluerende en heterogene set tools om inzichten uit data in te winnen. Wanneer teams deze tools rechtstreeks kunnen koppelen aan interactieve visualisaties in Tableau, kunnen geavanceerde analyses binnen organisaties worden gezien en begrepen. Met ingang van Tableau 2020.1 creëert de [API Analyse-uitbreidingen](https://tableau.github.io/analytics-extensions-api/) een nieuwe grens voor het uitbreiden van Tableau door ontwikkelaars in staat te stellen nieuwe programmeertalen en software te integreren met de dynamische berekeningstaal van Tableau, waardoor alle belanghebbenden in het datawetenschapsproces bijeen worden gebracht.

Samen met de release van de API staan Python, R en MATLAB, de bestaande externe services van Tableau, bekend als Analyse-uitbreidingen. De API Analyse-uitbreidingen is gebaseerd op de originele [TabPy External Services-API](https://github.com/tableau/TabPy). TabPy kan worden beschouwd als de referentie-API-implementatie van Tableau. Gebruikers kunnen verbinding maken met hun eigen services via het verbindingstype TabPy/externe API in Tableau, met ondersteuning voor het doorgeven van referenties via basisverificatie en SSL.

Een van de kernscenario's voor Analyse-uitbreidingen is de integratie van voorspellende modellen in Tableau-visualisaties. Dynamische integraties maken realtime voorspellingen op basis van de nieuwste data mogelijk, evenals flexibele scenariotests en voorspellingen op basis van gefilterde datasets die te groot zijn om vooraf te berekenen. Door geavanceerde statistische analyses te combineren met Tableau kun u gebruikers van alle vaardigheidsniveaus laten profiteren, zonder diepgaande kennis van de onderliggende statistische pakketten en functies. Er is aanvullende configuratie in Tableau Server nodig om externe geavanceerde analysefunctionaliteit beschikbaar te maken.

Neem deel aan het [Tableau-ontwikkelaarsprogramma](https://www.tableau.com/nl-nl/developer) voor meer informatie over de API Analyse-uitbreidingen.