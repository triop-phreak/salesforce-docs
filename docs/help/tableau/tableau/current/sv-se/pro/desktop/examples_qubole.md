---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51b73a1078ebed0c2c8b43e9eff16b7cbb684177c4a32084d0e9718538c53067
title: Qubole Presto (inaktuell)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_qubole.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_qubole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3136ccf18041b09fe67b818e9a90ccadb89d40ea6c829e2362d6e0335aef9366
description: Connect Tableau to Qubole Presto and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# Qubole Presto (inaktuell)

I den här artikeln beskrivs hur du ansluter Tableau till Qubole Presto och konfigurerar datakällan.

**Viktigt:** Från och med 2026.2 är Qubole Presto-kopplingen inaktuell och den kommer att fasas ut i en framtida version.Du kan använda kopplingen tills den har fasats ut.När kopplingen har fasats ut tas den även bort från Tableaus användargränssnitt och de datakällor som använder kopplingen slutar fungerar som förväntat.En inaktuell koppling fasas vanligtvis ut 1–2 versioner efter att den har blivit inaktuell.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Slutpunkt - slutpunkt URL baserat på regionen där du har Qubole-kontot
- Katalognamn (”hive” är standard)
- Klusteretikett:
- Lösenord (API token)
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Qubole Presto.För en fullständig lista över dataanslutningar väljer du Mer under Till en server.Gör sedan följande:
    
    1. Ange Slutpunkt.
        
        **Obs!** Avancerade användare kan använda ytterligare egenskaper i fältet **Slutpunkt**, till exempel: `https:/api.qubole.com; LogLevel=6;LogPath=C:\\Users\\User\\Desktop`  
        Mer informations finns i sektionen”Additional Properties (Valfritt)” i avsnittet [Setting the JDBC Connection String](https://docs.qubole.com/en/latest/connectivity-options/use-qubole-drivers/JDBC-driver/additional-properties.html) på Quboles webbplats.
    2. Ange Katalog\-namnet.
    3. Ange Klusteretikett.
    4. Ange Lösenord, vilket är en API-token.
    5. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    6. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Under Schema väljer du ett schema eller så använder du textrutan för att söka efter ett schemanamn.
    3. Under Tabell väljer du en tabell eller så använder du textrutan för att söka efter ett tabellnamn.
    4. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.