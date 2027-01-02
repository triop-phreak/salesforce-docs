---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8556bbed34bf1e23c8a07e4ba5f49210937e6e6dc626d9e2b135570a47f75a60
title: Pivotal Greenplum-databas
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_greenplum.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_greenplum.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bdc91ac53e9d348aa0eb1ee8d5a1d733c755c38fb0d59fa23db0e857ec3bf8d
description: Connect Tableau to a Pivotal Greenplum Database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Pivotal Greenplum-databas

I den här artikeln beskrivs hur du ansluter Tableau till en Pivotal Greenplum-databas och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som fungerar som värd för den databas som du vill ansluta till
- Databasnamn
- Användarnamn och lösenord
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Pivotal Greenplum. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på servern som fungerar som värd för databasen samt namnet på den databas som du vill ansluta till.
    2. Ange användarnamn och lösenord.
    3. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    4. Välj Logga in.
    
    Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj och dra en tabell till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

### Stöd för spatiala kolumner

Från och med version 2019.2 av Tableau går det att ansluta till spatiala kolumner. Mer information finns i [Ansluta till spatiala data i en databas](https://help.tableau.com/current/pro/desktop/sv-se/maps_spatial_sql.htm).

För Pivotal Greenplum-databaser med spatiala kolumner rekommenderar vi att du använder drivrutinen PostgreSQL som med Tableau Desktop finns installerad på Windows som standard. (Tableau använder redan drivrutinen PostgreSQL på macOS.) För att använda drivrutinen PostgreSQL måste du avinstallera drivrutinen Pivotal Greenplum Database på din Windows-dator, om den finns installerad.

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.