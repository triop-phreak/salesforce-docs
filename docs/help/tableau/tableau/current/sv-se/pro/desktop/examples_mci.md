---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5889b2c0b28a47628eb92ab4958933457fed4b69b40b318e00ea1c8f13c01701
title: Marketing Cloud Intelligence
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_mci.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_mci.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d84fa31d19ff4124b7816e1948517289f64e4e2a7a3fff9998f13f2df93bc29a
description: Connect Tableau to Marketing Cloud Intelligence (formerly Datorama) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Marketing Cloud Intelligence

**Obs!** Marketing Cloud Intelligence-kopplingen ersätter Datorama-kopplingen.

I den här artikeln beskrivs hur du ansluter Tableau till Marketing Cloud Intelligence.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servermiljön och arbetsplats-ID som du vill ansluta till
- Användarnamn och lösenord
- (Valfritt) Inledande SQL-sats körs varje gång Tableau ansluter

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Marketing Cloud Intelligence under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:

1. Välj den miljö som du vill arbeta i.
2. Ange arbetsplats-ID:
3. Ange åtkomsttoken från [Marketing Cloud Intelligence](https://help.salesforce.com/s/articleView?id=sf.datorama.htm&language=en_US&type=5).
4. Välj Logga in.
    
    Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.

3. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan Databas.
    3. Under Tabell väljer du en tabell eller så använder du sökfältet för att söka efter ett tabellnamn.
    4. Dra en tabell till arbetsytan och välj sedan bladflik för att starta analysen.
        
        Använd anpassad SQL för att ansluta till en specifik fråga i stället för till hela datakällan. Mer information finns i [Ansluta till en anpassad SQL-fråga](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm).

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.