---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f9f08e74af9073834c8be548ce669477dcd01d8a07b902b44782792f7eccaa0
title: Oracle Netsuite
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f6fadea2f217dd79571ffef5bf061ffceba9f0f121cd29d3305be256ae630cc6
description: Connect Tableau to Oracle NetSuite and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Oracle Netsuite

I den här artikeln beskrivs hur du ansluter Tableau till Oracle NetSuite och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Miljökonto-ID.
- Autentiseringsinformation

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Oracle NetSuite. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:

1. Ange programmets ID.
2. Ange autentiseringsinformationen.
3. Välj Logga in.
**Obs!** Om Tableau inte kan upprätta anslutningen ska du verifiera att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta kontaktar du databasen eller administratören.

3. På sidan Datakälla gör du följande steg:

a. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan.

b. Välj en databas i listrutan Databas.

c. Under Tabell väljer du en tabell eller så använder du sökfältet för att söka efter ett tabellnamn.

d. Dra en tabell till arbetsytan och välj sedan bladflik för att starta analysen.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.