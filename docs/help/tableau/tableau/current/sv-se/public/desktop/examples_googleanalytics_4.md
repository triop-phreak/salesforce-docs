---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 779b77f5b70bd56fc55489944c676f27c7f61045fabd98e53b402a29748d34e8
title: Google Analytics 4
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/examples_googleanalytics_4.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/examples_googleanalytics_4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0dbcb6e4e054310af926775065981c587fb427423652f7f8dabf183657eda073
description: Connect Tableau to Google Analytics 4 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Google Analytics 4

**Obs!** Tableau följer [Googles API-tjänster användardatapolicy](https://developers.google.com/terms/api-services-user-data-policy) och krav på begränsad användning vid användning eller överföring av information från Googles API:er till andra appar.

I den här artikeln beskrivs hur du ansluter Tableau till Google Analytics 4 och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- E-postadress och lösenord för Google Analytics

## Rekommendation

### Konfigurera en anpassad OAuth-klient till att använda företagets IT-policyer

Med en anpassad OAuth-klient går det att helt styra OAuth-konfigurationen enligt företagets egna IT-policyer. Alternativet att använda en egen OAuth-klient gör att du inte behöver vara bunden till Tableaus utgivningscykler och Tableaus rotationsschema för OAuth-klienten. Mer information om hur du konfigurerar en egen OAuth-klient finns i [Konfigurera anpassad OAuth för en plats](https://help.tableau.com/current/server/sv-se/config_oauth_google.htm#custom).

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under **Anslut**, välj **Google Analytics 4** från listan över **Ytterligare anslutningar.**
2. Välj **Installera och starta om Tableau** för att installera kopplingen.
3. Efter omstart av Tableau, under **Anslut**, välj **Google Analytics 4** från listan över installerade kopplingar.
4. Logga in med din Google e-postadress och ditt lösenord.
5. Markera behörighetsrutan för att tillåta Tableau att se och ladda ner dina Google Analytics-data.
6. Följ stegen i Google Analytics 4 dialogfönster för att slutföra anslutningen.

1. Välj ett **konto** och **Egenskaper**.
2. Välj **Datumintervall** och sedan ett standardintervall eller specifika datum.

Datumintervallet kan vara fasta start- och slutdatum, i förhållande till ett fast startdatum, eller i förhållande till uppdateringsdatum (det vill säga det aktuella datumet då anslutningen skapas eller uppdateras).

4. Lägg till dimensioner och mätvärden (mått).
    
    **Obs!** Vissa dimensioner och mätvärden kan inte användas tillsammans. Mer information finns i [Referensguide för dimensioner och statistik](https://ga-dev-tools.google/ga4/dimensions-metrics-explorer/) på Googles utvecklarwebbplats.
5. Granska dina anslutningsattribut och välj **Anslut**.

1. (Valfritt) Välj standardnamnet för **Datakällan** längst upp på sidan och ange sedan ett unikt namn för datakällan, som sedan ska användas i Tableau.
    
    Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
2. Välj Bladflik för att starta analysen. När du har valt bladets flik importerar Tableau data genom att skapa ett extrakt.

**Obs!** Tableau stöder endast extrakt för Google Analytics 4. Du kan uppdatera data genom att uppdatera extraktet. Mer information finns i [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm).

## Felsök Google Analytics 4

### Rapporttyper

Google Analytics 4-kopplingen förlitar sig på de grundläggande Core Reporting-funktionerna i Google Analytics Data API. Kohort-, pivot-, realtids- och trattrapporter stöds för närvarande inte.

## Kvoter

Användning av Google Analytics 4-kopplingen är föremål för Google Analytics Data API-kvoter i kategorin Core quota. Ytterligare information finns i [Google Analytics Data API-guide](https://developers.google.com/analytics/devguides/reporting/data/v1/quotas).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/public/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/public/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

[5 tips på hur du får ut mer av Google Analytics](https://www.tableau.com/sv-se/learn/whitepapers/5-tips-get-more-google-analytics) – Läs Tableaus whitepaper (registrering eller inloggning krävs).