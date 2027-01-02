---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 416812619fa3853e07db05bfc812ddc3ec692de8161a7f8e908d945b1d039767
title: "Snabbstart: kombinationsdiagram"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a666c168cce764065598abd4676d62c09be7710727730fb06f2092794a8d0bb
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ett kombinationsdiagram

Kombinationsdiagram är vyer som använder flera markeringstyper i samma visualisering. Du kan till exempel visa summan av vinsten som staplar med en rad över staplarna som visar summan av försäljningen. Du kan också använda kombinationsdiagram för att visa flera detaljnivåer i samma vy. Du kan till exempel ha ett linjediagram med enskilda rader som visar genomsnittlig försäljning över tid för varje kundsegment. Sedan kan du ha en annan rad som visar det kombinerade genomsnittet för alla kundsegment.

Så här skapar du ett kombinationsdiagram:

1. Anslut till Superstore-datakällan (om det behövs kan du ladda ner den från Tableau Public-sidan med exempeldata).
2. Navigera till ett nytt arbetsblad.
3. Från rutan **Data** drar du Orderdatum till hyllan Kolumner.
4. Högerklicka på YEAR(Orderdatum) på hyllan Kolumner och välj Månad.
    
    ![Filtermeny med alternativet Månad markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/area_charts1.2.png)
5. Från rutan **Data** drar du Försäljning till hyllan Rader.
6. Från rutan **Data** drar du Vinst till hyllan Rader och placerar det till höger om SUM(Försäljning).
7. Högerklicka på SUM (Vinst) på radhyllan och välj Dubbel axel.
    
    ![Ett linjediagram som visar en snabbmeny med alternativet Dubbel axel valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/combo_chart3.png)
    
    Vyn uppdateras. Mätvärdesnamn läggs till i Färg på kortet Markeringar för att skilja mellan raderna.
    
    ![En visualisering av ett linjediagram som visar vinst och försäljning per månad, där vinsten visas i blått och försäljningen i orange.](/tableau/current/sv-se/public/desktop/sv-se/Img/combo_chart2.png)
    
    **Obs**! Vissa markeringar kan vara dolda bakom andra. Om du vill flytta markeringarna framåt eller bakåt högerklickar du på en av axlarna i visualiseringen och väljer Flytta markeringar bakåt eller Flytta markeringar framåt.
8. Klicka på listrutan Markeringstyp på kortet Markeringar SUM(Vinst) och välj Stapel.
    
    ![Kortet Markeringar med markeringen summa av vinst vald och en listrutemeny med alternativet för stapeldiagram valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/combo_chart4.png)
9. Högerklicka på axeln Vinst i visualiseringen och välj Synkronisera axel.
    
    ![Ett stapeldiagram som visar en snabbmeny med alternativet Synkronisera axel valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/combo_chart5.png)
    
    Vyn uppdateras och ser ut så här:
    
    ![En visualisering som visar vinst och försäljning efter månad, där vinsten visas med blå staplar och försäljningen med ett orange streck.](/tableau/current/sv-se/public/desktop/sv-se/Img/combo_chart6.png)