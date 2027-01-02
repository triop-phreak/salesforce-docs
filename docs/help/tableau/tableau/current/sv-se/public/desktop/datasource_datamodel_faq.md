---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55cb1115be572ec00cf666d34edc3f1f9b14b57abb7c24fade6de979d785eca9
title: Frågor om relationer, datamodellen och datakällor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/datasource_datamodel_faq.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d799f891c50f7a20ddc72f034523c391f6d4d3eaca7bab50a4637dc0f87a81b
description: Answers to common questions about relationships, the data model, and data sources in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Frågor om relationer, datamodellen och datakällor

Det här är några av de frågor vi har hört rörande datamodellering och relationer i Tableau. Om du har en fråga som inte finns i listan kan du dela den med oss genom att klicka på den blåa ikonen **Lämna feedback** längst ner till höger på den här hjälpsidan (klicka på Ja eller Nej, lägg till din fråga i kommentarsfältet och klicka på Skicka).

## Relationer

### Är en relation bara ett annat namn för en koppling?

Relationer är ett dynamiskt, flexibelt sätt att kombinera och analysera data från flera tabeller. En relation beskriver hur två oberoende logiska tabeller relaterar till varandra, men slår inte samman tabellerna ([Vad är en logisk tabell?](https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel.htm)). När en relation skapas mellan tabeller förblir tabellerna separata (normaliserade) och bibehåller den inbyggda detaljnivån och domänerna. Du kan använda relationer för att skapa datamodeller för flera faktatabeller eller kombinera publicerade datakällor.

Det går inte att ange en kopplingstyp för relationer. Med relationer skapas kopplingarna först i samband med analysen. Tableau väljer automatiskt vilka kopplingstyper som ska användas beroende på vilka fält som används i visualiseringen. Under analysen justerar Tableau kopplingstyperna på ett intelligent sätt och behåller den ursprungliga detaljnivån i dina data. Du kan se aggregeringar ned på fältnivå i en visualisering och slipper tänka på de underliggande kopplingarna.

Relationer kan vara många-till-många-relationer med stöd för förfullständiga yttre kopplingar. Du behöver inte använda LOD-uttryck som till exempel FIXED för att deduplicera data i relaterade tabeller.

Vi rekommenderar att du i första hand använder relationer för att kombinera data eftersom det gör det enklare att förbereda och analysera data på ett mer intuitivt sätt. Använd bara kopplingar när det är absolut nödvändigt.

**Läs mer**: Relaterad information om hur du kombinerar data med hjälp av relationer finns i följande avsnitt och blogginlägg:

- [Relatera data](https://help.tableau.com/current/pro/desktop/sv-se/relate_tables.htm)
- [Tableaus datamodell](https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel.htm)
- [Skillnaden mellan relationer och kopplingar](https://help.tableau.com/current/public/desktop/sv-se/datasource_relationships_learnmorepage.htm)
- [Använda relationer för dataanalyser med flera tabeller](https://help.tableau.com/current/public/desktop/sv-se/datasource_multitable_normalized.htm)
- [Var inte rädd för relationer](https://help.tableau.com/current/public/desktop/sv-se/datasource_dont_be_scared.htm)
- [Relationer, del 1: Introduktion till den nya datamodelleringen i Tableau](https://www.tableau.com/sv-se/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relationer, del 2: Tips och trick](https://www.tableau.com/sv-se/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relationer, del 3: Köra frågor mot flera relaterade tabeller](https://www.tableau.com/sv-se/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Du kan också titta på videopoddar om relationer från [Action Analytics](https://action-analytics.com/library/), t.ex. [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Klicka på ”Video Podcast” (Videopodd) under [Library](https://action-analytics.com/library/) (Bibliotek) om du vill veta mer.

### Kan jag använda kopplingar mellan logiska tabeller?

Du måste använda relationer mellan logiska tabeller. Du kan endast använda kopplingar mellan fysiska tabeller inom en logisk tabell. Dubbelklicka på en logisk tabell för att öppna den.

Vi rekommenderar att du i första hand använder relationer för att kombinera data eftersom det gör det enklare att förbereda och analysera data på ett mer intuitivt sätt. Använd bara kopplingar när det är absolut nödvändigt, till exempel om du uttryckligen anger en viss kopplingstyp.

### Vart har kopplingarna tagit vägen? Kan jag ändå kombinera tabelldata med hjälp av kopplingar?

Det går fortfarande att använda kopplingar för att kombinera dina data. Allt du behöver göra för att arbeta med kopplingar är att öppna en logisk tabell (dubbelklicka på en logisk tabell för att öppna den). Tabeller som du kopplar ihop slås samman till en enskild logisk tabell.

[Vart har kopplingarna tagit vägen?](https://help.tableau.com/current/public/desktop/sv-se/datasource_relationships_learnmorepage.htm#WhereAreJoins)

### Är relationer som kombinationer? När ska jag använda en kombination?

Även om både relationer och kombinationer har stöd för analys på olika detaljnivåer, finns det viktiga skillnader. Du kan välja att använda kombinationer när de fält som används för att koppla ihop två tabeller är beroende av arbetsbladet. Kombinationer har endast stöd för vänster koppling, medan relationer har stöd för förfullständiga yttre kopplingar. Kombinationer kan anpassas för varje blad.

[Relationer jämfört med kombinationer](https://help.tableau.com/current/public/desktop/sv-se/relate_tables.htm#Relation)

## Datakällor, datamodell och anslutningar

### Hur har datakällor förändrats?

I Tableau-version 2020.1 och tidigare utgjorde tabeller som du kombinerade på sidan Datakälla med hjälp av kopplingar och föreningar datamodellen i en datakälla. Data slogs samman till en enskild platt tabell.

Från och med Tableau 2020.2 har ett nytt logiskt lager lagts till i Tableaus datamodell. Med det logiska lagret och relationer får du fler alternativ när det gäller att få in de data du behöver i Tableau. Du kan nu skapa normaliserade datakällor med flera tabeller med olika detaljnivå. Relaterade tabeller slås inte samman, de förblir distinkta. Med relationer blir det både mer flexibelt och mer intuitivt att skapa och analysera data i flera tabeller.

Du kan fortfarande skapa datakällor med bara en tabell i Tableau. Du kan skapa en logisk tabell med en kombination av kopplingar, föreningar, anpassad SQL osv. Analyser med en tabell i Tableau fungerar på samma sätt som förut. Analyser av en enskild logisk tabell som innehåller en blandning av dimensioner och mätvärden fungerar på samma sätt som i tidigare versioner än Tableau 2020.2. När du uppgraderar en arbetsbok eller datakälla till Tableau 2020.2 eller senare får du en enskild logisk tabell som representerar din datakälla från före 2020.2, och den fungerar precis som förut.

### Vad är logiska tabeller och fysiska tabeller?

Från och med Tableau 2020.2 använder datakällor en datamodell som har två lager: ett logiskt lager där du kan relatera tabeller och ett fysiskt lager där tabeller kan kopplas ihop eller förenas. Tabeller som du drar till det logiska lagret använder relationer och kallas logiska tabeller. Varje logisk tabell kan innehålla en eller flera fysiska tabeller i det fysiska lagret.

Mer information finns i [Tableaus datamodell](https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel.htm).

### Kan det finnas relationer mellan tabeller från olika anslutningar?

Ja. Du kan skapa en datakälla med relationer mellan tabeller från olika anslutningar. Mer information finns i [Kombinera data](https://help.tableau.com/current/public/desktop/sv-se/datasource_plan.htm#Combine) i [Planera datakällan](https://help.tableau.com/current/public/desktop/sv-se/datasource_plan.htm).

### Har alla anslutningstyper stöd för logiska tabeller och relationer?

De flesta relationsanslutningstyperna stöds fullt ut. Kuber, SAP HANA (med OLAP-attribut), JSON och Google Analytics är begränsade till en enskild logisk tabell. Lagrade procedurer kan bara användas i en enskild logisk tabell.

Stöds inte

- Kubdatabaser stöder inte det nya logiska lagret. Anslutningen till en kub fungerar på samma sätt som före version 2020.2.
- Lagrade procedurer: Stöder inte federation, relationer eller kopplingar. De är tillgängliga i en enskild logisk tabell och ger inte åtkomst till arbetsytan Koppla/förena (fysiskt lager).
- Splunk: Stöder inte vänsterkopplingar (och därför inte relationer med logiska tabeller).
- JSON: Stöder inte federation, anpassad SQL, kopplingar eller relationer (endast föreningar).
- Datakällor som inte stöder LOD-beräkningar. Mer information finns i [Begränsningar för datakällor för LOD-uttryck (detaljnivå)](https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_lod_overview.htm#Data).

Begränsat stöd

- Salesforce- och WDC-standardanslutningar. Dessa visas som kopplade tabeller i en logisk tabell. Det går för tillfället endast att lägga till dessa till datakällor med en enskild logisk tabell. Standardanslutningar kan inte koppla till en befintlig tabell.
- SAP HANA: Har inte stöd för relaterade logiska tabeller när anslutningen har OLAP-attributet inställt.
- Att använda olikhetsoperatorer för att definiera en relation stöds inte i:
    - Google BigQuery
    - MapR
    - Salesforce

### Vilka typer av datamodeller stöds?

Läs mer i [Tableaus datamodell](https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel.htm) och [Datamodellscheman som stöds](https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel.htm#ExamplesStarSnowflake)

### Finns det någon klassisk vy av sidan Datakälla som jag kan använda?

Det fysiska lagret av arbetsytan på sidan Datakälla är i princip den ”klassiska vyn” av sidan Datakälla i tidigare versioner av Tableau.

Standardvyn av arbetsytan Datakälla är det logiska lagret i Tableau 2020.2 och senare. Du måste dubbelklicka på en logisk tabell i arbetsytan på sidan Datakälla för att gå till det fysiska lagret av arbetsytan.

### Hur skapar jag en datakälla med en tabell?

Dra en enskild tabell till arbetsytan (logiskt lager) på sidan Datakälla. På arbetsbladet använder du fälten från den tabellen i rutan Data för att utföra analysen.

Du kan lägga till mer data i den enskilda, logiska tabellen genom att dubbelklicka på tabellen. När du gör det öppnas det fysiska lagret för arbetsytan på sidan Datakälla. Om du behöver använda kopplingar eller föreningar kan du dra de tabeller som du vill koppla eller förena till arbetsytan i det fysiska lagret. De fysiska tabellerna slås samman till en enskild logisk tabell.

![En datamodell med två kopplingar.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_model_singletable_joins.gif)

Det här exemplet visar tabellen Bok på arbetsytan Relationer (logiskt lager) för datakällan. Om du dubbelklickar på den logiska tabellen Bok öppnas arbetsytan Koppla/förena (fysiskt lager). Kopplingarna slår samman tabellerna Utmärkelser och Info med tabellen Bok.

### Har säkerhet på radnivå förändrats?

Säkerhet på radnivå fungerar precis som förut. Mer information om säkerhet på radnivå finns i [Bästa praxis för säkerhet på radnivå](https://help.tableau.com/current/server/sv-se/rls_bestpractices.htm) i Tableau Server-hjälpen.

### Hur använder jag anpassad SQL?

Dubbelklicka på alternativet Ny anpassad SQL i den vänstra rutan på sidan Datakälla. Denna anpassade SQL finns i en enskild logisk tabell.

### Hur visar eller redigerar jag datamodellen på webben?

Du kan visa och redigera datamodellen för en publicerad datakälla på webben. Mer information finns i [Redigera en publicerad datakälla](https://help.tableau.com/current/public/desktop/sv-se/edit_datasources.htm).

### Kan jag använda en datakälla från Tableau Server eller Tableau Cloud (version 2020.2 och senare) i en tidigare version av Tableau Desktop (version 2020.1 och tidigare)?

Om du försöker öppna en publicerad datakälla eller publicerad arbetsbok från Tableau Server eller Tableau Cloud 2020.2 och senare i en tidigare version av Tableau Desktop (version 2020.1 och tidigare) tas alla logiska tabeller som relaterade till rottabellen i datakällan bort. Endast rottabellen (den första tabell som läggs till datakällsmodellen) blir kvar.

Om du försöker att använda en lokal datakälla i en tidigare version av Tableau:

- Tableau visar en varning om att datakällan är från en nyare version av Tableau som inte är kompatibel med den tidigare versionen.
- På sidan Datakälla blir endast rottabellen kvar i datakälla.
- I rutan Data på ett Tableau Desktop\-arbetsblad visas fel (röda utropstecken) bredvid berörda fält som inte är del av rottabellen.

Om du försöker att använda en publicerad datakälla i en tidigare version av Tableau:

- Tableau visar en varning om att datakällan är från en nyare version av Tableau som inte är kompatibel med den tidigare versionen.
- I rutan Data på ett Tableau Desktop\-arbetsblad visas ett fel (rött utropstecken) bredvid den valda datakällan samt ett meddelande om att anslutningen behöver uppdateras. Klicka på **Visa detaljer** för att få mer information om felet.

### Kan publicerade datakällor relateras till varandra?

Ja, från och med Tableau 2026.2. I tidigare versioner använder du datakombination i stället.

### Hur fungerar extrakt med relaterade logiska tabeller?

Nu lagras extraktdata baserat på logiska tabeller (som ersätter alternativet för en enda tabell) eller fysiska tabeller (som ersätter alternativet för flera tabeller). Du hittar mer information i [Extrahera data](https://help.tableau.com/current/public/desktop/sv-se/extracting_data.htm#extract).

### Vad händer med relationer mellan logiska tabeller om jag behöver nedgradera till Tableau 2020.1 eller tidigare?

Om du nedgraderar en arbetsbok till Tableau 2020.1 eller tidigare tas alla logiska tabeller som relaterade till rottabellen i modellen bort från datakälla. Endast rottabellen (den första tabell som lades till datamodellen) blir kvar.

Alla blad i arbetsboken som använder fält från logiska tabeller (icke-rot) blir ogiltiga eftersom tabellerna och fälten har tagits bort från datamodellen.

Nedgradering fungerar bäst för arbetsböcker som innehåller datakällor med en tabell.

### Hur fungerar den nya datamodellen med kuber?

Kuber fungerar på samma sätt som i tidigare versioner av Tableau. En flerdimensionell datakälla visas som en datakälla med en tabell, precis som nu. Det går inte att skapa relationer med kubdata.

## Interaktion med andra funktioner och produkter från Tableau

### Fungerar Förklara data med datakällor med flera tabeller som använder relationer?

I Tableau 2020.3 och senare kan du använda Förklara data med datakällor som innehåller flera relaterade tabeller. Inställningarna för kardinalitet och referensintegritet för relationer måste konfigureras korrekt för att verktyget Förklara data ska kunna analysera relaterade data i flera tabeller.

I Tableau 2020.2 och tidigare kan du endast använda Förklara data med datakällor med en tabell. Datakällan kan ha en enskild logisk tabell som definieras av en eller flera fysiska tabeller.

### Fungerar Fråga data med datakällor med flera tabeller?

Fråga data har stöd för normaliserade datakällor med flera tabeller.

### Hur påverkar nya datamodelleringsfunktioner användningen av Tableau Bridge?

Användning av den senaste versionen av Tableau Bridge ska ge fullständig kompatibilitet med Tableau 2020.2 och senare datamodellering.

### När ska jag använda Tableau Prep och när ska jag använda redigering i Tableau Desktop, Tableau Cloud eller Tableau Server för att skapa en datakälla?

Tableau Prep rensar data och skapar flöden, extrakt och publicerade datakällor som innehåller fysiska tabeller.

Genom webbredigering i Tableau Desktop, Tableau Cloud och Tableau Server kan du skapa datakällor som använder normaliserade datamodeller. Dessa datamodeller kan bestå av logiska tabeller och fysiska tabeller, och dina datakällor kan sparas som livedatakällor eller extrakt.

Endast logiska tabeller kan relateras. Fysiska tabeller kan kopplas ihop och förenas.

## Analys med datakällor med flera tabeller

### Fungerar analys på ett annat sätt med datakällor med flera tabeller som använder relationer?

Om en datakälla har flera, relaterade tabeller påverkar det hur analyserna körs i Tableau. Eftersom flera, relaterade tabeller har oberoende domäner och behåller sin ursprungliga detaljnivå gäller följande när du drar fält till vyn:

- Frågor körs mot data på deras ursprungliga detaljnivå.
- Frågor körs endast mot data som är relevanta för en visualisering.
- Relationerna mellan tabellerna påverkar resultatet från frågan. Hur en visualisering skapas beror på hur tabeller med fält hör ihop med varandra i datamodellen, eller om de inte är direkt relaterade till varandra.

Mer information finns i [Var inte rädd för relationer](https://help.tableau.com/current/pro/desktop/sv-se/datasource_dont_be_scared.htm), [Så här fungerar analyser med datakällor som använder relationer](https://help.tableau.com/current/public/desktop/sv-se/datasource_multitable_analysis_overview.htm), [Beteende för omatchade värden för dimensioner som kan överraska dig](https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel_whatschanged.htm#Unmatche) och [Felsöka flertabellsanalys](https://help.tableau.com/current/public/desktop/sv-se/datasource_multitable_analysis_overview.htm#Troubles).

**Obs!** I Tableau version 2024.2 och senare har Tableaus funktioner för datamodellering stöd för analys av flera faktatabeller och delade dimensioner med hjälp av relationer mellan faktatabeller. Mer information finns i [Om datamodeller för relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm), [När ska en datamodell för relationer mellan faktatabeller användas?](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_when_to_use.htm) och [Bygga en datamodell för relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_build.htm).

### Fungerar LOD (detaljnivå) på samma sätt med den nya datamodellen? När ska jag använda LOD (detaljnivå)?

LOD-uttryck och beräkningar fungerar på samma sätt. Eftersom Tableau nu förstår detaljnivån på dina inmatade tabeller ska du inte behöva använda LOD-beräkningar för att ta bort oönskade dubbletter som uppstår till följd av kopplingar.

Du kanske fortfarande vill använda LOD-beräkningar för att:

- Hantera oönskad duplicering i källtabellerna.
- Beräkna aggregeringar på flera nivåer (t.ex. ett medelvärde av en summa).
- Göra kohortanalyser (t.ex. för att beräkna det första orderdatumet för varje kund).

Om dimensionaliteten i en LOD-beräkning inkluderar fält från en enda tabell visas LOD-beräkningen i dess ägartabell i rutan Data.

### Hur vet jag om jag har kombinerat mina data korrekt med relationer?

Du kan välja mellan flera alternativ när du validerar datamodellen för analys. När du skapar modellen för en datakälla rekommenderar vi att du går till ett blad och väljer datakällan, och att du sedan skapar en visualisering för att analysera antalet poster, förväntade data, omatchade värden, null-värden och mätvärden som upprepas. Prova att använda fält i olika tabeller för att försäkra dig om att allt ser ut som det ska.

Ställ dig följande frågor:

- Använder relationerna i datamodellen rätt matchande fält för sina tabeller?
- Skulle relationen bli bättre om flera matchande fältpar lades till?
- Vad händer när olika dimensioner och mätvärden dras in i vyn?
- Visas förväntat antal rader?
- Om du har ändrat [standardinställningarna för prestandaalternativ](https://help.tableau.com/current/public/desktop/sv-se/datasource_relationships_perfoptions.htm), ser du i så fall de värden du förväntade dig i visualiseringen? Om inte bör du kontrollera inställningarna eller återställa standardinställningarna.

Alternativ för att validera relationer och datamodellen:

- I varje tabell finns ett fält med namnet _Tabellnamn(antal)_ som visar summan av tabellens poster på detaljnivån för tabellen i fråga. Om du vill visa antalet för en tabell drar du fältet Antal till vyn. Om du vill visa antalet för alla tabeller markerar du fältet Antal för varje tabell i rutan Data och klickar sedan på Texttabell i Visa mig.
- Klicka på **Visa data**, i rutan Data, för att visa antalet rader och data per tabell. Innan du börjar skapa relationer kan det också vara bra att gå igenom datakällans data före eller under analysen så att du får en uppfattning om tabellernas omfattning. Mer information finns i [Visa underliggande data](https://help.tableau.com/current/public/desktop/sv-se/inspectdata_viewdata.htm).
- Dra dimensioner till rader för att visa Antal rader i statusfältet. Om du vill visa omatchade värden klickar du på menyn **Analys** och väljer Tabellayout > Visa tomma rader eller Visa tomma kolumner. Du kan också dra olika mätvärden till vyn, t.ex. _<DinTabell>(Antal)_ från någon av tabellerna som återges i en visualisering. På så sätt kan du vara säker på att alla värden för dimensionerna från den tabellen visas.

### Går det att se frågor som Tableau genererar för relationer?

Om du vill se frågorna som genereras för relationer kan du använda Prestandaregistrering i Tableau Desktop.

1. Klicka på menyn Hjälp och välj **Inställningar och prestanda** > **Starta prestandaregistrering**.
2. Dra fält till vyn för att skapa visualiseringen.
3. Klicka på menyn Hjälp och välj **Inställningar och prestanda** > **Stoppa prestandaregistrering**. Arbetsboken Prestandaregistrering öppnas automatiskt.
4. Klicka på ett fält av typen Kör fråga under Händelser sorterade efter tid på instrumentpanelen Prestandasammanfattning och titta på frågan nedanför.

Ett annat mer avancerat alternativ är att använda [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer) på GitHub. Du kan filtrera baserat på ett specifikt nyckelord med hjälp av `end-protocol.query`. Om du vill ha mer information rekommenderar vi att du börjar med [wiki-sidan för Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer/wiki) på GitHub.

## Ändringar av olika delar i gränssnittet

### På vilket vis har sidan Datakälla ändrats? Datarutnätet? Visa data? Rutan Data?

Sidan Datakälla (arbetsyta, datarutnät), Visa data och rutan Data har uppdaterats för att ge stöd för analys av flera tabeller.

Den första vyn på arbetsytan i datakällan är nu det logiska lagret, vilket är den plats där du definierar relationer. I datarutnätet visas raddata för varje tabells detaljnivå.

I rutan Data sorteras fält och beräknade fält automatiskt efter den ursprungliga detaljnivån.

I fönstret Visa data visas data på radnivå på korrekt detaljnivå, utan replikering, för att göra validering enklare. Hämta radantal för varje tabell i rutan Data som använder fältet _Tabell(Antal)_.

[Ändringar på sidan Datakälla](https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel_whatschanged.htm#Data)

[Datarutnät](https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel_whatschanged.htm#Data2)

[Visa data](https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel_whatschanged.htm#View)

[Rutan Data i arbetsblad](https://help.tableau.com/current/public/desktop/sv-se/datasource_datamodel_whatschanged.htm#Data3)

### Ändringar i Visa data-kolumnordningen i Tableau 2020.2 och senare

När du öppnar en datakälla från en tidigare version av Tableau i Tableau 2020.2 eller senare kan det hända att kolumnordningen är annorlunda. Kolumner kanske inte visas på samma sätt i fönstret Visa data och kolumnordningen kan skilja sig när du exporterar den till CSV-format.

Den här ändringen i hur kolumnordningen hanteras i fönstret Visa data är nödvändig för att ge stöd för relationer och logiska tabeller.

Om du har skript som använder en anpassad kolumnordning rekommenderar vi att du laddar ned underliggande data till CSV-format med hjälp av API:et för Tableau-tillägg för Visa data.

### Hur fungerar Antal tabeller och Antal poster?

Fältet Antal poster visas inte längre i datakällor som innehåller logiska tabeller. I varje tabell finns ett fält med namnet _Tabellnamn(antal)_ som visar summan av tabellens poster på detaljnivån för tabellen i fråga. I föregående exempel kan du se _Adresser(antal)_, _Kunder(antal)_ och _Radartiklar(antal)_.

Tabellernas antal (COUNT) = summan (SUM) av antalet poster per tabell. Du kan inte skapa beräkningar med fältet _Antal_ för en tabell. _Antal_ är begränsat till aggregeringar.

**Obs!** Fältet _Antal poster_ kan visas i rutan Data om du öppnar en arbetsbok i en äldre version än 2020.2 där _Antal poster_ används i en vy.

### Var visas uppsättningar, grupper och beräknade fält?

Om fältet tillhör en tabell visas det under tabellen. Om det inte visas där, visas det i det allmänna området längst ner i rutan Data.

Beräknade fält visas med sina ursprungliga fält, förutsatt att alla deras indatafält kommer från samma tabell.

Uppsättningar och grupper visas under tabellen med sina ursprungliga fält.

Fält som inte hör till en specifik tabell visas i det allmänna området nedanför tabellerna. Exempel på dessa är: aggregerade beräkningar, beräkningar som använder fält från flera tabeller, Mätvärdesnamn och Mätvärden.