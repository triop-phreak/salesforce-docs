---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 272745acf9aabf2b3fed33db34dd0ad5a60aa99bb7e21fd747d1335f2b648c87
title: Verkeer naar databronnen
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/adminview_datasources.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d150cb6656004d0d3fe8bfab9638a9ba8800ce2940b621a9000ab6c4eb27a44e
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verkeer naar databronnen

In de weergave Verkeer naar databronnen kunt u het gebruik van databronnen op uw Tableau Server\-installatie bekijken. Dit kan u helpen bepalen welke databronnen het meest worden gebruikt en welke minder vaak worden gebruikt. U kunt de informatie die u ziet filteren door de databron, de actie die op die databron is ondernomen en het tijdsbereik te selecteren. Serverbeheerders kunnen de site opgeven.

![Een lijndiagram geeft het dagelijkse totale gebruik van de databron gedurende de afgelopen zeven dagen weer, met een piek van 35 op 30 januari.](/tableau/next/nl-nl/server-linux/nl-nl/Img/adminview_datasource.png)

Een tijdlijn bovenaan de weergave laat zien hoe databronnen worden gebruikt gedurende een door u opgegeven tijdsbereik (de standaardwaarde is de afgelopen 7 dagen):

- Wat is het totale databrongebruik per dag - Dit toont het totale databrongebruik per dag, op basis van de filters die u instelt. Beweeg de muisaanwijzer over een punt op de lijn om het aantal te zien. Selecteer het punt om de andere secties van de weergave bij te werken op basis van uw selectie.

Twee staafdiagrammen onderaan de weergave tonen resultaten die zijn gefilterd op Min. interacties bovenaan de weergave. Deze laten zien welke databronnen het meest worden gebruikt en wie databronnen het vaakst gebruikt. Alleen de databronnen en gebruikers met interactieaantallen groter dan of gelijk aan de minimale interactiewaarde worden weergegeven:

- Welke databronnen worden het meest gebruikt - Dit is een lijst met de meest gebruikte databronnen. Net als de andere secties van de weergave wordt de informatie beperkt door filters en eventuele selecties die u maakt.
- Wie gebruikt databronnen het vaakst - Dit toont de gebruikers die de databronnen het vaakst gebruiken. Dit wordt beïnvloed door filters en eventuele selecties die u maakt.