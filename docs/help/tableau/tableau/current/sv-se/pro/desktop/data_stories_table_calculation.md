---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bfc5f808f812ebea549b6d8571fdd87f4ae6e082929038dcf92e6838e071783
title: Använda en tabellberäkning i en Tableau-databerättelse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72b056fc7fa1ea6c6350415dabf852de24013a20c16ce636fd07464920b98b12
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Använda en tabellberäkning i en Tableau-databerättelse

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

Du kan använda en tabellberäkning som ett mätvärde i en Tableau-databerättelse utöver det mätvärde som du använde för att skapa tabellberäkningen.

1. Från kortet Markeringar klickar du på höger sida om fältet för att öppna en meny. Klicka därefter på Snabb tabellberäkning.  
      
    ![Menyn som öppnas när du högerklickar på ett fält i kortet Markeringar. Snabb tabellberäkning är vald.](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_stories_quick_tablecalc.png)

1. När du har skapat din tabellberäkning drar du den till Mätvärden i rutan Data och byter namn på den.  
      
    ![Animering av någon som drar beräkningen från hyllan till rutan Data.](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_stories_tablecalc_1.gif)

1. Dra ditt ursprungliga mätvärde (t.ex. Försäljning) tillbaka till hyllan Rader och dra sedan din nya beräkning (t.ex. Summa av försäljningar) till Verktygstips. Din visualisering kan förbli densamma, men du har nu tillgång till det nya mätvärdet.  
      
    ![Animering av någon som drar mätvärdet till hyllan.](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_stories_tablecalc_2.gif)

1. Gå till din instrumentpanel och dra databerättelseobjektet till instrumentpanelen. Båda mätvärdena visas när du skapar din berättelse.