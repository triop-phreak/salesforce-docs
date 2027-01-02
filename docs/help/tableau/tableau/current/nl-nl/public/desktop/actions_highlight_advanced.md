---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24fb29f01cc8b81ffc1d811a238feb026e6e8e4fdf10aa372da8c4178b052ba9
title: Geavanceerde highlightacties maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/actions_highlight_advanced.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/actions_highlight_advanced.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c62e9b794bb7682330dbd5dc679812521d817b8a341899f73a09eef703aece63
description: Create advanced highlight actions specifying source sheets, target sheets, and matching fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Geavanceerde highlightacties maken

U kunt meer geavanceerde highlightacties definiëren met behulp van het dialoogvenster Acties. Daar kunt u bron- en databladen opgeven en de velden die u wilt gebruiken voor het highlighten. Volg de onderstaande stappen om een highlightactie te maken.

1. Selecteer Werkblad > Acties op een werkblad. Selecteer Dashboard > Acties op een dashboard.
2. Klik in het dialoogvenster Acties op de knop Actie toevoegen en selecteer Highlighten.
    
    ![Optie om een highlighter-actie toe te voegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/highlightaction4.png)
3. Geef de actie een naam om deze te identificeren in het dialoogvenster Acties. Het is handig om een beschrijvende naam te kiezen, zoals: _Highlight producten die worden verzonden per bestelwagen_. U kunt variabelen uit een vervolgkeuzelijst selecteren en deze in de naam gebruiken. Dan worden deze ingevuld op basis van de waarden van het geselecteerde veld.
4. Selecteer het bronblad of de databron in de vervolgkeuzelijst. Als u een databron of een dashboardblad selecteert, kunt u daarin vervolgens afzonderlijke bladen selecteren.
    
    ![Er wordt een dialoogvenster weergegeven met opties waarmee u een highlighter-actie kunt toevoegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/highlightaction6.png)
5. Selecteer hoe u de actie wilt activeren. U kunt kiezen uit de volgende opties:
    
    - Aanwijzen met de muis - plaats de aanwijzer op een markering in de weergave om de actie uit te voeren. Deze optie werkt goed voor highlight- en filteracties in een dashboard.
    - Selecteren - klik op een markering in de weergave om de actie uit te voeren. Deze optie werkt goed voor alle soorten acties.
    - Menu - klik met de rechtermuisknop (Mac: houd Control ingedrukt en klik) op een geselecteerde markering in de weergave en selecteer vervolgens een optie in het contextmenu. Deze optie werkt goed voor filter- en URL-acties.
6. Selecteer een doelblad. Als u een dashboard selecteert, kunt u in het dashboard vervolgens afzonderlijke bladen selecteren.
    
    ![Doelbladen die beschikbaar zijn om te highlighten.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/highlightaction8.png)
7. Selecteer de velden die u wilt gebruiken voor het highlighten. U kunt kiezen uit de volgende opties:
    
    - Alle velden - Markeringen in het doelblad worden gehighlight als ze overeenkomen met de markeringen die in het bronblad zijn geselecteerd. Bij het bepalen van een overeenkomst wordt rekening gehouden met alle velden.
    - Datums en tijden - Markeringen in het doelblad worden gehighlight als hun datum en tijd overeenkomt met de datum en tijd van de markeringen die in het bronblad zijn geselecteerd. De bron- en doelwerkbladen kunnen elk slechts één datumveld hebben, maar de datumvelden kunnen verschillende namen hebben.
    - Geselecteerde velden - Markeringen in het doelblad worden gehighlight op basis van geselecteerde velden. Als u bijvoorbeeld gaat highlighten met het veld Verzendmethode, resulteert dat in een actie waarbij alle markeringen in het doelblad worden gehighlight die dezelfde verzendmethode hebben als de geselecteerde markering in het bronblad.
8. Als u klaar bent, klikt u twee keer op OK om de dialoogvensters te sluiten en terug te keren naar de weergave.

## Zie ook

[Highlightacties](https://help.tableau.com/current/public/desktop/nl-nl/actions_highlight.htm)

[Datapunten in context highlighten](https://help.tableau.com/current/public/desktop/nl-nl/actions_highlight_highlighter.htm)