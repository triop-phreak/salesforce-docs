---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5d3ecf267949af1012ea7f5442763cf710253811e1cd33bc3b26b36f663a794
title: Impala
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 109059d9165b79dbcdf5556746bdd5b85c2cb9d4f7fb9dbffbbe0162634b240e
description: Connect Tableau to an Impala database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Impala

I den här artikeln beskrivs hur du ansluter Tableau till en Impala-databas och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på och port för servern som fungerar som värd för den databas du vill ansluta till
- Autentiseringsmetod:
    
    - Ingen autentisering
    - Kerberos
    - Användarnamn
    - Användarnamn och lösenord
    - OAuth 2.0/OIDC
- Transporttyp (autentisering enbart med användarnamn och lösenord): 
    
    - Binär
    - SASL
- Inloggningsuppgifterna beror på vilken autentiseringsmetod du väljer och kan inkludera följande:
    
    - Användarnamn
    - Lösenord
    - Sfär
    - FQDN för värd
    - Tjänstnamn
- Ansluter du till en SSL-server?
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

Obs! Kontrollera att du använder de senaste drivrutinerna. Du hittar de senaste drivrutinerna under rubriken [Impala](http://www.tableau.com/sv-se/support/drivers) på Tableaus nedladdningssida för drivrutiner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Impala. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på servern som fungerar som värd för databasen samt portnumret som ska användas. Port 21050 är standard.
    2. I listrutan **Autentisering** väljer du den autentiseringsmetod som ska användas:
        
        - Välj **Ingen autentisering** om servern inte kräver inloggningsuppgifter för åtkomst.
        - Välj **Kerberos** om miljön kräver Kerberos.
        - Välj **Användarnamn** om servern bara kräver ett användarnamn.
        - Välj **Användarnamn och lösenord** om servern är lösenordsskyddad.
        - Välj **Logga in med OAuth** om du vill använda OAuth 2.0/OIDC för att federera identitet från en extern identitetsprovider till Impala, och välj den **OAuth-leverantör** som du har konfigurerat. Mer information om hur du konfigurerar detta finns i [Konfigurera extern OAuth för Impala](https://help.tableau.com/current/pro/desktop/sv-se/config_oauth_impala.htm).
    3. Ange den information som du uppmanas att tillhandahålla. Vilken information du uppmanas att tillhandahålla beror på vilken autentiseringsmetod du väljer.
    4. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    5. Välj Logga in.
        
        Välj alternativet Kräv SSL när du ansluter till en SSL-server.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande: 
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Från listrutan Schema trycker du på sökikonen eller anger schemanamnet i textrutan och trycker på sökikonen. Sedan väljer du schema.
    3. I textrutan Tabell trycker du på sökikonen eller anger tabellnamnet och trycker på sökikonen. Sedan väljer du tabell.
    4. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).
        
        **Obs!** Den här databastypen har endast stöd för kopplingsåtgärder av typen Är lika med (=).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

## Andra artiklar i det här avsnittet