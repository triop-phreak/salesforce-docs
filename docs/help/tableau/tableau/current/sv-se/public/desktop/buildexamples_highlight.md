---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08d501e0d180be0d9780f3caf21e8c7b11fd4e660805cbe2cd279cea16747945
title: Skapa en framhävningstabell eller ett färgdiagram
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d6c04f4359cd646d1da92cf91e5965d9f8914c552b54c2b85ad7e2c2169d823
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en framhävningstabell eller ett färgdiagram

Använd framhävningstabeller för att jämföra kategoriska data med färg.

I Tableau skapar du en framhävningstabell genom att placera en eller flera dimensioner i hyllan Kolumner och en eller flera dimensioner i hyllan Rader. Därefter väljer du Ruta som markeringstyp och placerar ett mätvärde av intresse på hyllan Färg.

Du kan förbättra den här grundläggande framhävningstabellen genom att ange storlek och form på tabellens celler för att skapa ett färgdiagram.

Skapa en framhävningstabell som utforskar hur vinsten varierar mellan regioner, produktunderkategorier och kundsegment genom att följa dessa steg:

1. Anslut till Superstore\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra dimensionen Segment till Kolumner.
    
    Tableau skapar rubriker med etiketter som tas från dimensionsmedlemmarnas namn.
3. Dra dimensionerna Region och Underkategori till Rader och släpp Underkategori till höger om Region.
    
    Nu har du en kapslad tabell med kategoriska data (det vill säga dimensionen Underkategori är kapslad inom dimensionen Region).
4. Dra mätvärdet Vinst till Färg på kortet Markeringar.
    
    I Tableau aggregeras mätvärdet som en summa. Färgförklaringen motsvarar det kontinuerliga dataintervallet.
    
    ![Ett färgdiagram som visar vinst efter segment, regioner och underkategorier.](/tableau/current/sv-se/public/desktop/sv-se/Img/heat_6.png)
    
    I den här vyn kan du se data för endast den centrala regionen. Bläddra ner för att se data för andra regioner.
    
    I den centrala regionen visar det sig att kopiatorer är den mest lönsamma underkategorin (mörkblå) och pärmar och kontorsvaror de minst lönsamma (mörkorange).
5. Klicka på Färg på kortet Markeringar för att visa konfigurationsalternativ. I listrutan Kantlinje väljer du en mellangrå färg för cellens kantlinjer. Nu är det enklare att se de enskilda cellerna i vyn:
    
    ![Uppdaterat färgdiagram med mellangrå färg för cellkanterna.](/tableau/current/sv-se/public/desktop/sv-se/Img/heat_8.png)
6. Standardfärgpaletten är divergerande orange-blått. En palett med divergerande rött-svart kan lämpa sig bättre för vinst. Ändra färgpalett och gör att färgerna står ut mer genom att göra följande:
    
    - För muspekaren över färgförklaringen SUM(Vinst), klicka på listmenypilen som visas och välj Redigera färger.
    - I fältet Palett i dialogrutan Redigera färger väljer du Divergerande rött-svart i listrutan.
    - Markera kryssrutan Använd färgintervall, klicka på Tillämpa och därefter på OK.
        
        ![Ett fönster med en färgpalett i en färgskala med divergerande rött-svart. Färgskalan sträcker sig från negativa 5 300 dollar till 12 790 dollar. Alternativet för Använd fullständigt färgintervall är markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/heat_10.png)
        
        När du markerar det här alternativet tilldelar Tableau förstasiffran en full intensitet och slutsiffran en full intensitet. Om intervallet är från -10 till 100 ändras färgen som representerar negativa tal nyans mycket snabbare än de som representerar positiva tal.
        
        När du inte väljer Använd fullständigt färgintervall tilldelar Tableau färgintensitet som om intervallet var från -100 till 100 så nyansändringen är densamma på bägge sidor om noll. Effekten blir att färgkontrasterna i din vy blir mycket mer distinkta.
        
        Mer information om färgalternativ finns i [Färgpaletter och effekter](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties_color.htm).
    
    ![Uppdaterad vy med divergerande röd-svart färgpalett.](/tableau/current/sv-se/public/desktop/sv-se/Img/heat_11.png)

## Ändra storleken för att skapa ett färgdiagram

1. Dra mätvärdet Försäljning till Storlek på kortet Markeringar för att styra storleken på rutorna efter försäljningsmätvärdet. Du kan jämföra absoluta försäljningssiffror (efter storlek på rutorna) och vinst (efter färg).
    
    Inledningsvis ser markeringarna ut så här:
    
    ![En vy som visar rutornas inledande storlekar.](/tableau/current/sv-se/public/desktop/sv-se/Img/heat_12.png)
2. Förstora markeringarna genom att klicka på **Storlek** på kortet Markeringar för att få upp ett storleksreglage:
    
    ![En meny med alternativ för färg, storlek, etikett och detalj samt ett reglage. Det finns två knappar märkta SUM(Vinst) och SUM(Försäljning).](/tableau/current/sv-se/public/desktop/sv-se/Img/heat_13.png)
3. Dra skjutreglaget till höger tills rutorna i vyn är optimal storlek, Nu är vyn klar:
    
    ![En vy där rutornas storlek har ändrats.](/tableau/current/sv-se/public/desktop/sv-se/Img/heat_14.png)