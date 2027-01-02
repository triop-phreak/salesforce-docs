---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bcd5108741d1dbd2af5cfd0e2037fbde52848f671906ec8ce94702a3cd4797b8
title: Uw dashboard verfijnen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dashboards_refine.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dashboards_refine.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0198e4ca44749ecb4ce680ceac6edd021cc60693b2705241caa1a992b41d53b8
description: Refine a dashboard by checking placement, label readability, sizing, and image display.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw dashboard verfijnen

Nadat u uw dashboard hebt gemaakt en ingedeeld, neemt u even de tijd om een stap terug te doen en te evalueren.In dit onderwerp worden een paar elementen genoemd die u kunt controleren en verfijnen.

## Staat alles op de juiste plek?

### Plaatsing bevestigen

Zorg ervoor dat de weergave met uw belangrijkste bevinding of hoofdvraag in de linkerbovenhoek van uw dashboard staat.In uw weergaven moeten de belangrijkste data zich op de X- of Y-as bevinden en de minder belangrijke data in kleur, formaat of vorm.

![Pijl die laat zien hoe u navigatie aan een dashboard kunt toevoegen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_placement.png)

### De richting en leesbaarheid van labels controleren

Belangrijke labels moeten horizontaal zijn, zodat uw kijkers ze gemakkelijk kunnen lezen.

![Twee staafdiagrammen met dezelfde data over het aantal reizigers bij verschillende haltes, met verticale aslabels op de ene grafiek en horizontale aslabels op de andere.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/label_swap.png)

## Formaten en lay-outs controleren

### Uw werk testen en het formaat aanpassen

Zodra u klaar bent met uw dashboard, is het een best practice om het dashboard te testen en te ervaren zoals uw gebruikers dat zullen doen.Gaan ze bijvoorbeeld Tableau Reader op een laptop gebruiken om uw dashboard te bekijken, wordt het dashboard gepubliceerd op Tableau Server, of wordt het ingesloten in een webtoepassing en bekeken vanaf een tablet?

Nadat u uw dashboard hebt getest, zult u waarschijnlijk een aantal dingen zijn tegenkomen die u wilt wijzigen: het formaat en de manier waarop en waar items worden gepositioneerd, zijn daar meestal voorbeelden van.

Tableau-dashboards zijn ingesteld op een vast standaardformaat dat bedoeld is om goed te werken op een standaarddesktop.Wanneer u echter publiceert (op internet, in een blog, voor een presentatie, enz.), kunt u merken dat u wordt beperkt.

U kunt het algemene formaat van het dashboard opgeven met behulp van de instellingen onder Formaat in het gebied Dashboard aan de linkerkant.Selecteer een nieuw formaat via het vervolgkeuzemenu.

![Een menu voor het kiezen van een vaste of relatieve grootte.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/sizing1.png)

- Automatisch: het formaat van het dashboard wordt automatisch aangepast om het venster waarin het wordt weergegeven te vullen.
- Vast formaat: het dashboard blijft altijd een specifiek formaat houden.Als het dashboard groter is dan het venster, wordt het dashboard scrolbaar.
- Bereik: het dashboard schaalt tussen het minimale en maximale formaat dat u opgeeft, waarbij scrolbalken of witruimte worden weergegeven.

### Afbeeldingsweergave aanpassen (alleen Tableau Desktop)

Wanneer u een Afbeelding\-object toevoegt aan een dashboard, kunt u aanpassen hoe de afbeelding wordt weergegeven door een optie in het menu van de afbeelding te selecteren.U kunt bijvoorbeeld selecteren of u de Afbeelding passend wilt maken, waarmee de afbeelding wordt geschaald naar het formaat van het afbeeldingsobject op het dashboard.

Standaard worden alle afbeeldingen met een hoge resolutie die u in een dashboard gebruikt, weergegeven in de standaardresolutie en behouden ze hetzelfde formaat, ongeacht of ze op standaard- of Retina-displays worden bekeken.

Als u wilt profiteren van afbeeldingen met een hoge resolutie op een dashboard, die bedoeld zijn om op een Retina-weergave te worden bekeken, kunt u de @2x-naamgevingsconventie gebruiken:

1. Navigeer naar de afbeelding met hoge resolutie op uw computer met Retina-weergave.
2. Wijzig de naam van uw afbeelding met hoge resolutie en voeg de @2x-modifier toe, door de opmaak <image-name>@2x<file-extension> te gebruiken.Bijvoorbeeld logo@2x.png.
3. Klik in uw werkmap op een Afbeelding\-object en sleep dit naar uw dashboard.
4. Wanneer u daarom wordt gevraagd, selecteert u de afbeelding waarvan u zojuist de naam hebt gewijzigd met behulp van de @2x-naamgevingsconventie en klikt u vervolgens op Openen.

Opmerking: EMF-afbeeldingsbestandsindelingen zijn niet compatibel met Tableau Desktop op Mac.

### Een indelingscontainer gebruiken

Een indelingscontainer kan zorgen voor een soepelere ervaring voor uw gebruikers door dashboardobjecten te herpositioneren en te vergroten/verkleinen wanneer de ene weergave de andere filtert.

De onderstaande afbeelding laat zien hoe een dashboard zich gedraagt wanneer twee weergaven in een verticale indelingscontainer worden geplaatst, versus hoe ze zich gedragen wanneer ze niet in een indelingscontainer worden geplaatst.U ziet hoe in het dashboard dat een indelingscontainer gebruikt, de weergaven verticaal worden aangepast naarmate verschillende filters worden toegepast.

![Tableau Dashboard met en zonder een indelingscontainer.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/layout_container2_with.gif)  
Klik op de afbeelding om de animatie opnieuw af te spelen

Een indelingscontainer toevoegen

1. Sleep een horizontale of verticale indelingscontainer naar het dashboard.
    
    ![Het gedeelte Objecten van het Dashboard-deelvenster met de horizontale en verticale opties gehighlight.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/layout_container1.png)
2. Voeg werkbladen en objecten toe aan de indelingscontainer.Wanneer u de indelingscontainer aanwijst met uw muis, geeft een blauw vak aan dat het object wordt toegevoegd aan de flow van de indelingscontainer.
    
    ![Objecten die naar een indelingscontainer worden gesleept in een visualisatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/layout_container2.png)
3. Om items gelijkmatig te positioneren, kiest u Evenredig distribueren in het snelkoppelingenmenu van de indelingscontainer:
    
    ![Een contextmenu voor de dashboardcontainer met de optie om de highlighting gelijkmatig te verdelen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboards_layout_container_evendistr.png)
    
    De Evenredig distribueren\-opdracht is alleen beschikbaar voor indelingscontainers die u expliciet aan een dashboard toevoegt.De opdracht is niet beschikbaar voor indelingscontainers die automatisch worden toegevoegd wanneer u items toevoegt.

### Ruimte creëren met een zwevende indeling

Tableau gebruikt standaard een Naast elkaar-indeling in dashboards, wat betekent dat elke weergave, legenda en object in een enkellaags raster is gerangschikt, vergelijkbaar met een tegelvloer.

![Spreidingsdiagram met een Naast elkaar-legenda.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/layout_container_float1.png)

Als u wilt dat een item een ander item overlapt, kunt u in plaats daarvan een Zwevende lay-out gebruiken voor een of meer items:

![Contextmenu voor een item in een visualisatie met de optie Zwevend geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/layout_container_float2.png)

![Contextmenu voor een legenda in een spreidingsdiagram dat is uitgebreid met de optie Zwevend geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/layout_container_float2_web.png)

Legenda's kunnen soms over andere items worden geplaatst in plaats van naast elkaar te blijven.

![Spreidingsdiagram met een zwevende legenda.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/layout_container_float3.png)

Zie [Formaat en opmaak van uw dashboard bepalen](https://help.tableau.com/current/public/desktop/nl-nl/dashboards_organize_floatingandtiled.htm) voor meer details.

Alleen voor Tableau Desktop: als u apparaatlay-outs voor een dashboard maakt, gebruik dan de indeling Naast elkaar.Dat geeft u de meeste controle over waar objecten verschijnen.Zie [Dashboardlay-outs maken voor verschillende apparaattypen](https://help.tableau.com/current/public/desktop/nl-nl/dashboards_dsd_create.htm) voor de stappen.

## De belangrijkste punten highlighten

### Laat precies zien wat uw gebruikers nodig hebben

Legenda's, titels, bijschriften en filters kunnen nuttig zijn voor uw kijkers.Zorg ervoor dat u uw gebruikers geeft wat ze nodig hebben en niet meer dan dat.

Om te wijzigen wat er aan uw gebruikers wordt getoond:

1. Selecteer een weergave in het dashboard.
2. Klik op het vervolgkeuzemenu in de rechterbovenhoek van de geselecteerde weergave en selecteer de items die u wilt weergeven.U kunt bijvoorbeeld de titel, het bijschrift, de legenda en een verscheidenheid aan filters weergeven.
    
    ![Een vervolgkeuzemenu met opties voor het weergeven van verschillende elementen op een kaart, waaronder titel, bijschrift en legenda.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/organizing1.png)
    
    U kunt ook met de rechtermuisknop op een item in het gedeelte Lay-out van het venster Dashboard klikken om toegang te krijgen tot al deze opdrachten.
    
    ![Een vervolgkeuzemenu met opties voor werkbladen, titels, bijschriften, legenda's, filters, highlighters, parameters, paginabesturingselementen, werkbalken en het gebruik als filter.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/organizing4.png)

**Opmerking:** Filters zijn alleen beschikbaar voor de velden die in de oorspronkelijke weergave worden gebruikt.

### Ruis elimineren

Over het algemeen moet u proberen niet meer dan twee kleurenpaletten in één dashboard te gebruiken, en idealiter slechts één palet als uw data kwantitatief zijn.Verwijder onnodige tekst, lijnen of arcering die geen bruikbare informatie aan uw kijkers verschaffen.Zorg ervoor dat elke legenda die u opgeeft echt nodig is, en houd daarbij rekening met het uiteindelijke, gepubliceerde formaat van uw dashboard.

![Een rommelige visualisatie.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/declutter.gif)  
Klik op de afbeelding om de animatie opnieuw af te spelen