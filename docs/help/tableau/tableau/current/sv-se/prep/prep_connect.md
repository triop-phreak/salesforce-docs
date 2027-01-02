---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 478828a7036f4e693cc0f2a27441fc30fe13e2008082cd5382976b018c3cb4c8
title: Anslut Tableau Prep till dina data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_connect.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c33b6edf1c19c7a7fa98a2ad53b334b49efaefce23d73154a1836ae4f548bc84
description: Connect Tableau Prep to your data using built-in, custom, and published connectors.
---
[Hoppa till huvudinnehåll](#main-content)

# Ansluta till data

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

Tableau Prep hjälper dig att rensa och forma dina data för analys.Det första steget i den här processen är att identifiera de data du kommer att arbeta med.

Informationen i det här avsnittet gäller alla plattformar, såvida inte annat uttryckligen anges.Mer information om hur du redigerar flöden på webben finns i [Tableau Prep på webben](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm) i Tableau Server-hjälpen.

Du kan ansluta till dina data genom att göra något av följande:

- [Inbyggda kopplingar för populära datatyper](#AboutConnectors)
- [Anpassade kopplingar för andra datatyper](#custom-connectors)
- [Publicerade datakällor](#published_datasource)
- [Tableau-dataextrakt](#data_extract)
- [Tableau Catalog](#catalog)

## Ansluta via inbyggda kopplingar för populära datatyper

Det vanligaste sättet att ansluta till data är att använda de inbyggda kopplingarna i Tableau Prep Builder.De är tillgängliga för de flesta populära datatyper och nya kopplingar läggs till ofta i samband med nya versioner av Tableau Prep Builder.För att se en lista över tillgängliga kopplingar öppnar du Tableau Prep Builder eller startar ett flöde på webben. Klicka sedan på knappen Lägg till koppling![En knapp för att lägga till en dataanslutning.](/tableau/current/sv-se/prep/sv-se/Img/prep_addconnection.png) för att se tillgängliga kopplingar under Anslut i den vänstra rutan.

De flesta inbyggda kopplingar fungerar på samma sätt på alla våra plattformar och beskrivs i ämnet [Kopplingar som stöds](https://help.tableau.com/current/pro/desktop/sv-se/exampleconnections_overview.htm) i Tableau Desktop\-hjälpen.

**Obs!** Använd inte det reserverade namnet ”Antal poster” för ett fältnamn eller ett beräknat fält när du ansluter till en datakälla.Om du gör det kommer det att resultera i ett behörighetsrelaterat fel.

### Överväganden när inbyggda kopplingar används

- Datatyperna VARBINARY och BINARY stöds inte.Om du ansluter till en datakälla som innehåller data av de typerna så tas inte de fälten med i fältlistan under inmatningssteget.Mer information finns i [Tableau Prep Builder: oannonserad uteslutning av VARBINARY- och BINARY-kolumner vid datainhämtning](https://help.salesforce.com/s/articleView?id=005390299&type=1) (på engelska) i kunskapsbasen.
- Om du öppnar ett flöde i en version där kopplingen inte stöds går det eventuellt ändå att öppna flödet, men det kan innehålla fel eller inte köras om inte dataanslutningarna tas bort.
- När du använder en MySQL-baserad koppling är anslutningen vanligtvis säker när SSL är aktiverad.Tableau Prep Builder har dock inte stöd för anpassade certifikatbaserade SSL-anslutningar för MySQL-baserade anslutningar.
- Från och med version 2025.1 kan du ansluta till lokala datakällor, publicera ditt flöde i Tableau Cloud och köra det enligt ett schema.Från och med version 2026.3.1 inkluderar detta även Snowflake som nås via ett privat nätverk.Detta kräver en Tableau Bridge-klient som konfigurerats i en Bridge-klientpool, där databas- eller serverdomänen lagts till i Godkännandelista över privata nätverk.När du ansluter i Tableau Prep Builder eller på webben ser du till att serverns URL matchar den domän som konfigurerats i Bridge-klientpoolen.Mer information finns i avsnittet [Databaser](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm#cloud_databases) i ämnet ”Publicera ett flöde i Tableau Server eller Tableau Cloud”.
- Det finns inget stöd för att köra Tableau Prep Conductor-flöden som ansluter till platta filer via Bridge.För att försäkra dig om att uppdateringar av Prep Conductor-flöden lyckas flyttar du den platta filen till en plats som är direkt tillgänglig för Tableau Cloud (till exempel Google Drive, Box eller Dropbox)
- Vissa kopplingar (beskrivs närmare i avsnitten nedan) har olika krav när de används med Tableau Prep Builder.
- Från och med version 2025.3 kan du när du ansluter till Tableau Server eller Tableau Cloud från Tableau Prep Builder välja om du vill autentisera med den inbäddade webbläsaren som medföljer Tableau Prep eller använda standardwebbläsaren för din dator.Mer information finns i [Publicera ett flöde i Tableau Server eller Tableau Cloud](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm#before-you-publish).
- Från och med version 2026.3 överför Tableau Prep så mycket bearbetningsarbete som möjligt direkt till källdatabasmotorn i stället för att köra det på din lokala dator eller i Tableau Server med hjälp av Hyper, om du har aktiverat inställningarna för flödesoptimering för antingen Aktivera alla optimeringsfunktioner eller Tillåt federerade tabeller inom samma databasanslutning.Mer information finns i [Optimera flödesprestanda](https://help.tableau.com/current/prep/sv-se/prep_optimize_performance.htm).
    
    - **Låt dessa alternativ vara aktiverade när**: du arbetar med stora, indexerade databastabeller och vill att Tableau Prep ska utnyttja databasens inbyggda indexering och beräkningskapacitet för att minimera lokal minnesanvändning och nätverksöverföring.
    - **Växla till Anpassa eller inaktivera när**:
        
        - Databasfrågorna överskrider tidsgränsen eller du råkar ut för fel på grund av serveröverbelastning.
        - Du får oväntade kopplingsresultat eller sorteringsrelaterade fel i strängfält.
        - Databasdrivrutinen har problem med komplexa genererade SQL-underfrågor.

Ansluta till molndatakällor via Tableau Server eller Tableau Cloud

Du kan ansluta till molndatakällor i Tableau Prep precis som i Tableau Desktop, men om du planerar att publicera flöden som ansluter till molndatakällor och köra dem efter ett schema på din server måste du konfigurera dina inloggningsuppgifter i Tableau Server eller Tableau Cloud.

Du konfigurerar dina inloggningsuppgifter på fliken Inställningar på sidan Mina kontoinställningar och ansluter till din molnkopplingsingång med samma inloggningsuppgifter.

#### Tableau Prep Builder

När du publicerar flödet klickar du på Redigera i dialogrutan Publicera för att redigera anslutningen. I listrutan Autentisering väljer du sedan Bädda in <dina inloggningsuppgifter>.

Du kan också lägga till inloggningsuppgifter direkt från dialogrutan Publicera (Tableau Prep Builder version 2020.1.1 och senare) när du publicerar ditt flöde och sedan automatiskt bädda in dem i flödet när du publicerar.Mer information finns i [Publicera ett flöde från Tableau Prep Builder](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm#Publish).

Om du inte har sparade inloggningsuppgifter konfigurerade och väljer Fråga användare i listrutan Autentisering måste du redigera anslutningen och ange dina inloggningsuppgifter på fliken Anslutningar i Tableau Server eller Tableau Cloud efter att du publicerat flödet, annars kommer flödet att misslyckas när du kör det.

#### Tableau Prep på webben

I webbredigering kan du bädda in inloggningsuppgifter från den övre menyn under Arkiv > Inloggningsuppgifter för anslutning.Mer information finns i [Publicera flöden](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm#publishing-flows) i Tableau Server-hjälpen.

![Menyn Arkiv som visar undermenyn Inloggningsuppgifter för anslutning och alternativet Bädda in i publicerat flöde för att bädda in inloggningsuppgifterna för dataanslutningen i ett flöde när det publiceras.](/tableau/current/sv-se/prep/sv-se/Img/prep_embed_credentials.png)

I Tableau Prep Builder version 2019.4.1 har följande molnkopplingar lagts till och är också tillgängliga när du skapar eller redigerar flöden på webben:

- Box
- DropBox
- Google Drive
- OneDrive

Mer information om hur du ansluter till dina data med hjälp av de här kopplingarna finns i det [kopplingsspecifika](https://help.tableau.com/current/pro/desktop/sv-se/exampleconnections_overview.htm) hjälpavsnittet i Tableau Desktop\-hjälpen.

Ansluta till Salesforce-data

_Stöds i Tableau Prep Builder version 2020.2.1 och senare och vid flödesförfattande på webben från och med version 2020.4 av Tableau Server och Tableau Cloud._

Tableau Prep Builder stöder anslutning till data med hjälp av Salesforce-kopplingen, precis som Tableau Desktop, men med några skillnader.

- Tableau Prep Builder stöder alla kopplingstyper du vill utföra.
- Anpassad SQL kan skapas i Tableau Prep Builder 2022.1.1 eller senare.Flöden som använder anpassad SQL kan köras och befintliga steg kan redigeras i 2020.2.1 eller senare.
- Det finns för närvarande inte stöd för att använda en standardanslutning för att skapa en egen anpassad anslutning.
- Du kan inte ändra standardnamnet på datakällan till något unikt eller anpassat.
- Om du planerar att publicera flöden på Tableau Server och vill använda sparade inloggningsuppgifter måste platsadministratören konfigurera Tableau Server med ett OAuth-klient-ID och en -hemlighet på kopplingen.Mer information finns i [Ändra Salesforce.com OAuth till sparade inloggningsuppgifter](https://help.tableau.com/current/server/sv-se/config_oauth_sfdc.htm) i Tableau Server-hjälpen.
- För att köra inkrementell uppdatering på flödesindata som använder Salesforce-kopplingen måste du använda Tableau Prep Builder version 2021.1.2 eller senare.Mer information om hur du använder inkrementell uppdatering finns i [Uppdatera flödesdata med inkrementell uppdatering](https://help.tableau.com/current/prep/sv-se/prep_incremental_refresh.htm).

Tableau Prep importerar data genom att skapa ett extrakt.För närvarande stöds endast extrakt för Salesforce.Det kan ta lite tid att ladda det initiala extraktet beroende på mängden data som ingår.Du kommer att se en timer i inmatningssteget medan data laddas.

Allmän information om hur du använder Salesforce-kopplingen finns i avsnittet om [Salesforce](https://help.tableau.com/current/pro/desktop/sv-se/examples_salesforce.htm) i hjälpen för Tableau Desktop och Webbredigering.

Ansluta till Salesforce Data Cloud

Du kan ansluta till data som använder Salesforce Data Cloud med hjälp av Salesforce Data Cloud-kopplingen (som släpptes i Tableau Cloud från oktober 2023).Mer information finns i [Ansluta Tableau Cloud-webbredigering till Salesforce Data Cloud](https://help.tableau.com/current/online/sv-se/config_oauth_sfdc_cdp_online.htm).

Använd Salesforce Data Cloud-kopplingen för att ansluta till Salesforce Data Cloud-data.Salesforce Data Cloud-kopplingen identifierar datautrymmen, har tydligare objektetiketter och drivs av accelererade frågor.

1. Välj Salesforce Data Cloud i listan över serverkopplingar som kan hittas i rutan Anslutningar.
2. Klicka på Logga in i dialogrutan Salesforce Data Cloud.
3. Logga in på Salesforce med användarnamnet och lösenordet.
4. Välj Allow (Tillåt).
5. Stäng webbläsarfönstret.
6. I Tableau Prep väljer du ett datautrymme för att visa tabeller.
7. Välj en tabell.

Ansluta till Google BigQuery-data

Tableau Prep Builder stöder anslutning till data med Google BigQuery, precis som Tableau Desktop.

Du måste konfigurera inloggningsuppgifter för att Tableau Prep ska kunna kommunicera med Google BigQuery.Om du planerar att publicera flöden till Tableau Server eller Tableau Cloud måste OAuth-anslutningar konfigureras även för de programmen.

**Obs!** Tableau Prep har för närvarande inte stöd för att använda Google BigQuery-anpassningsattribut.

- [Konfigurera OAuth för Google](https://help.tableau.com/current/server/sv-se/config_oauth_google.htm) – Konfigurera OAuth-anslutningar för Tableau Server.
- [OAuth-anslutningar](https://help.tableau.com/current/online/sv-se/protected_auth.htm) – Konfigurera OAuth-anslutningar för Tableau Cloud.

#### Konfigurera SSL för att ansluta till Google BigQuery (endast MacOS)

Om du använder Tableau Prep Builder på Mac och använder en proxy för att ansluta till BigQuery kan du behöva ändra SSL-konfigurationen för att ansluta till Google BigQuery

**Obs!** Inga extra steg krävs för Windows-användare.

Gör så här för att konfigurera SSL för OAuth-anslutningar till Google BigQuery:

1. Exportera SSL-certifikatet för din proxy till en fil, exempelvis proxy.cer.Du hittar certifikatet i `Applications > Utilities > Keychain Access >System > Certificates (under Category)`.
2. Ta reda på vilken version av java du använder för att köra Tableau Prep Builder.Till exempel: `/Applications/Tableau Prep Builder 2020.4.app/Plugins/jre/lib/security/cacerts`
3. Öppna kommandotolken i Terminal och kör följande kommando för din Tableau Prep Builder-version:
    
    **Obs!** Kommandot keytool måste köras från katalogen som innehåller den version av java som du använder för att köra Tableau Prep Builder.Du kan behöva ändra katalog innan du kör det här kommandot.Till exempel `cd /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.1.1/Plugins/jre/bin`.Kör sedan kommandot keytool.
    
    `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder <version>/Plugins/jre/lib/security/cacerts -storepass changeit`
    
    **Exempel**: `keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`

Om du får meddelandet FileNotFoundException (Åtkomst nekad) när du kör kommandot keytool ska du prova att köra kommandot med förhöjda behörigheter.Till exempel: `sudo keytool –import –trustcacerts –file /Users/tableau_user/Desktop/SSL.cer -keystore Tableau Prep Builder 2020.4.1/Plugins/jre/lib/security/cacerts -storepass changeit`.

#### Ställa in och hantera dina Google BigQuery-inloggningsuppgifter

De inloggningsuppgifter som du använder för att ansluta till Google BigQuery i inmatningssteget måste matcha de inloggningsuppgifter som är inställda på fliken Inställningar på sidan Mina kontoinställningar för Google BigQuery i Tableau Server eller Tableau Cloud.

Om du väljer olika inloggningsuppgifter eller inga inloggningsuppgifter i dina autentiseringsinställningar när du publicerar ditt flöde så misslyckas flödet med ett autentiseringsfel tills du redigerar anslutningen för flödet i Tableau Server eller Tableau Cloud.

Gör så här för att redigera dina inloggningsuppgifter:

1. Klicka på Fler åtgärder![Menyn Fler alternativ, som representeras av tre punkter.](/tableau/current/sv-se/prep/sv-se/Img/prep_moreoptions_icon.png) på fliken Anslutningar på Google BigQuery-anslutningen i Tableau Server eller Tableau Cloud.
2. Välj Redigera anslutning.
3. Välj de sparade inloggningsuppgifterna som är inställda på fliken Inställningar på sidan Mina kontoinställningar.

#### Logga in med tjänstekonto (JSON)-fil

_Stöds i Tableau Prep Builder version 2021.3.1 och senare.Åtkomst till tjänstekontot är inte tillgängligt när du redigerar flöden på webben_.

1. Lägg till ett tjänstekonto som en sparad inloggningsuppgift.Mer information finns i [Ändra Google OAuth till sparade inloggningsuppgifter](https://help.tableau.com/current/server/sv-se/config_oauth_google.htm).
2. Logga in på Google BigQuery med din e-postadress eller ditt telefonnummer och välj sedan Nästa.
3. Välj Logga in med tjänstekonto (JSON)-fil under Autentisering.
4. Ange filsökvägen eller använd knappen Bläddra för att söka efter den.
5. Klicka på Logga in.
6. Ange ditt lösenord för att fortsätta.
7. Välj Godkänn för att bevilja Tableau åtkomst till dina Google BigQuery-data.Du uppmanas att stänga webbläsaren.

#### Logga in med OAuth

_Stöds i Tableau Prep Builder version 2020.2.1 och senare och vid flödesförfattande på webben från och med version 2020.4 av Tableau Server och Tableau Cloud._

1. Logga in på Google BigQuery med din e-postadress eller ditt telefonnummer och välj sedan Nästa.
2. Välj Logga in med OAuth under Autentisering.
3. Klicka på Logga in.
4. Ange ditt lösenord för att fortsätta.
5. Välj Godkänn för att bevilja Tableau åtkomst till dina Google BigQuery-data.Du uppmanas att stänga webbläsaren.

Mer information om hur du ställer in och hanterar dina inloggningsuppgifter finns i följande ämnen:

[Hantera dina kontoinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm) i hjälpen för Tableau Desktop och Webbredigering.

[Publicera ett flöde från Tableau Prep Builder](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm#Publish) för information om hur du ställer in autentiseringsalternativ när ett flöde publiceras.

[Visa och åtgärda fel](https://help.tableau.com/current/server/sv-se/prep_conductor_monitor_flow.htm#view-and-resolve-errors) för information om hur du löser anslutningsfel i Tableau Server eller Tableau Cloud.

Ansluta till Snowflake

_Stöds i Tableau Prep Builder och Tableau Cloud från och med version 2026.3.1._

Tableau Prep har stöd för anslutning till Snowflake-instanser i privata nätverk eller Snowflake-instanser som använder Private Link.När du kör Prep-flöden i Tableau Cloud dirigeras frågor säkert via Tableau Bridge-klientpoolen i stället för via internet.

#### Förutsättningar

1. Se till att Tableau Bridge-klienten har konfigurerats för att använda en Bridge-klientpool (inte standardpoolen) i Tableau Cloud under Inställningar > Bridge.
2. Lägg till Snowflake-serverns adress (till exempel: privatelink.snowflakecomputing.com) i Godkännandelista över privata nätverk för den namngivna Tableau Bridge-klientpoolen.

Mer information finns i [Konfigurera pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).

#### Ansluta och publicera

1. I Tableau Prep Builder loggar du in på Tableau Cloud (Server > Logga in).
2. I rutan Anslutningar väljer du Snowflake.Ange sedan dina inloggningsuppgifter för servern samt välj databas och schema.
3. Bygg flödet och välj sedan Publicerad datakälla vid Spara utdata till i utmatningssteget.
4. Välj Server > Publicera flöde på den översta menyn.
5. I dialogrutan Publicera flöde väljer du Redigera i delen Anslutningar.
6. Markera kryssrutan Direktanslutning, bädda in dina inloggningsuppgifter och publicera flödet.
7. Öppna flödet i Tableau Cloud och kör det sedan.

Ansluta till SAP HANA-data

_Stöds i Tableau Prep Builder version 2019.2.1 och senare och vid flödesförfattande på webben från och med version 2020.4 av Tableau Server och Tableau Cloud._

Tableau Prep Builder, Tableau Server och Tableau Cloud har stöd för anslutning till data med hjälp av SAP HANA precis som Tableau Desktop, men med några skillnader.

Anslut till databasen på samma sätt som du skulle göra i Tableau Desktop.Mer information finns i [SAP HANA](https://help.tableau.com/current/pro/desktop/sv-se/examples_saphana.htm).När du har anslutit och sökt efter din tabell drar du tabellen till arbetsytan för att börja bygga ditt flöde.

**Obs**! Den här kopplingen kräver Tableau Server version 2019.2 eller senare för att kunna köra flödet på ett schema.Om du använder en tidigare serverversion kan du uppdatera dina flödesdata med kommandoradsgränssnittet.Mer information om hur du kör flöden från kommandoraden finns i [Uppdatera flödesutdatafiler från kommandoraden](https://help.tableau.com/current/prep/sv-se/prep_run_commandline.htm).Mer information om versionskompatibilitet finns i [Versionskompatibilitet med Tableau Prep](https://help.tableau.com/current/prep/sv-se/prep_conductor_compatibility.htm).

- Om SAP HANA-databasen inkluderar variabler och parametrar måste du ange dessa data i avsnittet Variabler och parametrar på fliken Inställningar i inmatningssteget för att ställa in de här värdena.För äldre versioner av Tableau Prep (2026.1 och tidigare) går du till fliken Variabler och parametrar i inmatningssteget.
- Anslutning till SAP HANA-datakällor som använder variabel- och parametervärden stöds bara för livedatakällor.Det här alternativet stöds inte för publicerade SAP HANA-datakällor.
- Från och med Tableau Cloud version 2026.2 kan du ansluta till lokala SAP HANA-datakällor som inkluderar variabler och parametrar via Tableau Bridge.
- Från och med Tableau Prep Builder version 2019.2.2 och på webben från och med version 2020.4.1 kan du använda inledande SQL för att skicka frågor till anslutningen.Om du har flera värden för en variabel kan du välja det värde du behöver i en listruta.

**Ange variabler och parametrar**

1. Anslut till SAP HANA-datakällan.
2. Välj de variabler och operander som du vill använda på fliken Inställningar i rutan Indata.
    
    ![SAP HANA-indata för parametrar och variabler](/tableau/current/sv-se/prep/sv-se/Img/prep_SAPHANA_262.png)
    
    I tidigare versioner (2026.1 och tidigare) väljer du fliken Variabler och parametrar och väljer sedan de variabler och operander som du vill använda.
    
    ![Om du har flera värden för en variabel kan du välja det värde du behöver i en listruta.](/tableau/current/sv-se/prep/sv-se/Img/prep_SAPHANA.png)
3. Välj i en lista med förinställda värden eller ange anpassade värden för att skicka frågor till databasen och returnera de värden du behöver eller lägg till ytterligare variabler.Om du vill lägga till variabler klickar du på plusknappen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) i avsnittet Variabler. Välj sedan en variabel och operand och ange ett anpassat värde.
    
    ![Lägg till ytterligare värden genom att klicka på plusknappen i avsnittet Variabler, välj en variabel och operand och ange sedan ett anpassat värde.](/tableau/current/sv-se/prep/sv-se/Img/prep_SAPHANA2.png)

Ansluta till spatiala filer och databaser

_Stöds i Tableau Prep Builder version 2020.4.1 och senare och vid flödesförfattande på webben från och med version 2020.4 av Tableau Server och Tableau Cloud._

Du kan ansluta till spatiala filer och spatiala datakällor i Tableau Prep Builder eller när du skapar eller redigerar flöden på webben.

**Obs!** Det går för närvarande inte att använda .shp-filtyper på webben.Om du behöver ansluta till filer av den typen kan du ansluter du till filen i Tableau Prep Builder och sedan publicera flödet till servern.

Tableau Prep stöder följande anslutningstyper:

- Spatiala filformat
    - Tableau Prep Builder: Esri-shapefilsdata, Esri File Geodatabases, KML, TopoJSON, GeoJSON, extrakt, MapInfo MID/MIF, TAB-filer och zippade shapefilsdata.
    - Tableau Server och Tableau Cloud: Zippade shapefilsdata, KML, TopoJSON, GeoJSON, Esri-filgeodatabaser och extrakt.
- Spatiala databaser (Amazon Redshift, Microsoft SQL Server, Oracle och PostgreSQL).

Från och med version 2026.1 kan du skapa beräknade fält med hjälp av spatiala funktioner och koppla spatiala data under steget Koppla med hjälp av operatorn Korsningar .Mer information finns i [Skapa spatiala beräkningar och kopplingar](https://help.tableau.com/current/prep/sv-se/prep_spatial_calculations_and_joins.htm).

Du kan också kombinera spatiala tabeller med icke-spatiala tabeller med hjälp av en standardkoppling och mata ut spatiala data till en extraktfil (.hyper-fil).För närvarande stöds inte visualisering av spatiala data i Tableau Prep-kartvyer.

#### Rensningsåtgärder som stöds

När du arbetar med spatialfilsdata stöds inte vissa rensningsåtgärder.Endast följande rensningsåtgärder är tillgängliga i Tableau Prep när du arbetar med formfilsdata.

- Filter: Endast för att ta bort null-värden eller okända värden
- Byt namn på fält
- Duplicera fält
- Behåll endast fält
- Ta bort fält
- Skapa beräknat fält

#### Innan du ansluter

Innan du ansluter till spatiala filer behöver du se till att följande filer finns i samma katalog:

- **Esri-formfil**: Mappen måste innehålla .shp-, .shx-, .dbf- och .prj-filer samt .zip-filer för Esri-shapefilsdata.
- **Esri-filgeodatabaser**: Mappen måste innehålla filgeodatabasens .gdb eller .zip-filen för filgeodatabasens .gdb.
- **KML-filer**: Mappen måste innehålla .kml-filen.(Inga andra filer krävs.)
- **GeoJSON-filer**: Mappen måste innehålla .geojson-filen. (Inga andra filer krävs.)
- **TopoJSON-filer**: Mappen måste innehålla .json- eller .topojson-filen.(Inga andra filer krävs.)

#### Ansluta till spatialfiler

1. Gör något av följande:
    
    - Öppna Tableau Prep Builder och klicka på knappen Lägg till anslutning![En knapp för att lägga till en dataanslutning.](/tableau/current/sv-se/prep/sv-se/Img/prep_addconnection.png).
    - Öppna Tableau Server eller Tableau Cloud.Klicka på Nytt > Flöde på menyn Utforska.
2. I listan över kopplingar väljer du Spatial fil.
    
    Spatiala fält tilldelas den spatiala datatypen och kan inte ändras.Om fälten kommer från en spatial fil tilldelas fältet standardfältnamnet ”Geometri”.Om fälten kommer från en spatial databas visas databasens fältnamn.Om Tableau inte kan avgöra datatypen visas fältet som ”Null”.
    
    ![Tableau Prep med spatiala data.](/tableau/current/sv-se/prep/sv-se/Img/prep_spatial.png)

Ansluta med hjälp av ODBC

_Stöds i Tableau Prep Builder version 2019.2.2 och senare.Den här kopplingstypen stöds ännu inte när du redigerar flöden på webben._

Om du behöver ansluta till datakällor som inte listas i rutan Anslutningar kan du ansluta till valfri datakälla med hjälp av kopplingen Andra databaser (ODBC) som stöder SQL-standarden och implementerar ODBC-API:et.Att ansluta till data med kopplingen till Andra databaser (ODBC) fungerar på ungefär samma sätt som i Tableau Desktop, men det finns några skillnader:

- Du kan bara ansluta med alternativet DSN (datakällsnamn).
- Om du vill publicera och köra ett flöde i Tableau Server måste servern konfigureras med hjälp av ett matchande DSN.
    
    **Obs!** Det finns för närvarande inget stöd för att köra flöden från kommandoraden som innehåller kopplingen Andra databaser (ODBC).
- Det finns en enda anslutningsfunktion för både Windows och MacOS.Frågor om anslutningsattribut för ODBC-drivrutiner (Windows) stöds inte.
- Endast 64-bitars drivrutiner stöds av Tableau Prep Builder.

#### Innan du ansluter

För att ansluta till dina data med hjälp av kopplingen Andra databaser (ODBC) måste du installera databasdrivrutinen och ställa in och konfigurera ditt DSN (datakällsnamn).För att kunna publicera och köra flödet på Tableau Server måste servern ha konfigurerats med ett matchande DSN.

> [!IMPORTANT]
> 
> **Viktigt**: Tableau Prep Builder har bara stöd för 64-bitars drivrutiner.Om du redan har en 32-bitars drivrutin installerad och konfigurerad kan du behöva avinstallera den och sedan installera 64-bitarsversionen om drivrutinen inte tillåter att båda versionerna är installerade samtidigt.

1. Skapa ett DSN med hjälp av antingen Administratören för ODBC-datakälla (64-bitars) (Windows) eller med hjälp av ett ODBC-hanterarverktyg (MacOS).
    
    Om du inte har verktyget installerat på din Mac kan du ladda ner ett från till exempel [www.odbcmanager.net](http://www.odbcmanager.net/) eller redigera filen odbc.ini manuellt.
2. I Administratören för ODBC-datakälla (64-bitars) (Windows) eller ODBC-hanterarverktyget (MacOS) lägger du till en ny datakälla och väljer sedan drivrutinen för datakällan. Klicka sedan på Slutför.
    
    ![En lista över drivrutiner för att ställa in en ny datakälla i Tableau Prep.](/tableau/current/sv-se/prep/sv-se/Img/prep_odbc_driver_setup.png)
3. I dialogrutan Ställ in ODBC-drivrutin anger du konfigurationsinformation som servernamn, port, användarnamn och lösenord.Klicka på Testa (om dialogrutan har det alternativet) för att verifiera att anslutningen är korrekt inställd och spara sedan konfigurationen.
    
    **Obs**! Tableau Prep Builder har inte stöd för att fråga om anslutningsattribut, så du måste ställa in den här informationen när du konfigurerar DNS.
    
    Det här exemplet visar konfigurationsdialogen för en MySQL-koppling.
    
    ![Konfigurationsfönster för datakällan till en MySWL Connector-koppling.](/tableau/current/sv-se/prep/sv-se/Img/prep_odbc_driver_setup2.png)

#### Ansluta med hjälp av Andra databaser (ODBC)

1. Öppna Tableau Prep Builder och klicka på knappen Lägg till anslutning![En knapp för att lägga till en dataanslutning.](/tableau/current/sv-se/prep/sv-se/Img/prep_addconnection.png).
2. Välj Andra databaser (ODBC) i listan över kopplingar.
3. I dialogrutan Andra databaser (ODBC) väljer du ett DSN från listrutan och anger användarnamn och lösenord.Klicka sedan på Logga in.
    
    ![Ett inloggningsfönster för andra databaser.](/tableau/current/sv-se/prep/sv-se/Img/prep_ODBC_signin.png)
4. I rutan Anslutningar väljer du din databas i listrutan.
    
    ![En lista över Tableau Prep-anslutningar till andra databaser.](/tableau/current/sv-se/prep/sv-se/Img/prep_ODBC_connection.png)

Ansluta till Microsoft Excel-data och rensa med datatolken

_Stöds endast för direkta Microsoft Excel-anslutningar.Datatolken är för närvarande inte tillgänglig för Excel-filer som lagras i molnenheter._

**Obs!** Det finns inget stöd för att köra Tableau Prep Conductor-flöden som ansluter till platta filer via Bridge.För att försäkra dig om att uppdateringar av Prep Conductor-flöden lyckas flyttar du den platta filen till en plats som är direkt tillgänglig för Tableau Cloud (till exempel Google Drive, Box eller Dropbox)

När du arbetar med Microsoft Excel-filer kan du använda datatolken för att upptäcka undertabeller i dina data samt ta bort okänd information för att förbereda dina data för analys.När du aktiverar datatolken upptäcker den de här undertabellerna och listar dem som nya tabeller i avsnittet Tabeller i rutan Anslutningar.Du kan sedan dra dem till rutan Flöde.

Om du stänger av datatolken tas de här tabellerna bort från rutan Anslutningar.Om de här tabellerna redan används i flödet resulterar detta i flödesfel från de data som saknas.

**Obs!** För närvarande upptäcker datatolken bara undertabeller i dina Excel-kalkylblad och har inte stöd för att specificera startraden för textfiler och kalkylblad.Dessutom ingår inte tabeller som datatolken har upptäckt i sökresultaten för föreningen med jokertecken.

Exemplet nedan visar resultatet av att använda datatolken på ett Excel-kalkylblad i rutan Anslutningar.Datatolken upptäckte två extra undertabeller.

<table><tbody><tr><th>Före datatolken</th><th>Efter datatolken</th></tr><tr><td><img src="https://help.tableau.com/current/prep/sv-se/Img/prep_DIbefore.png" alt="Kryssrutan Använd datatolken i rutan Anslutningar i Tableau Prep."></td><td><img src="https://help.tableau.com/current/prep/sv-se/Img/prep_DIafter.png" alt="Datatolkens resultat visas i avsnittet Tabeller i rutan Anslutningar i Tableau Prep, med en lista över hittade undertabeller."></td></tr></tbody></table>

Gör så här för att använda datatolken:

1. Välj Anslut till data och sedan Microsoft Excel.
2. Välj din fil och klicka på Öppna.
3. Markera kryssrutan Använd datatolken.
4. Dra den nya tabellen till rutan **Flöde** för att inkludera den i flödet.Om du vill ta bort den gamla tabellen högerklickar du på inmatningssteget för den gamla tabellen och väljer Ta bort.

## Ansluta med hjälp av anpassade kopplingar

Om Tableau Prep inte tillhandahåller en inbyggd koppling för dina ODBC- och JDBC-baserade data kan du använda en anpassad koppling.Du kan:

- Använda en koppling från en av våra partner.Se [Använda kopplingar som utvecklats av våra partner](#partner_connect) för mer information om kopplingar i Exchange.
- Använda en anpassad koppling byggd med Tableau Connector SDK.Connector SDK tillhandahåller verktyg för att bygga en anpassad koppling för ODBC- eller JDBC-baserade data.Mer information finns i [Kopplingar byggda med Tableau Connector SDK](https://help.tableau.com/current/pro/desktop/sv-se/examples_connector_sdk.htm) i Tableau Desktop\-hjälpen.

Anpassade kopplingar för ODBC- och JDBC-baserade data stöds i Tableau Prep Builder version 2020.4.1 och senare.

Mer information för anslutningsutvecklare finns i [Run Your Connector](https://tableau.github.io/connector-plugin-sdk/docs/run-taco) (Kör din anslutning) (på engelska).

Vissa anpassade kopplingar kräver att en ytterligare drivrutin installeras.Följ anvisningarna för att ladda ner och installera den nödvändiga drivrutinen om du blir ombedd att göra det under anslutningsprocessen.Anpassad koppling kan för närvarande inte användas med Tableau Cloud.

#### Använda kopplingar som utvecklats av våra partner

Kopplingar som utvecklats av våra partner eller andra typer av anpassade kopplingar finns i rutan Anslut.De här kopplingarna finns under Ytterligare anslutningar, och du hittar dem också på sidan med [kopplingar i Tableau Exchange](https://extensiongallery.tableau.com/connectors).

1. Klicka på Anslutningar i den vänstra rutan.
2. Klicka på den koppling som ska användas i sektionen Ytterligare anslutningar på rutan Anslut.
3. Klicka på Installera och starta om Tableau.
    
    När kopplingen är installerad visas den i sektionen **Till en server** i rutan Anslut.

**Obs!** Om det visas en varning om att kopplingarna inte kan läsas in ska den .taco-fil som behövs installeras från sidan [Kopplingar i Tableau Exchange](https://extensiongallery.tableau.com/connectors).Besök [Tableau Exchange](https://extensiongallery.tableau.com/connectors) om du uppmanas att installera drivrutinerna. Där finns anvisningar för nedladdning av drivrutiner och platser.

## Ansluta till publicerade datakällor

Publicerade datakällor är sådana som du kan dela med andra.När du vill göra en datakälla tillgänglig för andra användare kan du publicera den från Tableau Prep Builder (version 2019.3.1 och senare) till Tableau Server eller Tableau Cloud, eller som utdata från ditt flöde.

Du kan använda en publicerad datakälla som indatakälla för ditt flöde, oavsett om du arbetar i Tableau Prep Builder eller på webben.

**Obs!** När du publicerar ett flöde som innehåller en publicerad datakälla som indata tilldelas utgivaren som standardflödesägare.När flödet körs använder det flödesägaren för Kör som\-kontot.Mer information om Kör som-kontot finns i [Kör som-tjänstekonto](https://help.tableau.com/current/server/sv-se/runas.htm).Endast plats- eller serveradministratören kan ändra flödesägaren i Tableau Server eller Tableau Cloud och endast till sig själv.

Tableau Prep Builder har stöd för:

- Publicerade datakällor med användarfilter eller funktioner från och med Tableau Prep Builder version 2021.1.3.
- Anslutningar till en enda server och plats.Du kan inte logga in på en annan server med samma plats eller på samma server med en annan plats.Du måste använda samma server- eller platsanslutning för att göra följande:
    
    - Ansluta till den publicerade datakällan.
    - Publicera flödesutdata till Tableau Server eller Tableau Cloud.
    - Schemalägga att flödet körs på Tableau Server eller Tableau Cloud.
    
    Om flödet använder publicerade datakällor och du loggar ut från servern bryter detta flödesanslutningen.Flödet kommer att vara i ett felläge och du kommer inte att kunna se data från den publicerade datakällan i rutan Profil eller datarutnätet.

**Obs!** Tableau Prep Builder har inte stöd för publicerade datakällor med flerdimensionella (kub-) data, flera serveranslutningar eller publicerade datakällor med relaterade tabeller.

Tableau Server och Tableau Cloud har stöd för:

- Publicerade datakällor med användarfilter eller funktioner från och med Tableau Server och Tableau Cloud version 2021.2.
- Skapa eller redigera ett flöde på webben med hjälp av en publicerad datakälla (Tableau Server eller Tableau Cloud version 2020.4 och senare)
- Ansluta till publicerade datakällor (Tableau Server och Tableau Cloud version 2019.3 och senare)
    
    **Obs!** Tidigare versioner av Tableau Server kanske inte har stöd för alla funktioner i den publicerade datakällan.

#### Om inloggningsuppgifter och behörigheter:

- Du måste tilldelas en roll som Explorer eller högre på den serverplats där du är inloggad för att kunna ansluta till publicerade datakällor.Endast Creators kan skapa eller redigera flöden på webben.Mer information om platsroller finns i [Ställa in användares platsroller](https://help.tableau.com/current/server/sv-se/users_site_roles.htm) i Tableau Server-hjälpen.
- I Tableau Prep Builder godkänns åtkomst till datakällor baserat på identiteten för användaren som är inloggad på servern.Du ser bara de data som du har åtkomst till.
- Även i Prep-webbredigering (Tableau Server och Tableau Cloud) godkänns åtkomst till datakällor baserat på identiteten för användaren som är inloggad på servern.Du ser bara de data som du har åtkomst till.
    
    När du däremot kör flödet manuellt eller med hjälp av ett schema godkänns åtkomst till datakällor baserat på flödesägarens identitet.Den senaste användaren som publicerar ett flöde blir den nya flödesägaren.
- Plats- och serveradministratörer kan ändra flödesägaren, men bara till sig själva.
- Inloggningsuppgifter måste vara inbäddade för att kunna ansluta till den publicerade datakällan.
    
    **Tips:** Om inloggningsuppgifter inte är inbäddade för datakällan kan du uppdatera datakällan så att den inkluderar de inbäddade inloggningsuppgifterna.

### Använda publicerade datakällor i ditt flöde

Följ instruktionerna för din Tableau Prep-version för att ansluta till en publicerad datakälla och använda den i ditt flöde:

Tableau Prep Builder version 2020.2.2 och senare och på webben

Du kan ansluta till publicerade datakällor och mer som lagras på Tableau Server eller Tableau Cloud direkt från rutan Anslut.Om du har [Data Management](https://www.tableau.com/sv-se/products/add-ons/data-management) med Tableau Catalog aktiverat kan du också söka efter och ansluta till databaser och tabeller och visa eller filtrera efter metadata om datakällorna, såsom beskrivningar, datakvalitetsvarningar och certifieringar.

Mer information om Tableau Catalog finns i ”Om Tableau Catalog” i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).

1. Öppna Tableau Prep Builder och klicka på knappen Lägg till anslutning![En knapp för att lägga till en dataanslutning.](/tableau/current/sv-se/prep/sv-se/Img/prep_addconnection.png).
    
    Klicka på Skapa > Flöde på sidan Start vid webbredigering, eller klicka på Nytt > Flöde på sidan Utforska.Klicka sedan på Anslut till data.
2. Välj Tableau Server under Sök efter data i rutan Anslut.
    
    ![Tableau Prep-anslutning till Tableau Server.](/tableau/current/sv-se/prep/sv-se/Img/prep_SearchDataCatalog.png)
3. Logga in om du vill ansluta till servern eller platsen.
    
    Vid webbredigering öppnas dialogrutan Sök efter data för den server du är inloggad på.Från och med version 2025.3 kan du även ange önskad serverautentiseringsmetod (inbäddad webbläsare eller standardwebbläsare).Mer information finns i [Publicera ett flöde i Tableau Server eller Tableau Cloud](https://help.tableau.com/current/prep/sv-se/prep_conductor_publish_flow.htm#before-you-publish).
4. I dialogrutan Sök efter data söker du från en lista över tillgängliga publicerade datakällor.Använd filteralternativet för att filtrera efter anslutningstyp och certifierade datakällor.
5. Välj den datakälla du vill använda och klicka sedan på Anslut.
    
    Om du inte har behörighet att ansluta till en datakälla är raden och knappen Anslut gråmarkerade.
    
    **Obs!** Listrutan Innehållstyp visas inte om du inte har Data Management med Tableau Catalog aktiverat.Endast publicerade datakällor visas i listan.
    
    ![Rutan Sök efter data, med innehållstypen Datakällor vald.](/tableau/current/sv-se/prep/sv-se/Img/prep_SearchDataCatalog2.png)
6. Datakällan läggs till i rutan Flöde.I rutan Anslutningar kan du välja ytterligare datakällor eller använda sökalternativet för att hitta datakällan och dra den till rutan Flöde för att bygga ditt flöde.Fliken Tableau Server i rutan Indata visar information om den publicerade datakällan.
    
    ![Ett Tableau Prep-flöde som visar en lista över sökbara datakällor i rutan Anslutningar.](/tableau/current/sv-se/prep/sv-se/Img/prep_dai_metadata.png)
7. (Valfritt) Om du har Data Management med Tableau Catalog aktiverat använder du listrutan Innehållstyp för att söka efter databaser och tabeller.
    
    ![Rutan Sök efter data, med innehållstypen Datakällor vald.](/tableau/current/sv-se/prep/sv-se/Img/prep_SearchDataCatalog3.png)
    
    Du kan använda filteralternativet i det övre högra hörnet för att filtrera dina resultat efter anslutningstyp, datakvalitetsvarningar och certifieringar.
    
    ![Ett sökfält med filter för anslutningstyp, datakvalitetsvarningar och certifiering.](/tableau/current/sv-se/prep/sv-se/Img/prep_connectto_filter.png)

Tableau Prep Builder version 2020.2.1 och tidigare

1. Öppna Tableau Prep Builder och klicka på knappen Lägg till anslutning![En knapp för att lägga till en dataanslutning.](/tableau/current/sv-se/prep/sv-se/Img/prep_addconnection.png).
2. I listan över kopplingar väljer du Tableau Server.
    
    ![Rutan för Tableau Prep-anslutning, med Tableau Server-anslutningen markerad.](/tableau/current/sv-se/prep/sv-se/Img/prep_connect_dai.png)
3. Logga in om du vill ansluta till servern eller platsen.
4. Välj din datakälla eller använd sökalternativet för att hitta datakällan och dra den till rutan Flöde för att starta ditt flöde.Fliken Tableau Server i rutan Indata visar information om den publicerade datakällan.
    
    ![Ett Tableau Prep-flöde som visar en lista över sökbara datakällor i rutan Anslutningar.](/tableau/current/sv-se/prep/sv-se/Img/prep_dai_metadata.png)

## Ansluta till virtuella anslutningar

_Stöds i Tableau Prep Builder version 2021.4.1 och senare och från och med version 2021.4 av Tableau Server och Tableau Cloud.Data Management krävs för att använda den här funktionen._

Du kan ansluta till data med hjälp av virtuella anslutningar för dina flöden.Virtuella anslutningar är en delbar resurs som ger en central åtkomstpunkt till data.

#### Överväganden när du ansluter till virtuella anslutningar:

- Inloggningsuppgifter för databasen är inbäddade i den virtuella anslutningen.Du behöver bara logga in på din server för att komma åt tabellerna i den virtuella anslutningen.
- Datapolicyer som tillämpar säkerhet på radnivå kan ingå i den virtuella anslutningen.Endast tabeller, fält och värden som du har åtkomst till visas när du arbetar med och kör dina flöden.
- Säkerhet på radnivå i virtuella anslutningar gäller inte flödesutdata.Alla användare med åtkomst till flödesutdata ser samma data.
- Anpassad SQL och inledande SQL stöds inte.
- Parametrar stöds inte.Mer information om hur du hanterar parametrar i ditt flöde finns i [Skapa och använd parametrar i flöden](https://help.tableau.com/current/prep/sv-se/prep_parameters.htm).

Mer information om virtuella anslutningar och datapolicyer finns i [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_vconn_overview.htm)\- eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm)\-hjälpen.

1. Öppna Tableau Prep Builder och klicka på knappen Lägg till anslutning![En knapp för att lägga till en dataanslutning.](/tableau/current/sv-se/prep/sv-se/Img/prep_addconnection.png).
    
    Klicka på Skapa > Flöde på sidan Start vid webbredigering, eller klicka på Nytt > Flöde på sidan Utforska.Klicka sedan på Anslut till data.
2. Välj Tableau Server under Sök efter data i rutan Anslut.
    
    ![Tableau Prep-anslutning till Tableau Server.](/tableau/current/sv-se/prep/sv-se/Img/prep_SearchDataCatalog.png)
3. Logga in om du vill ansluta till servern eller platsen.
    
    Vid webbredigering öppnas dialogrutan Sök efter data för den server du är inloggad på.
4. Klicka på Skriv alla.
    
    ![](/tableau/current/sv-se/prep/sv-se/Img/prep_search_vconn.png)
5. Välj Virtuella anslutningar.
    
    ![](/tableau/current/sv-se/prep/sv-se/Img/prep_select_vconn.png)
6. Välj den datakälla du vill använda och klicka sedan på Anslut.
7. Datakällan läggs till i rutan Flöde.I rutan Anslutningar kan du välja från listan över tabeller som ingår i den virtuella anslutningen och dra dem till rutan Flöde för att påbörja ditt flöde.
    
    ![Tableau Prep-tabeller och förhandsgranskning av data.](/tableau/current/sv-se/prep/sv-se/Img/prep_virtual_connections3.png)

**Obs!** Om du ser åtgärder för att Byta namn i rutan Ändringar när du ansluter till en virtuell anslutning ska du inte ta bort dem.De här åtgärderna skapas automatiskt i Tableau Prep för att mappa till och visa fältets användarvänliga namn.

## Ansluta till Tableau-dataextrakt

Du kan ansluta till ett dataextrakt som indata till ditt dataflöde.Extrakt är sparade delmängder av data som du kan skapa genom att använda filter och konfigurera andra begränsningar.Extrakt sparas som .hyper-filer.

Mer information om hur du använder extrakt med Tableau Prep Builder finns i [Spara och dela ditt arbete](https://help.tableau.com/current/prep/sv-se/prep_save_share.htm).

## Ansluta till data via Tableau Catalog

Om du har [Data Management](https://www.tableau.com/sv-se/products/add-ons/data-management) med Tableau Catalog aktiverat kan du även söka efter och ansluta till databaser, filer och tabeller som lagras på Tableau Server eller Tableau Cloud.

Mer information om Tableau Catalog finns i ”Om Tableau Catalog” i [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm)\- eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm)\-hjälpen.

## Andra anslutningsalternativ

När du ansluter kan du eventuellt även se följande alternativ beroende på vilken anslutning du väljer.

### Använda anpassad SQL för att ansluta till data

Om du vet exakt vilken information du behöver från en databas och förstår hur man skriver SQL-frågor kan du använda anpassade SQL-frågor för att ansluta till data precis som du kan i Tableau Desktop.Du kan använda anpassad SQL för att förena dina data över tabeller, omarbeta fält för att utföra korsdatabaskopplingar, omstrukturera eller minska storleken på dina data för analys och så vidare.

1. Anslut till din datakälla och välj en databas i rutan Anslutningar i fältet Databas.
2. Klicka på länken Anpassad SQL för att öppna fliken Anpassad SQL.
    
    ![Fliken Anpassad SQL i ett Tableau Prep-flödesinmatningssteg, där du kan ange en SQL-fråga för att ansluta till data.](/tableau/current/sv-se/prep/sv-se/Img/prep_custom_sql.png)
3. Skriv eller klistra in frågan i textrutan och klicka sedan på Kör för att köra frågan.
    
    ![Fliken Anpassad SQL i ett Tableau Prep-flödesinmatningssteg, med ett exempel på en SQL-fråga.](/tableau/current/sv-se/prep/sv-se/Img/prep_custom_SQL2.png)
4. Lägg till ett rensningssteg i rutan Flöde för att se till att endast relevanta fält från den anpassade SQL-frågan läggs till i flödet.

### Använda inledande SQL för att skicka frågor till dina anslutningar

_Stöds i Tableau Prep Builder version 2019.2.2 och senare och när du redigerar flöden på webben från och med version 2020.4.1_

Du kan ange ett inledande SQL-kommando som körs när en anslutning görs till en databas som har stöd för det.Om du exempelvis ansluter till Amazon Redshift kan du ange en SQL-sats om du vill tillämpa ett filter när du ansluter till databasen, precis som när du lägger till filter i steget Indata.SQL-kommandot tillämpas innan dataurval samlas och läses in i Tableau Prep.

Från och med Tableau Prep Builder (version 2020.1.3) och på webben kan du också inkludera parametrar för att skicka data om programnamn, version och flödesnamn för att inkludera spårningsdata när du skickar frågor till din datakälla.

### Köra inledande SQL

Gör något av följande för att uppdatera dina data och köra inledande SQL-kommandot:

- Ändra inledande SQL-kommandot och uppdatera inmatningssteget genom att återupprätta anslutningen.
- Kör flödet.Inledande SQL-kommandot körs innan alla data bearbetas.
- Kör flödet på Tableau Server eller Tableau Cloud.Inledande SQL körs varje gång flödet körs som en del av datainläsningen

**Obs!**[Data Management](https://www.tableau.com/sv-se/products/add-ons/data-management) krävs för att köra flödet enligt ett schema på Tableau Server eller Tableau Cloud.Mer information om Data Management finns i [Om Data Management](https://help.tableau.com/current/server/sv-se/dm_overview.htm).

![Ett formulär för att ansluta till Amazon Redshift.](/tableau/current/sv-se/prep/sv-se/Img/prep_initialSQL.png)

1. I rutan Anslutningar väljer du en koppling i listan som stöder inledande SQL.
2. Klicka på länken Visa inledande SQL för att expandera dialogrutan och ange dina SQL-satser.

### Inkludera parametrar i din inledande SQL-sats

_Stöds i Tableau Prep Builder version 2020.1.3 och senare och när du redigerar flöden på webben från och med version 2020.4.1._

Du kan skicka följande parametrar till din datakälla för att lägga till ytterligare information om ditt Tableau Prep-program, din version och ditt flödesnamn.Parametrarna TableauServerUser och TableauServerUserFull stöds för närvarande inte.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><th>Parameter</th><th>Beskrivning</th><th>Returnerat värde</th></tr><tr><td>TableauApp</td><td>Programmet som används för att komma åt din datakälla.</td><td><p>Prep Builder</p><p>Prep Conductor</p></td></tr><tr><td>TableauVersion</td><td>Programmets versionsnummer.</td><td><p><span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span>: Returnerar den exakta versionen.Till exempel 2020.4.1</p><p>Tableau Prep Conductor: Returnerar huvudserverversionen där Tableau Prep Conductor är aktiverat.Till exempel 2020.4</p></td></tr><tr><td>FlowName</td><td>Namnet på .tfl-filen i <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span></td><td>Exempel: Entertainment Data_Cleaned</td></tr></tbody></table>

## Andra artiklar i det här avsnittet