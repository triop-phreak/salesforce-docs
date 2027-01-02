---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1da5e9b5ed0ced658a499951f13ebf9323b1fc708efcf5915b93553196e8b14
title: Bygga ett Gantt-schema
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/buildexamples_gantt.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/buildexamples_gantt.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6fa36406b4eced7f2a9f1130383c34418825b52ecf18a5bc010a2da116146772
description: Build a Gantt chart to show the duration of events or activities over time.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Bygga ett Gantt-schema

Använd Gantt-scheman för att visa varaktigheten av händelser eller aktiviteter.

I ett Gantt-schema visar varje enskild markering (vanligtvis en stapel) en varaktighet. Du kan till exempel använda ett Gantt-schema för att visa ett produktutbuds genomsnittliga leveranstid.

De grundläggande byggstenarna för ett Gantt-schema är följande:

- **Markeringstyp**: automatisk eller Gantt. Mer information om Gantt-markeringstypen finns i [Gantt-stapelmarkering](https://help.tableau.com/current/pro/desktop/sv-se/viewparts_marks_marktypes.htm#GanttBarMark).
- **Hyllan kolumner**: datum- eller tidsfält (kontinuerligt mätvärde)
- **Hyllan Rader**: en eller flera dimensioner
- **Storlek**: kontinuerligt mätvärde

Följ dessa steg om du vill skapa ett Gantt-schema som visar hur många dagar som i genomsnitt passerar mellan beställningsdatum och leveransdatum:

1. Anslut till **Superstore**\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra dimensionen Orderdatum till Kolumner. Tableau aggregerar datumen efter år och skapar kolumnrubriker med etiketter för åren.
3. I kolumnhyllan klickar du på listrutepilen År (orderdatum) och väljer sedan Veckonummer.
    
    ![Snabbmenyn för dimensioner.](/tableau/current/sv-se/pro/desktop/sv-se/Img/gantt_5.png)
    
    Kolumnrubrikerna ändras. Enskilda veckor anges med markeringar eftersom det finns 208 veckor under en fyraårsperiod, vilket är för många att visa som etiketter i vyn.
    
    ![Ett Gantt-diagram som visar veckan för orderdatumet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/gantt_6.png)
4. Dra dimensionerna för underkategori och sändningstyp till hyllan Rader. Släpp sändningstyp till höger om underkategorin. Detta bygger en hierarki av dimensioner på två nivåer längs den vänstra axeln.
    
    ![Ett Gantt-diagram som visar fördelningen av sändningstyp per underkategori över tid.](/tableau/current/sv-se/pro/desktop/sv-se/Img/gantt_7_762x466.png)

Därefter kommer vi att storleksanpassa markeringarna efter intervallets längd mellan orderdatumet och sändningsdatumet. Om du vill göra detta skapar du ett beräknat fält för att fånga det intervallet.

1. Klicka på Analys > Skapa beräknat fält i verktygsfältet. Du kan också högerklicka (Control-klicka på Mac) på valfritt fält i rutan Data och välja Skapa \> Beräknat fält.
2. I beräkningsdialogrutan namnger du det beräknade fältet OrderUntilShip.
3. I formelrutan anger du följande formel och klickar sedan på OK:
    
    `DATEDIFF('day',[Order Date],[Ship Date])`
    
    Formeln skapar ett anpassat mätvärde som fångar skillnaden mellan orderdatum och leveransdatum i dagar.
4. Dra mätvärdet OrderUntilShip till Storlek på kortet Markeringar.

Standardaggregationen för OrderUntilShip är Summa, men i detta fall är det mer logiskt att ta ett genomsnitt av värdena.

1. Högerklicka (Control-klicka på Mac) på fältet SUMMA(OrderUntilShip) på kortet Markeringar och välj sedan Mätvärde (summa) \> Genomsnitt.
    
    ![Ett fälts snabbmeny där mätvärdet ändras från Summa till Genomsnitt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/gantt_9.png)

Vyn börjar skapas. Men det finns för många markeringar inklämda i vyn.

![Ett Gantt-diagram som visar orderdatum efter underkategori och sändningstyp.](/tableau/current/sv-se/pro/desktop/sv-se/Img/gantt_10.png)

Vi kan göra våra data mer läsbara genom att filtrera ner till ett mindre tidsfönster.

1. Håll ned Ctrl-tangenten (Alternativ-tangenten på Mac) och dra fältet Vecka(orderdatum) från hyllan Kolumner till hyllen Filter.
    
    Genom att hålla nere Ctrl-tangenten (eller Alternativ-tangenten), talar du om för Tableau att du vill kopiera fältet till den nya platsen, med de anpassningar du har lagt till, utan att ta bort det från den gamla platsen.
2. Välj Datumintervall i dialogrutan Filtrera fält och klicka sedan på Nästa.
3. Ställ in intervallet till ett tremånadersintervall, till exempel 2021-01-01 till 2021-03-31, och klicka sedan på OK.
    
    Det kan vara svårt att få det exakta datumet med hjälp av skjutreglagen – det är lättare att bara skriva in de siffror du vill ha direkt i datumrutorna eller använda kalendern för att välja datum.
    
    ![En dialogruta för datumfiltrering där du kan filtrera efter datumintervall, startdatum, slutdatum eller särskilda datumfilter.](/tableau/current/sv-se/pro/desktop/sv-se/Img/gantt_1.png)
4. Dra dimensionen Sändningstyp till Färg på kortet Markeringar. Nu visar din vy dig all slags information om eftersläpningen mellan ordertider och sändningstider.
    
    ![Ett Gantt-diagram som visar försändelsevolymen efter sändningstyp och underkategori.](/tableau/current/sv-se/pro/desktop/sv-se/Img/gantt_13.png)
    
    Till exempel kan du se vilka sändningstyper som är mer benägna att utsättas för fördröjningstider, om fördröjningstiderna varierar beroende på kategori och om fördröjningstiderna är konsekventa över tid.

**Obs!** Om du publicerar denna vy till Tableau Server, kan du inkludera filter som låter användare interagera med vyn genom att variera tidsfönstret, eller filtrera bort olika underkategorier eller sändningstyper. Mer information finns i [Publicera datakällor och arbetsböcker](https://help.tableau.com/current/pro/desktop/sv-se/publish_overview.htm).