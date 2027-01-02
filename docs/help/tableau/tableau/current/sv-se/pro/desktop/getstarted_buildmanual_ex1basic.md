---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94ff5b03c74827e6b8cf32fb2814aa946f77398e856fc1eba689edd0fcdfadc4
title: Skapa en grundläggande vy för att utforska dina data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/getstarted_buildmanual_ex1basic.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/getstarted_buildmanual_ex1basic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84de0370f327fc1a50c302933b39a2f3c0168de95e00c6332a92172e6442a255
description: Build a basic view with Sample - Superstore to explore your data in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en grundläggande vy för att utforska dina data

Det här ämnet använder datakällan Urval - Superstore för att gå igenom hur du skapar grundläggande vyer och utforskar dina data.Den visar hur din datavy i Tableau utvecklas genom utforskningsprocessen.

Om du använder Tableau Cloud och Tableau Server för att utforska data och redigera vyer kan du läsa mer i [Använda Tableau på webben](https://help.tableau.com/current/pro/desktop/sv-se/web_author_home.htm).

## Ansluta till dina data

Det första steget är att ansluta till de data du vill utforska.Det här exemplet visar hur du ansluter till Urval - Superstore-data i Tableau Desktop.

1. Öppna Tableau och anslut sedan till Excel-filen Urval – Superstore.
    
    - **Tableau Desktop**: Välj Microsoft Excel under Anslut på startsidan.I dialogrutan Öppna går du till /Documents/My Tableau Repository/Datasources/version number/\[language\]. Välj Urval – Superstore och välj sedan Öppna.
    - **Tableau Desktop med Tableau Studio**: I verktygsfältet väljer du Anslut och sedan Filer.I dialogrutan Anslut till en fil väljer du Bläddra.Gå till /Documents/My Tableau Repository/Datasources/version number/language. Välj Urval – Superstore och välj sedan Öppna.
    
    **Obs!** I Tableau Studio ersätter menyn Anslut listan över kopplingar på startsidan.Excel-filer och andra filtyper finns under Filer.Databaser och molnkällor finns under Kopplingar.
2. När du har anslutit till önskade Excel-data visar sidan Datakälla bladen eller tabellerna i dina data.Dra tabellen ”Ordrar” till _arbetsytan_ för att börja utforska dessa data.
    
    ![Sidan Datakälla med tabellen Order på arbetsytan.](/tableau/current/sv-se/pro/desktop/sv-se/Img/gs_connect8.png)
    
    Beroende på hur dina data är strukturerade kan du behöva göra mer dataförberedelse och integration innan du börjar utforska dem i Tableau.Mer information om hur du ansluter till dina data finns i [Ansluta till och förbereda data](https://help.tableau.com/current/pro/desktop/sv-se/data.htm) och [Tips på hur du kan arbeta med dina data](https://help.tableau.com/current/pro/desktop/sv-se/data_tips.htm).
3. Välj bladfliken för att gå till det nya arbetsbladet och påbörja analysen.

### Om rutan Data

I arbetsbladet visas kolumnerna från datakällan som fält till vänster i rutan Data.Rutan Data innehåller en mängd olika fält som är ordnade efter tabell.För varje tabell eller mapp i en datakälla visas dimensionsfält ovanför den grå linjen och mätvärdesfält visas under den grå linjen.Dimensionsfält innehåller vanligtvis kategoriska data som produkttyper och datum medan mätvärdesfält innehåller numeriska data som försäljning och vinst.Ibland innehåller en tabell eller mapp bara dimensioner eller bara mätvärden till en början.Du hittar mer information i [Dimensioner och mätvärden, blått och grönt](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm).

Mer information om hur man hittar fält i rutan Data finns i [Hitta fält](https://help.tableau.com/current/pro/desktop/sv-se/datafields_dwfeatures.htm#Find).Mer information om delar av arbetsytan finns i [Tableau-arbetsytan](https://help.tableau.com/current/pro/desktop/sv-se/environment_workspace.htm).

Om du har mer än en datakälla i en arbetsbok klickar du på namnet på datakällsanslutningen i rutan Data för att använda den.Mer information finns i [Navigera datakällor i rutan Data](https://help.tableau.com/current/pro/desktop/sv-se/multipleconnections_navigateconnections.htm).

Tips: Information om hur du kan anpassa fälten i rutan Data finns i [Ordna och anpassa fält i rutan Data](https://help.tableau.com/current/pro/desktop/sv-se/datafields_dwfeatures.htm), [Redigera standardinställningarna för fält](https://help.tableau.com/current/pro/desktop/sv-se/datafields_fieldproperties.htm) och [Arbeta med datafält i rutan Data](https://help.tableau.com/current/pro/desktop/sv-se/datafields_understanddatawindow.htm).

Om du har relaterade dimensionsfält kanske du vill gruppera dem i en mapp eller som en hierarki.I den här datakällan grupperas till exempel Land, Län, Ort och Postnummer i en hierarki med namnet Plats.Du kan gå nedåt i en hierarki genom att välja symbolen \[+\] i ett fält eller gå uppåt igen genom att välja symbolen \[-\] i ett fält.

## Bygga vyn

En **vy** är en visualisering eller viz som du skapar i Tableau.En visualisering kan vara ett diagram, en graf, en karta eller till och med en texttabell.

Innan du börjar bygga en vy bör du fundera över frågan eller frågorna du hoppas kunna besvara med data.Alla vyer som du bygger i Tableau bör börja med en fråga.Vad vill du veta?

Varje gång du drar ett fält till vyn eller till en hylla ställer du en fråga om data.Frågan varierar beroende på vilket fält du väljer, var du placerar det och i vilken ordning du lägger till det i vyn.

För varje fråga du ställer ändras vyn så att den representerar svaret visuellt med markeringar som utgörs av former, text, hierarkier, tabellstrukturer, axlar och färg.

### Olika sätt att börja skapa en vy

När du skapar en vy lägger du till fält från rutan Data.Du kan göra detta på olika sätt.

Till exempel:

- Dra fält från rutan Data och släpp dem på korten och hyllorna som ingår i alla Tableau-arbetsblad.
- Dubbelklicka på ett eller flera fält i rutan Data.
- Välj ett eller flera fält i rutan Data och välj sedan en diagramtyp i Visa mig, som identifierar de diagramtyper som lämpar sig för de valda fälten.Du hittar mer information i [Använd Visa mig för att starta en vy](https://help.tableau.com/current/pro/desktop/sv-se/buildauto_showme.htm).
- Om du vill börja skapa en tabellvy släpper du ett fält på rutnätet Släpp fältet här.
    
    ![En tabell med texten ”Släpp fältet här” på tre ställen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dropFieldHere.png)
    
    Mer information om att bygga visualiseringar med fält finns i [Börja bygga en visualisering genom att dra fält till vyn](https://help.tableau.com/current/pro/desktop/sv-se/buildmanual_dragging.htm).
    
    Efterhand som du utforskar data i Tableau kommer du att upptäcka att det finns många sätt att bygga vyer.Tableau är extremt flexibelt och dessutom mycket förlåtande.När du skapar en vy och märker att du inte får svar på din fråga, så kan du alltid ångra dig och återgå till en tidigare punkt.
    
    - Om du vill ångra eller göra om något kan du välja Ångra ![En pil som pekar åt vänster.](/tableau/current/sv-se/pro/desktop/sv-se/Img/undo.png) eller Gör om ![Ikonen för att göra om.](/tableau/current/sv-se/pro/desktop/sv-se/Img/redo.png) i verktygsfältet.
    
    Du kan ångra dig hela vägen tillbaka till förra gången du öppnade arbetsboken.Du kan ångra och göra om hur många gånger som helst.

### Bygga en vy från grunden

De här stegen visar hur du bygger en grundläggande vy som visar vinst år för år.

1. Från området Dimensioner i rutan **Data** drar du fältet Orderdatum till hyllan **Kolumner**.Du kan behöva expandera orderhierarkin för att se orderdatum.
    
    När du drar ett fält över en hylla indikerar ett plustecken att hyllan kan acceptera fältet.
    
    ![En Tableau-visualisering med en pil som visar att dimensionen Orderdatum dras från rutan Data till hyllan Kolumner.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example1a.png)
    
    Den resulterande tabellen har fyra kolumner och en rad.Varje kolumnrubrik representerar en medlem i fältet Orderdatum (standarddatumnivån är ÅR).Varje cell innehåller en platshållaretikett, ”Abc”, som anger att den nuvarande markeringstypen för den här vyn är text.
    
    ![En tabell som visar orderdatum per år.](/tableau/current/sv-se/pro/desktop/sv-se/Img/Example_1b.png)
    
    Observera att fältet är blått, vilket betyder att det är _diskret_.Du hittar mer information i [Dimensioner och mätvärden, blått och grönt](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm).
    
    Standarddatumnivån bestäms av den högsta nivån som innehåller mer än ett distinkt värde (till exempel flera år och flera månader).Det innebär att om \[Orderdatum\] endast innehåller data för ett år men har flera månader skulle standardnivån vara månad.Du kan ändra datumnivån med hjälp av fältmenyn.  
    ![En meny som visar olika datumformat, inklusive år, kvartal, månad och dag.](/tableau/current/sv-se/pro/desktop/sv-se/Img/Example_1c.png)
    
    Om du undrar varför det finns två uppsättningar datumnivåer (från år ner till dag), så beror det på att den första uppsättningen alternativ använder datumdelar (diskreta etiketter, så ”maj” är samma värde oavsett om det är 2024 eller 2034) och den andra uppsättningen alternativ använder datumavkortningar (kontinuerliga värden, så maj 2024 är ett annat värde än maj 2034).Mer information finns i [Ändra datumnivåer](https://help.tableau.com/current/pro/desktop/sv-se/dates_levels.htm).
    
    **Tips:** Om du vill dölja rubriken på bladet väljer du listrutemenyn till höger om rubriken (blad 1) och väljer Dölj rubrik.
2. Från rutan **Data** drar du fältet Vinst till hyllan Rader.
    
    ![En tabell baserad på fälten Vinst och Beställningsdatum, där vinst per år beräknas.](/tableau/current/sv-se/pro/desktop/sv-se/Img/Example_1d.png)
    
    Fältet Vinst är grönt på hyllan Rader, vilket betyder att det är kontinuerligt.Dessutom ändras fältnamnet till SUM(vinst).Det beror på att mätvärden automatiskt aggregeras när du lägger till dem i vyn och standardaggregeringen för det här mätvärdet är SUM (summa).Mer information om vad som händer när du lägger till ett mätvärde i en vy – och varför – finns i [Dimensioner och mätvärden, blått och grönt](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm).
    
    Tableau omvandlar tabellen till ett linjediagram och skapar en vertikal axel (längs vänster sida) för mätvärdet.
    
    Ett linjediagram är ett bra sätt att jämföra data över tid och identifiera trender effektivt.
    
    Det här linjediagrammet visar vinst över tid.Varje punkt längs linjen visar summan av vinsten för motsvarande år.
    
    ![Ett linjediagram som visar den stadiga vinstökningen från 2021 till 2024.](/tableau/current/sv-se/pro/desktop/sv-se/Img/Example_1e.png)
    
    Nästa steg är att gå lite djupare in i tidsdimensionen.
    
    ## Gå djupare in i data
    
    Det här steget visar hur du kan ändra vyn för att visa kvartal utöver år.När du går nedåt i hierarkin ändras vyn till en kapslad tabell.
    
    Du kan visa \[Orderdatum\] efter kvartal med någon av följande metoder:
    
    - Välj plusknappen ![En plussymbol.](/tableau/current/sv-se/pro/desktop/sv-se/Img/symbol_plusminus.png) till vänster i fältet YEAR(Orderdatum) för Kolumner.
        
        ![En markör som hovrar över en dimension i hyllan Kolumner, som visar ett verktygstips för år för orderdatum.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example2a.png)
    - Dra fältet **Orderdatum** (igen) från rutan Data och släpp det på hyllan **Kolumner** till höger om YEAR(orderdatum).
    
    Den nya dimensionen delar in vyn i separata rutor för varje år.Varje ruta har i sin tur kolumner för kvartal.Den här vyn kallas en kapslad tabell eftersom den visar flera rubriker med kvartal kapslade inom år.Ordet rubriker kanske är lite missvisande i det här exemplet, eftersom årsrubrikerna visas längst upp i diagrammet, medan kvartalsrubrikerna visas längst ner.
    
    ![Ett linjediagram som visar kvartalsvinster från 2016 till 2019.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example2c.png)
    
    ## Öka detaljnivån med små multiplar
    
    Det här steget visar hur du kan ändra den kapslade tabellvyn för att lägga till kundsegment.Det skapar vad som kallas en _vy med små multiplar_.
    
    Dra dimensionen Segment från rutan **Data** och släpp den sedan precis till vänster om **SUM(vinst)** på Rader.
    
    ![En visualisering med en pil som indikerar dragandet av dimensionen Segment från rutan Data till hyllan Rader.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example3c.png)
    
    Fältet läggs till på hyllan Rader och radrubriker skapas.Varje rubrik representerar en medlem i fältet Segment.
    
    Du kan uppnå samma sak genom att släppa Segment precis till vänster om vinstaxeln i vyn (visas i bilden nedan).Tableau stöder ofta flera sätt att lägga till fält i vyn.
    
    ![Ett linjediagram som visar vinst över tid.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example3a.png)
    
    **Obs!** Det går inte att placera en dimension till höger om ett mätvärde på hyllan Rader eller Kolumner i Tableau, eftersom den visuella strukturen inte skulle vara meningsfull i vyn.
    
    Den nya dimensionen delar in vyn i 12 rutor, en för varje kombination av år och segment.Den här vyn är ett mer komplext exempel på en kapslad tabell.Varje vy som innehåller den här typen av rutnät av enskilda diagram kallas en vy med små multiplar.
    
    ![Ett linjediagram som visar vinst per segment och kvartal för år 2016 till 2019.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example3b.png)
    
    Detta kan vara rätt detaljnivå för vyn.Ett annat alternativ här kan vara att filtrera bort en del av informationen för att förenkla vyn.
    
    ## Filtrera vyn för att fokusera din utforskning
    
    Det här avsnittet visar hur du kan fokusera din utforskning genom att bara visa en delmängd av data, till exempel genom att ändra vyn för att endast visa data för ordrar under 2018 och 2019.
    
    1. Dra mätvärdet **Orderdatum** från rutan **Data** och släpp det på hyllan Filter.
        
        ![Dialogrutan Filterfält med alternativ för filtrering efter orderdatum och mätvärdet År markerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example4a.png)
    2. I dialogrutan Filtrera fält väljer du den datumnivå som du vill filtrera på – År.Klicka sedan på Nästa.
    3. I nästa ruta tar du bort två år som du inte vill inkludera i vyn, i detta fall 2021 och 2022.
    4. Välj OK när du är klar.
    
    Vyn uppdateras till att endast visa datarader där Orderdatum är 2023 eller 2024.Tableau kan nu tilldela mer utrymme till de data som intresserar dig.
    
    ![Ett linjediagram som visar vinst per segment och kvartal för 2018 och 2019.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example4f.png)
    
    Därefter ökar du detaljnivån i datautforskningen genom att dra ett fält till egenskapen Färg på kortet Markeringar.
    
    ## Använda kortet Markeringar för att lägga till djup i din analys
    
    Det här steget visar hur du kan ändra vyn för att färga markeringarna baserat på region.
    
    1. Dra dimensionen Region från rutan **Data** och släpp den på Färg.
        
        Genom att placera en dimension på Färg separeras markeringarna efter medlemmarna i dimensionen och en unik färg tilldelas varje medlem.Färgförklaringen visar varje medlemsnamn och tillhörande färg.
        
        ![En visualisering med en pil som indikerar dragandet av dimensionen Region från rutan Data till avsnittet Färg på kortet Markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example5a.png)
        
        Varje ruta har nu fyra linjer, en för varje region.Visualiseringen visar nu vinstdata som sammanfattar detaljnivån för regionen.
        
        Den här vyn visar nu vinst för varje kundsegment och region för 2018 och 2019.
        
        ![Ett linjediagram som visar vinsttrender per region och kvartal för år 2018 och 2019.](/tableau/current/sv-se/pro/desktop/sv-se/Img/example5b.png)
        
        Mer information om kortet Markeringar och detaljnivå finns i [+Referens för hyllor och kort](https://help.tableau.com/current/pro/desktop/sv-se/buildmanual_shelves.htm#Mark), [Markeringar](https://help.tableau.com/current/pro/desktop/sv-se/view_parts.htm#Marks) och [Så här påverkar dimensioner detaljnivån i vyn](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm#DimLOD).Du kan också titta på [Understanding the grain in your data](https://www.tableautim.com/playlist-video/understanding-the-grain-of-your-data-in-tableau) (på engelska) från Tableau Tim.

## Fler resurser

Information om relaterade ämnen och platser finns även här:

- Ingående Tableau Desktop\-handledning: [Kom igång med Tableau Desktop](https://help.tableau.com/current/guides/get-started-tutorial/sv-se/get-started-tutorial-home.htm)
- Webbinarier på begäran: [Hemligheter med visuell analys](https://www.tableau.com/learn/series/secrets-of-visual-analytics)
- Skapa grundläggande diagramtyper: [Skapa vanliga diagramtyper i datavyer](https://help.tableau.com/current/pro/desktop/sv-se/dataview_examples.htm) och [Välja rätt diagramtyp för dina data](https://help.tableau.com/current/pro/desktop/sv-se/what_chart_example.htm)
- Skapa kartor: [Kartor och geografisk dataanalys i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/maps.htm)
- Använd Tableau Cloud och Tableau Server för att utforska data och redigera vyer: [Använda Tableau på webben](https://help.tableau.com/current/pro/desktop/sv-se/web_author_home.htm)

**Titta på en video**: På [Tableau Tims webbplats](https://www.tableautim.com/playlist-video/pie-chart-in-tableau-tableau-charts) och [YouTube-kanal](https://www.youtube.com/@TableauTim/videos) kan du ta del av diskussioner och demonstrationer av många Tableau-koncept och produktfunktioner.