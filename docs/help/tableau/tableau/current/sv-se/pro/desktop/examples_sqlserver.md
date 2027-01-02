---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2abd72f54af6de11a1835defa260b5b131b9167efc090cf7feca4b1b3a4c4052
title: Microsoft SQL Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_sqlserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_sqlserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0075088d9a7c5299e2edc8f7a3cf8b7fd0f47c08be85f34c89578111ab6a8ca9
description: Connect Tableau to a Microsoft SQL Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Microsoft SQL Server

I den här artikeln beskrivs hur du ansluter Tableau till en Microsoft SQL Server-databas och konfigurerar datakällan.

Obs! Använd Microsoft SQL Server-kopplingen för att ansluta till Microsoft SQL Server Parallel Data Warehouse (PDW), Microsoft Azure Synapse Analytics (tidigare Azure SQL Data Warehouse) eller Microsoft Azure SQL Database.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som du vill ansluta till
- (Valfritt) Portnummer om du vill ansluta till en port som inte är standard
- (Valfritt) Databasnamn om du vill ansluta till en inkluderad databas.
- Autentiseringsmetod: Windows-autentisering eller användarnamn och lösenord
- Ansluter du till en SSL-server?
- Vill du ställa in databasens isoleringsnivå på Läs ogenomförda data?
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Microsoft SQL Server under Anslut.För en fullständig lista över dataanslutningar väljer du Mer under Till en server.Gör sedan följande:
    
    1. Ange namnet på den server som du vill ansluta till.
        
        Använd formatet `<server name>, <port number>` när du anger servernamnet när du ansluter till en icke-standardport.Till exempel `ExampleServer, 8055`.
    2. (Valfritt) Ange ett databasnamn om du vill ansluta till en inkluderad databas.
    3. Välj hur du vill logga in på servern.Ange om du ska använda Windows-autentisering eller ett specifikt användarnamn och lösenord.Om servern är lösenordsskyddad och du inte befinner dig i en Kerberos-miljö, måste du användarnamn och lösenord.
        
        Markera kryssrutan Kräv SSL när du ansluter till en SSL-server.
    4. Ange om Läs ogenomförda data ska aktiveras eller inte.Med detta alternativ kan Tableau köras på isoleringsnivån Läs ogenomförda data.Långa frågor från andra transaktioner, inklusive extraktuppdateringar, kan låsa databasen och fördröja Tableaus transaktioner.Välj det här alternativet för att låta rader som har ändrats av andra transaktioner läsas av frågor, även om raderna inte har bekräftats än. När det här alternativet har rensats använder Tableau standardnivån för isolering som har angetts av databasen.
    5. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    6. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
        
        **Anmärkning för Ubuntu-användare**: Om du har problem med att göra SSL-anslutningar i en Ubuntu-distribution kan du behöva konfigurera CA-certifieringsvägarna.Mer information finns i [Konfigurera SSL för JDBC-anslutningar](https://help.tableau.com/current/pro/desktop/sv-se/jdbc_ssl_config.htm).
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan Databas eller använd textrutan för att söka efter en databas.
    3. Under Tabell väljer du en tabell eller så använder du textrutan för att söka efter ett tabellnamn.
        
        Du kan även specificera en lagrad procedur i databasen.Mer information om lagrade procedurer, inklusive en lista över begränsningar som är specifika för SQL Server-databaser, finns i [Använda en lagrad procedur](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_stored_procedures.htm).
    4. Dra tabellen eller den lagrade proceduren till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).Du kan också använda Anpassad SQL för att utföra avancerad spatialanalys på spatialkolumner i Microsoft SQL Server.Mer information finns i [Använda anpassad SQL och RAWSQL för att utföra avancerad spatial analys](https://help.tableau.com/current/pro/desktop/sv-se/maps_spatial_sql.htm#Use).

**Obs!** Tableau Desktop har inte stöd för datatypen TIME i Microsoft SQL Server.Fält av den här datatypen importeras inte och visas inte i Tableau Desktop.Fält av datatypen TIME visas inte i Tableau Desktop, om de inkluderas i de lagrade procedurerna.Mer information finns i [Använda en lagrad procedur](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_stored_procedures.htm).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Ansluta till kluster med hög tillgänglighet

När du ansluter till en SQL-server som ingår i ett kluster med hög tillgänglighet kan det vara bra att anpassa anslutningen så att den använder parametern `MultiSubnetFailover`.Om en anslutning bryts kan den här parametern göra så att anslutningen återupprättas snabbare genom att försöka ansluta till alla angivna IP-adresser för servern parallellt tills en anslutning upprättas.

För att göra detta, skapa en TDC-fil (eller uppdatera din befintliga TDC-fil) för att anpassa anslutningssträngen och ODBC-tilläggsanpassningar som används.Du måste ange följande anpassning:

<customization name='odbc-connect-string-extras' value='MultiSubnetFailover=yes;' />

Mer information om hur du konfigurerar det här alternativet för din SQL Server-anslutning finns i [Anpassa anslutningssträngen för inbyggda kopplingar](https://help.tableau.com/current/pro/desktop/sv-se/connect_string_custom.htm) och [Anpassa och ställa in en anslutning](https://help.tableau.com/current/pro/desktop/sv-se/connect_customize.htm).

Om du vill veta mer om hur du optimerar anslutningar till kluster med hög tillgänglighet, se [SQL Server Support for High Availability, Disaster Recovery](https://help.tableau.com/current/pro/desktop/sv-se/%3Chttps://learn.microsoft.com/en-us/sql/relational-databases/native-client/features/sql-server-native-client-support-for-high-availability-disaster-recovery?view=sql- server-ver15>) (på engelska).

**Obs!** När du använder ODBC-tilläggsanpassningar på Tableau Server måste parametrarna (i det här fallet, `MultiSubnetFailover`) läggas till i godkännandelistan för ODBC-tillägg.Instruktioner finns i [Anpassa anslutningssträngen för inbyggda kopplingar](https://help.tableau.com/current/pro/desktop/sv-se/connect_string_custom.htm).Tableau Cloud stöder redan den här drivrutinsegenskapen när du publicerar en arbetsbok som innehåller en TDC-fil från Tableau Desktop.

## Lös felmeddelandet ”Worksheet Unavailable” (arbetsbladet är inte tillgängligt)

När du öppnar en arbetsbok kan felmeddelandet ”Worksheet Unavailable” (arbetsbladet är inte tillgängligt) visas och när du sedan väljer Redigera anslutning uppmanas du att ange dina inloggningsuppgifter.Detta fel visas normalt under en av två omständigheter:

- Du har inte åtkomst till en dataanslutning som används i arbetsboken.
- Dina inloggningsuppgifter är ogiltiga, till exempel om lösenordet har upphört att gälla.

Lös problemet genom att kontrollera att dina inloggningsuppgifter är korrekta.Kontakta i så fall Tableau-administratören för att begära åtkomst till dataanslutningen.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

[Ansluta till spatiala data i en databas](https://help.tableau.com/current/pro/desktop/sv-se/maps_spatial_sql.htm)