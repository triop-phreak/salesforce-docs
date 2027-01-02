---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 363892709518ce81cc319c8820c4dca737624d3ab2e5b9a38f736829326e8cbb
title: Verkeer naar met Bridge verbonden databronnen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/adminview_bridge_datasources.md
canonical_url: https://help.tableau.com/current/online/nl-nl/adminview_bridge_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a958ed1f8547a751e2564ac440416208b7980d4c61deb73a5ed23e24fb123e9
description: Use the Traffic to Bridge Connected Data Sources view to monitor usage of live Bridge data sources.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verkeer naar met Bridge verbonden databronnen

De beheerweergave Verkeer naar met Bridge verbonden databronnen geeft de sitebeheerder de mogelijkheid om het gebruik van databronnen met liveverbindingen te zien. Met deze weergave kunt u bepalen welke databronnen het meest worden gebruikt en welke minder vaak worden gebruikt. U kunt de informatie die u ziet filteren door de naam van de Bridge-client, de databron en het tijdsbereik te selecteren.

Deze weergave geeft u een momentopname van de Tableau Cloud\-activiteit van de afgelopen 30 dagen.

![Een dashboard dat het gebruik van Bridge-databronnen en de gebruikersactiviteit van de afgelopen zeven dagen weergeeft.](/tableau/current/nl-nl/online/nl-nl/Img/adminview_bridge_datasources.png)

Bovenaan de weergave ziet u hoe databronnen in het door u opgegeven Tijdsbereik worden gebruikt (de standaardwaarde is de afgelopen 7 dagen):

- Wat is het totale databrongebruik per project - Dit toont het totale databrongebruik per project, op basis van de filters die u instelt. Beweeg de muisaanwijzer over een markering om te zien hoe vaak een databron is gebruikt. Selecteer de markering om de andere secties van de weergave bij te werken op basis van uw selectie.
- Wat is het totale databrongebruik per dag - Dit toont het totale databrongebruik per dag, op basis van de filters die u instelt. Beweeg de muisaanwijzer over een punt op de lijn om het aantal te zien. Selecteer het punt om de andere secties van de weergave bij te werken op basis van uw selectie.

Twee staafdiagrammen onderaan de weergave tonen resultaten die zijn gefilterd op Min. interacties. Deze laten zien welke databronnen het meest worden gebruikt en wie databronnen het vaakst gebruikt. Alleen de databronnen en gebruikers met interactieaantallen groter dan of gelijk aan de minimale interactiewaarde worden weergegeven:

- Welke databronnen worden het meest gebruikt - Dit is een lijst met de meest gebruikte databronnen. Net als de andere secties van de weergave wordt de informatie beperkt door filters en eventuele selecties die u maakt.
- Wie gebruikt databronnen het vaakst - Dit toont de gebruikers die de databronnen het vaakst gebruiken. Dit wordt beïnvloed door filters en eventuele selecties die u maakt.