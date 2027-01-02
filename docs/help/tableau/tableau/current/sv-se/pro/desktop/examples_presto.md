---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f94213dd47a7be2cdcebce92d4d114491b56211c48593072671004c011ab24f0
title: Presto
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_presto.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_presto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5ce3b00815c609a6d9091ccf34e93a30f2a5712bb1c859805c2411d3e29c6368
description: Connect Tableau to a Presto database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Presto

I den här artikeln beskrivs hur du ansluter Tableau till en Presto-databas och konfigurerar datakällan.

Tableau ansluter till Presto 141t från Teradata och till Presto lokalt och Amazon EMR Presto-instanser för Presto version 0.148.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som fungerar som värd för den databas som du vill ansluta till
- Katalog
- Autentiseringsmetod:
    
    - Användarnamn
    - LDAP
        
        Obs! LDAP-autentisering finns tillgängligt för Tableau Desktop\-version 10.3.2 och senare.
- Inloggningsuppgifter. Dina val beror på vilken autentiseringsmetod du väljer och kan inkludera följande:
    
    - Användarnamn
    - Lösenord
- Ansluter du till en SSL-server?
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

**Obs!** Om du ansluter till PrestoDB, ladda ner lämplig drivrutin från PrestoDB-sidan. Om du ansluter till Trino (tidigare PrestoSQL), laddar du ner lämplig drivrutin från Trino-sidan. Trino-drivrutinen fungerar endast i Tableau versioner 2021.3, 2021.2.2, 2021.1.5, 2020.4.8, 2020.3.12 och senare.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Presto. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på den server som du vill ansluta till.
    2. Ange katalognamnet.
    3. Välj Autentiseringsmetod: Användarnamn eller LDAP, och ange de efterfrågade autentiseringsuppgifterna.
        
        Markera kryssrutan Kräv SSL när du ansluter till en SSL-server.
    4. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    5. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Från listrutan Schema trycker du på sökikonen eller anger schemanamnet i textrutan och trycker på sökikonen. Sedan väljer du schema.
    3. I textrutan Tabell trycker du på sökikonen eller anger tabellnamnet och trycker på sökikonen. Sedan väljer du tabell.
    4. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

- [Enkelriktad SSL för JDBC-anslutningar](https://help.tableau.com/current/pro/desktop/sv-se/jdbc_ssl_config.htm) – Konfigurera förtroende för ett självsignerat eller CA-certifikat när du använder enkelriktad SSL med en JDBC-koppling.