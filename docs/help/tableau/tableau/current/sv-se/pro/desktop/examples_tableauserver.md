---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08157291165c7e2c0835613cc1cd7e4fe668e177201ce8cbdf79d2f64d715971
title: Ansluta till data med Tableau Server eller Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_tableauserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_tableauserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5eebf1eb06ea050cfff5cdded24c43c89e14377d20a5e0ee59e476749d25317f
description: Connect to published data sources by signing in to Tableau Server or Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Ansluta till data med Tableau Server eller Tableau Cloud

När Tableau Catalog är aktiverat i din miljö finns det ytterligare anslutningsalternativ.Mer information finns i ”Om Tableau Catalog” i [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm)\- eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm)\-hjälpen, ”Om virtuella anslutningar och datapolicyer” i [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_vconn_overview.htm)\- eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm)\-hjälpen och ”[Ansluta till publicerade datakällor](https://help.tableau.com/current/prep/sv-se/prep_connect.htm#published_datasource)” i Tableau Prep Builder-hjälpen.

## Anslut från Tableau Desktop

1. Starta Tableau Desktop och välj Tableau Server under Sök efter data i rutan Anslut.
2. För att ansluta till Tableau Server anger du namnet på servern och väljer sedan Anslut.
    
    För att ansluta till Tableau Cloud väljer du Tableau Cloud under Snabbanslutning.
    
    ![Dialogruta för inloggning till Tableau Server](/tableau/current/sv-se/pro/desktop/sv-se/Img/examples_tableau_server_sign_in.png)
    
    **Tips:** Om du inte loggar ut sparar Tableau Desktop serveranslutningen, så att du kan hoppa över steg 3.Du kan också hoppa över steget om Kerberos är aktiverat på Tableau Server och din dator har giltiga inloggningsuppgifter.Se [Hålla Tableau Desktop automatiskt anslutet till Tableau Cloud eller Tableau Server](https://help.tableau.com/current/pro/desktop/sv-se/sign_in_server.htm#Automati) för mer information.
3. För att logga in:
    - För Tableau Server, ange ditt användarnamn och lösenord.
    - För Tableau Cloud, ange din e-postadress och ditt lösenord.
4. Välj data att ansluta till.I dialogrutan Söka efter data visas en rullningsbar lista över blandat innehåll som är populärt.Om du har en Data Management\-licens kan du ansluta till data med en virtuell anslutning. Om du har Data Management med Tableau Catalog aktiverat kan du även ansluta till extern resurser såsom databaser, filer och tabeller.
    
    I det responsiva sökfältet visas en lista med förslag som uppdateras när du skriver in text.Filtrera sökresultat per typ av data, certifieringsstatus eller andra filter som beror på typen av data som har valts.Vissa typer av data kan till exempel låta dig filtrera baserat på taggar, anslutningstyp, datakvalitetsvarningar eller andra kriterier.Äldre versioner av dialogrutan ser något annorlunda ut och fungerar något annorlunda, men den övergripande funktionen är snarlik.
    
    ![Sidan Sök efter data](/tableau/current/sv-se/pro/desktop/sv-se/Img/search_for_data_desktop.png)
    
    Obs!
    
    - Data som du inte har Connect-behörighet för är gråtonade.
    - Externa resurser (databaser, filer och tabeller) är inte gråtonade till Catalog slutfört inmatningen.
    - Om du väljer en flerdimensionell datakälla visas dialogrutan Skapa lokal kopia och en lokal kopia måste skapas av datan innan analysen påbörjas.
    - Vid webbredigering kan du skapa en anslutning med en delmängd av de datakopplingar som Tableau Desktop har stöd för .Om en datakälla, databas, fil eller tabell är gråmarkerad kan du inte ansluta från Tableau Server eller Tableau Cloud.Förutsatt att du har rätt behörigheter kan du emellertid ansluta från rutan Anslut i Tableau Desktop.
5. När du har valt de data du vill ansluta till klickar du på Anslut.
6. Välj bladflik för att starta analysen.

Datakällor som publiceras till Tableau Server eller Tableau Cloud visas i rutan Data med en Tableau-ikon.

![Exempel på Tableau-ikon](/tableau/current/sv-se/pro/desktop/sv-se/Img/examples_tableau_server_icon.png)

Du kanske vill ladda ner en lokal kopia av datakällan så att du till exempel kan arbeta offline eller göra ändringar i en datakälla utan att ändra originalet.Om du vill ladda ner en lokal kopia väljer du datakällan i menyn Data och sedan Skapa en lokal kopia.Datakällan läggs till i rutan Data.

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Anslut till publicerade datakällor under webbredigering

Tableau Desktop\-användare som skapar och anpassar dataanslutningar för Tableau-användning kan publicera sina datakällor till Tableau Server eller Tableau Cloud.Publicering gör det möjligt att dela data mellan kollegor, inklusive dem som inte använder Tableau Desktop men har behörighet att redigera arbetsböcker i webbredigeringsmiljön.

Om du har behörighet att redigera arbetsböcker i en webbläsare följer du dessa steg för att ansluta till publicerade datakällor när du är inloggad på Tableau Server eller Tableau Cloud.För mer information, se [Redigera Tableau-vyer på webben](https://help.tableau.com/current/pro/desktop/sv-se/web_author_build_view.htm) och [Använda Tableau på webben](https://help.tableau.com/current/pro/desktop/sv-se/web_author_home.htm).

**Obs!** För att ansluta till data måste du ha behörighet att skapa och redigera vyer.

### Lägg till mer data i en befintlig vy

1. På en Tableau Server- eller Tableau Cloud-plats väljer du en vy att redigera.
2. Klicka på ikonen Ny datakälla![Ikonen för ny datakälla.](/tableau/current/sv-se/pro/desktop/sv-se/Img/datasource_using1.png) i redigeringsläge.
3. På sidan Anslut till data beror de alternativ som du kan se och välja mellan bland dina behörigheter:
    - På den här platsen.Välj en publicerad datakälla i listan och välj sedan Lägg till datakälla.
        
        När Tableau Catalog är aktiverat i din miljö kan du välja Datakällor, Databaser och filer eller Tabeller och objekt i listrutan Innehållstyp.Välj den fil du vill ansluta till och klicka sedan på Anslut.
    - Filer.Dra och släpp en fil eller ladda upp en från datorn.
    - Kopplingar.Anslut till dina data med en av de kopplingar som anges.

### Skapa en arbetsbok med en publicerad datakälla

Du kan också ansluta till en publicerad datakälla när du skapar en ny arbetsbok:

1. På en Tableau Server- eller Tableau Cloud-plats navigerar du till sidan Utforska och väljer Alla datakällor i listrutan.
2. Markera kryssrutan bredvid de data du vill använda i listan.
3. Längst upp på sidan väljer du Ny arbetsboki listrutan Åtgärder .

Mer information om hur du ansluter till data när du författar på webben finns i [Creators: Ansluta till data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_connect.htm).