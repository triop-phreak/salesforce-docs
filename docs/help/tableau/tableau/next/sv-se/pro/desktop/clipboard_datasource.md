---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b4027d61ae4791ef4362f1db95b743efdca3d7b98784fbd4d5852fda18bbae1
title: Skapa en datakälla eller lägg till en ny anslutning med data i urklipp
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/clipboard_datasource.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/clipboard_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f70ddff009142d6533843558c21f6fa242a72f2ff9d3bd13fbd632cd67a73c2
description: Copy and paste data directly into Tableau to create a data source for quick analysis.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en datakälla eller lägg till en ny anslutning med data i urklipp

Ibland vill du hämta data från en extern källa för en snabb analys. Istället för att skapa en komplett datakälla och sedan ansluta till den i Tableau kan du kopiera och klistra in data direkt i arbetsboken. Tableau skapar automatiskt en datakälla som du sedan kan analysera.

När du klistrar in data på sidan Datakälla skapar Tableau en ny anslutning i den befintliga datakällan.

När du klistrar in data på bladet skapar Tableau en ny datakälla som kan börja analyseras. När du klistrar in data som en datakälla sparas den som en textfil på din Tableau-lagringsplats, när du sparar arbetsboken.

Du kan kopiera och klistra in data från en mängd olika kontorsprogram, inklusive Microsoft Excel och Microsoft Word. Du kan även kopiera och klistra in HTML-tabeller från webbsidor. Tabeller som kopieras som kommaseparerade eller tabbavgränsade värden kan klistras in i Tableau.

Obs! Alla program använder inte dessa format vid kopiering.

1. Välj de data du vill använda och kopiera den till urklipp.
2. Öppna Tableau Desktop och gör något av följande:
    
    1. Öppna sidan Datakälla och välj Data > Klistra in data som anslutning eller Klistra in data som datakälla.
        
        ![Listrutemenyn Data som visar menyalternativen Klistra in data som anslutning och Klistra in data som datakälla.](/tableau/next/sv-se/pro/desktop/sv-se/Img/clipboard_datasource_datasourcepage.png)
    2. På bladet kan du välja Data > Klistra in för att klistra in data som en datakälla.
        
        ![Listrutemenyn Data som visar menyalternativet Klistra in.](/tableau/next/sv-se/pro/desktop/sv-se/Img/clipboard_datasource2.png)
3. Välj Arkiv > Spara för att spara datakällan.
    
    När du sparar arbetsboken blir datakällan antingen en del av den befintliga datakällan eller läggs till på din lagringsplats. Detta beror på vilken av metoderna du väljer. Om du klistrar in data som en datakälla sparas den samtidigt som arbetsboken sparas, och då som en paketerad arbetsbok (.twbx).
    
    ![Ikonen och dialogrutan för sparande av urklippsdata.](/tableau/next/sv-se/pro/desktop/sv-se/Img/clipboard_datasource6.png)