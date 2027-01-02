---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d7d0df613af30208331639d486043b64d5bb9933026e7d8c72ad408f98ded4e
title: Om datamodeller för relationer mellan faktatabeller
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/datasource_mfr_multiple_base_tables.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/datasource_mfr_multiple_base_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7687372431656f2811f0a575293080790db46dfc4777d9eb37b7ed148d358ad5
description: Understand multi-fact relationship data models that use multiple base tables and relatedness levels.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Om datamodeller för relationer mellan faktatabeller

Med relationer mellan faktatabeller kan du bygga datakällor med fler än en _bastabell_. Genom att använda flera bastabeller i din datamodell kan du utföra analys av flera faktatabeller i Tableau.

Genom att etablera _träd_ av tabeller, med rot i en bastabell, kan du modellera datastrukturer med olika konceptuella domäner och använda deras delade egenskaper för att koppla ihop dem. Den här typen av analys kallas ofta för analys av flera faktatabeller, samordnade dimensioner eller delade dimensioner. I Tableau kallar vi det en datamodell med relationer mellan faktatabeller, eftersom du använder relationer för att bygga den. En datamodell med relationer mellan faktatabeller innehåller alltid flera bastabeller. Bastabellerna är tabellerna längst till vänster i datamodellen. Mer information om hur du avgör vilka tabeller som ska användas som bastabeller finns i [När ska en datamodell för relationer mellan faktatabeller användas?](https://help.tableau.com/current/public/desktop/sv-se/datasource_mfr_when_to_use.htm).

![en modell med flera bastabeller och ett träd markerat](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_build_highlightedtree.png)

En modell med flera bastabeller och ett bastabells träd markerat.

## Nivåer av släktskap

Datamodeller med flera bastabeller har stor flexibilitet för hur databitar kan vara relaterade – eller inte relaterade – till varandra.

**Obs!** Släktskap på alla nivåer är endast relevant i datamodeller med flera bastabeller. Innan datamodeller för relationer mellan faktatabeller fanns var antingen allt relaterat (inom en och samma datakälla) eller så var ingenting relaterat (blandning med flera olika datakällor).

**Släktskap i datamodellen**

Tabeller är relaterade, orelaterade eller delade baserat på datamodellens struktur. I en datakälla är tabellernas släktskap en konstant. En kort översikt: 

- _Relaterade tabeller_ finns i samma träd.
    - Innan 2024.2 var alla datakällor enskilda bastabelldatakällor bestående av ett enda träd och i en enskild bastabelldatakälla är alla tabeller relaterade.
- _Orelaterade tabeller_ finns i olika träd. Bastabeller är alltid orelaterade till varandra. Tabeller som är nedströms om exakt en bastabell är inte heller relaterade till tabeller i andra träd.
- _Delade tabeller_ har flera inkommande relationer och tillhör fler än ett träd.
    - Tabeller nedströms från en tabell med flera inkommande relationer anses också vara delade.

**Släktskap under analys**

Fält kan vara relaterade, orelaterade, ännu inte relaterade eller tvetydigt relaterade eller så kan de fungera som sammanfogningsfält. Släktskapet mellan en grupp av fält bestäms ark för ark, baserat på datamodellens struktur, vilka fält som används aktivt (dvs. vilka fält som finns i visualiseringen som fält på hyllor) och om dessa fält är dimensioner eller mätvärden.

![en enkel visualisering med två orelaterade fält (ett i rader och ett i kolumner) och ett orelaterat verktygstips visas](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_unrelatedtooltip_example.png)

Om du vill göra en visualisering med fält från flera olika tabeller måste Tableau utföra kopplingar bakom kulisserna för att beräkna värdena. Vilken typ av koppling som används beror på [fältens släktskap](#fieldlevel). En kort översikt: 

- När _relaterade fält_ används i en visualisering har dimensionerna inre koppling och mätvärden delas upp efter dimensionerna.
    - Det är egentligen lite mer komplicerat än så – ytterligare kopplingar kan behövas bakom kulisserna för att säkerställa att [inga mätvärden utelämnas](https://www.tableau.com/sv-se/blog/relationships-tableau-data-model). Men i en visualisering med endast dimensioner har relaterade dimensioner inre koppling och det är huvudkonceptet här.
    - Det är samma beteende som modeller med en bastabell.
- När _orelaterade fält_ ![](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_icon_unrelated.png "ikon för orelaterat fält") används i en visualisering har dimensionerna korskoppling. Mätvärden är tabellomfattade (dvs. aggregerade lokalt till ett enda värde för hela tabellen) och upprepas.
    - Fält kan också vara _ännu inte relaterade_ eller _tvetydigt_ relaterade, vilket innebär att det för kombinationen av aktiva fält finns fler än ett sätt att lösa relationerna mellan tabellerna. Vid tvetydighet behandlas fälten som orelaterade i Tableau.
- När fält är _sammanfogade_ ![](/tableau/current/sv-se/public/desktop/sv-se/Img/MFR_icon_related.png "ikon för sammanfogade fält") utifrån ett delat fält har dimensionerna yttre koppling. Mätvärden aggregeras på den dimensionsnivå som de kan delas upp efter och kan upprepas.
    - _Sammanfogningsdimensioner_ liknar [länkningsfält vid datakombination](https://help.tableau.com/current/pro/desktop/sv-se/multiple_connections.htm#define-blend-relationships-for-blending). Resultaten beräknas för varje par av relaterade fält och därefter sammanfogas de orelaterade värdena över de delade värdena för dimensionen som delas mellan dem.

Alla dessa begrepp och definitioner diskuteras i mer detalj senare i det här ämnet.

En notering om dimensioner och mätvärden

I Tableau är _mätvärden_ _aggregeringar_ – de aggregeras upp till den _detaljnivå_ som _dimensionerna_ i vyn fastställer. Värdet av ett mätvärde beror därför på dimensionernas kontext. ”Antal flingpaket” varierar till exempel beroende på om vi menar det totala lagret eller antalet förpackningar per varumärke.

_Dimensioner_ är vanligtvis kategoriska fält, som ”land” eller ”varumärke”. I Tableau anger dimensioner vyns _detaljnivå_. I regel vill vi gruppera våra data i markeringar, efter någon kombination av kategorier. Vilka dimensioner som vi använder för att bygga vyn avgör hur många markeringar vi har.

När ett mätvärde används utan dimensioner sägs det vara _tabellomfattande_. Det betyder att dess värde är det helt aggregerade värdet för hela tabellen. Så fort vi använder en dimension som ”varumärke” i visualiseringen delas mätvärdet upp i fler detaljer. Det totala antalet flingpaket avser nu per varumärke.

_Aggregering_ avser hur data kombineras. Tableaus standardaggregering är summa. Du kan ändra aggregeringen till andra alternativ, som medelvärde, median, distinkt antal, minimum och så vidare. _Detaljnivå_ innebär hur detaljerat eller uppdelat ett mätvärde är, vilket styrs av dimensionerna. Om mätvärdets detaljnivå inte är på radnivå (dvs. uppdelat) måste dess värde aggregeras.

#### Exempel

![en värdetabell för antalet flingpaket, fördelat på fem varumärken och tre olika förpackningsstorlekar](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_cereal_rawdata.png)

Vad är värdet av ”antal flingpaket”?

Det beror på vilken aggregeringstyp och detaljnivå som anges av dimensionerna.

- Aggregeringar:
    - Summa (eller totalt)
    - Genomsnitt
- Detaljnivå:
    - Tabellomfattande/helt aggregerad (de blå staplarna i exemplet)
    - Uppdelning efter dimensionen **Varumärke** (de färgade staplarna i exemplet)

![En instrumentbräda med fyra visualiseringar – en för det summerade antalet paket i tabellen (54), en med det genomsnittliga antalet paket i tabellen (6) och versioner av de två värdena uppdelade efter de fem varumärkena](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_cereal.png)

## Släktskapsindikatorer på fältnivå

Det finns flera visuella ledtrådar som kan hjälpa dig att förstå graden av släktskap för fält som du använder i en analys.

### Släktskapsindikatorer i ett kalkylblad

- **Ikon för orelaterat fält**: Tableau använder en ikon för orelaterat fält ![ikon för orelaterat fält](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_icon_unrelated.png) för att indikera att allt i vyn inte är relaterat. Om du ser en ikon för orelaterat fält på ett fält i vyn eller i rutan Data kan du hovra över ikonen [för att få mer information](https://help.tableau.com/current/pro/desktop/sv-se/mfr_relatedness_messages.htm).
    - Ikonen för relaterat fält ![](/tableau/current/sv-se/public/desktop/sv-se/Img/MFR_icon_related.png "ikon för sammanfogade fält") anger att det fältet sammanfogar orelaterade fält.
- **Fältnamn i ljusgrått**: Fältnamn visas i ljusgrå text i rutan Data när de inte är relaterade till _några_ fält som används på hyllor. Du kan fortfarande använda de här fälten för analys i visualiseringen, men orelaterade fält [utvärderas annorlunda](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm#joinsbyrelatedness) vid analys än fält som är relaterade. När du hovrar över de här fälten visar de också en ikon för orelaterat fält.

![rutan Data, med en hel tabell nedtonad och två fält med ikonen med ett överstruket öga som indikerar dolda fält](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_gray_datapane.png)

**Obs**! I tidigare versioner av Tableau indikerade ljusgrå fältnamn att fälten var dolda och att alternativet Visa dolda fält var valt. Dolda fält indikeras nu med en klickbar ögonikon ![ikon för dolt fält](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_icon_hidden.png) när de visas.

### Dialogruta för släktskapsvarning

När orelaterade fält används tillsammans i en visualisering visar Tableau en varningsdialogruta för att informera dig om att fälten inte är relaterade. Den här varningen visas varje gång du lägger till ett orelaterat fält för att förhindra oavsiktliga korskopplingar som kan påverka prestanda.

- Om du vill använda orelaterade fält utan sammanfogning klickar du på Lägg till för att fortsätta lägga till fältet i visualiseringen.
- Om du vill sammanfoga orelaterade fält är det en god idé att dra fram sammanfogningsfältet före ett för övrigt orelaterat fält. Dialogrutan visas inte om sammanfogningsfältet redan används. Avsnittet [Så här används kopplingar för varje nivå av släktskap](#joinsbyrelatedness) innehåller mer information om hur sammanfogning förhindrar korskopplingar.

![varningsdialogrutan om släktskap visar en varning för orelaterade dimensioner](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_unrelated_dialog_simple_v2.png)

Om flera fält läggs till eller redan finns i vyn visas området Information i dialogrutan. Expandera den för att visa mer information om släktskapet mellan alla fält som används och identifiera varifrån orelaterandeproblemet kommer.

![varningsdialogrutan om släktskap med ett meddelande för både orelaterade dimensioner och mätvärden och med området Information expanderat](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_unrelated_dialog_details_v2.png)

Om du vill hindra varningsmeddelandet från att visas markerar du alternativet Visa inte detta igen. Du kan när som helst aktivera de här varningsmeddelandena igen om du vill:

- I Tableau Desktop öppnar du menyn Hjälp och väljer Inställningar och prestanda > Återställ ignorerade meddelanden.
- I en webbläsare rensar du cachelagrade data. I till exempel Chrome öppnar du **menyn med 3 punkter (Mer)** och väljer **Radera webbinformation ...** Välj sedan **Cachade bilder och filer** > **Ta bort data**.

## Släktskap på tabellnivå i datamodellen

I en datamodell med flera bastabeller definierar varje bastabell en uppsättning tabeller som är relaterade och tillsammans bildar ett konceptuellt _träd_. De här träden måste vara sammankopplade med minst en delad tabell för att säkerställa att den övergripande datakällan är en och samma enhet.

Det som tidigare kan ha varit två datakällor som kunde blandas med länkningsfält kan nu vara en enda datakälla med två träd, sammankopplade av de delade tabellerna som innehåller dessa gemensamma fält.

![två datamodeller, en baserad på två distinkta datakällor och en baserad på de två datakällorna ovanpå tabellerna de har gemensamt för att bilda en enda datakälla](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_blending_comparison.png)

> [!TIP]
> 
> **Tips**: Hur tabeller är relaterade i datamodellen påverkar hur deras fält kan relateras i analysen. Det kan vara användbart att använda dialogrutan [Visa datakälla](https://help.tableau.com/current/pro/desktop/sv-se/viewdatamodel.htm) under analysen för att se hur en tabell passar in i den övergripande datamodellen.

Låt oss gå igenom vilka tabeller som är relaterade, orelaterade eller delade med hjälp av den här exempeldatakällan. Det finns två träd – ett etablerat av bastabell Table A och ett av bastabell Table B.

### Orelaterade tabeller

Bastabeller är i grunden orelaterade. På samma sätt är tabeller som bara finns i ett enda träd inte relaterade till tabeller i andra träd.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Table A och Table X är inte relaterade</p></td><td><p>Table B och Table X är inte relaterade</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_relatedness_tables_unrelatedbase.png" alt="En datamodell där bastabellerna Table A och Table X har sina egna konturer. Relationer visas i ljusgrått."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_relatedness_tables_unrelateddownstream.png" alt="En datamodell där bastabellen Table A och dess nedströmstabell Table B delar en kontur. Bastabell Table X har sin egen kontur. Relationer visas i ljusgrått."></td></tr></tbody></table>

### Relaterade tabeller

Tabeller i samma träd anses vara relaterade.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Table A och Table S är relaterade</p></td><td><p>Table B och Table S är relaterade (till och med Table A)</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_relatedness_tables_related1.png" alt="En datamodell där bastabell Table A:s relation till en tabell nedströms framhävs"></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_relatedness_tables_related2.png" alt="En datamodell där Table B:s relation till en annan tabell framhävs av deras relationer till samma bastabell, nämligen Table A"></td></tr></tbody></table>

### Delade tabeller

Delade tabeller har flera inkommande relationer. De här tabellerna tillhör flera träd och delas mellan dem.

Table S och Table T är delade.

![En datamodell där Table S och Table T båda har flera inkommande relationer. De tillhör båda bastabell Table A:s träd och bastabell Table X:s träd. ](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_relatedness_tables_shared.png)

## Släktskap på fältnivå i analysen

Släktskapet mellan fält bestäms ark för ark, baserat på [datamodellens struktur](https://help.tableau.com/current/pro/desktop/sv-se/viewdatamodel.htm), vilka fält som används aktivt (dvs. vilka fält som finns som fält på hyllor i visualiseringen) och om dessa fält är dimensioner eller mätvärden. Information om hur fältsläktskap påverkar resultaten av en visualisering finns in [nästa avsnitt](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm#joinsbyrelatedness).

Låt oss gå igenom några scenarier med samma exempeldatakälla. Varje fälts namn anger vilken tabell det kommer från, till exempel FieldB från Table B. Fält kan vara dimensioner eller mätvärden, om inte annat anges.

### Relaterade fält

På en hög nivå är fält relaterade när Tableau tydligt kan bestämma hur de ska utvärderas tillsammans baserat på en relationsväg inom ett enda träd.

Till exempel är FieldB (från Table B) och FieldS (från Table S) relaterade.

![FieldB och FieldS är relaterade](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_relatedness_tables_related2.png)

### Orelaterade fält

På en hög nivå är fält orelaterade i alla fall som de inte är relaterade. Det kan bero på att fälten kommer från orelaterade tabeller, till exempel om fält från två olika bastabeller används. I ett sådant fall är fält från olika bastabeller i grunden orelaterade.

Till exempel är FieldA och FieldX inte relaterade.

![FieldA och FieldX är inte relaterade](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_relatedness_tables_unrelatedbase.png)

Fält kan också behandlas som orelaterade vid en viss tidpunkt, till exempel med tvetydigt relaterande eller ännu inte relaterade fält. För det mesta kan du lita på att [släktskapsindikatorer](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_relatedness_messages.htm) varnar dig när fält inte är relaterade i samband med en visualisering.

### Sammanfogningsdimension

Tableau utvärderar fält från orelaterade tabeller i en datamodell för flera faktatabeller under analys med hjälp av sammanfogning. Om du använder en dimension från en delad tabell i en visualisering sammanfogas annars orelaterade fält och gör att de kan utvärderas samtidigt i samma visualisering. Se det här som att sammanställa resultat från två träd baserat på en dimension som de delar.

Om en visualisering till exempel byggs med FieldA och FieldX är dessa två fält inte relaterade. Om du lägger till DimensionS skapas ett sammanfogat fält.

- FieldA och DimensionS utvärderas tillsammans.
- FieldX och DimensionS utvärderas tillsammans.
- Dessa mellanliggande resultat sammanställs baserat på värdena för DimensionS.
- FieldA och FieldX är nu sammanfogade.

![de orelaterade bastabellerna Table A (Tabell A) och Table X (Tabell X) sammanfogas av den delade Table S (Tabell S)](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_relatedness_fields_stitching.png)

**Tips**: En bästa praxis är att använda ett sammanfogat fält i visualiseringen innan du lägger till ett orelaterat fält. Lägg till exempel till DimensionS först, eller FieldA följt av DimensionS följt av FieldX, i stället för FieldA följt av FieldX följt av DimensionS. I och med att sammanfogningsfältet läggs till först ”vet” Tableau alltid hur relationerna ska utvärderas och du slipper potentiella prestandaproblem på grund av att orelaterade dimensioner utvärderas tillsammans med korskopplingar.

Sammanfogning kräver en dimension från en delad tabell för att vara aktiv i visualiseringen. Fält som placeras på hyllan Filter eller egenskapen Verktygstips på kortet Markeringar anses inte vara aktiva för syftet att sammanfoga.

### Ännu inte relaterade fält

Det kan finnas flera sätt att relatera fält, men utan att något av dem används än. Detta händer när det finns fler än en möjlig relation mellan två delade tabeller (eller nedströms delade tabeller).

Vi tar FieldS (FältS) och FieldT (FältT) som exempel. Deras tabeller är relaterade till varandra både genom trädet som definieras av bastabell Table A och genom trädet som definieras av bastabell Table X.

I en visualisering med bara FieldS (FältS) och FieldT (FältT) finns det ingen information om vilket träd som ska användas för att relatera dem. Utan ytterligare information kan Tableau inte utvärdera om de här fälten ska relateras till bastabell Table A:s träd eller bastabell Table B:s träd.

FieldS (FältS) och FieldT (FältT) behandlas som orelaterade, även om det finns flera_möjliga_ relationer.

![Tvetydigt relaterade FieldS och FieldT](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_relatedness_fields_not-yet_hyporelated.png)

De här fälten, som skulle kunna vara relaterade men inte är det än, utvärderas som orelaterade eftersom Tableau inte tydligt kan avgöra deras relation. Till skillnad från faktiskt orelaterade fält, som bara kan sammanfogas, kan ännu inte relaterade fält lösas och de kan vara direkt relaterade.

### Tvetydigt relaterade fält

Fält kan också vara tvetydigt relaterade. Detta händer när det finns fler än en aktiv möjlig relation mellan delade tabeller (eller nedströms delade tabeller). Till skillnad från ännu inte relaterade fält, som kan ses som hyporelaterade eller underrelaterade, är tvetydigt relaterade fält hyperrelaterade eller överrelaterade.

Vi tar FieldS (FältS) och FieldT (FältT) som exempel. Deras tabeller är relaterade till varandra både genom trädet som definieras av bastabell Table A och genom trädet som definieras av bastabell Table X.

I en visualisering med FieldA (FältA), FieldX (FältX), FieldS (FältS) och FieldT (FältT) finns det för mycket information för att avgöra vilket träd som ska användas för att relatera dem. Utan att trimma informationen kan Tableau inte utvärdera om de här fälten ska relateras till bastabell A:s träd eller bastabell B:s träd.

FieldS (FältS) och FieldT (FältT) behandlas som orelaterade även om det finns flera _aktiva_ relationer.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_relatedness_fields_ambiguous_hyperrelated.png "överrelaterade")

De här tvetydigt relaterade fälten utvärderas som orelaterade, eftersom Tableau inte tydligt kan avgöra deras relation. Till skillnad från faktiskt orelaterade fält, som bara kan sammanfogas, kan tvetydigt relaterade fält lösas och de kan vara direkt relaterade.

### Otydligt mätvärde från en delad tabell

När en dimension används från en delad tabell, sammanfogar den fält från sina orelaterade uppströms tabeller. Mätvärden kan emellertid inte utgöra sammanfogningsfält, och värdet på ett mätvärde beror på dess relaterade dimensioner.

I en visualisering med DimensionA och DimensionX är dessa båda dimensioner orelaterade. Om MeasureS (MätvärdeS) dras fram från Table S (Tabell S) är det inte relaterat till kombinationen av DimensionA och DimensionX. Även om det skulle kunna relateras till den ena eller den andra oberoende av varandra, kan det inte samtidigt relateras till båda i samma visualisering.

![de orelaterade bastabellerna Table A (Tabell A) och Table X (Tabell X) sammanfogas av den delade Table S (Tabell S)](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_relatedness_fields_stitching.png)

Ett delat mätvärde kan ses som på något sätt tvetydigt eller överrelaterat och löses på samma sätt.

### Lösa otydliga relationer mellan fält

När det är osäkert hur fält ska relateras fattar Tableau inget godtyckligt beslut, utan behandlar dem i stället som orelaterade. Det är ofta bättre att relatera sådana fält genom att förtydliga osäkerheten kring vilket träd som ska användas.

Du kan lösa ännu inte relaterade fält genom att lägga till ett fält för att ange vilket träd som ska användas. Du kan lösa tvetydigt relaterade fält genom att ta bort fält för att ange vilket träd som ska användas.

_Exempel:_

**Lösa ännu inte relaterade**: lägg till ett fält

- Om du lägger till ett fält från Table (Tabell) A, B eller C i en visualisering med FieldS (FältS) och FieldT (FältT) blir bastabell A:s träd aktivt och sökvägen mellan FieldS (FältS) och FieldT (FältT) löses.
- Du kan också använda ett fält från Table X (Tabell X) för att lösa sökvägen mellan FieldS (FältS) och FieldT (FältT) till bastabell X:s träd.

**Lösa tvetydigt relaterade**: ta bort ett eller flera fält

- Om du i en visualisering med FieldA (FältA), FieldX (FältX), FieldS (FältS) och FieldT (FältT) tar bort FieldX (FältX) blir bara bastabell A:s träd aktivt och sökvägen mellan FieldS (FältS) och FieldT (FältT) löses.
- Du kan också ta bort FieldA (FältA) för att lösa sökvägen mellan FieldS (FältS) och FieldT (FältT) till bastabell X:s träd.

**Lösa ett delat mätvärde**: ta bort ett eller flera fält

- Om du i en visualisering med DimensionA, DimensionX och MeasureS (MätvärdeS) tar bort DimensionX blir bara bastabell A:s träd aktivt och sökvägen mellan DimensionA och MeasureS (MätvärdeS) löses.
- Du kan också ta bort DimensionA för att lösa sökvägen mellan DimensionX och MeasureS (MätvärdeS) till bastabell X:s träd.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"></colgroup><tbody><tr><td style="text-align: center;" rowspan="2"><b>Ännu inte relaterade</b></td><td style="text-align: center;" rowspan="2"><b>Tvetydigt relaterande</b></td><td colspan="2" style="text-align: center;"><b>Relation löst till ett enda träd</b></td></tr><tr><td style="text-align: center;">Relaterande genom bastabell Table A</td><td style="text-align: center;">Relaterande genom bastabell Table X</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_relatedness_fields_not-yet_hyporelated.png" alt="underrelaterande"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_relatedness_fields_ambiguous_hyperrelated.png" title="överrelaterade" alt=""></td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_relatedness_fields_context_a.png" alt="relaterande genom A"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_relatedness_fields_context_x.png" alt="relaterande genom X"></td></tr></tbody></table>

Att lösa osäkerhet påminner om att använda LOD-uttrycket FIXED. Med LOD-uttryck FIXED berättar du för Tableau vilken detaljnivå som ska aggregeras till genom att definiera dimensionen. Osäkerhet löses genom att ändra visualiseringens struktur för att göra endast ett träd aktivt, vilket talar om för Tableau vilka relationsvägar som kan övervägas för att utföra analysen.

### Sammanfogning jämfört med att lösa osäkerhet

Sammanfogning och att lösa osäkerhet är båda sätt att hantera orelaterade relationer, men de har olika resultat:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col></colgroup><tbody><tr><td><p>Sammanfogning</p></td><td><p>Att lösa osäkerhet</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_relatedness_fields_stitching.png" alt="Sammanfoga A och X med S"><p><span class="caption">Orelaterat FieldA och FieldX sammanfogas med DimensionS</span></p></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_relatedness_fields_context_a.png" alt="Löser S och T med A"><p class="caption">FieldS och FieldT utvärderas genom trädet som definieras av bastabell Table A</p></td></tr><tr><td>Sammanställer orelaterade fält baserat på delade attribut</td><td>Begränsar vilken relationsväg som ska användas när det finns flera alternativ (tvetydighet eller ett delat mätvärde) eller upprättar en relationsväg när ingen sådan finns (ännu inte relaterad).</td></tr><tr><td><p>Använder logik med flera bastabeller för att beräkna resultat</p></td><td><p>Använder logik med en bastabell för att beräkna resultat</p></td></tr><tr><td>Analysen involverar orelaterade tabeller</td><td>Analysen involverar delade tabeller</td></tr></tbody></table>

## Så här används kopplingar för varje nivå av släktskap

Efter att släktskapet på fältnivå har fastställts måste Tableau utvärdera resultaten för att skapa den faktiska visualiseringen. Frågorna som används för att beräkna värdena som visas i en visualisering är beroende av kopplingar. Huruvida fält är relaterade, orelaterade eller sammanfogade har olika inverkan på vilka kopplingar som utförs. Kom ihåg att tvetydigt relaterade och ännu inte relaterade fält behandlas som orelaterade i det här sammanhanget.

I syfte att förklara släktskap och kopplingar omfattar det här avsnittet exempel på tabeller och deras fält samt värdena i dessa fält. Tänk på följande datamodell med två bastabeller – Classes och Clubs– och en delad tabell – Students.

![En datamodell med två bastabeller, Classes och Clubs, och en delad tabell, Students](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_model.png)

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col></colgroup><tbody><tr><td><p>Classes</p></td><td><p>Clubs</p></td><td><p>Students</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_ex_birds_table_classes.png" alt="visa data för tabellen Classes, som visar värdena för tre fält"></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_ex_birds_table_clubs.png" alt="visa data för tabellen Clubs, som visar värdena för tre fält"></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_ex_birds_table_students.png" alt="visa data för tabellen Students, som visar värdena för tre fält"></td></tr><tr><td><p>Fält:</p><ul><li><b>Class</b>, en dimension med värdena Nesting Basics, Advanced Songs, Flying for Fledglings och Alarm Calls&nbsp;101</li><li><b>Length</b>, ett mätvärde</li><li><b>Student</b>, en dimension som används för att relatera till tabellen Student</li></ul></td><td><p>Fält:</p><ul><li><b>Club</b>, en dimension med värdena Photography, Travel, Juggling, Art och First Aid</li><li><b>Dues</b>, ett mätvärde</li><li><b>Student</b>, en dimension som används för att relatera till tabellen Student</li></ul></td><td><p>Fält:</p><ul><li><b>Bus Rider</b>, en dimension med värdet ja eller nej</li><li><b>Student</b>, en dimension med värdena Finch, Cardinal, Sparrow, Robin och Jay. Används för att relatera till de andra två tabellerna.</li><li><b>Age</b>, ett mätvärde</li></ul></td></tr></tbody></table>

Den här mycket enkla modellen illustrerar hur kopplingslogiken på hög nivå beräknas för datamodeller med relationer mellan faktatabeller. Mer information om grunderna för kopplingar som används i datamodeller med en bastabell byggda på relationer finns i [Så här fungerar analyser med datakällor med flera tabeller som använder relationer](https://help.tableau.com/current/pro/desktop/sv-se/datasource_multitable_analysis_overview.htm).

Ska det här exemplet vara en datamodell med flera bastabeller?

För den här datamodellen med tre tabeller kan det vara frestande att konfigurera den som en modell med en bastabell, som Classes-Students-Clubs eller Clubs-Students-Classes, eller med Students som bastabell. Som regel är datamodeller med relationer mellan faktatabeller avsedda för specifika typer av datascheman eller analysscenarier. Om din datamodell [har egenskaper som är bäst lämpade för en datamodell med relationer mellan faktatabeller](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_when_to_use.htm) ska du konfigurera den på det sättet för att hålla dina bastabeller orelaterade. Men om dina data inte kräver den här typen av struktur kan en modell med en bastabell vara enklare att använda.

![alternativa datamodellstrukturer för exempelmodellen Classes-Clubs-Students](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_model_versions.png)

Modeller som kan byggas för de här tre tabellerna: (1) Classes och Clubs som bastabeller med Students som en delad tabell, (2) linjärt, med början från antingen Classes eller Clubs och (3) Students som en enskild bastabell med Classes och Clubs som nedströmstabeller.

I det här specifika fallet finns det ingenting med de här tabellerna, datan eller modellen som kräver flera bastabeller. Vi använder den här modellen som ett exempel för att hålla det enkelt, så att fokus kan ligga på sammanfogningslogiken. Vi kan även föreställa oss att det finns en annan relaterad tabell, Rooms, som vi helt enkelt ignorerar för att undvika att göra diskussionen onödigt komplicerad.

![en version av modellen Classes-Clubs-Students med en extra delad tabell, Rooms](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_model_withroom.png)

Som bästa praxis bör du dock bara använda en modell med relationer mellan faktatabeller när dina data kräver det.

### Relaterade dimensioner använder inre kopplingar

Relaterade dimensioner har inre kopplingar. Inre kopplingar utelämnar alla dimensionsvärden som inte delas mellan båda tabellerna.

- Tableau använder ytterligare logik för att säkerställa att mätvärden inte går förlorade. I det här avsnittet använder vi endast dimensioner för att visa hur Tableau tillämpar inre kopplingar på relaterade dimensioner.

Följande exempel visar hur relaterade dimensioner endast returnerar rader som finns i datan. Inga studenter ska vara med på lektionen Alarm Calls 101, så den finns inte med i resultaten. Cardinal och Jay är inte med på några lektioner, så de finns inte heller med i resultaten.

![En visualisering som visar en inre koppling av Class och Student, med två rader för Finch (Advanced Songs, Nesting Basics), två rader för Robin (Flying for Fledgelings, Nesting Basics) och två rader för Sparrow (Advanced Songs, Nesting Basics)](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_relateddims_innerjoin.png)

### Orelaterade dimensioner använder korskopplingar

Orelaterade dimensioner – på egen hand, utan en sammanfogningsdimension – har korskopplingar.

I en korskoppling kombineras varje värde från en dimension med varje värde från den andra dimensionen, även om en resulterande kombination faktiskt inte finns i datan. I det här exemplet lägger korskopplingen till en rad för varje möjlig kombination av Class och Club.

![En visualisering som visar en korskoppling för Class och Club med rader för varje kombination av Advanced Songs/Alarm Calls 101/Flying för Fledglings/Nesting Basics med Art/First Aid/Juggling/Photography. Det finns en ikon för orelaterat fält som visas i båda dimensionsfälten på hyllan Rader](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_unrelateddims_crossjoin.png)

Det är viktigt att kunna identifiera när en korskoppling inträffar i din analys. Även om det finns en rad för Advanced Songs + First Aid i resultattabellen för korskopplingen, är det i verkligheten inga elever som deltar i den här kombinationen av aktiviteter (vi kommer att se bevis på det här i sammanfogningsexemplet i nästa avsnitt).

Varför är det viktigt att inse att inte alla resultat för korskoppling baseras på data? Föreställ dig att du försöker skapa ett schema för lektioner och klubbar, så att inga aktiviteter ska krocka för eleverna. Det finns inga elever som deltar i både Advanced Songs och First Aid, så du kan ignorera det resultatet och schemalägga den lektionen och den klubben samtidigt. Korskopplingen representerar inte endast kombinationer av värden som faktiskt finns i datan.

Dessutom kan korskopplingar när det finns hög kardinalitet (ett stort antal unika värden) påverka prestanda. Tänk dig att korskoppla varje telefonnummer med varje e-postadress i dina kontakter. Det skulle bli ett enormt antal kombinationer och eventuellt mycket kostsamt.

### Sammanfogade dimensioner använder yttre kopplingar

Orelaterade dimensioner – vid förekomst av en sammanfogningsdimension – har yttre kopplingar.

I det här exemplet är både tabellen Classes och tabellen Clubs relaterade till den delade tabellen Students, men inte till varandra – så fälten Class och Club är inte relaterade. Genom att lägga till dimensionen Student kan Tableau veta vilka värden från Class och vilka värden från Club som ska sammanställas i analysen. Vi kallar det här beteendet med yttre kopplingar för _sammanfogning_.

![En visualisering som visar resultatet för en yttre koppling av den inre kopplingen Student-Class och den inre kopplingen Student-Club. Det finns en ikon för orelaterat fält i Class- och Club-fälten på hyllan Rader. Ett fält för Student finns i egenskapen Färg på kortet Markeringar och har ingen ikon för orelaterat fält. Alla kombinationer av lektioner och klubbar är inte representerade och det finns rader för elever och klubbar utan någon lektion.](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_stitched_outerjoin.png)

Sammanfogning liknar datakombination på så sätt att det finns mellanliggande resultat som sammanförs för de övergripande resultaten. Till skillnad från datakombination är sammanfogning dock en yttre koppling, inte en vänsterkoppling, och utelämnar inte värden från någon sida. Det finns inget koncept med primära eller sekundära datakällor när allt är en och samma datakälla, så båda de orelaterade fälten ges samma prioritet.

#### Mellanliggande resultat har yttre koppling

Vad ingår i en yttre koppling för sammanfogade fält? En mellanliggande inre koppling beräknas i tur och ordning för sammanfogningsfältet och vart och ett av de orelaterade fälten. Därefter sammanfogas de mellanliggande resultaten utifrån sammanfogningsdimensionens värden.

**Exempel**

En inre koppling för Student och Class ...

![En resultattabell för tre värden för elever och tre värden för lektioner](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_stitched_inner1.png)

... och en inre koppling för Student och Klubb ...

![En resultattabell för fyra värden för elever och fem värden för klubbar](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_stitched_inner2.png)

... får därefter en yttre koppling till Student.

![En resultattabell för fyra värden för elever, tre värden för lektioner och fem värden för klubbar](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_stitched_outerjoin.png)

### Ytterligare kopplingar för att behålla mätvärden

Utöver kopplingslogiken för dimensioner kan mätvärden införa ytterligare kopplingar. När relationer först introducerades i Tableau var en av [kärnprinciperna att mätvärden inte går förlorade](https://www.tableau.com/sv-se/blog/relationships-tableau-data-model). Detta upprätthålls också i datamodeller med relationer mellan faktatabeller.

Grundläggande information:

- Mätvärden är endast uppdelade efter relaterade dimensioner.
- Mätvärden upprepas för orelaterade dimensioner.
- Dimensionsvärden som skulle utelämnas i visualiseringar med endast dimensioner kan returneras om det finns relevanta mätvärden associerade med dem.

**Obs!** Kom ihåg att mätvärden är aggregeringar – de beräknas på den detaljnivå som konfigureras av kombinationen av dimensioner i visualiseringen. Det kallas att ett mätvärde _delas upp_ av en dimension. När ett mätvärde används utan några dimensioner sägs det vara _tabellomfattande_. Det innebär att mätvärdets värde är det helt aggregerade värdet. Så fort vi använder en dimension i visualiseringen delas mätvärdet upp i fler detaljer, baserat på dimensionsvärdena. Ett mätvärdes värde i en analys beror därför på dimensionernas kontext.

#### Relaterade mätvärden

Betrakta deluppsättningen av dimensionsvärden som returneras för en inre koppling mellan de relaterade dimensionerna **Student** och **Class.** Det finns _tre_ elevvärden – Finch, Robin och Sparrow – samt _tre_ lektionsvärden – Advanced Songs, Nesting Basics och Flying for Fledgelings.

![en resultattabell för en inre koppling mellan Student och Class](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_inner_student_class.png)

Om vi lägger till mätvärdet **Length** från tabellen Class ser vi att alla _fyra_ lektioner visas och det finns ett null-värde för Student. **Length** för varje lektion visas på nivån **Class**.

![Ett null-värde visas för Student även om dimensionerna har en inre koppling.](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_related_measurefrombase.png)

Om vi istället lägger till mätvärdet **Age** från tabellen Student ser vi att alla _fem_ elever visas och det finns två null-värden för Class. Resultaten innefattar alla elever, även om de inte har några lektioner. **Age** för varje elev visas på nivån **Student**.

![Ett null-värde visas för Classes även om dimensionerna har en inre koppling.](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_related_measurefromshared.png)

#### Orelaterade mätvärden

Mätvärden upprepas för orelaterade dimensionsvärden.

Om vi tittar på mätvärdet **Length** från tabellen Classes och den orelaterade dimensionen **Club** är mätvärdet tabellomfattande och upprepas i alla dimensionsvärden för **Club**.

![ett tabellomfattande mätvärde som upprepas i orelaterade dimensionsvärden](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_unrelateddim-measure.png)

Vid förekomst av en sammanfogningsdimension kan mätvärden både delas upp och upprepas.

Här kommer mätvärdet **Age** från tabellen Students och är uppdelat på elevnivå. Varje gång en elev upprepas baserat på dimensionerna för **Class** och **Club** upprepas även värdet **Age**.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_birds_unrelateddims_sharedmeasure.png)

## Felsökning

### Överväganden vid arbete med datamodeller med relationer mellan faktatabeller

**Extraktfilter per tabell**

Alla extraktfilter för ett extrakt från en datamodell för relationer mellan faktatabeller är per tabell (inte övergripande). På grund av detta kan filtreringsresultatet skilja sig mellan liveanslutningar och extraktanslutningar.

**Beräkningar på radnivå**

Beräkningar på radnivå kan endast referera till fält som delar samma bastabell uppströms. Det innebär att beräkningar på radnivå inte kan utföras över träd.

**Kombinerade fält**

Alla fält i ett kombinerat fält måste dela en tabell uppströms. Det innebär att du inte kan skapa ett kombinerat fält med fält som finns i olika träd.

**Uppsättningar**

Uppsättningar kan bara skapas med en definition som involverar fält som delar samma bastabell uppströms. Däremot kan alternativet Lägg till i uppsättning vara tillgängligt från en markering i visualiseringen när markeringen definieras av fält som är orelaterade till de fält som används för att definiera uppsättningen. Om du väljer Lägg till i uppsättning kommer Tableau endast att lägga till de relaterade fälten i uppsättningsdefinitionen. Det skiljer sig från beteendet för Lägg till i uppsättning i datakällor med endast en bastabell – där lägger alternativet Lägg till i uppsättning till allt som definierar markeringen.

**Validera LOD-uttryck av typen INCLUDE**

LOD-uttryck av typen INCLUDE kan inte utvärderas mellan orelaterade fält. Eftersom släktskap mellan fält utvärderas ark för ark är det möjligt att ha ett giltigt LOD-uttryck i rutan Data eller beräkningsredigeraren som blir ogiltigt för en specifik visualisering (vid förekomst av en orelaterad dimension). När detta händer blir LOD-fältet rött. Du kan uppdatera LOD-uttrycket för att ta bort konflikter med orelaterade fält, ändra visualiseringens struktur eller ta bort LOD-uttrycket från visualiseringen.

**Uppdatera publicerade datakällor**

Som en bästa praxis kan du skapa en kopia av en befintlig publicerad datakälla om du planerar att ändra den till en datamodell med relationer mellan faktatabeller och inte alla dess anslutna arbetsböcker behöver den nya datamodellen. Uppdatera inte den befintliga versionen av datakällan om inte alla dess arbetsböcker behöver de nya tabellerna. Publicera i stället den ändrade datakällan som en ny datakälla och skapa nya arbetsböcker från den. Det kommer att förhindra att befintliga arbetsböcker konverteras till att använda VDS i stället för en dataserver när de inte behöver funktionen, vilket förhindrar risken för prestandaproblem.

### Lösta problem

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 60%;"><col></colgroup><tbody><tr><td><b>Löst problem</b></td><td><b>Löst från och med</b></td></tr><tr><td><p><b>Extrakt</b></p><p><i>Lokal datakälla (i en arbetsbok)</i>: Om du försöker extrahera en datakälla med relationer mellan faktatabeller visas felet ”Det finns ingen sådan tabell”.</p><p><i>Publicerad datakälla</i>: Det kan gå att extrahera en publicerad datakälla med relationer mellan faktatabeller, men fältvärden kan flyttas runt.</p></td><td rowspan="3"><ul><li><a href="https://www.tableau.com/sv-se/support/releases/online">Tableau Cloud</a>: Löst från och med uppdateringarna i mitten av juli. Detta gäller även för <a href="https://public.tableau.com/sv-se/app/discover">public.tableau.com</a>.</li><li><a href="https://www.tableau.com/sv-se/support/releases"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a>Löst från och med underhållsversion 2024.2.1 som släpptes den 24&nbsp;juli&nbsp;2024.</li><li><a href="https://www.tableau.com/sv-se/support/releases/server">Tableau Server</a>: Löst från och med underhållsversion 2024.2.1 som släpptes den 24&nbsp;juli&nbsp;2024.</li></ul><p>Om du fortfarande råkar ut för de här problemen i <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> eller Tableau Server uppgraderar du till en version från den 24&nbsp;juli&nbsp;2024 eller senare.</p></td></tr><tr><td><p><b>LOD-uttryck av typen EXCLUDE</b></p><p>Endast LOD-uttryck av typen INCLUDE bör valideras vid förekomst av orelaterade fält. Dock kan LOD-uttryck av typen EXCLUDE också vara felaktigt märkta som ogiltiga under samma förhållanden.</p></td></tr><tr><td><p><b>Kapslade användarberäkningar</b></p><p>Kapslade användarberäkningar är inte tillgängliga i publicerade datakällor med en datamodell med relationer mellan faktatabeller.</p></td></tr></tbody></table>

### Kända problem

**Relationsindikatorer med flera Markeringar-kort**

När en visualisering byggs med flera mätvärden på hyllan Rader eller hyllan Kolumner får varje mätvärde sitt eget Markeringar-kort. Logiken som används för att fastställa släktskapsindikatorer (ikonen för orelaterat fält, texten i verktygstipsen och varningsdialogrutan om släktskap) kanske inte ger förväntade resultat, beroende på vilket Markeringar-kort som är öppet. Själva visualiseringen är dock korrekt beräknad baserat på släktskapet mellan varje par av fält. Det finns en planerad fix för det här problemet.

**BatchQueryProcessor**

BatchQueryProcessor måste vara aktiverat för att det ska finnas stöd för datamodeller med relationer mellan faktatabeller. Det är förväntat beteende utan någon planerad fix.

**Tableau Pulse**

Tableau Pulse kanske inte fungerar med datamodeller med relationer mellan faktatabeller. Du kanske hindras från att skapa en mätvärdesdefinition eller så kan mätvärden som skapas vara tomma. Det är inte förväntat beteende men det finns än så länge ingen planerad fix.

**Ändra dimensioner med en parameter**

Med Tableau kan du [byta ut fält med hjälp av en parameter](https://help.tableau.com/current/pro/desktop/sv-se/parameters_swap.htm). Men när det gäller relationer mellan flera faktatabeller går det inte att byta ut dimensioner med hjälp av en parameter och det visas inte heller något felmeddelande. Parametern och dess beräkning kan skapas och parameterkontrollen kan visas, men fältet ändras inte när parametern gör det. Detta beror på att dimensioner utvärderas för samhörighet vid en annan tidpunkt än parametrar i åtgärdsordningen.

## Andra artiklar i det här avsnittet