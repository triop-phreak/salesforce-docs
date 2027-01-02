---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d4640d8d2e8e57cadf6f39e75e0a5b9328478898fc96685862c530e642e90b4
title: Het juiste type verhaal kiezen voor uw Tableau-dataverhaal
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_story_types.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_story_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f871efaaae43847e25ec4a05bc5c5f4b235e95fa6b247a4224447df1ab2222f
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Het juiste type verhaal kiezen voor uw Tableau Desktop-dataverhaal

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

Wanneer u [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_create.htm) gebruikt, is het belangrijk om het juiste type verhaal voor uw data te kiezen. Wilt u uw verhaal over trends in de loopt van de tijd? Of wilt u uw verhaal over twee waarden die u vergelijkt? Om u te helpen het juiste verhaal te vertellen, worden in dit onderwerp de verschillende soorten verhalen beschreven, inclusief een voorbeeld van elk verhaaltype.

## Continu

Continue verhalen zijn het beste voor het analyseren van trends of voortgang in de loop van de tijd.

Wanneer u een continu verhaal maakt, bevat dit inhoud voor prestaties, segmenten, volatiliteit en trendlijnen. Het verhaal bevat ook bijdrageanalyse en correlatie voor verhalen die meer dan één dimensie gebruiken. Als u een continu verhaal wilt gebruiken, moet uw werkblad het volgende bevatten:

- 1 dimensie met 1-10 meetwaarden
- 2 dimensies en maximaal 3 meetwaarden

Het volgende voorbeeld is een continu verhaal voor een lijndiagram met één dimensie en meerdere meetwaarden:

![Voorbeeld van drie lijndiagrammen met een continu verhaal](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_continuous.png)

## Discreet

Discrete verhalen zijn het beste om waarden te vergelijken en de distributie van data in elke waarde te begrijpen. Wanneer u een discreet verhaal maakt, bevat het verhaal inhoud over de distributie en groeperingen of clusters van de data. En het verhaal bevat bijdrageanalyse voor werkbladen die meerdere dimensies gebruiken.

Overweeg een discreet verhaal te gebruiken als u:

- De drijvende krachten achter uw Key Performance Indicators (KPI's) in verkooprapporten wilt begrijpen.
- Uitschieters snel wilt identificeren en begrijpen tijdens datadetectie.
- Trends wilt identificeren die niet gemakkelijk visueel waarneembaar zijn tijdens het uitvoeren van een audit.
- Direct complexe gebruiksinzichten wilt ontdekken voor geografische analyse.
- De belangrijkste relaties wilt identificeren en benoemen, bijvoorbeeld tussen verkoop en winst.

Om een discreet verhaal te gebruiken, moet uw werkblad het volgende bevatten:

- 1 dimensie met 1-10 meetwaarden
- 2 dimensies en maximaal 3 meetwaarden

Het volgende voorbeeld is een discreet verhaal voor een staafdiagram met één dimensie en twee meetwaarden:

![Voorbeeld van een staafdiagram met een afzonderlijk verhaal](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_discrete.png)

## Percentage van geheel

Percentage van geheel-verhalen zijn het beste geschikt voor cirkeldiagrammen. Om een percentage van geheel te gebruiken, moet uw werkblad het volgende bevatten:

- 1 dimensie
- 1 meetwaarde

Het volgende voorbeeld is een percentage van geheel-verhaal waarin een cirkeldiagram met één dimensie en één meetwaarde wordt gebruikt:

![Voorbeeld van een cirkeldiagram met een percentage van geheel-verhaal](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_percent.png)

## Spreidingsdiagram

Spreidingsdiagramverhalen zijn het beste om de relatie tussen twee meetwaarden te begrijpen. Wanneer u een spreidingsdiagramverhaal maakt, bevat het verhaal inhoud over de relatie (regressie) tussen twee meetwaarden. En het verhaal bevat inhoud over groepen (clusters) binnen de data, als deze bestaan.

Overweeg het gebruik van een spreidingsdiagramverhaal wanneer u:

- Relaties tussen twee meetwaarden wilt benoemen om de impact te identificeren (regressieanalyse).
- Uitschieters wilt identificeren en begrijpen die boven of onder gedefinieerde drempelwaarden liggen.
- Wilt analyseren hoe uw data worden gedistribueerd.

Om een spreidingsdiagramverhaal te gebruiken, moet uw werkblad het volgende bevatten:

- 1 dimensie
- 2 of 3 meetwaarden

**Opmerking:** Wanneer u uw verhaal op basis van een spreidingsdiagram maakt, wordt de eerste meetwaarde die u selecteert, behandeld als de onafhankelijke variabele en de tweede meetwaarde als de afhankelijke variabele.

Het volgende voorbeeld is een verhaal op basis van een spreidingsdiagram waarin een spreidingsdiagram wordt gebruikt dat één dimensie en twee meetwaarden heeft:

![Voorbeeld van een spreidingsdiagram met een verhaal](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_scatter.png)