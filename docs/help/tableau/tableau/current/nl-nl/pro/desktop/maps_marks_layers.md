---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2827da43fdc0093471e066967d8e4145ed106b52de6a5d70769133202f5fd8a
title: Geografische lagen maken voor kaarten
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/maps_marks_layers.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/maps_marks_layers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 622ade25a3159b55f3b7c94539982dd688715d91f272f904089c58622b194727
description: Create geographic marks layers to overlay multiple layers of data on a map.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Geografische lagen maken voor kaarten

Wanneer u meerdere lagen met geografische data aan een kaart wilt toevoegen, gebruikt u markeringslagen op de kaart Markeringen. Markeringslagen fungeren als transparante overlays. Elke laag functioneert onafhankelijk en kan zijn eigen markeringstype, bijschriften en kleur hebben.

Opmerking:

- Markeringslagen kunnen alleen worden gebruikt met geografische data.
- Velden kunnen worden gedeeld tussen markeringslagen. Maar alle filters die u op een veld toepast, worden op alle markeringslagen toegepast.

## Een weergave maken met markeringslagen

Terwijl u een kaart maakt, worden opties voor het maken van markeringslagen beschikbaar wanneer u meer geografische velden aan de weergave toevoegt.

### Een markeringslaag toevoegen

1. Maak uw eerste kaart in de weergave. Beschouw dit als de basislaag.
2. Sleep een geografisch veld naar de weergave. U ziet nu het besturingselement Een markeringslaag toevoegen in de linkerbovenhoek van de weergave.
3. Zet het geografische veld neer op het besturingselement Een markeringslaag toevoegen. Er wordt een nieuwe markeringslaag toegevoegd aan de kaart Markeringen en de laag wordt weergegeven in de weergave.
    
    ![Een markeringslaag toevoegen aan een kaart.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_3.gif)

### Voorbeeld: werken met markeringslagen

De volgende walkthrough gebruikt de voorbeeldwerkmap [Marks Layers Example (Voorbeeld van markeringslagen)](https://help.tableau.com/samples/en-us/map_layers/Marks_Layers_Example.twbx).

1. Open de werkmap Marks Layers Example. Er wordt gebruikgemaakt van een verbinding met een geografische databron.
2. Sleep het veld Neighborhood Geometry naar de weergave. Hierdoor wordt een kaart in de weergave gemaakt.
3. Sleep het veld Neighborhood Names naar Kleur op de kaart Markeringen.
4. Sleep het veld Building Geometry naar de weergave. Het neerzetpunt Een markeringslaag toevoegen wordt in de linkerbovenhoek van de weergave weergegeven.
    
    ![Een markeringslaag toevoegen aan een kaart.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_3.gif)
    
    De kaart Markeringen bevat nu twee lagen: Boston\_Buildings.Building Geometry en Boston\_Neighborhoods.Neighborhood Geometry.
    
    ![Een tweede markeringslaag op de kaart Markeringen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_5_250x361.png)
5. Voeg nog een datalaag toe aan de weergave. Sleep Community Centers Geometry naar de weergave. Opmerking: U kunt het geografische veld ook snel met de rechtermuisknop aanklikken en in het vervolgkeuzemenu klikken op Toevoegen aan nieuwe laag.
    
    ![Een menu met opties om een laag of een werkblad toe te voegen, een laag te hernoemen, een laag te verbergen en een laag te maken.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_4_250x291.png)
6. Klik in de voorbeeldwerkmap op de nieuwe laag om de opties voor Markeringen te openen. Sleep het veld Community Centers Name naar Kleur.
7. Als u het markeringstype wilt wijzigen, klikt u op de vervolgkeuzepijl van het markeringstype en selecteert u Vorm. Klik op het veld Vorm op de kaart Markeringen voor deze laag en selecteer de vetgedrukte 'X'.
    
    ![Een kaart met twee assen van de wijken van Boston.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_6_600x422.png)

Het markeringstype, de kleur en de opmaak van elke laag kunnen onafhankelijk van elkaar worden geconfigureerd. Als u de vormgeving van een laag wilt wijzigen, klikt u op die laag om de bijbehorende kaart Markeringen uit te vouwen. Vervolgens sleept u een geografisch veld naar een van de eigenschappen van de kaart Markeringen, zoals Kleur.

## De selectie van markeringen in lagen regelen

Nadat u lagen aan de weergave hebt toegevoegd, wilt u mogelijk bepalen hoe de gebruiker met de lagen omgaat. Met één laag kunt u eenvoudig één markering selecteren om extra informatie te krijgen, zoals een bijschrift of tekstlabel. In het geval van meerdere lagen is het echter wellicht minder handig als uw doelgroep alle markeringen op alle lagen kan selecteren. In de instellingen voor markeringslagen kunt u bepalen hoe uw gebruikers met lagen omgaan.

Er zijn twee manieren om te bepalen hoe een gebruiker lagen in de weergave selecteert.

### Markeringsselectie uitschakelen

Klik op de kaart Markeringen op de vervolgkeuzepijl voor een laag en selecteer vervolgens Selectie wissen. Zo wordt voorkomen dat gebruikers markeringen uit die laag in de weergave selecteren.

![Afbeeldingen met de optie Selectie wissen in het keuzemenu.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_7_250x394.png)

### Een laag verbergen

Alle markeringen op een laag verbergen

1. Klik op de kaart Markeringen op het pictogram Zichtbaarheid van laag controleren links van de naam van de laag.
    
    Het pictogram wordt zichtbaar wanneer u de laag selecteert op de kaart Markeringen en blijft zichtbaar wanneer de zichtbaarheid van de laag is uitgeschakeld.
2. Klik nogmaals op het pictogram om een laag weer te geven.

![Animatie van het verbergen van een laag.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_8.gif)

## Laaginstellingen wijzigen

Nadat u een kaart met meerdere lagen hebt gemaakt, kunt u de volgorde van de lagen wijzigen, de naam van de lagen wijzigen, lagen verwijderen of lagen verbergen.

### Laagvolgorde wijzigen

Tableau geeft de lagen weer op basis van hun volgorde op de kaart Markeringen. Markeringen in lagen bovenaan de lijst worden boven markeringen in lagen lager op de lijst weergegeven. De volgorde van lagen wijzigen

1\. Klik op de kaart Markeringen op een laagnaam en sleep deze totdat de oranje indicatorpijl wordt getoond. Oranje geeft aan waar de laag naartoe verplaatst kan worden.

2\. Zet de laag neer op de nieuwe locatie. Opmerking: Als u de verplaatsing wilt annuleren terwijl u de laag sleept, zet u de laag neer op een ander deel van de weergave (waar de oranje indicatorpijl niet wordt weergegeven).

![Een animatie van het opnieuw ordenen van lagen in het menu Markeringen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_9.gif)

### Namen van lagen wijzigen

Wanneer een nieuwe laag wordt gemaakt, wijst Tableau automatisch een naam toe op basis van de tabel- en veldnaam. Bij grote databronnen kan het lastig zijn om veel verschillende lagen te beheren. U kunt dit gemakkelijker maken door de lagen een andere naam te geven en elke laag een unieke naam te geven. De naam van een laag wijzigen

1\. Klik op een laag op de kaart Markeringen en klik vervolgens op de vervolgkeuzepijl rechts van de naam van de laag.

2\. Selecteer Naam wijzigen, typ de nieuwe naam en druk dan op Enter.

![Een afbeelding met de optie Naam wijzigen in het vervolgkeuzemenu.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_10_250x392.png)

### Lagen verwijderen

Als een laag niet meer bruikbaar is, kunt u deze verwijderen.

Een laag verwijderen:

1. Klik op de kaart Markeringen op een laag.
2. Klik op de vervolgkeuzepijl rechts van de naam van de laag en selecteer dan Verwijderen.

![Een afbeelding met de optie Verwijderen in het vervolgkeuzemenu.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_11_250x392.png)

### Toevoegen aan zoomuitbreiding

Wanneer u een nieuwe laag aan een kaart toevoegt, worden alle markeringen in de weergave opgenomen. Als er een groot verschil bestaat tussen de schaal van de markeringen, als bijvoorbeeld een laag alle straatverlichting in een wijk weergeeft en andere lagen het hele elektriciteitsnet van het land weergeven, kan het gewenste detail verloren gaan.

U kunt dit probleem oplossen door deze functie per laag uit te schakelen. Selecteer hiervoor de vervolgkeuzepijl op de naam van de laag en schakel vervolgens Toevoegen aan zoomuitbreiding uit.

![Een animatie waarin de focus op elementen verandert wanneer Toevoegen aan zoomuitbreiding is uitgeschakeld.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_marks_layers_12.gif)

## Gebruikers weergaven laten aanpassen met laagbesturing

Dankzij de komst van geografische lagen voor kaarten kunt u overzichtelijke en informatieve weergaven maken. Het navigeren door deze weergaven kan echter lastiger worden naarmate het aantal lagen en markeringen toeneemt.

Het deelvenster Laagbesturing wordt uitgevouwen wanneer u het selecteert. Het geeft alle geografische datalagen weer en biedt u snel toegang tot elke markeringslaag.

![Weergave van de kaartwidget](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/Marks_Layers_Widget_01.png)

Met Laagbesturing kunt u interacties op elke laag verbergen of uitschakelen. Bovendien kunt u die selectie opslaan als aangepaste weergave als u met een gepubliceerde werkmap werkt.

### De laagbesturing inschakelen

Als auteur kunt u laagbesturing inschakelen voordat u de werkmap publiceert.

- Selecteer Kaarten \> Kaartopties en schakel Laagbesturing in of uit

Standaard is Laagbesturing ingeschakeld. Wanneer een werkmap wordt gepubliceerd, kunnen gebruikers het deelvenster openen en markeringslagen verbergen of weergeven.

![Het menu met kaartopties met selectievakjes voor het weergeven van kaartzoekopdrachten, laagbeheer, weergavewerkbalk en pannen en zoomen. Het selectievakje voor het weergeven van de kaartschaal is uitgeschakeld.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/Marks_Layers_Widget_02.png)

### Laagbesturing gebruiken

Als laagbesturing is ingeschakeld, wordt het pictogram Laagbesturing weergegeven in de kaartbesturingselementen linksboven in de weergave. Wanneer u op het pictogram klikt, wordt een deelvenster uitgevouwen waarin u alle markeringslagen in de weergave kunt zien.

![Laagbesturingselementen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/Marks_Layers_Widget_03.gif)

U kunt het laagbesturingselement vrij over de weergave slepen. Maar de positie wordt telkens opnieuw ingesteld wanneer de weergave opnieuw wordt geladen.

Naast elke laag in het deelvenster staan twee pictogrammen: het pictogram Interactie en de schakeloptie Zichtbaarheid. Alle wijzigingen die u met het besturingselement aanbrengt, worden weergegeven in de markeringslagen. Het verbergen van een laag met het besturingselement werkt precies hetzelfde als het verbergen van een laag op de kaart Markeringslagen.

Wanneer u het pictogram Interactie selecteert, wordt de mogelijkheid uitgeschakeld om markeringen op die laag te selecteren of te gebruiken. Dit kan erg handig zijn als u wilt voorkomen dat achtergrondelementen worden geselecteerd als u bijvoorbeeld een lassoselectie aanbrengt.

![Laagbesturingselementen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/Marks_Layers_Widget_04_500x360.gif)

Als u Zichtbaarheid uitschakelt, worden alle markeringen op een laag verborgen. Als u Zichtbaarheid inschakelt, worden alle markeringen op de laag weergegeven. Verborgen markeringen worden ook uit eventuele selecties verwijderd.

![Laagbesturingselementen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/Marks_Layers_Widget_05_500x357.gif)

### Aangepaste weergaven met laagbesturing

Wanneer u een weergave publiceert als Laagbesturing ingeschakeld is, blijven de wijzigingen die een gebruiker in de lagen aanbrengt met Laagbesturing niet behouden. Gebruikers kunnen echter [Aangepaste weergaven gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/customview.htm) om hun wijzigingen te behouden.