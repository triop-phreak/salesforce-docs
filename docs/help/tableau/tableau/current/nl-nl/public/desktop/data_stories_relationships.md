---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b050ab63c7452a91308f3d2a0ac64de5f82a478fcef28d2bd8bf2ab6ff7d4729
title: "Instellingen voor Tableau-dataverhalen configureren: Relaties"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_relationships.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_relationships.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 685cd3d6f0a1f18b46f430e3ddcd1dec0470e80ce7dbc4e472ade001d48e1c2c
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Instellingen voor Tableau-dataverhalen configureren: Relaties

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

Met de instelling Relaties kunt u relaties toewijzen tussen meetwaarden in een Tableau-dataverhaal dat meerdere meetwaarden bevat. Om Relaties te configureren, moet uw verhaal één dimensie en meerdere meetwaarden hebben. Zie [Aangepaste meetwaarderelaties maken in uw Tableau-dataverhaal](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_relationship_story.htm) voor meer informatie.

Er zijn twee soorten relaties:

- Werkelijk versus Benchmark
- Huidige/Meest recente versus Vorige periode

Gebruik Werkelijk versus Benchmark wanneer u wilt weten of u boven of onder uw prestatiebenchmarks presteert, bijvoorbeeld bij het uitvoeren van quotarapportage. Dit type relatie is ook nuttig voor het identificeren van datapunten die extra analyse vereisen omdat ze aanzienlijk boven of onder uw benchmark liggen. Om Werkelijk versus Benchmark te gebruiken, moeten de meetwaarden die u vergelijkt hetzelfde waardetype hebben.

Gebruik Huidige/Meest recente versus Vorige periode wanneer u wilt zien of uw Key Performance Indicators (KPI's) in de loop van de tijd stijgen, dalen of consistent blijven. Om Huidige/Meest recente versus Vorige periode te gebruiken, moet u een discreet verhaaltype gebruiken. Zie [Het juiste type verhaal kiezen voor uw Tableau Desktop-dataverhaal](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_story_types.htm) voor meer informatie.

Bovendien kunt u de relaties Werkelijk versus Benchmark en Huidige/Meest recente versus Vorige periode gelijktijdig gebruiken. Meetwaarden in uw visualisatie die geen deel uitmaken van de geconfigureerde relaties worden in aparte alinea's beschreven.

## Een relatie Werkelijk versus Benchmark maken voor continue of discrete verhalen

Gebruik de relatie Werkelijk versus Benchmark wanneer één meetwaarde een benchmark is voor andere meetwaarden. U kunt bijvoorbeeld de daadwerkelijke verkoop vergelijken met een verkoopdoel, zodat uw verhaal inzichten schrijft over of u beter of slechter heeft gepresteerd dan uw doel. Wanneer u dit type relatie gebruikt, verwijdert het verhaal onnodige inhoud en concentreert het zich op wat het belangrijkste is: het vergelijken van een statistiek met de bijbehorende benchmark.

1. [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_create.htm).
2. Klik vanuit uw dashboard op het pictogram Instellingen in de linkerbovenhoek van uw Dataverhaal-object.
3. Klik op het tabblad Relaties in het dialoogvenster Dataverhaal.
4. Vink het selectievakje aan voor Werkelijk versus Benchmark.
5. Selecteer eerst de meetwaarde die de benchmark vormt.
6. Selecteer vervolgens de meetwaarde die u wilt vergelijken met de benchmark.
7. Klik op Opslaan.

## Een relatie Huidige/Meest recente versus Vorige periode maken

Gebruik de relatie Huidige/Meest recente versus Vorige periode om de prestaties van twee meetwaarden over een periode te vergelijken. U kunt bijvoorbeeld twee producten vergelijken om te zien welk product het afgelopen jaar de meeste omzet heeft gegenereerd.

1. [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_create.htm).
2. Klik vanuit uw dashboard op het pictogram Instellingen in de linkerbovenhoek van uw Dataverhaal-object.
3. Klik op het tabblad Relaties in het dialoogvenster Dataverhaal.
4. Vink het selectievakje aan voor Huidige/Meest recente versus Vorige periode.
5. Selecteer eerst de meetwaarde voor de vorige periode.
6. Selecteer vervolgens de meetwaarde voor de huidige periode.
7. Voer het label in voor de periode die u meet, bijvoorbeeld het jaar.
8. Kies het aantal perioden dat u wilt meten.
9. Klik op Opslaan.