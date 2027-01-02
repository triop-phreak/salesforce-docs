---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aaafcf8944ead2f37521afc19a9e2866fde1eeb9f0b67cb69786b519dd01adde
title: Een boxplot maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcb20220090b96629b101b69b1c5f5390a4f68c391623d49530774f379e6aed1
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een boxplot maken

Gebruik boxplots, ook wel box-en-whiskerplots genoemd, om de distributie van waarden langs een as weer te geven.

Boxes (kaders) geven de middelste 50 procent van de data aan (dat wil zeggen, de middelste twee kwartielen van de distributie van de data). U kunt lijnen configureren, _whiskers_ genoemd, om alle punten binnen 1,5 keer het interkwartielbereik weer te geven (met andere woorden, alle punten binnen 1,5 keer de breedte van de aangrenzende box), of alle punten met de maximale omvang van de data, zoals getoond in de volgende afbeelding:

![Een boxplot die het gemiddelde gewicht per geslacht weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot1.png)

De basisbouwstenen voor een box- en whiskerplot zijn als volgt:

- **Markeringstype**: Cirkel
- **Container Kolommen**: Dimensie
- **Container Rijen**: Meetwaarde
- **Detail**: Dimensie
- **Referentielijn**: Boxplot. Zie [Referentielijnen, -banden, -distributies en -vakken](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm) voor informatie over het toevoegen van een referentielijn.

Volg deze stappen om een boxplot te maken die kortingen per regio en klantsegment weergeeft:

1. Maak verbinding met de databron Voorbeeld - Superstore (indien nodig kunt u deze downloaden van de [Tableau Public-pagina met voorbeelddata](https://public.tableau.com/app/learn/sample-data)).
2. Sleep de dimensie Segment naar Kolommen.
3. Sleep de meetwaarde Korting naar Rijen. Tableau maakt een verticale as en een staafdiagram: het standaard grafiektype wanneer de container Kolommen een dimensie en de container Rijen een meetwaarde bevat.
4. Klik op het veld Korting op de container Rijen en plaats de muis boven Meetwaarde (Som). Verander vervolgens de aggregatie in **Gemiddeld**.
5. Sleep de dimensie Regio naar Kolommenen zet het neer aan de rechterkant van Segment. Nu hebt u een hiërarchie met twee niveaus van dimensies, van links naar rechts in de weergave, met regio's (onderaan weergegeven) die genest zijn in segmenten (bovenaan weergegeven).
6. Klik op Laten zien in de werkbalk en selecteer vervolgens het diagramtype Box- en whiskerplot.
    
    ![Laten zien-raster met grafiekopties, waarbij de optie voor het maken van een boxplot is geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot_1.png)
    
    Tableau geeft de boxplot weer:
    
    ![Een boxplot die de gemiddelde korting per segment illustreert.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot_2_10.0.png)

Merk op dat er slechts een paar markeringen in elke boxplot staan. Ook heeft Tableau Regio van de container Kolommen opnieuw toegewezen aan de kaart **Markeringen**. Toen u het diagramtype veranderde in een boxplot, heeft Tableau bepaald wat de afzonderlijke markeringen in de plot moesten vertegenwoordigen. Er werd bepaald dat de markeringen regio's moesten vertegenwoordigen. Wij zullen dat veranderen.

1. Sleep Regio van de kaart **Markeringen** terug naar Kolommen, rechts van Segment.
    
    ![Een boxplot die de gemiddelde korting per segment en regio weergeeft.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot_3_10.0.png)
    
    De horizontale lijnen zijn afgevlakte boxplots, wat gebeurt als boxplots gebaseerd zijn op één enkele markering. Boxplots zijn bedoeld om een distributie van data weer te geven, en dat kan lastig zijn als data geaggregeerd zijn, zoals in de huidige weergave.
2. Selecteer Analyse > Meetwaarden aggregeren om data te desaggregeren. Hiermee wordt aggregatie in- of uitgeschakeld. Aangezien data standaard worden geaggregeerd in Tableau, worden de data de eerste keer dat u deze opdracht selecteert, gedesaggregeerd. Zie [Data desaggregeren](https://help.tableau.com/current/public/desktop/nl-nl/calculations_aggregation.htm#DisAggData) voor meer informatie.
    
    In plaats van één enkele markering voor elke kolom in de weergave ziet u nu een reeks markeringen, één voor elke rij in uw databron.
    
    ![Een boxplot waarin de korting per segment en regio wordt weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot_4_10.0.png)
    
    De weergave toont nu de informatie die we willen zien. De overige stappen maken de weergave leesbaarder en aantrekkelijker.
3. Klik op de knop Omwisselen ![De knop Assen omwisselen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/environ_swap.png) om de assen te verwisselen. De boxplots lopen nu van links naar rechts:
    
    ![Een boxplot waarin de korting per segment en regio wordt weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot_5_10.0.png)
4. Klik met de rechtermuisknop (Control-klik op een Mac) op de onderste as en selecteer Referentielijn bewerken.
5. Selecteer in het dialoogvenster Referentielijn, band of vak bewerken in de vervolgkeuzelijst Invullen een interessant kleurenschema.
    
    ![Het dialoogvenster Boxplot bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot_6_10.0.png)
    
    Zie [Een boxplot toevoegen](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm#Add_a_Box_Plot) in het artikel **Referentielijnen, -banden, -distributies en -vakken** voor meer informatie.

Nu is uw weergave compleet:

![Een horizontale boxplot geeft kortingen per segment en regio weer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/boxplot_7_10.0.png)

Zie [Referentielijnen, -banden, -distributies en -vakken](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm) voor meer informatie over boxplots.