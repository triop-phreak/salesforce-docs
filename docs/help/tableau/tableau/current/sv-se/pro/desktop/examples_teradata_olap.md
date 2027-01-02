---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 42e1ba829e2bf0e3312c19f3d3131221ba9b08b21b70bf309621eeec846e983d
title: Teradata OLAP-anslutning
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_teradata_olap.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_teradata_olap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 94c8e8ae0271ae495726f7a4e2b3ab745ddbe58a981cbc91782f7460174c59ce
description: Establish a Teradata OLAP connection in Tableau and set up the data source.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Teradata OLAP-koppling

Den här artikeln beskriver hur du etablerar en Teradata OLAP-anslutning.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Anslutningsnamn
- Användarnamn och lösenord

Använd den här anslutningen med Tableau Desktop på en Windows-dator.

När du ansluter till Teradata OLAP-data väljer du från en lista med anslutningar där var och en representerar ett systems datakällnamn (DSN). En anslutning visas i listmenyn om ett systems DSN finns för den anslutningen. Du kan använda verktyget Windows ODBC datakällsadministratör för att skapa ett systems DSN eller kontakta din databasadministratör.

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och under Anslut väljer du Teradata OLAP-koppling. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Välj en anslutning i listrutan.
    2. Ange användarnamn och lösenord för att logga in på servern.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
    3. Välj Logga in.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Sök efter eller välj en katalog.
    3. Sök efter eller välj en kub från katalogen.
    4. Välj bladflik för att starta analysen.

## Arbeta med Teradata OLAP-data

Namngivna uppsättningar från en Teradata OLAP-datakälla visas i området Uppsättningar av rutan Data i Tableau. Du kan interagera med dessa namngivna uppsättningar på samma sätt som du interagerar med andra anpassade uppsättningar i Tableau. Mer information finns i [Skapa uppsättningar](https://help.tableau.com/current/pro/desktop/sv-se/sortgroup_sets_create.htm). Du kan visa underliggande data för Teradata OLAP-datakällor förutsatt att databasadministratören har aktiverat den här funktionen. Mer information finns i [Visa underliggande data](https://help.tableau.com/current/pro/desktop/sv-se/inspectdata_viewdata.htm).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.