---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f4fa068e7cb73453dd54cd6fc680849fdcba7691fde00a6a5fbff2b678b94a8
title: Om beräkningar i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b40f6908240acf3035cb309753a1487d78e38349445a59891eae45291ccc039
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Om beräkningar i Tableau

Denna serie introducerar de grundläggande begreppen om beräkningar i Tableau. I det här avsnittet får du lära dig varför och när du ska använda beräkningar.

## Varför ska jag använda beräkningar?

Med beräkningar kan du skapa nya data från data som redan finns i datakällan samt utföra beräkningar på dina data. På så sätt kan du utföra komplexa analyser och lägga till fält i datakällan på egen hand och utan avbrott.

## När ska jag använda beräkningar?

Det första hindret när man ska lära sig beräkningar i Tableau är att veta man behöver använda dem. Du kan använda beräkningar av många olika skäl. Här är några exempel:

- Segmentera data
- Konvertera datatypen till ett fält, till exempel när du konverterar en sträng till ett datum.
- Aggregera data
- Filtrera resultat
- Beräkna förhållanden

Vissa vanliga scenarier kan vara:

- De data du behöver för din analys saknas i datakällan.
    
    Om du till exempel har ett försäljnings- och resultatfält i datakällan, men du vill beräkna kostnaden, kan du _skapa_ ett kostnadsfält med en formel som ser ut på följande sätt.
    
    `[Sales] - [Profit]`
    
    ![Skapa ett kostnadsfält med hjälp av en formel.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calcs_understand_when2.gif)
- Du vill omvandla värden i din visualisering.
    
    Du vill kanske till exempel beräkna skillnaden i vinst från ett år till ett annat. Du kan använda en snabb tabellberäkning för att visa skillnaden i vinst i visualiseringen.
    
    ![Skapa en snabb tabellberäkning.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calcs_understand_when3.gif)
- Du vill snabbt kategorisera data.
    
    Du vill kanske till exempel snabbt färga data i din visualisering som lönsamma eller olönsamma. Du kan skapa ett beräknat fält med hjälp av en beräkning som liknar följande och sedan lägga till det i Färg på kortet Markeringar.
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![Skapa ett beräknat fält i Tableau.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calcs_understand_when1.gif)

  

## Andra artiklar i det här avsnittet