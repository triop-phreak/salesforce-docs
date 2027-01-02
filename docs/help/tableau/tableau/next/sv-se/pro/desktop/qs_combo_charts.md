---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4e911e5a2ee0911f3598b86a4c7104e39e61095bd83f2422cc3464f56bd06afd
title: "Snabbstart: kombinationsdiagram"
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9bfe8104c037de97ac26ccb1605387285fac894e5affe9d878df2493deb6d8ce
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
    
    ![Filtermeny med alternativet Månad markerat.](/tableau/next/sv-se/pro/desktop/sv-se/Img/area_charts1.2.png)
5. Från rutan **Data** drar du Försäljning till hyllan Rader.
6. Från rutan **Data** drar du Vinst till hyllan Rader och placerar det till höger om SUM(Försäljning).
7. Högerklicka på SUM (Vinst) på radhyllan och välj Dubbel axel.
    
    ![Ett linjediagram som visar en snabbmeny med alternativet Dubbel axel valt.](/tableau/next/sv-se/pro/desktop/sv-se/Img/combo_chart3.png)
    
    Vyn uppdateras. Mätvärdesnamn läggs till i Färg på kortet Markeringar för att skilja mellan raderna.
    
    ![En visualisering av ett linjediagram som visar vinst och försäljning per månad, där vinsten visas i blått och försäljningen i orange.](/tableau/next/sv-se/pro/desktop/sv-se/Img/combo_chart2.png)
    
    **Obs**! Vissa markeringar kan vara dolda bakom andra. Om du vill flytta markeringarna framåt eller bakåt högerklickar du på en av axlarna i visualiseringen och väljer Flytta markeringar bakåt eller Flytta markeringar framåt.
8. Klicka på listrutan Markeringstyp på kortet Markeringar SUM(Vinst) och välj Stapel.
    
    ![Kortet Markeringar med markeringen summa av vinst vald och en listrutemeny med alternativet för stapeldiagram valt.](/tableau/next/sv-se/pro/desktop/sv-se/Img/combo_chart4.png)
9. Högerklicka på axeln Vinst i visualiseringen och välj Synkronisera axel.
    
    ![Ett stapeldiagram som visar en snabbmeny med alternativet Synkronisera axel valt.](/tableau/next/sv-se/pro/desktop/sv-se/Img/combo_chart5.png)
    
    Vyn uppdateras och ser ut så här:
    
    ![En visualisering som visar vinst och försäljning efter månad, där vinsten visas med blå staplar och försäljningen med ett orange streck.](/tableau/next/sv-se/pro/desktop/sv-se/Img/combo_chart6.png)