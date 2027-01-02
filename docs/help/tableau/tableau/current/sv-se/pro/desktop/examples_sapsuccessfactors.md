---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5304541c9461e6295d107082830d9a27983802d56ab7fa5fec43e7e0cfe93394
title: SAP SuccessFactors
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c74b2f987cd4ffd0f4bf354fca4a4a01e3bda7421e1276acf510eeac74cd7fe1
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# SAP SuccessFactors

I den här artikeln beskrivs hur du ansluter Tableau till SAP SuccessFactors-programmet och konfigurerar datakällan.

## Innan du börjar

Innan du börjar samlar du in följande anslutningsinformation:

- Konto-ID för miljön
- Autentiseringsinformation

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du SuccessFactors. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange programmets ID.
    2. Ange autentiseringsinformationen.
    3. Välj **Logga in**.
    
    **Obs!** Om Tableau inte kan upprätta anslutningen ska du verifiera att du har rätt inloggningsuppgifter. Om du ändå inte kan ansluta kontaktar du nätverks- eller databasadministratören.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan **Databas**.
    3. Under **Tabell** väljer du en tabell eller så använder du sökfältet för att söka efter ett tabellnamn.
    
    ## Se även
    
    - [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
    - [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.