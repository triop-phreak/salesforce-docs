---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cbcf13203bcd12e86ca710f2aeb7025ac7b49a8b964e99c76215492ce411dcd9
title: Deelvenster Analyse
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/environ_workspace_analytics_pane.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/environ_workspace_analytics_pane.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f6978f7b2495e81bf576b1418061b7e7e3c1e4c38864fe214573e9124043d2c
description: Use the Analytics pane to add reference lines, trend lines, forecasts, and box plots to a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Geavanceerde analyse toepassen op een weergave (deelvenster Analyse)

Vanuit het deelvenster Analyse kunt u referentielijnen, boxplots, trendlijnen, prognoses en andere items naar uw weergave slepen.Schakel tussen het deelvenster Data en het deelvenster Analyse door op de tabbladen bovenaan de linkerzijbalk te klikken.

![Het deelvenster Analyse met opties voor het toevoegen van analyse-objecten aan de weergave.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/environ_analytics_pane.png)

Het Tableau Desktop\-deelvenster Analyse

In Tableau Desktop zijn de opties voor het toevoegen van analyseobjecten aan de weergave beschikbaar in het deelvenster of menu Analyse, of in context in de weergave.Referentielijnen en -banden zijn bijvoorbeeld beschikbaar wanneer u een as bewerkt, en trendlijnen en prognoses zijn beschikbaar via het menu Analyse.

Het deelvenster Analyse biedt toegang via drag-and-drop voor de verschillende opties.

Op het web zijn de meeste analyseobjecten beschikbaar via het deelvenster Analyse.

## Een analyseobject toevoegen aan de weergave

Om een item toe te voegen vanuit het deelvenster Analyse, sleept u het naar de weergave.Wanneer u een item vanuit het deelvenster Analyse sleept, toont Tableau de mogelijke bestemmingen voor dat item.De keuzemogelijkheden variëren afhankelijk van het type item en de huidige weergave.

In een eenvoudig geval biedt het doelgebied voor neerzetten de volgende drie opties:

![Visualisatie met een mediaan met de pil Kwartielen die naar het vel is gesleept.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/analytics_drop_options_simple.png)

De termen Tabel, Deelvenster en Cel definiëren het bereik voor het item:

![Drie staafdiagrammen waarin de verkopen voor drie regio's in 2009 en 2010 worden vergeleken. De gemiddelde verkopen voor de hele tabel, per venster en per cel worden weergegeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/reflines_scope1.png)

Voor een ingewikkeldere weergaven (bijvoorbeeld een weergave met dubbele assen) toont Tableau u een doelgebied voor neerzetten dat er als volgt uitziet:

![Voeg een mediaan toe met kwartielopties die worden weergegeven voor de tabel, het deelvenster en de cel.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/analytics_drop_options.png)

Als u het item in een van de drie grotere vakken in de koptekst bovenaan het doelgebied neerzet, bijvoorbeeld in het vak Tabel, wordt er voor elke as een aparte mediaan met kwartielen toegevoegd:

![Een lijndiagram geeft visueel de correlatie weer tussen winst en omzet in de loop van de tijd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/analytics_drop_table_result_497x310.png)

Maar als u het item in een van de zes onderste vakken neerzet die zijn uitgelijnd met een specifieke meetwaarde, wordt de mediaan met kwartielen alleen toegevoegd op de overeenkomstige as met het opgegeven bereik.

## Een analyseobject verwijderen uit de weergave

U kunt een analyseobject verwijderen uit de weergave door op Ongedaan maken te klikken. U kunt het object ook uit de weergave slepen om het te verwijderen.

U kunt ook op een item klikken en Verwijderen selecteren in de knopinfo.

**Opmerking**: Sommige items in het deelvenster Analyse (Mediaan met kwartielen en Gemiddelde met 95% betrouwbaarheidsinterval) voegen zowel een referentielijn als een referentiedistributie toe.Tenzij u Ongedaan maken gebruikt, moet u deze items afzonderlijk verwijderen.

## Een analyseobject in de weergave bewerken

Om een item te bewerken dat u hebt toegevoegd vanuit het deelvenster Analyse, klikt u op het item en selecteert u Bewerken in de knopinfo.Zie voor aanvullende bewerkingsopties de sectie voor een bepaald itemtype onder de definities van analyseobjecten hieronder.

## Definities van analyseobjecten

De volgende items kunnen uit het deelvenster Analyse worden gesleept en neergezet in de weergave.Als een analyseobject niet kan worden toegepast op de huidige configuratie van velden in de weergave, is het niet beschikbaar.

### Constante lijn

Voegt één of meer constante lijnen toe aan de weergave.U kunt een constante lijn toevoegen voor een specifieke meetwaarde, voor alle meetwaarden of voor datumdimensies.Wanneer u een constante lijn toevoegt, toont Tableau het veld Waarde waarin u de waarde voor de constante kunt opgeven:

![Waardeveld met een handmatig ingevoerde datum.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/analytics_drop_constant.png)

In Tableau Desktop is de Waardeprompt voor een datumwaarde een kalenderbedieningselement:

![Waardeveld met een kalender voor het selecteren van een constante datumwaarde.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/analytics_drop_constant_date.png)

U kunt op een resulterende constante lijn klikken en Bewerken of Verwijderen selecteren.In Tableau Desktop is er een derde optie: Opmaak.Door Bewerken te selecteren, wordt het dialoogvenster Referentielijn bewerken geopend.Zie [Bestaande referentielijnen, -banden en -distributies bewerken](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) in het artikel **Referentielijnen, -banden, -distributies en -vakken** voor details.Een andere manier om een lijn Tableau Desktop te bewerken, is door met de rechtermuisknop (Control+Klik op Mac) op de relevante as te klikken en Referentielijn bewerken te selecteren.

### Gemiddelde lijn

Voegt één of meer gemiddelde lijnen toe aan de weergave.U kunt een gemiddelde lijn toevoegen voor een specifieke meetwaarde of voor alle meetwaarden.

U kunt op een resulterende gemiddelde lijn klikken en een andere aggregatie selecteren, bijvoorbeeld Totaal of Som.U kunt ook Bewerken of Verwijderen selecteren.In Tableau Desktop is er een derde optie: Opmaak.Door Bewerken te selecteren, wordt het dialoogvenster Referentielijn bewerken geopend.Zie [Bestaande referentielijnen, -banden en -distributies bewerken](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) in het artikel **Referentielijnen, -banden, -distributies en -vakken** voor details.Een andere manier om een lijn Tableau Desktop te bewerken, is door met de rechtermuisknop (Control+Klik op Mac) op de relevante as te klikken en Referentielijn bewerken te selecteren.

### Mediaan met kwartielen

Voegt een of meer sets met mediaanlijnen en distributiebanden toe aan de weergave.U kunt een mediaan met kwartielen toevoegen voor een specifieke meetwaarde of voor alle meetwaarden.

De distributiebanden worden berekend als kwartielen; de middelste twee kwartielen zijn gearceerd.

U kunt op een resulterende mediaanlijn of distributie klikken en Bewerken of Verwijderen selecteren.In Tableau Desktop is er een derde optie: Opmaak.Mediaanlijnen en distributies moeten afzonderlijk worden bewerkt, opgemaakt of verwijderd.Door Bewerken te selecteren, wordt het dialoogvenster Referentielijn bewerken geopend.U moet op de buitenste rand van een distributieband klikken om de opties te zien. Klikken in het midden van de band heeft geen effect.Zie [Bestaande referentielijnen, -banden en -distributies bewerken](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) in het artikel **Referentielijnen, -banden, -distributies en -vakken** voor details.Een andere manier om een lijn of distributie in Tableau Desktop te bewerken is door met de rechtermuisknop (Control+Klik op Mac) op de relevante as te klikken en Referentielijn bewerken te selecteren.Een submenu biedt u twee keuzes: Kwartielen en Mediaan.

Zie [Referentiedistributies toevoegen](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm#Add_Reference_Distributions) in het artikel **Referentielijnen, -banden, -distributies en -vakken** voor informatie over distributietypen, waaronder kwartielen.

### Boxplot

Voegt een of meer boxplots toe aan de weergave.U kunt boxplots toevoegen voor een specifieke meetwaarde of voor alle meetwaarden.Het bereik van een boxplot is altijd Cel (en nooit Tabel of Deelvenster).

Klik of wijs met de muis naar een van de horizontale lijnen in de boxplot om statistische informatie over de whiskers, kwartielen en mediaan te bekijken.

U kunt ook Bewerken of Verwijderen selecteren wanneer u op een lijn klikt.In Tableau Desktop is er een derde optie: Opmaak.Door Bewerken te selecteren, wordt het dialoogvenster Referentielijn bewerken geopend.Een andere manier om een boxplot in Tableau Desktop te bewerken, is door met de rechtermuisknop (Control+Klik op Mac) op de relevante as te klikken en Referentielijn bewerken te selecteren.

**Opmerking**: In Tableau Desktop zijn er twee items met de naam Boxplot in het deelvenster Analyse.Voor de optie Boxplot in de sectie Samenvatten voegt Tableau automatisch een boxplot toe voor het opgegeven doel.Voor de optie Boxplot in de sectie Aangepast opent Tableau het dialoogvenster nadat u een doel hebt opgegeven.

### Totalen

Voegt totalen toe aan de weergave.Wanneer u totalen toevoegt, zijn de neerzetopties Subtotalen, Eindtotalen van kolommen en Eindtotalen van rijen.

Zie [Totalen weergeven in een visualisatie](https://help.tableau.com/current/public/desktop/nl-nl/calculations_totals_grandtotal_turnon.htm) voor details.

Om totalen te verwijderen, klikt u op de relevante kolom- of rijkop en selecteert u Verwijderen.

In Tableau Desktop kunt u ook op een kolom- of rijkop met totalen klikken nadat u totalen hebt toegevoegd en de aggregatie instellen via de knopinfo:

![Het vervolgkeuzemenu is uitgevouwen om de opties Automatisch, Som, Gemiddelde, Minimum en Maximum weer te geven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/analytics_pane_configure_totals.png)

### Gemiddelde met 95% betrouwbaarheidsinterval

Voegt een of meer sets met gemiddelde lijnen met distributiebanden toe. De distributiebanden worden geconfigureerd met een betrouwbaarheidsinterval van 95%.U kunt deze items toevoegen voor een specifieke meetwaarde of voor alle meetwaarden.

De distributiebanden van de betrouwbaarheidsinterval arceren de regio waarin het bevolkingsgemiddelde in 95% van de gevallen zal vallen.

U kunt op een resulterende gemiddelde lijn of distributie klikken en Bewerken of Verwijderen selecteren.In Tableau Desktop is er een derde optie: Opmaak.Door Bewerken te selecteren, wordt het dialoogvenster Referentielijn bewerken geopend.De gemiddelde lijnen en distributies moeten afzonderlijk worden bewerkt, opgemaakt of verwijderd.U moet op de buitenste rand van een distributieband klikken om de opties te zien. Klikken in het midden van de band heeft geen effect.Een andere manier om een lijn of distributie in Tableau Desktop te bewerken is door met de rechtermuisknop (Control+Klik op Mac) op de relevante as te klikken en Referentielijn bewerken te selecteren.Een submenu biedt u twee keuzes: Gemiddeld en 95% betrouwbaarheidsinterval.

U kunt lijnen en banden ook verwijderen door ze uit de weergave te slepen.

### Mediaan met 95% betrouwbaarheidsinterval

Voegt een of meer sets met mediaanlijnen met distributiebanden toe. De distributiebanden worden geconfigureerd met een betrouwbaarheidsinterval van 95%.U kunt deze items toevoegen voor een specifieke meetwaarde of voor alle meetwaarden.

De distributiebanden van de betrouwbaarheidsinterval arceren de regio waarin het bevolkingsmediaan in 95% van de gevallen zal vallen.

U kunt op een resulterende mediaanlijn of distributie klikken en Bewerken, Opmaken of Verwijderen selecteren.In Tableau Desktop is er een derde optie: Opmaak.Door Bewerken te selecteren, wordt het dialoogvenster Referentielijn bewerken geopend.De mediaanlijnen en distributies moeten afzonderlijk worden bewerkt, opgemaakt of verwijderd.U moet op de buitenste rand van een distributieband klikken om de opties te zien. Klikken in het midden van de band heeft geen effect.Een andere manier om een lijn of distributie in Tableau Desktop te bewerken is door met de rechtermuisknop (Control+Klik op Mac) op de relevante as te klikken en Referentielijn bewerken te selecteren.Een submenu biedt u twee keuzes: Mediaan en 95% betrouwbaarheidsinterval.

U kunt lijnen en banden ook verwijderen door ze uit de weergave te slepen.

### Trendlijn

Voegt één of meer trendlijnen toe aan de weergave.Wanneer u trendlijnen toevoegt, geven de neerzetopties de trendlijnmodeltypen aan die beschikbaar zijn in Tableau: Lineair, Logaritmisch, Exponentieel en Polynomiaal.Voor sommige weergaven is slechts een deel van deze opties beschikbaar.

Zie [Trendlijnmodeltypen](https://help.tableau.com/current/public/desktop/nl-nl/trendlines_add.htm#modeltype) voor details.

Klik op een trendlijn om deze te verwijderen of te bewerken, of om een statistische definitie te bekijken.U kunt een trendlijn ook verwijderen door deze uit de weergave te slepen.

### Prognose

Voegt een prognose toe aan de weergave.Deze optie is alleen beschikbaar in Tableau Desktop, niet wanneer u een weergave op het web bewerkt.Prognoses maken is alleen mogelijk als er ten minste één meetwaarde in de weergave aanwezig is.

Prognoses maken wordt niet ondersteund voor weergaven op basis van multidimensionale databronnen.Bovendien mag de weergave geen van de volgende items bevatten:

- Tabelberekeningen
- Gedesaggregeerde meetwaarden
- Percentageberekeningen
- Eindtotalen of subtotalen
- Datumwaarden met aggregatie ingesteld op Exacte datum

Een tijdreeks met null-waarden brengt ook beperkingen met zich mee.

Zie [Prognoses maken](https://help.tableau.com/current/public/desktop/nl-nl/forecasting.htm) voor details.

Om een beschrijving van de huidige prognose te verwijderen, te bewerken of te lezen, gaat u naar het menu Analyse en selecteert u Prognose.

### Aangepaste referentielijn

U kunt referentielijnen toevoegen voor een specifieke meetwaarde of voor alle meetwaarden in de weergave.

Nadat u een referentielijn uit het deelvenster Analyse hebt gesleept en neergezet op een doel, opent Tableau automatisch een dialoogvenster Bewerken.Zie [Een referentielijn toevoegen](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm#Add_a_Reference_Line) in het artikel **Referentielijnen, -banden, -distributies en -vakken** voor informatie over de beschikbare opties.Om later terug te keren naar dit dialoogvenster, klikt u op de lijn en selecteert u Bewerken.

### Aangepaste referentieband

U kunt referentiebanden toevoegen voor een specifieke meetwaarde of voor alle meetwaarden in de weergave.

Nadat u een referentieband uit het deelvenster Analyse hebt gesleept en neergezet op een doel, opent Tableau automatisch het dialoogvenster.Zie [Referentiebanden toevoegen](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm#Add_Reference_Bands) in het artikel **Referentielijnen, -banden, -distributies en -vakken** voor informatie over de beschikbare opties.Om later terug te keren naar dit dialoogvenster, klikt u op de band en selecteert u Bewerken.Klik op de buitenste rand van een referentieband om de opties te zien. Als u in het midden van de band klikt, heeft dat geen effect.

### Aangepaste distributieband

U kunt referentiedistributies toevoegen voor een specifieke meetwaarde of voor alle meetwaarden in de weergave.

Nadat u een referentiedistributie uit het deelvenster Analyse hebt gesleept en neergezet op een doel, opent Tableau automatisch het dialoogvenster.Zie [Referentiedistributies toevoegen](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm#Add_Reference_Distributions) in het artikel **Referentielijnen, -banden, -distributies en -vakken** voor informatie over de beschikbare opties.Om later terug te keren naar dit dialoogvenster, klikt u op de band en selecteert u Bewerken.Klik op de buitenste rand van een distributieband klikken om de opties te zien. Als u in het midden van de band klikt, heeft dat geen effect.

### Aangepaste boxplot (snorrendoos)

In Tableau Desktop (maar niet wanneer u een weergave op het web bewerkt) kunt u een boxplot slepen vanuit het deelvenster Analyse en deze neerzetten op een doel.(Houd er rekening mee dat u op het web een boxplot kunt toevoegen via de sectie Samenvatten in het deelvenster Analyse.)Wanneer u een boxplot vanuit de sectie Aangepast sleept, opent Tableau automatisch het dialoogvenster Referentielijn, band of vak bewerken.Zie [Een boxplot toevoegen](https://help.tableau.com/current/public/desktop/nl-nl/reference_lines.htm#Add_a_Box_Plot) in het artikel **Referentielijnen, -banden, -distributies en -vakken** voor informatie over de beschikbare opties.Het bereik van een boxplot is altijd Cel (en nooit Tabel of Deelvenster).

Klik op een van de horizontale lijnen in de boxplot om statistische informatie over de whiskers, kwartielen en mediaan te bekijken.

Om later terug te keren naar dit dialoogvenster, klikt u op de band en selecteert u Bewerken.