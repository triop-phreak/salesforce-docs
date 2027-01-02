---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36aa9e6c3fd6f8fb192cccc19753db095b67131b3e6878ae50c534998edd53d8
title: SharePoint-listor (JDBC)
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_sharepoint_lists_jdbc.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_sharepoint_lists_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ebc1f4c2fddafdd6338e0951dcbf7f46321373e334c2d338891fa3aed16750ed
description: Connect Tableau to the SharePoint Lists (JDBC) driver and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Hoppa till huvudinnehåll](#main-content)

# SharePoint-listor (JDBC)

I det här dokumentet beskrivs hur du ansluter Tableau till drivrutinen för SharePoint-listor (JDBC) och konfigurerar datakällan.

**Obs!** JDBC-kopplingen för SharePoint-listor kräver Tableau 2022.3 eller senare samt JDBC-drivrutinen för SharePoint-listor.

## Förbereda för att ansluta

Innan du börjar ska du samla in följande anslutningsinformation:

- URL:en till SharePoint-webbplatsen som innehåller de listor du vill ansluta till
- Versionen av SharePoint-servern: lokal eller SharePoint Online
- Autentiseringsmetod: Azure AD, enkel inloggning från tredje part eller integrerad autentisering
- Användarnamn eller e-postadress, lösenord och vid behov SSO-domän (valfritt)

### Nödvändiga API-behörigheter

I SharePoint ger du Tableau följande API-behörigheter:

- profile
- openid
- e-post
- AllSites.Manage
- offline\_access
- User.Read

### Använda en anpassad OAuth-klient

Tableau rekommenderar att du konfigurerar en anpassad OAuth-klient, så att du kan styra din OAuth-konfiguration helt enligt dina egna IT-policyer. Alternativet att använda en egen OAuth-klient gör också att du inte behöver vara bunden till Tableaus utgivningscykler och Tableaus rotationsschema för OAuth-klienten. Mer information om hur du konfigurerar en egen OAuth-klient finns i [Konfigurera anpassad OAuth för en plats](https://help.tableau.com/current/server/sv-se/config_oauth_azure_ad.htm#custom).

### Drivrutin krävs

Den här kopplingen kräver en drivrutin för att kommunicera med databasen. Om drivrutinen inte är installerad på datorn visar Tableau ett meddelande i dialogrutan Anslutning med en länk till [nedladdningssidan med drivrutinen](https://www.tableau.com/sv-se/support/drivers) där du kan hitta länkar till drivrutiner och installationsinstruktioner.

### Konfigurera SharePoint-listor (JDBC) på Tableau Server

Om du använder Tableau Server måste både kopplingen och drivrutinen först installeras på varje servernod.

1. Ladda ner den paketerade Tableau Connector-filen (TACO) med Sharepoint-listor (JDBC) eller "cdata.sharepoint.taco" från [Tableau Exchange](https://exchange.tableau.com/sv-SE/products/728).
2. Flytta .taco-filen till följande katalog för varje nod i dina Tableau Server\-instanser:

- **Windows**: C:\\ProgramData\\Tableau\\Tableau Server\\data\\tabsvc\\vizqlserver\\Kopplingar
- **Linux**: \[Din installationskatalog för Tableau Server\]/data/tabsvc/vizqlserver/Kopplingar

1. Ladda ner och installera drivrutinen för SharePoint-listor (JDBC) från [Tableaus drivrutinscenter](https://www.tableau.com/sv-se/support/drivers). JDBC-drivrutinen (data.tableau.sharepoint.jar) måste placeras i följande katalog på varje nod i en Tableau Server\-instans:

- **Windows**: C:\\Program\\Tableau\\Drivers
- **Linux**: /opt/tableau/tableau\_driver/jdbc

1. Starta om Tableau Server
2. Om du planerar att använda OAuth med SharePoint-listor (JDBC) krävs ytterligare konfiguration av Tableau Server. Mer information finns i [Konfigurera Azure AD med OAuth och modern autentisering](https://help.tableau.com/current/server/sv-se/config_oauth_azure_ad.htm).

## Skapa anslutningen och konfigurera datakällan

1. Starta Tableau och välj **SharePoint-listor (JDBC)** under **Anslut**.
2. Ange **SharePoint-URL:en** i textrutan Server.
3. Välj **Version**: **Lokal** eller **SharePoint Online**.
4. Välj **autentiseringsmetod** : **Azure AD**, **Användarnamn och lösenord**, **NTLM**, **ADFS** eller **Basic**.
5. Om Azure AD, väljer du **Logga in**.
6. För andra autentiseringsmetoder anger du nödvändig information och väljer sedan **Logga in.**

På sidan Datakälla gör du följande:

1. (Valfritt) Välj standardnamnet för datakällan längst upp på sidan och ange sedan ett unikt namn för datakällan, som ska användas i Tableau.

Till exempel kan du använda en konvention för namngivning av datakälla som gör det lättare för andra användare av datakällan att räkna ut vilken datakälla de ska ansluta till.

1. Starta analysen genom att välja fliken blad.

## Logga in på en Mac

Om du använder Tableau Desktop på en Mac och anger servernamnet för att ansluta ska du använda ett fullständigt domännamn, som mydb.test.ourdomain.lan, istället för ett relativt domännamn, som mydb eller mydb.test.

Alternativt kan du lägga till domänen i listan över sökdomäner för Mac-datorn vilket låter dig endast ange servernamnet när du ansluter. Gå till Systeminställningar > Nätverk > Avancerat och öppna sedan fliken DNS för att uppdatera listan över sökdomäner.

Båda autentiseringsmetoderna på en Mac kräver att du anger ditt användarnamn och lösenord för att ansluta.

## Uppdatera data

Tableau stöder endast extrakt för SharePoint-listor, inte direktanslutningar. Du kan uppdatera data genom att uppdatera extraktet. Inkrementella uppdateringar stöds inte. Mer information finns under [Uppdatera extrakt](https://help.tableau.com/current/pro/desktop/sv-se/extracting_refresh.htm). Mer information om uppdateringsscheman finns i [Schemalägg extraktuppdatering när du publicerar en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_schedules.htm).

## Se även

- [Konfigurera datakällor](https://help.tableau.com/current/pro/desktop/sv-se/datasource_prepare.htm) – Lägg till mer data i den här datakällan eller förbered data innan du analyserar dem.
- [Skapa diagram och analysera data](https://help.tableau.com/current/pro/desktop/sv-se/design_and_analyze.htm) – Påbörja dataanalysen.