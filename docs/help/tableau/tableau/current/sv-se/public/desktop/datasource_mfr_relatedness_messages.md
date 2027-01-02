---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c7b754812ddf96df81e47fba21cb7220b0b61c76192c1e11766bf8141a797b7
title: Om verktygstips för datamodeller för relationer mellan faktatabeller
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/datasource_mfr_relatedness_messages.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/datasource_mfr_relatedness_messages.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7db91fb9b1348ce3c4fafbf370de0dd4fdabd5e2f0a76e9e4f32bfeec1132cfc
description: Interpret field relatedness tooltips in multi-fact relationship data models.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Om verktygstips för datamodeller för relationer mellan faktatabeller

**Obs!** För datakällor med en tabell eller datakällor med en bastabell så är alla tabeller relaterade. Allt på den här sidan gäller datakällor med flera bastabeller.

## Relationer på fältnivå

Datamodeller med flera bastabeller är mycket flexibla när det gäller hur tabellerna kan relatera till varandra (eller inte). _Tabellernas_ relation är en konstant som bygger på datamodellen. Men _fältens_ relation i en visualisering beror på vilka fält som är aktiva (det vill säga vilka fält som används på arbetsbladshyllorna). För en enda visualisering utvärderar Tableau aktiva fält parvis för att fastställa [deras relation till varandra](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm#fieldlevel).

Ikonen ![ikon för orelaterat fält](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_icon_unrelated.png) (orelaterat) för ett fält betyder att fältet inte är relaterat till minst ett annat fält i visualiseringen. Den här ikonen kan visas i ett fält på en hylla eller i rutan Data. (I vissa fall kan det finnas en ikon för relaterat fält ![](/tableau/current/sv-se/public/desktop/sv-se/Img/MFR_icon_related.png "ikon för relationer").) Om du hovrar muspekaren över ikonen visas ett verktygstips med mer information. Det finns olika meddelanden för olika typer av fältrelationer, bland annat:

- Par med två orelaterade dimensioner
- Par med en dimension och ett mätvärde som är orelaterade
- Sammanfogningsdimensioner
- Par med orelaterade filter

> [!TIP]
> 
> **Tips:** I Tableau fungerar aggregerade dimensioner – till exempel ATTR(Dimension) eller MIN(Dimension) – som mätvärden.

Meddelandena varierar också lite beroende på om fältet används på en hylla eller i rutan Data.

- **På en hylla**: Verktygstipset för fält på hyllor ger information om hur fälten i visualiseringen är relaterade till varandra och vilken inverkan det har på hur Tableau beräknar resultaten.
- **I rutan Data**: Verktygstipset för fält i rutan Data ger information om vad som _skulle_ hända om det fältet lades till i visualiseringen. Fält i rutan Data kan också tonas ned med ljusgrå text om de inte är relaterade till några fält i visualiseringen.

Det finns olika funktioner som kan bidra till ett fälts kommentarer, till exempel tabellberäkningar och kommentarer från användare. All denna information visas i ett enda enhetligt verktygstips.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/unified_tooltip.png "Verktygstips för ett fält med information om samhörighet, tabellberäkningar och en användarkommentar")

### Förstå datamodellen

När du arbetar med en datamodell som har relationer mellan flera faktatabeller är det praktiskt att hänvisa till modellen regelbundet. Använd alternativet [Visa datamodell](https://help.tableau.com/current/pro/desktop/sv-se/viewdatamodel.htm) (menyn Arbetsblad > Visa datamodell) för att öppna en dialogruta med den datamodell du kan referera till när du är på en bladflik.

Exemplen i det här avsnittet bygger på en datamodell med två bastabeller, Classes och Clubs, och två delade tabeller, Students och Rooms.

![En datamodell med två bastabeller, Classes och Clubs, och en delad tabell, Students](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_basic_4table_model.png)

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"><col style="width: 25%;"></colgroup><tbody><tr><td><p><b>Classes</b></p></td><td><p><b>Clubs</b></p></td><td><p><b>Students</b></p></td><td><b>Rooms</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_ex_viewdata_classes_r.png" alt="Visa data för tabellen Classes, som visar tre fält och deras värden"></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_ex_viewdata_clubs_r.png" alt="Visa data för tabellen Clubs, som visar tre fält och deras värden"></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_ex_viewdata_students_r.png" alt="Visa data för tabellen Students, som visar tre fält och deras värden"></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_ex_viewdata_rooms_r.png" alt="Visa data för tabellen Rooms, som visar tre fält och deras värden"></td></tr><tr><td><p>Fält:</p><ul><li><b>Class</b>, en dimension med värdena Nesting Basics, Advanced Songs, Flying for Fledglings och Alarm Calls&nbsp;101</li><li><b>Room</b>, en dimension som används för att relatera till tabellen Rooms</li><li><b>Student</b>, en dimension som används för att relatera till tabellen Student</li><li><b>Length</b>, ett mätvärde</li></ul></td><td><p>Fält:</p><ul><li><b>Club</b>, en dimension med värdena Photography, Travel, Juggling, Art och First Aid</li><li><b>Room</b>, en dimension som används för att relatera till tabellen Rooms</li><li><b>Student</b>, en dimension som används för att relatera till tabellen Student</li><li><b>Dues</b>, ett mätvärde</li></ul></td><td><p>Fält:</p><ul><li><b>Bus Rider</b>, en dimension med värdet ja eller nej</li><li><b>Student</b>, en dimension med värdena Finch, Cardinal, Sparrow, Robin och Jay. Används för att relatera till bastabellerna</li><li><b>Age</b>, ett mätvärde</li></ul></td><td><p>Fält:</p><ul><li><b>Room</b>, en dimension med värdena Cedar, Alder, Maple, Fir och Madrone</li><li><b>Branches</b>, ett mätvärde</li></ul></td></tr></tbody></table>

## Par med två orelaterade dimensioner

Orelaterade dimensioner använder korskopplingar, vilket kan resultera i kombinationer av dimensionsmedlemmar i rubrikerna som inte speglar de faktiska kombinationerna av data i de underliggande tabellerna.

Meddelandet för ett par med två orelaterade dimensioner är:

- **På en hylla**: Orelaterade dimensioner visar alla möjliga kombinationer av värden. Orelaterade till: _<lista över dimensioner>_
- **I rutan Data**: Om den här dimensionen används visar den alla möjliga kombinationer av värden med orelaterade dimensioner: _<lista över dimensioner>_
- **Nedtonat i rutan Data**: Den här dimensionen är inte relaterad till några dimensioner i visualiseringen. Om den används visar den alla möjliga kombinationer av värden med andra orelaterade dimensioner.

För ett orelaterat filter ser meddelandet ut så här:

- **I visualiseringen**: Det här fältet filtreras inte av orelaterade filter: _<filter>_
- **I rutan Data**: Om det här fältet används ignoreras det av orelaterade filter: _<filter>_

Korskopplingar kan vara kostsamma och påverka prestanda negativt. På grund av detta visas det också en [Dialogruta för släktskapsvarning](https://help.tableau.com/current/public/desktop/sv-se/datasource_mfr_multiple_base_tables.htm#Relatedn) i Tableau om du lägger till en orelaterad dimension i visualiseringen.

## Sammanfogningsdimensioner

Även om det finns analytiskt relevanta skäl att bara visualisera orelaterade dimensioner, är en vanlig gyllene medelväg vid analys med flera bastabeller att även använda en sammanfogningsdimension. När det finns en sammanfogningsdimension används inte längre en korskoppling för de orelaterade dimensionerna, utan i stället används en yttre koppling. Yttre kopplingar kan fortfarande introducera null-värden, men dimensionsmedlemmarnas rubriker trimmas ner från alla möjliga kombinationer till kombinationer som är relevanta för minst en sida av den yttre kopplingen. De har inte heller samma potential för prestandapåverkan som korskopplingar. Om det inte finns några andra relationsproblem som skulle kräva en ikon för orelaterat fält, så visar sammanfogningsdimensionen en ikon för relaterat fält ![](/tableau/current/sv-se/public/desktop/sv-se/Img/MFR_icon_related.png "ikon för relaterat fält") i stället.

Meddelandet för en sammanfogningsdimension är:

- **På en hylla**: Den här dimensionen sammanfogar följande fält: _<lista över fält>_
- **I rutan Data**: Om den här dimensionen används sammanfogar den följande fält: _<lista över fält>_
- **Nedtonat i rutan Data**: _ej tillämpligt, sammanfogning kan bara användas i en visualisering_

Jämföra orelaterade dimensioner med sammanfogningsdimensioner

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 50%;"><col style="width: 50%;"></colgroup><tbody><tr><td><p>Orelaterat: Korskoppling</p></td><td><p>Sammanfogad: Yttre koppling för mellanliggande inre kopplingar</p></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_tt_unrelateddims.png" alt="En korskoppling med en rad för varje kombination av Class och Club"><p><span class="caption">En visualisering som visar en korskoppling för Class och Club med rader för varje kombination av Advanced Songs/Alarm Calls 101/Flying för Fledglings/Nesting Basics med Art/First Aid/Juggling/Photography. </span></p></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/mfr_tt_unrelateddimsstitched_252.png" alt="En yttre koppling för resultaten från student-class och student-club"><p><span class="caption">En visualisering som visar resultatet för en yttre koppling av den inre kopplingen Student-Class och den inre kopplingen Student-Club. Alla kombinationer av klasser och klubbar är inte representerade, och det finns rader för studenter och klubbar utan någon klass.</span></p></td></tr></tbody></table>

## Par med en dimension och ett mätvärde som är orelaterade

Information om hur mätvärden beräknas och varför dimensionernas samhörighet är viktig finns i [En notering om hur mätvärden beräknas](#computemeasures).

Meddelandet för mätvärdet är:

- **På en hylla**: Det här mätvärdet kan inte delas upp efter orelaterade dimensioner: _<lista över dimensioner>_
- **I rutan Data**: Om det här mätvärdet används delas det inte upp efter orelaterade dimensioner: _<lista över dimensioner>_
- **Nedtonat i rutan Data**: Det här mätvärdet är inte relaterat till några dimensioner i visualiseringen. Om det används delas det inte upp.

Meddelandet för dimensionen är:

- **På en hylla**: Den här dimensionen kan inte dela upp orelaterade mätvärden: _<lista över mätvärden>_
- **I rutan Data**: Om den här dimensionen används delar den inte upp orelaterade mätvärden: _<lista över mätvärden>_
- **Nedtonat i rutan Data**: Den här dimensionen är inte relaterad till några mätvärden i visualiseringen. Om den används delar den inte upp några mätvärden.

För ett orelaterat filter ser meddelandet ut så här:

- **I visualiseringen**: Det här fältet filtreras inte av orelaterade filter: _<filter>_
- **I rutan Data**: Om det här fältet används ignoreras det av orelaterade filter: _<filter>_

Resultatet i en visualisering är ett upprepat värde för mätvärdet över den orelaterade dimensionens värden. Det här beteendet påminner om när ett LOD-uttryck används för att ställa in aggregeringsnivån för ett mätvärde på en annan detaljnivå än visualiseringens ursprungliga detaljnivå. En orelaterad dimension EXKLUDERAS i princip från beräkningen av mätvärdets aggregerade värde.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_measures_repeated.png "En visualisering där värdet på avgifterna (Dues) är knutet till klubben och klubbarna upprepas över klasserna")

## Ännu inte relaterade

Fält med potentiella relationer kallas [ännu inte relaterade](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm#notyet) och utvärderas som orelaterade i visualiseringen. Du [löser](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm#resolve) ännu inte relaterade fält på ett annat sätt än faktiskt orelaterade fält (som bara kan sammanfogas), så verktygstipset anger varför de anses vara orelaterade.

Meddelandet för dimensionen beror på om den ännu inte är relaterad till en annan dimension, ett annat mätvärde eller ett annat filter.

- Meddelandet för dimensionen i ett par med två dimensioner är: 
    - **På en hylla**: Orelaterade dimensioner visar alla möjliga kombinationer av värden. Den här dimensionen är ännu inte relaterad till och behandlas därför som orelaterad till följande: _<lista över dimensioner>_
    - **I rutan Data**: Om den här dimensionen används är den ännu inte relaterad till och behandlas därför som orelaterad till följande: _<lista över dimensioner>_
- Meddelandet för dimensionen i ett par med en dimension och ett mätvärde är: 
    - **På en hylla**: Den här dimensionen är ännu inte relaterad till och kan därför inte dela upp följande: _<lista över mätvärden>_
    - **I rutan Data**: Om den här dimensionen används är den ännu inte relaterad till och kan därför inte dela upp följande: _<lista över mätvärden>_
- Meddelandet för dimensionen i ett par med en dimension och ett filter är: 
    - **På en hylla**: Det här fältet är ännu inte relaterat till och ignoreras därför av följande filter: _<lista över filter>_
    - **I rutan Data**: Om det här fältet används är det ännu inte relaterat till och ignoreras av orelaterade filter: _<lista över filter>_

Meddelandet för mätvärdet beror på om det ännu inte är relaterat till en dimension eller ett filter.

- Meddelandet för mätvärdet i ett par med ett mätvärde och en dimension är: 
    - **På en hylla**: Det här mätvärdet är ännu inte relaterat till och kan därför inte delas upp efter följande: _<lista över dimensioner>_
    - **I rutan Data**: Om det här mätvärdet används är det ännu inte relaterat till och delas därför inte upp efter följande: _<lista över dimensioner>_
- Meddelandet för mätvärdet i ett par med ett mätvärde och ett filter är: 
    - **På en hylla**: Det här fältet är ännu inte relaterat till och ignoreras därför av följande filter: _<lista över filter>_
    - **I rutan Data**: Om det här fältet används är det ännu inte relaterat till och ignoreras av orelaterade filter: _<lista över filter>_

Information om hur mätvärden beräknas och varför dimensionernas samhörighet är viktig finns i [En notering om hur mätvärden beräknas](#computemeasures).

## Tvetydigt relaterande

Fält med fler än en aktiv möjlig relation kallas [tvetydigt relaterade](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm#ambiguously) och utvärderas som orelaterade i visualiseringen. Du [löser](https://help.tableau.com/current/pro/desktop/sv-se/datasource_mfr_multiple_base_tables.htm#resolve) tvetydigt relaterade fält på ett annat sätt än faktiskt orelaterade fält (som bara kan sammanfogas), så verktygstipset anger varför de anses vara orelaterade.

Meddelandet för dimensionen är:

- **På en hylla**: Den här dimensionen är tvetydigt relaterad till och kan därför inte dela upp följande: _<lista över mätvärden>_
- **I rutan Data**: Om den här dimensionen används är den tvetydigt relaterad till och kan därför inte dela upp följande: _<lista över mätvärden>_

Meddelandet för mätvärdet beror på om tvetydigheten gäller en dimension eller ett filter.

- Meddelandet för mätvärdet i ett par med ett mätvärde och en dimension är: 
    - **På en hylla**: Det här mätvärdet är tvetydigt relaterat till och kan därför inte delas upp efter följande: _<lista över dimensioner>_
    - **I rutan Data**: Om det här mätvärdet används är det tvetydigt relaterat till och delas därför inte upp efter följande: _<lista över dimensioner>_
- Meddelandet för mätvärdet i ett par med ett mätvärde och ett filter är: 
    - **På en hylla**: Det här mätvärdet är tvetydigt relaterat till och ignoreras därför av följande filter: _<lista över filter>_
    - **I rutan Data**: Om det här mätvärdet används är det tvetydigt relaterat till och ignoreras därför av följande filter: _<lista över filter>_

Information om hur mätvärden beräknas och varför dimensionernas samhörighet är viktig finns i [En notering om hur mätvärden beräknas](#computemeasures).

## Mäta från en delad tabell

När en dimension från en delad tabell (som Students) används sammanfogar den dimensionerna från i övrigt orelaterade tabeller (som Classes och Clubs). Men vad händer om du i stället för en dimension använder ett mätvärde från tabellen Students istället? Mätvärden kan inte utgöra sammanfogningsfält.

![En datamodell med två bastabeller, Classes och Clubs, och en delad tabell, Students](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_basic_3table_model.png)

I ett fall där det finns orelaterade dimensioner som visualiseras tillsammans, kan mätvärdet inte delas upp efter dessa dimensioner samtidigt. (Information om hur mätvärden beräknas och varför dimensionernas samhörighet är viktig finns i [En notering om hur mätvärden beräknas](#computemeasures).) I det här fallet behandlar vi mätvärdet som orelaterat till kombinationen av dimensioner, även om det är relaterat till någon av dimensionerna individuellt.

För att lösa denna tvetydighet och förhindra att mätvärdet omformas på tabellnivå kan de orelaterade dimensionerna sammanfogas eller en eller flera dimensioner tas bort tills det finns en tydlig relationsväg för att aggregera mätvärdet.

### Alla dimensioner är orelaterade till varandra

Meddelandet för ett mätvärde som delas över orelaterade dimensioner är:

- **På en hylla**: Det här mätvärdet kan bara delas upp efter en av dessa dimensioner i taget: _<punktlista över dimensioner>_
- **I rutan Data**: Om det här mätvärdet används kan det bara delas upp efter en av dessa dimensioner i taget: _<punktlista över dimensioner>_

Meddelandet för var och en av dimensionerna är:

- **På en hylla**: Den här dimensionen kan inte dela upp mätvärdet _<mätvärde>_ i kombination med följande dimensioner: _<punktlista över dimensioner>_
- **I rutan Data**: Om den här dimensionen används kan den inte dela upp mätvärdet _<mätvärde>_ i kombination med följande dimensioner: _<punktlista över dimensioner>_

### Vissa dimensioner är relaterade till varandra

Om några av dimensionerna är relaterade till varandra kan de relaterade dimensionerna bryta ned mätvärdet utan den icke-relaterade dimensionen. Det är användbart att veta om någon av dimensionerna är relaterade till varandra. (Exempel: Om en visualisering skapas med de relaterade dimensionerna Dim1 och Dim2 och dimensionen DimA, som inte är relaterad till någon av dem, så är ett mätvärde från den delade tabellen inte orelaterat till alla tre dimensionerna i lika grad. Dim1 och Dim2 kommer inte i konflikt med varandra, men båda är i konflikt med DimA. Om du vill lösa det genom att ta bort fält kan du antingen ta bort bara DimA eller ta bort både Dim1 och Dim2.)

I det här fallet listas dimensionerna i grupper i verktygstipset.

Meddelandet för det mätvärde som är gemensamt för grupper med orelaterade dimensioner är:

- **På en hylla**: Det här mätvärdet kan bara delas upp efter en av följande dimensionsgrupper i taget: _<punktlista över dimensioner>_
- **I rutan Data**: Om det här mätvärdet används kan det bara delas upp efter en av följande dimensionsgrupper i taget: _<punktlista över dimensioner>_

Meddelandet för var och en av dimensionerna är:

- **På en hylla**: Den här dimensionen kan inte dela upp mätvärdet _<mätvärde>_ i kombination med följande dimensionsgrupper: _<punktlista över dimensioner>_
- **I rutan Data**: Om den här dimensionen används kan den inte dela upp mätvärdet _<mätvärde>_ i kombination med följande dimensionsgrupper: _<punktlista över dimensioner>_

## Relaterat mätvärde

När ett mätvärde är relaterat till vissa dimensioner i visualiseringen men inte andra, kan mätvärdet ha ett ytterligare meddelande i verktygstipset som förklarar vilka dimensioner det är relaterat till. Detta kan hjälpa till att förklara hur mätvärdet har aggregerats. Detta meddelande visas bara när mätvärdet dessutom är orelaterat till en dimension i visualiseringen. Annars är det standardbeteende att mätvärdet aggregeras till detaljnivån för dess relaterade mätvärden.

Meddelandet för mätvärdet är:

- **På en hylla**: Det här mätvärdet aggregeras till detaljnivån för relaterade dimensioner: _<dimensioner i visualiseringen det här mätvärdet är relaterat till>_
- **I rutan Data**: Om det här mätvärdet används aggregeras det till detaljnivån för relaterade dimensioner: _<dimension i visualiseringen det här mätvärdet är relaterat till>_

Detta meddelande är avsett att underlätta vid identifiering av vilken eller vilka dimensioner som beaktas när mätvärdet beräknas. Information om hur mätvärden beräknas och varför dimensionernas samhörighet är viktig finns i [En notering om hur mätvärden beräknas](#computemeasures).

## Filter

Relationer utvärderas också för fält på hyllan Filter jämfört med fält som annars är aktiva i visualiseringen.

En ikon och ett verktygstips visas när ett filter inte är relaterat till minst ett fält i visualiseringen. Både filterfältet och fältet i visualiseringen har ett verktygstips.

Meddelandet för ett filter är: 

- **Filter för orelaterade**: Det här filtret gäller inte orelaterade fält: _<fält>_
- **Filter för tvetydigt relaterande**: Det här filtret ignorerar följande mätvärden eftersom det är tvetydigt relaterat till dem: _<lista över mätvärden>_
- **Filter för ännu inte relaterande**: Det här filtret ignorerar följande fält eftersom det ännu inte är relaterat till dem: _<lista över fält>_

Filtrens beteende beror också på hur de är relaterade till andra fält i visualiseringen. Ett filter påverkar inte värdena för fält som det inte är relaterat till. Om inte filtret är inställt på inga värden (utesluter allt eller inkluderar inget) är visualiseringen oförändrad för alla fält som inte är relaterade till filtret. Om du avmarkerar alla alternativ i filtret returneras en tom visualisering.

![En visualisering med ett orelaterat filter, som visar att det inte påverkar visualiseringen om alternativen i den interaktiva filterkontrollen avmarkeras](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_tt_unrelatedfilter.png)

Två skärmbilder med en visualisering med ett orelaterat filter, som visar att det inte påverkar visualiseringen om alternativen i den interaktiva filterkontrollen avmarkeras

Relaterade fält filtreras som väntat. I en mer komplex visualisering med en kombination av relaterade och orelaterade fält (till exempel i sammanfogningar) påverkar filtret bara värden som är relaterade till filterfältet.

## En notering om hur mätvärden beräknas

När ett mätvärde inte är relaterat till en dimension kan det inte delas upp av den dimensionens medlemmar (det innebär att du inte kan dela upp den genomsnittliga klasslängden per klubb när klubbar inte har en klasslängd). I stället aggregeras mätvärdet på en annan nivå än dimensionsmedlemmens rubriker i vyn.

Terminologi för dimensioner och mått

I Tableau är _mätvärden_ _aggregeringar_ – de aggregeras upp till den _detaljnivå_ som _dimensionerna_ i vyn fastställer. Värdet av ett mätvärde beror därför på dimensionernas kontext. ”Antal flingpaket” varierar till exempel beroende på om vi menar det totala lagret eller antalet förpackningar per varumärke.

_Dimensioner_ är vanligtvis kategoriska fält, som ”land” eller ”varumärke”. I Tableau anger dimensioner vyns _detaljnivå_. I regel vill vi gruppera våra data i markeringar, efter någon kombination av kategorier. Vilka dimensioner som vi använder för att bygga vyn avgör hur många markeringar vi har.

_Aggregering_ avser hur data kombineras. Tableaus standardaggregering är summa. Du kan ändra aggregeringen till andra alternativ, som medelvärde, median, distinkt antal, minimum och så vidare. _Detaljnivå_ avser hur detaljerat eller uppdelat ett mätvärde är, vilket styrs av de relaterade dimensionerna. Om mätvärdets detaljnivå inte är på radnivå (dvs. uppdelat) måste dess värde aggregeras.

#### Exempel

![en värdetabell för antalet flingpaket, fördelat på fem varumärken och tre olika förpackningsstorlekar](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_cereal_rawdata.png)

**Vad är värdet av ”antal flingpaket”?**

Det beror på vilken aggregeringstyp och detaljnivå som anges av dimensionerna.

- Aggregeringar:
    - Summa (eller totalt)
    - Genomsnitt
- Detaljnivå:
    - Tabellomfattande/helt aggregerad (de blå staplarna i exemplet)
    - Uppdelning efter dimensionen **Varumärke** (de färgade staplarna i exemplet)

![En instrumentbräda med fyra visualiseringar – en för det summerade antalet paket i tabellen (54), en med det genomsnittliga antalet paket i tabellen (6) och versioner av de två värdena uppdelade efter de fem varumärkena](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_ex_cereal.png)

### Värdet på ett mätvärde följer dimensionsmedlemmarna

Värdet på ett mätvärde bestäms av de dimensioner det är relaterat till. Ett mätvärde utan en relaterad dimension omformas på tabellnivå. Ett mätvärde med en relaterad dimension delas upp efter den relaterade dimensionens medlemmar (det vill säga värdet på mätvärdet beräknas för varje dimensionsmedlem). Om en relaterad dimensions medlemmar upprepas på grund av att det finns en orelaterad dimension, upprepas mätvärdets värden baserat på dess dimensionsmedlemmar.

1. Ett mätvärde utan en dimension omformas på tabellnivå till sitt totala värde.
    
    ![](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_measures_tablescoped.png)
2. När det finns ett mätvärde och enbart en orelaterad dimension omformas mätvärdet på tabellnivå och upprepas för den orelaterade dimensionens medlemmar.
    
    ![](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_measures_tablescoped_unrelated.png)
3. När det finns ett mätvärde och en relaterad dimension delas mätvärdet upp mer detaljerat och dess värde beräknas per medlem i den relaterade dimensionen.
    
    ![](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_measures_broken_down.png)
4. När det finns ett mätvärde och en orelaterad dimension samt en relaterad dimension, delas mätvärdet upp efter den dimension det är relaterat till. Överallt där dessa relaterade dimensionsmedlemmar upprepas för orelaterade dimensioner följer mätvärdet med tillsammans med dess relaterade dimensionsmedlem.
    
    ![](/tableau/current/sv-se/public/desktop/sv-se/Img/mfr_measures_broken_down_and_repeated.png)
    
    Eftersom avgifter är per klubb, så upprepas värdet på avgifterna för varje klubb varje gång den klubben upprepas.