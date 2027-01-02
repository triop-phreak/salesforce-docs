---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fa0b8d7967c9ed1a291c086b7cf40a13120e61b3982a143a366d8a41d530c66
title: Använda en tabellberäkning i en Tableau-databerättelse
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/server/data_stories_table_calculation.md
canonical_url: https://help.tableau.com/v0.0/server/sv-se/data_stories_table_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8dfa9a6970236c468fc27f68996dec526b7544f94aa231688e05857afcb41cb8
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
      
    ![Menyn som öppnas när du högerklickar på ett fält i kortet Markeringar. Snabb tabellberäkning är vald.](/tableau/next/sv-se/server/sv-se/Img/data_stories_quick_tablecalc.png)

1. När du har skapat din tabellberäkning drar du den till Mätvärden i rutan Data och byter namn på den.  
      
    ![Animering av någon som drar beräkningen från hyllan till rutan Data.](/tableau/next/sv-se/server/sv-se/Img/data_stories_tablecalc_1.gif)

1. Dra ditt ursprungliga mätvärde (t.ex. Försäljning) tillbaka till hyllan Rader och dra sedan din nya beräkning (t.ex. Summa av försäljningar) till Verktygstips. Din visualisering kan förbli densamma, men du har nu tillgång till det nya mätvärdet.  
      
    ![Animering av någon som drar mätvärdet till hyllan.](/tableau/next/sv-se/server/sv-se/Img/data_stories_tablecalc_2.gif)

1. Gå till din instrumentpanel och dra databerättelseobjektet till instrumentpanelen. Båda mätvärdena visas när du skapar din berättelse.