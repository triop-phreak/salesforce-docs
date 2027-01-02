---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 16a9994a8e64345edf79bb397002a8ed27539a4685d15e293ea056ebea846090
title: Een dashboard maken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/dashboards_create.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/dashboards_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7fc104a9a3a6222e059e338e80fb2ebe51f472bddb0c6a343ddd8a0de45e9758
description: Create a dashboard by combining sheets, adding objects, and setting interactivity.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een dashboard maken

Nadat u een of meer bladen hebt gemaakt, kunt u deze combineren in een dashboard, interactiviteit toevoegen en nog veel meer.Bekijk de trainingsvideo [Dashboards maken in Tableau Desktop](https://www.tableau.com/nl-nl/node/106947?playlist=509089) (4 minuten) voor een stapsgewijze demonstratie van dit proces.

**Tip:** Zie [Versnellers gebruiken om data snel te visualiseren](https://help.tableau.com/current/public/desktop/nl-nl/accelerators.htm) om snel aan de slag te gaan.

Zie [Dashboards maken in Tableau Desktop](https://www.tableau.com/nl-nl/node/106947?playlist=509089) voor gerelateerde bronnen en video's.

## Een dashboard maken en bladen toevoegen of vervangen

U maakt een dashboard op vrijwel dezelfde manier als waarop u een nieuw werkblad maakt.

1. Klik onder aan de werkmap op het pictogram Nieuw dashboard:
    
    ![Het pictogram Nieuw dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/web_author_new_dashboard_icon.png)
2. Sleep de weergaven van de Bladen\-lijst aan de linkerkant naar uw dashboard aan de rechterkant.
    
    ![Bijvoorbeeld, het prognoseblad is gehighlight en er staat een pijl die aangeeft dat u het naar de weergave kunt slepen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_create.png)
3. Om een blad te vervangen, selecteert u het in het dashboard aan de rechterkant.Wijs in de Bladen-lijst aan de linkerkant het vervangende blad aan met de muis en klik op de knop Bladen omwisselen.
    
    ![Optie om bladen om te wisselen in Tableau Dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_swap_sheets.png)
    
    **Opmerking:** Wanneer u een blad vervangt, behoudt Tableau de opvulling, rand of achtergrondkleur.Het kan echter zijn dat u het bladformaat moet aanpassen als de inhoud aanzienlijk verschilt.Mogelijk moet u ook dashboarditems verwijderen die specifiek zijn voor het vorige blad, zoals filters die leeg worden.

## Interactiviteit toevoegen  

U kunt interactiviteit aan dashboards toevoegen om de data-inzichten van gebruikers te verbeteren.Probeer de volgende technieken:

- Schakel in de bovenhoek van het blad de optie Gebruiken als filter in om geselecteerde markeringen in het blad te gebruiken als filters voor andere bladen in het dashboard.
    
    ![Een kaart van het noordoosten van de Verenigde Staten in Tableau Cloud, waarbij de staten zijn aangegeven in blauw en oranje, met de optie om dit als filter te gebruiken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/action_dashboards4_web.png)
- Wanneer u in Tableau Desktop ontwerpt, kunt u acties toevoegen om meerdere bladen als filters te gebruiken, van het ene blad naar het andere te navigeren, webpagina's weer te geven en meer.Zie [Acties en dashboards](https://help.tableau.com/current/public/desktop/nl-nl/actions_dashboards.htm) voor details.

## Voeg dashboardobjecten toe en stel de bijbehorende opties in  

Naast bladen kunt u dashboardobjecten toevoegen die visuele aantrekkelijkheid en interactiviteit toevoegen.Hier volgen richtlijnen voor elk type:

- Horizontale en Verticale objecten gebruikt u als [indelingscontainers](https://help.tableau.com/current/public/desktop/nl-nl/dashboards_refine.htm#Use_a_layout_container) waarmee u gerelateerde objecten kunt groeperen en kunt afstemmen hoe het formaat van uw dashboard wordt aangepast wanneer gebruikers ermee communiceren.
- Tekstobjecten kunt u gebruiken voor kopteksten, uitleg en andere informatie.
    
    **Opmerking:** RTF-tekst die live hyperlinks in een tekstvak ondersteunt wordt alleen op het web ondersteund.
- Afbeelding\-objecten dragen bij aan de visuele uitstraling van een dashboard en u kunt ze koppelen aan specifieke doel-URL's.(Hoewel webpaginaobjecten ook voor afbeeldingen kunnen worden gebruikt, zijn ze meer geschikt voor volledige webpagina's.Het afbeeldingsobject biedt afbeeldingsspecifieke aanpassings-, koppelings- en alternatieve tekstopties.)
- Webpaginaobjecten geven doelpagina's weer in de context van uw dashboard.Bekijk [deze webbeveiligingsopties](#Be_security-savvy) en houd er rekening mee dat sommige webpagina's niet toestaan dat ze worden ingesloten. Google is daar een voorbeeld van.
    
    **Opmerking:** Om veiligheidsredenen kan uw Tableau-beheerder voorkomen dat webpagina- en afbeeldingsobjecten doel-URL's weergeven.
- Lege objecten gebruikt u om de afstand tussen dashboarditems aanpassen.
- Navigatie\-objecten geven uw publiek de mogelijkheid om van het ene dashboard naar het andere te navigeren, of naar andere werkbladen of verhalen te gaan.U kunt tekst of een afbeelding weergeven om de bestemming van de knop aan uw gebruikers aan te geven, aangepaste rand- en achtergrondkleuren te specificeren en informatieve knopinfo te bieden.
- Downloadobjecten stellen uw publiek in staat om snel een pdf-bestand, PowerPoint-dia of PNG-afbeelding van een volledig dashboard of een kruistabel van geselecteerde werkbladen te maken.Opmaakopties zijn vergelijkbaar met navigatieobjecten.
    
    **Opmerking:** Het downloaden van kruistabellen is alleen mogelijk na publicatie naar Tableau Cloud of Tableau Server.
- [Uitbreiding](https://help.tableau.com/current/public/desktop/nl-nl/dashboard_extensions.htm)\-objecten kunt u gebruiken om unieke functies aan dashboards toe te voegen of deze te integreren met toepassingen buiten Tableau.
- Met [Pulse-statistiek](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#dashboard-object)objecten kunt u bestaande statistiekkaarten insluiten in uw dashboard.De statistieken die u kunt toevoegen, zijn verbonden aan de gepubliceerde databronnen die ook door de werkmap worden gebruikt.

### Voeg een object toe

Sleep een item van het Objecten\-gedeelte aan de linkerkant naar het dashboard aan de rechterkant:

![Pijl die laat zien hoe u een webpagina aan een dashboard toevoegt.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_object_drag1.png)

### Kopieer objecten

U kunt objecten kopiëren en plakken binnen het huidige dashboard, of vanuit dashboards in andere bladen en bestanden.U kunt zelfs objecten kopiëren tussen Tableau Desktop en Tableau in u webbrowser.

U kunt het volgende echter niet kopiëren:

- Bladen in een dashboard
- Items die afhankelijk zijn van een specifiek blad, zoals filters, parameters en legenda's
- Indelingscontainers met iets dat u niet kunt kopiëren, zoals een blad of filter
- Objecten in een apparaatlay-out
- Dashboardtitels

**Tip:** Naast de hieronder beschreven menuopdrachten kunt u ook de standaard sneltoetsen gebruiken voor kopiëren en plakken op uw besturingssysteem.

1. Selecteer een dashboardobject en selecteer in het objectmenu Dashboarditem kopiëren.Of selecteer in het hoofdmenu Dashboard > Geselecteerd dashboarditem kopiëren.
    
    ![Het contextmenu van het dashboardobject is uitgevouwen met de optie Dashboarditem kopiëren geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_copy_object.png)
2. Ga naar het dashboard waar u het object wilt plakken.Selecteer vervolgens niets om te plakken in de linkerbovenhoek van het dashboard, of selecteer een bestaand item om naast te plakken.
3. Kies Bestand > Plakken in Tableau Desktop.Kies in een browser Bewerking > Plakken of gebruik de sneltoets om te plakken.
4. Het object wordt 10 pixels onder en rechts van de linkerbovenhoek van het dashboard of het geselecteerde object geplakt.Om het geplakte object te verplaatsen, sleept u de knop bovenaan.
    
    ![Kopieer of verplaats de gehighlighte balk in een dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_copy_move.png)

**Opmerking:** Gekopieerde Tonen/Verbergen-knoppen kunnen zich op het oorspronkelijke object richten of zijn uitgeschakeld.Zie [Objecten tonen en verbergen door op een knop te klikken](#Show) voor instructies over hoe u dit kunt oplossen.

### Stel opties in voor objecten

Klik op het object om het te selecteren.Klik vervolgens op de pijl in de bovenhoek om het menu snelkoppelingen te openen.(De menu-opties variëren afhankelijk van het object.)

![Contextmenu van visualisatie op een dashboard.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/ds-editobject.gif)

### Gedetailleerde opties voor afbeeldingsobjecten

Met het afbeeldingsobject kunt u afbeeldingsbestanden in dashboards invoegen of koppelingen maken naar afbeeldingen die op internet zijn geplaatst.In beide gevallen kunt u een URL opgeven die de afbeelding opent wanneer erop wordt geklikt, waardoor u interactiviteit aan uw dashboard toevoegt.

**Opmerkingen:** URL's voor webgebaseerde afbeeldingen vereisen het HTTPS-voorvoegsel voor verbeterde beveiliging.Voor afbeeldings-URL's met andere voorvoegsels gebruikt u het webpaginaobject.  
Tableau blokkeert om veiligheidsredenen het laden van SVG-bestanden die scripts bevatten.Als uw afbeeldingsobject een script bevat, verwijder dan het script uit het SVG-bestand of sla de afbeelding op in een andere indeling, zoals .png of .jpeg.

1. Sleep een afbeeldingsobjecten van het objectengedeelte aan de linkerkant naar uw dashboard aan de rechterkant.Of klik op het pop-upmenu in de bovenhoek in een bestaand afbeeldingsobject op een dashboard, en kies Afbeelding bewerken.
2. Klik op Afbeeldingsbestand invoegen om een afbeeldingsbestand in de werkmap in te sluiten of op Link naar afbeelding om te linken naar een webgebaseerde afbeelding.
    
    Overweeg een koppeling naar een webgebaseerde afbeelding wanneer:
    
    - de afbeelding erg groot is en uw dashboardpubliek deze in een browser zal bekijken(in tegenstelling tot webgebaseerde afbeeldingen moeten ingevoegde afbeeldingen elke keer dat een blad wordt geopend, worden gedownload, waardoor de prestaties afnemen);
    - de afbeelding een geanimeerd GIF-bestand is(ingevoegde afbeeldingen ondersteunen geen geanimeerde GIF's).

![Dialoogvenster Afbeeldingsobject bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_web_image.png)

4. Als u een afbeelding invoegt, klikt u op Kiezen om het bestand te selecteren.Als u naar een afbeelding linkt, voert u de web-URL ervan in.
5. Stel de resterende opties voor afbeeldingsaanpassing, URL-koppeling en alternatieve tekst in.(Alt-tekst beschrijft de afbeelding in schermleestoepassingen voor verbeterde toegankelijkheid.)

### Gedetailleerde opties voor navigatie- en downloadobjecten

Navigatie- en downloadobjecten hebben verschillende unieke opties waarmee u een navigatiebestemming of bestandsindeling visueel kunt aangeven.

![Voorbeeld van een tekstknop op het dashboard die een kaart van de Verenigde Staten overlapt met de volgende tekst: open de visualisatie met vluchtvertragingen.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_button_text.png)

Een navigatieknop die tekst gebruikt voor de knopstijl

1. Klik in de bovenhoek van het object op het objectmenu en kies Knop Bewerken.
    
    ![Het knopmenu is uitgebreid en de optie Knop bewerken is geselecteerd.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_button_edit.png)
2. Voer een van de volgende handelingen uit:
    - Kies in het menu Navigeren naar een blad buiten het huidige dashboard.
    - Kies in het menu Exporteren naar een bestandsindeling.
3. Kies afbeelding of tekst voor Knopstijl, geef de afbeelding of tekst op die u wilt weergeven en stel vervolgens de bijbehorende opmaakopties in.
4. Voor Knopinfo-tekst voegt u een verklarende tekst toe die verschijnt wanneer kijkers de knop aanwijzen met de muis.Deze tekst is optioneel en is doorgaans het meest geschikt voor afbeeldingsknoppen.(U kunt bijvoorbeeld 'Verkoopvisualisatie openen" invoeren om de bestemming te verduidelijken voor een navigatieknop die wordt weergegeven als een miniatuurverkoopdiagram.)

**Opmerking:** Wanneer u een gepubliceerd dashboard bekijkt, kunt u gewoon op een knop klikken om te navigeren of te exporteren.Bij het ontwerpen van een dashboard moet u echter Alt (Windows) of Option (macOS) ingedrukt houden terwijl u klikt.

### Objecten tonen en verbergen door op een knop te klikken

Met Tonen/Verbergen-knoppen kunnen dashboardkijkers de zichtbaarheid van dashboardobjecten wijzigen, zodat ze alleen zichtbaar worden wanneer dat nodig is.

#### Hoe verborgen objecten lay-outs beïnvloeden

Wanneer een zwevend object wordt verborgen, worden alle onderliggende objecten zichtbaar.Tonen/Verbergen-knoppen kunnen met name handig zijn als u tijdelijk een zwevende groep filters wilt verbergen om meer visualisatie te onthullen.

![Een zwevende dashboardcontainer die verborgen is om meer van de visualisatie te laten zien.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_showhide.png)

Wanneer een object dat naast elkaar is geplaatst wordt verborgen, zijn de resultaten afhankelijk van het niveau van het object in de lay-outhiërarchie.

- In de meeste gevallen wilt u objecten die u wilt verbergen in een horizontale of verticale indelingscontainer plaatsen, omdat de ruimte van verborgen objecten wordt opgevuld door andere objecten in de container.
- In de "Naast elkaar"-indelingscontainer helemaal bovenaan de lay-outhiërarchie laat een verborgen object daarentegen lege ruimte achter.

#### Een knop Tonen/Verbergen toevoegen en configureren

1. Selecteer een dashboardobject.
2. Selecteer in het pop-upmenu in de bovenhoek van het object Knop Tonen/Verbergen toevoegen.
    
    ![Contextmenu van dashboardcontainer met optie 'Tonen/Verbergen-knop toevoegen'.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_showhide_add.png)
3. Kies Knop bewerken in het knopmenu.
    
    ![Contextmenu met optie voor de knop Bewerken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/dashboard_showhide_edit.png)
4. Stel deze opties in:

- Dashboarditem voor tonen/verbergen specificeert het doelobject.(Een object kan van slechts één Tonen/Verbergen-knop tegelijk het doel zijn.Kies Geen als u met een andere Tonen/Verbergen-knop naar het object wilt verwijzen.)
- Knopstijl geeft aan of er een afbeelding of tekst voor de knop wordt weergegeven.
- Knopweergave specificeert hoe de knop eruit ziet wanneer het item wordt getoond als wanneer het wordt verborgen.Klik op Item weergegeven en Item verborgen om voor elke staat verschillende afbeeldingen of tekst te kiezen.
- Tekst knopinfo biedt verklarende tekst die verschijnt wanneer kijkers de knop aanwijzen met de muis.(U kunt bijvoorbeeld "Filters tonen of verbergen" invoeren voor een container met filtermenu's.)

6. Sleep indien nodig de knop naar een andere locatie of wijzig het formaat zodat deze beter bij uw lay-out past.

**Opmerking:** Wanneer u een gepubliceerd dashboard bekijkt, kunt u gewoon op de knop Tonen/Verbergen klikken om de zichtbaarheid van objecten in of uit te schakelen.Bij het ontwerpen van een dashboard moet u echter Alt (Windows) of Option (macOS) ingedrukt houden terwijl u klikt.

### Beveiliging voor webpaginaobjecten

Als u webpaginaobjecten in uw dashboard opneemt, kunt u de beveiliging optimaliseren door het volgende te doen.

#### Gebruik waar mogelijk het HTTPS-protocol

Gebruik als best practice HTTPS (https://) in uw URL's.Dit zorgt ervoor dat de verbinding van uw dashboard met de webpagina versleuteld is.Als Tableau Server wordt uitgevoerd met HTTPS en u HTTP in de URL gebruikt, kunnen de browsers van uw gebruikers de webpagina waarnaar de URL verwijst niet weergeven.Als u geen protocol opgeeft, wordt uitgegaan van HTTP.

#### Beveiligingsopties voor webpaginaobjecten (alleen Tableau Desktop)

Kies Help \> Instellingen en prestaties > Beveiliging voor dashboardwebbeveiliging instellen en stel de onderstaande opties in.(In sommige organisaties worden deze opties op alle machines beheerd door een Tableau-beheerder.)

Opmerking: Alle wijzigingen die u in deze beveiligingsopties aanbrengt, zijn van toepassing op zowel bestaande als nieuw gemaakte webpaginaobjecten.

- **Javascript inschakelen** Maakt JavaScript-ondersteuning mogelijk in de webweergave.Als u deze optie uitschakelt, kunnen sommige webpagina's waarvoor JavaScript nodig is, niet goed functioneren in het dashboard.
- **Plug-ins inschakelen** Schakelt alle plug-ins in die de webpagina gebruikt, zoals een Adobe Flash- of QuickTime-speler.
- **Pop-ups blokkeren** Indien geselecteerd, worden pop-ups geblokkeerd.
- **URL-acties met de muis inschakelen** Staat URL-acties met de muis toe.Zie [URL-acties](https://help.tableau.com/current/public/desktop/nl-nl/actions_url.htm) voor meer informatie.
- **Webpaginaobjecten en webafbeeldingen inschakelen** Maakt de weergave van doel-URL's in webpagina- en afbeeldingsobjecten mogelijk.Als u deze optie uitschakelt, blijven webpaginaobjecten en afbeeldingsobjecten die naar het web linken in het dashboard staan, maar tonen ze geen inhoud.