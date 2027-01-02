---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b846b186cbbff28110c6c38039792fbce74520900dd7394d3cc8e3464cb99ac
title: Skapa avancerade framhävningsåtgärder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/actions_highlight_advanced.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/actions_highlight_advanced.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6646ac47dc4409bb22bbba1c26766bbf6b4d323cefb643a1fdbad2208ed2fbbb
description: Create advanced highlight actions specifying source sheets, target sheets, and matching fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa avancerade framhävningsåtgärder

Du kan definiera mer avancerade framhävningsåtgärder med hjälp av dialogrutan Åtgärder. Där kan du specificera käll- och målblad och de fält du vill använda för framhävning. Lär dig hur man skapar en framhävningsåtgärd genom att följa stegen nedan.

1. Välj Arbetsblad > Åtgärder på ett arbetsblad. Välj Instrumentpanel > Åtgärder på en instrumentpanel.
2. Klicka på knappen Lägg till åtgärd i dialogrutan Åtgärder och välj sedan Framhävning.
    
    ![Ett alternativ för att lägga till en framhävningsåtgärd.](/tableau/current/sv-se/public/desktop/sv-se/Img/highlightaction4.png)
3. Namnge åtgärden så att du kan identifiera den i dialogrutan Åtgärder. Försök att ge åtgärden ett beskrivande namn, t.ex. _Framhäv produkter som levererats med lastbil_. Du kan välja variabler i en listruta och använda dem i namnet. Sedan fylls de i baserat på värdena i det valda fältet.
4. Välj källblad eller datakälla med hjälp av listrutan. Om du väljer en datakälla eller ett instrumentpanelsblad kan du välja enskilda blad i det.
    
    ![En dialogruta som visar alternativ för att lägga till en framhävningsåtgärd.](/tableau/current/sv-se/public/desktop/sv-se/Img/highlightaction6.png)
5. Välj hur du vill utlösa åtgärden. Du kan välja bland följande alternativ:
    
    - Hovra – Håll pekaren över en markering i vyn för att köra åtgärden. Det här alternativet fungerar bra med framhävnings- och filteråtgärder på instrumentpaneler.
    - Välj – Kör åtgärden genom att klicka på en markering i vyn. Det här alternativet fungerar bra med alla sorters åtgärder.
    - Meny – Högerklicka (kontrollklicka på Mac) på en vald markering i vyn och välj sedan ett alternativ på snabbmenyn. Det här alternativet fungerar bra med filter- och URL-åtgärder.
6. Välj ett målblad. Om du väljer en instrumentpanel kan du välja enskilda blad på instrumentpanelen.
    
    ![Målblad som är tillgängliga att markera.](/tableau/current/sv-se/public/desktop/sv-se/Img/highlightaction8.png)
7. Välj de fält som du vill använda för framhävande. Välj bland följande alternativ:
    
    - Alla fält – Markeringar på målbladet framhävs när de matchar de markeringar som valts på källbladet. Alla fält beaktas när en matchning ska fastställas.
    - Datum och tider – Markeringar på målbladet framhävs när deras datum och tider matchar dem hos de markeringar som har valts på källbladet. Käll- och målarbetsbladen kan bara ha ett datumfält vardera, men datumfälten kan ha olika namn.
    - Valda fält – Markeringar i målarbetsbladet framhävs baserat på de valda fälten. Markering som använder fältet Sändningstyp resulterar exempelvis i en åtgärd som framhäver alla markeringar i målbladet som har samma sändningstyp som den valda markeringen i källbladet.
8. Klicka på OK två gånger när du är klar, så stängs dialogrutorna och du är tillbaka i vyn.

## Se även

[Framhävningsåtgärder](https://help.tableau.com/current/public/desktop/sv-se/actions_highlight.htm)

[Framhäva datapunkter i sammanhanget](https://help.tableau.com/current/public/desktop/sv-se/actions_highlight_highlighter.htm)