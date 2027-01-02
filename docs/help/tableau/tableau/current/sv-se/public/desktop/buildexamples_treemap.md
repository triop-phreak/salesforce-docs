---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bec62e6117fbe1640d5f41718c199e6dea3732f284e05025a7878a4c3619c928
title: Bygga en trädkarta
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/buildexamples_treemap.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/buildexamples_treemap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed1639b4dc4009fc8e3c5971d5645534c6fd80f8140e0aaf5b82629e401137b7
description: Build a treemap to display data as nested rectangles sized and colored by measures.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Bygga en trädkarta

Använd trädkartor för att visa data i kapslade rektanglar. Dimensioner används för att definiera trädkartans struktur och mätvärden används för att definiera de individuella rektanglarnas storlek eller färg. Trädkartor är en relativt enkel visualisering av data som kan ge insikter i ett visuellt attraktivt format.

De grundläggande byggstenarna för en trädkarta är följande:

- **Markeringstyp**: Automatisk eller fyrkantig
- **Färg**: Dimension eller Mätvärde
- **Storlek**: Mätvärde
- **Etikett** eller Detalj: Dimension(er)

Följ stegen nedan om du vill skapa en trädkarta som visar sammanlagda försäljningssummor för en rad produktkategorier.

1. Anslut till Superstore\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra dimensionen Underkategori till Kolumner.
    
    En horisontell axel visas som innehåller produktkategorier.
3. Dra mätvärdet Försäljning till Rader.
    
    Tableau aggregerar mätvärdet som en summa, skapar en lodrät axel och visar ett stapeldiagram, vilket är standard när det finns en dimension på hyllan Kolumner och ett mätvärde på hyllan Rader.
4. Klicka på Visa mig i verktygsfältet och välj sedan diagramtypen träddiagram.
    
    ![Ett verktyg för att välja diagram som framhäver diagramtypen trädkarta.](/tableau/current/sv-se/public/desktop/sv-se/Img/tree_1.png)
    
    Tableau visar följande trädkarta:
    
    ![En trädkarta visar försäljningen för olika underkategorier med kontorsmaterial och framhäver telefoner och stolar som bästsäljare.](/tableau/current/sv-se/public/desktop/sv-se/Img/tree_2_10.0.png)
    
    I denna trädkarta bestäms både storleken på rektanglarna och deras färg av värdet på Försäljning – ju större försäljningssumma för varje kategori, desto mörkare och större låda.
5. Dra dimensionen Sändningstyp till Färg på kortet Markeringar. I den resulterande vyn bestämmer Sändningstyp färgen på rektanglarna och sorterar dem i fyra separata områden. Försäljning avgör storleken på rektanglarna:
    
    ![Ett trädkarta som visar försäljningen för olika produktunderkategorier.](/tableau/current/sv-se/public/desktop/sv-se/Img/tree_3_10.0.png)
6. Försök med ett annat alternativ för att ändra trädet: Klicka på knappen **Ångra** för att ta bort Sändningstyp från vyn.
7. Dra mätvärdet Vinst till Färg på kortet Markeringar. Nu bestämmer Vinst färgen på rektanglarna och Försäljning bestämmer storleken:
    
    ![En trädkarta som visar produktunderkategorier efter deras totala vinst.](/tableau/current/sv-se/public/desktop/sv-se/Img/tree_4_10.0.png)

Storlek och Färg de viktigaste elementen i trädkartor. Du kan placera mätvärden på Storlek och Färg. Mätvärden på andra platser har ingen effekt. Trädkartor kan rymma valfritt antal dimensioner, inklusive en eller till och med två i Färg. Men ytterligare fler dimensioner leder bara till att kartan fördelas i ett allt större antal mindre rektanglar. Information om hur du placerar två dimensioner i Färg i en trädkarta finns i [Exempel – flera fält i färg](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties_color_ex1.htm).