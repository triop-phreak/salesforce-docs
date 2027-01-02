---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fa470c48a7484996f3673fe609543303b3cb88bae8c3c558006ea26ff8746e0
title: "Snelle start: Puntengrafieken"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed8b588df909af20fb07c3c6ecd8b87d637b79c9e76dbb0b427616ac6385c8e0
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
    
    ![Een visualisatie met een puntengrafiek die het inkomend toerisme per regio aanduidt.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/bullet_graph2.png)

### Controleer uw werk. Bekijk stappen 3-7 hieronder:

![Maak een puntengrafiek in Tableau.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/bullet_graph1.gif)

Opmerking: in Tableau 2020.2 en hoger worden Dimensies en Meetwaarden niet meer als labels weergegeven in het deelvenster Data. Velden worden weergegeven per tabel of map.

### Referentielijnvelden omwisselen

Soms wilt u de velden van de referentielijnen omwisselen. Zo kunt u bijvoorbeeld inkomend toerisme weergegeven als referentiedistributie in plaats van als een staafdiagram.

Om de twee meetwaarden om te wisselen, klikt u met de rechtermuisknop (control-klik op de Mac) op de as en selecteert u Referentielijnvelden omwisselen.

![Contextmenu voor puntengrafiek met de optie 'Referentielijnvelden omwisselen' gehighlight](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/bulletgraph3_qs.png)

### De distributie bewerken

Klik met de rechtermuisknop (control-klik op de Mac) op de as in de weergave en selecteer Referentielijn bewerken en selecteer vervolgens een van de referentielijnen die u wilt wijzigen.

![Dialoogvenster Referentielijn, Band of Vak bewerken met de optie Berekeningswaarde geselecteerd om aan te geven dat percentages van 60 en 80% van de gemiddelde budgetomzet zijn ingesteld.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/bulletgraph4_qs.png)