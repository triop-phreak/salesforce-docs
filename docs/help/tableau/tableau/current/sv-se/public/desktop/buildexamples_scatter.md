---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11522575de44c93052bff6d7ba3e9e69114d0a4630163877e8ebbfefd6065b19
title: Skapa ett punktdiagram
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/buildexamples_scatter.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/buildexamples_scatter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ea9e869cb5e3866de9ec240f3fc355f6732533243c7053e04d7734c684ffe98
description: Build a scatter plot to visualize relationships between numerical measures.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ett punktdiagram

Använd punktdiagram för att visualisera relationerna mellan numeriska variabler.

Skapa punktdiagram i Tableau genom att placera minst ett mätvärde på hyllan Kolumner och minst ett på hyllan Rader. Om de här hyllorna innehåller både dimensioner och mätvärden placerar Tableau mätvärden på de innersta fälten. Detta innebär att mätvärdena alltid visas till höger om de dimensioner som placerats på hyllorna. ”Innersta” hänvisar i det här fallet till tabellstrukturen.

<table align="center" style="margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Skapar enklare punktdiagram</b></td><td><b>Skapar en punktdiagramsmatris</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/dataview_examples_scatter1a.png" alt="Mätvärdet summa av försäljning på hyllan Kolumner och mätvärdet summa av vinst på hyllan Rader."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/dataview_examples_scatter1b.png" alt="Mätvärdena region och summa av försäljning på hyllan Kolumner och mätvärdena kategori och summa av vinst på hyllan Rader."></td></tr></tbody></table>

Det går att använda flera markeringstyper i punktdiagrammen. Formmarkeringen används som standard i Tableau. Du kan behöva använda andra markeringstyper som cirklar eller fyrkanter, beroende på vilka data du använder. Du hittar mer information i [Ändra typ av markering i vyn](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_marktypes.htm).

Följ de här stegen för att jämföra försäljning med vinst med hjälp av punktdiagram och trendlinjer:

1. Öppna Superstore\-datakällan(om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra mätvärdet Försäljning till Kolumner.
    
    I Tableau aggregeras mätvärdet som en summa och en vågrät axel skapas.
3. Dra mätvärdet Vinst till Rader.
    
    I Tableau aggregeras mätvärdet som en summa och en lodrät axel skapas.
    
    Mätvärden kan innehålla kontinuerliga numeriska data. Vid punktjämförelsen jämförs två siffror och resultattabellen är analog med kartesiska tabeller med x- och y-koordinater.
    
    Du har nu skapat ett punktdiagram med en markering.
    
    ![Ett punktdiagram som visar summan av försäljning och vinst med en markering.](/tableau/current/sv-se/public/desktop/sv-se/Img/scatter_16.png)
4. Dra dimensionen Kategori till Färg på kortet Markeringar.
    
    Detta delar upp data i tre markeringar (en för varje dimensionsmedlem) som sedan kodas med färg.
    
    ![Ett punktdiagram som visar summan av försäljning och vinst med tre markeringar.](/tableau/current/sv-se/public/desktop/sv-se/Img/scatter_18.png)
5. Dra dimensionen Region till Detalj på kortet Markeringar.
    
    Nu visas betydligt fler markeringar i vyn. Antalet markeringar är samma som antalet distinkta regioner i datakällan multiplicerat med antalet kategorier. (Klicka på knappen Ångra i verktygsfältet för att se vad som händer om du släpper dimensionen Region på **Form** i stället för Detalj.)
    
    ![Ett punktdiagram över försäljning och vinst efter produktkategori.](/tableau/current/sv-se/public/desktop/sv-se/Img/scatter_19.png)
6. Dra modellen Trendlinje till vyn och släpp på modelltypen för att lägga till trendlinjer från rutan Analys.
    
    ![Process för att lägga till en linjär trendlinje i ett punktdiagram.](/tableau/current/sv-se/public/desktop/sv-se/Img/scatter_22.png)
    
    Trendlinjerna innehåller statistiska definitioner för relationen mellan två numeriska värden. Båda axlar måste innehålla fält som motsvarar ett antal för att trendlinjer ska kunna läggas till i vyn. Det är alltid fallet med punktdiagram.
    
    Tre linjära trendlinjer läggs till i Tableau: en för varje färg som används för att skilja de tre kategorierna åt.
    
    ![Ett punktdiagram över försäljning och vinst efter produktkategori med trendlinjer.](/tableau/current/sv-se/public/desktop/sv-se/Img/scatter_20.png)
7. Placera markören över trendlinjen för att visa statistisk information om den modell som används för att skapa linjen.
    
    ![Ett verktygstips på ett punktdiagram med trendlinjer.](/tableau/current/sv-se/public/desktop/sv-se/Img/scatter_21.png)
    
    Du hittar mer information i [Bedöma signifikans hos trendlinje](https://help.tableau.com/current/public/desktop/sv-se/trendlines_add.htm#significance). Det går även att anpassa trendlinjen för användning av olika modelltyper eller för att inkludera konfidensband. Mer information finns i [Lägga till trendlinjer i en visualisering](https://help.tableau.com/current/public/desktop/sv-se/trendlines_add.htm).
    
    ### Se även
    
    [Exempel: Punktdiagram, aggregering och detaljnivå](https://help.tableau.com/current/public/desktop/sv-se/calculations_aggregation.htm#ExampleScatter)