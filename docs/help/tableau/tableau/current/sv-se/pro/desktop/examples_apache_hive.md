---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4b8a096ecb5a0182717c6e8f99fec42c26a4c92b458d39bb59ed76ae839d23d
title: Apache Hive
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_apache_hive.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_apache_hive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9b54b0a23dd3229d8cf9a4a35a4f0820cfed0dee0a4cca17f713362d0cb7b34
description: Connect Tableau to open-source Apache Hive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Apache Hive

I den här artikeln beskrivs hur du ansluter Tableau till Apache Hive med öppen källkod och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namnet på den server som fungerar som värd för databasen som du vill ansluta till samt portnummer
- Autentiseringsmetod:
    
    - Ingen
    - Anonym
    - Klartext
    - LDAP
    - Integrerad (Kerberos)
- Användarnamn och lösenord beroende på vilken autentiseringsmetod du väljer
- Transportläge
- Databas
- Ansluter du till en SSL-server?

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Apache Hive under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange **servernamn** och **port**.
    2. Välj en **autentiseringsmetod** och ange ett användarnamn och lösenord om du uppmanas att göra det.
    3. Välj ett **transportläge**.
    4. (Valfritt) Ange en **databas** att ansluta till.
    5. Ställ in Använd SSL på Sant om SSL krävs.
    6. (Valfritt) Ange SSL-servercertifikatet i fullständigt PEM-format eller ange en lokal sökväg till certifikatet. Om inget certifikat anges accepteras alla certifikat som är betrodda av datorn.
    7. Välj Logga in.
        
        Om Tableau inte kan upprätta anslutningen, verifierar du att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta, har datorn problem med att hitta servern. Kontakta nätverksadministratören eller databasadministratören för ytterligare hjälp.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau. Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.
    2. Välj en databas i listrutan Databas.
    3. Under Tabell väljer du en tabell eller så använder du sökfältet för att söka efter ett tabellnamn.
    4. Dra tabellen till arbetsytan och välj sedan bladflik för att starta analysen.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.