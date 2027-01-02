---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d157e0b271ec3f8f0f0cde0d67f2c68286d5b8f7494d93197ebb43c1d2f64d8d
title: SAP Sybase IQ
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_sybaseiq.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_sybaseiq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd8f7cba1518e866f27805cad1ed8784653fafbd3bc9a1ea7e2f6a21e45f7822
description: Connect Tableau to an SAP Sybase IQ database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# SAP Sybase IQ

I den här artikeln beskrivs hur du ansluter Tableau till en SAP Sybase IQ-databas och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namnet på den värd som är värd för databasen du vill ansluta till
- (Valfritt) Servernamn. Tableau stöder Sybase IQ-multiplex, så ett servernamn är inte ett krav.
- Autentiseringsmetod: Windows-autentisering eller användarnamn och lösenord
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

Använd den här anslutningen med Tableau Desktop på en Windows-dator.

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du SAP Sybase IQ. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på den värd som är värd för databasen du vill ansluta till.
    2. (Valfritt) Ange servernamnet.
    3. Välj hur du vill logga in på servern. Ange om du ska använda Windows-autentisering eller ett specifikt användarnamn och lösenord. Om servern är lösenordsskyddad måste du ange användarnamn och lösenord.
    4. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    5. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan Databas eller använd textrutan för att söka efter en databas.
    3. Under Tabell väljer du en tabell eller så använder du textrutan för att söka efter ett tabellnamn.
    4. Dra en tabell till den övre delen av arbetsytan på sidan för datakällan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.