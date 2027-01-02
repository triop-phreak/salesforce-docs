---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3704f1820d3acb4d648657063ad73b47593804b6d0773a4b12136a7541b925b
title: Förstå Salesforce- och Data Cloud-termer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/tableau-next/tableau_next_sf_datacloud_terms.md
canonical_url: https://help.tableau.com/current/tableau-next/sv-se/tableau_next_sf_datacloud_terms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8517f75309032de9622abd0df865761973fb5c55181f3447a9d17dfe6deb9fd0
description: Understand Salesforce and Data 360 terms for Tableau Next.
products:
  - Tableau Next
---
[Hoppa till huvudinnehåll](#main-content)

# Förstå Salesforce- och Data Cloud-termer

> [!WARNING]
> 
> Data Cloud har bytt namn till Data 360 från och med den 14 oktober 2025. Under övergångstiden kan du se hänvisningar till Data Cloud i vårt program och i vår dokumentation. Även om namnet är nytt är funktionaliteten och innehållet oförändrat.

I takt med att [Tableau Next och Tableau](https://help.tableau.com/current/online/sv-se/tableau_next_tableau_product_overview.htm) fortsätter att bygga starkare integreringar gör vi det möjligt att göra analyser var du vill, oavsett var dina data finns. Det innebär att terminologi och filosofier i Tableau och Data 360 börjar blir alltmer omfattande. Användare som är bekanta med ett system kan tycka att det andra systemet är förvirrande eller främmande, men i slutändan är det bara data.

Det här ämnet är avsett att hjälpa användarna att orientera sig, oavsett vilket system de är vana vid eller arbetar i.

## Grundläggande datatermer och begrepp

Det finns många ord för att beskriva data. I den mest generiska bemärkelsen är en **datauppsättning** den samling data du arbetar med.

- En **databas** är den teknikplattform som faktiskt innehåller datan, som Amazon Redshift, Firebird, Google Kalkylark eller Oracle.
- Data lagras ofta som en **tabell** med data. I en databas kan det finnas flera tabeller eller vyer. I Excel eller Google Kalkylark är varje flik en tabell. I en CSV-fil är hela filen en tabell.
- Om de data du behöver är utspridda över flera tabeller måste de kopplas samman i en **datamodell**. En datamodell är den abstrakta representationen av hur tabeller är kopplade till varandra (dataobjekten och deras inbördes relationer).

## Data i Salesforce

I Data 360 delas data upp i olika koncept.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 50%;"></colgroup><thead><tr><th>Datatyp</th><th>Beskrivning</th></tr></thead><tbody><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_streams.htm&amp;type=5" target="_blank">Dataström</a></strong></td><td><p>Anslutningsinformation, som ursprunglig källa (S3, Amazon, Google BigQuery osv.) och vilka fält som hämtas in, vilket fält som är primärnyckeln, hur ofta data uppdateras osv.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&amp;type=5" target="_blank">Datasjöobjekt (DLO)</a></strong></td><td><p>Data som hämtas till Data 360 eller refereras till från ett externt system, till exempel Snowflake, lagras i ett DLO. Data som lagras i ett DLO rensas, omvandlas och förbereds för beräkning och analys.</p><p>Varje tabell med data är ett eget DLO.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm&amp;type=5" target="_blank">Datamodellobjekt (DMO)</a></strong></td><td><p>Ett Data 360-objekt som beskriver strukturen och schemat för data som lagras i ett eller flera DLO:er. Ett DMO är en tabell med data, men den kan komma från ett eller flera DLO:er. DMO:et tar DLO-data och kartlägger dem till ett tillförlitligt format. Regeluppsättningar för identitetsmatchning och annan mallformatering tillämpas i DMO:et. Det finns standarddatamodellobjekt och anpassade datamodellobjekt.</p><p><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&amp;type=5" target="_blank">Datamappningen</a> från ett DLO till ett DMO och mallformateringen hos de flesta datamodellobjekt är harmoniseringskraften i Data 360.</p></td></tr><tr><td><strong><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_calculated_insights.htm&amp;type=5" target="_blank">Beräknat insiktsobjekt (CIO)</a></strong></td><td>Ett datamodellobjekt som skapas efter att en beräknad insikt har bearbetats. Beräknade insikter hjälper användarna att skapa flerdimensionella mätvärden med mätvärden och dimensioner baserade på Data 360-data. Du kan ansluta till ett befintligt CIO i Data 360 och lägga till det som en dataresurs på arbetsytan.</td></tr><tr><td><strong>Kommaseparerat värde (CSV)</strong></td><td><p>En textfil som lagrar data i ett tabelliknande format. CSV-filer används ofta för att flytta data mellan applikationer och program.</p><p><i>För <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></i>: En CSV-fil kan hämtas till en <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>-arbetsyta och data laddas upp och lagras i Data 360 som ett DLO.</p></td></tr></tbody></table>

### En notering om Salesforce-dataobjekt för Tableau-användare

Dataströmmen är anslutningsinformationen.

DLO:et är rådata från dataströmmen. Varje DLO är en enskild tabell.

Ett DMO har ingen direkt motsvarighet i Tableau. Ett DMO kan mappas från flera datasjöobjekt (ungefär som en ”vy” i en databas) och varje DMO är en enskild tabell.

Ett CIO har ingen motsvarighet i Tableau där beräkningar helt enkelt är fält i datakällan som alla andra.

## Data i Tableau

En [Tableau-datakälla](https://help.tableau.com/current/pro/desktop/sv-se/publish_datasources_about.htm) består av information om databasanslutningen, datamodellen, information om hur man kommer åt data (inloggningsuppgifter osv.) eller uppdaterar dem, semantisk information och kanske till och med själva data. De två huvudsakliga gränssnittselementen för att skapa och redigera en datakälla är fliken Datakälla och rutan Data.

**Fliken Datakälla:** På fliken Datakälla upprättas dataanslutningar till den underliggande databasen eller filerna och datamodellen byggs genom att tabeller från en eller flera databaser kombineras till en och samma datakälla med hjälp av [relationer, kopplingar och föreningar](https://help.tableau.com/current/pro/desktop/sv-se/datasource_plan.htm#methods-of-combining-data). Om data finns kvar i den ursprungliga databasen är det en liveanslutning. En kopia av data kan även hämtas till Tableau som ett extrakt som kan uppdateras om så önskas.

**Rutan Data:** I rutan Data samlas semantisk information in, inklusive fältnamn, medlemsalias, hierarkier, grupper, uppsättningar, beräkningar, standardaggregeringar och -färger samt fältbeskrivningar.

**Datakälla:** Tillsammans utgör de ändringar som har gjorts på fliken Datakälla och rutan Data _datakällan_. En datakälla kan vara en publicerad resurs, en fil eller en del av arbetsboken som den skapades i.

- En publicerad datakälla (PDS) är en fristående resurs i Tableau Cloud eller Tableau Server.
- Lokalt kan du även ha filbaserade versioner av en Tableau-datakälla:
    - `.tds` är filtillägget för en Tableau-datakälla som innehåller annan information än data (endast anslutning och semantik).
    - `.tdsx` är filtillägget för en paketerad Tableau-datakälla som innehåller både annan information än data och själva datan.
    - `.hyper` är filtillägget för ett extrakt (tidigare `.tde`) som innehåller en kopia av data (själva datan).

**Obs!** En publicerad datakälla är den närmaste motsvarigheten till ett semantiskt lager eller en semantisk modell i Tableau.

### En notering om Tableau-data för Salesforce-användare

Tableau arbetar med data från en mängd olika databaser och tekniker, både lokala och molnbaserade. Eftersom data inte kommer från ett Salesforce-moln med alla de specifika dataobjekt det inbegriper, finns det stor flexibilitet i hur data modelleras och formateras, men inga egentliga mallbaserade dataformat.

Standardisering och semantiska modeller samlas oftast in med publicerade datakällor (PDS).

![](/tableau/current/sv-se/tableau-next/sv-se/Img/tab_next_data_flow_500x708.png)

## Grunderna i datasemantik

- **Data** är råfakta (siffror, observationer och mätningar).
- **Information** är tolkningen av dessa data eller den kunskap som kommer från bearbetningen och förståelsen av data.
- **Semantik** är språngbrädan mellan underliggande data och den information som är ett resultat av dem.

Termen kommer från det lingvistiska konceptet semantik kontra syntax. Syntax är hur du säger något, semantik är vad det betyder. Begreppet ”_semantik är vad det betyder_” gäller även för semantik som databegrepp. Semantik omfattar sådant som hur tabeller kombineras i datamodellen, information om datafälten eller datakolumnerna och hur de kan interagera med varandra, ytterligare information som standardaggregering och beräkningar som utförs baserat på rådata.

En datauppsättning kan innehålla all information du behöver, men [om du inte kan komma på hur du ska få ut informationen ur datauppsättningen är den värdelös](https://help.tableau.com/current/pro/desktop/sv-se/find_good_datasets.htm#4-a-good-data-set-has-metadata-or-a-data-dictionary). Semantik krävs för användbarheten.

Det går inte att separera affärsanvändningsfallet från semantikinformationen. Semantik är beskrivningen av data eller dess affärskontext. Semantik kan delas upp i kategorier som datamodellering, fältmetadata och fältbeskrivningar, standardaggregeringar, hierarkier, grupper och uppsättningar samt beräkningar.

Några exempel:

- **Datamodellering**
    - Hur datatabellerna kunde kopplas till varandra. Ska de fyra kvartalsvisa försäljningstabellerna förenas? Ska läkartabellen vara direkt relaterad till patienttabellen, eller ska båda tabellerna vara relaterade till tabellen för bokade besök?
- **Fältmetadata** (fältnamn, datatyp, medlemsalias)
    - Är _Namn_ namnet på ett konto eller en kontakt?
    - Är _Rabatt_ ett booleskt fält avseende om en rabatt tillämpas eller inte, ett strängfält för rabattypen eller ett diskret mätvärde för rabattbeloppet?
- **Fältbeskrivningar**
    - Exempel: En kommentar om att _APR_ står för ”Adjusted Pitching Runs” och inte ”Annual Percent Return” i den här datauppsättningen, och beräknas enligt `APR = L * IP - R / pf(P)` där L = genomsnittligt antal varv per kastad period i ligan, IP = kastade perioder, R = tillåtna varv och pf(P) = park factor för spelarens hemma-park P.
- **Standardaggregeringar**
    - Ska Listor aggregeras som COUNT (räkna varje instans) eller COUNTD (räkna endast unika värden)?
    - Ska standardaggregeringen av ett mätvärde vara SUM eller AVG?
- **Hierarkier, uppsättningar, grupper**
    - I en samling institutioner vid ett universitet kan ingenjörsinstitutionen vara en egen högskola och institutionerna för historia, litteratur, filosofi och statsvetenskap kan alla bilda högskolan för humaniora.
- **Beräkningar**
    - Fält som härleds från fält som finns internt i data men som måste ändras eller kombineras, till exempel att ett inaktuellt supportärende definieras som ett ärende som har varit öppet i tio dagar för ett standardkonto men bara två dagar för ett premiumkonto.

## Semantik i Tableau och Tableau-semantik

Utan ett återanvändbart semantiskt lager kan datamodeller, semantiska definitioner och beräknade fält skapas som engångsföreteelser om och om igen, vilket leder till ineffektivitet och risk för fel eller feljusteringar.

### Semantik i Tableau

Semantik är inget nytt för Tableau-användarna. Det har bara varit en del av datakällan – särskilt en publicerad datakälla (PDS). Den publicerade datakällan är där du styr de semantiska datadefinitionerna.

På grund av Tableaus filosofi om [cykeln för visuell analys](https://help.tableau.com/current/blueprint/sv-se/bp_cycle_of_visual_analysis.htm) har semantik historiskt sett inte abstraherats till ett distinkt lager. Redigeringsmiljön är den plats där datamodellen (fliken Datakälla) och semantiken (rutan Data) utvecklas tillsammans.

### Tableau-semantik

[Tableau-semantik](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5) skiljer semantiken från analysen i ett distinkt lager så att semantiska modeller kan byggas en gång för alla och sedan användas i en mängd olika analyser och till och med produkter. Tableau-semantik passar in i Data 360 och Tableau Next\-miljöer som ett steg mellan data och analys. Enheten för ett semantiskt lager är en _semantisk modell_. Den semantiska modellen innehåller både datamodellen och de semantiska datadefinitionerna. I Tableau-semantiken utgör det semantiska modellverktyget användargränssnittet för att skapa en semantisk modell. De här semantiska modellerna kan skapas i Data 360 eller Tableau Next.

## Interoperabilitet

Med [Tableau-semantikkopplingen](https://help.tableau.com/current/pro/desktop/sv-se/examples_tableau_semantics.htm) för Tableau kan du göra analyser i Tableau med hjälp av en semantisk modell från Tableau Next. Genom att skapa en [semantisk modell från en publicerad datakälla (PDS)](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5) kan du även göra analyser i Tableau Next med hjälp av en datakälla från Tableau.