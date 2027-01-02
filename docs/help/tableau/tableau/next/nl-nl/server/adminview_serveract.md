---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98a985209563feb8794a58db263ce4ae0b5b4d82249eff0c3ea25d607a78aaae
title: Verkeer naar weergaven
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server/adminview_serveract.md
canonical_url: https://help.tableau.com/v0.0/server/nl-nl/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca1111a59f370360b0232e22f342d72d664213b6d7152c511ae1adb3aba11f9c
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verkeer naar weergaven

In de weergave Verkeer naar weergaven kunt u zien hoeveel van uw gebruikersverkeer naar weergaven gaat.

U kunt filteren welke informatie wordt weergegeven en uit welk tijdsbestek deze afkomstig is door de weergave, de werkmap en het tijdsbereik te selecteren. Serverbeheerders kunnen de site opgeven.

![Twee lijndiagrammen geven het totale aantal weergaven per dag en tijd weer voor twee verschillende gebruikers.](/tableau/next/nl-nl/server/nl-nl/Img/adminview_user_traffic_views.png)

Twee tijdlijnen bovenaan de weergave laten zien hoe weergaven worden gebruikt gedurende een door u opgegeven tijdsbereik (de standaardwaarde is de afgelopen zeven dagen):

- Wat is het totale aantal weergaven per dag: dit toont het totale aantal weergaven per dag, gebaseerd op de filters die u instelt. Beweeg uw muisaanwijzer over een punt op de lijn om het aantal weergaven te bekijken. Selecteer het punt om de andere secties van de weergave bij te werken op basis van uw selectie.
- Wat is het totale aantal weergaven per tijd: dit toont het aantal weergaven per tijd van de dag. De filters en eventuele selecties hebben invloed op dit diagram.

Twee staafdiagrammen onderaan de weergave tonen resultaten die zijn gefilterd met het filter Min. aantal weergaven bovenaan de weergave. Hier ziet u de weergaven die het vaakst worden gebruikt en de gebruikers die het vaakst weergaven openen. Alleen de weergaven en gebruikers met aantallen hoger dan of gelijk aan de minimale waarde voor het aantal weergaven worden weergegeven:

- Welke weergaven worden het meest bekeken: dit is een lijst met de meest bezochte weergaven. Net als de andere secties van de weergave wordt de informatie beperkt door filters en eventuele selecties die u maakt.
- Wie opent de weergaven het vaakst: dit toont de gebruikers die het vaakst weergaven openen en wordt beperkt door filters en eventuele selecties die u maakt.