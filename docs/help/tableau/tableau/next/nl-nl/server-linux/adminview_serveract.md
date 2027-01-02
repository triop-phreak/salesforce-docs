---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab695f12e0b40b26d539c161496fe7823787115ccdad90c9b631eff433539671
title: Verkeer naar weergaven
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/adminview_serveract.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 58875b1a3d084a27fcd3dfd35163d4701d889501719fdbca8f13456379e92ea0
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verkeer naar weergaven

In de weergave Verkeer naar weergaven kunt u zien hoeveel van uw gebruikersverkeer naar weergaven gaat.

U kunt filteren welke informatie wordt weergegeven en uit welk tijdsbestek deze afkomstig is door de weergave, de werkmap en het tijdsbereik te selecteren. Serverbeheerders kunnen de site opgeven.

![Twee lijndiagrammen geven het totale aantal weergaven per dag en tijd weer voor twee verschillende gebruikers.](/tableau/next/nl-nl/server-linux/nl-nl/Img/adminview_user_traffic_views.png)

Twee tijdlijnen bovenaan de weergave laten zien hoe weergaven worden gebruikt gedurende een door u opgegeven tijdsbereik (de standaardwaarde is de afgelopen zeven dagen):

- Wat is het totale aantal weergaven per dag: dit toont het totale aantal weergaven per dag, gebaseerd op de filters die u instelt. Beweeg uw muisaanwijzer over een punt op de lijn om het aantal weergaven te bekijken. Selecteer het punt om de andere secties van de weergave bij te werken op basis van uw selectie.
- Wat is het totale aantal weergaven per tijd: dit toont het aantal weergaven per tijd van de dag. De filters en eventuele selecties hebben invloed op dit diagram.

Twee staafdiagrammen onderaan de weergave tonen resultaten die zijn gefilterd met het filter Min. aantal weergaven bovenaan de weergave. Hier ziet u de weergaven die het vaakst worden gebruikt en de gebruikers die het vaakst weergaven openen. Alleen de weergaven en gebruikers met aantallen hoger dan of gelijk aan de minimale waarde voor het aantal weergaven worden weergegeven:

- Welke weergaven worden het meest bekeken: dit is een lijst met de meest bezochte weergaven. Net als de andere secties van de weergave wordt de informatie beperkt door filters en eventuele selecties die u maakt.
- Wie opent de weergaven het vaakst: dit toont de gebruikers die het vaakst weergaven openen en wordt beperkt door filters en eventuele selecties die u maakt.