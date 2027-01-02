---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98828fcfdcc0d1730ad7af61542b28b7b37a753d285530fc912a37ea51925232
title: IBM Netezza Performance Server
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_netezza.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_netezza.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cb33942a81a7aaf788743b370cc09871ccb378503a638801457b7ca761629b5
description: Connect Tableau to an IBM Netezza Performance Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# IBM Netezza Performance Server

I den här artikeln beskrivs hur du ansluter Tableau till en IBM Netezza Performance Server-databas och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som fungerar som värd för den databas som du vill ansluta till
- Databasnamn
- Användarnamn och lösenord
- Ansluter du till en SSL-server?
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

Använd den här anslutningen med Tableau Desktop på en Windows-dator.

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj IBM Netezza Performance Server under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på den server som fungerar som värd för databasen.
    2. Ange namnet på den databas du vill ansluta till.
    3. Ange användarnamn och lösenord.
        
        Välj alternativet Kräv SSL när du ansluter till en SSL-server.
    4. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    5. Välj Logga in.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Under Tabell väljer du en tabell eller så använder du textrutan för att söka efter ett tabellnamn.
    3. Dra en tabell till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.