---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 459da9be8ad819f9ba6fc1494f78f88494dcaa134be16410d82e1ab580912591
title: Skapa en texttabell
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/buildexamples_text.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/buildexamples_text.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f2fb21acc360acf99a3cef1c9e1625ed2298f4e4ebbb191b9dc9262dd85c9c67
description: Build a text table (cross-tab) by placing dimensions on shelves and a measure on Text.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en texttabell

När du skapar texttabeller (även kallade korstabeller eller pivottabeller) i Tableau placerar du vanligtvis en dimension på hyllan Rader och en annan dimension på hyllan Kolumner. Därefter skapar du vyn genom att dra ett eller flera mätvärden till Text på kortet Markeringar.

Texttabeller använder markeringstypen för text. Den här markeringstypen används automatiskt i Tableau om vyn endast skapas med dimensioner (förutsatt att markeringstypen är inställd på Automatiskt). Mer information om textmarkeringstypen finns i [Textmarkering](https://help.tableau.com/current/pro/desktop/sv-se/viewparts_marks_marktypes.htm#TextMark).

## Bygga en texttabell med råvärden

Om du vill skapa en texttabell som visar försäljningssumman per år och kategori följer du dessa steg:

1. Anslut till **Superstore**\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra dimensionen Orderdatum till Kolumner.
    
    Datumet aggregeras per år och kolumnrubrikerna skapas.
3. Dra dimensionen Sub-Category (Underkategori) till Rows (Rader).
    
    Radrubrikerna skapas. När det finns kolumner med rubriker och rader med rubriker har du en giltig tabellstruktur. Mer information om hur du ändrar layouten för rad- och kolumnrubriker finns i [Definiera tabellstrukturen](https://help.tableau.com/current/pro/desktop/sv-se/formatting_tableoptions.htm).
    
    Nu kan du visa själva informationen genom att lägga till ett mätvärde till vyn.
4. Dra mätvärdet Sales (Försäljning) till Text på kortet Marks (Markeringar).
    
    I Tableau aggregeras mätvärdet som en summa.
    
    ![En tabell över försäljningen för varje underkategori från 2011 till 2014.](/tableau/current/sv-se/pro/desktop/sv-se/Img/text_3.png)
    
    Text används som markeringstypen. I varje cell i tabellen visas försäljningssumman för ett visst år och en viss underkategori. Vi kan se att underkategorierna för stolar och telefoner hade störst försäljning varje år.
5. Dra dimensionen Region till Rows (Rader)och släpp den till vänster om Sub-Category (Underkategori). En liten triangel visas för att ange att det nya fältet kommer att infogas till vänster om det befintliga fältet.
    
    ![Tabellen visar försäljning efter underkategori för 2011 och 2012.](/tableau/current/sv-se/pro/desktop/sv-se/Img/text_8.png)
    
    Nu visas försäljningen inte bara efter år och underkategori, utan även efter region. Regioner visas i bokstavsordning.
    
    ![En tabell som visar försäljningsdata efter region och underkategori från 2011 till 2014.](/tableau/current/sv-se/pro/desktop/sv-se/Img/text_9.png)
    
    Du kan dra dimensionen Region och släppa den till höger om Sub-Category (Underkategori) om du först vill ordna vyn efter underkategori och sedan efter region.
    
    ![Tabell över försäljningen av kontorsmaterial efter underkategori och region från 2011 till 2014.](/tableau/current/sv-se/pro/desktop/sv-se/Img/text_12.png)

## Ändra värdena till procent

1. Om du vill skapa en tabellberäkning som visar procentandelar högerklickar du på (Ctrl-klicka på Mac) fältet SUM(Sales) (SUM(Försäljning)) på kortet Marks (Markeringar) och väljer sedan Add Table Calculation (Lägg till tabellberäkning).
    
    ![En listrutemeny med alternativ för att formatera, filtrera eller redigera en tabellberäkning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/text_11.png)
2. Välj Percent of Total (Procent av totalvärde) för Calculation Type (Beräkningstyp) i dialogrutan Table Calculation (Tabellberäkning).
    
    Alternativen i dialogrutan ändras beroende på vilken typ av beräkning du väljer. Mer information om hur du använder tabellberäkningar finns i [Omvandla värden med tabellberäkningar](https://help.tableau.com/current/pro/desktop/sv-se/calculations_tablecalculations.htm).
    
    ![En meny för tabellberäkning för att beräkna procentandelen av den totala försäljningen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/text_13.png)
3. Välj Pane (Down) (Ruta (ned)) för Calculation definition (Beräkningsdefinition) och stäng dialogrutan Table Calculation (Tabellberäkning).
    
    Nu visas procentvärdena för varje region efter år inom respektive underkategori. Siffrorna i var och en av rutorna (de markerade områdena) uppgår tillsammans till 100 %.
    
    ![En tabell som visar summan av försäljningen efter underkategori för varje år från 2020 till 2022.](/tableau/current/sv-se/pro/desktop/sv-se/Img/text_14.png)
    
    Ruta (ned) är ett lämpligt alternativ eftersom det anger att beräkningen ska utföras lodrätt inom varje ruta i tabellen eller efter år.
    
    Eftersom tabellen har två lodräta dimensioner skulle Tabell (ned) ha beräknat procenten för summan uppifrån och ned för hela tabellen och ignorerat dimensionen Underkategori:
    
    ![](/tableau/current/sv-se/pro/desktop/sv-se/Img/text_14_tabledown.png "En tabellberäkning som visar Tabell (ned)")
    
    Ruta skulle beräkna för hela rutan och alla år:
    
    ![](/tableau/current/sv-se/pro/desktop/sv-se/Img/text_14_pane.png "En tabellberäkning som visar Ruta")