---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81dbde04feab333bc67423c6f0756434cec63ba65e5af4bcbcd7f4204baa3e78
title: IBM DB2
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/pro/desktop/examples_db2.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/sv-se/examples_db2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40dcdf65180192604fcf82fca5bbd1d01fcfc16b16127e46533b95693038a863
description: I den här artikeln beskrivs hur du ansluter Tableau till en IBM DB2-databas och konfigurerar datakällan
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# IBM DB2

I den här artikeln beskrivs hur du ansluter Tableau till en IBM DB2-databas och konfigurerar datakällan. Du kan också använda denna koppling för att ansluta till en IBM DB2 för z/OS-databas. Bekräfta vilka DB2-databaser som stöds i de [tekniska specifikationerna](http://www.tableau.com/sv-se/products/techspecs).

**Obs!** Tableau har stöd för alla versioner av IBM:s operativsystemplattformar utom ”i”-serien.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som fungerar som värd för den databas som du vill ansluta till (värdnamn) samt portnummer
- Databasnamn
- Användarnamn (användar-ID) och lösenord
- Ansluter du till en SSL-server?
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

Använd den här anslutningen med Tableau Desktop på en Windows-dator.

### Portinställningar

Portnumret beror på vilken typ av server du ansluter till och om du ansluter till en krypterad port. Använd i allmänhet 50000 för en icke-krypterad port och 60000 för en krypterad port. Det är möjligt att servern är konfigurerad för att använda en icke-standardport. Kontakta administratören om du inte vet vilken port du ska ansluta till.

### SSL-krav

Med den här anslutningen kan du ansluta till servern genom SSL-autentisering. Om du arbetar i en SSL-miljö, har datorn förmodligen redan konfigurerats till att stödja SSL. Om du har problem med att upprätta en SSL-anslutning med Tableau, kontrollerar du att följande IBM-program har installerats på datorn:

- IBM Data Server Runtime Client v10.5fp3 eller senare

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du IBM DB2. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på servern som fungerar som värd för databasen (värdnamnet), portnumret och namnet på den databas som du vill ansluta till.
    2. Ange användarnamn (användar-ID) och lösenord.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
    3. (Valfritt) Välj Inledande SQL för att ange ett SQL-kommando som ska köras i början av varje anslutning, när du till exempel öppnar arbetsboken, uppdaterar ett extrakt, loggar in på Tableau Server eller publicerar på Tableau Server. Mer information finns i [Köra inledande SQL](https://help.tableau.com/v0.0/pro/desktop/sv-se/connect_basic_initialsql.htm).
    4. Välj Logga in.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Från listrutan Schema väljer du ett schema eller så använder du textrutan för att söka efter ett schemanamn.
    3. Under Tabell väljer du en tabell eller så använder du textrutan för att söka efter ett tabellnamn.
    4. Dra en tabell till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/v0.0/pro/desktop/sv-se/customsql.htm).

**Obs!** Tableau har inte stöd för datatypen DECFLOAT.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/v0.0/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/v0.0/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

[Ansluta Tableau till en Db2-databas](https://www.ibm.com/support/knowledgecenter/SS6NHC/com.ibm.swg.im.dashdb.doc/connecting/connect_connecting_tableau.html) – Läs anslutningsanvisningarna på IBM:s webbplats.