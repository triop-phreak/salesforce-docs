---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3450bd77dbe3114a8c4f2238c60345c2d8268769298779b6450871bbe6350e8
title: SAP Sybase ASE
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_sybasease.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_sybasease.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0eb8362b24e476479c375522da51c80e0260b8ad4dc725888eab47948940cba
description: Connect Tableau to an SAP Sybase ASE database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# SAP Sybase ASE

I den här artikeln beskrivs hur du ansluter Tableau till en SAP Sybase ASE-databas och konfigurerar datakällan.

Tableau ansluter till Sybase ASE version 15.2 och senare.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namnet på den server som du vill ansluta till, portnummer och om du använder enkel inloggning, tjänstnamn
- Autentiseringsmetod: Integrerad autentisering (enkel inloggning) eller användarnamn och lösenord
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

Använd den här anslutningen med Tableau Desktop på en Windows-dator.

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du SAP Sybase ASE. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på den server som du vill ansluta till och ange den port som du vill använda. Du kan alternativt ange namnet på tjänsten. Om du använder enkel inloggning måste du ange tjänstens namn.
    2. Välj autentiseringsmetod:
        
        Integrerad autentisering – Välj det här alternativet om miljön har konfigurerats för enkel inloggning (SSO).
        
        Användarnamn och lösenord – Ange användarnamn och lösenord för att logga in på servern.
    3. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    4. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan Databas eller använd textrutan för att söka efter en databas.
    3. Från listrutan Schema väljer du ett schema eller så använder du textrutan för att söka efter ett schemanamn.
    4. Under Tabell väljer du en tabell eller så använder du textrutan för att söka efter ett tabellnamn.
        
        Du kan även specificera en lagrad procedur i databasen. För att få åtkomst till lagrade procedurer måste databasen konfigureras på lämpligt sätt med en länkad server, vilket kan vara en fjärrserver eller en pekare till själva databasen (kallas _loopback_). Mer information finns i [Använda en lagrad procedur](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_stored_procedures.htm).
    5. Dra tabellen eller den lagrade proceduren till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

Obs! Kerberos-autentisering för SAP Sybase ASE  har inte stöd för delegering. Det innebär att om du har valt Integrerad autentisering kan du inte använda inloggningsuppgifter för Viewer som autentiseringsmetod när du publicerar en arbetsbok eller datakälla till Tableau Server. Du kan bara använda serverns Kör som-konto och Tableau Server Kör som-användarkontot ha ett konto i SAP Sybase ASE-databasen.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.