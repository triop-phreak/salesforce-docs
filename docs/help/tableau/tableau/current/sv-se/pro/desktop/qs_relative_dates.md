---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fc5754482eb3ba7c633f53ef3688021ef833807961181ab87c0e2f25d3db743
title: Skapa filter för relativa datum
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/qs_relative_dates.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/qs_relative_dates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e987f9898c7cce2aa07cc39891f2e202fad2707364c3787bc2f2ea0d1cb65cf
description: Create relative date filters that dynamically show recent time periods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa filter för relativa datum

Filter för relativa datum uppdateras dynamiskt för att visa en tidsperiod i förhållande till när du öppnar vyn såsom aktuell vecka, år till datum eller de senaste tio dagarna. Filter för relativa datum gör det enkelt att skapa vyer som alltid visar den senaste informationen.

### Steg 1: Dra ett datumfält till hyllan Filter

Dra ett datumfält från rutan Data till hyllan Filter. Välj Relativt datum och sedan Nästa i dialogrutan Filtrera fält.

![Dialogrutan Filtrera fält med alternativ för att filtrera efter relativt datum eller datumintervall.](/tableau/current/sv-se/pro/desktop/sv-se/Img/qs_relative_dates1.png)

### Steg 2: Välj en tidsenhet

Välj Relativa datum i dialogrutan Filter och välj sedan tidsenheten för filtret. Välj Veckor för att till exempel endast visa de tre senaste veckorna.

![En dialogruta med alternativ för att filtrera datum. Du kan filtrera efter specifika datum eller relativa datum, som den här veckan, förra veckan eller nästa vecka.](/tableau/current/sv-se/pro/desktop/sv-se/Img/qs_relative_dates2.png)

### Steg 3: Definiera datumperioden

Använd alternativen i den nedre delen av filterdialogrutan för att ange vilken datumperiod som ska inkluderas i vyn. Om du till exempel visa de senaste tre veckorna väljer du Senaste och anger sedan siffran 3.

![En listrutemeny med alternativ för att filtrera efter relativa datum, bland annat föregående, innevarande eller kommande vecka.](/tableau/current/sv-se/pro/desktop/sv-se/Img/qs_relative_dates3.png)

Det specifika tidsintervallet som har valts visas i det övre högra hörnet av filterdialogrutan.

![En visualisering som filtrerats efter relativa datum från 26 april 2015 till 2 maj 2015.](/tableau/current/sv-se/pro/desktop/sv-se/Img/qs_relative_dates4.png)

**Obs!** ”Senaste” datumperioder inkluderar hela den aktuella tidsenheten. Detta gäller även om vissa datum inte har infallit än. Om du till exempel väljer den senaste månaden och det aktuella datumet är 7 januari visar Tableau datumen för 1 till 31 januari.

### Steg 4: Titta på uppdateringen av vyn

Vyn uppdateras nu för att alltid visa det relativa datumintervallet som har valts.

![Ett linjediagram som visar vinsttrender för orderdatumet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/qs_relative_dates5.png)

När de har skapats kan du visa filter för relativa datum i vyn som kort. Se [Visa interaktiva filter i vyn](https://help.tableau.com/current/pro/desktop/sv-se/filtering.htm#ShowFilter). Användarna kan välja menyn på filterkortet för att bekräfta det specifika datumintervallet:

![En visualisering som filtrerats efter relativa datum från 1 januari 2018 till 31 december 2020.](/tableau/current/sv-se/pro/desktop/sv-se/Img/qs_relative_dates6.png)