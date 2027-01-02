---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2134d2ecfafa5286a6e922f67ff3bd1c78e291c0d5647dce8b3c9700e1317b1a
title: MariaDB
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_mariadb.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_mariadb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afb0cf7c441b7ae921a41a13a9cf4b24397cf7dfe4866d1ed3cccbcc3b0cac49
description: Connect Tableau to a MariaDB database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# MariaDB

I den här artikeln beskrivs hur du ansluter Tableau till en MariaDB-databas och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som fungerar som värd för den databas som du vill ansluta till
- Användarnamn och lösenord
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du MariaDB. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:

1. Ange namnet på servern som fungerar som värd för den databas som du vill ansluta till.
2. Ange användarnamn och lösenord, och välj sedan Logga in.
    
    Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.

3. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan Databas.
    3. Under Tabell väljer du en tabell eller så använder du sökfältet för att söka efter ett tabellnamn.
    4. Dra en tabell till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.