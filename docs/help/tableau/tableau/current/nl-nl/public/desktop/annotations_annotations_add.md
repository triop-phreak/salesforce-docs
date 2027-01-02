---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5609b211d5dd9fa72d28d8b2fb4353d31520595fccfdf63e6f609d8713e8b2b4
title: Annotaties toevoegen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/annotations_annotations_add.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/annotations_annotations_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f60507a7cc61a736d04b21694e6667e693b24f8d82e6cc8f942309135e0b985b
description: Add, edit, and format annotations to call out specific marks, points, or areas in a visualization.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Annotaties toevoegen

U kunt annotaties aan een visualisatie toevoegen om een specifieke markering of een specifiek punt aan te duiden, zoals een locatie op een kaart of een gebied, bijvoorbeeld een cluster van verspreide markeringen.

**Opmerking**: bij webauthoring kunt u annotaties maken en verwijderen door met de rechtermuisknop op de weergave te klikken (in een werkblad of op een dashboard) en vervolgens een punt- of markeringsannotatie te selecteren. Klik nogmaals met de rechtermuisknop op de annotatie om de annotatie te bewerken of te verwijderen. Het opmaken en verplaatsen van annotaties wordt momenteel niet ondersteund op het web.

Als u andere tekstelementen aan een visualisatie wilt toevoegen en deze wilt opmaken, raadpleegt u [Afzonderlijke onderdelen van de weergave opmaken](https://help.tableau.com/current/public/desktop/nl-nl/formatting_specific_titlecaption.htm).

## Een annotatie toevoegen

Een annotatie aan uw visualisatie toevoegen:

1. Klik in een werkblad met de rechtermuisknop (control + klik op Mac) op een datapunt of een plek in de visualisatie waar u een annotatie wilt toevoegen, selecteer Annoteren en selecteer vervolgens het soort annotatie dat u wilt toevoegen.
    
    Er zijn drie soorten annotaties in Tableau:
    
    - Markering: selecteer deze optie om een annotatie toe te voegen die aan de geselecteerde markering is gekoppeld. Deze optie is alleen beschikbaar als er een datapunt (markering) is geselecteerd.
    - Punt: selecteer deze optie om een specifiek punt in de weergave te annoteren.
    - Gebied: selecteer deze optie om een gebied in de visualisatie te annoteren, zoals een cluster van uitschieters of een doelgebied.
2. In het dialoogvenster Annotatie bewerken dat wordt geopend, typt u de annotatietekst.  
      
    Gebruik het menu Invoegen om dynamische variabelen in de annotatietekst in te voegen. De annotatie kan bijvoorbeeld datawaarden weergeven die worden bijgewerkt naarmate de onderliggende data verandert. De dynamische variabelen die beschikbaar zijn, zijn afhankelijk van of u een markering, punt of gebied annoteert.
3. Klik op OK als u klaar bent.
    
    De visualisatie wordt bijgewerkt met uw annotatie.
    
    ![Het proces om een markering te annoteren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/annotate1.gif)

## Een annotatie bewerken

Een annotatie bewerken:

1. Klik met de rechtermuisknop (control + klik op een Mac) op de annotatie in de visualisatie en selecteer Bewerken.
2. In het dialoogvenster Annotatie bewerken dat wordt geopend, bewerkt u de annotatietekst en klikt u vervolgens op **OK**.
    
    ![Het proces om de annotatie van een markering te bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/annotate2.gif)

## Een annotatie opnieuw ordenen

Nadat u een annotatie hebt toegevoegd, kunt u deze verplaatsen, het formaat ervan wijzigen, de lijn aanpassen en de tekst verplaatsen. Elke soort annotatie kan op verschillende manieren worden geordend en aangepast. In deze sectie wordt besproken hoe u elk soort annotatie kunt ordenen, het formaat ervan kunt wijzigen en het kunt wijzigen.

Markeringsannotatie

Wanneer u een markeringsannotatie selecteert, worden de hoofdtekst en de lijn geselecteerd en worden er verschillende formaatgrepen weergegeven. Gebruik deze grepen om het formaat van de hoofdtekst en de lijn te wijzigen.

![Pas het formaat van de markering aan voor het geselecteerde vak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_mark1.png)

#### De hoofdtekst herpositioneren

- Klik en sleep de hoofdtekst van de geselecteerde annotatie naar een nieuwe positie.
    
    ![Pas het formaat van de markering aan voor het geselecteerde vak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_mark2.png)

#### Het formaat van de hoofdtekst wijzigen

- Klik en sleep de formaatgrepen voor de hoofdtekst naar links en rechts. De tekst en hoogte worden automatisch aangepast aan de breedte van de hoofdtekst.
    
    ![Pictogram voor het aanpassen van het formaat van het geselecteerde vak, met de optie om het vak naar links of rechts aan te passen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_mark4.png)

#### Het formaat van de lijn wijzigen

- Klik en sleep de formaatgrepen voor de lijn. ![Pictogram van formaatgreep.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_mark5.png)
    
    ![Het formaat van een geselecteerd vak wordt aangepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_mark6.png)

Puntannotaties

Een puntannotatie markeert een specifiek punt in de weergave, zoals een referentielijn of een waarde op een as. Puntannotaties worden weergegeven als tekst met een lijn. Wanneer u een puntannotatie selecteert, worden er verschillende formaatgrepen weergegeven. Gebruik deze grepen om de hoofdtekst en de lijn te herpositioneren en het formaat ervan te wijzigen.

![Visualisatie met een puntannotatievak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_point1.png)

#### De hoofdtekst herpositioneren:

- Klik en sleep de hoofdtekst van de geselecteerde annotatie naar een nieuwe positie. Als u de hoofdtekst verplaatst, wordt de grootte van de lijn automatisch ook aangepast, zodat deze naar het specifieke punt dat u hebt geselecteerd blijft wijzen.
    
    ![Pictogrammen voor het verplaatsen van de hoofdtekst in een vak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_point2.png)

#### Het formaat van de hoofdtekst wijzigen:

- Klik en sleep de formaatgrepen ![Pictogram voor het aanpassen van de grootte van het vak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_mark3.png) aan de zijkant naar links en rechts. De tekst en hoogte worden automatisch aangepast aan de breedte van de hoofdtekst.
    
    ![Een tekstvak waarvan de grootte van de hoofdtekst wordt aangepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_point3.png)

#### Het eindpunt van de verplaatsen:

- Klik en sleep het eindpunt van de lijn ![Pictogram voor het aanpassen van de grootte van het vak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_mark3.png), zodat deze naar een nieuwe locatie wijst.
    
    ![Een tekstvak waarvan de grootte wordt aangepast met behulp van het eindpunt van de lijn. ](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_point4.png)

Gebiedsannotaties

Een gebiedsannotatie is een manier om een gebied in de weergave te highlighten of aan te duiden. Gebiedsannotaties zijn niet aan een bepaalde markering gekoppeld; deze annotaties worden zelfs vaak gebruikt om meerdere markeringen aan te duiden. Wanneer u een gebiedsannotatie selecteert, worden er verschillende formaatgrepen en twee tekstgrepen weergegeven. Gebruik deze grepen om het vak en de tekst te herpositioneren en het formaat ervan te wijzigen.

![Een spreidingsdiagram met een rood vak dat een cluster van datapunten highlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_area1.png)

#### Het vak herpositioneren

- Klik en sleep het vak van de geselecteerde annotatie naar een nieuwe positie.

![Een diagram van een gebiedsannotatie waarin een cluster van datapunten wordt gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_area2.png)

#### Het formaat van het vak wijzigen

- Klik en sleep een van de formaatgrepen van het vak. ![Pictogram voor het aanpassen van de grootte van het vak.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_mark3.png)

![Een spreidingsdiagram met een rood vak dat een cluster van datapunten highlight, waarbij het vak in de rechter benedenhoek van formaat wordt veranderd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_area3.png)

#### De tekst herpositioneren

- Klik en sleep de middelste tekstgreep ![Pictogram van formaatgreep.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_mark5.png) naar een nieuwe positie.

![Een spreidingsdiagram met een rood vak dat een cluster van datapunten highlight. De punten in het vak geven aan waar u naartoe kunt slepen om de grootte te wijzigen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_area4.png)

#### De tekstbreedte wijzigen

- Klik en sleep de rechtertekstgreep ![Pictogram van formaatgreep.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_mark5.png) naar links en rechts. De teksthoogte wordt automatisch aangepast aan de breedte.

![Een spreidingsdiagram met een rood vak dat een cluster van datapunten highlight en een titelvak dat naar rechts wordt gesleept om het formaat te wijzigen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/resize_area5.png)

## Annotaties opmaken

U kunt de tekst, de hoofdtekst en de lijn van een annotatie wijzigen. U kunt bijvoorbeeld opgeven of de hoofdtekst een vak moet zijn, een enkele rand moet hebben of helemaal niet zichtbaar moet zijn. Bovendien kunt u opgeven of de lijnen op markerings- en puntannotaties eindigen met een pijl, punt of een eenvoudige lijn.

**Annotaties opmaken:**

1. Selecteer een of meer annotaties, klik met de rechtermuisknop (control + klik op Mac) op een van de geselecteerde annotaties en selecteer vervolgens Opmaken.
    
    Het venster Opmaken wordt geopend aan de linkerkant van de werkruimte, boven het venster **Data**.
2. In het venster Opmaken gebruikt u de vervolgkeuzelijsten om lettertype-eigenschappen, tekstuitlijning, lijnstijl en arcering op te geven.
    
    ![Het proces om de annotatie van een markering te bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/annotate3.gif)

## Een annotatie verwijderen

Annotaties uit de visualisatie verwijderen:

1. Selecteer een of meer annotaties in de visualisatie.
2. Klik met de rechtermuisknop (control + klik op Mac) op een van de geselecteerde annotaties en selecteer Verwijderen.

## Zie ook

[Markeringslabel weergeven, verbergen en opmaken](https://help.tableau.com/current/public/desktop/nl-nl/annotations_marklabels_showhideworksheet.htm)