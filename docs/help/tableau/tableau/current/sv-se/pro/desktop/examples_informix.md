---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 971873835b00b801a6d16d6c0629bb4a67543b01571eb3c94b1fbb2f9848d1ae
title: IBM Informix
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_informix.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_informix.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c947ba3480649adee622e16a69220878f4092d24ae5514fe02249ea089db82ac
description: Connect Tableau to an IBM Informix database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# IBM Informix

I den här artikeln beskrivs hur du ansluter Tableau till en IBM Informix-databas och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som fungerar som värd för den databas som du vill ansluta till (värdnamn) samt portnummer
- Databasnamn
- Användarnamn (användar-ID) och lösenord
- Ansluter du till en SSL-server?

### Portinställningar

Portnumret beror på vilken typ av server du ansluter till och om du ansluter till en krypterad port. Använd i allmänhet 50000 för en icke-krypterad port och 60000 för en krypterad port. Det är möjligt att servern är konfigurerad för att använda en icke-standardport. Kontakta administratören om du inte vet vilken port du ska ansluta till.

### SSL-krav

Med den här anslutningen kan du ansluta till servern genom SSL-autentisering. Om du arbetar i en SSL-miljö, har datorn förmodligen redan konfigurerats till att stödja SSL. Om du har problem med att upprätta en SSL-anslutning med Tableau, kontrollerar du att följande IBM-program har installerats på datorn:

- IBM Data Server Runtime Client v10.5fp3 eller senare
- GSK8 SSL Library

**Obs!** IBM Data Server Runtime Client och GSK8 Library måste ha samma bitdjup. Med andra ord måste båda vara antingen 32-bitars eller 64-bitars. Mer information finns i [Installation of the GSK8 SSL Library](https://www.ibm.com/support/knowledgecenter/SSEPGG_11.1.0/com.ibm.db2.luw.admin.sec.doc/doc/t0053518.html) på IBM:s webbplats.

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte har installerats på din dator går du till sidan [Nedladdning av drivrutiner](https://www.tableau.com/sv-se/support/drivers) där du hittar instruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau. Under Anslut väljer du Informix. För en fullständig lista över dataanslutningar väljer duMer under Till en server. Gör sedan följande:
    
    1. Ange namnet på servern som fungerar som värd för databasen (värdnamnet), portnumret och namnet på den databas som du vill ansluta till.
    2. Ange användarnamn (användar-ID) och lösenord.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
    3. Välj Logga in.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Från listrutan Schema väljer du ett schema eller så använder du textrutan för att söka efter ett schemanamn.
    3. Under Tabell väljer du en tabell eller så använder du textrutan för att söka efter ett tabellnamn.
    4. Dra en tabell till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.