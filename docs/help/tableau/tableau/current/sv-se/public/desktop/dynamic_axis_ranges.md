---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09ff5dd34dce5a6f28353d3d89e9c53c5b7013bbec4d11a619219c5a520310a2
title: Använda dynamiska axelintervall
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/dynamic_axis_ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/dynamic_axis_ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 750c588346b43a4c191e0ad98cb8ed25401a002c2d35963601ee4da66413206d
description: Use dynamic axis ranges to update a view's axis based on a parameter or user selection.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Använda dynamiska axelintervall

Det är viktigt att användarna förstår det intervall som en visualisering representerar så att de kan analysera data korrekt. När flera visualiseringar analyseras samtidigt på en instrumentpanel eller i flera kalkylblad är det särskilt lätt hänt att användarna feltolkar data om axlarnas intervall skiljer sig åt i de olika visualiseringarna. Om två stapeldiagram till exempel visas bredvid varandra kan staplarna i de två diagrammen se ut att vara lika stora. Men axlarna kan ha helt olika intervall, vilket medför att jämförelsen blir missvisande.

För att det ska vara lättare för användarna att förstå axelintervallen kan konstruktörerna, i version 2023.3 och senare, använda dynamiska axelintervall för att ställa in minimi- och maximivärden för ett axelintervall med hjälp av numeriska parametrar eller datumparametrar. När användarna sedan navigerar i visualiseringarna uppdateras axlarna synkront. På så sätt blir det enklare för användarna att analysera data i flera visualiseringar korrekt. Och genom att begränsa dataomfånget kan du visa en delmängd av data utan att filtrera underliggande data eller påverka det glidande medelvärdet för data.

Dynamiska axelintervall kan också användas för att utöka eller begränsa intervallet för en axel utan att filtrera bort underliggande data. Detta är perfekt när du vill visa förloppet mot ett mål eller visa ett glidande medelvärde.

## Fälttyper som stöds

Dynamiska axelintervall har stöd för alla parametrar som är kompatibla med den valda kontinuerliga axeln, till exempel:

- Numeriska parametrar
- Tidsparametrar (datum eller datumtid)

## Konfigurera ett dynamiskt axelintervall utifrån markering

Från och med Tableau 2025.3 kan du automatiskt uppdatera axelintervallet baserat på områdesmarkering, vilket eliminerar behovet av separata arbetsflöden för parametrar och parameteråtgärder.

1. Högerklicka på axeln i ett arbetsblad och välj Redigera axel …
2. Välj Anpassat som intervall.
3. Expandera listrutemenyerna och ange Uppdatera vid interaktion för start- och slutpunkterna för intervallet.
4. Stäng dialogrutan.
5. Gå tillbaka till visualiseringen och välj ett område i visualiseringen för att ange motsvarande värde som den valda intervallpunkten.  
      
    ![Dialogrutan Redigera axel med alternativ för att ställa in anpassade intervall med start och slut baserat på interaktion.](/tableau/current/sv-se/public/desktop/sv-se/Img/dynamic_axis_selection.png)

## Konfigurera ett dynamiskt axelintervall med en befintlig parameter

Du kan också konfigurera ett dynamiskt axelintervall genom att knyta det till en befintlig parameter.

1. Öppna ett arbetsblad och [skapa en parameter](https://help.tableau.com/current/pro/desktop/sv-se/parameters_create.htm) för axeln.
2. Högerklicka på axeln och välj Redigera axel.
3. Välj Anpassat som intervall. Välj sedan den parameter som du skapade för antingen start- eller slutaxelns omfång.
4. Stäng dialogrutan.
5. Om du använder flera blad på en instrumentpanel upprepar du de här stegen för axlarna på de olika bladen.

![En animering som visar en parameter som används för att skapa ett dynamiskt axelintervall, och sedan visar animeringen hur filtreringen påverkas av dynamiska intervall.](/tableau/current/sv-se/public/desktop/sv-se/Img/dynamic_axis_ranges.gif)

## Förstå begränsningar och extrema fall

Dynamiska axelintervall uppdateras inte i [berättelser](https://help.tableau.com/current/pro/desktop/sv-se/stories.htm). Om den parameter som används för axeln tas bort behålls det senaste parametervärdet som axelomfång. Nästa gång du redigerar axeln visas ett felmeddelande där du uppmanas att välja en ny parameter att använda.