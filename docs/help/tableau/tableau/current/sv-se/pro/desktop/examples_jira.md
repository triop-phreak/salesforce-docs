---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e281481b8651cab2274af3585db89589a83c5106c01316a69d793f404a2d500
title: Jira
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_jira.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_jira.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c890fa679c5cf8ba8b7679e47345a5eedd453e66272869f868a331d26922c899
description: Connect Tableau to Jira and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Jira

I den här artikeln beskrivs hur du ansluter Tableau till Jira och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Slutpunkts-URL för JIRA
- Användarnamn
- API-token eller lösenord

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau. Under Anslut väljer du Jira. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange slutpunkts-**URL** för JIRA och **Användare**.
    2. Välj ett **autentiseringsschema** och ange den API-token eller det lösenord som krävs.
    3. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande: 
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. I listrutan Databas väljer du sökikonen eller så anger du schemanamnet i textrutan och väljer sedan sökikonen. Sedan väljer du schema.
    3. I textrutan Tabell väljer du en tabell eller så använder du sökfältet för att söka efter en tabell.
    4. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.