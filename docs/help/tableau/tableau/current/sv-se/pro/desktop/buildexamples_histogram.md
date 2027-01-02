---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2ee6abcb5fc39c6de1d87e2eb1a524691c0e063040176409f7cf9196705fc81
title: Skapa ett histogram
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/buildexamples_histogram.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/buildexamples_histogram.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31a2521235a70e406ae6c8654fa4522dc3da5eb4c421d3c63f37ca1179e821e7
description: Build a histogram to display the distribution of a continuous measure grouped into bins.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa ett histogram

Ett histogram är ett diagram som visar storleken på en distribution. Ett histogram ser ut som ett stapeldiagram men grupperar värden för ett kontinuerligt mätvärde i intervall eller klasser.

De grundläggand byggblocken för ett histogram är följande:

- **Markeringstyp**: Automatisk
- **Hyllan Rader**: Kontinuerligt mätvärde (aggregerat efter antal eller distinkt antal)
- **Hyllan Kolumner**: Klass (kontinuerlig eller diskret). _**Obs!** Den här klassen ska skapas från det kontinuerliga mätvärdet på hyllan Rader. Mer information om hur du skapar en klass från ett kontinuerligt mätvärde finns i [Skapa klasser från ett kontinuerligt mätvärde](https://help.tableau.com/current/pro/desktop/sv-se/calculations_bins.htm)._

I Tableau kan du skapa ett histogram med hjälp av Visa mig.

1. Anslut till **Superstore**\-datakällan (om det behövs kan du ladda ner den från [Tableau Public-sidan med exempeldata](https://public.tableau.com/app/learn/sample-data)).
2. Dra Mängd till Kolumner.
3. Klicka på Visa mig på verktygsfältet och välj diagramtypen histogram. Diagramtypen histogram finns tillgänglig från Visa mig när vyn innehåller ett enda mätvärde och inga dimensioner.
    
    ![Visa mig-menyn med ett histogram valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/histogram1.png)
    
    Tre saker händer när du klickar på histogram-ikonen i Visa mig:
    
    - Vyn ändras till att visa lodräta staplar med en kontinuerlig x-axel (1–14) och en kontinuerlig y-axel (0–5 000).
    - Mätvärdet Mängd som du placerade i hyllan Kolumner som har aggregerats som SUM byts ut mot den kontinuerliga dimensionen Mängd (klass). (Den gröna färgen för hyllan Kolumner indikerar att fältet är kontinuerligt.)
    - Mätvärdet Mängd flyttar till hyllan Rader och aggregeringen ändras från SUM till CNT (Antal).
    
    ![Ett histogram som visar fördelningen av antal.](/tableau/current/sv-se/pro/desktop/sv-se/Img/histogram3_10.0.png)

Mätvärdet Mängd hämtar antalet objekt i en viss order. Histogrammet visar att ungefär 4 800 ordrar innehöll två objekt (den andra stapeln), ungefär 2 400 ordrar innehöll 4 objekt (den tredje stapeln) och så vidare. Klasstorleken är 1,77 och därför är staplarna inte i linje med axelns skalstreck. (Om du vill visa eller ändra klassens storlek högerklickar du på klassen i rutan Data och väljer Redigera ….)

![Dialogrutan Redigera klasser som visar klasstorleken](/tableau/current/sv-se/pro/desktop/sv-se/Img/histogram_binsize.png)

Vi kan ta vyn ett steg till och lägga till Segment till Färg för att se om vi kan identifiera en relation mellan kundsegment (konsument, företag eller hemmakontor) och mängden objekt per order.

1. Dra Segment till Färg.
    
    ![Ett staplat histogram som visar fördelningen av antal efter segment.](/tableau/current/sv-se/pro/desktop/sv-se/Img/histogram4_10.0.png)
    
    Färgerna uppvisar ingen tydlig trend. Vi tar och visar procentandelen av varje stapel som tillhör varje segment.
2. Håll in Ctrl-tangenten och dra fältet CNT(Mängd) från hyllan Rader till Etikett.
    
    Om du håller in Ctrl-tangenten så kopieras fältet till den nya platsen utan att försvinna från sin ursprungliga plats.
3. Högerklicka (Ctrl-klicka på en Mac) på fältet CNT(Mängd) på kortet Markeringar och välj Snabb tabellberäkning > Procent av totalvärde.
    
    Nu visar varje färgad sektion av varje stapel sin procentandel av totalt antal:
    
    ![Ett staplat histogram som visar antal efter segment och klass.](/tableau/current/sv-se/pro/desktop/sv-se/Img/histogram6_10.0.png)
    
    Men vi vill att procentandelarna är per stapel.
4. Högerklicka på fältet CNT(Mängd) på kortet Markeringar igen och välj Redigera tabellberäkning.
5. I dialogrutan tabellberäkning ändrar du värdet på fältet Beräkna med till Cell.
    
    ![Ett tabellberäkningsfönster som visar hur procentandelen av det totala antalet beräknas.](/tableau/current/sv-se/pro/desktop/sv-se/Img/histogram7_10.0.png)

Nu har vi den vy vi vill ha:

![Ett staplat histogram som visar antal efter segment.](/tableau/current/sv-se/pro/desktop/sv-se/Img/histogram8_10.0.png)

Det finns fortfarande inga bevis på att procentandelar efter kundsegment uppvisar någon trend när antalet objekt i en order ökar.