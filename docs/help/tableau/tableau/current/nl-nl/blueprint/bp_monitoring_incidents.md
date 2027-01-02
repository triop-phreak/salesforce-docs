---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85489c13e51212fb7285859b1646e0cce6150679abdc594d8c823058a46b1245
title: Incidenten voor Resource Monitoring Tool
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_monitoring_incidents.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_monitoring_incidents.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49efc0ed2e77b50c4d750bce70e7e8558036b864db9e1f1ee2d44f319db5b78a
description: Blueprint overview of the Resource Monitoring Tool for tracking Tableau Server health and incidents.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Incidenten voor Resource Monitoring Tool

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Opmerking: dit onderwerp is alleen van toepassing op Tableau Server.

Vanaf versie 2019.3 en gelicentieerd als onderdeel van [Tableau Advanced Management](https://help.tableau.com/current/server/nl-nl/itm_intro.htm) biedt de [Resource Monitoring Tool](https://help.tableau.com/current/server/nl-nl/rmt-intro.htm) een uitgebreid overzicht van de status van Tableau Server via een online gebruikersinterface voor alle functies. De [Resource Monitoring Tool-agent](https://help.tableau.com/current/server/nl-nl/rmt-concepts.htm#agent-service) wordt uitgevoerd op elk van de knooppunten in uw Tableau-cluster om hun prestaties en activiteit te controleren, die worden verzameld door de [Resource Monitoring Tool-hoofdserver](https://help.tableau.com/current/server/nl-nl/rmt-concepts.htm#master-service).

Incidenten moeten worden geconfigureerd en gebruikt om te detecteren wanneer er zich ongebruikelijke situaties voordoen. Het gaat hierbij om een verscheidenheid aan gebeurtenissen voor zowel Tableau Server als de server waarop deze wordt uitgevoerd. Er kunnen globale incidenten worden geconfigureerd, maar deze kunnen per omgeving worden overschreven. Er zijn drie niveaus van incidenten: Info, Waarschuwing en Kritiek. Zie [Tableau Resource Monitoring Tool: incidenten](https://help.tableau.com/v2019.3/server/nl-nl/rmt-incidents-index-incidents.htm) voor meer informatie.

Naast incidenten voor hardware en een offline omgeving die worden beschreven in [Hardware-monitoring](https://help.tableau.com/current/blueprint/nl-nl/bp_hardware_monitoring.htm), worden incidenten om de volgende redenen geregistreerd:

- [Fouten bij extractie](https://help.tableau.com/current/server/nl-nl/rmt-incidents-extract-failure.htm): geregistreerd als een waarschuwing wanneer er een extractiefout is opgetreden in Tableau.
- [Langzame query’s](https://help.tableau.com/current/server/nl-nl/rmt-incidents-slow-query.htm): geregistreerd als een query de drempel overschrijdt. Standaard activeert een incident met een langzame query een waarschuwing, als het uitvoeren van een dataquery minstens 30 seconden duurt.
- [Langzame weergave](https://help.tableau.com/current/server/nl-nl/rmt-incidents-slow-view.htm): geregistreerd als het weergaveverzoek de drempel overschrijdt. Standaard activeert een incident met een langzame weergave een waarschuwing als het laden van een weergaveverzoek minstens 1 minuut duurt.
- [Agenten zonder licentie](https://help.tableau.com/current/server/nl-nl/rmt-incidents-agents-unlicensed.htm): geregistreerd als kritiek als Tableau Server niet over de juiste licentie beschikt om de Tableau Resource Monitoring Tool te gebruiken.