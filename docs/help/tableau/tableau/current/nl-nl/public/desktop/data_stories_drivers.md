---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae178be34a75b0fe31d0c6ab40c4eeb9db092ec8e9c6d14ea785e8b0ea88b0cc
title: "Instellingen voor Tableau-dataverhalen configureren: Stuurprogramma's"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/data_stories_drivers.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/data_stories_drivers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 782e296b5fc7ee7ec7714df30bfa8c9963dc6f7be1560575938a66d643bc4a90
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Instellingen voor Tableau-dataverhalen configureren: Stuurprogramma's

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

Hypothetisch gezien kunnen we zeggen dat uw verkoop op maandbasis aanzienlijk is gestegen. Wat heeft die toename in de verkoop veroorzaakt? En wat zou afbreuk kunnen hebben gedaan aan (offset) deze toegenomen verkoop? Het instellen van stuurprogramma's in uw Dataverhaal kan deze vragen beantwoorden.

In Dataverhalen dragen stuurprogramma's bij aan een totale waarde. Offset-waarden doen afbreuk aan de totale waarde. U vindt inzichten over stuurprogramma's en offset-waarden in discrete en continue verhalen. En deze inzichten maken het gemakkelijk om exact te begrijpen wat er in de data gebeurt en waarom.

## Dimensiedrivers instellen

1. [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_create.htm).
2. Klik vanuit uw dashboard op het pictogram Instellingen in de linkerbovenhoek van uw Dataverhaal-object.
3. Klik op het tabblad Stuurprogramma's in het dialoogvenster Dataverhaal.
4. Selecteer in de sectie Dimensiedrivers het type stuurprogramma dat de grootste impact heeft op uw analyse:  
    Voor Aantal stelt u het maximumaantal bijdragers en offset-waarden in.  
    Voor Individueel % stelt u drempelwaarden in voor het schrijven over individuele bijdragers en offset-waarden.  
    Voor Cumulatief % stelt u drempelwaarden in voor het schrijven over bijdragers en offset-waarden op basis van hun collectieve waarde.
5. Klik op Opslaan.

## Typen dimensiedrivers begrijpen

- Aantal specificeert het aantal entiteiten (bijdragers en offset-waarden) die in uw verhaal worden genoemd. Gebruik bijvoorbeeld Aantal om de drie belangrijkste bijdragers en offset-waarden in uw data te zien.
- Individueel % stelt een drempelwaarde in en waarden hoger dan die drempelwaarde worden in uw verhaal opgenomen. Gebruik bijvoorbeeld Individueel % om aan te geven dat u alleen wilt schrijven over entiteiten die meer dan 5% van de totale waarde vertegenwoordigen.
- Cumulatief % stelt een percentagedrempelwaarde in van de totale waarde waar de entiteiten gezamenlijk verantwoordelijk voor zijn. Gebruik bijvoorbeeld Cumulatief % om aan te geven dat u wilt schrijven over de entiteiten die ten minste 90% aan die totale waarde hebben bijgedragen. In dit voorbeeld worden entiteiten in volgorde van grootte beschreven totdat de cumulatieve waarde van die entiteiten 90% van de totale waarde uitmaakt.

## Secundaire bijdragers gebruiken

Als u secundaire bijdragers wilt gebruiken, moet u een tweede dimensie hebben die geen tijd is. Wanneer u secundaire bijdragers gebruikt, bevat elk stuurprogramma waarover wordt geschreven ook details over en stuurprogramma's voor de secundaire bijdrager. Als u bijvoorbeeld winkelverkopen analyseert, is een secundaire bijdrager een klasse binnen een afdeling. Secundaire bijdragers maken een diepere analyse mogelijk. Maar secundaire bijdragers kunnen ook veel informatie bevatten die in één zin in uw verhaal past.

## Statistiekendrivers instellen

Voor meetwaarden die zijn samengesteld uit meetwaarden van andere subcategorieën, kan stuurprogramma-analyse de impact verklaren die elke meetwaarde had op de waarde op het hoogste niveau. Materiaalkosten en bedrijfskosten dragen bijvoorbeeld bij aan de totale kosten.

Als u statistiekendrivers wilt gebruiken, moet u over meerdere meetwaarden beschikken voor statistische analyse. Vervolgens kunt u de relaties tussen elke meetwaarde opgeven.

1. [Een Tableau-dataverhaal toevoegen aan een dashboard](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_create.htm).
2. Klik vanuit uw dashboard op het pictogram Instellingen in de linkerbovenhoek van uw Dataverhaal-object.
3. Klik op het tabblad Stuurprogramma's in het dialoogvenster Dataverhaal.
4. Kies in de sectie Statistiekendrivers eerst de meetwaarde die een subcategorie is van een andere meetwaarde.
5. Kies vervolgens de meetwaarde die de primaire categorie is.
6. Klik op Opslaan.

> [!TIP]
> 
> De instelling voor uitgebreidheid is ook van toepassing op stuurprogramma's. Door de uitgebreidheidsinstelling van uw verhaal te wijzigen, kunt u de manier aanpassen waarop inzichten worden geschreven. Als u hoge uitgebreidheid gebruikt, ziet u meer informatie tussen haakjes. Als u lage uitgebreidheid gebruikt, krijgt u een beknopter geschreven inzicht over uw stuurprogramma's. Zie [Instellingen voor Tableau-dataverhalen configureren: Verhaalinstellingen](https://help.tableau.com/current/public/desktop/nl-nl/data_stories_narrative.htm) voor meer informatie.

![Animatie van het klikken op het pictogram Instellingen in een Dataverhaal-object, dimensiedrivers instellen, statistiekendrivers instellen en opslaan.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/data_stories_drivers.gif)