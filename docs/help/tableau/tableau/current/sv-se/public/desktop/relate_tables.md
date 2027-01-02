---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e757305f73b25241b9461bcff53c583da3014393b13ebb6b6d15a8d20e9efa06
title: Relatera data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/relate_tables.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/relate_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 555ca38a64670460fd26d16919cc19196bc5fea36838f830acc7ba370316fa11
description: Relate tables to combine data from multiple tables for analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Relatera data

Relationer är ett dynamiskt, flexibelt sätt att kombinera och analysera data från flera tabeller. En relation beskriver hur två tabeller är kopplade till varandra, baserat på gemensamma fält, men den slår inte samman tabellerna. När en relation skapas mellan tabeller är tabellerna fortfarande åtskilda, var och en med sin egen detaljnivå och sina egna domäner.

En relation kan liknas vid ett kontrakt mellan två tabeller. När du skapar en visualisering med fält från dessa tabeller hämtar Tableau data från tabellerna och använder det här kontraktet för att skapa en fråga med rätt kopplingar.

**Läs mer**: Att kombinera data med hjälp av relationer är en viktig funktion bland Tableaus nya datamodelleringsverktyg. Mer information finns i [På vilket sätt har datakällor och analyser ändrats?](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_whatschanged.htm). Läs mer om hur relationer fungerar i följande artiklar på Tableaus blogg:

- [Relationer, del 1: Introduktion till den nya datamodelleringen i Tableau](https://www.tableau.com/sv-se/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relationer, del 2: Tips och trick](https://www.tableau.com/sv-se/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relationer, del 3: Köra frågor mot flera relaterade tabeller](https://www.tableau.com/sv-se/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

**Titta på en video**: Titta på den här fem minuter långa videon med en introduktion till relationer i Tableau och hur de används.

**Obs!** Det gränssnitt för redigering av relationer som du ser i den här videon skiljer sig något från gränssnittet i den senaste versionen, men har samma funktioner.

[Action Analytics](https://action-analytics.com/library/) har också bra videopoddar om relationer i Tableau. En introduktion finns i [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Välj ”Video Podcast” (Videopodd) under [Library](https://action-analytics.com/library/) (Bibliotek) på Action Analytics webbplats om du vill se fler poddar.

## Vad är relationer?

Relationer är de flexibla kopplingslinjerna mellan logiska tabeller i en datakälla. Ibland kallas relationerna för ”öglor” men i vår hjälpdokumentation använder vi oftast termen ”relationer”.

Vi rekommenderar att du i första hand använder relationer för att kombinera data eftersom det gör det enklare att förbereda och analysera data på ett mer intuitivt sätt. [Använd bara kopplingar när det är absolut nödvändigt](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables).

Relationer har flera fördelar jämfört med att använda kopplingar för data i flera tabeller. Här är några exempel:

- Du behöver inte konfigurera [kopplingstyper](https://help.tableau.com/current/pro/desktop/sv-se/datasource_relationships_learnmorepage.htm#where-did-joins-go) mellan tabeller. Du behöver bara välja fälten för att definiera relationen.
- Relaterade tabeller förblir åtskilda och distinkta. De slås inte samman till en enda tabell.
- Relationer använder kopplingar, men de är automatiska. Kopplingstyperna väljs automatiskt baserat på vilka fält som används i visualiseringen. Under analysen justerar Tableau kopplingstyperna på ett intelligent sätt och behåller den ursprungliga detaljnivån i dina data.
- Tableau använder relationer för att generera rätt aggregeringar och lämpliga kopplingar under analysen, baserat på den aktuella kontexten för de fält som används i ett arbetsblad.
- Flera tabeller med olika detaljnivåer kan användas i samma datakälla. Du kan skapa datamodeller som innehåller fler tabeller och minska antalet datakällor som behövs för att skapa en visualisering.
- Omatchade mätvärden ignoreras inte (ingen oavsiktlig dataförlust).
- Genom att använda relationer slipper du de problem med dataduplicering och filtrering som kopplingar ibland kan ge upphov till.
- Tableau genererar frågor endast för data som är relevanta till den aktuella vyn.
- Du kan relatera publicerade datakällor.

Relaterad information finns i:

- [Använda relationer för dataanalyser med flera tabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_multitable_normalized.htm)
- [Skillnaden mellan relationer och kopplingar](https://help.tableau.com/current/pro/desktop/sv-se/datasource_relationships_learnmorepage.htm)
- [Så här fungerar analyser med datakällor med flera tabeller som använder relationer](https://help.tableau.com/current/pro/desktop/sv-se/datasource_multitable_analysis_overview.htm)
- [Var inte rädd för relationer](https://help.tableau.com/current/pro/desktop/sv-se/datasource_dont_be_scared.htm)

## Krav för relationer

- När relationer skapas mellan tabeller måste fälten som definierar relationerna ha samma datatyp.
- Du kan inte definiera relationer baserat på geografiska fält.
- Cirkulära relationer stöds inte i datamodellen.

Faktorer som begränsar fördelarna med att använda relaterade tabeller:

- Smutsiga data i tabeller (till exempel tabeller som inte har skapats baserat på en välstrukturerad modell och som innehåller en blandning av mätvärden och dimensioner över flera tabeller) kan göra att analysen av flera tabeller blir mer komplex.
- Att tillämpa filter på datakällor begränsar Tableaus möjligheter att sortera bort kopplingar i data. Att ”rensa bort kopplingar” syftar på hur Tableau förenklar frågor genom att ta bort onödiga kopplingar.
- Tabeller med många omatchade värden i flera relationer.
- I Tableau version 2024.2 och senare kan du modellera delade dimensioner och använda flera bastabeller med relationer mellan flera faktatabeller. Mer information finns i [Om datamodeller för relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm), [När ska en datamodell för relationer mellan faktatabeller användas?](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_when_to_use.htm) och [Bygga en datamodell för relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_build.htm).

### Data som inte stöder relationer

De flesta relationsanslutningstyperna stöds fullt ut. Kuber, SAP HANA (med OLAP-attribut), JSON och Google Analytics är begränsade till en enda logisk tabell i Tableau 2020.2. Lagrade procedurer kan bara användas i en enskild logisk tabell.

Stöds inte

- Kub-datakällor har inte stöd för det nya logiska lagret. Anslutningen till en kub fungerar på samma sätt som före version 2020.2.
- Lagrade procedurer: Stöder inte federation, relationer eller kopplingar. De är tillgängliga i en enskild logisk tabell och ger inte åtkomst till arbetsytan Koppla/förena (fysiskt lager).
- Splunk: Stöder inte vänsterkopplingar (och därför inte relationer med logiska tabeller).
- JSON: Stöder inte federation, anpassad SQL, kopplingar eller relationer (endast föreningar).
- Datakällor som inte har stöd för LOD-beräkningar. Mer information finns i [Datakällor och begränsat stöd för LOD-uttryck](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_lod_constraints.htm).

Begränsat stöd

- Salesforce- och WDC-standardanslutningar. Dessa visas som kopplade tabeller i en logisk tabell. För närvarande går det bara att lägga till den här typen av anslutningar för datakällor med en enda logisk tabell. Standardanslutningar kan inte kopplas till en befintlig tabell.
- SAP HANA: För närvarande går det inte att skapa relationer för logiska tabeller när OLAP-attributet används med relationen.

**Mindre begränsningar**

- Virtuella anslutningar har stöd för relationer, men kan inte alltid automatiskt föreslå vilka fält som ska relateras. Du kan behöva konfigurera relationer manuellt om du använder virtuella anslutningar.

## Skapa och definiera relationer

För en modell med en enskild bastabell, när du har dragit den första tabellen till arbetsytan på den översta nivån i datakällan, måste en relation till en befintlig tabell definieras för varje ny tabell som du drar till arbetsytan. När du skapar relationer mellan tabeller i det logiska lagret bygger du datamodellen för datakällan.

I version 2024.2 och senare: För modeller med flera bastabeller måste en relation till minst ett bastabellträd definieras för varje ny tabell som du lägger till i modellen. Mer information finns i [Bygga en datamodell för relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_build.htm).

### Skapa en relation

Du skapar relationer i datakällans logiska lager. Det här är standardvyn för arbetsytan, som du ser på sidan Datakälla.

Stegen i det här avsnittet handlar specifikt om hur man konfigurerar relationer för en modell med en enskild bastabell.

i version 2024.2 och senare kan du bygga en modell med en enskild bastabell eller en modell med flera bastabeller. Mer information om hur du skapar relationer mellan faktatabeller med flera bastabeller finns i [Bygga en datamodell för relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_build.htm).

1. Dra en tabell till arbetsytan.
    - För en modell med en enskild bastabell: Den första tabellen som du lägger till på arbetsytan blir bastabellen. Alla andra tabeller som du lägger till kommer att vara relaterade till den tabellen.
    - För en modell med flera bastabeller: Du måste bestämma vilka tabeller som är bastabeller. För att skapa en ny bastabell drar du en tabell från den vänstra rutan till målområdet Ny bastabell Mer information finns i [Bygga en datamodell för relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_build.htm).
2. Dra en till tabell till arbetsytan. När du ser ”nudeln” mellan de två tabellerna som du vill relatera släpper du tabellen.
    
    Relationsinställningarna öppnas under arbetsytan i rutan Tabelldetaljer. Tableau försöker automatiskt skapa relationen baserat på befintliga nyckelbegränsningar och matchar fälten för att definiera relationen. Om det inte går att fastställa de matchande fälten eller om flera fält matchar mellan tabellerna, måste du definiera relationen manuellt.
    
    **Så här ändrar du fälten**: Välj ett fältpar och välj från listan med fält nedan för att ange ett nytt par med matchande fält.
    
    **Så här lägger du till flera fältpar**: När du har valt det första paret väljer du **Stäng** och sedan **Lägg till fler fält.**
    
    Om inga hinder påträffas skapas en **många-till-många**\-relation och referensintegriteten anges till **Vissa poster matchar**. Dessa standardinställningar är ett säkert val och erbjuder bästa möjliga flexibilitet för datakällor. Standardinställningarna stöder fullständiga yttre kopplingar och optimerar frågorna genom att aggregera tabelldata innan kopplingarna skapas i samband med analysen. Alla kolumn- och raddata från varje tabell blir tillgängliga för analys.
    
    I många analysscenarier ger standardinställningarna för en relation alla data som behövs för en analys. En många-till-många-relation fungerar även om data har en många-till-en- eller en-till-en-relation. Om du vet kardinaliteten och referensintegriteten för data kan du justera [inställningarna under Prestandaalternativ](https://help.tableau.com/current/public/desktop/sv-se/datasource_relationships_perfoptions.htm) för att beskriva dem på ett mer precist sätt och optimera hur Tableau kör frågor mot databasen.
3. Om det behövs lägger du till fler tabeller genom att följa samma steg.
    
    ![Förfarandet att dra tabeller till arbetsytan ](/tableau/current/sv-se/public/desktop/sv-se/Img/data_model_createrelationship.gif)
4. (Valfritt) Använd knappen **Lägg till publicerad datakälla** för att hämta ytterligare publicerade datakällor att relatera. Tillgängligt i Tableau 2026.2 och senare.

När du har skapat den relaterade datakällan med flera tabeller är det dags att utforska själva datainnehållet. Mer information finns i [Så här fungerar analyser med datakällor som använder relationer](https://help.tableau.com/current/public/desktop/sv-se/datasource_multitable_analysis_overview.htm) och [Felsöka analys av flera tabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_multitable_analysis_overview.htm#troubleshooting-multitable-analysis).

**Obs!** Salesforce-kopplingen har inte stöd för ojämlikhetsoperatörer.

### Lägga till relaterade tabeller

När du har en tabell på arbetsytan kan du högerklicka på den för att visa dess meny. Om Tableau kan identifiera relaterade tabeller baserat på sekundärnycklarna i databasen har du två alternativ:

- **Hitta och lägg till direkt relaterade tabeller (#)** – detta lägger bara till tabeller som har en relation till den aktuella tabellen.
- **Hitta och lägg till alla relaterade tabeller** – detta lägger till tabeller som har en relation till den aktuella tabellen och eventuella ytterligare tabeller nedströms som de också har en relation till.

Om du inte ser de här alternativen kan Tableau inte identifiera relationerna automatiskt och du måste lägga till dem manuellt.

Du kan redigera och ändra de automatiskt skapade relationerna på samma sätt som vilken manuell relation som helst.

### Flytta en tabell för att skapa en annan relation

Om du vill flytta en tabell drar du den och släpper den intill en annan tabell. Du kan också hovra över en tabell, välja pilen och sedan **Flytta**.

![Förfarandet att lägga till en tabell på arbetsytan och flytta den för att skapa en relation med en annan tabell](/tableau/current/sv-se/public/desktop/sv-se/Img/data_model_moverelationship.gif)

**Tips:** Dra en tabell över den övre delen av en annan tabell om du vill ersätta den.

### Ändra rot- eller bastabellen för en datamodell

Du kan byta rottabellen eller bastabellen mot en annan tabell nedströms. Högerklicka på en annan logisk tabell i datamodellen och välj sedan Byt med roten eller Byt med bastabell (tabellnamn) för att göra förändringen.

### Ta bort en tabell från en relation

Om du vill ta bort en tabell hovrar du över tabellen, väljer pilen och sedan **Ta bort**.

![Förfarandet att ta bort en tabell från arbetsytan](/tableau/current/sv-se/public/desktop/sv-se/Img/data_model_removerelationship.gif)

Om du tar bort en tabell på arbetsytan tas tabellens underordnade objekt bort automatiskt.

### Visa en relation

Hovra över relationslinjen (öglan) för att visa de matchande fälten som definierar relationen. Du kan också hovra över en logisk tabell för att se vad den innehåller.  
  
![förfarandet att hovra över en tabell för att visa hur den förhåller sig till varandra tabeller](/tableau/current/sv-se/public/desktop/sv-se/Img/data_model_tooltips.gif)  

### Redigera en relation

Välj en relationslinje för att öppna relationsinställningarna i rutan Tabelldetaljer. Du kan lägga till, ändra eller ta bort fälten som används för att definiera relationen. Lägg till fler fältpar för att skapa en sammansatt relation.

- Så här lägger du till flera fältpar: När du har valt det första paret väljer du **Stäng** och sedan **Lägg till fler fält.**  
      
    ![Förfarandet att redigera standardrelationen till en annan](/tableau/current/sv-se/public/desktop/sv-se/Img/data_model_editfields.gif)

### Tips för att skapa relationer

- Den första tabellen som du drar till arbetsytan blir rottabellen eller bastabellen för datamodellen i datakällan. När bastabellen har dragits ut kan flera tabeller dras ut i valfri ordning. Du måste se över vilka tabeller som ska vara kopplade till varandra och vilka matchande fältpar som ska definieras för varje relation.
- Innan du börjar skapa relationer kan det vara bra att gå igenom datakällans data före eller under analysen så att du får en uppfattning om tabellernas omfattning. Mer information finns i [Visa underliggande data](https://help.tableau.com/current/public/desktop/sv-se/inspectdata_viewdata.htm). Du kan också använda Visa data för att visa en tabells underliggande data om en relation är ogiltig.
- Om du arbetar med data i ett stjärnschema kan det vara bra att använda relationer mellan faktatabeller. Mer information finns i [Om datamodeller för relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm).
- Varje relation måste ha minst ett matchat fältpar. Lägg till flera fältpar om du vill skapa en sammansatt relation. Matchade par måste ha samma datatyp i den underliggande databasen. Att ändra datatypen på sidan Datakälla ändrar inte det här kravet. Tableau använder datatypen från databasen för frågor.
- Relationer kan baseras på beräknade fält. Du kan också ange hur fält ska jämföras genom att använda operatorer när du definierar relationen.
- Om du tar bort en tabell på arbetsytan tas tabellens underordnade objekt bort automatiskt.
- Du kan byta ut rottabellen (version 2020.2 till 2024.1) eller en bastabell (version 2024.2 och senare) mot en annan nedströmstabell. Högerklicka på en annan logisk tabell i datamodellen och välj sedan Byt med roten eller Byt med bastabell (tabellnamn) för att göra förändringen.

## Validera relationer i datakällan

Du kan välja mellan flera alternativ när du validerar datamodellen för analys. När du skapar modellen för en datakälla rekommenderar vi att du går till ett blad och väljer datakällan, och att du sedan skapar en visualisering för att analysera antalet poster, omatchade värden, null-värden och mätvärden som upprepas. Prova att använda fält i olika tabeller för att försäkra dig om att allt ser ut som det ska.

Ställ dig följande frågor:

- Använder relationerna i datamodellen rätt matchande fält för sina tabeller?
- Vad händer när olika dimensioner och mätvärden dras in i vyn?
- Visas förväntat antal rader?
- Skulle relationen bli bättre om den var en sammansatt relation?
- Har någon av [inställningarna för Prestandaalternativ](https://help.tableau.com/current/public/desktop/sv-se/datasource_relationships_perfoptions.htm) i standardinställningarna ändrats? Är i så fall värdena i visualiseringen de som förväntas? Om så inte är fallet ska du kontrollera inställningarna eller återställa till standardinställningarna.

Alternativ för att validera relationer och datamodellen:

- I varje tabell finns ett fält med namnet _Tabellnamn(antal)_ som visar summan av tabellens poster på detaljnivån för tabellen i fråga. Om du vill visa antalet för en tabell drar du fältet Antal till vyn. Om du vill visa antalet för alla tabeller markerar du fältet Antal för varje tabell i rutan Data och väljer sedan Texttabell i Visa mig.
- Välj **Visa data** i rutan Data för att visa antalet rader och data per tabell. Innan du börjar skapa relationer kan det också vara bra att gå igenom datakällans data före eller under analysen så att du får en uppfattning om tabellernas omfattning. Mer information finns i [Visa underliggande data](https://help.tableau.com/current/pro/desktop/sv-se/inspectdata_viewdata.htm).
- Dra dimensioner till rader för att visa Antal rader i statusfältet. Om du vill visa omatchade värden väljer du menyn **Analys** och sedan Tabellayout > Visa tomma rader eller Visa tomma kolumner. Du kan också dra olika mätvärden till vyn, t.ex. _<DinTabell>(Antal)_ från någon av tabellerna som återges i en visualisering. På så sätt kan du vara säker på att alla värden för dimensionerna från den tabellen visas.

**Tips:** Om du vill se frågorna som genereras för relationer kan du använda Prestandaregistrering i Tableau Desktop.

1. Välj menyn Hjälp och sedan **Inställningar och prestanda** > **Starta prestandaregistrering**.
2. Dra fält till vyn för att skapa visualiseringen.
3. Välj menyn Hjälp och sedan **Inställningar och prestanda** > **Stoppa prestandaregistrering**.
4. Välj ett fält av typen Kör fråga under Händelser sorterade efter tid på instrumentpanelen Prestandasammanfattning och titta på frågan nedanför.

Ett annat mer avancerat alternativ är att använda [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer) på GitHub. Du kan filtrera baserat på ett specifikt nyckelord med hjälp av `end-protocol.query`. Om du vill ha mer information rekommenderar vi att du börjar med [wiki-sidan för Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer/wiki) på GitHub.

### Visualiseringar med endast dimensioner

När du använder en datakälla med flera tabeller med relaterade tabeller: Om du skapar en visualisering med endast dimensioner använder Tableau inre kopplingar och du ser inte hela den omatchade domänen.

Om du vill visa partiella kombinationer av dimensionsvärden kan du:

- Använda Visa tomma rader/kolumner om du vill visa samtliga möjliga rader. Välj menyn **Analys** och sedan Tabellayout > Visa tomma rader eller Visa tomma kolumner.
- Lägg till ett mätvärde i vyn, t.ex. _<DinTabell>(Antal)_ från en av tabellerna som återges i visualiseringen. På så sätt kan du vara säker på att alla värden för dimensionerna från den tabellen visas.

Mer information finns i [Analys av datakällor med flera tabeller eller bara en tabell](https://help.tableau.com/current/pro/desktop/sv-se/datasource_multitable_analysis_overview.htm) och [Felsöka analys av flera tabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_multitable_analysis_overview.htm#troubleshooting-multitable-analysis).

## Relationer (logiska tabeller) jämfört med kopplingar (fysiska tabeller)

Även om de har många likheter fungerar kopplingar och relationer inte på samma sätt i Tableau, och de [definieras i olika lager i datamodellen](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel.htm). Du skapar relationer mellan logiska tabeller i datakällans logiska lager på den översta nivån. Du skapar kopplingar mellan fysiska tabeller i datakällans fysiska lager.

Kopplingar slår samman data från två tabeller till en enda tabell innan analysen börjar. Sammanslagningen av tabellerna kan göra att data dupliceras eller filtreras från den ena eller båda tabellerna. Det kan också resultera i att rader med null-värden introduceras i data om du använder en vänsterkoppling, högerkoppling eller full yttre koppling. När kopplade data analyseras är det viktigt att du hanterar effekten som kopplingen har på data på rätt sätt.

**Obs!** När duplicering eller filtrering av en koppling är önskvärt kan du använda kopplingar för att slå samman tabeller i stället för relationer. Dubbelklicka på en logisk tabell för att öppna det fysiska lagret och lägg till kopplade tabeller.

En relation beskriver hur två oberoende tabeller är kopplade till varandra, men slår inte samman tabellerna. På så vis går det att undvika de potentiella problemen med duplicering och filtrering av data i en koppling, samtidigt som det blir enklare för dig att arbeta med data.

| relationer | kopplingar |
| --- | --- |
| Definieras mellan logiska tabeller på arbetsytan Relationer (logiskt lager). | Definieras mellan fysiska tabeller på arbetsytan Koppla/förena (fysiskt lager). |
| Kräver inte att du definierar en kopplingstyp. | Kräver att du planerar kopplingarna och definierar en kopplingstyp. |
| Fungerar som behållare för tabeller som kopplas eller förenas. | Slås samman i deras logiska tabell. |
| Frågor körs endast mot data som är relevanta för visualiseringen. Inställningarna för kardinalitet och referensintegritet kan justeras för att optimera frågor. | Körs som en del av varje fråga. |
| Detaljnivån är på aggregerad nivå för visualiseringen. | Detaljnivån är på radnivå för den enskilda tabellen. |
| Kopplingstyper skapas automatiskt av Tableau baserat på analyskontexten. Tableau avgör vilka kopplingar som behövs baserat på mätvärdena och dimensionerna i visualiseringen. | Kopplingstyper är statiska och fasta i datakällan, oavsett analyskontexten. Kopplingar och föreningar definieras före analysen och ändras inte. |
| Rader dupliceras inte | Sammanslagna tabelldata kan ge upphov till dubbletter. |
| Omatchade poster tas med i aggregeringar, såvida de inte uttryckligen utesluts. | Omatchade poster utelämnas från sammanslagna data. |
| Skapar oberoende domäner på flera detaljnivåer. | Stöder scenarier som kräver en enda tabell med data, t.ex. extraktfilter och aggregering. |

## Relationer jämfört med kombinationer

Även om både relationer och kombinationer har stöd för analys på olika detaljnivåer, finns det viktiga skillnader. Ett skäl till att använda kombinationer i stället för relationer kan vara om du vill kombinera publicerade datakällor för en analys.

| relationer | kombinationer |
| --- | --- |
| Definieras i datakällan. | Definieras i arbetsbladet mellan en primär och en sekundär datakälla. |
| Kan publiceras. | Kan inte publiceras. |
| Alla tabeller är lika semantiskt sett. | Är beroende av en primär och sekundär datakälla, och styrs av hur dessa datakällor är strukturerade. |
| Stöder fulla yttre kopplingar. | Stöder endast vänsterkopplingar. |
| Beräknas lokalt. | Beräknas som en del av SQL-frågan. |
| Relaterade fält är fasta. | Relaterade fält varierar beroende på blad (kan anpassas per enskilt blad). |

## Olika alternativ för att kombinera data: relationer, kopplingar och kombinationer

Du kan kombinera tabeller på många olika sätt, som passar i olika scenarier och som har olika egenskaper.

<table style="margin-left: 0;margin-right: auto;"><colgroup><col style="width: 50px;"><col style="width: 200px;"></colgroup><tbody class="table--stripes"><tr><td><b>Relation</b></td><td><p>Använd den här metoden när du kombinerar data med olika detaljnivåer.</p><ul><li>Kräver matchande fält mellan två logiska tabeller. Flera fältpar kan definiera relationen.</li><li>Använder automatiskt rätt aggregeringar och kontextbaserade kopplingar utifrån hur fälten hör ihop och används i visualiseringen.</li><li>Stöder många-till-många-relationer och yttre kopplingar.</li><li>Relationerna är konsekventa för hela arbetsboken och kan publiceras.</li><li>Kan användas för att kombinera publicerade datakällor.</li><li>Du kan inte definiera relationer baserat på geografiska fält.</li><li>Om filter för datakällor används så begränsas fördelarna med bortsortering av kopplingar för relationer.</li></ul></td></tr><tr><td><b>Koppling</b></td><td><p>Använd den här metoden om du vill lägga till fler kolumner med data över samma radstruktur.</p><ul><li>Kräver gemensamma fält mellan två fysiska tabeller.</li><li>Kräver att du definierar en kopplingssats och en kopplingstyp.</li><li>Kopplade fysiska tabeller slås samman till en enda logisk tabell med en bestämd kombination av data.</li><li>Kan leda till dataförlust om fälten eller värdena inte finns i alla tabeller (beroende på vilka typer av kopplingar som används).</li><li>Kan leda till dataduplicering om fälten finns på olika detaljnivåer.</li><li>Stöder filter för datakällor.</li></ul></td></tr><tr><td><b>Förening</b></td><td><p>Använd den här metoden om du vill lägga till fler rader med data med samma kolumnstruktur.</p><ul><li>Baseras på matchande kolumner mellan två tabeller.</li><li>Förenade fysiska tabeller slås samman till en enda logisk tabell med en bestämd kombination av data.</li></ul></td></tr><tr><td><b>Kombination</b></td><td><p>Använd den här metoden när du kombinerar data med olika detaljnivåer.</p><ul><li>Kan användas för att kombinera publicerade datakällor, men kan inte publiceras.</li><li>Kan användas mellan en relationsdatakälla och en kubdatakälla.</li><li>Datakällor kan kombineras per blad.</li><li>Är i praktiken alltid vänsterkopplingar (data från sekundära datakällor kan gå förlorade).</li></ul></td></tr></tbody></table>

## Andra artiklar i det här avsnittet