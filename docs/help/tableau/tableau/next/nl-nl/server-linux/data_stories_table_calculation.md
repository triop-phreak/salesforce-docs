---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f05e9ef5f547b3edfaef40ff7e36a9b336123d56406db40c5f113248eb2c0e0
title: Een tabelberekening gebruiken in een Tableau-dataverhaal
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/server-linux/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/v0.0/server-linux/nl-nl/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e573e46e6c24b79ea096eee99465d851c45b28bde920b37816ad4f43d7eb0b09
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een tabelberekening gebruiken in een Tableau-dataverhaal

**Belangrijke wijzigingen voor Tableau Dataverhalen**

Tableau Dataverhalen zijn vanaf januari 2025 (2025.1) verouderd in Tableau Desktop, Tableau Cloud, en Tableau Server. Dankzij de vooruitgang in natuurlijke taaltechnologieën ontwikkelen we een verbeterde interface waarmee u gemakkelijker vragen kunt stellen over uw data en op de hoogte blijft van veranderingen. Zie [Hoe Tableau Pulse, mogelijk gemaakt door Tableau AI, de data-ervaring opnieuw vormgeeft](https://www.tableau.com/nl-nl/blog/tableau-pulse-and-tableau-ai) voor meer informatie.

U kunt een Tabelberekening gebruiken als een meetwaarde in een Tableau-dataverhaal naast de meetwaarde die u hebt gebruikt om de tabelberekening te maken.

1. Klik in de kaart Markeringen op de rechterkant van uw veld om een menu te openen en klik op Snelle tabelberekening.  
      
    ![Het menu dat wordt geopend als u met de rechtermuisknop op een veld in de kaart Markeringen klikt. Snelle tabelberekening is geselecteerd.](/tableau/next/nl-nl/server-linux/nl-nl/Img/data_stories_quick_tablecalc.png)

1. Nadat u uw tabelberekening hebt gemaakt, sleept u deze naar Meetwaarden in het deelvenster Data en wijzigt u de naam.  
      
    ![Een animatie van het slepen van de berekening van de container naar het deelvenster Data.](/tableau/next/nl-nl/server-linux/nl-nl/Img/data_stories_tablecalc_1.gif)

1. Sleep uw oorspronkelijke meetwaarde (bijvoorbeeld Verkoop) terug naar de container Rijen en sleep vervolgens uw nieuwe berekening (bijvoorbeeld Som van verkoop) naar de Knopinfo. Uw visualisatie blijft mogelijk hetzelfde, maar u hebt nu toegang tot de nieuwe meetwaarde.  
      
    ![Een animatie van het slepen van de meetwaarde naar de container.](/tableau/next/nl-nl/server-linux/nl-nl/Img/data_stories_tablecalc_2.gif)

1. Ga naar uw dashboard en sleep het Dataverhaal\-object op het dashboard. Beide meetwaarden verschijnen bij het maken van uw verhaal.