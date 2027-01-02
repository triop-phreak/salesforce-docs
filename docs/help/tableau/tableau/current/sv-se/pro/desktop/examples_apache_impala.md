---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 887558fb324e3240ab9d2c8cb1d0dab59bdae16dc1b6a93ca86f0c4162900881
title: Apache Impala
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36aa9fbb837bdfc7c702b2a19249a77cddb497741c1ffce84f47caba7bd81cd4
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Apache Impala

I den här artikeln beskrivs hur du ansluter Tableau till Apache Impala med öppen källkod och konfigurerar datakällan.

## Innan du börjar

Innan du börjar ska du samla in följande anslutningsinformation:

- Namnet på den server som fungerar som värd för databasen som du vill ansluta till samt portnummer
- Autentisering:
    
    - Ingen
    - LDAP
    - Integrerad (Kerberos)
- Användarnamn och lösenord beroende på vilken autentiseringsmetod du väljer
- Transportläge
- Databas
- Thrift-protokollversion
- Ansluter du till en SSL-server?

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj Apache Impala under Anslut. För en fullständig lista över dataanslutningar väljer du Mer under Till en server. Gör sedan följande:
    
    1. Ange **servernamn** och **port**.
    2. Välj en **autentiseringsmetod** och ange ett användarnamn och lösenord om du uppmanas att göra det.
    3. Välj ett **transportläge**.
    4. (Valfritt) Ange en **databas** att ansluta till.
    5. Ställ in **Använd SSL** på **Sant** om SSL krävs.
    6. (Valfritt) Ange SSL-servercertifikatet i fullständigt PEM-format eller ange en lokal sökväg till certifikatet. Om inget certifikat anges accepteras alla certifikat som är betrodda av datorn.
    7. Välj en Thrift-**protokollversion**.
    8. Välj **Logga in**.
        
        **Obs!** Om Tableau inte kan upprätta anslutningen ska du verifiera att du har rätt inloggningsuppgifter. Om du fortfarande inte kan ansluta kontaktar du databasen eller administratören.
2. På sidan Datakälla gör du följande:
    
    1. (Valfritt) Välj datakällans namn längst upp på sidan och ange sedan ett unikt namn för datakällan.
    2. Välj en databas i listrutan Databas.
    3. Under Tabell väljer du en tabell eller så använder du sökfältet för att söka efter ett tabellnamn.
    4. Dra en tabell till arbetsytan och välj sedan bladflik för att starta analysen.

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.