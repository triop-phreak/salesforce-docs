---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aeab88ebc73b5dfa242759fc35b0705858a1a3dfb26293a53acb8692257278c1
title: PostgreSQL-koppling - Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_postgresql.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_postgresql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9cbde5710216cddb98214a01e47a35aba2c67996c3fd053bae4684c2a8b5557b
description: Connect Tableau to a PostgreSQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# PostgreSQL

I den här artikeln beskrivs hur du ansluter Tableau till en PostgreSQL-databas och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namnet på servern där den databas som du vill ansluta till ligger
- Databasnamn
- Autentiseringsmetod: integrerad autentisering eller användarnamn och lösenord
- Ansluter du till en SSL-server?
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du PostgreSQL. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på servern som fungerar som värd för den databas som du vill ansluta till.
    2. Ange namnet på databasen.
    3. Välj hur du vill logga in på servern. Ange om du ska använda Integrerad autentisering eller användarnamn och lösenord. Du måste ange användarnamn och lösenord om servern är lösenordsskyddad och du inte befinner dig i en Kerberos-miljö.
        
        **Obs!** Om du använder en Mac-dator som inte är ansluten direkt till domänen kommer Mac-datorn inte att veta att Kerberos används i domänen och listrutan Autentisering kommer då inte att vara tillgänglig.
        
        Markera kryssrutan Kräv SSL när du ansluter till en SSL-server.
    4. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    5. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Under Tabell väljer du en tabell eller så använder du textrutan för att söka efter ett tabellnamn.
        
        Från och med version 2019.2 av Tableau går det att ansluta till spatiala kolumner. Mer information finns i [Ansluta till spatiala data i en databas](https://help.tableau.com/current/pro/desktop/sv-se/maps_spatial_sql.htm).
    3. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

**Obs!** Vi rekommenderar inte att du använder [pgBouncer](https://www.pgbouncer.org/config.html) eftersom Tableau förlitar sig på tillståndssäkra anslutningar. Om du måste använda pgBouncer med Tableau måste du konfigurera det på följande sätt.

server\_reset\_query=DISCARD ALL (standard)

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.