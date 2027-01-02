---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 069f9d489ac46090d22256a4fec69543d23e63475489a89e073cdf8f4a47adc2
title: Verkeer naar weergaven
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/adminview_serveract.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/adminview_serveract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2a25b431e5176f29cd353582ca78037b43cafce2ef554254fbbbf06b2e41d2a
description: Use the Traffic to Views admin view to see how much user traffic individual views receive.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verkeer naar weergaven

In de weergave Verkeer naar weergaven kunt u zien hoeveel van uw gebruikersverkeer naar weergaven gaat.

U kunt filteren welke informatie wordt weergegeven en uit welk tijdsbestek deze afkomstig is door de weergave, de werkmap en het tijdsbereik te selecteren. Serverbeheerders kunnen de site opgeven.

![Twee lijndiagrammen geven het totale aantal weergaven per dag en tijd weer voor twee verschillende gebruikers.](/tableau/current/nl-nl/server-linux/nl-nl/Img/adminview_user_traffic_views.png)

Twee tijdlijnen bovenaan de weergave laten zien hoe weergaven worden gebruikt gedurende een door u opgegeven tijdsbereik (de standaardwaarde is de afgelopen zeven dagen):

- Wat is het totale aantal weergaven per dag: dit toont het totale aantal weergaven per dag, gebaseerd op de filters die u instelt. Beweeg uw muisaanwijzer over een punt op de lijn om het aantal weergaven te bekijken. Selecteer het punt om de andere secties van de weergave bij te werken op basis van uw selectie.
- Wat is het totale aantal weergaven per tijd: dit toont het aantal weergaven per tijd van de dag. De filters en eventuele selecties hebben invloed op dit diagram.

Twee staafdiagrammen onderaan de weergave tonen resultaten die zijn gefilterd met het filter Min. aantal weergaven bovenaan de weergave. Hier ziet u de weergaven die het vaakst worden gebruikt en de gebruikers die het vaakst weergaven openen. Alleen de weergaven en gebruikers met aantallen hoger dan of gelijk aan de minimale waarde voor het aantal weergaven worden weergegeven:

- Welke weergaven worden het meest bekeken: dit is een lijst met de meest bezochte weergaven. Net als de andere secties van de weergave wordt de informatie beperkt door filters en eventuele selecties die u maakt.
- Wie opent de weergaven het vaakst: dit toont de gebruikers die het vaakst weergaven openen en wordt beperkt door filters en eventuele selecties die u maakt.