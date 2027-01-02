---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bd9d6ef5673cc99c72d8cda1eda14f1c750748de9f870741262557726f051d0
title: Amazon Aurora för MySQL
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_amazonaurora.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_amazonaurora.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 219f8ec383f61e48fb12ac4cc9c06cca9ad0c71386b7fb321a1859d4ed72ef71
description: Connect Tableau to Amazon Aurora for MySQL and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Amazon Aurora för MySQL

I den här artikeln beskrivs hur du ansluter Tableau till Amazon Aurora MySQL och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som fungerar som värd för den databas som du vill ansluta till
- Användarnamn och lösenord
- Ansluter du till en SSL-server?
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

**Obs!** Information om krav och överväganden avseende anslutning till data med Prep Builder finns i [Ansluta till data](https://help.tableau.com/current/prep/sv-se/prep_connect.htm) i Tableau Prep-hjälpen.

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

Du kan ansluta till dina data genom att göra något av följande:

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Amazon Aurora för MySQL. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på den server som fungerar som värd för databasen.
    2. Ange användarnamn och lösenord.
    3. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    4. Välj Logga in.
        
        Markera kryssrutan Kräv SSL när du ansluter till en SSL-server.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan Databas eller använd textrutan för att söka efter en databas.
    3. Under Tabell väljer du en tabell eller så använder du textrutan för att söka efter ett tabellnamn.
    4. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.