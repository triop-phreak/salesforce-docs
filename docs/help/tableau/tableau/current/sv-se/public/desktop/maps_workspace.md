---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c24afce8118391fd68a849cb7e99d655e45c027a218963c8775e64c7e09d4521
title: Arbetsytan för mappning i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_workspace.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_workspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbbc76e398865090fa89bd554a97696ba8cc71a2853bd43dfa63cc3e207458d4
description: Understand the elements of the Tableau mapping workspace.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Arbetsytan för mappning i Tableau

Arbetsytan för mappning i Tableau består av följande element.

  

![Arbetsytan för mappning märkt med sex punkter.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace1.png)

## ![Ikonen för nummer ett.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace_number1.png) Rutan Data

Rutan Data organiserar dina platsdata i dimensioner och mätvärden. Vanligtvis bör dina platsfält (såsom lands-, län- och ortsnamn) vara dimensioner och dina latitud- och longitudfält vara mätvärden. Det finns dock vissa scenarier där latitud- och longitudfält kan vara dimensioner.

I rutan Data innebär en jordglobsikon bredvid ett platsfält att en geografisk roll har tilldelats det fältet. Se [Tilldela geografiska roller](https://help.tableau.com/current/public/desktop/sv-se/maps_geographicroles.htm) för mer information.

![Rutan Data med bildtexter som refererar till fält som har geografiska roller tillämpade.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace2.png)

**A**: Jordglobsikon – indikerar att ett fält är geografiskt och kan automatiskt kartläggas av Tableau.

**B**: Platsfält – dessa kategoriska fält, ofta platsnamn, finns under Dimensioner. De känns ofta igen av Tableau.

**C**: Latitud- och longitudgenererade fält – när du har geografiska fält i datakällan genererar Tableau ofta fält för latitud och longitud. Du kan använda dessa för att skapa din karta. Alternativt kan du inkludera dina egna latitud- och longitudfält.

## ![Ikonen för nummer två.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace_number2.png) Kortet Markeringar

Kortet Markeringar är där du kontrollerar detaljrikedomen och visuella detaljer i kartvyn. På kortet Markeringar kan du dra platser till Detalj för att lägga till mer detaljrikedom, dra fält till Färg, Storlek eller Etikett för att lägga till visuell information eller ändra karttypen från en punktkarta till en polygonkarta.

![Kortet Markeringar med bildtexter som refererar till områden på kortet Markeringar där du kan ändra markeringstyp, lägga till en etikett eller lägga till information.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace3.png)

**A**: Lägg till platsfält till Detalj för att skapa en karta och lägga till detaljrikedom i vyn.

**B**: Välj den automatiska markeringstypen för en punktkarta och kartmarkeringstypen för en polygonkarta (fylld).

**C**: Lägg till fält till Färg, Storlek och Etikett för att ändra de visuella detaljerna för markeringarna (datapunkter) i vyn.

## ![Ikonen för nummer tre.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace_number3.png) Visningsverktygsfältet

Visningsverktygsfältet innehåller många av de verktyg du kan behöva för att utforska dina kartdata.

![Verktygsfältet för kartans arbetsyta.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace4.png)

**A**: Använd ikonen för kartsökning för att söka efter platser på kartan.

**B**: Använd ikonen för plus och minus för att zooma in och ut på kartan.

**D**: Använd ikonen för zoomområde för att zooma in på ett specifikt område på kartan.

**E**: Använd ikonen för panorering för att panorera runt kartan.

**F**: Använd urvalsverktygen för att välja datapunkter inom en rektangel, cirkel eller ritat område. Du kan också mäta avstånd med urvalsverktyget cirkel. Se [Mäta avstånd mellan datapunkter och platser på en karta](https://help.tableau.com/current/public/desktop/sv-se/maps_measure_distance.htm) för mer information.

## ![Ikonen för nummer fyra.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace_number4.png) Kartmenyn

Kartmenyn innehåller flera kartspecifika alternativ:

- Välj **Karta** > **Bakgrundskartor** för att lägga till en karttjänst (såsom Mapbox eller en WMS-server) eller för att växla mellan de bakgrundskartor som finns tillgängliga i arbetsboken. Se [Importera din egen bakgrundskarta](https://help.tableau.com/current/public/desktop/sv-se/maps_options.htm#Import) för mer information.
- Välj **Karta** > **Bakgrundsbilder** för att lägga till en statisk bild istället för en bakgrundskarta i vyn.
- Välj **Karta** > **Geokodning** för att importera platser, som Tableau inte känner igen, till arbetsboken. Se [Geokodplatser Tableau känner inte igen och ritar inte ut dem på en karta](https://help.tableau.com/current/public/desktop/sv-se/custom_geocoding.htm) för mer information.
- Välj **Karta** > **Redigera platser** för att redigera platsdata så att den matchar Tableaus kartdata. Se [Redigera okända eller tvetydiga platser](https://help.tableau.com/current/public/desktop/sv-se/maps_editlocation.htm) för mer information.
- Välj **Karta** > **Kartlager** för att anpassa bakgrundskartans stil, lägga till eller ta bort kartlager eller lägga till amerikanska datalager. Se [Anpassa kartans utseende](https://help.tableau.com/current/public/desktop/sv-se/maps_options.htm) för mer information.
- Välj **Karta** > **Kartalternativ** för att kontrollera om personer kan panorera och zooma, söka efter platser eller använda visningsverktygsfältet. Se [Anpassa hur användare interagerar med din karta](https://help.tableau.com/current/public/desktop/sv-se/maps_customize_interaction.htm) för mer information.

## ![Ikonen för nummer fem.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace_number5.png) Hyllorna Kolumner och Rader

Hyllorna Kolumner och Rader är där du placerar dina latitud- och longitudfält. Longitud placeras på hyllan Kolumner och latitud placeras på hyllan Rader, oavsett om de är egna latitud- och longitudfält eller fält som har genererats av Tableau.

![Hyllorna Rader och Kolumner på ett Tableau-arbetsblad.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace5.png)

## ![Ikonen för nummer sex.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_workspace_number6.png) Kartvisualiseringen

Det här är din karta. När du gör ändringar på kartan uppdateras visualiseringen. Den här visualiseringen är dynamisk och kan interageras med. Hovra över markeringarna för att läsa mer information om varje plats. Du kan redigera informationen i verktygstipset som visas med knappen Verktygstips på kortet Markeringar. Se [Lägga till verktygstips till markeringar](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties.htm#TooltipProp) och [Skapa vyer i verktygstips (visualisering i verktygstips)](https://help.tableau.com/current/public/desktop/sv-se/viz_in_tooltip.htm) för mer information.

  

Förutom de alternativ som finns tillgängliga på arbetsytan Kartläggning erbjuder Tableau många andra alternativ som låter dig analysera dina data. Du kan [skapa anpassade områden](https://help.tableau.com/current/public/desktop/sv-se/maps_custom_territories.htm), [filtrera data från din vy](https://help.tableau.com/current/public/desktop/sv-se/filtering.htm), [ställa in parametrar](https://help.tableau.com/current/public/desktop/sv-se/parameters_create.htm), [skapa uppsättningar](https://help.tableau.com/current/public/desktop/sv-se/sortgroup_sets_create.htm) och mycket mer.

## Se även

[Kom igång med mappning i Tableau](https://help.tableau.com/current/public/desktop/sv-se/buildexamples_maps.htm)