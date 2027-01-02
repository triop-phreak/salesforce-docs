---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 749e88de1d2e5a46364d88e205b1a945d89f44017d05812fe330918d41088e0e
title: Kontroll i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/blueprint/bp_governance_in_tableau.md
canonical_url: https://help.tableau.com/current/blueprint/sv-se/bp_governance_in_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6365b11b1d6b1e7d0bf9a550a3501d75dab74018acc39faaa2cddd8958ab5016
description: "Blueprint overview of governance areas in Tableau: data source management, quality, security, and metadata."
---
[Hoppa till huvudinnehåll](#main-content)

# Kontroll i Tableau

> [!TIP]
> 
> Det här innehållet är en del av Tableau Blueprint – ett ramverk med vilket ni kan zooma in och förbättra hur organisationen använder data för att få större genomslag. Sätt igång genom att göra vår [utvärdering](https://www.tableau.com/sv-se/learn/webinars/tableaus-blueprint-self-assessment).

Kontroll i Tableau är ett viktigt steg för att främja användningen av analys samtidigt som säkerheten och integriteten för data bibehålls. Du måste definiera standarder, processer och policyer för att hantera data och innehåll på ett säkert sätt via ett modernt arbetsflöde för analys. Lika viktigt som att definiera allt detta är att alla i arbetsflödet förstår och följer det, så att användarna kan lita på analyserna som de använder för att fatta datadrivna beslut.

För att fastställa [Kontrollmodeller i Tableau](https://help.tableau.com/current/blueprint/sv-se/bp_governance_models.htm) i organisationen bör du använda [Tableau Blueprint Planner (Tableau Blueprint-planeraren)](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx) och gå igenom de områden för data- och innehållsstyrning som beskrivs i diagrammet nedan.  

![Ett diagram som visar data- och innehållshanteringsprocesser.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_governance_in_tableau_486x486.png)

## Datastyrning i Tableau

Syftet med datastyrning i ett [Modernt analysarbetsflöde](https://help.tableau.com/current/blueprint/sv-se/bp_modern_analytics_workflow.htm) är att se till att rätt data är tillgänglig för rätt personer i organisationen när de behöver den. Det skapar ansvarstagande och möjliggör, snarare än begränsar, tillgång till säkert och tillförlitligt innehåll för användare på alla kunskapsnivåer.

### Hantering av datakällor

Hantering av datakällor innefattar processer relaterade till urval och distribution av data i din organisation. Tableau ansluter till företagets dataplattformar och utnyttjar den kontroll som du redan har tillämpat på dessa system. I en självbetjäningsmiljö har innehållsförfattare och datastewards möjlighet att ansluta till olika datakällor, bygga och publicera datakällor, arbetsböcker och annat innehåll. Utan dessa processer blir det en spridning av duplicerade datakällor, vilket skapar förvirring bland användarna, ökar sannolikheten för fel och förbrukar systemresurser.

Tableaus hybrida dataarkitektur har två lägen för att interagera med data, med hjälp av livefrågor eller minnesextrakt. Det är lika enkelt att växla mellan de två som att välja rätt alternativ för dina användningsfall. I båda användningsfallen, via livefråga eller minnesextrakt, kan användare ansluta till tabeller, vyer och lagrade procedurer i befintliga datalager för att utnyttja dessa utan ytterligare arbete.

Livefrågor är lämpligt om du har investerat i en snabb databas, behöver aktuell och uppdaterad data eller använder [Initial SQL](https://help.tableau.com/current/pro/desktop/sv-se/connect_basic_initialsql.htm). Minnesextrakt bör användas om din databas eller ditt nätverk är för långsamma för interaktiva frågor, för att avlasta transaktionsdatabaser eller när dataåtkomst offline krävs.

Tableau 2020.2 har stöd för ett nytt logiskt lager med flera tabeller och relationer. Därför är användarna inte begränsade till att använda data från en enda platt, denormaliserad tabell i en Tableau-datakälla. Nu kan de bygga datakällor med flera tioner mellan tabellerna, utan att behöva ange kopplingstyper i väntan på vilka frågor som kan ställas till datan. Med stödet för flera tabeller kan Tableau-datakällor nu direkt representera vanliga datamodeller för företag, som stjärn- och snowflake-scheman samt mer komplexa modeller för flera faktatabeller. Flera detaljnivåer stöds i en enda datakälla, så färre datakällor behövs för att representera samma data. Relationer är mer flexibla än databaskopplingar och kan stödja ytterligare användningsfall när de uppstår, vilket minskar behovet av att bygga nya datamodeller för att besvara nya frågor. Genom att använda relationer i välmodellerade scheman kan du minska både tiden för att skapa en datamodell och antalet datakällor för att besvara affärsfrågor. Mer information finns i [Metadatahantering](#Metadata) längre fram i detta avsnitt och i [Tableau-datamodellen](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel.htm).

När författare publicerar en arbetsbok i Tableau Server eller Tableau Cloud kan de välja om de vill publicera datakällan eller låta den vara inbäddad i arbetsboken. De processer för hantering av datakällor som du definierar styr detta beslut. Med Tableau Dataserver, som är en inbyggd komponent i Tableau-plattformen, kan du dela och återanvända datamodeller, säkra hur dina användare får tillgång till data samt hantera och konsolidera dataextrakt med publicerade datakällor. Dessutom gör publicerade datakällor det möjligt för Tableaus Creator- och Explorer-licensierade användare att få tillgång till säker, betrodd data i Tableau för webbredigering och Fråga data. Mer information finns i [Best Practices for Published Data Sources](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources_about.htm) (Bästa praxis för publicerade datakällor), [Edit Views on the Web](https://help.tableau.com/current/pro/desktop/sv-se/web_author_build_view.htm) (Redigera vyer på webben) och [Optimize Data for Ask Data](https://help.tableau.com/v2019.1/pro/desktop/sv-se/ask_data_optimize.htm) (Optimera data för Fråga data).

Med ökade möjligheter att identifiera data indexerar [Tableau Catalog](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) allt innehåll, inklusive arbetsböcker, datakällor och flöden, så att författare kan söka efter fält, kolumner, databaser och tabeller i arbetsböcker och publicerade datakällor. Mer information finns i [Data Management (Datahantering)](https://help.tableau.com/current/online/sv-se/dm_overview.htm).

När Tableau Catalog är aktiverat kan innehållsförfattare söka efter data genom att välja bland datakällor, databaser och filer eller tabeller och objekt för att se om de finns i Tableau Server och Tableau Cloud och minimera duplicering av datakällor.

Dessutom förser fliken [Datainformation](https://help.tableau.com/current/pro/desktop/sv-se/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information) på en vy som publiceras i Tableau Server och Tableau Cloud konsumenterna med relevant information om den data som används i den. Dessa uppgifter omfattar information om arbetsboken (namn, författare, ändringsdatum), datakällor som används i vyn och en lista över de fält som används.

![Fliken Datainformation som visar information om data som används i vyn.](/tableau/current/sv-se/blueprint/sv-se/Img/dm_data_details.png)

För datastewards som skapar nya publicerade datakällor visar arbetsflödet nedan de två viktigaste beslutspunkterna som påverkar hanteringen av datakällor – live eller extrakt och inbäddad eller delad datamodell. Detta innebär inte att en formell modelleringsprocess alltid måste äga rum innan analysen påbörjas.

![Ett flödesschema som visar processen att ansluta till data, konstruera en Tableau-datamodell och utföra en analys.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_governance_in_tableau_1.png)

  

För att upptäcka och prioritera viktiga källor till data använder du flikarna [Tableaus data- och analysenkät](https://help.tableau.com/current/blueprint/sv-se/bp_data_analytics_survey.htm) och [Tableau-användningsfall och -datakällor](https://help.tableau.com/current/blueprint/sv-se/bp_use_cases.htm) i [Tableau Blueprint Planner (Tableau Blueprint-planeraren)](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx).

Viktiga överväganden för hantering av datakällor

- Vilka är de viktigaste datakällorna för en avdelning eller ett team?
- Vem är datasteward eller ägare till dessa data?
- Ansluter du live eller extraherar du data?
- Ska datakällan vara inbäddad eller publicerad?
- Finns det varianter av en datauppsättning? Om så är fallet, kan de konsolideras som en auktoritativ källa?
- Om flera datakällor konsolideras kan en enskild datakällas prestanda eller användning påverkas negativt av att försöka hantera för många användningsfall samtidigt?
- Vilka affärsfrågor behöver besvaras av datakällan?
- Vilka namnkonventioner används för publicerade datakällor?

### Datakvalitet

Datakvalitet är ett mått på om data är lämplig för att tjäna sitt syfte i ett visst sammanhang – i det här fallet för att fatta affärsbeslut. Datakvaliteten bestäms av faktorer som noggrannhet, fullständighet, tillförlitlighet, relevans och aktualitet. Du har troligen redan upprättat processer för att säkerställa datakvaliteten när datan tas in från källsystemen, och ju mer som åtgärdas i processerna uppströms, desto mindre korrigering behövs när det är dags för analysen. Du bör se till att datakvaliteten är konsekvent hela vägen fram till konsumtion.

När du planerar är det ett bra tillfälle att se över befintliga datakvalitetskontroller uppströms eftersom data kommer att vara tillgänglig för en större grupp användare i en självbetjäningsmodell. Dessutom är Tableau Prep Builder och Tableau Desktop utmärkta verktyg för att upptäcka problem med datakvalitet. Genom att upprätta en process för rapportering av datakvalitetsproblem till IT-teamet eller datastewarden blir datakvalitet en integrerad del av att bygga upp förtroende för data.

Med [Tableau Data Management](https://help.tableau.com/current/server/sv-se/dm_overview.htm) och [Tableau Catalog](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) bör du kommunicera datakvalitetsproblem till dina användare för att öka insynen och förtroendet för data. När det finns ett problem kan du ställa in ett varningsmeddelande på en dataresurs så att användarna av dataresursen är medvetna om specifika problem. Du kanske till exempel vill informera användarna om att data inte har uppdaterats på två veckor eller att en datakälla har blivit inaktuell. Du kan ställa in en datakvalitetsvarning per dataresurs, till exempel en datakälla, en databas, ett flöde eller en tabell. Mer information finns i [Ställa in en datakvalitetsvarning](https://help.tableau.com/current/server/sv-se/dm_dqw.htm), inklusive följande typer: Varning, Inaktuell, Inaktuella data och Under underhåll.

![Fönstret Datakvalitetsvarning med exempelmeddelandet ”Dessa data har inte uppdaterats sedan den 17 juli 2019.”](/tableau/current/sv-se/blueprint/sv-se/Img/dm_dqw.png)

Observera att du kan ställa in en datakvalitetsvarning med hjälp av REST API. Mer information finns i [Add Data Quality Warning](https://help.tableau.com/current/api/rest_api/sv-se/REST/rest_api_ref_metadata.htm#add_dqw) (Lägga till datakvalitetsvarning) i Tableaus REST API-hjälp.  

Viktiga överväganden för datakvalitet

- Vilka processer finns för att säkerställa precision, fullständighet, tillförlitlighet och relevans?
- Har du gjort en checklista för processens utförande?
- Vem måste granska data innan de delas och blir tillförlitliga?
- Kan din process anpassas för företagsanvändare och kan de samarbeta med dataägare för att rapportera problem?

### Databerikning och förberedelse

Berikning och förberedelse omfattar processer som används för att förbättra, förfina eller förbereda rådata för analys. Ofta svarar en enda datakälla inte på alla frågor som en användare kan ha. Genom att lägga till data från olika källor tillför du värdefull kontext. Du har troligen redan ETL-processer för att rensa, kombinera, aggregera och lagra data när du tar emot rådata från olika källor. Med kommandoradsgränssnitt och API:er kan Tableau integreras med dina befintliga processer.

För [dataförberedelse med självbetjäning](https://www.tableau.com/sv-se/products/prep) bör [Tableau Prep Builder](https://help.tableau.com/current/prep/sv-se/prep_get_started.htm) och [Tableau Prep Conductor](https://help.tableau.com/current/prep/sv-se/prep_conductor_overview.htm) användas för att kombinera flera källor för data och automatisera enligt ett schema. Tableau Prep har flera olika typer av utdata till Tableau Server eller Tableau Cloud, till exempel CSV, Hyper och TDE (version 2024.2 och tidigare) eller publicerade datakällor. Från och med 2020.3 inkluderar Tableau Prep-utdata databastabeller, där resultatet av ett flöde kan sparas till en tabell i en relationsdatabas. Detta innebär att preppad data från Tableau Prep Builder kan lagras och kontrolleras på en central plats och utnyttjas i hela organisationen. Tableau Prep Builder är en del av Tableau Creator-licensen, medan Tableau Prep Conductor är en del av [Tableau Data Management](https://help.tableau.com/current/server/sv-se/dm_overview.htm). Tableau Data Management hjälper dig att bättre hantera data i din analysmiljö, från dataförberedelse till katalogisering, sökning och kontroll, vilket säkerställer att pålitlig och uppdaterad data alltid används för att driva beslut.

Med visuell, smart och direkt feedback i varje steg hjälper Tableau Prep Builder användarna att skapa prototyper och förbereda skilda datakällor för analys. När stegen är definierade och verifierade ska flödet publiceras på Tableau Server och Tableau Cloud där Prep Conductor kommer att köra flödet och mata ut en publicerad datakälla enligt det angivna schemat. Automatisering skapar en konsekvent process, minskar felbenägna manuella steg, spårar framgång/misslyckande och sparar tid. Användarna kommer att ha förtroende för resultatet eftersom stegen kan visas på Tableau Server eller Tableau Cloud.

![Ett diagram över beställningar och returer, följt av en tabell som visar försäljningsdata per delstat och kundinformation.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_governance_in_tableau_2.png)

Tableau Prep-flöde

![Ett flödesschema som visar stegen i ett Superstore-arbetsflöde, från datakällor till omvandlingar.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_governance_in_tableau_3.png)

Tableau Prep-flöde i Tableau Server eller Tableau Cloud  

Viktiga överväganden för databerikning

- Sker berikning och förberedelse av data centraliserat eller med självbetjäning?
- Vilka roller i organisationen utför databerikning och -förberedelse?
- Vilka ETL-verktyg och -processer ska användas för att automatisera berikning och/eller förberedelse?
- Vilka datakällor erbjuder värdefull kontext när de kombineras med varandra?
- Hur komplexa är de datakällor som ska kombineras?
- Kommer användare att kunna använda Tableau Prep Builder och/eller Tableau Desktop för att kombinera datauppsättningar?
- Har databasadministratören etablerat standardiserade kopplings- eller kombinationsfält så att användare kan berika och förbereda datauppsättningar?
- Hur ska du möjliggöra dataförberedelse med självbetjäning?

### Datasäkerhet

Datasäkerhet är ytterst viktigt i alla företag. Med Tableau kan kunderna bygga vidare på sina befintliga implementeringar av dataskydd. IT-administratörer har möjlighet att implementera säkerhet i databasen med hjälp av databasautentisering, i Tableau med hjälp av behörigheter eller genom en hybrid av båda. Säkerheten upprätthålls oberoende av om användare kommer åt data från publicerade vyer på webben, på mobila enheter eller genom Tableau Desktop och Tableau Prep Builder. Kunder föredrar ofta hybridmetoden för dess flexibilitet att hantera olika typer av användningsfall. Börja med att fastställa en datasäkerhetsklassificering för att definiera de olika typerna av data och känslighetsnivåer som finns i din organisation.

Observera att metoden som väljs för autentisering till databasen är det viktigaste när databassäkerhet utnyttjas. Denna autentiseringsnivå är åtskild från Tableau Server- eller Tableau Cloud-autentisering (dvs när en användare loggar in på Tableau Server eller Tableau Cloud innebär det inte att hen loggar in i databasen). Det innebär att Tableau Server- och Tableau Cloud-användare även måste ha inloggningsuppgifter (eget användarnamn/lösenord eller servicekontots användarnamn/lösenord) för att ansluta till databasen så att säkerheten på databasnivå tillämpas. Tableau behöver endast läsbehörighet till databasen för att ytterligare skydda din data, vilket förhindrar att utgivare oavsiktligt ändrar underliggande data. Alternativt kan det i vissa fall vara praktiskt att ge databasen användarbehörighet för att skapa tillfälliga tabeller. Detta kan innebära fördelar både för prestanda och säkerhet eftersom tillfälliga data sparas i databasen i stället för i Tableau. För Tableau Cloud behöver du bädda in inloggningsuppgifter som ska användas vid automatiska uppdateringar i datakällans anslutningsinformation. För datakällorna Google och Salesforce.com kan du bädda in inloggningsuppgifterna i form av OAuth 2.0 åtkomsttoken.

Extraktkryptering vid vila är en datasäkerhetsfunktion som gör att du kan kryptera .hyper-extrakt medan de lagras på Tableau Server. Tableau Server-administratörer kan framtvinga kryptering av alla extrakt på sin plats eller tillåta användare att välja att kryptera alla extrakt som är associerade med specifika publicerade arbetsböcker eller datakällor. Mer information finns i [Extraktkryptering vid vila](https://help.tableau.com/current/server/sv-se/security_ear.htm).

Om din organisation driftsätter dataextraktkryptering vid vila kan du valfritt konfigurera Tableau Server för användning av AWS som KMS för extraktkryptering. **För att aktivera AWS- eller Azure-nyckelhanteringstjänster (KMS) måste du driftsätta Tableau Server i AWS respektive Azure och ha licens för [Advanced Management för Tableau Server](https://help.tableau.com/current/server/sv-se/itm_intro.htm)**. I AWS-scenariot använder Tableau Server den primära kundnyckeln (CMK) för AWS KMS för att generera en [AWS-datanyckel](https://docs.aws.amazon.com/kms/latest/developerguide/concepts.html#data-keys). Tableau Server använder AWS-datanyckeln som rothuvudnyckel för alla krypterade extrakt. I Azure-scenariot använder Tableau Server Azure Key Vault för att kryptera den primära rotnyckeln (RMK) för alla krypterade extrakt. Men även om det konfigurerats för integration med AWS KMS eller Azure KMS används fortfarande det inbyggda Java-nyckelarkivet och den lokala nyckelhanteringstjänsten för säker lagring av hemligheter i Tableau Server. AWS KMS eller Azure KMS används enbart för att kryptera den primära rotnyckeln för krypterade extrakt. Mer information finns i [Key Management System](https://help.tableau.com/current/server/sv-se/security_kms_aws.htm).

För Tableau Cloud krypteras all data i vila som standard. Med [Advanced Management för Tableau Cloud](https://help.tableau.com/current/online/sv-se/itm_intro.htm) kan du dock få mer kontroll över nyckelrotation och granskning genom att använda [kundhanterade krypteringsnycklar](https://help.tableau.com/current/online/sv-se/to_customer_managed_encryption_keys.htm). Kundhanterade krypteringsnycklar ger dig en extra säkerhetsnivå genom att du kan kryptera platsens dataextrakt med en kundhanterad platsspecifik nyckel. Instansen för Salesforce Key Management System (KMS) lagrar den platsspecifika och standardiserade krypteringsnyckeln för alla som aktiverar kryptering på en plats. Krypteringsprocessen följer en nyckelhierarki. Först krypterar Tableau Cloud ett extrakt. Därefter kontrollerar Tableau Cloud KMS viktig cacheinformation för att hitta en lämplig datanyckel. Om en nyckel inte hittas genereras den av KMS GENERATEDATAKEY API med hjälp av behörigheten som beviljas av nyckelpolicyn som är associerad med nyckeln. AWS KMS använder CMK för att generera en datanyckel och returnerar en klartextkopia och en krypterad kopia till Tableau Cloud. Tableau Cloud använder klartextkopian av datanyckeln för att kryptera data och lagrar den krypterade kopian av nyckeln tillsammans med den krypterade datan.

Du kan begränsa vilka användare som ser vilka data genom att ställa in användarfilter i både Tableau Server och Tableau Cloud. På så sätt får du bättre kontroll på vilka data användare ser i en publicerad vy baserat på deras inloggningskonto för Tableau Server. Med denna teknik kan en regional chef visa data för sin region men inte data för andra regionala chefer. Med denna inställning till datasäkerhet kan du publicera en enskild vy eller instrumentpanel på ett sätt som ger många användare på Tableau Cloud och Tableau Server säker, personanpassad data och analys. Mer information finns i [Data Security](https://help.tableau.com/current/server/sv-se/security_data.htm) (Datasäkerhet) och [Restrict Access at the Data Row Level](https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters.htm) (Begränsa åtkomst på dataradnivå). Om säkerhet på radnivå är av största vikt för ditt användningsfall för analys kan du med [Tableau Data Management](https://help.tableau.com/current/online/sv-se/dm_overview.htm) utnyttja virtuella anslutningar med datapolicyer och implementera användarfiltrering i stor skala. Se [Virtual Connections and Data Policies](https://help.tableau.com/current/online/sv-se/dm_vconn_overview.htm) (Virtuella anslutningar och datapolicyer) för mer information.

  

Viktiga överväganden för datasäkerhet

- Hur klassificerar du olika typer av data utifrån deras känslighet?
- Hur begär en person åtkomst till data?
- Kommer du att använda servicekonto eller databassäkerhet för att ansluta till data?
- Vilket är bästa metoden att skydda data enligt känslighetsklassificeringen?
- Uppfyller din datasäkerhet rättsliga krav, krav på efterlevnad och lagstadgade krav?

### Metadatahantering

Metadatahantering omfattar policyer och processer som säkerställer att information kan nås, delas, analyseras och underhållas i hela organisationen, som en förlängning av datakällhanteringen. Metadata är en företagsvänlig representation av data i enkla termer, som liknar ett semantiskt lager i traditionella BI-plattformar. Med kuraterade datakällor märks inte komplexiteten i organisationens moderna dataarkitektur och fält blir omedelbart begripliga oavsett källan till datalagret eller tabellen.

Tableau använder ett enkelt, elegant och kraftfullt metadatasystem som ger användarna flexibilitet och möjliggör hantering av metadata för hela företaget. Med Dataserver kan Tableau-datamodellen bäddas in i en arbetsbok eller hanteras centralt som en publicerad datakälla. När du har anslutit till data och skapat Tableau-datamodellen, som kommer att bli en publicerad datakälla på Tableau Server eller Tableau Cloud, kan du titta på den ur användarnas perspektiv. Se hur mycket enklare det blir att analysera när det finns en välformaterad utgångspunkt som är filtrerad och dimensionerad för de affärsfrågor som den kan besvara. Mer information om publicerade datakällor finns i [Tableau-datamodellen](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel.htm), [Best Practices for Published Data Sources](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources_about.htm) (Bästa praxis för publicerade datakällor) och [Enabling Governed Data Access with Tableau Data Server](https://www.tableau.com/sv-se/asset/enabling-governed-access-tableau-data-server) (Aktivera styrd dataåtkomst med Tableau Dataserver).

Diagrammet nedan visar var element finns i Tableau-datamodellen:

![Ett diagram som visar VizQL-modellen, datamodellen och datakällan.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_governance_in_tableau_4.png)

Från och med 2020.2 omfattar datakällan anslutningen, anslutningsattributen och de fysiska och logiska lagren i en datamodell. Vid anslutning betecknar Tableau automatiskt fält som dimensioner eller mätvärden. Dessutom lagrar datamodellen beräkningar, alias och formatering. Det fysiska lagret innehåller fysiska tabeller som definieras av kopplingar, föreningar och/eller anpassad SQL. Varje grupp av en eller flera fysiska tabeller definieras av en logisk tabell, som finns i det logiska lagret tillsammans med relationer.

Relationer är ett nytt sätt att modellera data som är mer flexibelt än att använda kopplingar. En relation beskriver hur två tabeller förhåller sig till varandra, baserat på gemensamma fält, men den kombinerar inte tabellerna med varandra, vilket resultatet av en koppling gör. Relationer har flera fördelar jämfört med att använda kopplingar.

- Du behöver inte konfigurera kopplingstyper mellan tabeller. Du behöver bara välja fälten för att definiera relationen.
- Relationer använder kopplingar, men de är automatiska. Relationer skjuter upp valet av kopplingstyp till tidpunkten och sammanhanget för analysen.
- I Tableau används relationer för att automatiskt generera korrekta aggregeringar och lämpliga kopplingar under analysen, baserat på den aktuella kontexten för de fält som används i ett arbetsblad.
- Flera tabeller vid olika detaljnivåer stöds i en och samma datakälla så att färre datakällor behövs för att representera samma data.
- Omatchade mätvärden ignoreras inte (ingen oavsiktlig dataförlust).
- Tableau genererar endast frågor för data som är relevanta i den aktuella vyn.

Vid körning i VizQL-modellen byggs flera frågor dynamiskt upp utifrån visualiseringens dimensioner och mått, och filter, aggregeringar och tabellberäkningar tillämpas. Tableau använder kontextuell information för den separata logiska tabellen för att avgöra vilka kopplingar som tillämpas för att ge rätt aggregering. Detta gör det möjligt för en användare att utforma datakällan utan att behöva känna till, planera eller på annat sätt ta hänsyn till alla analysvariationer som andra användare ska utföra med datakällan. Tableau Catalog upptäcker och indexerar allt innehåll i Tableau, inklusive arbetsböcker, datakällor, kalkylark och flöden.

Datastewards eller författare med direkt tillgång till datakällor bör skapa prototyper av datakällor som en inbäddad datakälla i en Tableau-arbetsbok och sedan skapa en publicerad datakälla i Tableau för att dela den kuraterade Tableau-datamodellen, enligt vad som visas nedan i arbetsflödet för direktåtkomst:

![Ett flödesschema som visar stegen för att publicera data till ett sandlådeprojekt och sedan certifiera det.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_governance_in_tableau_5.png)

Om författarna inte har direkt tillgång till datakällor får de förlita sig på att en databasadministratör eller datasteward tillhandahåller prototypen av datakällan som är inbäddad i en Tableau-arbetsbok. Efter att ha granskat och verifierat att den innehåller den data som behövs skapar en platsadministratör eller projektledare en publicerad datakälla i Tableau för att dela Tableau-datamodellen, vilket visas nedan i arbetsflödet för begränsad åtkomst:

![Ett flödesschema som visar processen för att certifiera datakällor.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_governance_in_tableau_6.png)

Checklista för metadata identifierar bästa praxis för att kuratera en publicerad datakälla. Genom att upprätta datastandarder och använda checklistan ger du verksamheten tillgång till dataåtkomst med självbetjäning som är användarvänlig och lätt att förstå. Innan du skapar ett extrakt eller en publicerad datakälla i Tableau ska du granska och tillämpa följande checklista på Tableau-datamodellen:

- Validera datamodellen
- Filtrera och dimensionera enligt aktuell analys
- Använd standardiserade, användarvänliga namnkonventioner
- Lägg till synonymer för fältnamn och anpassade förslag för Fråga data
- Skapa hierarkier (detaljnivåer)
- Konfigurera datatyper
- Tillämpa formatering (datum, siffror)
- Ställ in startdatum för räkenskapsår, i förekommande fall
- Lägg till nya beräkningar
- Ta bort duplicerade beräkningar eller testberäkningar
- Lägg till fältbeskrivningar som kommentarer
- Aggregera till högsta nivå
- Dölja oanvända fält

Från och med 2019.3 upptäcker och indexerar [Tableau Catalog](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) allt innehåll på Tableau i [Data Management](https://help.tableau.com/current/server/sv-se/dm_overview.htm), inklusive arbetsböcker, datakällor, kalkylark och flöden. Indexering används för att samla information om innehållets metadata, scheman och ursprung. Från metadatan identifierar Tableau Catalog sedan alla databaser, filer och tabeller som används av innehållet på din Tableau Server- eller Tableau Cloud-plats. Att veta varifrån din data kommer är nyckeln till att lita på datan, och att veta vem som använder den innebär att du kan analysera effekten av dataändringar i din miljö. Ursprungsfunktionen i Tableau Catalog indexerar både internt och externt innehåll. Mer information finns i [Använda ursprung för effektanalys](https://help.tableau.com/current/server/sv-se/dm_lineage.htm).

![Fliken Ursprung är markerad och visar länkar till Databaser, Tabeller, Beställningar, Arbetsböcker, Blad och Ägare.](/tableau/current/sv-se/blueprint/sv-se/Img/dm_lineage_content.png)

![Fliken Ursprung visar Batters-tabellen som ett ankare. ](/tableau/current/sv-se/blueprint/sv-se/Img/dm_lineage_example.png)

Med hjälp av ursprungsfunktionen kan du spåra ner till innehållsägarna i slutet av ursprungsgrafen. Listan över ägare omfattar alla som tilldelats som ägare till en arbetsbok, datakälla eller ett flöde och alla som tilldelats som kontaktperson för en databas eller tabell i ursprunget. Om en ändring ska göras kan du skicka ett e-postmeddelande till ägarna för att informera dem om ändringens inverkan. Mer information finns i [Use email to contact owners](https://help.tableau.com/current/server/sv-se/dm_lineage.htm#email) (Använda e-post för att kontakta ägare).

Viktiga överväganden för metadatahantering

- Hur ser processen för att kuratera datakällor ut?
- Har datakällan dimensionerats efter den aktuella analysen?
- Vad är din organisations standard för namnkonventioner och fältformatering?
- Uppfyller Tableau-datamodellen alla kriterier för kuratering, inklusive användarvänliga namnkonventioner?
- Har checklistan för metadata definierats, publicerats och integrerats i processerna för validering, främjande och certifiering?

### Övervakning och hantering

Övervakning är en viktig del av självbetjäningsmodellen eftersom den gör det möjligt för IT och administratörer att förstå hur data används och att vara proaktiva och responsiva när det gäller problem med användning, prestanda, dataanslutning och uppdatering. Beroende på företagets databasstandarder använder IT en kombination av verktyg och jobbplanerare för att ta in och övervaka rådata och servertillstånd.

Precis som affärsanvändare utnyttjar data för att fatta smartare beslut har administratörer också möjlighet att fatta datadrivna beslut om sin Tableau-driftsättning. Med Tableau Servers administrativa standardvyer och anpassade admininstrationsvyer använder Tableau Server- och platsadministratörer administrativa standardvyer för att övervaka tillståndet för extraktuppdatering, användning av datakällor och leverans av prenumerationer och varningar. Anpassade administratörsvyer skapas från data på Tableau Servers lagringsplats. I Tableau Cloud har platsadministratörer tillgång till [övervakning av platsaktivitet](https://help.tableau.com/current/online/sv-se/to_adminview_section.htm) med administrativa standardvyer och kan [använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm). Mer information finns i [Övervakning i Tableau](https://help.tableau.com/current/blueprint/sv-se/bp_monitoring.htm) och [Mätning av Tableau-användarnas engagemang och acceptans](https://help.tableau.com/current/blueprint/sv-se/bp_measure_user_engagement.htm)  

Viktiga överväganden för övervakning och hantering

- Finns det scheman för de tider som behövs för extraktuppdatering?
- Hur övervakas rådatapåfyllning från källsystem? Har jobben utförts korrekt?
- Finns det dubbla källor till data?
- När planeras extraktuppdateringar att köras? Hur länge körs extrakt på servern? Var uppdateringen lyckad eller misslyckad?
- Är prenumerationsscheman tillgängliga efter att extraktuppdateringar gjorts?
- Används datakällor? Av vem? Hur förhåller sig detta till förväntad målgruppsstorlek?
- Vad är processen för att ta bort inaktuella publicerade datakällor?

### Översikt av datastyrning

Det är mycket viktigt att hitta balansen mellan kontroll och agilitet. Trots strikta styrningsprinciper väljer användarna ofta att spara känslig data och analys lokalt för snabb analys. I en självbetjäningsmiljö är datastyrningens roll att tillåta åtkomst till data och göra det möjligt för användarna att få de svar de behöver samtidigt som säkerheten upprätthålls. Även om varje organisation har olika krav beskriver tabellen nedan det idealiska tillståndet för styrning av dataåtkomst genom självbetjäning:

<table class="table--plain"><thead><tr><th><p>Område</p></th><th><p>IT-administratörer/<br>BI-specialister</p></th><th><p>Innehållsförfattare</p></th></tr></thead><tbody><tr><td><p>Hantering av datakällor</p></td><td><p>Ger tillgång till källor till data och ser till att organisationens datastrategi, policyer och förfaranden efterlevs.<br></p></td><td><p>Definierar, hanterar och uppdaterar datamodeller som används för analys.</p></td></tr><tr><td><p>Datakvalitet</p></td><td><p>Definierar processen för att validera data och bygger förtroende för dess precision vad gäller beslutsfattande.<br></p></td><td><p>Samlar in och presenterar regler för rensning av data som tillämpas på publicerade datamodeller.</p></td></tr><tr><td><p>Databerikning och förberedelse</p></td><td><p>Skapar ETL-processer från flera datakällor för att göra data redo för analys.<br></p></td><td><p>Samlar in och presenterar regler för berikning och förberedelse som tillämpas på publicerade datamodeller.</p></td></tr><tr><td><p>Datasäkerhet</p></td><td><p>Definierar säkerhetsparametrar och åtkomstkontroller för publicerade datamodeller.<br></p></td><td><p>Ser till att datasäkerhetspolicyer för företag och externa regelverk efterlevs.</p></td></tr><tr><td><p>Metadatahantering</p></td><td><p>Definierar organisatoriska policyer och processer för metadatahantering.<br></p></td><td><p>Definierar, uppdaterar och presenterar metadata på fältnivå för användare.</p></td></tr><tr><td><p>Övervakning och hantering</p></td><td><p>Övervakar och reviderar användning för att säkerställa efterlevnad och lämpligt utnyttjande av dataresurser.<br></p></td><td><p>Övervakar och spårar användningsmätvärden för centralt hanterade datamodeller.</p></td></tr></tbody></table>

## Innehållshantering i Tableau

I takt med att användningen av analys ökar blir allt fler affärskritiska beslut datadrivna. Nettoeffekten är inte bara en ökning av innehållsvolymen utan också av de olika kompetensnivåerna bland användarna som kommer att samarbeta och avslöja värdefulla insikter. Med allt fler människor som använder data dagligen är det avgörande att Tableau-innehållet kan säkras, kontrolleras och vara tillförlitligt. Det behöver också organiseras så att människor kan upptäcka, konsumera och skapa innehåll med tillförsikt. Utan innehållsstyrning kommer användarna att få det allt svårare att hitta det de behöver bland irrelevanta, inaktuella eller duplicerade arbetsböcker och datakällor.

Innehållsstyrning omfattar processer som håller innehållet i din miljö relevant och uppdaterat, som att veta när innehåll ska tas bort för att det inte drar förväntad trafik eller ta reda på varför ingen använder en viktig instrumentpanel när de fattar beslut. Ansvaret för att se till att organisationens policyer för innehållsstyrning följs är ett centralt ansvar för innehållsförfattarna.

Det här avsnittet ger IT-administratörer och affärsanvändare de centrala begrepp som ligger till grund för Tableaus funktioner för innehållsstyrning och vägledning om hur dessa begrepp ska tillämpas för att hantera innehållet som skapas i en väl fungerande, modern analysplattform.

### Innehållshantering

Genom att fastställa en konsekvent organisationsstruktur för innehåll kan administratörer hantera innehållet och göra det lättare för användare att hitta det. Tableau Server och Tableau Cloud ger dig den flexibilitet som krävs för att strukturera din miljö och hantera innehåll utifrån dina specifika styrningskrav. Om du strukturerar din plats på ett genomtänkt sätt kan du leverera äkta självbetjäningsanalys i stor skala och säkerställa en ansvarsfull användning av data så att dina användare kan upptäcka och dela insikter.

#### Projekt

Användarna kan dela innehåll och samarbeta genom att skapa och publicera innehåll i ett projekt i Tableau Server eller Tableau Cloud. Projekt är standardbehållare som används för att organisera och säkra innehåll. De innehåller arbetsböcker, datakällor, flöden och andra kapslade projekt. Detta ger en skalbar struktur för att hantera åtkomst till innehållet som publiceras i Tableau.

Organisationer är inte platta och det är inte heller det sätt på vilket du styr ditt innehåll. Projekt och kapslade projekt fungerar ungefär som mapparna i ett filsystem och tillhandahåller hierarkiska strukturer som samlar relaterad data och innehåll med de användare, grupper och respektive behörigheter som speglar din verksamhet. Endast administratörer kan skapa projekt på högsta nivå, men det är enkelt att delegera kapslade projekt till projektägare eller projektledare för deras specifika behov. Några vanliga metoder för innehållshantering är organisatoriska (per avdelning/team), funktionella (per ämne) eller hybrida (kombination av organisatoriska och funktionella) metoder. När innehållsstrukturen planeras bör det tvärfunktionella Tableau-teamet fastställa konsekventa namnkonventioner för projekt och de grupper som kommer att ha tillgång till dem.

Vid den första driftsättningen av Tableau Server kommer till exempel försäljnings-, marknadsförings- och IT-avdelningarna att introduceras. Enligt organisationsstrukturen skapas projekt på högsta nivå för varje avdelning. Användarna på dessa tre avdelningar råkar också vara en del av det tvärfunktionella teamet för digital omvandling. Eftersom innehållet om digital omvandling omfattar användare från flera avdelningar behövs ett separat projekt med namnet Digital omvandling. Användarna från varje avdelning kommer att ingå i en grupp som har tillgång till dem. Användare och grupper ser endast de projekt som de har tillgång till, så du behöver inte vara orolig för hur många projekt du ser som administratör.

![Ett diagram med fem mappar, där var och en är märkt med en egen avdelning.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_TopLevel.png)

#### Sandlådeprojekt och certifierade projekt

För att stödja självbetjäning bör sandlåde- och produktionsprojekt användas. Sandlådeprojekt innehåller ad hoc-innehåll eller ocertifierat innehåll och produktionsprojekt innehåller validerat, certifierat innehåll. Användarna bör förstå de skilda syften som dessa två projekttyper har. Alla innehållsförfattare med tillgång till ett sandlådeprojekt kan fritt utforska data, författa innehåll och utföra ad hoc-analys. Produktionsprojektets validerade och certifierade innehåll innebär att det finns en hög grad av tillit och förtroende för datadrivet beslutsfattande.

Publicering i produktionsprojektet begränsas till en liten grupp användare som validerar, främjar och certifierar innehåll för denna plats. Dessa uppgifter för innehållshantering bör delegeras till användare som är projektägare och projektledare. Mer information finns i Project Level Administration (Administration på projektnivå) ([Tableau Server](https://help.tableau.com/current/server/sv-se/projects.htm#projectlevel-administration) | [Tableau Cloud](https://help.tableau.com/current/online/sv-se/projects.htm#projectlevel-administration)). Rollerna och processen för validering, främjande och certifiering av innehåll beskrivs senare i detta ämne.

I diagrammet nedan visas försäljningsavdelningens projekthierarki med ett Data Sources-projekt som innehåller datakällor för hela avdelningen. De kapslade projekten inom försäljningsavdelningens projekt mappar till försäljningsregioner. Grupper som motsvarar användarna inom varje region har tillgång till lämpliga regionala kapslade projekt. Det innehåll som skapas av regionerna finns tillsammans med de kapslade projekten inom regionerna, vilket används för att organisera och säkra innehållet vid behov. Det är lämpligt att börja med organisationsstrukturen för att komma igång med att mappa strukturen för ditt Tableau-innehåll, eftersom avdelningarna sannolikt redan har tillgång till säkerhet, data och program som motsvarar deras arbetsuppgifter.

![En projekthierarki för försäljning.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_Sales.png)

Som ett exempel på ett avdelningsteam, förgrenar sig marknadsföringsavdelningen (Marketing) för att rymma gemensamma resurser som avdelningsövergripande produktionsinnehåll och datakällor, men låser sedan specifika resurser för en grupp som Digital som har sina egna produktions- och sandlådeprojekt. Projekthierarkin för marknadsföring (Marketing) visas nedan.

![En projekthierarki för marknadsföring.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_Marketing.png)

Behörigheter bör hanteras på projektnivå med hjälp av låsta projekt och grupper för att upprätthålla kontrollerad åtkomst till innehåll och förenkla administrationen. Även om det är möjligt att hantera behörigheter på objektsnivå med olåsta projekt, blir de snabbt otympliga att hantera. Låsta projekt säkrar data samtidigt som de ger möjlighet till samarbete mellan projekt när du behöver det. Mer information finns i Use Projects to Manage Content Access (Använda projekt för att hantera åtkomst till innehåll) ([Windows](https://help.tableau.com/current/server/sv-se/projects.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/projects.htm)).

I och med införandet av låsta, kapslade projekt i 2020.1 kan ett projekt låsas på vilken nivå som helst i projekthierarkin, oavsett om det överordnade projektet är låst med andra behörigheter eller inte. Tableau Server- och platsadministratörer och Tableau Cloud-platsadministratörer kan hantera innehåll och behörigheter mer effektivt genom att delegera ansvar för innehållshantering till projektägare eller projektledare, som är närmare arbetet. De använder de låsta kapslade projekten med den behörighetsmodell som uppfyller deras specifika gruppbehov på alla nivåer i hierarkin.

![Dialogrutan Inställningar för innehållsbehörighet för att tillåta tillämpning av projektbehörigheter till kapslade projekt.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_LockedNested.png)

Markera **Apply to nested projects** (Tillämpa på kapslade projekt) om du vill låsa kapslade projekt oberoende av varandra.

#### Samlingar

[Collections](https://help.tableau.com/current/pro/desktop/sv-se/collections.htm) (Samlingar) introducerades i 2021.2 och tillhandahåller en virtuell behållare för ditt innehåll. Du kan se samlingar som en spellista i Spotify, där du kan välja ut en kombination av innehåll som du vill dela med andra. Den här funktionen skiljer sig från Favoriter, som du inte kan dela med andra.

Att komma igång med samlingar är enkelt och tillgängligt för alla Tableau-användares platsroller.

Du kan lägga till de flesta innehållstyper (t.ex. arbetsböcker, vyer, datakällor osv.) i en samling från varje del av en enskild plats, oavsett var i projektet den finns. Det är ett flexibelt sätt att introducera nya teammedlemmar, stödja dina arbetsflöden och dela relaterat innehåll utan att flytta eller duplicera befintliga objekt. Objektbehörigheter upprätthålls fortfarande så att endast lämpliga användare kan se och få tillgång till innehållet i samlingen.

Det finns många sätt att använda samlingar i organisationens ramverk för innehållshantering. För att ta exemplet ovan igen; tänk dig att din organisation har flera projekt (försäljning och marknadsföring). Du vill ge användarna möjlighet att enkelt hitta relaterat innehåll från alla dessa projekt och skapar därför en samling. Nu kan grupperna enkelt ta fram en fullständig bild av ett ämne från ett och samma ställe.

#### Personlig sandlåda

För att ge alla individer en plats där de kan spara sitt arbete i säkerhet på Tableau Server eller Tableau Cloud bör du skapa en enda personlig sandlåda och behörigheter för att begränsa innehållsägare till att endast visa sina egna objekt. Den personliga sandlådan kan användas för ad hoc-analys eller pågående analys och döljer innehåll som inte är redo för bred spridning. När de är klara kan användarna flytta sitt innehåll till avdelningens sandlåda för validerings-, marknadsförings- och certifieringsprocesserna. En enda personlig sandlåda för alla användare minskar den administrativa bördan genom att minska antalet projekt som ska säkras och hanteras. När du har skapat ett projekt på högsta nivå med namnet Personal Sandbox (Personlig sandlåda) ställer du in behörigheterna för projektet för All Users (Alla användare) till Publish (Publicera), **None** (Inga) för arbetsböcker och **None** (Inga) för datakällor, **None** (Inga) för flöden och **None** (inga) för mätvärden (Den gamla funktionen Mätvärden fasade ut i februari 2024 för Tableau Cloud och i Tableau Server version 2024.2. Mer information finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm).).

![En tabell för behörighetsregler som visar alternativ för alla användare.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_PermissionPubOnly.png)

Behörigheter endast för utgivare och endast på projektnivå

Med innehållet i den personliga sandlådan på en enda plats kan administratörer övervaka hur ofta innehållet visas, föreslå när ägarna bör ta bort föråldrat innehåll och kontrollera vem som använder den personliga sandlådan mest. Innehållsägare kan alltid se det innehåll de äger, även om det publiceras i ett projekt där de inte får visa arbetsböcker och datakällor. Auktorisering förklaras närmare i nästa avsnitt.

#### Platser

Både Tableau Server och Tableau Cloud har stöd för multitenans vid platsanvändning. I Tableau Server kan du skapa flera platser och fastställa en säkerhetsgräns som isolerar specifika användare, grupper, data och specifikt innehåll på samma Tableau Server-driftsättning. Användare på en plats har inte tillgång till andra platser och kan inte heller se dem. På grund av de strikta gränserna fungerar platser bra när det finns ett medvetet behov av att hindra användare från att samarbeta eller när innehållet kan hållas åtskilt under alla faser av utvecklingen.

I diagrammet nedan visas till exempel två Tableau Server-platser. I det här exemplet har unika användare på Site (Plats) 1 ingen tillgång till Site 2, inklusive data och innehåll. En användare som har tillgång till både Site 1 och Site 2 kan bara logga in på en plats åt gången. Om något innehåll behövs av användarna på båda platserna måste det dupliceras på varje plats, eller så måste en ny plats skapas för det delade innehållet för dessa användare. Detta skapar mycket mer administrativt arbete med att övervaka, mäta och underhålla. I Tableau Cloud är Tableau-instansen en enda plats.

![Ett diagram med två Tableau Server-platser med hårda gränser.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_SiteDiagram.png)

Platser skapar hårda gränser (se diagrammet ovan)

Platser i Tableau Server kan till en början verka vara en användbar konstruktion för att segmentera datakällor, arbetsböcker och användare, men säkerhetsgränsen förbjuder samarbete och innehållsfrämjande som de flesta organisationer behöver för verklig självbetjäning i stor skala. Därför bör du noga överväga konsekvenserna av att använda platser i stället för projekt på en enskild plats med delegerat ansvar för innehållshantering. För att illustrera de hårda gränserna mellan platser kan du se att när du startar en ny plats måste relevanta datakällor skapas på nytt i den nya instansen.

Nya platser bör endast skapas när du behöver hantera en unik uppsättning användare och deras innehåll separat från alla andra Tableau-användare och innehåll, eftersom innehållet avsiktligt inte kan delas över gränserna. Se Sites Overview (Översikt av platser) ([Windows](https://help.tableau.com/current/server/sv-se/sites_intro.htm)   [Linux](https://help.tableau.com/current/server-linux/sv-se/sites_intro.htm)) för mer information och exempel på när det är lämpligt att använda webbplatser.

Viktiga överväganden för innehållshantering

- Kommer arbetsböcker och datakällor att delas över hela företaget?
- Kommer platser att användas för att isolera känsligt innehåll eller känsliga avdelningar?
- Kommer projekt att hanteras på organisationsnivå (avdelningar/team), funktionsnivå (ämnen) eller med en hybridmetod?
- Har sandlåde- och produktionsprojekt konfigurerats för att stödja ad hoc-innehåll och validerat innehåll?
- Används namnkonventioner för innehållet?
- Publicerar författare flera kopior av samma arbetsbok med olika filter valda?
- Har innehållet en beskrivning, taggar och följer stilangivelser för visualisering?
- Har du fastställt en förväntad belastningstid och ett förfarande för undantag?
- Finns det ett förfarande för omfördelning av äganderätten till innehållet när anställda lämnar företaget?

### Auktorisering

När en användare försöker logga in på Tableau verifieras användarens identitet genom autentisering. Alla som behöver tillgång till Tableau Server måste vara representerade som användare i Tableau Servers identitetsregister ([Windows](https://help.tableau.com/current/server/sv-se/plan_identity_store.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/plan_identity_store.htm)). [Tableau Cloud-autentisering](https://help.tableau.com/current/online/sv-se/security_auth.htm) stödjer Tableau, Google och SAML för verifiering av användaridentitet. Auktorisering avser hur och vad användare kan få tillgång till på Tableau Server eller Tableau Cloud efter att användaren har autentiserats. Auktorisering inkluderar:

- Vad användare tillåts göra med innehåll som är värdbaserat på Tableau Server och Tableau Cloud, som platser, projekt, arbetsböcker, vyer, datakällor och flöden.
- Vilka uppgifter användare tillåts utföra för att administrera Tableau Server eller Tableau Cloud, som att konfigurera inställningar för server eller plats, köra kommandoradverktyg, skapa platser och andra uppgifter.

Auktorisering för dessa åtgärder hanteras av Tableau Server och Tableau Cloud och bestäms av en kombination av användarens licenstyp, platsroll och behörigheter som är kopplade till specifika enheter, till exempel arbetsböcker och datakällor. Tableaus användarbaserade licenser har implicit styrning inbyggd på grund av den kapacitet som ingår i dem. Mer information om specifik kapacitet för varje licens finns i [Tableau för team och organisationer](https://www.tableau.com/sv-se/pricing/teams-orgs).

När du lägger till användare på en plats på Tableau Server eller Tableau Cloud måste du tilldela dem en platsroll oberoende av deras licenstyp. Platsrollen definierar den maximala åtkomstnivå som en användare kan ha på platsen.

Användare med en Tableau Creator-licens har tillgång till Tableau Server eller Tableau Cloud, Tableau Desktop, Tableau Prep Builder och Tableau Mobile. Följande platsroller använder en Tableau Creator-licens:

<table class="table--plain"><thead><tr><th><p>Platsroll</p></th><th><p>Beskrivning</p></th></tr></thead><tbody><tr><td><p>Serveradministratör</p></td><td><p>Endast tillgängligt på Tableau Server och inte tillämpligt på Tableau Cloud.</p><p>Konfigurerar inställningar för Tableau Server, alla platser på servern, användare och grupper samt alla innehållsresurser, till exempel projekt, datakällor (inklusive anslutningsinformation), arbetsböcker och flöden.<br></p><p>Ansluter till publicerade Tableau-datakällor eller extern data från webbläsaren, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> eller Tableau Prep Builder; skapar och publicerar nya datakällor och flöden; författar och publicerar arbetsböcker.<br></p></td></tr><tr><td><p>Platsadministratör – Creator</p></td><td><p>Obegränsad åtkomst till innehåll som beskrivningen ovan, men på platsnivå. Ansluter till Tableau eller extern data i webbläsaren, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> eller Tableau Prep Builder; skapar nya datakällor; bygger och publicerar innehåll.</p><p>På Tableau Server kan serveradministratörer bestämma om de vill låta platsadministratörer hantera användare och tilldela platsroller och platsmedlemskap. Som standard tillåts platsadministratörer dessa funktioner på Tableau Server och alltid på Tableau Cloud.</p><p>Det här är den högsta åtkomstnivån för Tableau Cloud. Platsadministratörer har tillgång till inställningarna för platskonfiguration.</p></td></tr><tr><td><p>Creator</p></td><td><p>Anslut till data för att skapa nya datakällor och instrumentpaneler som publiceras och delas på Tableau Server och Tableau Cloud. Datastewards (databasadministratörer eller dataanalytiker) publicerar datakällor. Creators införlivar processdefinitioner, policyer, riktlinjer och affärskunskaper för företagets metadatahantering i enlighet med organisatoriska och/eller lagstadgade skyldigheter.</p><p>&nbsp;</p></td></tr></tbody></table>

Användare med en Tableau Explorer-licens har tillgång till Tableau Server eller Tableau Cloud och Tableau Mobile. Följande platsroller använder en Tableau Explorer-licens:

<table class="table--plain"><thead><tr><th><p>Platsroll</p></th><th><p>Beskrivning</p></th></tr></thead><tbody><tr><td><p>Platsadministratör – Explorer</p></td><td><p>Samma tillgång till plats- och användarkonfiguration som platsadministratör – Creator, men kan inte ansluta till extern data från webbredigeringsmiljön.</p><p>Ansluter till publicerade Tableau-datakällor för att skapa nya arbetsböcker och redigera och spara befintliga arbetsböcker.</p></td></tr><tr><td><p>Explorer (kan publicera)</p></td><td><p>Publicerar nytt innehåll från webbläsaren, bläddrar bland och interagerar med publicerade vyer, använder alla interaktionsfunktioner. Kan redigera i webbredigeringsmiljön och spara befintliga arbetsböcker och spara nya fristående datakällor från dataanslutningar som är inbäddade i arbetsböcker, men kan inte ansluta till extern data och skapa nya datakällor.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Bläddrar bland och interagerar med publicerade vyer. Kan prenumerera på innehåll, skapa datadrivna aviseringar, ansluta till publicerade Tableau-datakällor och öppna arbetsböcker i webbredigeringsmiljön för ad hoc-frågor, men de kan inte spara sitt arbete.</p><p>&nbsp;</p></td></tr></tbody></table>

Användare med en Tableau Viewer-licens har åtkomst till Tableau Server eller Tableau Cloud och Tableau Mobile.

<table class="table--plain"><thead><tr><th><p>Platsroll</p></th><th><p>Beskrivning</p></th></tr></thead><tbody><tr><td><p>Viewer</p></td><td><p>Visar och interagerar med filter och innehåll. Användare kan även ta emot aviseringar som utlösts av affärshändelser.</p></td></tr></tbody></table>

Användare som har lagt till i Tableau Server eller Tableau Cloud men utan licens är Olicensierade.

<table class="table--plain"><thead><tr><th><p>Platsroll</p></th><th><p>Beskrivning</p></th></tr></thead><tbody><tr><td><p>Olicensierad</p></td><td><p>Olicensierade användare kan inte logga in på Tableau Server eller Tableau Cloud.</p><p>&nbsp;</p></td></tr></tbody></table>

Platsroller tillsammans med innehållsbehörigheter bestämmer vem som kan publicera, interagera med eller bara visa publicerat innehåll, samt vem som kan hantera platsens användare och administrera själva platsen. Projektteamet ska arbeta tillsammans för att definiera behörighetsmodellen för innehåll. Tableau Server- och/eller platsadministratörer tilldelar behörighetsregler till grupper och låser dem till projektet. Låsta projekt tillämpar behörighetsregler på allt innehåll i behållaren, inklusive kapslade projekt. Mer information finns i [Ställa in standardbehörigheter för projekt och låsa projektet](https://help.tableau.com/current/online/sv-se/projects_data_gov.htm#lock-perms).

Tableau har standardregler för behörighet för projekt, arbetsböcker och datakällor, eller så kan du definiera anpassade behörighetsregler för dessa innehållstyper.  

<table class="plain"><thead><tr><th><p>Mall för behörighetsregler</p></th><th><p>Beskrivning</p></th></tr></thead><tbody><tr><td><p>Projektledare</p></td><td><p>I kombination med lämplig platsroll får användaren eller gruppen full tillgång till projektet, dess underordnade projekt och innehåll som publicerats i projekthierarkin.</p><p>&nbsp;</p></td></tr><tr><td><p>Editor</p></td><td><p>Tillåter användaren eller gruppen att ansluta till, redigera, ladda ner, ta bort och ange behörigheter för datakällor eller arbetsböcker i projektet.</p><p>&nbsp;</p><p>De kan också publicera datakällor, och förutsatt att de är ägare till en datakälla som de publicerar kan de uppdatera anslutningsinformation och scheman för extraktuppdatering. Den här behörigheten är relevant för vyer när vyn som de får tillgång till ansluter till en datakälla.</p><p>&nbsp;</p></td></tr><tr><td><p>Utgivare</p></td><td><p>Tillåter användaren eller gruppen att publicera arbetsböcker och datakällor i projektet.</p><p>&nbsp;</p></td></tr><tr><td><p>Connector</p></td><td><p>Tillåter användaren eller gruppen att ansluta till datakällor i projektet.</p><p>&nbsp;</p></td></tr><tr><td><p>Viewer</p></td><td><p>Tillåter användaren eller gruppen att visa arbetsböcker och vyer i projektet.</p><p>&nbsp;</p></td></tr><tr><td><p>Ingen</p></td><td><p>Anger alla funktioner för behörighetsregeln till Ospecificerad.</p><p>&nbsp;</p></td></tr><tr><td><p>Nekad</p></td><td><p>Anger alla funktioner för behörighetsregeln till Nekad.<br></p></td></tr></tbody></table>

Anpassade behörigheter ger möjlighet till mer detaljer i behörigheterna – från åtkomst till eller nedladdning av en datakälla till hur en användare interagerar med publicerat innehåll. Tableaus intuitiva gränssnitt gör det enkelt att associera användare till funktionsgrupper och att se vem som har åtkomst till vilket innehåll. Mer information finns i [Ange behörigheter för enskilda innehållsresurser](https://help.tableau.com/current/server/sv-se/permissions.htm). Om Data Management finns med, krävs det ytterligare överväganden för behörigheter till externa resurser. Mer information finns i [Hantera behörigheter för externa resurser](https://help.tableau.com/current/server/sv-se/dm_perms_assets.htm).

  

![Fönstret Projektbehörighet med raden Grupp markerad.](/tableau/current/sv-se/blueprint/sv-se/Img/perms_projectwrkbkperms.png)

Du bör skapa grupper lokalt på servern eller importera från Active Directory/LDAP och synkronisera ([Windows](https://help.tableau.com/current/server/sv-se/groups_create_adsync.htm) | [Linux](https://help.tableau.com/current/server-linux/sv-se/groups_create_adsync.htm)) enligt upprättat schema. Synkroniseringsscheman fastställs av Tableau Server-administratören eller Tableau Cloud-platsadministratörerna. För att förenkla underhållet tilldelar du behörigheter till grupper på projektnivå, vilket framgår nedan. För Tableau Cloud kan du [automatisera användaretablering och gruppsynkronisering i Tableau Cloud via en extern identitetsprovider](https://help.tableau.com/current/online/sv-se/scim_config_online.htm) via SCIM och lägga till eller ta bort användare eller lägga till eller ta bort medlemmar från grupper med hjälp av [REST API](https://help.tableau.com/current/online/sv-se/dev_resources.htm) och programmering.  

Mer information finns i [Snabbstart för att ställa in behörigheter](https://help.tableau.com/current/server/sv-se/qs_permissions.htm), [Konfigurera projekt, grupper och behörigheter för hanterad självbetjäning](https://help.tableau.com/current/server/sv-se/projects_data_gov.htm), och [Referens för behörigheter](https://help.tableau.com/current/server/sv-se/permissions.htm).

Viktiga överväganden för auktorisering

- Vilken än den lägsta platsrollen för gruppsynkronisering i Active Directory/LDAP eller SCIM?
- Har du angett alla behörigheter för gruppen All Users (Alla användare) i standardprojektet som None (Ingen)?
- Behövs det uttryckliga begränsningar (Neka behörigheter) för gruppen Alla användare för att propagera till alla användarkonton?
- Har du skapat grupper som motsvarar en uppsättning med funktioner för webbredigering och visning för varje projekt?
- Har du granskat effektiva behörigheter för utvalda användare för att testa din behörighetsmodell?
- Har du låst behörigheter i det överordnade projektet för att bibehålla säkerheten i hela projekthierarkin?
- Har servicekonton med användarnamn/lösenord fastställts för publicerade datakällor?

### Validering av innehåll

Validering av innehåll är det första steget i en serie händelser som leder till innehållscertifiering. I likhet med datakvalitetsområdet inom datastyrning omfattar innehållsvalidering processerna för att validera att innehållet är korrekt, fullständigt, tillförlitligt, relevant och aktuellt.

Den första roll som validerar innehåll bör vara dess författare. Författarna bör också be om feedback från målgruppen. Detta kan göras i en informell feedbackgrupp eller genom att dela en länk till arbetsboken. Datastewards har också en roll i att säkerställa korrekta data och granska en inbäddad datakälla som en potentiell kandidat för publicering och certifiering. Om datakällan är inbäddad i arbetsboken bör datastewarden överväga om det är en potentiell kandidat för publicering och certifiering. Förutom kontroll av riktigheten i data och beräkningar ska validering av innehåll även inkludera att platsadministratören eller projektledaren granskar varumärkeshantering, layout, formatering, prestanda, filter, åtgärder på dashboards samt beteenden vid kantfall.  

Viktiga överväganden för validering av innehåll

- Vem är involverad i valideringsprocessen?
- Är arbetsboken korrekt, fullständig, tillförlitlig, relevant och aktuell?
- Ersätter det nya innehållet befintligt innehåll?
- Är underliggande data och beräkningar korrekta?
- Återspeglar arbetsboken företagets varumärke?
- Har arbetsboken en logisk layout?
- Har alla axlar och siffror en korrekt formatering?
- Läses dashboards in inom rimlig tid?
- Återges filter- och instrumenpanelåtgärder korrekt på målvyerna?
- Är instrumentpanelen fortfarande användbar vid kantbeteende (filtrerat på allt, inget, ett värde osv.)?

### Kampanjinnehåll

När innehållsvalideringen är klar används processen för innehållsfrämjande för att publicera arbetsboken på en betrodd projektplats eller lägga till tilldelningen av certifieringsmärken för publicerade datakällor. Nedan visas ett exempel på ett arbetsflöde i en arbetsbok.

![Ett flödesschema som visar stegen för att publicera en arbetsbok.](/tableau/current/sv-se/blueprint/sv-se/Img/bp_governance_in_tableau_13.png)

Arbetsflöden i arbetsböcker  

Författare av innehåll ansluter till data, skapar nya instrumentpaneler och publicerar i sandlådeprojektet. Platsadministratörer eller projektledare validerar och godkänner innehållet. Det godkända innehållet publiceras i produktionsprojektet. [Content Migration Tool](https://help.tableau.com/current/server/sv-se/cmt-intro.htm), som licensieras som en del av [Tableau Advanced Management](https://help.tableau.com/current/server/sv-se/itm_intro.htm), är ett enkelt sätt att främja eller migrera innehåll mellan Tableau Server-projekt. Du kan göra detta mellan projekt på separata Tableau Server-installationer (till exempel mellan en utvecklingsinstans av Tableau Server och en produktinstallation med lämplig licensiering för varje miljö), eller mellan projekt på en enda Tableau Server-installation. Content Migration Tools användargränssnitt guidar dig genom de steg som krävs för att skapa en migreringsplan som du kan använda en gång eller använda som mall för flera migreringar. Se [Content Migration Tool Use Cases](https://help.tableau.com/current/server/sv-se/cmt-use-cases.htm) (Användningsfall för Content Migration Tool) för mer information om användningsfall.

Om IT-kraven kräver tre separat licensierade miljöer (utveckling, kvalitetskontroll och produktion) ska du inte försöka replikera en traditionell utvecklingscykel enligt vattenfallsmodellen med hjälp av en modern analysplattform. Användare kan föredra kvalitetskontrollmiljön för att kringgå strikta policyer eller förseningar med att få in innehåll i produktionen. Arbeta därför för en bra balans genom att automatisera migreringen av innehåll till produktionsservern med anpassade arbetsflödesskript med hjälp av Tableaus REST API:er.  

Viktiga överväganden för främjande av innehåll

- Vem är involverad i främjandeprocessen?
- Har innehållsfrämjande roller en checklista med kriterier att utvärdera?
- Har du gjort en tydlig avgränsning mellan certifierat innehåll och ad hoc-innehåll för varje projekt?
- Är processen tillräckligt agil för att stödja iterationer och innovation?
- Har du arbetsflöden för att hantera både direkta och begränsade datakällor och arbetsböcker?

### Certifiering av innehåll

När innehållet har validerats och främjats får det en betrodd, certifierad status när en platsadministratör, projektledare eller utgivare (innehållsförfattare eller datasteward) med behörighet till produktionsprojektet främjar arbetsboken eller datakällan till den angivna platsen. Certifiering gör att innehåll kan upptäckas av innehållskonsumenter och förbättrar datastewardens möjligheter att styra företagsomfattande data mer effektivt i Tableau genom att minska spridningen av duplicerade arbetsböcker och datakällor.

Använd de grundläggande krav som fastställdes i viktiga överväganden för innehållsvalidering som kriterier för att bli certifierad. Innehållsförfattarna bör ha en tydlig förståelse för hur certifieringsprocessen fungerar från början till slut, och innehållskonsumenterna bör veta var det certifierade innehållet publiceras i produktionsprojektet, i enlighet med standarder för innehållshantering.

Certifiering av datakällor gör det möjligt för datastewards att främja specifika datakällor i din Tableau-driftsättning som pålitliga och redo att användas. Certifierade datakällor får förmånsbehandling i sökresultaten i Tableau Server och Tableau Cloud och i vår algoritm för smarta rekommendationer av datakällor så att de kan upptäckas och lätt återanvändas.

![https://cdnl.tblsft.com/sites/default/files/blog/data\_source\_certification\_3new.png](/tableau/current/sv-se/blueprint/sv-se/Img/bp_governance_in_tableau_14.png)  
Certifierad datakälla

Viktiga överväganden för certifiering av innehåll

- Vem ansvarar för tilldelning av certifierat innehåll?
- Har alla kriterier för att uppnå certifieringsstatus uppfyllts?
- Är alla fält ifyllda: om, certifieringsnoteringar, taggar?

### Innehållsanvändning

Innehållsanvändning är ett mätvärde för effektiv användning av data för affärsbeslut, men det går inte att ge en fullständig bild enbart med hjälp av Trafik till vyer. Mätning av innehållsanvändning hjälper driftsättningen att fungera i stor skala och utvecklas genom att förstå användarbeteenden; vem som skapar och konsumerar innehåll samt kvaliteten och relevansen i instrumentpaneler och datakällor. Om innehåll inte konsumeras kan du identifiera det och vidta lämpliga nästa steg.

Tableau Server-administratörer och Tableau Cloud-platsadministratörer bör övervaka breda användningsmönster med administrativa standardvyer. För mer specifika krav är det möjligt att skapa anpassade admininstrationsvyer. För Tableau Server kan detta göras med data från Tableau Server-lagringsplatsen. I Tableau Cloud har platsadministratörer tillgång till [övervakning av platsaktivitet](https://help.tableau.com/current/online/sv-se/to_adminview_section.htm) med administrativa standardvyer och kan [använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm). Platsadministratörer bör mäta och revidera användning av publicerat innehåll – både certifierat och ad hoc-innehåll – inom platsen. Om exempelvis användningen av ad hoc-innehåll är betydligt högre än användningen av certifierat innehåll kan det vara så att marknadsföringsprocessen är för restriktiv eller tar för lång tid utifrån affärsbehoven.

Platsadministratörer bör se över innehållsanvändningen i förhållande till förväntade målgruppsstorlekar som dokumenterats på fliken [Tableau-användningsfall och -datakällor](https://help.tableau.com/current/blueprint/sv-se/bp_use_cases.htm) i [Tableau Blueprint Planner (Tableau Blueprint-planeraren)](https://mkt.tableau.com/TableauBlueprintPlanner.xlsx). Enskilda innehållsskapare bör också granska utnyttjandet av deras innehåll i sparkline-verktygstipset genom att hovra över arbetsbokens miniatyrbild eller välja Who Has Seen This View (Vem har visat den här vyn) från menyn. Mer information finns i [Mätning av Tableau-användarnas engagemang och acceptans](https://help.tableau.com/current/blueprint/sv-se/bp_measure_user_engagement.htm).  

Viktiga överväganden för innehållsanvändning

- Hur mycket trafik går till respektive vy?
- Vad är definitionen för inaktuellt innehåll? Hur ofta rensas inaktuellt innehåll?
- Hur stor indirekt användning (aviseringar och prenumerationer) förekommer?
- Levereras prenumerationer i tid?
- Stämmer den faktiska målgruppsstorleken med förväntningarna?
- Följer innehåll en veckovis, månatlig eller kvartalsvis trend?
- Hur ofta sker inloggning eller hur många dagar är det sedan den senaste inloggningen per användargrupp?
- Hur fördelas storleken på arbetsboken och datakällan?

### Översikt av datastyrning

Följande tabell beskriver det idealiska tillståndet för främjande och styrning av innehåll i en effektiv modern analysplattform:

<table class="tablea--plain"><thead><tr><th><p>Område</p></th><th><p>IT-administratörer/BI-specialister</p></th><th><p>Innehållsförfattare</p></th></tr></thead><tbody><tr><td><p>Innehållshantering</p></td><td><p>Skapar och bibehåller en miljö för lagring och organisering av publicerat innehåll.</p><p>&nbsp;</p></td><td><p>Säkerställer att innehållet på deras plats eller i deras projekt är relevant.</p></td></tr><tr><td><p>Säkerhet och behörigheter</p></td><td><p>Säkrar analysinnehåll och beviljar användare lämpliga åtkomstnivåer baserat på innehållets typ, känslighet, affärsbehov osv.</p><p>&nbsp;</p></td><td><p>Ser till att policyer för organisationens säkerhet och behörigheter efterlevs.</p></td></tr><tr><td><p>Validering av innehåll</p></td><td><p>Definierar en process för att kontrollera att innehållet är korrekt.</p></td><td><p>Har tillgång till plattformskapaciteter och hjälper till med validering och noggrannhetsverifiering av användargenererat analysinnehåll.</p><p>&nbsp;</p></td></tr><tr><td><p>Kampanjinnehåll</p></td><td><p>Fastställer processer för främjande av innehåll.</p></td><td><p>Främjar validerat analysinnehåll till en centraliserad och betrodd miljö enligt fastställd kontrollprocess.</p><p>&nbsp;</p></td></tr><tr><td><p>Certifiering av innehåll</p></td><td><p>Fastställer processer för certifiering av innehåll.</p></td><td><p>Certifierar innehåll som betrott och avgränsar detta från icke betrott innehåll i samma miljö.</p><p>&nbsp;</p></td></tr><tr><td><p>Innehållsanvändning</p></td><td><p>Mäter breda användningsmönster inom organisationens affärsenheter.</p></td><td><p>Mäter och reviderar användning av publicerat innehåll och spårar användning av icke betrott innehåll.</p><p>&nbsp;</p></td></tr></tbody></table>