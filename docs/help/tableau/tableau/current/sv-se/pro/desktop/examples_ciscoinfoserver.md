---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fdaa7d6656194c93fdaaebf3f0297104024181d4ac1e5246001d4db6b9e93d7e
title: TIBCO Data Virtualization
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9f7e2b3914f34b4503116fa1f6a2fc3168faaa03ca52fb47d4adfd785e527b1
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# TIBCO Data Virtualization

Den här artikeln beskriver hur du ansluter Tableau till en virtuell TIBCO Data Virtualization-databas (tidigare Cisco Information Server) och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på den server som är värd för de data du vill ansluta till
- (Valfritt) Domännamn
- Datakällans namn
- Autentiseringsmetod: Windows-autentisering, Kerberos eller användarnamn och lösenord
- Ansluter du till en SSL-server?
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

Använd den här anslutningen med Tableau Desktop på en Windows-dator.

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du TIBCO Data Virtualization. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på den server som är värd för de data du vill ansluta till.
    2. (valfritt) Ange namn på domänen.
    3. Ange namnet på den Datakälla du vill ansluta till.
    4. Välj hur du vill logga in på servern. Ange om du ska använda Windows-autentisering, Kerberos eller ett användarnamn och lösenord.
        
        Markera kryssrutan Kräv SSL när du ansluter till en SSL-server.
    5. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm).
    6. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Från listmenyn Katalog anger du katalognamn i textrutan eller väljer katalog från listan.
    3. Från listmenyn Schema anger du schemanamn i textrutan eller väljer schema från listan.
    4. Under Tabell anger du tabellnamn i textrutan eller väljer tabellen från listan.
    5. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.