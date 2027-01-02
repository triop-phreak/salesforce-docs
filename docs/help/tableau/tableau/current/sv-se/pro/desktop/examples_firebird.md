---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ffd414787c7cd14651e8bd7fd3140aba7daf7bf31d8669ef43ab2c75bf9c220
title: Firebird 3
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 37e4527c54fbd6484b84a020ec496abace8a9ccd6194080193fcc173a157c1ea
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Firebird 3

I den här artikeln beskrivs hur du ansluter Tableau till en Firebird-databas och konfigurerar datakällan.

**Obs!** I version 2020.1 byttes Firebird-kopplingen ut mot Firebird 3-kopplingen. Om du använder en tidigare version av Tableau går du till [hjälpen för Tableau](https://www.tableau.com/sv-se/support/help) och väljer den version du behöver i listrutan till vänster. Sök sedan efter ”Firebird” för att hitta information om kopplingen.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namn på servern som fungerar som värd för den databas som du vill ansluta till
- Databasens placering
- Användarnamn och lösenord

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Firebird 3 under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange namnet på den server som fungerar som värd för databasen.
    2. Ange databasen eller bläddra till databasens plats.
    3. Ange användarnamn och lösenord, och välj sedan Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en tabell till arbetsytan och välj sedan bladflik för att starta analysen.

Från och med 2019.2 stöder Firebird-kopplingen inte längre anpassade SQL-anslutningar.

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

## Uppgradera ett Firebird-extrakt

Från och med version 10.5 har Tableau ändrat formatet för extrakt till .hyper-formatet. Denna formatändring kräver att Firebird-extrakt öppnas och sparas med en tidigare version av Tableau innan de kan användas med den aktuella versionen av Tableau eller uppgraderas till .hyper-formatet. När du öppnar och sparar Firebird-extraktet i en tidigare version av Tableau uppgraderas Firebird-extraktet till ett .tde-format. Följ stegen nedan för att uppgradera ett Firebird-extrakt.

1. Skaffa en tidigare version av Tableau Desktop. En tidigare version av Tableau Desktop finns på sidan [Alternativ hämtningsplats](https://www.tableau.com/sv-se/support/esdalt) för Tableau.
2. Installera den tidigare versionen av Tableau Desktop och använd den för att öppna Firebird-extraktet.
3. Spara extraktet.
4. Öppna det uppgraderade Firebird-extraktet med den aktuella versionen av Tableau Desktop. Extraktet ska fungera som förväntat.

**Obs!** Från och med version 10.5 använder Tableau formatet .hyper. Du kan uppgradera ditt extrakt från ett .tde- till ett .hyper-format genom att välja Data > Extrakt > Uppgradera. Mer information finns i [Extraktuppgradering till .hyper-format](https://help.tableau.com/current/pro/desktop/sv-se/extracting_upgrade.htm). För Tableau-version 2024.3 och senare kan du inte längre använda eller uppgradera .tde-filer.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.