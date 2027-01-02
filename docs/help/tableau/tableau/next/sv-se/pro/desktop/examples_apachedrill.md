---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b6d0a1a4d18bf5394cecea4ba2c276e356f04ef2d1922f35072db7b67928cc0
title: Apache Drill
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d4811ee3b904f48a3359e6a3b672490282533651dc455cbbd80e443c25f5656
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Apache Drill

I den här artikeln beskrivs hur du ansluter Tableau till Apache Drill-data och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Typ av anslutning:
    
    - Direkt: servernamn
    - Zookeeper: kvorum och kluster-ID
- Autentisering:
    
    - Ingen autentisering
    - Användarnamn och lösenord

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Apache Drill. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Välj anslutningsmetod:
        
        - Direkt – Ange namnet på servern.
        - Zookeeper – Ange kvorum och kluster-ID.
    2. Välj autentiseringsmetod:
        
        - Ingen autentisering
        - Användarnamn och lösenord – Ange användarnamn och lösenord.
    3. Välj Logga in.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj ett schema i listrutan under Schema.
    3. Välj en tabell under Tabell och dra den till arbetsytan.
        
        Mer information om hur du ansluter till fler än en tabell finns i [Koppla dina data](https://help.tableau.com/v0.0/pro/desktop/sv-se/joining_tables.htm).
    4. Välj bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/v0.0/pro/desktop/sv-se/customsql.htm).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/v0.0/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/v0.0/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.