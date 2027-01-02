---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f72fa6ebd1fb0d0abe0b69ba4bd6c89e84fecaee1f3851cab0421eb378dc0855
title: Lägg till data i extrakt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/extracting_addfromfile.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/extracting_addfromfile.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38b41f734da6cb7c6ffe5608e6f9213a054d4e1785ff2776e8eef58e456eb5b3
description: Add new data to an existing extract from a file or another data source.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Lägg till data i extrakt

Det finns två olika sätt att lägga till nya data till ett extrakt på: från en fil eller från en datakälla. För att lägga till nya data måste du emellertid först ansluta till data och skapa en ny datakälla, och kolumnerna i filen eller datakällan måste stämma överens med kolumnerna i extraktet.

## Lägga till data från en fil

Du kan lägga till nya data till ett extrakt från en filbaserad datakälla. Använd det här alternativet när filtypen för extraktet är samma som filtypen för de data du vill lägga till. Du kan även lägga till data från en extraktfil (hyper). Till exempel kan det hända att du har textfiler som genereras för en uppgift som utförs varje dag. Du lägger till dagens information till extraktet vars ursprungliga datakälla också är en textfil med hjälp av kommandot Lägg till data från fil.

1. På menyn Data väljer du en datakälla och sedan **Extrakt** > Lägg till data från fil.
2. Bläddra till och välj den fil som innehåller nya data.
    
    **Obs!** Som standard används samma filformat som extraktets ursprungliga datakälla. Klicka på listrutan med filformat och välj sedan **Tableau-dataextrakt (\*.hyper)** för att lägga till data från ett Tableau-dataextrakt.
3. Klicka på OK när du är klar.

## Lägga till data från datakälla

Du kan även lägga till nya data till ett extrakt från en annan datakälla som redan är öppen i arbetsboken. Använd det här alternativet när data från datakällan som du vill lägga till matchar extraktdatakällan innan den extraherades. Till exempel om du skapade ett extrakt från en SQL Server-databas som innehåller data för de senaste tio åren. Den bibehållna versionen av dessa data lagras emellertid på en annan SQL Server-databas. Du kan lägga till nya data till extraktet med hjälp av kommandot Lägg till data från datakälla.

**Obs!** Kopplingar eller anpassad SQL ska specificeras i datakällan innan du lägger till data till extraktet.

1. På menyn Data väljer du en datakälla och sedan Extrakt > Lägg till data från datakälla.
2. I dialogrutan väljer du den datakälla som du vill lägga till.
3. Klicka på OK när du är klar.

Alla alternativ lägger till nya rader till extraktet. Om du vill se en sammanfattning av antalet rader som lads till väljer du en datakälla på menyn Data och sedan Extrakt > Historik.

**Obs!** När du uppdaterar det här extraktet ersätts data med data från de ursprungliga data.