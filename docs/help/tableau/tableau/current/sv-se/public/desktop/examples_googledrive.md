---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e62126eefe1033082ba2ba7ed6ec4ebd8281c5fb1987432f84ca459fcc772daf
title: Google Drive
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/examples_googledrive.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/examples_googledrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06b0ba0d117cbcf0d2707112e97bd24ea12423afca292aa85cc20f3326a74631
description: Connect Tableau to Google Drive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Google Drive

I den här artikeln beskrivs hur du ansluter Tableau till Google Drive och konfigurerar datakällan.

**Obs!** Google Drive har stöd för delade filer från och med 2023.1.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- E-postadress och lösenord för Google

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj SharePoint-listor under Google Drive. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. I den flik som Tableau öppnar i webbläsaren gör du följande:
    
    1. Logga in på Google Drive med din e-post eller telefon och välj sedan Nästa för att ange ditt lösenord. Om det finns flera konton i listan väljer du det konto som har Google Drive-data som du vill komma åt och anger lösenordet, om du inte redan är inloggad.
    
    ![Inloggningsskärmen för Google Drive.](/tableau/current/sv-se/public/desktop/sv-se/Img/example_googlesheets_signin.png)
    
    3. Välj Tillåt så att Tableau Desktop får tillgång till dina Google Drive-data.
    4. När webbläsaren när du uppmanas att göra det.
    5. Välj en fil i listan eller använd textrutan för att söka efter en fil efter namn eller URL och välj sedan **Anslut**. Du kan även välja en fil under fliken Har delats med mig eller Delade enheter”.
        
        ![Anslut data från Google Drive till Tableau.](/tableau/current/sv-se/public/desktop/sv-se/Img/connect_to_google_drive.png)
        
        **Obs!** Den här anslutningen kanske inte har stöd för alla filtyper. Filtyper som inte stöds är gråtonade.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Om din Google Drive-fil har en tabell väljer du fliken Blad för att starta analysen.

## Om .ttde- och .hhyper-filer

Du kanske ser .ttde- eller .hhyper-filer när du navigerar i din dators katalogstruktur. När du skapar en Tableau-datakälla som ansluter till dina data, skapar Tableau även en .ttde- eller .hhyper-fil. Den här filen, som även kallas för ett skuggextrakt, används för att förbättra hastigheten som din datakälla läses in i Tableau Desktop. Även om ett skuggextrakt innehåller underliggande data och annan information som liknar det vanliga Tableau-extraktet sparas det i ett annat format och kan inte användas för att återställa dina data.

**Obs!** Filer i .tde-format stöds inte längre i Tableau-versioner efter 2024.2. Alla extrakt är nu i .hyper-format.

## Felsöka problem med Google Drive

**Obs!** Funktionen med inbäddat lösenord är inaktiverad för Google Drive. Du kan i stället använda inbäddat <användarnamn>.

### Datagräns i Google Drive

Google Drive stöder ett begränsat antal celler (räknat i miljontal) för kalkylblad som skapas i eller konverteras till Google Sheets. Mer information finns i [Filer som du kan lagra i Google Drive](https://support.google.com/drive/answer/37603) i hjälpen för Google Drive.

### Anslutningar till flera konton

När du använder webbredigering eller publicering på webben kan du inte använda flera Google Drive-konton även om du använder olika anslutningar. Du kan ha flera Google Drive-kontoanslutningar i Desktop.

### Webbredigering med Internet Explorer 11 och Edge

I Internet Explorer 11 och Edge går det inte att komma åt en server med en oskyddad anslutning (http). Använd en säker anslutning (https) eller växla till en annan webbläsare.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/public/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/public/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.