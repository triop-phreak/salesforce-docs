---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 751eb437cd879c9c04796d066eb5971a3416ae86437cec2f23e8e1f1f7771c9d
title: Parameters voor een kaartweergavevenster
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/Map_Viewport_Parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/Map_Viewport_Parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09cb558ef3cc59a88bcf10fd491c69e70370ad7debb5062018d010f5fecc2ee6
description: Use map viewport parameters to dynamically control the visible area of a map.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Parameters voor een kaartweergavevenster

## Wat is een kaartweergavevenster?

Een kaartweergavevenster in Tableau is het gebied van de kaart dat op dat moment zichtbaar is. Elke kaartinstantie heeft een eigen weergavevenster, ongeacht of de kaart op een werkblad of in een dashboard staat. U kunt een weergavevenster beschouwen als een venster waarvan de grootte en vorm kunnen variëren, zodat u verschillende delen van de kaart kunt bekijken. U kunt bijvoorbeeld een kaart bekijken waarbij u inzoomt op een specifieke regio, of u kunt de kaart bekijken waarbij u uitzoomt zodat u een groter deel van de geografie ziet. De kaart is hetzelfde, maar het gebied dat u kunt zien, is anders.

Kaartweergavevenster ingezoomd op een specifieke regio.  
  
![Kaartweergavevenster ingezoomd op de staat Washington.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/Map_Viewport_zoomed_in.png)

Kaartweergavevenster uitgezoomd om meer geografische informatie te tonen.  
  
![Kaartweergavevenster uitgezoomd om de Verenigde Staten, Canada en een deel van Zuid-Amerika te tonen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/map_viewport_zoomed_out.png)

Door dynamische kaartweergaveparameters te begrijpen en te gebruiken, kunt u aantrekkelijkere en interactieve kaartvisualisaties in Tableau maken.

## Voordelen van dynamische kaartweergaveparameters

Met de dynamische parameters voor kaartweergaven in Tableau kunt u een parameter voor ruimtelijke datawaarden instellen voor de rechthoek die uw kaartweergave is. Deze parameter wordt automatisch bijgewerkt bij elke zoom- en panactie op de kaart, niet alleen wanneer de werkmap wordt geopend. Het weergavevenster werkt ook wanneer u de kaartzoekfunctie gebruikt. Met deze functie kunt u meer interactieve en responsieve kaartvisualisaties maken.

Hier zijn enkele manieren waarop u dynamische kaartweergaveparameters kunt gebruiken:

**Punten filteren**: gebruik de [snijpuntenberekening](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_spatial.htm#intersects) om punten te filteren die de huidige kaartweergave kruisen.

**Markeringsgrootte aanpassen**: gebruik de [oppervlakteberekening](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_spatial.htm#area) om de tekengrootte aan te passen op basis van de grootte van uw weergavevenster.

**Nieuwe kaartpolygonen maken**: gebruik [ruimtelijke operatoren](https://help.tableau.com/current/pro/desktop/nl-nl/spatial_parameters.htm#spatial-operators) om verschillende kaartpolygonen te vergelijken en nieuwe polygonen te genereren op basis van het huidige weergavevenster.

**De parameter direct visualiseren**: u kunt de parameter visualiseren door deze in een berekening te gebruiken om het huidige weergavevenster te bekijken.

**Meerdere kaarten synchroniseren**: selecteer één kaart als uw weergavevenster en gebruik dit venster om de data van de andere kaart te filteren. Hiermee weet u zeker dat de tweede kaart wordt bijgewerkt op basis van het gebied dat op de eerste kaart wordt weergegeven.

In deze afbeelding wordt één kaart gebruikt als parameter voor het weergavevenster. Als u in- en uitzoomt en pant op de kaart van de metro van New York, worden de wijzigingen ook op de kaart van de scholen in New York doorgevoerd.  
  
![Twee kaarten op een dashboard. Op de ene kaart staan scholen in New York afgebeeld, op de andere de metro in New York. Beide items zijn ingezoomd op hetzelfde niveau en omdat het kaartweergavevenster de kaarten heeft gesynchroniseerd, wordt het andere item ook gepand en gezoomd wanneer u de parameter voor het kaartweergavevenster op één van beide items gebruikt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/Map_Viewport_Parameter_sync_maps.png)

## Hoe maakt u een dynamische parameter voor het kaartweergavevenster?

1. Ga naar het deelvenster Data en selecteer de vervolgkeuzepijl in de rechterbovenhoek. Selecteer Parameter maken.
2. Geef uw parameter een naam in het dialoogvenster Parameter maken.
3. Stel het datatype in op Ruimtelijke waarde.
4. Stel Toegestane waarden in op Alle.
    
    Opmerking: Lijst is niet compatibel met dynamische kaartweergaveparameters
5. Ga naar Dynamische waarde, vouw het menu Kaartweergave uit en selecteer de kaart die u als weergave wilt gebruiken.  
      
    ![Maak een parameterdialoog met de opties voor het datatype ingesteld op ruimtelijk en de toegestane waarden op alles. Het menu Dynamische waarde wordt uitgebreid om kaartweergavevensters weer te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/Map_Viewport_Parameter.png)

> [!TIP]
> 
> Tip: als u de kaart die u wilt gebruiken niet ziet, ga dan naar het werkblad om het venster te initialiseren. Vervolgens kunt u het parameterdialoogvenster opnieuw openen. Uw kaartweergave wordt dan getoond.

Stel de parameterwaarde niet in via een besturingselement of actie. Parameterwaarden veranderen bij elke zoom- en panactie op de kaart. Elke waarde die via besturingselementen of acties wordt ingesteld, wordt overschreven met de waarde van de kaartweergave.

Zie [Parameters maken](https://help.tableau.com/current/pro/desktop/nl-nl/parameters_create.htm) voor meer informatie over het maken van parameters en het weergeven van een parameterbesturingselement op een visualisatie.

Zie [Ruimtelijke parameters en operators](https://help.tableau.com/current/pro/desktop/nl-nl/spatial_parameters.htm) voor meer informatie over ruimtelijke parameters en operators.