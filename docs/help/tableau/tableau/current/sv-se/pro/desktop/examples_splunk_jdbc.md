---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3fe8ed2152cb08e42d95de9a596dc67935cc4153e4221a42426d057c27efac8c
title: Splunk JDBC
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_splunk_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_splunk_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0851beef0955dcd7dda1218527331190660eabe44578cf3c0961f7f7ba2fb9fa
description: Connect Tableau to Splunk data using the JDBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Splunk JDBC

**Obs!** I stället för den här kopplingen rekommenderar vi att du använder [Splunk JDBC-kopplingen på Tableau Exchange](https://exchange.tableau.com/products/931 "Länk till information om Splunk JDBC-kopplingen på Tableau Exchange").Följ anvisningarna på Exchange-sidan för att ansluta med Splunk JDBC-kopplingen.

I den här artikeln beskriver vi hur du ansluter Tableau till Splunk-data och konfigurerar en datakälla med hjälp av Splunk JDBC-kopplingen.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Server-URL:en, inklusive databasens namn, om det finns flera databaser
- Användarnamn och lösenord
- Åtkomsttoken
- HTTPEventCollectorToken

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Splunk JDBC.För en fullständig lista över dataanslutningar väljer du Mer under Till en server.Gör sedan följande:
    
    1. Ange server-URL:en.Du bör använda HTTPS när du ansluter till Splunk-data.
    2. Ange användarnamn och lösenord.
    3. Välj Logga in
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Ange namnet på en sparad sökning i textrutan under Sparad sökning eller välj en sparad sökning i listan och dra den till rutan högst upp på datakällssidan.
    3. Välj bladflik för att starta analysen.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.