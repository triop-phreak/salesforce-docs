---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 059ba2ea9835b8b0e845169f32195c9549835e520302ee9f211b1c697fd1c188
title: Betrokkenheid Tableau-gebruikers
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/blueprint/bp_user_engagement.md
canonical_url: https://help.tableau.com/current/blueprint/nl-nl/bp_user_engagement.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f89b66ad8d1d090599dd790ab211243d242817071eda3b8de1f584ac125f11a2
description: Blueprint guidance on measuring direct and indirect user engagement such as logins and subscriptions.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Betrokkenheid Tableau-gebruikers

> [!TIP]
> 
> Deze inhoud is onderdeel van Tableau Blueprint, een volwassenheidsframework waarmee u kunt inzoomen op en verbeteren hoe uw organisatie data gebruikt om impact te bevorderen. Om het traject te beginnen, voert u onze [beoordeling](https://www.tableau.com/nl-nl/learn/webinars/tableaus-blueprint-self-assessment) uit.

Betrokkenheid is een maatstaf voor gebruikersgedrag, zowel direct als indirect. Directe betrokkenheid omvat het bekijken en gebruiken van een dashboard, verbinding maken met een databron en webauthoring. Indirecte betrokkenheid omvat abonnementen en meldingen die aan een gebruiker worden geleverd. Implementaties van Tableau Server maken gebruik van de Tableau Server-opslagplaats voor het [maken van aangepaste weergaven](https://help.tableau.com/current/server/nl-nl/adminview_postgres.htm) met [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights). Tableau Cloud-sitebeheerders hebben toegang tot samengestelde databronnen, genaamd [Beheerdersinzichten](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm).

### Frequentie van inloggen

Hoe vaak hebben gebruikers ingelogd? (Maandelijks): om gebruikersbetrokkenheid te meten, moet u beginnen met het kwantificeren van het aantal logins, gebruikers die één keer hebben ingelogd en niet zijn teruggekomen, en gebruikers die nooit zijn ingelogd. Als twaalf gebruikers één keer hebben ingelogd en niet zijn teruggekomen, moet u bepalen waarom. Gebruik TS-gebeurtenissen in Tableau Server-inzichten en Tableau Cloud Beheerdersinzichten.

![Een staafdiagram geeft de inlogfrequentie weer. De meeste gebruikers loggen één keer in.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_user_engagement.png)

### Dagen sinds laatste login

Wordt het gebruik van inhoud een gewoonte? (Maandelijks): het kwantificeren van het aantal dagen sinds de laatste login is een goede indicatie of gebruikers Tableau gebruiken. Met bijvoorbeeld 4.065 gebruikers die tussen 0 en 49 dagen bij Tableau inloggen, is het gebruik van Tableau hoog. Dit kan vooral handig zijn als HR-data worden samengevoegd om de betrokkenheid binnen een afdeling of team te bekijken. Gebruik TS-gebruikers in Tableau Server-inzichten en Tableau Cloud Beheerdersinzichten.

![Een staafdiagram geeft visueel de inlogfrequentie in de loop van de tijd weer, met een opvallende concentratie in de eerste 50 dagen.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_user_engagement_1.png)

### Abonnementen en meldingen

Worden abonnementen en meldingen naar gebruikers verzonden? (Maandelijks): het is belangrijk om rekening te houden met de directe (publiceren, bekijken en communiceren) en indirecte (abonnementen en meldingen) activiteiten op Tableau. Zelfs als gebruikers geen direct interactie hebben met inhoud, kunnen ze e-mails ontvangen via abonnementen en meldingen. Dit kan worden gekwantificeerd door te filteren op de gebeurtenissen Abonnement verzenden ... en Data gestuurde meldingen verzenden .... Gebruik TS-gebeurtenissen in Tableau Server-inzichten en Tableau Cloud Beheerdersinzichten.

![Een horizontaal staafdiagram geeft het aantal abonnementen en meldingen weer waarop een lijst met gebruikers is geabonneerd.](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_user_engagement_3.png)

### Community-betrokkenheid

Vinden gebruikers de ondersteuning die ze nodig hebben? Door data over gebruikersbetrokkenheid uit uw interne Tableau-community te kwantificeren, kunt u terugkerende vragen en algemene problemen bij adoptie aan het licht brengen. In dit voorbeeld duiken we in het meten van de impact van een Data Doctor-programma binnen een interne community.

Populaire statistieken zijn onder meer het aantal Data Doctor-afspraken over een bepaalde periode en het percentage terugkerende collega's dat vragen stelt. Samen bieden deze een basis voor de hoeveelheid en de focus van de problemen van uw gebruikers. Andere statistieken kunnen de groei van het Data Doctor- of Tableau Champions-team zijn, of het aantal Tableau Days-deelnemers.

![Statistieken voor community-betrokkenheid](/tableau/current/nl-nl/blueprint/nl-nl/Img/bp_community_engagement_metrics.jpg)