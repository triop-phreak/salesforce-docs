---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1a006db3747b775e62455c58be7d867cab40b1f2181815d363a86a8265f1c24
title: "Snelle start: Puntengrafieken"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c48f9d622edc9521b2b6319e7e05f628adfb1ea519b52a190a9d3811129ba746
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een puntengrafiek maken

Een puntengrafiek is een variant op een staafdiagram die is ontwikkeld om meetinstrumenten en meters op het dashboard te vervangen. Een puntengrafiek is handig om de prestaties van een primaire meetwaarde te vergelijken met een of meer andere meetwaarden. Deze grafiek bestaat uit één meetwaarde die de balken vormt en een tweede meetwaarde die wordt weergegeven als een referentielijn met verdelingsbanden. Zie [Puntengrafieken](https://www.tableau.com/nl-nl/chart/what-is-bullet-graph) op de website van Tableau voor meer informatie over het maken of lezen van een puntengrafiek. Hieronder ziet u één puntengrafiek waarin u kunt zien hoe de inkomend toerisme zich verhoudt tot uitgaand toerisme.

De basisbouwstenen voor een puntengrafiek zijn als volgt:

- **Markeringstype**: Staaf (of automatisch)
- **Container Kolommen**: Eerste meetwaarde
- **Container Rijen**: Dimensie
- **Detail** En **referentielijn met distributiebanden**: Tweede meetwaarde

Volg deze stappen om een puntengrafiek te maken:

1. Maak verbinding met de databron Wereldwijde indicatoren.
2. Navigeer naar een nieuw werkblad.
3. In het deelvenster **Data** gaat u naar de map **Ontwikkeling** en selecteert u beide velden Inkomen toerisme en Uitgaand toerisme. (Houd de Shift-toets ingedrukt om meerdere velden te selecteren.)
4. Selecteer Laten zien in de rechterbovenhoek van de werkbalk.
5. Selecteer **Puntengrafiek** in Laten zien.
6. Klik opnieuw op Laten zien om te sluiten.
7. Sleep Regio vanuit het deelvenster **Data** naar de container Rijen.
    
    Het diagram wordt bijgewerkt en ziet er als volgt uit:
    
    ![Een visualisatie met een puntengrafiek die het inkomend toerisme per regio aanduidt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bullet_graph2.png)

### Controleer uw werk. Bekijk stappen 3-7 hieronder:

![Maak een puntengrafiek in Tableau.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bullet_graph1.gif)

Opmerking: in Tableau 2020.2 en hoger worden Dimensies en Meetwaarden niet meer als labels weergegeven in het deelvenster Data. Velden worden weergegeven per tabel of map.

### Referentielijnvelden omwisselen

Soms wilt u de velden van de referentielijnen omwisselen. Zo kunt u bijvoorbeeld inkomend toerisme weergegeven als referentiedistributie in plaats van als een staafdiagram.

Om de twee meetwaarden om te wisselen, klikt u met de rechtermuisknop (control-klik op de Mac) op de as en selecteert u Referentielijnvelden omwisselen.

![Contextmenu voor puntengrafiek met de optie 'Referentielijnvelden omwisselen' gehighlight](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bulletgraph3_qs.png)

### De distributie bewerken

Klik met de rechtermuisknop (control-klik op de Mac) op de as in de weergave en selecteer Referentielijn bewerken en selecteer vervolgens een van de referentielijnen die u wilt wijzigen.

![Dialoogvenster Referentielijn, Band of Vak bewerken met de optie Berekeningswaarde geselecteerd om aan te geven dat percentages van 60 en 80% van de gemiddelde budgetomzet zijn ingesteld.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/bulletgraph4_qs.png)