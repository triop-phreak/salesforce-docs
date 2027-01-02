---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ff2748554a348bd3f42deeb8f7e529eb259f9ddc1e3f7af3f1a11ae0558e665
title: "Snabbstart: jämförande stapeldiagram"
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/qs_bullet_graphs.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/qs_bullet_graphs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e62f77c912ff6641fd9cdc821584913e06cc5fa582a195d54584290360e070bc
description: "Quick start: build a bullet graph to compare a measure against reference lines."
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ett jämförande stapeldiagram

Ett jämförande stapeldiagram är en variation av ett stapeldiagram som har utvecklats för att ersätta instrumentbrädans mätare. Ett jämförande stapeldiagram är användbart för att jämföra prestandan för ett primärt mätvärde mot en eller flera andra mätvärden. Det består av ett mätvärde som utgör staplarna och ett andra mätvärde som visas som en referenslinje med distributionsband. Mer information om hur du konstruerar eller läser ett jämförande stapeldiagram finns i [Jämförande stapeldiagram](https://www.tableau.com/sv-se/chart/what-is-bullet-graph) på Tableaus webbplats. Nedan hittar du ett jämförande stapeldiagram som visar inkommande turism jämfört med utgående turism.

De grundläggande byggstenarna för ett jämförande stapeldiagram är följande:

- **Markeringstyp**: stapel (eller automatisk)
- **Hyllan Kolumner**: första mätvärdet
- **Hyllan Rader**: dimension
- **Detalj** och **referenslinje med distributionsband**: andra mätvärdet

Följ de här stegen för att skapa ett jämförande stapeldiagram:

1. Anslut till datakällan Globala indikatorer.
2. Navigera till ett nytt arbetsblad.
3. I rutan **Data** i mappen **Utveckling** väljer du fälten för Inkommande turism och Utgående turism (håll ned skifttangenten för att välja flera fält).
4. Välj Visa mig längst upp till höger i verktygsfältet.
5. I Visa mig väljer du **Jämförande stapeldiagram**.
6. Klicka på Visa mig igen för att stänga den.
7. Från rutan **Data** drar du Region till hyllan Rader.
    
    Vyn uppdateras och ser ut så här:
    
    ![En visualisering med ett jämförande stapeldiagram som representerar inkommande turism efter region.](/tableau/next/sv-se/pro/desktop/sv-se/Img/bullet_graph2.png)

### Granska ditt arbete! Titta på steg 3–7 nedan:

![Skapa ett jämförande stapeldiagram i Tableau.](/tableau/next/sv-se/pro/desktop/sv-se/Img/bullet_graph1.gif)

Obs! I Tableau 2020.2 och senare versioner visar rutan Data inte längre Dimensioner och Mätvärden som etiketter. Fälten visas efter tabell eller mapp.

### Byt ut referenslinjefält

Ibland behöver du kanske byta referenslinjefälten. Den inkommande turismen visas till exempel som en referensdistribution i stället för en stapel.

För att byta ut de två mätvärdena högerklickar du på (kontroll + klicka på Mac) axeln och väljer Byt ut referenslinjefält.

![Snabbmenyn för jämförande stapeldiagram med alternativet Byt ut referenslinjefält markerat](/tableau/next/sv-se/pro/desktop/sv-se/Img/bulletgraph3_qs.png)

### Redigera distributionen

Högerklicka på (kontroll + klicka på Mac) axeln i vyn och välj Redigera referenslinje och välj sedan en av referenslinjerna för att ändra den.

![Dialogrutan Redigera referenslinje, band eller ruta med alternativet för beräkningsvärde valt för att visa att procentsatser på 60 % och 80 % av genomsnittlig budgetförsäljning har angetts.](/tableau/next/sv-se/pro/desktop/sv-se/Img/bulletgraph4_qs.png)