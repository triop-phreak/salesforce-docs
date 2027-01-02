---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0151e6167b3389494c80aa74087e7039500db9c793e9a5ce162d5beb8c4f7738
title: Skapa en datakälla eller lägg till en ny anslutning med data i urklipp
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/clipboard_datasource.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/clipboard_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e06fa02137274262fd0f0443a8bbce7994a3364a0d2388117bddb5e8bb6d678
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
        
        ![Listrutemenyn Data som visar menyalternativen Klistra in data som anslutning och Klistra in data som datakälla.](/tableau/current/sv-se/pro/desktop/sv-se/Img/clipboard_datasource_datasourcepage.png)
    2. På bladet kan du välja Data > Klistra in för att klistra in data som en datakälla.
        
        ![Listrutemenyn Data som visar menyalternativet Klistra in.](/tableau/current/sv-se/pro/desktop/sv-se/Img/clipboard_datasource2.png)
3. Välj Arkiv > Spara för att spara datakällan.
    
    När du sparar arbetsboken blir datakällan antingen en del av den befintliga datakällan eller läggs till på din lagringsplats. Detta beror på vilken av metoderna du väljer. Om du klistrar in data som en datakälla sparas den samtidigt som arbetsboken sparas, och då som en paketerad arbetsbok (.twbx).
    
    ![Ikonen och dialogrutan för sparande av urklippsdata.](/tableau/current/sv-se/pro/desktop/sv-se/Img/clipboard_datasource6.png)