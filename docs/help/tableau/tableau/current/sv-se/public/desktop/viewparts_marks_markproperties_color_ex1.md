---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b4247a6b81526bee53e847fc3b882971549ff8279411ed1d3195cd8dc83f5a3
title: Exempel – flera fält i färg
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/viewparts_marks_markproperties_color_ex1.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties_color_ex1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 311fca49f725b3467e6111b237e92e2d39c10e2a459df876c32e3433925d2f5d
description: Example of using multiple fields on color to build a treemap.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Exempel – flera fält i färg

Om du placerar ett fält i färg och sedan ett annat fält i färg, ersätts det första fältet av det andra. Beroende på typen av diagram, såsom trädkartor och jämförande stapeldiagram, kan du dock placera flera fält i färg. Du kan använda ett fält för att justera nyansen och det andra för att visa graderingar inom nyansen.

Följ dessa steg med hjälp av datakällan Urval - Superstore för att bygga en trädkarta med två fält i färg.

1. Dra Kategori och Underkategori till Kolumner.
2. Dra Försäljning till Storlek till kortet Markeringar.
3. Klicka på Visa mig i verktygsfältet och välj sedan diagramtypen trädkarta.
    
    ![Visa mig-förhandsgranskning med en trädkarta markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/showme_treemap.png)
    
    Tableau flyttar alla fält till kortet Markeringar och placerar SUM(försäljning) på både Storlek, Färg, Kategori och Underkategori på Etikett:
    
    ![En trädkarta som visar total försäljning per kategori och underkategori.](/tableau/current/sv-se/public/desktop/sv-se/Img/twocolor_treemap_10.0.png)
4. Klicka på etikettikonen till vänster om Kategori på kortet Markeringar och välj Färg:
    
    ![Kortet Markeringar med listrutan Kategori expanderad och alternativet Färg valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/twocolor_treemap2_10.0.png)
    
    Kategori ersätter SUM(försäljning) i Färg. Markeringarna är fortfarande dimensionerade efter summan av Försäljning, men nu är de färgade efter Kategori:
    
    ![En trädkarta med tre färger som indikerar försäljning i tre olika kategorier och deras underkategorier.](/tableau/current/sv-se/public/desktop/sv-se/Img/twocolor_treemap3_10.0.png)
5. Klicka på etikettikonen till vänster om Underkategori på kortet Markeringar och välj Färg:
    
    Tableau använder distinkta och kategoriska färger för det första fältet, Kategori, och en rad sekventiella nyanser för att särskilja värden för det andra fältet, Underkategori:
    
    ![En trädkarta med olika färger valda för att visa försäljning i tre olika kategorier och deras underkategorier.](/tableau/current/sv-se/public/desktop/sv-se/Img/twocolor_treemap4_10.0.png)
    
    Storleken på de enskilda rektanglarna fastställs fortfarande av Försäljning, efter Kategori och Underkategori.
    
    De två fälten i Färg (Kategori och Underkategori) är relaterade inom en hierarki. Om du byter deras positioner på kortet Markeringar och flyttar Underkategori till ovanför Kategori, blir då effekten densamma som om du hade helt tagit bort Kategori från vyn. Trädkartan ändras för att visa en unikt färgad rektangel för varje Underkategori:
    
    ![En trädkarta med unikt färgade rektanglar för varje underkategori.](/tableau/current/sv-se/public/desktop/sv-se/Img/twocolor_treemap5_10.0.png)
    
    När de två fälten i Färg inte är relaterade inom en hierarki kan du ändra ordningen på fälten på kortet Markeringar vilket innebär att fältet som användes för kategoriska färger används för sekventiella nyanser och vice versa.
    
    Om du inte tycker om färgerna som Tableau använder kan du byta ut dem. Gör något av följande för att öppna dialogrutan Redigera färger:
    
    - Dubbelklicka på färgförklaringen i Tableau Desktop.
    - Klicka på listrutemenyn i det övre högra hörnet av förklaringen i Tableau Server eller Tableau Cloud.
6. Gör vyn enklare att läsa genom att lägga till Kategori, Underkategori och Försäljning till Etikett. Användare kan hovra med muspekaren för att se verktygstips för en rektangel som är för liten för att visa text som standard.
    
    ![En trädkarta med unikt färgade rektanglar för varje underkategori och verktygstips för varje rektangel.](/tableau/current/sv-se/public/desktop/sv-se/Img/twocolor_treemap6_10.0.png)