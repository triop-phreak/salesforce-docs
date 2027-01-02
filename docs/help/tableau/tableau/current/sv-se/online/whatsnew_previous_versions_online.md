---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1dcf5d95af713229a32110e4d1543b881e2b7fe71ec3a40531bf2c78e6c0d03a
title: Funktioner som introducerats i tidigare versioner av Tableau Cloud
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/whatsnew_previous_versions_online.md
canonical_url: https://help.tableau.com/current/online/sv-se/whatsnew_previous_versions_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3645ad3d3930d4f13e93bf7b4981809ceda7cef7466f1537c7bd0450701c8bb4
description: Browse features introduced in previous versions of Tableau Cloud.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Funktioner som introducerats i tidigare versioner av Tableau Cloud

> [!TIP]
> 
> För att se de senaste Tableau Cloud\-tilläggen sedan juni 2022 ska du använda Tableau Release Navigator i [Tableau Cloud-versionsinformation](https://help.tableau.com/current/online/sv-se/whatsnew_online.htm).

Bläddra igenom sammanfattningar av funktioner i tidigare versioner.

[All Tableau Cloud-versionsinformation](https://www.tableau.com/sv-se/support/releases/online "All Tableau Cloud-versionsinformation") | [Alla kända problem](https://issues.salesforce.com/ "Alla kända problem")

## Lades till i tidigare versioner

Tillagt i juni 2022

### Tillhandahåll Azure Active Directory till användare och grupper

Platsadministratörer kan nu automatisera användarhantering, leveransgrupper och tilldela Tableau Cloud\-platsroller via Azure Active Directory. Mer information finns i [Konfigurera SCIM med Microsoft Entra ID](https://help.tableau.com/current/online/sv-se/scim_config_azure_ad.htm).

### Auktorisera åtkomst till Tableau REST API med hjälp av Tableau-anslutna appar

Med hjälp av anslutna appar kan du programmatiskt auktorisera åtkomst till REST-API för användarnas räkning med hjälp av JSON-webbtoken (JWT).

Mer information finns i [Åtkomstomfång för anslutna program](https://help.tableau.com/current/online/sv-se/connected_apps_scopes.htm).

### Aktivera Förklara data som standard per plats

Platsadministratörer kan aktivera Förklara data som standard med platsinställningar och behörigheten Förklara data. Författare behöver inte längre ställa in arbetsboksalternativet Tillåt att använda Förklara data i den här arbetsboken när de visas online i dialogrutan Inställningar för Förklara data (arbetsboksinställningen har tagits bort). Åtkomst till Förklara data i visningsläge baseras på platsinställning, platsroll och behörigheten Förklara data.

Mer information finns i [Kontrollera åtkomst till Förklara data](https://help.tableau.com/current/online/sv-se/explain_data_control_access.htm).

### Justera jämförelsen och datumintervallet för mätvärden

Du kan nu redigera konfigurationen av mätvärden för att ändra jämförelse, datumintervall och statusindikator. Tidigare kunde du bara konfigurera dessa alternativ när du skapade ett värde. Mer information finns i [Redigera ett mätvärdes konfiguration](https://help.tableau.com/current/online/sv-se/metrics_create.htm#config).

### Lägg till en Tableau databerättelse till din instrumentpanel

Du kan nu skapa en databerättelse i Tableau Cloud och endast på engelska. Databerättelser genererar automatiskt berättelseinsikter i instrumentpanelen, vilket sparar tid och ger relevanta insikter. När du interagerar med instrumentpanelen justeras berättelserna som skrivs av databerättelser så att du kan titta närmare på data och snabbare identifiera viktiga insikter. Mer information finns i [Skapa en Tableau-databerättelse (endast på engelska)](https://help.tableau.com/current/online/sv-se/data_stories.htm).

### Redigera publicerade datakällor

Från och med juni kan du redigera fler typer av anslutningar, inklusive Amazon Athena, OData, Databricks och SharePoint-listor. Mer information finns i [Redigera en publicerad datakälla](https://help.tableau.com/current/online/sv-se/edit_datasources.htm).

### Stäng automatiskt av accelererade vyer

Du kan nu automatiskt stänga av accelerationen för vyer som förbrukar onödiga resurser. Ange ett tröskelvärde för hur många gånger en accelerationsuppgift kan misslyckas per dag, vecka eller månad innan accelerationen pausas automatiskt. Mer information finns i [Vyacceleration](https://help.tableau.com/current/server/sv-se/data_acceleration.htm).

### Förstå ICU 68.2-uppgraderingen

För bättre säkerhet och språkstöd uppgraderar vi till det nuvarande biblioteket International Components for Unicode (ICU), 68.2. Denna uppdatering löser problem med ordning och hanterar nya Unicode-tecken på ett bättre sätt. Denna uppdatering kan påverka instrumentpanelens sortering, filtrering och beräkningar. Om du använder strängjämförelser i beräknade fält bekräftar du att dina beräkningar fortfarande fungerar som förväntat. Mer information finns i [Strängfunktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_string.htm).

### Tableau Catalog – en del av Data Management

**Fråga data-lins visas i ursprung** – Rutan Ursprung innehåller nu information om lins. Mer information finns i [Använda ursprung för effektanalys](https://help.tableau.com/current/online/sv-se/dm_lineage.htm).

### Virtuella anslutningar – en del av Data Management

**Virtuella anslutningar stöder revisionshistorik** – Med revisionshistorik kan du visa ändringarna i anslutningen, ta bort en revision eller återställa anslutningen till en tidigare version.

**Förbättrade filterfunktioner för test av datapolicy** – I redigeraren för virtuell anslutning kan du nu, när du förhandsgranskar data med tillämpad datapolicy, se de värden som tillåts av policyn och de värden som filtreras bort.

### Tableau Bridge-stöd för OAuth

Tableau Bridge stöder nu OAuth som en autentiseringsmetod för anslutningar till: Snowflake, Google BigQuery, Google Drive, Salesforce och OneDrive. Oauth ger bättre säkerhet än grundläggande autentisering av användarnamn och lösenord och är enklare att hantera. Mer information finns i [Publicera OAuth-aktiverade privata molnbaserade datakällor](https://help.tableau.com/current/online/sv-se/to_bridge_vpc.htm#oauth_bridge).

Tillagt i maj 2022

### Datakälla för jobbprestanda i Admin Insights

Få mer insyn om din plats med Admin Insights. Du kan nu ansluta till datakällan jobbprestanda för att se händelser och körningsinformation för bakgrundsjobb på platsen. Jobb omfattar extraktuppdateringar, Bridge-uppdateringar och flödeskörningar. Mer information finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

Lades till mars 2022

### IPv4-adresstöd för Bridge-pooler

När de mappar domäner till Bridge-pooler kan platsadministratörer ange IPv4-adresser i listan över tillåtna privata nätverk för att uppdatera datakällor och virtuella anslutningar som använder IPv4-adresser i sina anslutningar. Mer information finns i [Konfigurera pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#ip).

### Accelerera inläsningstiden för din vy

Arbetsbokens ägare, serveradministratörer och serveradministratörer kan nu påskynda inläsningstiden för sina vyer. Vyacceleration förberäknar långa frågor så att accelererade arbetsböcker läses in snabbare. Mer information finns i [Vyacceleration](https://help.tableau.com/current/server/sv-se/data_acceleration.htm).

![Fönstret Vyacceleration](/tableau/current/sv-se/online/sv-se/Img/view_acceleration.png)

### Anpassa fönstret Visa data

I ett arbetsblad kan du anpassa tabellvisningen av dina data i Visa data-fönstret. Ta bort kolumner från standardvyn, ändra kolumnordning, sortera kolumner eller lägg till kolumner för att ge ett djupare sammanhang. Därefter kan du ladda ner den anpassade vyn av underliggande data som en CSV-fil för att dela med ditt team.

**OBS**! När du anpassar Visa data-fönstret ligger ändringarna endast kvar medan Visa data-fönstret är öppet.

Det nya Visa data-fönstret och anpassningsalternativen finns tillgängliga i Tableau Cloud, Tableau Server och Tableau Desktop. Mer information finns i [Visa underliggande data](https://help.tableau.com/current/pro/desktop/sv-se/inspectdata_viewdata.htm).

Visa data-fönstret och dess alternativ är tillgängliga via tangentbordsnavigering och för skärmläsare i Tableau Cloud, Tableau Server och Tableau Desktop. Mer information finns i [Visa data-fönstret](https://help.tableau.com/current/pro/desktop/sv-se/access_keyboard_navigation.htm#view-data-window) i ”Tangentbordshjälpmedel för Tableau”.

### Öppna bladbeskrivning för en arbetsbok på webben

Bladbeskrivningar finns nu tillgängligt i Tableau Cloud och Tableau Server. När du redigerar en arbetsbok på webben väljer du Bladbeskrivning i menyn Arbetsblad. Fältbeskrivningar finns också tillgängliga på webben. Mer information finns i [Få information om fält och blad i en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/inspectdata_describe.htm).

### Ändra till sökbeteende i Tableau

Från och med versionen som utgavs våren 2022 har sökfunktionen på sidan Sökresultat i Tableau ändrats. Före denna version indexerades innehållet för att tillåta ”partiell matchning av token”. Detta innebar att du kunde söka efter en partiell sträng. Om du till exempel sökte efter ”super” skulle resultaten kunna innehålla ordet Superstore” i titeln, beskrivningen eller kolumnerna även om ordet ”super” inte fanns i sig.

Från och med våren 2022 görs indexeringen på ett nytt sätt som stöder både ”fullständig matching av token” och ”fuzzy matching av token”. Detta innebär att resultaten du ser kommer att baseras på fullständiga strängar och det görs inte några partiella matchningar. Fuzzy matchning ger partiell matchning för kompletta strängar. För att hitta ”Superstore”, måste du söka efter ”superstore” eller någon variation av hela strängen, till exempel ”supertor”, ”sperstore”, eller ”superstores”. Om du bara söker ”super” returneras inte den matchningen. Målet och fördelen med denna metod är att minska brus och begränsa resultaten till innehåll som bättre matchar din söksträng.

Rekommendationer för att använda denna ändring:

- Använd fullständiga ord i din fråga
- Sök efter ord som finns i titeln eller beskrivningen av innehållet

#### Snabbsökning

Beteendet för snabbsökning har inte ändrats, så partiell matchning av token stöds fortfarande, men det innebär att resultaten i snabbsökning sannolikt inte kommer att vara desamma som resultaten på sidan Sökresultat.

### Tableau Catalog – en del av Data Management

**Certifieringar och datakvalitetsvarningar för virtuella anslutningar** – Du kan nu certifiera och ställa in datakvalitetsvarningar för virtuella anslutningar.

**Virtuella anslutningar visas i ursprung** – Ursprungspanelen innehåller nu både information om virtuella anslutningar och virtuella anslutningstabeller. Mer information finns i [Använda ursprung för effektanalys](https://help.tableau.com/current/online/sv-se/dm_lineage.htm).

#### Resurser för utvecklare

**Virtuella anslutningar i metadata-API** – Virtuella anslutningar och virtuella anslutningstabeller är nu adresserbara med hjälp av metadata-API och kan visas i utdata när de används. Mer information finns i [Förstå metadatamodellen](https://help.tableau.com/current/api/metadata_api/sv-se/docs/meta_api_model.html) i referensen för Tableaus metadata-API.

### Virtuella anslutningar – en del av Data Management

**Salesforce-kopplingen stöder virtuella anslutningar** – Du kan ansluta Tableau till dina Salesforce-data och skapa virtuella anslutningar och dataprinciper som implementerar säkerhet på radnivå. Se [Om virtuella anslutningar och datapolicyer](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm) för information om virtuella anslutningar.

**Virtuella anslutningar har lagts till i utrymmesanvändningsvyn** – Virtuella anslutningar läggs till som en objekttyp i vyn Statistik för utrymmesanvändning så att administratörer kan se hur mycket diskutrymme virtuella anslutningar använder.

Lades till januari 2022

### Konfigurera OAuth för Salesforce CDP

Som Tableau Cloud-platsadministratör kan du konfigurera OAuth för Salesforce CDP. Mer information finns i [Ansluta Tableau Cloud-webbredigering till Salesforce Data Cloud](https://help.tableau.com/current/online/sv-se/config_oauth_sfdc_cdp_online.htm).

### Uppdatera datakällor för Admin Insights

Som Tableau Cloud\-platsadministratör kan du nu ange hur ofta Admin Insights-datakällor uppdateras på din plats. Mer information finns i [Hantera Admin Insights](https://help.tableau.com/current/online/sv-se/adminview_insights_manage.htm).

### Tableau Cloud\-inloggningsuppdateringar

De användare som lagts till på flera Tableau Cloud\-platser kommer nu uppmanas av inloggningsprocessen att ange plats-URI för den plats de försöker få åtkomst till. Mer information finns i [Logga in på Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_signin.htm).

### Hämta vyinläsningstider med Admin Insights

Få mer insyn om din Tableau Cloud\-plats med en ny datakälla för Admin Insights. Nu kan du ansluta till Viz Load Times för att se information om inläsningstid för vyer som publicerats på din plats. Mer information finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

Lades till december 2021

### Återställ MFA-verifieringsmetoder

Platsadministratörer kan nu återställa MFA för användare som förlorar alla sina vanliga MFA-verifieringsmetoder och är utestängda från platsen. Läs mer i [Flerfaktorsautentisering och Tableau Cloud](https://help.tableau.com/current/online/sv-se/to_security_mfa.htm#mfa_locked_out).

### Stöd för IdP-initierad SLO

Förutom att stödja SP-initierad (tjänsteproviderinitierad) enkel utloggning (SLO) stöder Tableau Cloud IdP-initierad (identitetsproviderinitierad) SLO. Mer information om SAML-konfiguration och -krav finns i [SAML-krav för Tableau Cloud](https://help.tableau.com/current/online/sv-se/saml_online_requ.htm).

### Använd Tableau-anslutna appar för att aktivera enkel inloggning för inbäddat innehåll

I början av januari 2022 kan du som platsadministratör använda Tableau-anslutna appar för att skapa och hantera explicita förtroenderelationer mellan din Tableau Cloud-webbplats och anpassade program där Tableau-innehåll är inbäddat. Med anslutna appar kan du begränsa vilket innehåll som kan bäddas in och var innehållet kan bäddas in och ge användarna möjlighet att komma åt inbäddat innehåll med enkel inloggning (SSO) utan att innehållet behöver integreras med en identitetsprovider (IdP). Mer information finns i [Använda Tableau-anslutna program för programintegrering](https://help.tableau.com/current/online/sv-se/connected_apps.htm).

### Håll fler data aktuella över flera privata nätverk

Platsadministratörer kan nu konfigurera flera Bridge-pooler för att belastningsutjämna dataaktualitetsuppgifter. Pooler kan mappas till domäner, vilket ger dig möjlighet att skapa pooler som är dedikerade till att hålla specifika data uppdaterade och upprätthålla säkerheten genom att begränsa åtkomsten till skyddade domäner i ditt privata nätverk. Mer information finns i [Konfigurera pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).

### Schemalägga och hantera uppdateringar för filbaserade datakällor direkt i Tableau Cloud

Från och med Bridge version 2021.4.3 kommer uppdateringar för filbaserade datakällor som använder Bridge att integreras med onlinescheman. Utgivare kan schemalägga och hantera uppdateringsscheman för filbaserade datakällor direkt i Tableau Cloud. Mer information finns i [Konfigurera ett uppdateringsschema för ett privat nätverk](https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm).

**Obs!** Din platsadministratör måste ha minst en Bridge 2021.4.3-klient i en pool som är mappad till den domän där dina filbaserade datakällor finns.

### Stöd för dataaktualitet för virtuella anslutningar

Håll nya virtuella anslutningar som ansluter till privata nätverksdata aktuella med Bridge. Data Management måste aktiveras för din plats för att skapa och använda virtuella anslutningar. Mer information om virtuella anslutningar finns i [Om virtuella anslutningar och datapolicyer](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm).

### Redigera publicerade datakällor

Nu kan du redigera publicerade datakällor i Tableau Cloud. Tidigare gick det endast att redigera datakällor inbäddade i arbetsböcker.

Oavsett om du skapar en ny publicerad datakälla eller redigerar en tidigare publicerad datakälla så kan du skapa kopplingar och redigera schemat från sidan Datakälla. Därefter använder du Skissblocket för att testa dina ändringar, skapa mappar, organisera hierarkier och byta namn på fält och alias innan du publicerar din datakälla – allt utan att lämna Tableau. Mer information finns i [Redigera en publicerad datakälla](https://help.tableau.com/current/online/sv-se/edit_datasources.htm).

![Knappen Redigera datakälla](/tableau/current/sv-se/online/sv-se/Img/edit_published_data_source.png)

### Kopiera och klistra in instrumentpanelsobjekt

Du kan nu kopiera och klistra in objekt antingen inom den aktuella instrumentpanelen eller från instrumentpaneler på andra blad och filer. Observera dock att du inte kan kopiera blad i en instrumentpanel, objekt som är beroende av ett specifikt blad (som filter) eller objekt i en enhetsanpassad layout. Den fullständiga listan över objekt som inte stöds och detaljerade anvisningar finns i [Kopiera objekt](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_create.htm#Copy).

![En snabbmeny för instrumentpanelsobjekt är expanderad, med alternativet Kopiera instrumentpanelsobjekt markerat.](/tableau/current/sv-se/online/sv-se/Img/dashboard_copy_object.png)

### Spela upp animeringar i instrumentpaneler, berättelser och arbetsblad igen

Nu kan du spela upp animeringar i instrumentpaneler, berättelser och arbetsblad igen när du använder Tableau. Klicka på knappen Spela igen för att spola tillbaka och spela upp den senaste animeringen igen. Du kan även välja den hastighet i vilken du vill spela upp animeringen igen: faktisk hastighet, 2x hastighet eller 1/2 hastighet. Animeringar hjälper dig att se hur dina data ändras i sammanhang så att du kan dra bättre slutsatser om dina data. Mer information finns i [Formatera animeringar](https://help.tableau.com/current/online/sv-se/formatting_animations.htm).

![Animering av att klicka på Spela igen-knappen och ändring uppspelningshastighet](/tableau/current/sv-se/online/sv-se/Img/replay_animations.gif)

### Dela Fråga data-visualiseringar med Slack

Om din Tableau-administratör har konfigurerat Slack-integrering så kan du snabbt dela Fråga data-visualiseringar med alla som har tillgång till en lins. I det övre högra hörnet av webbläsaren klickar du på Dela-ikonen och anger de specifika användarnamnen i textrutan.

![Delningsikonen](/tableau/current/sv-se/online/sv-se/Img/ask_data_link.png)

Mer information finns i [Dela Fråga data-visualiseringar via e-post, Slack eller en länk](https://help.tableau.com/current/online/sv-se/ask_data.htm#Share).

### Använda termer som tidigare har reserverats för analytiska funktioner i Fråga data

Tidigare ignorerades analytiska termer som påträffades i datakällans fältnamn och värden av Fråga data. Men nu behandlar den termer som genomsnitt, gruppera, filtrera, gräns, sortera och datum precis som andra former av data vilket låter dig analysera datakällor utan att behöva revidera innehållet.

### Frågefält med tabellberäkningar i Fråga data

Fråga data låter dig nu fråga fält med tabellberäkningar. Var medveten om att du inte kan inkludera filter, gränser eller skillnad från år till år-jämförelser i dina frågeuttryck för dessa beräkningar.

### Lägga till Fråga data-linser till Favoriter

Du kan nu lägga till Fråga data-linser till din Favoriter-lista för en plats så att du enkelt kan gå tillbaka till dem.

### Ge feedback till Fråga data-linsutvecklare

Om du har några frågor om strukturen för en lins eller det bästa sättet att använda den med Fråga data kan du skicka feedback direkt till den som utvecklat linsen.

Till vänster om frågerutan för Fråga data klickar du på i-ikonen.

![Markören hovrar över informationsikonen och Fråga data-verktygstipset visas.](/tableau/current/sv-se/online/sv-se/Img/ask_data_tips_button.png)

Längst ner i tips-dialogrutan klickar du därefter på Kontakta linsutvecklaren.

Det här alternativet är aktiverat som standard men linsutvecklare kan dölja det genom att följa stegen i [Låt användare e-posta frågor om en lins](https://help.tableau.com/current/online/sv-se/ask_data_lenses.htm#Let).

### Byta namn på fält och tabeller vid utveckling av Fråga data-linser

Om fält- och tabellnamn i en datakälla inte motsvarar termer som dina användare skulle känna igen kan linsutvecklare nu byta namn på dessa objekt för varje lins.

Hovra över individuella tabeller eller fält på vänster sida och klicka på pennikonen:

![En lista över fält med redigeringsikonen bredvid ett värde.](/tableau/current/sv-se/online/sv-se/Img/ask_data_synonyms.png)

Ange ett mer representativt namn genom att klicka på penn-ikonen til höger.

![Fältinformation med en redigeringsikon.](/tableau/current/sv-se/online/sv-se/Img/ask_data_rename.png)

Mer information finns i [Skapa eller konfigurera en linssida på din Tableau-plats](https://help.tableau.com/current/online/sv-se/ask_data_lenses.htm#Create).

### Bädda in mätvärden på webbsidor

Inkludera mätvärden på de webbsidor och appar där de är relevanta genom att bädda in dem. Bädda in ett mätvärde genom att kopiera inbäddningskoden som du hittar på din Tableau-plats eller skriv din egen inbäddningskod. Ett inbäddat mätvärde följer samma inloggnings- och behörighetsbegränsningar som platsen mätvärdet inbäddats från i Tableau Cloud eller Tableau Server så dina mätvärdesdata är säkra. Mer information finns i [Bädda in mätvärden på webbsidor](https://help.tableau.com/current/pro/desktop/sv-se/embed_metrics.htm).

### Konfigurera nya jämförelser och statusar för mätvärden

När du skapar ett mätvärde kan du nu justera datumintervallet, konfigurera den historiska jämförelsen och ange statusindikatorer. Den jämförelse och status du anger visas i mätvärdeskortet och ger användare en indikator som är enkel att förstå om hur mätvärdet presterar jämfört med en tidigare tidpunkt eller ett specifikt värde du definierat. Mer information finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm).

![Ett rutnät för vinstmått med bra och dåliga statusar](/tableau/current/sv-se/online/sv-se/Img/metrics_grid.png)

### Salesforce Admin Insights och Nonprofit Cloud

Efter anslutning till Salesforce kan du nu publicera ytterligare arbetsböcker och datakällor för Salesforce Admin Insights och Nonprofit Cloud. Innehållet är anpassat för din organisation och låter dig utforska dina Salesforce-data i Tableau Cloud. Mer information finns i [Skapa arbetsböcker med Salesforce-data](https://help.tableau.com/current/online/sv-se/to_connect_salesforce.htm).

### Data Management

### Virtuella anslutningar och dataprinciper – en del av Data Management

Virtuella anslutningar och dataprinciper ingår i de separat licensierade Data Management-funktionerna för Tableau Cloud. Med dessa nya datahanteringsfunktioner kan du erbjuda dina användare en enda, centraliserad anslutning till en databas samt definiera säkerhet på radnivå på tabellerna i anslutningen med hjälp av en dataprincip. Mer information finns i [Om virtuella anslutningar och datapolicyer](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm).

#### Med virtuella anslutningar får du Snabbhjälp

Medan du skapar och testar din nya virtuella anslutning finns hjälpen bara ett klick bort. Snabbhjälpen som medföljer produkten visar relevant just-in-time-hjälpinnehåll baserat på var du är och vad du gör i den virtuella anslutningsredigeraren. Klicka bara på ?-ikonen överst till höger på skärmen och öppna det flyttbara hjälpfönstret.

![Snabbhjälpspanelen visas i produkten](/tableau/current/sv-se/online/sv-se/Img/dm_vconn_quick_help.png)

### Tableau Catalog – en del av Data Management

**Anpassad SQL-information på innehållsursprungssidor** – Katalogursprungssidor visar information som hjälper användare förstå mer om anpassad SQL i sitt innehåll.

- En banderoll på ursprungssidor identifierar innehåll som använder sig av anpassad SQL.
- Du kan granska den anpassade SQL-frågan.
- En varning visas för anpassade SQL-frågor som skulle kunna ge upphov till ofullständigt ursprung.

Mer information finns i [Ursprung som stöds](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm#supported-lineage) i hjälpen för Tableau Desktop och webbredigering.

**Tableau Catalog har stöd för T-SQL-dialekten i anpassade SQL-frågor** – Stöd för T-SQL-dialekten innebär att Tableau Catalog kan ge ett mer fullständigt ursprung när anpassad SQL används. Mer information finns i [Frågor som stöds](https://help.tableau.com/current/pro/desktop/sv-se/customsql.htm#supported-queries) i hjälpen för Tableau Desktop och webbredigering.

**Datakvalitetsvarningslänkar i e-postmeddelanden öppnar automatiskt Datainformationspanelen** – När du klickar på en datakvalitetsvarning i ett e-postmeddelande så öppnas vyn med panelen Datainformation öppen. Det finns även en ny inbäddningsparameter, showDataDetails, tillgänglig för att öppna vyn med panelen Datainformation öppen. Mer information finns i [Parametrar för inbäddad kod](https://help.tableau.com/current/pro/desktop/sv-se/embed_list.htm) i hjälpen för Tableau Desktop och webbredigering.

**Nedärvda beskrivningar visas i fältlistan på ursprungssidor** – När det finns en beskrivning för ett fält uppströms från fältet, visas den nu i fältlistan på ursprungssidor med information om var beskrivningen har ärvts från. Mer information finns i [Så här ärvs fältbeskrivningar](https://help.tableau.com/current/pro/desktop/sv-se/qs_content_page.htm#how-field-descriptions-are-inherited-if-tableau-catalog-is-enabled) i hjälpen för Tableau Desktop och webbredigering.

**Skapa enkelt Prep-flöden baserade på externa resurser** – Nu kan du använda databaser och tabeller som startpunkter för nya flöden vid Prep-webbredigering. Mer information finns i [Starta ett nytt flöde](https://help.tableau.com/current/prep/sv-se/prep_startflow.htm#start-a-new-flow) i hjälpen för Tableau Prep.

Lades till september 2021

### Dela, samarbeta och håll jämna steg med dina data i Slack

Nu kan du se Tableau-meddelanden i Slack med appen Tableau för Slack, som gör att Tableau Cloud-platsadministratörer kan ansluta till en Slack-arbetsyta. När de är anslutna kan licensierade Tableau-användare få meddelanden i Slack när de nämns i en kommentar när teammedlemmar delar innehåll med dem eller när data uppfyller ett angivet tröskelvärde i en datadriven avisering. Mer information finns i [Integrera Tableau med en Slack-arbetsyta](https://help.tableau.com/current/online/sv-se/slack_admin.htm).

### Spara arbetsböcker i personligt utrymme

Creators och Explorers kan du redigera och spara innehåll i det personliga utrymmet, en privat plats för varje webbförfattare på en Tableau-plats. Innehåll som sparas i ett personligt utrymme är privat för användaren och styrs av tillagd resursstyrning. I Inställningar kan du aktivera personligt utrymme och ange lagringsgränser för användare. Administratörer kan fortsätta att komma åt och hantera allt innehåll, inklusive innehåll i personligt utrymme. Mer information finns i [Skapa och redigera privat innehåll i Personligt utrymme](https://help.tableau.com/current/online/sv-se/personal_space.htm).

### Ställa in dataaktualitetspolicy för en arbetsbok

Få en balans mellan prestanda och dataaktualitet genom att använda dataaktualitetspolicyer för arbetsböcker. Även om cachelagrade data är bra för prestandan för liveanslutna arbetsböcker så kan gamla cachelagrade data i en visualisering orsaka förvirring och frustration för arbetsboksanvändare. Med dataaktualitetspolicyer kan arbetsboksägare eller administratörer nu välja detaljerade dataaktualitetspolicyer så att de mest aktuella data visas när verksamheten kräver det.

I dialogrutan Arbetsboksinformation i Tableau Cloud eller Tableau Server väljer du **Redigera dataaktualitetspolicy**. Välj därefter en av följande:

- **Platsstandard** (12 timmar i Tableau Cloud)
- **Alltid live** (Tableau hämtar alltid de senaste data.)
- **Säkerställ att data är uppdaterade var** ... och ange därefter önskat intervall, exempelvis 12 timmar.
- **Säkerställ att data är uppdaterade kl.** ... och ställ in dina dagar och tider, till exempel måndag, onsdag och fredag kl. 09: 00, svensk tid.

Med dataaktualitetspolicyer kan du optimera arbetsbokens prestanda enligt ett schema som uppfyller behoven för verksamheten. Mer information finns i [Skapa en dataaktualitetspolicy för frågecacher](https://help.tableau.com/current/online/sv-se/data_freshness_policy.htm).

![Animering som visar hur en dataaktualitetsspolicy redigeras](/tableau/current/sv-se/online/sv-se/Img/data_freshness.gif)

### Byta namn på publicerade datakällor

I Tableau Cloud och Tableau Server kan du nu byta namn på en publicerad datakälla för vilken du har behörighet att **spara**. Byt namn på en publicerad datakälla genom att klicka på menyn **Fler åtgärder** och välja **Byt namn** – precis som att byta namn på arbetsböcker. Du kan även byta namn på en publicerad datakälla med [Uppdatera datakällan REST API](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref.htm#update_data_source). När namnet på en publicerad datakälla ändras kommer alla arbetsböcker som använder den datakällan att använda det nya namnet så snart nästa uppdatering av datakällan är klar. Mer information finns i [Bästa praxis för publicerade datakällor](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources_about.htm).

### Använda axelanimeringar för att se och förstå ändringar i skala

Axelanimeringar finns nu tillgängligt i Tableau Desktop, Tableau Cloud och Tableau Server. När du till exempel filtrerar din visualisering till att inkludera en ny datagrupp så ser du att axelns skala ändras eftersom ett nytt värde lades till. Med axelanimeringar kan du se skaländringar i sammanhang så att du kan dra bättre slutsatser om dina data. Mer information finns i [Formatera animeringar](https://help.tableau.com/current/pro/desktop/sv-se/formatting_animations.htm).

![Animeringar av axeländringar när kategorier filtreras](/tableau/current/sv-se/online/sv-se/Img/axes_animations.gif)

### Använd avancerade filter

Oavsett var du använder Tableau från kan du nu använda avancerad filtrering som tidigare bara fanns tillgänglig i Tableau Desktop. Använd filtrering med jokertecken för att hitta strängar som matchar filterkriterierna. Eller författa formler som fungerar med villkors- eller topp n-filter. Mer information finns i [Filtrera kategoriska data (dimensioner)](https://help.tableau.com/current/pro/desktop/sv-se/filtering.htm#filter-categorical-data-dimensions).

### Ange nya behörighetsfunktioner för mätvärden

Behörighetsfunktionen skapa/uppdatera mätvärden har lagts till för arbetsböcker. Mer information finns i [Behörighetsfunktioner och mallar](https://help.tableau.com/current/online/sv-se/permissions_capabilities.htm) i ämnet Behörigheter.

Innan 2021.3 styrdes funktionen Skapa/uppdatera mätvärden av funktionen Ladda ner fullständiga data. På arbetsböcker som skapats innan 2021.3 kommer användare som hade funktionen Ladda ner fullständiga data att ha funktionen Skapa/uppdatera mätvärden.

Den här nya funktionen ger dig detaljerad kontroll över dina data och låter dig bevilja användare förmågan att skapa mätvärden samtidigt som de nekas att kunna visa eller ladda ner fullständiga data för vyn.

### Styra åtkomst till Förklara data med ny platsinställning och behörighetsfunktionen Kör förklara data

Tableau-administratörer kan nu kontrollera tillgängligheten av Förklara data i platsinställningar. Innan 2021.3 styrdes möjligheten att aktivera eller inaktivera Förklara data endast på servernivå med hjälp av alternativet ExplainDataEnabled för tsm configuration set.

Författare kan nu styra om Förklara data ska vara tillgängligt på arbetsboksnivå med hjälp av behörighetsfunktionen Kör förklara data. Mer information finns i [Förklara data](https://help.tableau.com/current/online/sv-se/permissions.htm#explain-data) i ämnet Behörigheter.

**OBS**! För att göra Förklara data tillgängligt i visningsläge måste en arbetsboksförfattare även välja alternativet **Tillåt användning av Förklara data i den här arbetsboken när den visas online** i dialogrutan Förklara data-inställningar. Mer information finns i [Kontrollera åtkomst till Förklara data](https://help.tableau.com/current/online/sv-se/explain_data_control_access.htm).

### Begränsa antalet taggar per objekt

En ny inställning låter dig begränsa antalet taggar som användare kan lägga till i Tableau-innehåll som arbetsböcker och mätvärden, samt externa resurser som databaser och tabeller. Den här inställningen tillser att taggar inte skapar problem med resursförbrukning. När du sänker taggränsen förhindrar det att nya taggar läggs till ovanför gränsen men det tar inte bort befintliga taggar på objekt som är över gränsen. Mer information finns i [Referens för platsinställningar](https://help.tableau.com/current/online/sv-se/sites_add.htm).

### Kontrollera att anpassade JDBC- eller ODBC-anslutningar används av Bridge

Om en [Tableau Datasource Customization-fil (TDC)](https://help.tableau.com/current/pro/desktop/sv-se/connect_customize.htm) används för att anpassa dina generiska JDBC- eller ODBC-anslutningar så kan du använda de steg som beskrivs i [Använd .tdc-filer för generiska JDBC- eller ODBC-anslutningar](https://help.tableau.com/current/online/sv-se/to_sync_client_settings.htm#tdc) för att se till att de anpassningarna även används av Bridge.

### Övervaka Bridge-uppdateringar med JSON-loggar

Skapa datakällor och vyer för att övervaka uppdateringsjobb genom att ansluta till en Bridge-klients JSON-loggfiler. Mer information finns i [Konfigurera pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#json).

### Ge feedback till Fråga data-linsutvecklare

Om du har några frågor om strukturen för en lins eller det bästa sättet att använda den med Fråga data kan du skicka feedback direkt till den som utvecklat linsen.

1\. Till vänster om frågerutan för Fråga data klickar du på i-ikonen.

![Markören hovrar över informationsikonen och Fråga data-verktygstipset visas.](/tableau/current/sv-se/online/sv-se/Img/ask_data_tips_button.png)

3\. Längst ner i dialogrutan med tips klickar du på Kontakta linsutvecklaren.

Det här alternativet är aktiverat som standard men linsutvecklare kan dölja det genom att följa stegen i [Låt användare e-posta frågor om en lins](https://help.tableau.com/current/online/sv-se/ask_data_lenses.htm#Let).  

### Använda termer som tidigare har reserverats för analytiska funktioner i Fråga data

Tidigare ignorerades analytiska termer som påträffades i datakällans fältnamn och värden av Fråga data. Men nu behandlar den termer som genomsnitt, gruppera, filtrera, gräns, sortera och datum precis som andra former av data vilket låter dig analysera datakällor utan att behöva revidera innehållet.

### Komma åt tabellberäkningar i Fråga data

Om en publicerad datakälla innehåller beräknade fält med tabellberäkningar som aggregerar eller sorterar så indexerar och analyserar Fråga data dessa precis som andra fält. (Tabellberäkningar som filtrerar eller begränsar data stöds inte.)

### Använd längre fältvärden i Fråga data

Fråga data indexerar nu fältvärden med en längd på upp till 200 000 tecken, långt över den tidigare gränsen på 10 000 tecken.

### Konfigurera anpassad OAuth för Dremio

Från och med version 2021.3 kan du konfigurera anpassad OAuth för Dremio. Mer information finns i [OAuth-anslutningar](https://help.tableau.com/current/online/sv-se/protected_auth.htm#custom).

### Data Management

#### Tableau Catalog – en del av Data Management

**Nedärvda beskrivningar visas i webbredigering** – När det finns en beskrivning för ett fält uppströms från fältet så visas den nu i webbredigering med information om varifrån beskrivningen ärvts. Mer information finns i [Beskriv fält i en publicerad datakälla](https://help.tableau.com/current/pro/desktop/sv-se/qs_content_page.htm) i hjälpen för Tableau Desktop och webbredigering.

**Resurser i personliga utrymmen indexeras** – Tableau Catalog indexerar resurser i personliga utrymmen, men användare som bläddrar igenom härkomstverktyget ser **Behörighet krävs** i stället för information om arbetsböcker i personliga utrymmen.

**Datakvalitetsvarningar visas i e-postprenumerationer** – e-postprenumerationer kan inkludera datakvalitetsvarningar för arbetsböcker eller vyer om deras uppströmsresurser har varningar. Mer information finns i [Datakvalitetsvarningar i prenumerationer](https://help.tableau.com/current/online/sv-se/dm_dqw.htm#subscriptions).

Lades till augusti 2021

### Se färgkodade datatyper och förenklade fraser för att begränsa och sortera i Fråga data

När du skapar frågor i Fråga data får du upp hjälpsamma färgkodade ikoner som identifierar datatyper som nummer, textsträngar, tabeller och så vidare. Fraseringen för begränsning av filter och sortering har också förenklats vilket gör Fråga datas tolkningar av dina frågor tydligare.

![Ett Fråga data-gränssnitt som visar modulära fraser med fältnamn. ](/tableau/current/sv-se/online/sv-se/Img/ask_data_simple_phrasing.png)

### Identifiera element som används i tolkningar av Fråga data

Fråga data har lagt till visuell återkoppling för hur dina indata används i tolkningar. Ignorerade ord är gråmarkerade, om du för muspekaren över de resterande orden så visas det hur de ingår i tolkningen ovan.

![Fråga data-mappning.](/tableau/current/sv-se/online/sv-se/Img/ask_data_mapping.gif)

### Redigera fältbeskrivningar för Fråga data-linser

Linsutvecklare kan nu anpassa beskrivningen som visas när användare håller muspekaren över ett fält och förklarar dess syfte för linsanvändaren. Om du vill ändra en beskrivningspost klickar du på pennikonen till höger om ett fältnamn.

![En instrumentpanel med värdet Är ordern lönsam? valt och följande beskrivning markerad: Ett LOD-uttryck som beräknar lönsamheten för varje order.](/tableau/current/sv-se/online/sv-se/Img/ask_data_description.png)

Lades till juni 2021

### Tableau-inloggning med flerfaktorsautentisering

I takt med att säkerhetslandskapet utvecklas och hot som kan äventyra användarnas inloggningsuppgifter blir allt vanligare, är det viktigt att införa kraftfulla säkerhetsåtgärder för att skydda din organisation och dina användare. Om din organisation inte arbetar direkt med en identitetsprovider (IdP) för enkel inloggning (SSO) kan du aktivera flerfaktorsautentisering (MFA) med Tableau-autentisering för att bättre skydda din användarinloggningsprocess.

Du hittar mer information i en av följande artiklar:

- Om du är en platsadministratör går du till [Om flerfaktorsautentisering och Tableau Cloud](https://help.tableau.com/current/online/sv-se/security_auth.htm#mfa_requirement).
- Om du är en användare går du till [Registrera dig för flerfaktorsautentisering](https://help.tableau.com/current/online/sv-se/to_signin.htm#mfa_register_user).

### Effektiviserade platsinställningar för Fråga data

Effektiviserade platsinställningar för Fråga data inaktiverar eller aktiverar nu funktionen över hela platsen för alla datakällor. Om den aktiveras över hela platsen är indexeringsfrekvensen fortfarande anpassningsbar för varje datakälla. Mer information finns i [Inaktivera eller aktivera Fråga data för en webbplats](https://help.tableau.com/current/online/sv-se/ask_data_enable.htm).

### Organisera objekt i en samling

Samlingar är som spellistor som låter användare organisera innehåll på ett sätt som är meningsfullt för dem. Viewers, Explorers och Creators kan alla skapa och dela samlingar. Mer information finns i [Organisera objekt i en samling](https://help.tableau.com/current/pro/desktop/sv-se/collections.htm).

Observera att om du deltog i den begränsade förhandsversionen av samlingar finns platsinställningen för att kontrollera offentliga samlingar inte längre. Nu kontrolleras behörigheter för samlingar på samma sätt som andra typer av innehåll. Mer information finns i [Behörigheter för samlingar](https://help.tableau.com/current/online/sv-se/permissions.htm#collections).

### Skapa arbetsböcker med Salesforce-data

Nu kan du integrera Salesforce-data i Tableau Cloud för att skapa startinnehåll för användare på din plats. När du har anslutit till Salesforce publicerar Tableau användningsklara arbetsböcker och datakällor för att hjälpa dig att komma igång med att analysera dina försäljnings- och servicemoln. Mer information finns i [Skapa arbetsböcker med Salesforce-data](https://help.tableau.com/current/online/sv-se/to_connect_salesforce.htm).

### Konfigurera inställningar för extrakt i webbredigering

Nu kan du konfigurera inställningar för extrakt som du skapar i webbredigering. Alternativt kan du konfigurera alternativ som säger till hur Tableau ska lagra, definiera filter för och begränsa mängden data i ditt extrakt. Mer information finns i [Skapa extrakt på webben](https://help.tableau.com/current/online/sv-se/datasource_extract.htm).

### Lägg till Einstein Discovery-förutsägelser i dina Prep-flöden på webben

Från och med version 2021.2 kan du lägga till förutsägelsemodeller från Einstein Discovery direkt i dina Prep-flöden på webben.

**Obs!** Du måste ha en Salesforce-licens och ett användarkonto som har konfigurerats för åtkomst till Einstein Discovery om du ska kunna använda den här funktionen.

Med hjälp av maskininlärning och artificiell intelligens kan du masspoängsätta dina flödesdata och generera nya fält för förutsagda utfall på radnivå, samt lägga till fälten viktigaste prediktorer och rekommenderade förbättringar för att inkludera data om vilka fält som bidrog till det förutsaga utfallet. Lägg till ett förutsägelsesteg till ditt flöde, logga in på Einstein Discovery, välj från distribuerade modeller och tillämpa dem på dina flödesdata. Därefter genererar du dina flödesutdata och använder den nya datakällan för att analysera förutsagda utfall i Tableau. Den här funktionen introducerades först i Tableau Prep Builder i version 2021.1.3. Mer information finns i [Lägg till Einstein Discovery-förutsägelser i ditt flöde](https://help.tableau.com/current/prep/sv-se/prep_predictions.htm) i Tableau Prep-hjälpen och [Skapa och interagera med flöden på webben](https://help.tableau.com/current/online/sv-se/web_author_flows.htm).

### Flera analystillägg på en plats

Från och med version 2021.2 kan du nu skapa flera analystillägganslutningar för varje plats. Det innebär att organisationer med olika språk- eller anslutningskrav kan använda analystillägg på samma Tableau Server-plats med olika arbetsböcker och olika anslutningar. Mer information om hur du konfigurerar analystillägg för din plats finns i [Konfigurera anslutningar med analystillägg](https://help.tableau.com/current/online/sv-se/config_r_tabpy.htm). Mer information om hur du använder analystillägg finns i [Skicka uttryck till analystillägg](https://help.tableau.com/current/pro/desktop/sv-se/r_connection_manage.htm) (hjälp om Tableau Desktop och webbredigering).  
  
**OBS!** Från och med 2021.2 är Einstein Discovery-analystillägg fortfarande begränsade till ett per plats.

### Dela förklaringar från Förklara data på publicerade instrumentpaneler

Förklara data har fått ett nytt användargränssnitt optimerat för en bredare publik med företagsanvändare. Författare (Skapare eller Utforskare med redigeringsbehörighet) kan nu aktivera Förklara data för användare av instrumentpaneler och blad i publicerade arbetsböcker. Användare kan välja en markering av intresse i vyn och köra Förklara data för att utforska sina data i mer detalj än tidigare.

Tillgång till Förklara data i visningsläge är inte aktiverat som standard så författare behöver aktivera alternativet. Information om hur du aktiverar Förklara data i visningsläge finns i [Kontrollera åtkomst till Förklara data](https://help.tableau.com/current/online/sv-se/explain_data_control_access.htm#EnableExplainData).

Mer information om Förklara data finns i [Få insikter snabbare med Förklara data](https://help.tableau.com/current/online/sv-se/explain_data.htm), [Kom igång med Förklara data](https://help.tableau.com/current/online/sv-se/explain_data_basics.htm) och [Krav och överväganden vid användning av Förklara data](https://help.tableau.com/current/online/sv-se/explain_data_requirements.htm#Control).

### Konfigurera anpassad OAuth

Som platsadministratör kan du nu konfigurera anpassade OAuth-klienter för din plats för att åsidosätta OAuth-standardklienter. Mer information finns i [Konfigurera anpassad OAuth](https://help.tableau.com/current/online/sv-se/protected_auth.htm#custom_oauth_server).

### Håll fler data aktuella med Bridge

Bridge har stöd för följande kopplingar:

- Alibaba AnalyticsDB för MySQL
- Alibaba Data Lake Analytics
- Databricks
- Denodo
- Impala
- Kyvos

Mer information om Bridge-anslutning finns i [Anslutningar med Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm).

### Utforska datakällor för Admin Insights

Få mer insyn om din Tableau Cloud-plats med nya datakällor för Admin Insights. Du kan nu ansluta till datakällan Grupper för att identifiera gruppmedlemskap för användare eller datakällan Webbplatsinnehåll för styrningsinformation om innehållsobjekt på din plats. Mer information finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Tableau Catalog – en del av Data Management

**Lägg till fältbeskrivningar** – Du kan lägga till beskrivningar för fält i en publicerad datakälla som därefter visas i Beskrivning-kolumnen i Härkomst-fliken på sidan Datakälla. Du kan också se beskrivningen i Data-fliken när du skapar en visualisering. Mer information finns i [Beskriv fält i en publicerad datakälla](https://help.tableau.com/current/pro/desktop/sv-se/qs_content_page.htm#describe-fields-in-a-published-data-source) i hjälpen för Tableau Desktop och webbredigering.

**Uppdateringar av datakvalitetsvarningar**

- **Stöd för formaterad text för varningsmeddelanden** – När du skapar eller redigerar ett datakvalitetsvarningsmeddelande så kan du formatera texten som fet, understruken och kursiv samt inkludera en länk eller bild. Mer information finns i [Ställa in en datakvalitetsvarning](https://help.tableau.com/current/online/sv-se/dm_dqw.htm#how-to-set-a-quality-warning).
- **Meddelande krävs för varningar** – När du skapar en datakvalitetsvarning måste du nu ange ett meddelande som ska visas för användare. (Det gäller inte för varningar som genererades när du ställde in Tableau att övervaka för extraktuppdateringar eller flödesfel.) Mer information finns i [Ställa in en datakvalitetsvarning](https://help.tableau.com/current/online/sv-se/dm_dqw.htm#how-to-set-a-quality-warning).

**Nedärvda beskrivningar visas i Tableau Desktop** – När det finns en beskrivning för ett fält uppströms från fältet så visas den nu i Tableau Desktop med information om varifrån beskrivningen ärvts. Mer information finns i [Beskriv fält i en publicerad datakälla](https://help.tableau.com/current/pro/desktop/sv-se/qs_content_page.htm#describe-fields-in-a-published-data-source) i hjälpen för Tableau Desktop och webbredigering.

**Fullständiga tabellnamn visas** – Tabellens fullständiga namn har lagts till i tabellsidan.

**Filtrera efter taggar** – Nu kan du filtrera databaser, filer och tabeller efter taggar i dialogrutan Anslut till.

**Filtrera efter inbäddad eller ej inbäddad** – På sidan Externa resurser kan du filtrera databaser, filer och tabeller efter resurskategori: inbäddad eller ej inbäddad.

### Skapa parameteråtgärder på webben

Nu kan du skapa parameteråtgärder både i Tableau Cloud och Tableau Server. När du skapar en parameteråtgärd så anpassar du hur data visas i din visualisering. Användare kan ändra ett parametervärde genom att interagera direkt med visualiseringen. Mer information finns i [Parameteråtgärder](https://help.tableau.com/current/pro/desktop/sv-se/actions_parameters.htm).

### Skapa uppsättningsåtgärder på webben

Du kan nu skapa uppsättningsåtgärder både i Tableau Cloud och Tableau Server. Använd uppsättningar för att definiera en delmängd data och använd därefter uppsättningsåtgärder för att styra hur medlemmar i en uppsättning jämför sig mot andra data i vyn. Mer information finns i [Uppsättningsåtgärder](https://help.tableau.com/current/pro/desktop/sv-se/actions_sets.htm).

Lades till april 2021

### Salesforce-autentisering

Om din organisation använder Salesforce kan du aktivera Tableau Cloud för att använda Salesforce-konton för enkel inloggning med OpenID Connect. När du aktiverar Salesforce-autentisering skickas användarna till inloggningssidan för Salesforce för att ange sina inloggningsuppgifter, som lagras och hanteras i Salesforce. Minimal konfiguration kan krävas. Läs mer i [Salesforce-autentisering](https://help.tableau.com/current/online/sv-se/security_auth_sfdc.htm).

Lades till mars 2021

### Se nya kommentarer och dela meddelanden i ett omdesignat aviseringscenter

Användare kan nu se aviseringar om nya kommentarer och delningar genom att klicka på ringklocka-ikonen i det övre högra hörnet av sin Tableau-plats. Det omdesignade aviseringscentret visar även uppdateringar för flöden och extraktjobb. Med den här uppdateringen fortsätter gamla meddelanden att skickas via e-post, men de visas inte i meddelandecentret. Om du vill fortsätta att ta emot äldre meddelanden via e-post går du till platsinställningarna. Välj e-post för varje aviseringstyp under Hantera meddelanden. Mer information finns i [Ta en rundtur på din Tableau-plats](https://help.tableau.com/current/pro/desktop/sv-se/navigating.htm). Information om inställningar finns på [Referens för platsinställningar](https://help.tableau.com/current/online/sv-se/sites_add.htm).

### Tableau Catalog – en del av Data Management

**Automatisk datakvalitetsvarning** – Du kan konfigurera Tableau att övervaka extraktuppdateringsfel och flödeskörningsfel. När ett fel inträffar genererar Tableau en datakvalitetsvarning som visas för användarna. Mer information finns i [Ställa in en datakvalitetsvarning](https://help.tableau.com/current/online/sv-se/dm_dqw.htm).

**Expanderade snabba sökresultat** – Snabba sökresultat inkluderar nu taggar för externa resurser.

#### Lägg till Einstein Discovery-förutsägelser i Tableau-instrumentpaneler

Med det nya instrumentpanelstillägget Einstein Discovery kan användare välja markeringar i en vy och få dynamiska uppdateringar av förutsägelser och förslag på hur de kan förbättra förutsagda utfall. Författare kan dra tilläggsobjektet till instrumentpanelens arbetsyta, välja Einstein Discovery från tilläggsgalleriet och sedan konfigurera tillägget i Tableau Cloud. Mer information finns i [Utforska prognoser i Tableau med tillägget Einstein Discovery](https://help.tableau.com/current/pro/desktop/sv-se/einstein_discovery_dashboard_extension.htm).

Information om nödvändiga licenser, åtkomst och behörigheter i Salesforce och Tableau finns i [Krav för tillgång](https://help.tableau.com/current/pro/desktop/sv-se/einstein_discovery_predictions.htm#Requirem).

Du kan få en introduktion till Einstein Discovery i Tableau på sidan [Einstein Discovery i Tableau](https://www.tableau.com/sv-se/products/add-ons/einstein-discovery) och ett [demo](https://www.tableau.com/sv-se/learn/webinars/einstein-discovery-tableau-demo) på [tableau.com](https://www.tableau.com/sv-se/).

Mer information om konfigurationssteg som krävs för att aktivera tillägget Einstein Discovery för instrumentpaneler finns i [Konfigurera Einstein Discovery-integrering](https://help.tableau.com/current/online/sv-se/config_einstein_extensions.htm).

Lades till december 2020

### Skapa extrakt på webben

Nu kan du skapa extrakt direkt i webbredigering utan att använda Tableau Desktop. Mer information finns i [Skapa extrakt på webben](https://help.tableau.com/current/online/sv-se/datasource_extract.htm). Du kan extrahera nya arbetsböcker utöver de befintliga arbetsböckerna. Extrakskapandet kan även köra i bakgrunden och du meddelas när det är klart. På så sätt kan du stänga din författarsession medan extraktet skapas vilket kan vara hjälpsamt för stora extrakt som kan ta en lång tid.

### Skapa och interagera med flöden på webben

Nu kan du skapa flöden för att rengöra och förbereda dina data med antingen Tableau Prep Builder, Tableau Server eller Tableau Cloud. Anslut till dina data, skapa ett nytt flöde eller redigera ett befintligt flöde så sparas ditt arbete automatiskt medan du arbetar. Skapa utkastflöden som endast syns för dig eller publicera ditt flöde för att göra det tillgängligt för andra. Kör dina individuella flöden direkt från webben eller kör dina flöden automatiskt enligt ett schema med hjälp av Tableau Prep Conductor om du har Data Management-funktioner. Mer information finns i [Skapa och interagera med flöden på webben](https://help.tableau.com/current/online/sv-se/web_author_flows.htm).

### Organisera objekt i en samling (begränsad förhandsgranskning)

Samlingar är som spellistor som låter dig organisera ditt Tableau-innehåll. Skapa en privat samling för eget bruk eller skapa en offentlig samling som kan visas av andra användare på din plats. Mer information finns i [Organisera objekt i en samling](https://help.tableau.com/current/pro/desktop/sv-se/collections.htm).

Som tabelladministratör kan du styra om användare kan offentliggöra samlingar genom att ändra platsinställningen Tillåt offentliga samlingar.

Samlingar är tillgängliga som en begränsad förhandsversion för Tableau Cloud. Du kommer inte att se samlingar om inte din plats ingår i förhandsgranskningen. Om du är en Tableau-administratör och vill vara med på förhandsversionen kan du [registrera dig här](https://www.surveymonkey.com/r/WPJSL6D).

### Tableau Catalog-uppdateringar – en del av Data Management

Tableau Catalog ingår i de separat licensierade Data Management-funktionerna för Tableau Server och Tableau Cloud. Mer information finns i [Om Tableau Catalog](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).

Följande funktioner ingår i den här versionen:

**Administratörsvy för datakvalitetsvarningshistorik** – Platsadministratörer kan se hur datakvalitetsvarningar används på platsen med hjälp av administratörsvyn Datakvalitetsvarningshistorik. Mer information finns i [Historik om datakvalitetsvarning](https://help.tableau.com/current/online/sv-se/dm_adminview_dqw.htm).

**Se kvalitetsvarningsdetaljer i Tableau Desktop** – Tableau Desktop\-användare kan föra muspekaren över varningsikonen på Data-fliken för att visa detaljer om de datakvalitetsvarningar som påverkar data i arbetsboken. Mer information finns i [Ställa in en datakvalitetsvarning](https://help.tableau.com/current/online/sv-se/dm_dqw.htm).

**Mätvärden visas i ursprung och visar datakvalitetsvarningar** – Datakvalitetsvarningar visas nu för mätvärden som påverkas av en varning. Mätvärden visas även i Ursprungsverktyget vilket gör att du kan se hur ett mätvärde påverkas av dataändringar när du utför effektutvärderingar. Mer information finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm#metrics-appear-in-tableau-catalog).

### Tableau Prep Conductor-uppdateringar – en del av Data Management

Nu behövs bara Data Management för att schemalägga och övervaka flöden med Tableau Prep Conductor. Andra flödesrelaterade uppgifter kräver inte längre att du har Data Management. Du hittar mer information i [Tableau Prep Conductor](https://help.tableau.com/current/online/sv-se/prep_conductor_online_intro.htm).

### Analystillägg

Analystillägg låter dig utöka Tableaus dynamiska beräkningar i en arbetsbokmed programmeringsspråk som R och Python samt med andra verktyg och plattformar. Med de här inställningarna för slutpunkter kan du konfigurera analystillägg på din plats i Tableau Cloud. Läs mer i [Konfigurera anslutningar med analystillägg](https://help.tableau.com/current/online/sv-se/config_r_tabpy.htm).

### Adminstratörsvyn Användning och införande av Fråga data

Du kan nu se hur användare engagerar med Fråga data på en plats med den nya administratörsvyn Användning av Fråga data. Instrumentpanelen visar de viktigaste Fråga data-användarna, datakällorna och datakällägarna samt rubrikvärdemätvärden. Mer information finns i [Användning av Fråga data](https://help.tableau.com/current/online/sv-se/adminview_ask_data_usage.htm).

Tillagd i september och oktober 2020

### Bridge-scheman (äldre) har flyttat till en ny plats

För en extraktdatakälla som behöver använda ett Bridge-schema (äldre) för att hålla data aktuella kan du hitta och konfigurera ett Bridge-schema (äldre) från dess nya plats i menyn Åtgärder på sidan Datakälla. Mer information finns i [Konfigurera ett uppdateringsschema för ett privat nätverk](https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm).

![En Tableau Bridge-listrutemeny med alternativet att schemalägga med Bridge.](/tableau/current/sv-se/online/sv-se/Img/bridge_schedule_leg_actions_menu.png)

**Obs!** Rekommenderade scheman har inte bytt plats och är fortsatt integrerade med onlineuppdateringsscheman. Rekommenderade scheman är dock inte längre etiketterade som ”Rekommenderade” för att bättre återspegla integreringen. Alla Bridge-relaterade uppdateringar som beskrivs här har utformats för att fungera med den nya online-[schemaläggningen](https://help.tableau.com/current/online/sv-se/schedule_add.htm#Add).

### Anpassade scheman för extraktuppdatering

Scheman för extraktuppdatering kan nu anpassas helt och behöver inte längre väljas från en förfylld lista med scheman. Nu kan du skapa och hantera anpassade scheman per timme, dag, vecka och månad för extraktuppdateringar.

Mer information finns i [Schemalägga uppdateringar i Tableau Cloud](https://help.tableau.com/current/online/sv-se/schedule_add.htm).

### Inaktivera webbsideobjekt

Avmarkera Aktivera webbsidobjekt i platsinställningarna för att förhindra att objekt på instrumentpaneler visar mål-URL:er.

Lades till augusti 2020

### Ange platsens tidszon för extrakt

Standardtidszon för extraktbaserade datakällor i en plats är koordinerad universell tid (UTC). Platsadministratörer kan nu välja att ange en annan tidszon.

Mer information finns i [Ändra tidsinställningar](https://help.tableau.com/current/online/sv-se/tz_for_extracts.htm).

### Inaktivera automatiskt extraktuppdateringar för inaktiva arbetsböcker

I syfte att spara resurser kan Tableau automatiskt inaktivera extraktuppdateringsuppgifter för inaktiva arbetsböcker. Den här funktionen gäller endast fullständiga extraktuppdateringar, och inte inkrementella extraktuppdateringar. Den här funktionen gäller endast för uppdateringsscheman som körs veckovis eller oftare.

Mer information finns i [Inaktivera extraktuppdateringar för inaktiva arbetsböcker och datakällor automatiskt](https://help.tableau.com/current/online/sv-se/extract_auto_suspend.htm).

### Hantera licenser för användargrupper med Bevilja roll vid inloggning

Administratörer kan ange en minsta platsroll för användargrupper och välja Bevilja rollen vid inloggning när de skapar eller ändrar den användargruppen. Om du aktiverar Bevilja roll vid inloggning så minskar du manuellt arbete med att hantera licenser eftersom administratörer kan utse srollförmågor efter grupp och etablera licenser när en användare faktiskt behöver platdet. Genom att vänta med att bevilja licenser tills användare loggar in så kan administratörer effektivisera licensetablering utan att bevilja licenser till inaktiva användare. Mer information finns i [Bevilja licens vid inloggning](https://help.tableau.com/current/online/sv-se/grant_role.htm).

### Tagga inaktuellt innehåll för arkivering

Administratörsvyn Inaktuellt innehåll som introducerades i 2020.2 har nu en extra funktion som låter dig tagga innehåll som inaktuellt. Du kan därefter välja att arkivera taggat innehåll. Mer information finns i Inaktuellt innehåll.

### Tableau Catalog-uppdateringar – en del av Data Management

Tableau Catalog ingår i separat licensierade Data Management för Tableau Server och Tableau Cloud. Mer information om Tableau Catalog finns i [Om Tableau Catalog](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).

Följande funktioner ingår i den här versionen:

**Se datakvalitetsvarningar i Tableau Desktop** – När du öppnar en arbetsbok som har datakvalitetsvarningar i Tableau Desktop visas en varningsikon (antingen en blå cirkel eller en gul triangel med utropstecken) på fliken Data på arbetsbokens bladsida. Mer information finns i [Ställa in en datakvalitetsvarning](https://help.tableau.com/current/online/sv-se/dm_dqw.htm)

**Varningstypen Känsliga data har lagts till** – Du kan använda den här nya varningstypen för att ställa in en datakvalitetsvarning för känsliga data i din organisation. Mer information finns i [Ställa in en datakvalitetsvarning](https://help.tableau.com/current/online/sv-se/dm_dqw.htm)

**Inbäddade resurser listas i externa resurser** – Du kan nu se inbäddade resurser på sidan Externa resurser. Mer information finns i [Använda ursprung för effektanalys](https://help.tableau.com/current/online/sv-se/dm_lineage.htm#embedded-asset-appears-in-external-assets).

**Tagga externa resurser** – Lägg till taggar för databaser, tabeller och kolumner så att du bland annat kan tagga tabeller och kolumner med personligt identifierbar information (PII). Mer information finns i [Tagga objekt](https://help.tableau.com/current/pro/desktop/sv-se/tags.htm) i hjälpen för Tableau Desktop och webbredigering.

### Webbredigering och interaktion med vyer

Nya funktioner och förbättringar som rör webbredigering och interaktion med vyer på webben listas i [Nyheter i Tableau för användare](https://help.tableau.com/current/pro/desktop/sv-se/whatsnew_previous_versions_desktop_webauthor.htm#version-20203) och [Funktionsjämförelse mellan webbredigering och Tableau Desktop](https://help.tableau.com/current/pro/desktop/sv-se/server_desktop_web_edit_differences.htm). Du hittar ämnen som rör webbredigering och interaktion med vyer i [Använda Tableau på webben](https://help.tableau.com/current/pro/desktop/sv-se/web_author_home.htm).

Lades till juni 2020

### Tableau Bridge

**Ingen installation eller uppgradering av Bridge krävs – för utgivare**

För utgivare som arbetar uteslutande med datakällor som ansluter till lokala relationsdata behöver du inte längre underhålla din aktuella klient eller uppgradera till den senaste. Så länge du migrerar dina uppdateringsscheman med rekommenderade scheman (nästa punkt) och din administratör har installerat och konfigurerat minst en Bridge 2020.2-klient har du allt du behöver. Mer information finns i [Konfigurera ett uppdateringsschema för ett privat nätverk](https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm).

**Integrerade uppdateringsscheman**

Uppdateringsscheman för Bridge är nu integrerade i uppdateringsscheman för Tableau Cloud. För utgivare innebär integrerade uppdateringsscheman, så kallade Rekommenderade scheman, att:

- du har mer kontroll och flexibilitet att hantera dina egna datakällor,
- du har mindre behov av platsadministratörer för vissa hanteringsaktiviteter för datakällor, till exempel uppdatering av inloggningsuppgifter för anslutningar.

![Dialogrutan Schemalägg en extraktuppdatering, med rekommenderade uppdateringsscheman.](/tableau/current/sv-se/online/sv-se/Img/bridge_schedule_rec.png)

Mer information finns i [Uppdateringsscheman för Bridge jämfört med äldre Bridge-scheman](https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm#schedules).

**Hålla privata molndata aktuella**

Använd Bridge för att hålla molndata som endast är tillgängliga inifrån ett privat nätverk aktuella. Mer information finns i [Ansluta till privata molndata](https://help.tableau.com/current/online/sv-se/to_bridge_vpc.htm)

**Poolning aktiverad för extraktuppdateringar**

Klienter kan poola extraktuppdateringar, utöver live-frågor, över samtliga klienter med 2020.2 i nätverket. För platsadministratörer innebär poolning av extraktuppdateringar följande:

- Du kan fokusera på att tillhandahålla tillgänglighet, dataflöde och fördröjning.
- Du kan optimera sammansättningen av din klientpool så att den matchar egenskaperna hos dina arbetsbelastningar för live-frågor och extraktuppdateringar.

Mer information finns i [Konfigurera pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm).

**Uppdaterad inställningssida**

För platsadministratörer innebär sidan Förenklade Bridge-inställningar att de kan konfigurera vilka klienter som ska inkluderas i eller exkluderas från poolen och visa en varningsikon för att göra det lättare att veta vilka klienter som behöver uppgraderas till den senaste versionen. Mer information finns i [Konfigurera pooler](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#registered).

![En tabell som visar klienters anslutningsstatus.](/tableau/current/sv-se/online/sv-se/Img/bridge_settings_pooling_warning.png)

**Obs!** Varningsikonen visas endast när det finns en nyare klient tillgänglig för hämtning. Varningsikonen indikerar inte problem med klienten eller relaterade bryggdatakällor.

Lades till maj 2020

### Uppdateringar av platskapacitet för extraktuppdateringar

För att förbättra platsprestandan och säkerställa att schemaläggningen är konsekvent tilldelas platserna daglig och samtidig uppdateringskapacitet. Mer information finns i [Tableau Cloud-kapacitet](https://help.tableau.com/current/online/sv-se/to_site_capacity.htm).

### Använda relationer för att kombinera data för flertabellsanalys

Relationer är ett nytt, flexibelt sätt att kombinera data för flertabellsanalys i Tableau. Datakällor stöder nu flertabellsdatamodeller i ett nytt logiskt lager. Tableau känner igen de olika tabellerna i din datakälla och utför aggregeringar på inbyggd detaljnivå för varje tabell.

Skapare kan kombinera tabeller med hjälp av relationer. När du använder relationer mellan logiska tabeller blir det enklare att utforska och analyser flertabellsdata på rätt detaljnivå utan att behöva skriva specialiserade beräkningar för att styra aggregeringar som genomsnitt och totalsummor.

Du behöver inte ange kopplingstyper för relationer. De väljs automatiskt i samband med analysen baserat på fälten och kontexten för analysen i arbetsbladet.

**OBS**! Din arbetsbok måste använda en inbäddad datakälla för att du ska kunna redigera relationer på Datakälla-sidan i webbredigering i Tableau Server eller Tableau Cloud. Du kan inte redigera datamodellen för en publicerad datakälla.

Flera delar av Tableaus gränssnitt har uppdaterats för att ge stöd för analys av flera tabeller. Sidan Datakälla (arbetsyta, datarutnät), fönstret Visa data och rutan Data i arbetsbladet har alla uppdaterats för att ge stöd för analys av flera tabeller. Mer information finns i [Ändringar av olika delar i gränssnittet](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_whatschanged.htm#data-source-page-changes).

**OBS**! Visa data-kolumnordningen har ändrats i Tableau 2020.2 och senare. Den här ändringen krävs för att stödja relationer och logiska tabeller. Information finns i [Ändringar i Visa data-kolumnordningen i Tableau 2020.2 och senare](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_whatschanged.htm#ViewDataColOrderChange).

Mer information om relationer och ändringar av datakällor finns i dessa ämnen:

- [Vad har ändrats med datakällor och analyser i 2020.2](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_whatschanged.htm)
- [Frågor om relationer, datamodellen och datakällor i 2020.2](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_faq.htm)
- [Tableaus datamodell](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel.htm)
- [Relatera dina data](https://help.tableau.com/current/pro/desktop/sv-se/relate_tables.htm) och [Optimera relationer med prestandaalternativ](https://help.tableau.com/current/pro/desktop/sv-se/datasource_relationships_perfoptions.htm)
- [Så här fungerar analyser med datakällor med flera tabeller som använder relationer](https://help.tableau.com/current/pro/desktop/sv-se/datasource_multitable_analysis_overview.htm)
- [Felsök flertabellsanalys](https://help.tableau.com/current/pro/desktop/sv-se/datasource_multitable_analysis_overview.htm#Troubles)
- [Genomgång: Var inte rädd för relationer](https://help.tableau.com/current/pro/desktop/sv-se/datasource_dont_be_scared.htm)

Läs även det här Tableau-blogginlägget: [Relationer del 1: Vi presenterar ny datamodellering i Tableau](https://www.tableau.com/sv-se/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)

### Skapa mätvärden för att spåra data

Mätvärden kan hjälpa användare spåra ändringar i deras data. Användare kan skapa mätvärden från en vy och använda dem för att övervaka viktiga siffror som daglig försäljning. Information om hur användare skapar mätvärden finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm).

![Flera mätvärden i ett rutnät](/tableau/current/sv-se/online/sv-se/Img/metrics_grid.png)

Tableau Cloud-administratörer kan se till att användare kan skapa eller inaktivera mätvärden för platsen. Mer information finns i [Konfigurera för mätvärden](https://help.tableau.com/current/online/sv-se/metrics_admin.htm).

### Lägga till en uppsättningskontroll så att användare snabbt kan ändra medlemmar i en uppsättning

Med Uppsättningskontroll kan din publik välja medlemmar i en uppsättning utan att behöva redigeringsläge. Användare kan enkelt lägga till eller ta bort uppsättningsmedlemmar genom att interagera direkt med kortet i vyn. Tillsammans med Uppsättningsåtgärder har du här två kraftfulla komplementfunktioner som gör det lätt att visualisera den uppsättning du är intresserad av.

Mer information finns i [Skapa uppsättningar](https://help.tableau.com/current/pro/desktop/sv-se/sortgroup_sets_create.htm) eller läs blogginlägget [Kraftfull analys i ett användarvänligt paket med uppsättningskontroll](https://www.tableau.com/sv-se/about/blog/2020/4/powerful-analytics-user-friendly-package-set-control).

### Lägga till eller ta bort värden i en uppsättning genom att interagera direkt med visualiseringen

Med Uppsättningsåtgärder kan du och din publik nu använda själva visualiseringen för att stegvis lägga till eller ta bort värden från en uppsättning. Interagera bara med visualiseringen och välj vilka markeringar som ska ingå eller uteslutas. Tillsammans med den nya funktionen Uppsättningskontroll har du två kraftfulla sätt att få en djupare insikt i dina data.

Mer information finns i [Uppsättningsåtgärder](https://help.tableau.com/current/pro/desktop/sv-se/actions_sets.htm).

### Överför och öppna arbetsböcker med en webbläsare

Användare kan nu ladda upp en Tableau-arbetsbok till din Tableau-plats utan att publicera via Tableau Desktop, REST API eller TabCmd. På en Tableau-plats kan användare med rollerna Creator eller Explorer (kan publicera) välja Ny > Överföring av arbetsbok för att överföra en .twb- eller .twbx-fil (upp till 50 MB) till ett projekt. Mer information finns i [Ladda upp arbetsböcker till en Tableau-plats](https://help.tableau.com/current/pro/desktop/sv-se/upload.htm).

![En meny med alternativ för att skapa ett nytt projekt, en ny arbetsbok eller ett nytt flöde, eller ladda upp en befintlig arbetsbok.](/tableau/current/sv-se/online/sv-se/Img/uploadworkbook.png)

### Åtkomst till mallar för instrumentpanel från startsidan i Tableau Cloud

Platsadministratör har nu åtkomst till mallar för instrumentpanel från startsidan i Tableau Cloud. Använd dessa fördesignade instrumentpaneler för att snabbt visualisera data från vanliga affärsprogram som Salesforce eller ServiceNow ITSM. Mer information finns i [Använd acceleratorer för att snabbt visualisera data](https://help.tableau.com/current/online/sv-se/accelerators.htm).

### Tableau Catalog-uppdateringar – en del av Data Management

Tableau Catalog ingår i separat licensierade Data Management-funktioner för Tableau Server och Tableau Cloud. Mer information om Tableau Catalog finns i [Om Tableau Catalog](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).

Följande funktioner ingår i den här versionen:

**Öka synligheten för viktiga varningar** – Du kan ställa in att en datakvalitetsvarning är väldigt synligt så att användare av en visualisering som påverkas av varningen får en avisering och varningen visas i en mer framträdande gul färg på andra platser i Tableau. Mer information finns i [Ställa in en datakvalitetsvarning](https://help.tableau.com/current/online/sv-se/dm_dqw.htm) och Använd datainformation för att se visualiseringsinformation i [Utforska och analysera data i en vy](https://help.tableau.com/current/pro/desktop/sv-se/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) i hjälpen för Tableau Desktop och webbredigering.

**Instrumentpaneler visas i ursprungspanelen** – När du väljer Instrumentpaneler-objektet i ursprung kan du se en lista med instrumentpaneler nedströms. Mer information finns i [Använda ursprung för effektanalys](https://help.tableau.com/current/online/sv-se/dm_lineage.htm).

**Filtrera externa resurser efter Certifierade och datakvalitetsvarningar** – Utöver att använda sökning för att snäva av dina val för Externa resurser kan du nu filtrera databaser, filer och tabeller efter Certifierad och efter datakvalitetsvarningar.

**Fler filter vid anslutning** – När du ansluter till data så kan du filtrera databaser och tabellen efter anslutningstyp.

### Mer information i nyheter

Andra nya funktioner och förbättringar relaterade till webbredigering och interaktion med vyer på webben finns listade i [Nyheter i Tableau för användare](https://help.tableau.com/current/pro/desktop/sv-se/whatsnew_previous_versions_desktop_webauthor.htm#version-20202) och [Funktionsjämförelse mellan webbredigering och Tableau Desktop](https://help.tableau.com/current/pro/desktop/sv-se/server_desktop_web_edit_differences.htm). Du hittar ämnen som rör webbredigering och interaktion med vyer i [Använda Tableau på webben](https://help.tableau.com/current/pro/desktop/sv-se/web_author_home.htm).

Lades till februari 2020

### Uppdatera parametrar automatiskt med dynamiska parametrar

Nu kan du ange att en parameters nuvarande värde är resultatet av en enkelvärdes, vyoberoende beräkning. Dessutom kan du uppdatera en parameterlista med värden (eller domän) baserat på datakälla-kolumnen. Det innebär att varje gång som arbetsboken öppnas och Tableau ansluter till den datakälla som parametern refereras till så kommer varje ställe i arbetsboken som refererar till parametern att använda det senaste värdet eller den senaste domänen.

Du hittar mer information i [Skapa parametrar](https://help.tableau.com/current/pro/desktop/sv-se/parameters_create.htm).

### Automatisera användaretablering och gruppsynkronisering via en extern identitetsprovider

Du kan automatiskt lägga till eller ta bort användare från Tableau Cloud eller lägga till eller ta bort medlemmar från grupper med hjälp av en identitetsprovider (IdP). Tableau Cloud IdP-baserad användarhantering bygger på SCIM-standarden (System for Cross-domain Identity Management), en öppen standard för automatiserat utbyte av information om användaridentiteter. För närvarande stöder vi SCIM med följande IdP:er:

- Okta
- OneLogin

SCIM används för att etablera användare i molnprogram såsom Tableau Cloud. Moln-IdP:er hanterar användaridentiteter centralt, inklusive tilldelning av användare till program och grupper. IdP:n använder SCIM-standarden för att säkerställa att ”nedströmsprogram” hålls synkroniserade med de etableringstilldelningar som konfigurerats med identitetsprovidern. Att hantera användare på detta sätt förbättrar säkerheten och kan avsevärt minska mängden manuellt arbete som Tableau Cloud\-platsadministratörer måste utföra för att hantera platsanvändare och gruppmedlemskap.

Mer information finns i [SCIM](https://help.tableau.com/current/online/sv-se/scim_config_online.htm).

### Stöd för inloggningsbaserad licenshantering

Med Inloggningsbaserad licenshantering kan du hantera licenser för användare med rollen Creator på Tableau Server och Tableau Cloud. Användare med rollerna Explorer eller Viewer kan inte använda den här funktionen. Om du använder rollbaserade prenumerationer med Tableau Server eller Tableau Cloud kan du förenkla din licenshantering med hjälp av inloggningsbaserad licenshantering och eliminera separata Tableau Desktop\- och Tableau Prep Builder\-produktnycklar. Du behöver bara hantera en eller flera produktnycklar för lokala Tableau Server eller, som i fallet med Tableau Cloud, behöver du inte hantera några produktnycklar alls.

Mer information finns i [Aktivera Tableau med hjälp av inloggningsbaserad licenshantering](https://help.tableau.com/current/online/sv-se/license_lblm.htm).

### Uppdateringar av dialogrutan Behörighet

Ange behörigheter snabbare med den nya dialogrutan för behörigheter. Nya [mallar](https://help.tableau.com/current/online/sv-se/permissions.htm#templates) för behörighett och kapacitetsgrupperingar matchar vanliga användarscenarion. Det är enklare än någonsin att redigera behörighetsregler med direkt redigering – dubbelklicka för att starta redigeringsläge. Sök efter grupper och användare samtidigt utan att förhandsmarkera ditt val. [Kopiera](https://help.tableau.com/current/online/sv-se/permissions.htm#copy-and-paste-permissions) en anpassad behörighetsregel och klistra in den för en annan grupp eller användare. Och lämna över projekthantering till [Projektledare](https://help.tableau.com/current/online/sv-se/permissions.htm#set-a-project-leader) på ett mer intuitivt sätt med den nya inställningen. Mer information om behörigheter finns i [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm).

### Lås kapslade projekt

Det är mer flexibelt att reglera behörigheter. Projektbehörigheter kan låsas oberoende för kapslade projekt. Projekt på övre nivån kan agera som organisationsbehållare för projekt med olika behörighetsmodeller. Icke-administratörer kan skapa nya låsta projekt. Mer information finns i [Låsa innehållsbehörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#lock-content-permissions).

### Inställningen **Kör nu**

Med den här nya inställningen kan administratörer konfigurera om användare ska tillåtas eller blockeras från att köra extraktuppdateringar, flödeskörningar och prenumerationer manuellt. Inställningarna för Kör nu finns på sidan Allmänna inställningar och är som standard inställda på att låta användare köra jobb manuellt.

### Tableau Catalog-uppdateringar – en del av Data Management

Tableau Catalog ingår i de separat licensierade Data Management-funktionerna för Tableau Server och Tableau Cloud. Mer information om Tableau Catalog finns i [Om Tableau Catalog](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).

Följande funktioner ingår i den här versionen:

**Tillagda kopplingar** – anslut till mera data från externa resurser. Vi har lagt till stöd för följande kopplingar: Google Big Query, Google Drive, Google Sheets, Box, Dropbox och OneDrive.

**Skapa arbetsböcker** – Skapa en arbetsbok från sidan Externa resurser eller från en databas eller tabellsida för Catalog-stödda kopplingar. Mer information finns i Tableau Catalog-användare skapar arbetsböcker från externa resurser i [Skapare: Kom igång med webbredigering](https://help.tableau.com/current/pro/desktop/sv-se/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets) i hjälpen för Tableau Desktop och webbredigering.

**Filtrera efter Certifierad och datakvalitetsvarningar** – Filtrera datakällor, databaser, filer och tabeller efter Certifierad, filtrera datakällor efter kopplingar och filtrera databaser och tabeller efter datakvalitetsvarningar. Mer information finns i Öppna sidan Anslut till data i [Creators: Ansluta till data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_connect.htm#open-the-connect-to-data-page) eller i Anslut från Tableau Desktop i [Anslut till data med hjälp av Tableau Server eller Tableau Cloud](https://help.tableau.com/current/pro/desktop/sv-se/examples_tableauserver.htm#connect-from-tableau-desktop) i hjälpen för Tableau Desktop och webbredigering.

**Förbättrad Datainformation-panel** –

- Se ett miniatyrdiagram med antalet gånger ett blad eller en instrumentpanel har visats de senaste 12 veckorna.
- Se enkelt att det finns Varningar på en vy.
- Expandera ett fält och se dess metadata som beskrivning eller beräkning.
- När ett fält i en arbetsbok ärver sin beskrivning ser du var beskrivningen kommer ifrån.
    
    Mer information finns i Använd Datainformation för att se information om visualiseringar i [Utforska och analysera data i en vy](https://help.tableau.com/current/pro/desktop/sv-se/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) i hjälpen för Tableau Desktop och webbredigering.

Lades till oktober 2019

### Webbredigering och interaktion med vyer

En omfattande lista över nya funktioner och förbättringar relaterade till webbredigering och interaktion med vyer på webben finns listade under ”Förbered, författa och visa data på webben” i [Nyheter i Tableau för användare](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#whatsnew_desktop.htm) och [Funktionsjämförelse mellan webbredigering och Tableau Desktop](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#server_desktop_web_edit_differences.htm). Du hittar ämnen som rör webbredigering och interaktion med vyer i [Använda Tableau på webben](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#web_author_home.htm).

### Rekommendationer för vyer

Tableau Cloud ger nu rekommendationer för vyer som hjälper användare att upptäcka relevant innehåll. Mer information om dessa rekommendationer finns i [Utforska rekommenderade vyer.](https://help.tableau.com/current/pro/desktop/sv-se/recommendations.htm)

Du kan kontrollera om rekommendationer visas på din plats, eller om användarnamn visas på rekommendationsverktygstips, genom att justera alternativen under Rekommendationer för vyer på sidan Inställningar.

### Förbättringar av tabellvisualiseringar

Författare kan nu skapa breda tabeller med upp till 50 kolumner. Breda tabeller med diskreta fält kan nu också rullas i sidled. Mer information finns i [Definiera tabellstruktur](https://help.tableau.com/current/pro/desktop/sv-se/formatting_tableoptions.htm). Se även det här inlägget om [50-kolumnstabeller](https://datavis.blog/2019/10/07/50-column-tables/) från Tableaus Public Ambassador Marc Reid på [datavis.blog](https://datavis.blog/).

### Skapa extrakt på webben

Nu kan du skapa extrakt i webbläsaren utan att använda Tableau Desktop. Mer information finns i [Skapa extrakt på webben](https://help.tableau.com/current/online/sv-se/datasource_extract.htm). Du kan även använda de nya kommandona `createextracts` och `deleteextracts` i tabcmd för att skapa eller ta bort extrakt för en publicerad arbetsbok eller datakälla. Mer information finns i [tabcmd-kommandon](https://help.tableau.com/current/online/sv-se/tabcmd_cmd.htm).

### Hämta vyinläsningstider med Admin Insights (beta)

Instrumentpanelen Viz Load Time Drilldown och datakällan TS Web Requests ingår i den senaste versionen av Admin Insights. Du kan använda båda resurserna för att hjälpa användare som redigerar vyer att bättre förstå upplevelsen hos de användare som använder vyerna. Mer information finns i [Utforska den färdiga arbetsboken](https://help.tableau.com/current/online/sv-se/adminview_insights.htm#dashboards) och [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm#datasources).

Instrumentpanelen och datakällan är tillgängliga för dig _på begäran_ som betafunktioner i versionen. Om du vill ansluta dig till betaversionen eller dela med dig av tankar och idéer om det nya Admin Insights-innehållet loggar du in på webbplatsen för [tidig feedback](https://prerelease.tableau.com/key/online_admin).

### Avaktivera e-post aviseringar när Tableau Bridge klienter inte körs

Om schemalagda uppdateringar verkar köras utanför schemat eller om du vill stoppa aviseringar om klienter som inte körs kan du inaktivera e-postaviseringar. Mer information finns i [Ändra Bridge-klientinställningar](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm#notrunning).

### Begär åtkomst

Användare kan nu begära åtkomst att se ett projekt, en arbetsbok eller vy när de inte har visa-behörighet. När någon begär åtkomst till innehåll vidarebefordrar Tableau ett e-postmeddelande till den person som styr behörigheter för det innehållet med information om begäran och instruktioner för hur man utför behörighetsändringar. Information om hur du hanterar behörigheter finns i [Behörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm).

### Begränsa synligheten för användarinformation

Med inställningen Användarsynlighet kan administratörer hantera huruvida användare med rollerna Viewer och Exporer ser andra användare och grupper på platsen, vilket kan vara viktigt för platser som används av flera klienter. När användarsynlighet har ställts in som Begränsad, kan Explorers och Viewers inte se information om andra användare, inklusive alias, projektägarskap, kommentarer och mer. Creators och administratörer (inklusive Platsadministratör – Explorer) kan fortfarande se användarinformation. Som standard är användarsynlighet inställt på fullständig. Mer information finns i [Hantera användarsynlighet för platsen](https://help.tableau.com/current/online/sv-se/user_visibility.htm).

### Aktivera eller inaktivera Fråga data för en plats.

Som platsadministratör kan du styra tillgängligheten för Fråga data i Allmänt\-området i platsinställningarna. Mer information finns i [Inaktivera eller aktivera Fråga data för en webbplats](https://help.tableau.com/current/online/sv-se/ask_data_enable.htm).

### Hantera tillägg i Sandbox-läge

Tableau stöder nu tillägg i Sandbox-läge vilka är en ny typ av instrumentpanelstillägg som körs i en skyddad miljö hos Tableau. Precis som nätverksaktiverade tillägg är tillägg i Sandbox-läge webbprogram som körs i anpassade instrumentpanelszoner och kan interagera med resten av instrumentpanelen med hjälp av [Tableau tilläggs-API](https://tableau.github.io/extensions-api/). Nätverksaktiverade tillägg har full åtkomst till webben, men tillägg i Sandbox-läge kan inte dela data eller ringa nätverkssamtal utanför Tableau. Med tillägg i Sandbox-läge får Tableau-användare och -administratörer en ny säkerhetsnivå.

Läs mer om att styra tillägg i [Hantera instrumentpanels- och visualiseringstillägg i Tableau Cloud](https://help.tableau.com/current/online/sv-se/dashboard_extensions_server.htm). Mer information om tilläggssäkerhet och distributionsstrategier finns i [Säkerhet för tillägg](https://help.tableau.com/current/server/sv-se/security_extensions.htm) i Tableau Server-hjälpen.

Lades till september 2019

### Stöd för italienska har lagts till

Tableau har lagt till stöd för italienska. Du kan nu ange att Tableau ska visa användargränssnittet på ett av elva språk:

- Kinesiska (förenklad)
- Kinesiska (traditionell)
- Engelska (Storbritannien)
- Engelska (USA)
- Franska
- Tyska
- Italienska
- Japanska
- Koreanska
- Portugisiska
- Spanska

Mer information finns i [Ändra språk och nationella inställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm#change-language-and-locale) i Tableaus användarhjälp.

Förutom stöd för italienska i alla Tableau-produkter så finns även hjälpen tillgänglig på följande språk. Om du vill läsa hjälpen på ditt språk går du längst ned på [Tableau-hjälpsidan](https://www.tableau.com/sv-se/support/help) på Tableau-webbplatsen och väljer språk från sidfoten.

![Meny med språkalternativ](/tableau/current/sv-se/online/sv-se/Img/language_footer_generic.png)

### Tableau Data Management

Data Management-funktioner är tillgängliga genom en ny licens som hjälper kunder att hantera Tableau-innehåll och -datatillgångar i sina Tableau Server- eller Tableau Cloud-miljöer. Tableau Prep Conductor och Tableau Catalog ingår med Data Management. Mer information finns i [Om Data Management](https://help.tableau.com/current/online/sv-se/dm_overview.htm).

### Tableau Prep Conductor– ingår i Data Management

Tableau Prep Conductor ingår i de separat licensierade Data Management-funktionerna för Tableau Server och Tableau Cloud. Tableau Prep Conductor utnyttjar schemaläggnings- och spårningsfunktionen i Tableau Server så att du kan automatisera körningsflöden så att de uppdaterar flödesutdata istället för att logga in på Tableau Prep för att manuellt köra individuella flöden när dina data ändras. Du hittar mer information i [Tableau Prep Conductor](https://help.tableau.com/current/online/sv-se/prep_conductor_online_intro.htm).

### Funktioner i Tableau Catalog – ingår i Data Management

Tableau Catalog ingår i de separat licensierade Data Management-funktionerna för Tableau Server och Tableau Cloud och ger dig en rad olika funktioner inom datahantering. Med Tableau Catalog kan du upptäcka data, kuratera dataresurser, informera om datakvalitet, utföra konsekvensanalyser och spåra ursprunget för data som används i Tableau-innehåll. Mer information finns i [Om Tableau Catalog](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).

### Tableaus metadata-API

Om du är en utvecklare och är intresserad av att komma åt metadata som indexeras av eller visas i Tableau Catalog kan du läsa [Hjälp för Tableau Metadata API](https://help.tableau.com/current/api/metadata_api/sv-se/index.html).

### Utforska och inspektera vyer med Förklara data

Inspektera, upptäck och gräv ner dig i markeringar i en visualisering med Förklara data. Förklara data ger dig ett nytt fönster mot dina data genom att ge förslag på statistiska förklaringar på en vald markering, inklusive potentiellt relaterade data från datakällan som inte finns i den aktuella vyn.

Creator- och Explorer-användare med redigeringsbehörighet kan använda Förklara data när de redigerar en vy i Desktop eller redigerar en vy på webben i Tableau Cloud eller Tableau Server.

Förklaringar ger dig information och visualiseringar om de datapunkter som kan påverka markeringsvärdet. Du kan därefter öppna visualiseringar för ytterligare utforskande. Mer information finns i [Inspektera en vy med Fråga data](https://help.tableau.com/current/pro/desktop/sv-se/explain_data.htm) i Tableaus användarhjälp.

![Välj en markering och därefter Förklara data för att få veta mer om underliggande data.](/tableau/current/sv-se/online/sv-se/Img/explaindata_overview.gif)

### Fråga data-förbättringar

Användare kan nu bädda in Fråga data på HTML-sidor, justera filter för relativa datum och se övre och nedre extremvärden i dess sammanhang. Mer information finns i [Skapa vyer automatiskt med Fråga data](https://help.tableau.com/current/pro/desktop/sv-se/ask_data.htm) i Tableaus användarhjälp.

![Inbäddningsikonen är markerad i en del av en instrumentpanel.](/tableau/current/sv-se/online/sv-se/Img/ask_data_embed.png)

Datakällornas ägare och Tableau-administratörer kan nu lägga till synonymer för fältvärden utöver fältnamnet. Mer information finns i [Optimera data för Fråga data](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_optimize.htm) i Tableaus användarhjälp.

![Ett fönster med information för fältet Bransch, med 85 unika värden expanderade för att visa exempel på branschvärden och deras synonymer. Till exempel visas långivare och kreditföreningar som synonymer för bankbranschen.](/tableau/current/sv-se/online/sv-se/Img/ask_data_value_synonyms_expanded.png)

### Jobbhantering

Platsadministratörer kan nu visa, övervaka och hantera jobb. Mer information finns i [Hantera bakgrundsjobb i Tableau Cloud](https://help.tableau.com/current/online/sv-se/server_backgrounder_job_management.htm).  

Lades till maj 2019

### Välj bland tio olika språk för Tableau

Tableau har lagt till stöd för två nya språk, kinesiska (traditionell) och engelska (Storbritannien). Du kan nu ange att Tableau ska visa användargränssnittet på ett av tio språk:

- Kinesiska (förenklad)
- Kinesiska (traditionell)
- Engelska (Storbritannien)
- Engelska (USA)
- Franska
- Tyska
- Japanska
- Koreanska
- Portugisiska
- Spanska

Mer information finns i [Ändra språk och nationella inställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm#change-language-and-locale) i Tableaus användarhjälp.

Förutom stöd för två nya språk i alla Tableau-produkter så finns hjälpen även tillgänglig på följande språk. Om du vill läsa hjälpen på ditt språk går du längst ned på [Tableau-hjälpsidan](https://www.tableau.com/sv-se/support/help) på Tableau-webbplatsen och väljer språk från sidfoten.

![Meny med språkalternativ](/tableau/current/sv-se/online/sv-se/Img/language_footer.png)

### Hjälpdesign

En blå Skicka feedback\-ikon visas längst ned till höger på alla hjälpsidor för att göra det enklare för dig att skicka feedback om innehållet i ett ämne. Klicka på ikonen och berätta för oss om ämnet är till hjälp samt kommentera om vad som kan förbättras.  

### Använd Admin Insights för att skapa anpassade administratörsvyer

Aktivera Admin Insights-projektet för din plats för att skapa anpassade administratörsvyer om övergången till Tableau Cloud, platstrafik, licensallokering med mera. Mer information finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

### Konfigurera e-postaviseringar om ofullständiga extraktuppdateringar

Om du är ägare till en extraktdatakälla vars schemalagda uppdateringar utförs av Tableau Bridge kan du ange att Tableau Cloud ska skicka e-postaviseringar om ofullständiga uppdateringar. Mer information finns i [Ändra Bridge-klientinställningar](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm#refresh-alert).

### Förbättringar i Tableau Bridge

Här är ytterligare några förbättringar i Tableau Bridge-klienten och -arbetsflödet.

- Gå till Tableau Bridge-relaterade administratörsvyer från klientmenyn.
- Identifiera snabbt om live-frågor stöds direkt från klienten.
    
    ![Tableau Bridge länkat till datakällor med liveanslutningar inaktiverade på platsen.](/tableau/current/sv-se/online/sv-se/Img/bridge_client_livequery_disabled.png)
- Ta emot e-postaviseringar när en schemalagd uppdatering inte kan starta eftersom klienten inte körs.  
    **Obs!** Efter uppgraderingen Tableau Cloud till version 2019.2 kan vissa ägare av datakällor se en ökning av meddelanden om att Tableau Bridge-klienter inte körs. Mer information finns i [Schemalagda uppdateringar verkar köras utanför schemat:](https://help.tableau.com/current/online/sv-se/to_bridge_troubleshoot.htm#notrunning).

### Fråga data-förbättringar

För användare kan du nu ställa frågor med samtalsspråk, använda enkla beräkningar och skapa flera blad. Mer information finns i [Skapa vyer automatiskt med Fråga data](https://help.tableau.com/current/pro/desktop/sv-se/ask_data.htm) i Tableaus användarhjälp.

![Ett sökfält för att lägga till fält eller filter i en visualisering.](/tableau/current/sv-se/online/sv-se/Img/ask_data_adjust_textbox.png)

För datahanterare och platsadministratörer:

- Ord som ”år” och ”datum” är reserverade för analysfunktioner och bör undvikas i fältnamn.
- Möjligheten att lägga till synonymer för fältnamn är nu begränsad till ägare av datakällor och Tableau-administratörer, vilket ger användarna en mer konsekvent upplevelse.
- En instrumentpanel för användningsanalys visar de mest populära frågorna, de främsta användarna och annan användbar information.
    
    ![En instrumentpanel som presenterar analyser av Fråga data-användning, som unika användare, användarfrågor, föreslagna resultat, användning över tid, toppanvändare och toppfält.](/tableau/current/sv-se/online/sv-se/Img/ask_data_usage_viz.png)

Mer information finns i [Optimera data för Fråga data](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_optimize.htm) i Tableaus användarhjälp.

### Förbättringar av startsida och navigering

För användare och administratörer gör nya navigeringsändringar och sidor det enklare att komma igång och hitta relevant innehåll:

- Använd den nya startsidan för att komma åt de senaste vyerna, hitta favoritinnehåll och se vad som är populärt på platsen. Välkomstbannern och åtgärderna är skräddarsydda efter platsroll för att hjälpa användarna att komma igång.

![Innehållsöversikt för startsidan](/tableau/current/sv-se/online/sv-se/Img/home_overview.png)

- Dedikerade sidor för favoriter och senaste ger användare åtkomst till deras viktigaste innehåll. Använd sorterings- och filtreringsalternativen till höger på varje sida för att hitta relevant innehåll.
- Med den nya vänstra navigeringspanelen kan användarna snabbt hoppa mellan viktiga sidor på platsen, inklusive sidan Utforska, där de kan se allt platsinnehåll på samma plats. Panelen anpassar sig till olika skärmstorlekar och kan minimeras.

![Navigeringsrutan minimeras](/tableau/current/sv-se/online/sv-se/Img/Site_menu.gif)

- När användare visar eller skapar en visualisering försvinner den vänstra navigeringspanelen för att skapa mer utrymme för analys. Det kompakta sidhuvudet gör det enkelt att navigera genom projekthierarkin, söka på platsen och komma åt favoriter efter behov.

Mer information finns i [Ta en rundtur på din Tableau-plats](https://help.tableau.com/current/pro/desktop/sv-se/navigating.htm) i Tableaus användarhjälp.

### Aviseringssidopanel

När användare väljer Aviseringar i valfri vy, visar en ny panel aviseringar som redan finns för visualiseringen. Om du vill skapa en avisering som är synlig för andra väljer du Visa för andra när du skapar aviseringen. Aviseringar som skapats innan 2019.2 är inte synliga för andra, men de kan uppdateras så de är det. Mer information finns i [Skicka datadrivna aviseringar från Tableau Cloud eller Tableau Server](https://help.tableau.com/current/pro/desktop/sv-se/data_alerts.htm) i användarhjälpen för Tableau.

### Anpassade vyer som stöds för rollen Viewer

Tidigare krävdes en Creator- eller Explorer-licens för att skapa anpassade vyer men nu kan även Viewers skapa dem. Mer information finns i [Använda anpassade vyer](https://help.tableau.com/current/pro/desktop/sv-se/customview.htm) i Tableaus användarhjälp.

### Ange en standardstartsida för platsen

Administratörer kan ange en standardstartsida för alla på en plats. När en platsanvändare loggar in på Tableau Cloud hamnar de på den startsida som administratören har valt. Mer information finns i [Ange standardstartsida för alla användare](https://help.tableau.com/current/online/sv-se/maintenance_startpg.htm).

### Förbättringar av webbredigering

- Lägg till en lagrad procedur med parametrar när du skapar en datakälla.
- Se statusfältet i webbredigeringen för att hitta information om vyn, inklusive valda markeringar jämfört med totala markeringar, rader och kolumner samt sammanställningar. Mer information om statusfältet finns i [Information i statusfältet](https://help.tableau.com/current/pro/desktop/sv-se/environment_workspace.htm#StatusBar) i användarhjälpen för Tableau.
- Ändra ett fälts sammanställning med hjälp av listrutan. Högerklicka + dra (i macOS, vänsterklicka + alternativ + dra) ett fält på valfritt kort eller hylla och välj en sammanställningstyp. Detta drar fältet till kortet eller hyllan med den valda sammanställningen.
- Skapa, redigera och ta bort parametrar.

Lades till februari 2019

### Förbättrad innehållsbläddring

Du har ett nytt sätt att bläddra bland delat innehåll. När du öppnar ett projekt kommer du att kunna se allt innehåll i projektet – arbetsböcker, vyer, datakällor och kapslade projekt – i ett enskilt rutnät eller en lista. Det är enklare att hitta innehåll eftersom du inte längre behöver navigera igenom olika sidor för olika innehållstyper. Mer information finns i [Ta en rundtur på din Tableau-plats](https://help.tableau.com/current/pro/desktop/sv-se/navigating.htm).

![Projekt som visar en blandning av innehållstyper](/tableau/current/sv-se/online/sv-se/Img/mycontent_project.png)

### Fråga data för att skapa en visualisering automatiskt

Fråga data introducerar ett helt nytt sätt att interagera med dina data. Du kan skriva en fråga och få svar direkt i Tableau. Svaren kommer som automatiska datavisualiseringar, och du behöver inte dra och släppa fält manuellt eller förstå hur datastrukturen är uppbyggd.

Med Fråga data kan du ställa komplexa frågor på ett naturligt sätt, och det finns stöd för viktiga begrepp som tidsserieanalys och rumslig analys samt en förståelse för samtalsfraser som ”förra året”, ”tidigast” och ”populärast”.

Fråga data finns tillgängligt för alla användarroller med direktåtkomst till datakällor: Creator-, Explorer- och Interactor-användare.

Mer information finns i [Skapa vyer automatiskt med Fråga data](https://help.tableau.com/current/pro/desktop/sv-se/ask_data.htm) i Tableaus användarhjälp.

![En trädkarta över det totala priset på vin efter land och sort.](/tableau/current/sv-se/online/sv-se/Img/ask_data_intro.png)

### Bakgrundskartor för vektorpaneler

Kartor som skapats i eller publicerats till Tableau Cloud eller Tableau Public använder sig nu av vektorpaneler för snabbare utforskning av geografiska data. Kartor ser nu skarpare och mjukare ut när du panorerar och zoomar, och etiketter och ikoner ändrar storlek och form dynamiskt för att passa din vy. De nya vektorpanelskartorna ersätter den underliggande teknik som driver Tableau-bakgrundskartor för en mjukare och skarpare upplevelse. Bakgrundskartografin för Tableau-kartorna har även den uppdaterats.

![Zooma in på en karta.](/tableau/current/sv-se/online/sv-se/Img/MapZoom.gif)

### Nya molnanslutningar för webbredigering

Använd kopplingarna för Box, Dropbox, Google Drive, Google BigQuery och OneDrive för att ansluta Tableau Cloud eller Tableau Server till dina data. Mer information finns i [Creators: Ansluta till data på webben](https://help.tableau.com/current/online/sv-se/creator_connect.htm).

### Projektkortsbilder

Projektkortsbilder visas inte längre på projektkortet om de inte läggs till som det sista objektet i projektbeskrivningen och är inkapslade med **!** (utropstecken). Mer information finns i [Lägga till en projektbild](https://help.tableau.com/current/online/sv-se/custom_projectimage.htm).

### Meddelanden om inaktiverade prenumerationer

När du prenumererar på en vy eller arbetsbok får du ett e-post med en ögonblicksbild av det innehållet vid regelbundna intervaller. Nu får du ett e-postmeddelande om något fått din prenumeration att misslyckas, med länkar för att återuppta eller ta bort felaviseringen. Mer information finns i [Skapa en prenumeration på en vy eller arbetsbok](https://help.tableau.com/current/online/sv-se/subscribe_user.htm).

### Se nya demografiska data i Tableau Cloud och Tableau Public

Tableau Cloud och Tableau Public har en ny och annorlunda källa för demografiska data än vad Tableau Desktop använder. Om din karta använder ett demografiskt datalager i Tableau Desktop kan du märka mindre skillnader när den kartan publiceras till Tableau Cloud eller Tableau Public, inklusive tidsperiod och värdebrytningar i en teckenförklaring. Dessutom uppdateras kartor som använder datalageralternativet Blockeringsgrupp i Tableau Desktop automatiskt till Censuskanal när de publiceras till Tableau Cloud eller Tableau Public. Sex demografiska datalager som visas i Tableau Desktop kommer att saknas när kartorna publiceras till Tableau Cloud eller Tableau Public.

- Befolkningstillväxtprojektioner
- Hushållstillväxtprojektioner
- Bostadstillväxtprojektioner
- Effektiv köpkraft (median)
- Byggnadsår (median)
- Bosättningslängd (genomsnitt i år)

Publicering av kartor från Tableau Desktop till Tableau Server ger inte upphov till några skillnader.

### Filterförbättringar

Använd Ctrl-klick (control-klick på en Mac) för att välja flera värden i ett flervärdesfilter i vyn. De valda värdena behöver inte vara angränsande och indikeras med en grå markering. När värdena markeras kan du klicka på någon av deras krysstrutor för att avmarkera eller välja värdena samtidigt.

### Förbättringar av webbredigering

- Nya molnkopplingar för webbredigering: Använd kopplingarna för Box, Dropbox, Google Drive, Google BigQuery och OneDrive för att ansluta Tableau Cloud eller Tableau Server till dina data.
- Dataförbättringar: Författare som ansluter till en ny datakälla i Tableau Cloud eller Tableau Server kan nu köra Initial SQL, ansluta till en anpassad SQL-fråga och lägga till en anslutningsberäkning för att lösa felmatchningar mellan fält i en koppling.
- För att bättre skilja mellan instrumentpanelsobjekt kan du nu byta namn på dem med hjälp av Objekthierarki\-området i Layout-panelen eller listmenyn för varje objekt på arbetsytan.
- När du har publicerat på webben klickar du på Förhandsgranska enhetslayouter i webbläsaren för att se hur dina designer ser ut på datorer, surfplattor och telefoner.

Relaterad information om nya funktioner finns i [Nyheter](https://help.tableau.com/current/pro/desktop/sv-se/whatsnew_desktop.htm) i hjälpen för Tableau Desktop och webbredigering.

### Granska och övervaka extraktuppdatering i Tableau Bridge med hjälp av administratörsvyer

Granska och övervaka extraktuppdateringar som utförs av Tableau Bridge med hjälp av administratörsvyer. Mer information finns i [Bridge-extrakt](https://help.tableau.com/current/online/sv-se/adminview_bridge_extract.htm).

### Konfigurera en tidsgräns för extraktuppdateringar i Tableau Bridge

För att säkerställa att långvariga uppdateringsuppgifter inte hindrar andra extrakt från att uppdateras kan du verkställa en tidsgräns för uppdateringsuppgifter som utförs av en Tableau Bridge-klient. Mer information finns i [Ändra Bridge-klientinställningar](https://help.tableau.com/current/online/sv-se/to_sync_change_computer_site.htm#timeout).

### Hitta Tableau Bridge-klientens versionsnummer på Tableau Cloud

Som platsadministratör kan du hitta med versionsnumren för de Tableau Bridge-klienter som är associerade med din plats på Tableau Cloud.

![Tabellen Klientstatus med kolumnen Version markerad. ](/tableau/current/sv-se/online/sv-se/Img/to_sync_admin_client_version.png)

**Obs!** Om versionsnumret för en klient saknas loggar du inte på datorn där klienten är installerad och loggar in på Tableau Cloud från klienten. Om versionsnumret inte visas efter detta kan du uppgradera till den senaste klienten.

### Hjälpdesign

Vi har gjort uppdateringar för att hjälpa dig navigera vårt innehåll, inklusive en ny meny till höger för att få en snabb överblick och kunna välja ämnen på en sida.

Lades till oktober 2018

### Förbättringar av webbredigering

- Skapa densitetskartor och diagram. Använd densitetsmarkeringen för att skapa kartor och diagram som kan hjälpa dig identifiera ”hot spots” i dina data.
- Lägg till bildobjekt på dina instrumentpaneler. Det är bara att justera din bild, lägg till en mål-URL och lägg till en alt-text för att förbättra instrumentpanelens tillgänglighet.
- Lägga till navigeringsknappar på instrumentpanelerna. Knappar kan hjälpa användare att navigera till en annan instrumentpanel, ett blad eller en berättelse. Alternativt kan du anpassa knappen med en egen bild, eller lägga till en vägledningstext.
- Skapa genomskinliga arbetsblad genom att ställa in arbetsbladets bakgrundsfärg på Ingen.
- Välj Duplicera som korstabell för att infoga ett nytt arbetsblad i din arbetsbok och fylla i bladet med en tvärfliksvy över data från det ursprungliga arbetsbladet.
- Skapa, flytta och ändra storlek på punkt-, markerings- och områdeskommentarer.

Relaterad information om nya funktioner finns i [Nyheter](https://help.tableau.com/current/pro/desktop/sv-se/whatsnew_desktop.htm) i hjälpen för Tableau Desktop och webbredigering.

### Förbättringar av produktsökning, navigering och layout

Sökresultat inom produkthjälpen har utökats till att inkludera resultat för alla Tableau-produkter och hjälpartiklar. Hjälplayout och navigering, som innehållsförteckningens placering och navigering med synliga sökvägar, har uppdaterats för att ge en mer konsekvent hjälpupplevelse mellan produkter.

### Säkra extraktdata på radnivå

Säkra dina extraktdata på radnivå med befintliga metoder för att implementera säkerhet på radnivå i Tableau. Mer information finns i [Begränsa åtkomst på dataradnivå](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#publish_userfilters.htm) i Tableaus användarhjälp.

Lades till juli 2018

Tableau Cloud har migrerats till Linux-servrar. Mer information finns i [Tableau Cloud-podmigreringar](https://www.tableau.com/sv-se/support/online-upgrade#tpVxeRf3YBvOXQLW.99) på Tableaus webbplats.

### Ändringar i Tableau-hjälp

Sökresultat inom produkthjälpen har utökats till att inkludera resultat för alla Tableau-produkter och hjälpartiklar. Hjälplayout och navigering, som innehållsförteckningens placering och navigering med synliga sökvägar, har uppdaterats för att ge en mer konsekvent hjälpupplevelse mellan produkter.

### Installera Tableau Bridge och Tableau Desktop var för sig

Från och med version 2018.2 kan du installera Tableau Bridge och Tableau Desktop var för sig. Mer information om Tableau Bridge-krav, kompatibilitet med tidigare version av Tableau Desktop, och installation av Tableau Bridge-klienten finns i [Installera Tableau Bridge](https://help.tableau.com/current/online/sv-se/to_bridge_install.htm).

### Ingen automatisk omstart för Tableau Bridge

Den fristående Tableau Bridge-klienten använder inte ett intervall för automatisk omstart för att starta om sig själv automatiskt. Mer information om intervallet för automatisk omstart som krävs för tidigare versioner av Tableau Bridge finns i [vanliga frågor om Tableau Bridge](https://kb.tableau.com/articles/HowTo/tableau-online-sync-client-frequently-asked-questions?lang=sv-se) i Tableaus kunskapsbas.

**Obs!** Om du uppgraderar från Tableau Bridge 2018.1 och tidigare till Tableau Bridge 2018.2 ignoreras intervallet för automatisk omstart som finns kvar i konfigurationsfilen.

### Teckensnittsstöd i Tableau Cloud

Tableau Cloud innehåller följande ”webbsäkra” teckensnitt: Arial, Courier New, Georgia, Tableau, Times New Roman, Trebuchet MS och Verdana.

Om en visualisering använder ett teckensnitt som inte är tillgängligt på Tableau Cloud visar Tableau Cloud i stället visualiseringen med ett standardsystemteckensnitt. Mer information finns i kunskapsbasartikeln [Fonts Not Displaying as Expected After Publishing](http://kb.tableau.com/articles/Issue/fonts-not-displaying-as-expected-after-publishing-to-public?lang=sv-se) (Teckensnitt visas inte som förväntat efter publicering) på Tableaus webbplats.

### Validera direktanslutningar i Tableau Bridge med programläge

Nu kan du validera direktanslutningar i Tableau Bridge med programläge. Det innebär att du också kan välja att endast köra direktfrågor när du är inloggad i Windows om platsadministratören har aktiverat alternativet. Mer information finns i [Om Tableau Bridge](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm#how-sync-works).

### Hantera tillägg för instrumentpaneler i Tableau Cloud

Instrumentpanelstillägg är webbprogram som ger användare nya sätt att interagera med data från andra program direkt i Tableau. Du kan styra de tillägg för instrumentpaneler som du tillåter i Tableau och hantera tilläggets dataåtkomst. Läs mer om att styra tillägg i [Hantera instrumentpanels- och visualiseringstillägg i Tableau Cloud](https://help.tableau.com/current/online/sv-se/dashboard_extensions_server.htm).

### Inkludera kollegor i datakonversationer med @omnämnanden

Få med personer i konversationer om intressanta data du hittat i en vy, @omnämn dem i kommentarerna. När du börjar skriva in ett namn visas en lista med matchande namn på personer med Tableau-konton inom din organisation som du kan välja mellan. Mer information finns i [Kommentera på vyer](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#comment.htm?) i Tableaus användarhjälp.

![Ett fält för att lägga till namnet på en person som ska nämnas i en kommentar.](/tableau/current/sv-se/online/sv-se/Img/comment_mention.png)

Platsadministratörer kan inaktivera @omnämnanden i Allmänt-delen av platsinställningarna.

### Förbättringar av webbredigering

- Förbättra instrumentpanelens funktioner genom att ansluta till externa program med tillägg för instrumentpaneler. Läs mer i [Använda tillägg för instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboard_extensions.htm) i Tableaus användarhjälp.
- Justera instrumentpanelsobjekt med ett visuellt rutnät. Läs mer i [Ställa in instrumentpanelens storlek och layout](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_organize_floatingandtiled.htm#Grid) i Tableaus användarhjälp.

- Använd kortkommandon för att snabbt skapa och redigera vyer på webben. Läs mer i [Tangentbordsgenvägar](https://help.tableau.com/current/pro/desktop/sv-se/shortcut.htm#Shortcuts_webauth) i Tableaus användarhjälp.
- Skapa datakällor för flera anslutningar och anslut data från olika databaser (anslutningar mellan databaser). Läs mer i [Koppla dina data](https://help.tableau.com/current/pro/desktop/sv-se/joining_tables.htm) i Tableaus användarhjälp.
    
    ![En lista över anslutningar och ett diagram som visar hur datakällan Order är kopplad till en datakälla med försäljningsdata.](/tableau/current/sv-se/online/sv-se/Img/online_crossjoin.png)
- Förena data från samma dataanslutning på webben. Läs mer i [Förena dina data](https://help.tableau.com/current/pro/desktop/sv-se/union.htm) i Tableaus användarhjälp.
- När du arbetar med filbaserade datakällor kan du flytta data från korstabellformat till kolumnformat. Läs mer i [Flytta data från kolumner till rader](https://help.tableau.com/current/pro/desktop/sv-se/pivot.htm) i Tableaus användarhjälp.
- Kopiera valda värden i datarutnätet genom att trycka på Ctrl + C (Windows) eller (Kommando + C) (macOS). Du kan också kopiera valda värden i metadatarutnätet genom att högerklicka och välja Kopiera.
- Sök efter fält i rutan Data med schemasökning.
    
    ![Sökfunktionen i rutan Data.](/tableau/current/sv-se/online/sv-se/Img/search_schema_web.png)
- Bättre kontroll över sorteringen. Använd kapslad sortering för att sortera dimensionsvärden inom varje ruta. Du behöver inte längre skapa beräknade fält eller kombinera dimensioner. Mer information finns i [Sortera data i en visualisering](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#sortgroup_sorting_computed_howto.htm#nested) i Tableaus användarhjälp.
    
    Nu kan du också öppna dialogrutan Sortera genom att högerklicka på ett dimensionsfält i hyllorna Rader eller Kolumner i en vy.
- Om du har ändrat en vy (till exempel genom att justera filter) kan du nu skapa datavarningar utan att först spara en anpassad vy.
- Nu finns det två sätt att öppna dialogrutan Redigera axel. Håll muspekaren nära toppen på axeln (lodrät axel) eller till höger (vågrät axel) och klicka på listmenypilen som visas. Eller dubbelklicka på axeln.
    
    ![En markör som hovrar över den nedåtpekande pilikonen på ett punktdiagrams axel.](/tableau/current/sv-se/online/sv-se/Img/editaxis_web_arrow1.png) ![Den nedåtpekande pilikonen är expanderad för att visa alternativet Redigera axel.](/tableau/current/sv-se/online/sv-se/Img/editaxis_web_arrow.png)
- När du väljer Logaritmisk skala för en axel kan du nu ange Symmetrisk för att visa data som innehåller 0 eller negativa värden på en axel med logaritmisk skala. Mer information finns i [Redigera axlar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#formatting_editaxes.htm#Scale) i Tableaus användarhjälp.
    
    ![Ett punktdiagram som visar korrelationen mellan försäljning och vinst, tillsammans med dialogrutan Redigera axel, där alternativen för skala är markerade.](/tableau/current/sv-se/online/sv-se/Img/editaxis_symlog.png)
- Skapa och ta bort anteckningar genom att högerklicka på vyn (i ett arbetsblad eller en instrumentpanel) och därefter välja peka eller markera anteckning. Högerklicka på kommentaren igen om du vill redigera eller ta bort den.
    
    ![En karta med markeringar och punkter som visas med alternativ för att kommentera en markering eller kommentera en punkt.](/tableau/current/sv-se/online/sv-se/Img/annotate_web1.png) ![En ikon för en kommentar på en karta är markerad, med alternativ för att ta bort eller redigera kommentaren.](/tableau/current/sv-se/online/sv-se/Img/annotate_web.png)

### Utför beräkningar i extrakt som redan publicerats på Tableau Cloud

Om du behöver utföra beräkningar retroaktivt i extrakt som redan har publicerats till Tableau Cloud kan du använda tabcmd för att uppdatera det publicerade extraktet med `--addcalculations` alternativet . Mer information om att materialisera beräkningar i extrakt finns i [Materialisera beräkningar i dina extrakt](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#extracting_optimize.htm#materialize_on_server) i Tableaus användarhjälp. Mer information om tabcmd-kommandon finns i [refreshextracts arbetsbok-namn eller datakälla-namn](https://help.tableau.com/current/online/sv-se/tabcmd_cmd.htm#id4cdb3410-1c41-4dad-b1d2-306542ac9b32).

Lades till april 2018

### Nya användarbaserade periodlicenser finns nu tillgängliga

Tableau erbjuder nu olika typer av användarbaserade periodlicenser som ger tillgång till webbredigering och andra funktioner i olika prisnivåer. Det ger organisationer mer flexibilitet i att anpassa licenser efter datanalys- och visualiseringsbehov för olika användare. Läs mer i [Användarbaserade licenser](https://help.tableau.com/current/server/sv-se/license_server_overview.htm#user-based) eller läs om kapaciteten för varje licens i [Tableau prissättning](https://www.tableau.com/sv-se/pricing).

### Analysera snabbt molnbaserade data med mallar för instrumentpaneler

Med mallar för instrumentpaneler kan du snabbt skapa och analysera data från molnbaserade system som Salesforce, ServiceNow, Oracle Eloqua och Marketo. Skapa bara en ny arbetsbok och välj mellan flera olika vackra och informativa designer som är skräddarsydda för viktiga företagsmätvärden. Mer information finns i [Använd acceleratorer för att snabbt visualisera data](https://help.tableau.com/current/online/sv-se/accelerators.htm).

### Konfigurera ytterligare Tableau Bridge-klienter för belastningsutjämning av liveanslutningar

Platsadministratörer kan konfigurera ytterligare Tableau Bridge-klienter på olika datorer för att belastningsutjämna live-frågor. Mer information finns i [Tillåt att dina utgivare har liveanslutningar till lokala data](https://help.tableau.com/current/online/sv-se/to_enable_bridge_live_connections.htm#set-up-more-clients).

### Avbryt en schemalagd extraktuppdatering som pågår med Tableau Bridge

Det kan uppstå situationer där du måste avbryta en pågående extraktuppdateringar. Du kan avbryta en pågående extraktuppdatering om du har konfigurerat extraktet så att det uppdateras enligt ett schema med Tableau Bridge. Mer information finns i [Skapa ett schema för en Tableau Bridge-datakälla](https://help.tableau.com/current/online/sv-se/to_sync_schedule.htm#cancel).

![Ett Tableau Bridge-fönster med alternativ för plats, beställningar och läge.](/tableau/current/sv-se/online/sv-se/Img/bridge_cancelrefresh.png)

### Anslut till data på webben

Med en Creator\-användarlicens kan du ansluta till data direkt i webbläsaren. Ladda upp Excel- eller textbaserade datakällor, anslut till data i en molndatabas eller på en server i ditt företag eller anslut till publicerade data som finns sparade på din plats. Mer information finns i [Creators: Ansluta till data på webben](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#creator_connect.htm).

### Förbereda dina data på webben

Med en Creator-användarlicens kan du använda fliken Datakällor för att förbereda dina data för analys. Skapa kopplingar, lägg till nya datakällor, rensa dina data med datatolken och mycket mer. Mer information finns i [Creators: Förbereda data på webben](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#creator_data_prep.htm).

### Lägga till ett tillgängligt verktygsfält i en inbäddad vy

Författare kan aktivera ett tillgängligt verktygsfält så att alla användare kan lägga till kommentarer, ladda ner vyn eller dela den med andra. Mer information finns i [Publicera och integrera vyn](https://help.tableau.com/current/pro/desktop/sv-se/accessibility_create_view.htm#Publish) i [Utveckla vyer för tillgänglighet](https://help.tableau.com/current/pro/desktop/sv-se/accessibility_create_view.htm).

### Hämta din arbetsbok i en tidigare version av Tableau

![Nerladdningsikonen med alternativet att välja ett format att ladda ner.](/tableau/current/sv-se/online/sv-se/Img/export1_92.png)

Du kan behöva hämta din arbetsbok till en annan version av Tableau, till exempel om arbetsboken måste öppnas i en tidigare version av Tableau Desktop. Du kan välja mellan att hämta arbetsboken i dess aktuella version eller nedgradera den till en tidigare version. Mer information om versionskompatibilitet finns i [Gör arbetsböcker kompatibla mellan versioner](https://help.tableau.com/current/pro/desktop/sv-se/publish_version_compatibility.htm).

### Förbättringar av webbredigering

- När du redigerar en vy på webben kan du ändra storleken på radrubrikerna och kolumnrubrikernas höjd.
    
    ![Tableau Cloud-ikonen för att ändra rubrikstorlek åt vänster och höger.](/tableau/current/sv-se/online/sv-se/Img/online_resizeheader2.png) ![Tableau Cloud-ikonen för att ändra rubrikstorlek uppåt och nedåt.](/tableau/current/sv-se/online/sv-se/Img/online_resizeheader1.png)
- Visa mig finns nu tillgängligt för instrumentpaneler.
- Dubbelklicka på en anteckning för att redigera texten.
- Dölj eller visa ett visualisering i verktygstips-arbetsblad. I det målarbetsblad som är visualiseringen i verktygstips klickar du på Dölj. Visa visualiseringen i verktygstips igen genom att klicka på Visa alla blad i källarbetsbladet.
- Filtrera hierarkiska data i vyer genom att använda filteralternativet Alla värden i hierarkin.
- Ändra linjemarkeringstyp till en stegad linje eller en hopplinje genom att klicka på egenskapen Bana på kortet Markeringar.
- Dubbelklicka på en axel för att redigera axelinställningarna.

Lades till februari 2018

### Gör diskussionstrådar effektivare genom att ta bort kommentarer

Om en kommentar är överflödig eller felaktig kan du snabbt ta bort den. Klicka bara på krysset (X) i det övre högra hörnet. Mer information finns i [Kommentera på vyer](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#comment.htm) i Tableaus användarhjälp.

Lades till januari 2018

Tableau Cloud-servrarna har uppgraderats till version 10.5.

### Rekommenderade datakällor

Rekommenderade datakällor visar relevanta datakällor som publicerats på Tableau Server och Tableau Cloud för Tableau Desktop\-användare. Dessa rekommendationer baseras på publicerade datakällor som används av andra användare i din organisation med liknande användningsbeteende som den aktuella användaren.

För att rekommendationerna ska vara korrekta och aktuella kontrollerar servern följande varje dag:

- Nytt innehåll – till exempel nya eller uppdaterade datakällor.
- Ny användningsinformation – till exempel använde Laura Rodriquez datakällan Food Catering och Henry Wilson använde datakällan Månatlig försäljning.

Information om rekommenderade datakällor finns i [Använda certifierade och rekommenderade datakällor och tabeller](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#datasource_recommended.htm) i Tableaus användarhjälp.

### Kapslade projekt

Nu kan du skapa projekthierarkier när du vill segmentera innehåll i underavsnitt inom ett större område. Du kan till exempel skapa ett projekt för varje avdelning. I vart och ett av dessa toppnivåprojekt kan du separera innehåll baserat på hur det används av användarna, till exempel om de ansluter till certifierade data eller använder det för ett pågående samarbete. Mer information finns i följande artiklar:

- [Använda projekt för att hantera åtkomst till innehåll](https://help.tableau.com/current/online/sv-se/projects.htm)
- **Navigera i projekt** i artikeln [Navigera i Tableau på webben](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#navigating.htm "Öppnar avsnittet i en separat webbläsarflik")

### Extrakt använder det nya .hyper-formatet

När du skapar ett extrakt används det nya .hyper-formatet. Extrakt i det här nya formatet drar nytta av den förbättrade datamotorn som stöder samma analytiska prestanda och frågeprestanda som datamotorn innan, men för ännu större extrakt. På samma sätt uppgraderas extraktet till ett .hyper-extrakt när du utför en extraktuppgift på ett .tde-extrakt. Mer information finns i [Extraktuppgradering till .hyper-format](https://help.tableau.com/current/online/sv-se/extracting_upgrade.htm).

### Ändringar av hur värden beräknas

För att förbättra datakällans effektivitet och skalbarhet samt producera resultat som överensstämmer med kommersiella databaser, kan värden i datakällan beräknas på olika sätt i version 10.5. I vissa fall kan dessa ändringar orsaka skillnader mellan värdena och markeringarna i vyn mellan version 10.4 (och tidigare) och version 10.5 (och senare). Detta tillämpas på extraktdatakällor och kan gälla för datakällor med flera anslutningar, datakällor som använder liveanslutningar till filbaserade data, datakällor som ansluter till Google Kalkylark-data, molnbaserade datakällor, datakällor som endast kan extraheras och WDC-datakällor. Mer information finns i [Ändringar av värden och markeringar i vyn](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#extracting_data.htm#semantics) i Tableaus användarhjälp.

### Operativsystemskrav för datorversion (64-bitars ersätter 32-bitars)

Från och med version 10.5 kan Tableau Desktop, Tableau Reader och Tableau Public (desktop) endast köras på 64-bitars operativsystem. Version 10.4 är den sista versionen av Tableau Desktop, Tableau Reader och Tableau Public som stöder 32-bitars Windows-operativsystem.

### Nytt i webbredigering

- Lägg till textobjekt till instrumentpaneler och redigera dem.
- Redigera titlar för arbetsblad och instrumentpanelen. Dubbelklicka på rubriken för att öppna dialogrutan Redigera rubrik.
- Redigera trendlinjer och visa en beskrivning av trendmodellen. Visa trendmodellen genom att föra muspekaren över valfri del av trendlinjen. Redigera en trendlinje på webben genom att klicka på trendlinjen, hålla markören på plats och därefter klicka på Redigera\-menyn.
- Trendrader inkluderar nu ett Power-alternativ.
- Skapa hierarkier genom att dra en dimension över en annan i rutan Data.
- Ange egenskapen standardfärg för ett fält.
- För kvantitativa färgförklaringar finns det nu avancerade inställningar (datum ingår inte).
- Redigera axlar på webben. Öppna dialogrutan Redigera axel på webben genom att dubbelklicka på en axel i vyn. Tillgängliga alternativ från dialogrutan Redigera axel inkluderar **Synkronisera dubbla axlar**, rensa axelintervallet (**Återställ**) och redigera markeringar. Du kan även aktivera eller inaktivera **Dubbel axel** i ett fälts innehållsmeny (högerklicka på ett mätvärdesfält i hyllan Rader eller Kolumner).

### Filtrerad sökning är dold som standard

Filtrerade sökalternativ finns nu till höger på sidorna och är dolda som standard. Knappen är en mörk ikon (![Ikonen för reglering av filtertyp.](/tableau/current/sv-se/online/sv-se/Img/qs_content_filters_icon01.png)) när rutan Filter är öppen och en ljus ikon (![Ikonen för reglering av filtertyp.](/tableau/current/sv-se/online/sv-se/Img/qs_content_filters_icon02.png)) när rutan Filter är stängd. Mer information om sökning finns i [Sök innehåll](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#search.htm).

Klicka på ![Ikonen för reglering av filtertyp.](/tableau/current/sv-se/online/sv-se/Img/qs_content_filters_icon02.png) för att använda filtrerad sökning.

![Växla filter för att visa sökrutan.](/tableau/current/sv-se/online/sv-se/Img/filtered_search_toggle.gif)

Lades till 2017

## Lades till september 2017

Tableau Cloud-servrarna har uppgraderats till version 10.4.

### Datadrivna aviseringar

När data når viktiga trösklar för ditt företag skickas automatiskt ett e-postmeddelande via datadrivna aviseringar till de nyckelpersoner som användarna väljer. Information om hur du skapar och hanterar dessa aviseringar finns i avsnittet [Skicka datadrivna aviseringar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#data_alerts.htm) i Tableaus användarhjälp.

### Certifiering av datakälla

Certifiering är ett sätt att främja datakällor genom ett urval. Platsadministratörer och projektledare kan certifiera datakällor som uppfyller organisationens säkerhets- och efterlevnadsstandarder, eller andra standarder som de definierar. Mer information finns i [Användarcertifiering för att hjälpa användare att hitta betrodda data](https://help.tableau.com/current/online/sv-se/datasource_certified.htm).

### Tableau Bridge-stöd för liveanslutningar

Funktionen live-frågor i Tableau Bridge kan nu aktiveras av platsadministratörer utan att begära åtkomst från Tableau. Använd Tableau Bridge för att upprätthålla direktanslutningar till lokala relationsdata och utföra schemalagda extraktuppdateringar. Mer information finns i [Använd Tableau Bridge för att expandera alternativ för dataaktualitet](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm).

### Förbättrad kommentarsfunktion på vyer

Kommentarerna har utformats om helt för att inspirera till samtal om dataidentifiering. Den nya kommentarsrutan visas till höger om vyerna, snarare än längst ned, så att du kan se diskussionen och data samtidigt. Profilbilder visas också automatiskt, vilket hjälper dig att snabbt identifiera andra användare. Om du vill dela filtrerade vyer med dem lägger du till interaktiva ögonblicksbilder tillsammans med dina kommentarer för att markera de data du beskriver.

Eventuella kommentarer som du lägger till i en skrivbordswebbläsare visas också i Tableau Mobile och vice versa, så att du enkelt kan kommunicera med kollegor på resande fot. Kommentarer finns kvar i en vy, även om du ändrar den arbetsbok där vyn ingår (så länge som vyns namn är detsamma). Mer information finns i [Kommentera på vyer](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#comment.htm).

### Se vem som har sett en vy

Om du äger en vy kan du snabbt ta reda på vem i din organisation som har sett den. Klicka på Vyer högst upp på en huvudsida. Håll sedan muspekaren över den specifika vyn du är intresserad av och välj Vem har sett den här vyn? Från menyn överst till höger.

### WCAG-kompatibla filter i inbäddade vyer

Filter med ett enda värde (listruta) och flera värden (listruta) är nu WCAG-kompatibla när de öppnas i inbäddade vyer. Mer information finns i [Bygg datavyer för tillgänglighet](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#accessibility_overview.htm) i [Utveckla vyer för tillgänglighet](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#accessibility_create_view.htm).

### Nytt i webbredigering

#### Exakt mellanrum på instrumentpanelen med kontroller för kantlinjer och bakgrundsfärg

Om du tidigare har använt tomma objekt för att förfina instrumentpanelslayouter kommer du verkligen att uppskatta de nya mellanrumskontrollerna. Med mellanrum kan du placera objekt exakt på instrumentpanelen medan kantlinjer och bakgrundsfärg gör att du kan markera dem visuellt. Mer information finns i [Lägga till mellanrum, kantlinjer och bakgrundsfärg omkring objekt](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#dashboards_organize_floatingandtiled.htm).

#### Aktivera visningsverktygsfältet på webben

I tidigare versioner, när du redigerade på webben, kunde du bara se och använda verktygsfältet för vy när du arbetade med kartvyer. Nu kan du aktivera verktygsfältet för vy för valfri vy eller instrumentpanel i din arbetsbok vid webbredigering. Välj Arbetsblad > Visa verktygsfält för vy i den översta menyn och välj ett alternativ.

#### Redigera grupper

Från och med version 10.4 av Tableau går det att redigera grupper. Om du vill redigera en grupp högerklickar du på ett gruppfält i rutan Data och väljer Redigera grupp. I dialogrutan Redigera grupp som öppnas kan du lägga till eller ta bort medlemmar från en befintlig grupp samt skapa nya grupper i gruppfältet. Du kan även välja att inkludera en annan grupp. Mer information finns i [Gruppera data](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#sortgroup_groups_creating.htm).

#### Skapa alias

Från och med Tableau version 10.4 kan du skapa alias för medlemmar i en dimension så att deras etiketter visas på olika sätt i vyn. Om du vill skapa alias för ett fält högerklickar du på en dimension i rutan **Data** och väljer Alias. Välj en medlem och ange ett nytt namn under **Värde (alias)** i dialogrutan Redigera alias. Mer information finns i [Skapa alias för att byta namn på medlemmar i vyn](https://help.tableau.com/current/pro/desktop/sv-se/datafields_fieldproperties_aliases_ex1editing.htm).

#### Formatera rader

När du redigerar på webben kan du snabbt ändra alla rader i arbetsboken. Välj Format > Arbetsbok och expandera sedan området Rader i Formatera arbetsbok. Gör sedan dina val. Mer information finns i [Formatera på arbetsboksnivå](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#formatting_workbook.htm).

## Lades till juli 2017

### Användarspecifika tidszoner för prenumerationsscheman

Prenumerationsscheman var tidigare begränsade till en tidszon, men nu kan användarna välja vilken tidszon som helst. Klicka på ditt namn längst upp i webbläsarfönstret och välj **Mina kontoinställningar**. Välj sedan tidszonen för de scheman du skapar under **Prenumerationstidszon**.

## Lades till juni 2017

### Standarduppgiftsprioritet för alla extraktuppdateringar

För att säkerställa en rättvis bearbetningsfördelning mellan alla Tableau Cloud-kunder tar vi bort möjligheten för platsadministratörer att ange uppgiftsprioritet för schemalagda extraktuppdateringar. Alla tidigare fastställda prioriteringar återgår till standardvärdet.

## Lades till maj 2017

Tableau Cloud-servrarna har uppgraderats till version 10.3.

### Tableau Cloud-synkroniseringsklient blir Tableau Bridge

**Begränsad version, på begäran.** Tableau Online-synkroniseringsklienten har fått en del nya funktioner och ett nytt namn därtill. Använd Tableau Bridge för att upprätthålla liveanslutningar till lokala relationsdata. Bridge övertar också alla funktioner som tillhandahölls i synkroniseringsklienten för schemaläggning av extraktuppdateringar. Dina befintliga scheman fortsätter att köras enligt den tidigare definitionen i synkroniseringsklienten. 

Funktionen live-frågor är för närvarande endast tillgänglig för platsadministratörer på begäran. Mer information finns i [Använd Tableau Bridge för att expandera alternativ för dataaktualitet](https://help.tableau.com/current/online/sv-se/to_sync_local_data.htm).

### Krypterade SAML-intyg från identitetsprovider

Tableau Cloud stöder nu krypterade SAML-intyg från identitetsprovider. Mer information om hur du konfigurerar enkel SAML-inloggning finns i [Aktivera SAML-autentisering på en plats](https://help.tableau.com/current/online/sv-se/saml_config_site.htm).

### Platsåtkomst för supportanvändare

Tableau Cloud-administratörer kan ge godkända Tableau-supporttekniker åtkomst till deras Tableau Cloud-plats för att hjälpa till att felsöka ett kundsupportärende. Mer information finns i [Aktivera supportåtkomst](https://help.tableau.com/current/online/sv-se/enable_support_access.htm).

### Omdesignad hjälp

Från och med version 10.3 kallas Tableau Desktop Help nu Tableau Help. Hjälpen för Tableau innehåller alla hjälpavsnitt som rör analys och användning av data i Tableau Desktop, Tableau Server och Tableau Cloud. Den här hjälpen är till för personer som skapar arbetsböcker eller datakällor och publicerar dem, och för personer som vill se, interagera med och dela vyer i Tableau.

Vi välkomnar din feedback om den här ändringen, samt eventuell feedback eller idéer om hur vi kan förbättra vårt innehåll. Använd feedbackfältet högst upp på valfri sida (”Var den här sidan till hjälp?”) för att öppna kommentarsfältet och skicka in din feedback.

I [Använda Tableau på webben](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#web_author_home.htm) finns länkar till de ämnen som tidigare fanns i hjälpen för Tableau Server och Tableau Cloud.

### Nytt i webbredigering

Webbredigeringsavsnitt för Tableau Server och Tableau Cloud finns nu i [hjälpen för Tableau](https://help.tableau.com/current/pro/desktop/sv-se/help.htm), från och med version 10.3.

#### Spara datakälla

Du kan nu spara en datakälla som är inbäddad i en publicerad arbetsbok som en separat, publicerad datakälla på Tableau Server och Tableau Cloud som andra användare kan ansluta till. När du sparar datakällan kan du välja att uppdatera arbetsboken så att den ansluter till den nyligen sparade datakällan.

![En listrutemeny med alternativ för att uppdatera, stänga, spara och visa den aktuella dimensionen.](/tableau/current/sv-se/online/sv-se/Img/datasource_saveonweb1.png) ![En dialogruta som frågar om du vill spara datakällan Försäljningsmål för gemensam användning på servern.](/tableau/current/sv-se/online/sv-se/Img/datasource_saveonweb2.png)

#### Redigera kvantitativa färgförklaringar

Du kan nu redigera färgpaletten för kontinuerliga färgförklaringar vid webbredigering. Du kan öppna dialogrutan Redigera färger från kortet Markeringar eller genom att klicka på nedåtpilen på teckenförklaringen.

<table><tbody><tr><td><b>Kortet Markeringar:</b></td><td><b>Färgförklaring:</b></td></tr><tr><td><img src="https://help.tableau.com/current/online/sv-se/Img/editquantiativecolors_markscard.png" alt="Knappen Redigera färger är markerad på kortet Markeringar och dialogrutan Redigera färger öppnas när man klickar på knappen."></td><td><img src="https://help.tableau.com/current/online/sv-se/Img/editquantiativecolors_legend.png" alt="Dialogrutan Redigera färger med alternativ för att anpassa färger i ett vinstdiagram, med en ögonblicksbild av diagramförklaringen som visar menyn som öppnar dialogrutan."></td></tr></tbody></table>

Du kan även ange en anpassad färg för start- och slutfärgerna genom att ange motsvarande hexadecimala värde.

![Dialogrutan Redigera färger med alternativ för att anpassa färger i ett vinstdiagram.](/tableau/current/sv-se/online/sv-se/Img/editquantiativecolors_hex.png)

#### Redigera färger i avgränsade färgförklaringar

När du skapar separata färgförklaringar för mätvärden i vyn är du inte längre begränsad till att endast använda standardfärgpaletten eller den färgpalett som tilldelats varje färgförklaring när vyn publicerades från Tableau Desktop.

Nu kan du välja olika färgpaletter för varje färgförklaring i webbredigeringsläget. Klicka på nedåtpilen på teckenförklaringen för att öppna dialogrutan Redigera färger och välj sedan färgpaletten. Du kan även ange anpassade start- och slutfärger genom ange motsvarande hexadecimala värde.

![En snabbmeny som är expanderad för att visa alternativ för att redigera förklaringens färgpalett.](/tableau/current/sv-se/online/sv-se/Img/LPM_separatecolor.png)

#### Anpassa hur användare interagerar med din karta

I webbredigeringsläget kan du nu anpassa hur din publik interagerar med kartvyn på följande sätt med hjälp av dialogrutan Kartalternativ:

- Visa kartans skala
- Dölj kartsökning
- Dölj visningsverktygsfältet
- Stäng av panorering och zoomning

Se [Anpassa hur användare interagerar med din karta](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#maps_customize_interaction.htm) för mer information.

#### Formatera nummer på webben

Nu kan du ange grundläggande nummerformatering för åtgärder i vyn i Tableau Server och Tableau Cloud. Mer information finns i Formatera nummer och Null-värden på Tableau Server eller Tableau Cloud.

![En listrutemeny med alternativ för att formatera nummer som automatiska, standardnummer, anpassade nummer, standardvaluta, anpassad valuta, procent, vetenskapliga eller anpassade.](/tableau/current/sv-se/online/sv-se/Img/format_numbers_web2.png)

#### Skapa berättelser

Med webbredigering kan du nu skapa en berättelse för att berätta en databerättelse, ge sammanhang, visa hur beslut relaterar till resultat eller helt enkelt vara övertygande. Läs mer i [Skapa en berättelse](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#story_create.htm).

![En berättelse i Tableau Cloud.](/tableau/current/sv-se/online/sv-se/Img/story_web.png)

#### Skapa och redigera klasser

Skapa klasser från kontinuerliga mätvärden och redigera dem i Tableau Server och Tableau Cloud, liknande hur det går till i Tableau Desktop. Mer information finns i [Skapa klasser från ett kontinuerligt mätvärde](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#calculations_bins.htm).

#### Dra fält till Visa mig i vyn

Välj och dra dimensioner och mätvärden av intresse till vyområdet. Vyn ”Visa mig” skapas automatiskt. Du kan sedan klicka på andra Visa mig-alternativ för att prova olika vytyper.

![Dra fält till en vy för att visa rutan Visa mig.](/tableau/current/sv-se/online/sv-se/Img/showme_drag_web.gif)

#### Öka och minska detaljnivån i en kontinuerlig hierarki i vyn

I en vy med en kontinuerlig hierarki håller du musen nära rubrikerna på en kontinuerlig axel för att visa kontrollerna + och -. Klicka för att gå nedåt eller uppåt.

![Minska eller öka detaljnivån på webben.](/tableau/current/sv-se/online/sv-se/Img/drillupdown_web1.gif)

## Lades till mars 2017

### Google-autentisering

Med Google-autentisering kan du använda ditt Google ID och lösenord med Tableau Cloud, vilket minskar antalet inloggningsfrågor vid åtkomst till Tableau Cloud. Din platsadministratör kan hantera dessa inloggningsuppgifter på en central plats så att du inte längre behöver återställa flera lösenord. Mer information om Google-autentisering finns i [Autentisering](https://help.tableau.com/current/online/sv-se/security_auth.htm).

### Anpassade scheman för prenumerationer

Prenumerationsscheman som används är begränsade till en uppsättning standardalternativ, men nu kan du få e-postmeddelanden om vilket schema som fungerar bäst för dig. Mer information finns i [Prenumerera på vyer](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#subscribe_user.htm).

![Ett formulär för dataprenumeration, med olika alternativ för prenumerationsfrekvens.](/tableau/current/sv-se/online/sv-se/Img/self_subscribe_whatsnew.png)

## Lades till februari 2017

Tableau Cloud-servrarna har uppgraderats till version 10.2.

Följande objekt i [Nyheter i Tableau Server](https://help.tableau.com/current/server/sv-se/whatsnew_server.htm) gäller också för Tableau Cloud.

- Support för efterlevnad av tillgänglighetskrav
    
    Funktionen som avses i det här objektet är till för Tableau Desktop\-konstruktörer som vill skapa tillgängliga vyer som de publicerar till Tableau Cloud eller Tableau Server.
- Förbättringar av webbredigering

Lades till 2016

## Lades till i november 2016

Tableau Cloud-servrarna har uppgraderats till version 10.1.

### Förbättringar av webbredigering

- Visa eller dölj rubriker i en vy.
- Visa skrivskyddade enhetslayouter för instrumentpaneler.

### Helskärmsvyer

För att expandera en vy klickar du på Helskärm längst till höger i verktygsfältet. För att återställa vyn till dess föregående storlek trycker du på Esc.

![Ett alternativ för att expandera fönstret för att fylla skärmen.](/tableau/current/sv-se/online/sv-se/Img/full_screen.png)

### Skicka prenumerationer på aviseringar med hög prioritet

Om du har konfigurerat en vy så att den bara innehåller data när högprioriterad information förekommer väljer du det nya prenumerationsalternativet Skicka inte om vyn är tom. Mer information finns i [Prenumerera på vyer](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#subscribe_user.htm) och [Hantera dina prenumerationsinställningar](https://help.tableau.com/current/pro/desktop/sv-se/help.htm#useracct.htm).

### Ny plats för nedladdning av tabcmd

Installationsprogrammet för tabcmd är nu tillgängligt från sidan [Tableau Server-versioner](https://www.tableau.com/sv-se/support/releases/server) på Tableaus webbplats. På den här platsen hittar du alltid den senaste versionen av tabcmd.

Hämtningslänken för tabcmd finns i versionsinformationen under versionsnumret.

Länken från hjälp för Tableau Cloud har också ändrats. Om du skapar ett bokmärke för den här länken kan du uppdatera det på [Installera tabcmd](https://help.tableau.com/current/online/sv-se/tabcmd.htm#tabcmd-install).