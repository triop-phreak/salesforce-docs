---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac00a1a7aac881b8c1f39c0786085612b271f1e05f2de1779f414ff8c2e70d3e
title: Salesforce Data 360
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/examples_data_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/examples_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9002b61f0c1392d8727fbb4d4c12529baa2d44c31780ad266fce225850bde8d1
description: Connect Tableau to Salesforce Data 360 (formerly Data Cloud) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Data Cloud
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Salesforce Data 360

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

Salesforce Data Cloud-kopplingen släpptes med Tableau Desktop 2023.2.Denna koppling kopplar Tableau till Data Cloud på ett smidigt sätt och finns för Tableau Desktop, Tableau Cloud, Tableau Server och Tableau Prep.Jämfört med den äldre CDP-kopplingen är Salesforce Data Cloud-kopplingen lättare att ansluta med, visar objektetiketter istället för API-namn och drivs av accelererade frågor.

**Obs!** Data Cloud hette tidigare Customer Data Platform (CDP).Customer Data Platform-kopplingen blev inaktuell i oktober 2023, gjordes otillgänglig för nya anslutningar i Tableau Desktop 2024.2 och tas bort helt från Tableau Desktop 2024.3 och senare.Befintliga resurser som använder CDP-kopplingen måste återskapas med Salesforce Data Cloud-kopplingen.

Om du använder Tableau Desktop 2023.1 eller tidigare läser du [Tableau Desktop (version 2023.1 och tidigare)](#Tableau).

## Tableau Desktop (version 2023.2 och senare)

Slutför följande steg för att ansluta till Salesforce Data 360.

1. Välj Ny datakälla på menyn Data.(Om du precis har startat Tableau Desktop hoppar du över det här steget.)
2. I rutan Anslut, i delen Till en server, väljer du Salesforce Data Cloud.
3. Logga in och tillåt åtkomst när du uppmanas göra det.
4. Välj Datautrymme.Datautrymmen representerar en logisk separation av data i Data Cloud.Datautrymmen fanns inte före Salesforce-versionen från juni 2023.
5. Om du använder Tableau Desktop 2024.1 eller senare använder du Objekt för att filtrera efter typ av Data Cloud-objekt eller så väljer du Alla objekt.

## Tableau Desktop (version 2023.1 och tidigare)

> [!WARNING]
> 
> **Varning:** Customer Data Platform-kopplingen (CDP) blev inaktuell i oktober 2023, gjordes otillgänglig för nya anslutningar i Tableau Desktop 2024.2 och tas bort helt från Tableau Desktop 2024.3 och senare.Befintliga resurser som använder CDP-kopplingen måste återskapas med Salesforce Data Cloud-kopplingen.

### Steg 1: Installera Salesforce Data Cloud JDBC-drivrutinen

**Obs!** Version 2023.1 för Tableau Desktop är endast kompatibel med version 18 och senare av JDBC-drivrutinen.

1. Ladda ner den senaste JDBC-drivrutinen (Salesforce-CDP-jdbc-\[version\].jar-fil) från Salesforce CDP GitHub-webbplatsen: [Salesforce-CDP-jdbc](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases).
2. Flytta den nedladdade Salesforce-CDP-jdbc-\[version\].jar-filen till följande plats:

- Windows: `C:\Program Files\Tableau\Drivers`
- macOS: `/Users/[user]/Library/Tableau/Drivers`

**Obs!** Visa mapparna för att se dem.

### Steg 2: Aktivera åtkomst från Tableau till Salesforce

Tableau använder funktionen Anslutet program när en anslutning till Salesforce upprättas.Åtkomsten är begränsad till Salesforce-användare som tilldelats specifika behörighetsuppsättningar eller profiler när Salesforce är konfigurerat enligt beskrivningen i [How to Control Access from Tableau in Salesforce](https://help.salesforce.com/s/articleView?id=004691758&type=1) i Salesforces kunskapsbas (på engelska).

### Steg 3: Ansluta till Salesforce Data 360 i Tableau Desktop

1. Starta Tableau Desktop (2021.1 eller senare).
2. Gå till Connect (Anslut), To a Server (Till en server) och välj Salesforce CDP.
3. I Salesforce CDP-dialogrutan bekräftar du att _OAuth_ har valts i avsnittet Authentication (Autentisering) och att _https://login.salesforce.com_ har valts i avsnittet OAuth instance URL (URL för OAuth-instans).
4. Välj Sign In (Logga in) för att öppna ett fönster i en webbläsare.
5. Logga in på Salesforce med ditt användarnamn och lösenord.
6. Välj Allow (Tillåt).
7. Stäng webbläsarfönstret.

Tableau Desktop är nu anslutet till Salesforce Data 360 och du kan utföra Tableau-åtgärder.

## Tableau Cloud och Tableau Server

Du ansluter på ungefär samma sätt med Tableau Cloud-webbredigering som med Tableau Desktop.

- **Tableau Cloud:**[Ansluta Tableau Cloud-webbredigering till Data Cloud](https://help.tableau.com/current/online/sv-se/config_oauth_sfdc_cdp_online.htm)

Tableau Server kräver ytterligare konfiguration.Använd följande länkar för att ta reda på mer.

- **Tableau Server (Windows)**: [Ansluta Tableau Server till Salesforce Data Cloud](https://help.tableau.com/current/server/sv-se/config_oauth_sfdc_cdp.htm)
- **Tableau Server (Linux)**: [Ansluta Tableau Server till Salesforce Data Cloud](https://help.tableau.com/current/server-linux/sv-se/config_oauth_sfdc_cdp.htm)

## Nästa steg

### Använda acceleratorer för snabba datainsikter

Du kan snabbt visualisera data med hjälp av acceleratorer.Tableau-acceleratorer är färdigbyggda instrumentpaneler som är utformade för att hjälpa dig att komma igång med dataanalys.Skräddarsydda för specifika branscher och företagsapplikationer.Acceleratorer är byggda med exempeldata som du kan byta ut mot egna data, så att du kan hitta insikter med minimalt behov av konfiguration.Acceleratorerna finns på [Tableau Exchange](https://exchange.tableau.com/).Mer information om acceleratorer finns i [Använda acceleratorer för att snabbt visualisera data](https://help.tableau.com/current/online/sv-se/accelerators.htm).Du kanske vill prova några av följande Salesforce Data Cloud-acceleratorer.

#### Identity Resolution-accelerator för Salesforce Data Cloud

Du kan använda acceleratorn Identity Resolution för att utforska hur identitetsmatchning i Salesforce Data Cloud fungerar för ert företag.Du kan visa inhämtade källor, hur de bidrar till enhetliga individuella profiler samt deras sammansättning.Se [Identity Resolution för Salesforce Data Cloud](https://exchange.tableau.com/products/624) för mer information.

#### Email Marketing Campaign-accelerator för Salesforce Data Cloud

Med acceleratorn CDP Email Marketing Campaigns kan du övervaka hur effektiva era e-postkampanjer är från start till slut.Du kan utforska kampanjer med högst konverteringsgrad, e-posttrender över tid och mycket mer.Se [Email Marketing Campaign för Salesforce Data Cloud](https://exchange.tableau.com/products/688) för mer information.

#### Customer Engagement-accelerator för Salesforce Data Cloud

Den här acceleratorn är en instrumentpanel med vilken marknadsförings- och säljteam kan skaffa sig en heltäckande bild av kundernas engagemangsnivåer i följande kanaler.

- Försäljning
- E-post
- Meddelanden (sms)
- Webbplats
- Pushmeddelanden

Med hjälp av acceleratorn kan teamen lättare välja de bästa kanalerna för att kommunicera med kunden, ta fram relevanta budskap och skapa positiva kundupplevelser som ökar lojaliteten och får kunderna att stanna kvar.Se [Customer Engagement för Salesforce Data Cloud](https://exchange.tableau.com/products/727) för mer information.

### Se även:

- Salesforce-hjälpen: [Set Up Tableau in Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US) (Konfigurera Tableau i Kunddataplattform)
- Salesforce-hjälpen: [Using Customer Data Platform Data in Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US) (Använda data från Kunddataplattform i Tableau)