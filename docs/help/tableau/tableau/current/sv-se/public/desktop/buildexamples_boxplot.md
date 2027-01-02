---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e3b88e87222bbf3688fc977658efea3988eb6516a47f552e46033ea051f001a
title: Skapa ett diagram av typen låda och morrhår
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e1029ccca268dedebff6e019de804c632396187c9512720673a885a07706acb
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ett diagram av typen låda och morrhår

Använd låda och morrhår, även känd som låda- och morrhårsdiagram för att visa fördelningen av värden längs en axel.

Lådor anger de mellersta 50 procenten av data (det vill säga de två mittersta kvartilerna av datafördelningen). Du kan konfigurera linjer, så kallade _morrhår_, för att visa alla punkter inom 1,5 gånger kvartilavståndet (med andra ord, alla punkter inom 1,5 gånger bredden på den angränsande lådan) eller alla punkter vid maximal omfattning av data, såsom visas på följande bild:

![Ett låddiagram som visar genomsnittlig vikt efter kön.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot1.png)

De grundläggand byggblocken för ett diagram av typen låda och morrhår är följande:

- **Markeringstyp**: Cirkel
- **Hyllan Kolumner**: Dimension
- **Hyllan Rader**: Mätvärde
- **Detalj**: Dimension
- **Referenslinje**: Låda och morrhår Information om hur du lägger till en referenslinje finns i [Referenslinjer, band, distributioner och lådor](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm).

Skapa ett diagram av typen låda och morrhår som visar rabatter efter region och kundsegment genom att följa dessa steg:

1. Anslut till Urval – Superstore\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra dimensionen Segment till Kolumner.
3. Dra mätvärdet Rabatt till Rader. Tableau skapar en lodrät axel och bygger ett stapeldiagram, vilket är standard när det finns en dimension på hyllan Kolumner och ett mätvärde på hyllan Rader.
4. Klicka på fältet Rabatt på hyllan Rader och hovra över Mätvärde (summa) och ändra sedan aggregeringen till **Genomsnitt**.
5. Dra dimensionen Region till Kolumner och släpp det till höger om Segment. Nu har du en dimensionshierarki i två nivåer från vänster till höger i vyn där regioner (listas utmed botten) ligger kapslade inom segment (listas utmed toppen).
6. Klicka på Visa mig i verktygsfältet och välj diagramtypen låda och morrhår.
    
    ![Visa mig-rutnätet med diagramalternativ, där alternativet att skapa ett låddiagram är valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot_1.png)
    
    Tableau visar diagramtypen låda och morrhår:
    
    ![Ett låddiagram som visar den genomsnittliga rabatten efter segment.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot_2_10.0.png)

Observera att det bara finns några markeringar i varje låda och morrhår-diagram. Tableau omtilldelade även Region från hyllan Kolumner till kortet **Markeringar**. När du ändrade diagramtypen till låda och morrhår fastställde Tableau vad de olika markeringarna i diagrammet ska representera. Den fastställer att markeringarna ska representera regioner. Vi ska ändra det.

1. Dra Region från kortet **Markeringar** tillbaka till Kolumner till höger om Segment.
    
    ![Ett låddiagram som visar den genomsnittliga rabatten efter segment och region.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot_3_10.0.png)
    
    De vågräta linjerna är tillplattade låda och morrhår-diagram vilket är vad som händer när låda och morrhår-diagram baseras på en enda markering. Låda och morrhår-diagram är tänkta att visa en distribution av data och det kan bli svårt när data aggregeras som den gör i den aktuella vyn.
2. Dela upp data genom att välja Analys > Aggregera mätvärden. Detta aktiverar eller inaktiverar aggregering. Eftersom data aggregeras som standard i Tableau så delar det upp data när du väljer det här kommandot för första gången. Mer information finns i [Dela upp data](https://help.tableau.com/current/public/desktop/sv-se/calculations_aggregation.htm#DisAggData).
    
    I stället för en enda markering för varje kolumn i vyn får du nu ett intervall med markeringar, ett för varje rad i datakällan.
    
    ![Ett låddiagram som visar rabatt efter segment och region.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot_4_10.0.png)
    
    Vyn visar nu den information vi vill se. De resterande stegen gör vyn mer läsbar och inbjudande.
3. Klicka på knappen Växla ![Knappen Byt axlar.](/tableau/current/sv-se/public/desktop/sv-se/Img/environ_swap.png) för att växla axlarna. Låda och morrhår-diagrammet går nu från vänster till höger:
    
    ![Ett låddiagram som visar rabatt efter segment och region.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot_5_10.0.png)
4. Högerklicka (Ctrl-klicka på Mac) på höger axel och välj Redigera referenslinje.
5. I dialogrutan Redigera referenslinje, band, eller ruta i listmenyn Fyllnad väljer du ett spännande färgschema.
    
    ![Dialogruta för att redigera låddiagram.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot_6_10.0.png)
    
    Mer om dessa alternativ finns i [Skapa låda och morrhår](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm#Add_a_Box_Plot) i artikeln **Referenslinjer, band, distributioner och rutor**.

Nu är vyn klar:

![Ett vågrätt låddiagram som visar rabatter efter segment och region.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot_7_10.0.png)

Mer information om låda och morrhår-diagram [Referenslinjer, band, distributioner och lådor](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm).