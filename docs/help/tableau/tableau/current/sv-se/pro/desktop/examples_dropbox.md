---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3158af3594ab7eb3081a7e88366828b44f11ddeb7c3d93d7a093e2fe21df936
title: Dropbox
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_dropbox.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b13966e1cc1282506676fa0be2b788724fa5c468cc91fba7fddc7c544ba28a1
description: Connect Tableau to Dropbox data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Dropbox

I den här artikeln beskrivs hur du ansluter Tableau till Dropbox data och konfigurerar datakällan.

**Obs!** ”Team”-mappar finns inte tillgängliga genom Dropbox-anslutningen just nu.

## Innan du börjar

Ta fram användarnamn och lösenord till ditt Dropbox-konto innan du sätter igång.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Dropbox. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. I den flik som Tableau öppnar i webbläsaren gör du följande:
    
    1. Ange användarnamn och lösenord och välj sedan Logga in.
    2. Välj Tillåt för att ge Tableau Desktop tillgång till dina filer och mappar i Dropbox.
    3. När webbläsaren när du uppmanas att göra det.
    4. Sök efter eller välj filen som ska anslutas till och välj sedan Anslut.
        
        **Obs!** Den här anslutningen kanske inte har stöd för alla filtyper. Filtyper som inte stöds är gråtonade.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj bladflik för att starta analysen.

Obs! Tableau har inte stöd för pivot-tabeller i Dropbox.

## Använd Datatolken för att rensa data

Om Tableau märker att det kan hjälpa dig att optimera datakällan för analys, uppmanas du att använda Datatolken. Datatolken kan identifiera undertabeller som du kan använda och ta bort unik formatering som kan orsaka problem senare under analysen. Mer information finns i [Rensa data i Excel, CSV, PDF och Google Kalkylark med Datatolken](https://help.tableau.com/current/pro/desktop/sv-se/data_interpreter.htm).

## Felsöka problem med Dropbox

### Anslutningar till flera konton

När du använder webbredigering eller publicering på webben kan du inte använda flera Dropbox-konton i samma arbetsbok. Du kan ansluta flera Dropbox-konton i Desktop.

### Webbredigering med Internet Explorer 11 och Edge

I Internet Explorer 11 och Edge går det inte att komma åt en server med en oskyddad anslutning (http). Använd en säker anslutning (https) eller växla till en annan webbläsare.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.