---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: edee515d17a7cfd201de19f0ad15ead266bfe6ebeedebb6eee043881c59aa144
title: Databricks
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_databricks.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b9a79a13a065047c2ccccda31b6be438725bb52c700e4784b40a5c8b37a60605
description: Connect Tableau to a Databricks database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Databricks

I den här artikeln beskrivs hur du ansluter Tableau till en Databricks-databas och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som fungerar som värd för den databas som du vill ansluta till
- HTTP-sökväg till datakällan
- Autentiseringsmetod:
    - Databricks-inloggning (rekommenderas)
    - Personlig åtkomsttoken
    - Tjänstens huvudnamn
- Inloggningsuppgifter som ska användas med den valda autentiseringsmetoden:
    - Databricks-inloggningsuppgifter (OAuth)
    - Lösenord till personlig åtkomsttoken
    - Klient-ID och hemlighet för tjänstens huvudnamn
- Hämta anslutningsinformation för en Databricks-beräkningsresurs.
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Databricks under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange serverns värdnamn.
    2. Ange en HTTP-sökväg till datakällan.
    3. Välj Autentiseringsmetod: Databricks-inloggning (rekommenderas), Personlig åtkomsttoken eller Tjänstens huvudnamn.
        
        Obs! Grundläggande autentisering med ett Databricks-användarnamn och lösenord används inte längre från och med juli 2024. Mer information finns i [Databricks-hanterade lösenord upphör att finnas](https://docs.databricks.com/en/security/auth/password-deprecation.html) (på engelska).
    4. Ange inloggningsuppgifter för den autentiseringsmetod du har valt:
        
        - För Databricks-inloggning loggar du in med ditt konfigurerade OAuth-program. Mer information finns i [Konfigurera Databricks-inloggning från Tableau Server](https://docs.databricks.com/en/integrations/configure-oauth-tableau.html) (på engelska).
        - För personlig åtkomsttoken skriver du motsvarande **lösenord**. (Information om åtkomsttoken finns i [Personal Access Tokens](https://docs.databricks.com/aws/en/dev-tools/auth/pat) (engelska) på Databricks webbplats.
        - Ange ett klient-ID och en hemlighet för Tjänstens huvudnamn. (Mer information om hur du hanterar Databricks-tjänstens huvudnamn finns i [Manage service principals](https://docs.databricks.com/aws/en/admin/users-groups/manage-service-principals) på Databricks webbplats.)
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

## Databricks bästa praxis och felsökning

Om du vill lära dig mer om att optimera arbetsböcker, anslutningar och Tableau-prestanda i allmänhet finns en mängd råd i [Optimera arbetsboksprestanda](https://help.tableau.com/current/pro/desktop/sv-se/performance_tips.htm).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.

- Information om bästa praxis och felsökning när du använder Tableau med Databricks-kluster finns i avsnittet [Connect Tableau and Databricks](https://docs.databricks.com/user-guide/bi/tableau.html) i dokumentationen för Databricks.