---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa949ac031b40ef21953dfe7d7c40df88ad6bf3f5802d51aedca5613fc34bbc4
title: Een pop-upvenster met een Tableau-dataverhaal toevoegen aan een dashboard
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/data_stories_pop_up.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/data_stories_pop_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f1b58f8cb535f3dba269c51fc9df875a73ad3f4af486884da79e60820fa45cb6
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een pop-upvenster met een Tableau-dataverhaal toevoegen aan een dashboard

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

U kunt een Tableau-dataverhaal in een pop-upvenster plaatsen, zodat uw gebruikers een verhaal kunnen openen, lezen en vervolgens sluiten als ze klaar zijn. Dit is een geweldige manier om ruimte te besparen die wordt gebruikt door reeds bestaande dashboards of om de hoeveelheid rommel en informatie op een dashboard te verminderen.

1. [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/server-linux/nl-nl/data_stories_create.htm).
2. Stel de container in op Zwevend door op het menu te klikken en Zwevend te selecteren.

> [!TIP]
> 
> Een andere manier om de container in te stellen op Zwevend is door de Shift-toets ingedrukt te houden terwijl u de container naar uw dashboard sleept.

1. Navigeer naar het tabblad Lay-out in de linkerkolom en stel de achtergrondkleur in op wit.

![Het deelvenster Lay-out met de achtergrond ingesteld op 100% en wit.](/tableau/current/nl-nl/server-linux/nl-nl/Img/data_stories_white_background.png)

1. Klik op het menu dat aan uw zwevende container is gekoppeld om de instellingen ervan te tonen en selecteer de knop Tonen/Verbergen toevoegen. Hierdoor wordt er een 'X'-pictogram gemaakt waarmee u uw verhaal kunt tonen of verbergen.

![Een Dataverhaal met een groot X-pictogram waarmee gebruikers het verhaal kunnen verbergen.](/tableau/current/nl-nl/server-linux/nl-nl/Img/data_stories_x.png)

**Opmerking:** Als uw verhaal is geselecteerd, wordt uw knop gedeeltelijk verborgen door de zijbalkopties die deel uitmaken van het Dataverhaal-object. Klik ergens buiten het verhaal om de knop weer te geven.

1. Wijs het 'X'-pictogram aan met de muis om instructies te tonen voor het openen of sluiten van het verhaal. In dit voorbeeld wordt u gevraagd de Alt-toets in te drukken terwijl u op het 'X'-pictogram klikt.

![Een Dataverhaal-object met een groot X-pictogram waarmee gebruikers het verhaal kunnen verbergen en een knopinfo met de tekst 'Dataverhaal verbergen' (Alt+klik om te verbergen)](/tableau/current/nl-nl/server-linux/nl-nl/Img/data_stories_hide_story.png)

1. Vouw het verhaal samen door op het 'X'-pictogram te klikken en tegelijkertijd op de toets te drukken die in uw prompt wordt aangegeven.

Het verhaal wordt ingevouwen, maar het menu blijft op het dashboard staan, zodat de gebruiker het verhaal kan uitvouwen wanneer dat nodig is. U kunt uw opvouwbare, zwevende verhaal naar wens over uw dashboard verplaatsen.