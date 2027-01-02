---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1096a1a6b5e7a2e2399c533488151836e522700014f341df95efe9d9a5494c15
title: Box
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_box.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_box.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 056d51dae52a80fdf5baa7f79843bbd56ebb1243a7d1774a52b5422544837510
description: Connect Tableau to Box data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Box

I den här artikeln beskrivs hur du ansluter Tableau till Box-data och konfigurerar datakällan.

## Innan du börjar

Innan du börjar hämtar du e-postadressen och lösenordet för till Box-konto.

## Skapa anslutningen och konfigurera datakällan

1. Klicka på Box på startsidan under Anslut. För en fullständig lista över anslutningar väljer du Mer under Till en server. I den flik som Tableau öppnar i webbläsaren gör du följande:
    
    1. Ange e-post och lösenord och klicka sedan på Auktorisera.
    2. Klicka på Ge åtkomst till Box.
    3. När webbläsaren när du uppmanas att göra det.
    4. Sök efter eller markera den fil som ska anslutas till och klicka sedan på Anslut.
        
        **Obs!** Den här anslutningen kanske inte har stöd för alla filtyper. Filtyper som inte stöds är gråtonade.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Klicka på bladfliken för att starta analysen.

## Använd Datatolken för att rensa data

Om Tableau märker att det kan hjälpa dig att optimera datakällan för analys, uppmanas du att använda Datatolken. Datatolken kan identifiera undertabeller som du kan använda och ta bort unik formatering som kan orsaka problem senare under analysen. Mer information finns i [Rensa data i Excel, CSV, PDF och Google Kalkylark med Datatolken](https://help.tableau.com/current/pro/desktop/sv-se/data_interpreter.htm).

## Lägga till Tableau till ditt Box-konto

Du kan officiellt aktivera Tableau som en godkänd app för ditt Box-konto. Mer information om hur du aktiverar den här funktionen finns i [Introduktion till Box App Center](https://support.box.com/hc/en-us/articles/360043692634-Introducing-Box-App-Center "Extern länk") (på engelska) på Box webbplats.

## Begränsningar och kända problem

Box-anslutningen begränsar anslutningen till en enda Excel-fil, JSON-fil eller textbaserad fil.

### Kända problem

- Om du klickar på Ge åtkomst till Box upprepade gånger under autentiseringsfasen visas ett felresultat.
- Långa filnamn kan leda till att kolumnen förskjuts.
- Filfönstrets storlek ändras inte.
- När du använder webbredigering eller publicerar på webben kan du inte använda flera Box-konton i samma arbetsbok. Du kan ha flera Box-kontoanslutningar i skrivbordet.
- I Internet Explorer 11 och Edge går det inte att komma åt en server med en oskyddad anslutning (http). Använd en säker anslutning (https) eller växla till en annan webbläsare.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.