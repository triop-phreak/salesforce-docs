---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6144b3a5389667854406d6ee07fa66078f0a22af4536b2c386129c88fc8e2562
title: Skapa mätvärden med Tableau Pulse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_create_metrics.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 27da0fe6e8b2112fce9eab99dd645a7c9fa849dd55ae054ebedda949e50407ec
description: Create metric definitions and metrics in Tableau Pulse.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa mätvärden med Tableau Pulse

Tableau Pulse ger insikter om data baserat på mätvärden som du definierar.När du har skapat ett mätvärde kan du lägga till medlemmar i din organisation som följare, och de får då regelbundna e-postmeddelanden eller Slack-sammanfattningar om sina data.Denna sammanfattning visar trender, extremvärden och andra förändringar, och håller följare uppdaterade om data som är relevanta för deras arbete.För att lära sig mer om data kan dessa användare undersöka ett mätvärde i Tableau Cloud och se hur olika faktorer bidrar till förändringar i datan.Dessa insikter ger dem den information de behöver för att fatta datadrivna beslut utan att behöva göra någon komplex analys i Tableau.

![Startsida för Pulse](/tableau/current/sv-se/online/sv-se/Img/pulse_home.png)

## Mätvärdesdefinitioner och mätvärden

Bakom varje mätvärde i Tableau Pulse finns en mätvärdesdefinition.Viewers interagerar med mätvärden.Mätvärdesdefinitioner anger kärnmetadata för dessa mätvärden.

![Överordnad–underordnad-relation mellan definitioner och mätvärden](/tableau/current/sv-se/online/sv-se/Img/pulse_metric_definition_diagram.png)

**Mätvärdesdefinitioner** är den uppsättning metadata som fungerar som den enda källan till sanning för alla mätvärden som baseras på den.Definierat av en användare med platsrollen Creator, Site Administrator Explorer eller Explorer (kan publicera).Följande tabell ger ett exempel på metadata som fångas upp av en mätvärdesdefinition.

<table class="table--plain"><caption>Mätvärdesdefinition för Superstore Sales</caption><tbody><tr><th>Definitionsfält</th><th>Exempelvärde</th></tr><tr><td>Namn</td><td>Superstore Sales</td></tr><tr><td>Mätvärde och aggregering</td><td>Summa av försäljning</td></tr><tr><td>Tidsdimension</td><td>Orderdatum</td></tr><tr><td>Jämfört med</td><td>föregående år</td></tr><tr><td>Justerbara mätvärdesfilter</td><td>Region, kategori</td></tr><tr><td>Nummerformat</td><td>Valuta</td></tr><tr><td>Målmätvärde för datakälla</td><td>Försäljningsmål</td></tr><tr><td>Detaljnivå för målmätvärde</td><td>Dagligen</td></tr><tr><td>Att värdet går upp är</td><td>Gynnsamt</td></tr></tbody></table>

**Mätvärden** är de interaktiva objekten som står framför en definition.Skapas när användare justerar filter eller tidsalternativ, vilket innebär att det kan finnas många mätvärden som baseras på en och samma definition.Användare följer och utforskar mätvärden för att få insikter.Följande tabeller ger ett exempel på alternativ som konfigurerats för mätvärden.Dessa alternativ tillämpas ovanpå det kärnvärde som anges i mätvärdesdefinitionen.

<table class="table--plain"><caption>Mätvärde för Superstore Sales – Teknik</caption><tbody><tr><th>Mätvärdesalternativ</th><th>Exempelvärde</th></tr><tr><td>Tidsperiod</td><td>Kvartal hittills</td></tr><tr><td>Filter</td><td>Kategori: Teknik</td></tr><tr><td>Manuellt mål</td><td>80k</td></tr></tbody></table>

<table class="table--plain"><caption><p>&nbsp;</p><p>Mätvärde för Superstore Sales – Kontorsmaterial</p></caption><tbody><tr><th>Mätvärdesalternativ</th><th>Exempelvärde</th></tr><tr><td>Tidsperiod</td><td>År hittills</td></tr><tr><td>Filter</td><td>Kategori: Kontorsmaterial</td></tr><tr><td>Manuellt mål</td><td>200k</td></tr></tbody></table>

För att komma igång med Tableau Pulse skapar du en mätvärdesdefinition som omfattar det kärnvärde som du vill spåra.På den mest grundläggande nivån är detta värde ett aggregerat mätvärde som spåras baserat på en tidsdimension.Definitionen anger också alternativ som de dimensioner som tittare kan filtrera efter, hur värdet formateras och vilka typer av insikter som visas.

När du skapar den här definitionen skapar Tableau automatiskt ett initialt mätvärde och skickar dig till det mätvärdets sida.Det initiala mätvärde som skapas för en definition har inga filter tillämpade, men varje gång du eller någon annan medlem i organisationen justerar mätvärdesfiltren eller tidsalternativen på ett nytt sätt, skapar Tableau Pulse ytterligare ett mätvärde.

Människor inom organisationen följer mätvärden, inte mätvärdesdefinitioner.Genom att följa individuella mätvärden får de insikter som är specifika för de dimensioner som är viktiga för dem.Definitionen finns för att du ska kunna hantera data för mätvärden från ett enskilt överordnat objekt.Om ett fält i datakällan ändras kan du uppdatera definitionen så att den återspeglar denna ändring, och alla mätvärden som baseras på definitionen kommer också att återspegla ändringen.

Säg att du är medlem i en säljorganisation och att organisationen behöver spåra mätvärden över olika territorier och produktlinjer.I Tableau Pulse skulle du skapa en mätvärdesdefinition som omfattar kärnvärdet för summan av daglig försäljning med justerbara mätvärdesfilter för region och produktlinje.Sedan skulle du skapa mätvärden för varje region och produktlinje.Slutligen skulle du lägga till medlemmar i organisationen som följare av de mätvärden som omfattar var och vad de säljer.

## Detta gör Tableau Pulse annorlunda

Med Tableau Pulse är det enklare att skapa mätvärdesdefinitioner, så att du med bara ett fåtal val kan skapa en definition som skulle kräva komplexa beräkningar om du skulle ta fram den med traditionell visualiseringsredigering i Tableau.Medlemmar i organisationen använder den mätvärdesdefinitionen som en startpunkt för att ta fram mätvärden som är relevanta för deras behov, genom att dela upp data baserat på olika dimensioner eller tidsalternativ.Eftersom insikter om dessa mätvärden skickas direkt till följare får dina kollegor de data de behöver i sitt arbetsflöde.

Med Tableau Pulse kan användarna på ett enkelt sätt ta del av guidad datautforskning.De kan ställa frågor för att se hur olika dimensioner påverkar data.Den här guidade utforskningen kompletterar den friare analysen med traditionell visualiseringsredigering i Tableau och ger en tydligare bild av data för användare som inte har så stor erfarenhet av Tableau-analyser.

![Frågor och svar om mätvärdesdata](/tableau/current/sv-se/online/sv-se/Img/pulse_qa.png)

Observera att även om vissa delar av Tableau Pulse liknar andra Tableau-funktioner, kombinerar Tableau Pulse mätvärden och insikter i förenklad upplevelse.I februari 2024, i och med lanseringen av Tableau Pulse, fasades Fråga data och Tableaus äldre mätvärdesfunktion ut.Precis som med Fråga data kan du med Tableau Pulse ställa frågor om data, så att du kan få svar angående siffrorna du ser.Med Tableau Pulse kan du också skapa och spåra mätvärden, precis som med den gamla mätvärdesfunktionen, men mätvärden i Tableau Pulse står inte ensamma.Dessa mätvärden är källan till insikter om dina data.

## Krav på datakälla för mätvärdesdefinitioner

Du skapar en mätvärdesdefinition genom att ansluta till en publicerad datakälla.Information om hur du strukturerar den datakällan finns i [Konfigurera data för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_data_source_requirements.htm).

## Konfigurera kärndefinitionen

När du har kontrollerat att datakällan fungerar med Tableau Pulse är du redo att börja skapa din definition.Definitionsredigeraren är optimerad för större skärmar, så du bör skapa definitionen med en stationär eller bärbar dator istället för en mobilenhet.

För att skapa mätvärdesdefinitioner behöver du ha platsrollen Creator, Site Administrator Explorer eller Explorer (kan publicera) i Tableau Cloud.Om du har platsrollen Viewer kan du följa mätvärden och utforska insikter, men du kan inte skapa mätvärdesdefinitioner.

1. Från startsidan i Tableau Pulse väljer du Ny mätvärdesdefinition.
2. Välj en datakälla att ansluta till och välj sedan Anslut.
3. Som Namn anger du ett namn som inte används av andra mätvärdesdefinitioner.
    
    Det här namnet visas på alla mätvärden som baseras på definitionen, så välj ett namn som är lätt för andra att förstå.
4. Som Beskrivning (valfritt) ger du korta detaljer för att hjälpa andra att förstå informationen.
    
    Beskrivningen visas på definitionssidan.På insiktsutforskningssidan för varje mätvärde visas beskrivningen när användare trycker på infoikonen.
5. Lägg till upp till fem länkar för Länkar (valfritt).De här länkarna visas på ett mätvärdes sida för att utforska insikter.Länkarna måste börja med `https://`.
6. Lägg till upp till 10 taggar för Taggar.Du kan återanvända taggar som finns för annat Tableau-innehåll eller skapa nya.De här taggarna visas på mätvärdesdefinitionen och på alla mätvärden som bygger på definitionen.På startsidan för Tableau Pulse kan användare sortera mätvärden som de följer och filtrera mätvärdesdefinitioner efter tagg.

### Definiera mätvärdet

1. I Mätvärde väljer du fältet som ska spåras.
    
    Du kan välja ett mätvärde eller en dimension, men dimensioner måste aggregeras som antal eller antal (distinkt) så att de resulterar i ett mätvärde som kan spåras.
2. Under Aggregering väljer du hur Tableau Pulse ska aggregera fältet du spårar.
    
    Om du behöver en mer komplex aggregering, se [Skapa en avancerad definition](#advanced).
3. Välj Över tid eller Senaste tidpunkten för Tidsaspekt.
    
    Tidsaspektsinställningen styr om mätvärdet och värdet för punkterna i ett mätvärdesdiagram är kumulativa över perioden eller ett ögonblicksbildsvärde för det senaste datumet.Till exempel skulle ett mätvärde med tidsperioden hittills i månaden och en över tid-aspekt visa ett kumulativt värde för dagarna 1–15 den 15:e dagen i månaden.Samma mätvärde med en tidpunktsaspekt skulle visa ett värde som samlar data som de ser ut den 15:e.
    
    Den här inställningen påverkar även vilka alternativ som är tillgängliga för inställningen Visa värden hittills i ett miniatyrdiagram.Mätvärden med en tidpunktsaspekt har alltid ett icke-kumulativt diagram.Utöver att det övergripande diagrammet är icke-kumulativt – för en tidpunktsaspekt visar varje punkt i mätvärdesdiagrammet värdet för det senaste datumet i perioden som omfattas av den punkten.Så för ett diagram där varje punkt representerar en veckas data är värdet för det sista datumet i den veckan.
4. Under Visa värden hittills i ett miniatyrdiagram som väljer du om du vill att punkterna i mätvärdesdiagrammet ska visas som en löpande totalsumma eller som icke-kumulativa värden.
    
    Den här inställningen gäller för miniatyrdiagram, översiktslinjediagram och tillämpliga insikter.För mätvärden som är summor är det aktuella värde som visas högst upp i mätvärdet alltid en löpande totalsumma för perioden du spårar.
5. Som Definitionsfilter (valfritt) väljer du värden som begränsar mätvärdesdata.
    
    Definitionsfilter påverkar data för alla mätvärden som baseras på definitionen och kan inte justeras av tittaren.Fält som läggs till som definitionsfilter ändrar definitionens innebörd.Till exempel kan ett definitionsfilter utesluta returnerade beställningar för att definiera nettoomsättningen.Om du bara vill använda ett fält för att segmentera data lägger du till ett justerbart mätvärdesfilter, som finns i avsnittet Alternativ.Mer information finns i [Definiera mätvärdesalternativ](#options).
6. Som Tidsdimension väljer du fältet som definierar tidsserien.I mars 2025 flyttades de avancerade tidsinställningarna till steget Tid.Läs [Konfigurera tidsinställningar](#time-settings) om du vill konfigurera de här alternativen.

#### Så fungerar räkenskapskalendrar med mätvärden

Om tidsdimensionen har konfigurerats till att använda en räkenskapskalender använder Tableau Pulse den kalendern.Mätvärden som bygger på en definition med en räkenskapskalender visar räkenskapsår och räkenskapskvartal i diagram och insikter.När du skapar en definition listas räkenskapsstartmånaden under tidsdimensionsfältet, om ett sådant har ställts in.Det går inte att justera räkenskapskalendern i Tableau Pulse.För att ändra den redigerar du datakällan som används av definitionen.Mer information finns i [Räkenskapsdatum](https://help.tableau.com/current/pro/desktop/sv-se/dates_fiscal.htm).

#### Skapa en avancerad definition

Om du föredrar flexibiliteten i att arbeta i den traditionella Tableau-miljön, eller om du behöver skapa beräknade fält, använder du den avancerade analysredigeraren.Det är valfritt att använda redigeraren för avancerad analys.

1. På definitionspanelen väljer du Skapa avancerad definition.
2. Lägg till fält till mätvärdet, tidsdimensionen och filterhyllorna.
    
    Endast de fält, inklusive beräknade fält, som du lägger till i de här hyllorna sparas av redigeraren.Ändringar av nummerformat, detaljnivåjusteringar eller tabellberäkningar som görs i den avancerade redigeraren överförs inte.Använd istället definitionsinställningarna för att ställa in en [minsta detaljnivå för tid](#minimum-time) eller [ändra nummerformatet](#number-format).
3. Välj Tillämpa.
    
    Fälten du lade till i redigeraren ersätter motsvarande fält i definitionspanelen.Om du vill redigera dessa fält öppnar du redigeraren igen.Du kan inte redigera fält som konfigurerats i den avancerade analysredigeraren i definitionspanelen.

### Definiera mätvärdesalternativ

1. För Justerbara mätvärdesfilter lägger du till minst ett alternativ.
    
    Dessa filteralternativ visas på mätvärden och möjliggör för användare att avgränsa data så att de tillgodoser deras behov.Filtrering skapar ytterligare mätvärden från en definition.De första 20 fälten du lägger till som justerbara mätvärdesfilter avgör också de dimensioner som används för att generera insikter om data.Om du lägger till fler än 20 fält visas dessa alternativ fortfarande som filter, men de används inte för att generera insikter och de är inte tillgängliga som uppdelningsalternativ.
2. Som Nummerformat kan du ange anpassade enheter som ska visas för värdet, eller så kan du ställa in värdet så att det visas som valuta eller som en procentsats.
3. För Decimaler väljer du det antal decimaler som ska visas för mätvärden.Som standard avgör Tableau Pulse automatiskt hur många decimaler som ska visas.När talen blir större visas färre decimaler i Tableau Pulse.

## Konfigurera tidsinställningar

Tidsinställningarna är valfria och med dem kan du justera tidsserier och jämförelser för mätvärden så att de passar data.

### Ställa in en datumförskjutning

En datumförskjutning ändrar slutpunkten i ett mätvärdes tidsserie från idag till ett visst antal dagar bakåt i tiden.Datumförskjutningar är användbara om mätvärdets datakälla uppdateras med fördröjning.I annat fall, om data saknas för den sista punkten i tidsserien, så visar mätvärdet ett null-värde.

Det finns två typer av datumförskjutningar: fasta och dynamiska.Med en fast förskjutning förskjuts tidsseriens slut ett visst antal dagar.Ett mätvärde med en fast förskjutning på två dagar skulle alltså visa tidsperioden ”2 dagar sedan” istället för ”Idag”.

En dynamisk datumförskjutning justeras automatiskt så att det senaste datumet som innehåller data visas istället för ”Idag”.Det innebär att om datakällan inte uppdateras på flera dagar, så ökar förskjutningen så att det senaste datumet som har data fortsätter visas.

1. Välj Fast eller Dynamisk under Datumförskjutning.
2. För en fast förskjutning anger du sedan det antal dagar som tidsserien ska förskjutas med.

#### Skriv beräknade fält som använder dynamiska förskjutningar

Om mätvärdet för en mätvärdesdefinition innehåller en beräkning som aggregerar flera fält, så kommer de aggregerade värdena för alla datum som har ett ingående fält med ett null-värde också att bli null.En dynamisk förskjutning hoppar över alla datum med ett null-värde och hittar det senaste datumet som innehåller data.

Om du vill säkerställa att Tableau Pulse inte ska hoppa över datum som innehåller data kan du använda en IF-sats i beräkningen som identifierar alla datum som har minst ett fält som inte är null, och tillämpar sedan funktionen ZN (noll om null) på dem.ZN-funktionen omvandlar null-värden till värdet noll, vilket innebär att de kan aggregeras med fälten som faktiskt innehåller data, och den dynamiska förskjutningen behandlar därefter det datumet som att det innehåller data.Mer information om de här funktionerna finns i [Nummerfunktioner (ZN)](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_number.htm#zn) och [Logiska funktioner (IF).](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_logical.htm#if)

### Ställa in minsta detaljnivå

Inställningen för minsta detaljnivå styr vilka tidsalternativ som är tillgängliga när användarna filtrerar mätvärden.På så sätt kan användare inte välja alternativ som saknar data.

1. För Minsta detaljnivå för tid väljer du en större detaljnivå om mindre enheter som dag eller vecka inte är meningsfulla baserat på dina data.

### Anpassa jämförelsen

1. För Tidsjämförelse > Primär väljer du Föregående period för att jämföra med föregående dag, vecka, månad, kvartal eller år eller så väljer du Föregående år för att jämföra med samma tidsintervall för ett år sedan.Den primära tidsjämförelsen visas i sammanfattningar och insikter samt på kortet med mätvärdesöversikten.
2. Om du inte vill att mätvärden ska visa en sekundär jämförelse väljer du Ingen för Tidsjämförelse > Sekundär.Den sekundära jämförelsen visas utöver den primära på ett mätvärdes sida för att utforska insikter.

#### Ställa in en anpassad dagsjämförelse

Med en anpassad dagsjämförelse kan du åsidosätta standardjämförelsen för mätvärden som har tidsintervallet ”I dag” eller ”I går”.En anpassad jämförelse kräver två fält i datakällan: den anpassade dagsjämförelsen och referensdatumet.Referensdatumet definierar vilka datum som visar en anpassad jämförelse, och den anpassade dagsjämförelsen tillhandahåller de alternativa datumen.Fälten för referensdatumet och den anpassade dagsjämförelsen måste tillhöra samma tabell i datakällan.

Använd den här inställningen om du vill jämföra händelser som inte infaller på samma datum varje år.Du kan till exempel jämföra Black Friday i år med Black Friday för ett år sedan.Utan en anpassad jämförelse visar ett mätvärde med data för den 28 november 2025 en jämförelse med den 28 november 2024.Med en anpassad jämförelse kan du ange den 29 november 2024 som dagsjämförelse för referensdatumet den 28 november 2025.På så sätt jämför Tableau Pulse försäljningsdata för samma händelse.

1. Välj ett datumfält för Anpassad dagsjämförelse.Det här fältet innehåller alternativa datum för dagsjämförelsen.
2. Välj ett datumfält som Referensdatum.Det här fältet avgör vilka datum som visar en anpassad jämförelse.Du kan återanvända tidsdimensionen från kärndefinitionen förutsatt att den tillhör samma datatabell som den anpassade dagsjämförelsen.

### Ställa in en anpassad kalender

Kalendern måste vara definierad i datakällan och alla kalenderfält måste komma från samma tabell.Mer information finns i [Krav på datakälla för mätvärdesdefinitioner](#ds-requirement-calendar).

1. Under Kalender väljer du Ange kalender.
2. Välj de fält i datakällan som definierar den anpassade kalendern.

- Dag under året (datatyp: nummer)
- Vecka under året (datatyp: nummer)
- Månad under året (datatyp: nummer)
- Månadsnamn (datatyp: sträng)
- Kvartal (datatyp: nummer)
- År (datatyp: nummer)
- Referensdatum (datatyp: datum)

4. Välj Använd.

## Konfigurera mål och tröskelvärden för datakällor

Det är valfritt att konfigurera mål eller tröskelvärden för datakällor.Mer information om hur du strukturerar din datakälla för mål och tröskelvärden finns i [Krav på datakälla för mätvärdesdefinitioner](#ds-requirement-goals).

Ett mål eller tröskelvärde för en datakälla använder ett fält från datakällan för att visa dynamiska mål- eller tröskelvärden för mätvärden.För mål visar Tableau Pulse ett mätvärdes förlopp mot målvärdet.Om insikten Tempo mot mål är aktiverad ser du också om mätvärdet förväntas nå målet i slutet av perioden.För tröskelvärden visar Tableau Pulse hur långt mätvärdet är från tröskelvärdet.

Mål eller tröskelvärden för datakällor visas för alla mätvärden baserat på en definition.Mål- eller tröskelvärdet filtreras av de filter som tillämpas för ett mätvärde om data finns för den detaljnivån.Om det inte finns några data för specifika värden eller dimensioner visar Tableau Pulse mål- eller tröskelvärdet för en högre detaljnivå som har data.Mål- eller tröskelvärdet på högre nivå kanske inte är relevant för det filtrerade mätvärdet, så se till att din datakälla har data med lämplig detaljnivå.

1. Välj Typ i steget Mål och tröskelvärde.Du kan konfigurera antingen ett mål eller ett tröskelvärde, men inte båda.
2. För Mätvärde väljer du det fält i datakällan som ska användas för tröskelvärdet.
3. Mål och tröskelvärden för datakällor ärver definitionsfiltren från kärndefinitionen, såvida inte filtren ställdes in i den avancerade redigeraren.Om definitionsfiltren inte har ärvts lägger du till eventuella relevanta filter.
4. För Aggregering väljer du hur datan ska aggregeras för tidsperioder som är större än målets.
5. För Tidsdimension väljer du det fält som ska användas för tidsserien.
6. För Minsta detaljnivå väljer du den detaljnivå som representeras av varje enskild rad i mätvärdet.Mätvärden med tidsintervall som är mindre än den här detaljnivån visar inte något mål eller tröskelvärde.
7. Om du anger ett tröskelvärde väljer du om det är ogynnsamt att ligga över eller under tröskelvärdet för Ogynnsamt intervall.Det ogynnsamma intervallet är rödtonat i mätvärdesdiagrammet.När det aggregerade mätvärdet går in i det här intervallet får följarna en varning.Mer information finns i [Få Tableau Pulse-aviseringar](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm).
8. Om du vill ändra etiketten för målet eller tröskelvärdet anger du ett namn under Etikett för anpassat mål.Den anpassade etiketten visas i målförloppsindikatorn, i diagrammet och i insikter.

### Avancerade mål och tröskelvärden

Konfigurera ett mål eller tröskelvärde för en datakälla som använder beräknade fält genom att skapa ett avancerat mål eller tröskelvärde.Med redigeraren för avancerad analys kan du använda den välbekanta Tableau-miljön för att skapa beräkningar som definierar ditt mål eller tröskelvärde.

Med redigeraren för avancerad analys kan du skriva beräkningar med hjälp av fält från datakällan, eller skriva beräkningar som definierar statiska numeriska värden för mål eller tröskelvärden.De här statiska värdena visas för alla mätvärden baserat på definitionen.Om du definierar statiska värden kan du använda logiska funktioner för att definiera hur värdena motsvarar olika villkor.Använd till exempel if-satser för att definiera mål eller tröskelvärden som visas för specifika filtervärden.Mer information om hur du skriver logiska beräkningar finns i [Logiska funktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_logical.htm).

### Manuella åsidosättanden av mål och tröskelvärden

Ett manuellt mål eller tröskelvärde är ett enskilt nummer som alla med behörighet kan ställa in för ett individuellt mätvärde.Om någon ställer in ett manuellt mål eller tröskelvärde för ett mätvärde åsidosätter det värdet eventuella mål eller tröskelvärden för datakällan.Om det manuella åsidosättandet tas bort visas målet eller tröskelvärdet för datakällan igen.Mer information om manuella mål finns i [Sätta manuella mål och tröskelvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_goals.htm).

## Konfigurera insikter

På fliken Insikter är fälten under Insiktsdimensioner samma fält som du lade till som justerbara mätvärdesfilter.Tableau Pulse använder dessa dimensioner vid övervakning av data för att få fram relevanta insikter, som visas i förhandsgranskningen av insikter.

### Lägga till dimensionslänkar

En mätvärdessida visar ett fördelningsdiagram för varje insiktsdimension.Dimensionslänkarna som du lägger till visas i det här fördelningsdiagrammet samt i stapeldiagrammen för mätvärdesinsikter.Viewer-användare kan utforska dimensionslänkar genom att klicka på staplarna i diagrammet.

1. Under Dimensionslänkar väljer du Lägg till länk.
2. Som Dimension väljer du den dimension som du vill lägga till länken i.Du kan bara välja dimensioner som du har lagt till som justerbara mätvärdesfilter i steget Kärndefinition.Anledningen till detta är att insiktsdimensionerna för mätvärden beror på de justerbara mätvärdesfiltren.
3. Som Text anger du den etikett som ska visas i diagrammet för den här länken.Den här texten är densamma för alla dimensionsmedlemmar, så välj en etikett som passar alla medlemmar.
4. Som Länk anger du en URL som börjar på `https://`.Du kan infoga upp till tre dimensioner som variabler i den här URL:en för att göra länken dynamisk.
5. Välj Använd för att lägga till länken.Du kan lägga till upp till 20 dimensionslänkar.

### Ställa in attityd

1. För Att värdet går upp är väljer du om ändringen är neutral, gynnsam eller ogynnsam.Det här alternativet styr färgen för ändringsvärdet: blått för neutralt, grönt för gynnsamt och rött för ogynnsamt.Det påverkar också språket som används i insikter som refererar till ändringen.

### Aktivera eller inaktivera insiktstyper

Du kan välja vilka insikter som ska visas för mätvärden genom att aktivera eller inaktivera dem.En översikt över insiktstyper och insiktsplattformen finns i [Insiktsplattformen och insiktstyperna i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_insights_platform_insight_types.htm).

1. Under Insiktstyper väljer du Aktivera eller … och sedan Stäng av för att justera de typer av insikter som visas.Håll muspekaren över infoikonen för en beskrivning av vardera typ.

#### Korrelerade mätvärden

När den här insikten är aktiverad måste du välja upp till fem mätvärdesdefinitioner som kan övervägas för korrelation med det mätvärde du definierar.Insikten för korrelerade mätvärden visas bara för ett mätvärde som angetts som en korrelationskandidat om korrelationskoefficienten mellan två mätvärden är minst 0,7.Dessutom måste korrelationen finnas i den period som mätvärdet omfattar eller som du frågar om, om det gäller Tableau Agent i Pulse.

1. Välj Lägg till kandidater.
2. I dialogrutan Hantera korrelationskandidater väljer du de mätvärdesdefinitioner som du vill att Tableau Pulse ska hålla koll på för korrelationer.Försök att välja mätvärdesdefinitioner av intresse som inte redan har ett uppenbart orsakssamband.
3. Välj Använd när du är klar.

#### Utstickare på postnivå

När den här insikten aktiveras måste den konfigureras ytterligare.

1. För Postidentifierare väljer du ett fält i dina data som har ett unikt värde för varje post, till exempel order-ID.
2. För Postidentifierarnamn (valfritt) väljer du ett fält i dina data som har ett namn som motsvarar postidentifieraren, till exempel Ordernamn.
3. För Singular och Plural (valfritt) lägger du till namn för posterna så som de ska visas i insiktstext, till exempel Order.

## Konfigurera styrning

Styrningsinställningarna för en mätvärdesdefinition är valfria.

### Certifiera definitionen

Mätvärden som bygger på certifierade definitioner har ett märke som visar att de är tillförlitliga och rekommenderade.Certifiera ett mätvärde för att tala om för andra att de kan känna sig trygga med att använda dessa data för att fatta affärsbeslut.

1. Under Godkännande aktiverar du reglaget Certifierad definition.

För att certifiera en mätvärdesdefinition måste du ha behörigheten Skapa mätvärdesdefinitioner för den datakälla som definitionen är kopplad till.Att certifiera en mätvärdesdefinition skiljer sig från att certifiera en datakälla, och certifieringen för en datakälla visas inte på mätvärdena.Du kan läsa mer om certifierade datakällor i [Använda certifiering för att hjälpa användarna att hitta betrodda data](https://help.tableau.com/current/online/sv-se/datasource_certified.htm).

### Begränsa redigering för definitioner och manuella mål och tröskelvärden

Som standard kan alla användare med rätt platsroll redigera eller ta bort en mätvärdesdefinition.Alla användare kan ange, redigera eller ta bort manuella mål eller tröskelvärden för mätvärdena som baseras på den definitionen.Du kan begränsa dessa åtgärder till specifika användare och grupper.Tableau-administratörer har alltid behörighet att redigera eftersom deras platsroll ger dem åtkomst.

Användare med platsrollen Creator, Site Administrator Explorer eller Explorer (kan publicera) kan redigera mätvärdesdefinitioner.Om du ger en Viewer-användare behörighet att redigera en definition kommer den användaren ändå inte att kunna redigera definitionen, eftersom platsrollen inte tillåter det.Behörigheten att redigera manuella mål och tröskelvärden begränsas inte av platsrollen.

1. Välj Vem som helst kan redigera under Redigera definition eller Redigera manuella mål och tröskelvärden.
2. Använd reglaget Begränsa redigering.
3. Ange användare och grupper som ska läggas till som redaktörer.
4. Välj Lägg till.
5. Stäng dialogrutan Hantera redigerare.

### Spara mätvärdesdefinitionen

1. Kontrollera att förhandsgranskningen av mätvärden och insikter ser ut som förväntat och välj sedan Spara definition.

Tableau Pulse skapar definitionen tillsammans med det initiala mätvärdet, som inte har några justerbara mätvärdesfilter tillämpade.Du hittar definitionen under fliken Bläddra bland mätvärden på Tableau Pulse-startsidan.

## Skapa mätvärden

När du har skapat definitionen skickas du till det initiala mätvärdet för den definitionen.Den här sidan är insiktssidan för det mätvärdet.På den kan du se insikter baserade på dimensioner som du väljer, och du kan skapa fler mätvärden genom att justera filter.

1. Välj Filtrera för ett mätvärde för din definition.Filteretiketterna blir interaktiva.
2. Tryck på knapparna för att ändra tids- och filteralternativ.
3. Välj bockknappen.Om det inte finns ett mätvärde med den kombinationen av filter ännu, skapar Tableau Pulse ett.

Om du vill veta hur tittarna interagerar med dessa mätvärden, se [Utforska mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm).

### Varför är diagrammet för ett mätvärde ofullständigt?

När du skapar mätvärden med olika tidsperioder kan det avslöja problem i dina data.Om data saknas för den tidsperiod som diagrammet omfattar kan mätvärdet eller det förväntade intervallet visas som ofullständigt.

#### Mätvärdet är ofullständigt eller saknas

Om mätvärdet är ofullständigt kan det tyda på att det finns problem med dina data, med det kan också vara en normal konsekvens av den tidsperiod som diagrammet täcker.I början av perioden för ett mätvärde för Period hittills visar diagrammet bara en enda datapunkt.Om du i stället vill visa data för de senaste 7, 30 eller 90 dagarna filtrerar du för att visa ett rullande tidsfönster.Om det inte finns några data för den aktuella perioden, men data finns för tidigare perioder, så kan det vara så att datakällan som mätvärdet är anslutet till uppdateras med en fördröjning.Du kan ange en datumförskjutning för att ta hänsyn till den här fördröjningen.

#### Det förväntade intervallet är ofullständigt

Det förväntade intervallet visas för punkter i diagrammet som innehåller data.I icke-kumulativa diagram saknas både mätvärde och förväntat intervall för punkter som inte har data.För mätvärden som visar en löpande totalsumma, förutsatt att det finns data för minst två punkter under perioden, visar diagrammet en kumulativ linje för mätvärdet, men punkterna som saknar data har inget förväntat intervall.

För mätvärden med tidsintervallet Kvartal hittills kan kvartalet börja mitt i en vecka.Om den första veckan i kvartalet är en ofullständig vecka visas inget förväntat intervall för den veckan.

## Hantera följare

Information om hur du lägger till och tar bort följare från mätvärden finns i [Följa mätvärden och hantera följare i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_manage_followers.htm).

## Redigera en mätvärdesdefinition

Om datakällan ändras och mätvärdena som är baserade på den bryts, redigerar du mätvärdesdefinitionen för att ta hänsyn till dessa ändringar.Alla ändringar du gör i definitionen påverkar alla mätvärden baserade på den.

1. Öppna ett mätvärde för definitionen du vill redigera.
2. I Åtgärdsmenyn väljer du Redigera definition.
    
    ![Knappen Redigera definition](/tableau/current/sv-se/online/sv-se/Img/pulse_edit_definition.png)

### Hur redigering av en definition påverkar mätvärden och mål

När du redigerar en definition kan dina ändringar påverka mätvärdena baserade på definitionen och målen baserade på dessa mätvärden.

<table class="table--plain"><tbody><tr><th>Ändrat fält</th><th>Berörd funktion</th><th>Inverkan</th></tr><tr><td>Definitionsfilter, justerbara mätvärdesfilter</td><td>Mätvärden</td><td>Om du tar bort ett justerbart mätvärdesfilter eller lägger till ett definitionsfilter som exkluderar värdet som används i ett mätvärdesfilter, kommer mätvärden som använder det filtret inte att tas bort.Befintliga följare av ett berört mätvärde kan justera filtret och lägga till andra följare.Användare som inte redan är följare kan dock inte följa det mätvärdet på egen hand.<p>Om du vill att användare inte längre ska kunna se mätvärden som är baserade på eliminerade filter, tar du bort följare från dessa mätvärden.Alternativt, om du vill bli av med alla mätvärden för en definition, tar du bort definitionen.</p></td></tr></tbody></table>

## Klona en mätvärdesdefinition

Om du behöver skapa flera liknande mätvärdesdefinitioner kan du klona en befintlig definition.När du klonar en mätvärdesdefinition kopieras hela konfigurationen från den ursprungliga definitionen, med undantag för styrningssteget.Eftersom du inte kan ha två identiska mätvärdesdefinitioner i Tableau Pulse måste du anpassa den klonade definitionen innan du kan spara den.

1. Välj Klona definition på en sida för en mätvärdesdefinition.Du kan också välja Klona definition i åtgärdsmenyn (⋯) på sidan för utforskning av insikter för ett mätvärde.
2. I steget Kärndefinition för den klonade definitionen ändrar du minst en av inställningarna för mätvärden, aggregeringar, tidsdimensioner och justerbara mätvärdesfilter.
3. Granska de andra stegen och gör eventuella nödvändiga justeringar där.
4. Välj Spara.En klonad definition blir inte beständig förrän du sparat den.

## Ta bort en mätvärdesdefinition

Om du tar bort en mätvärdesdefinition raderas också alla mätvärden baserade på den.

1. På startsidan i Tableau Pulse väljer du fliken Bläddra bland mätvärden.
2. På den mätvärdesdefinition som du vill ta bort väljer du åtgärdsmenyn (…) och sedan Ta bort.

## Lägga till mätvärden på instrumentpaneler och skapa mätvärden från instrumentpaneler

Mer information om instrumentpanelsobjektet för Pulse-mätvärden och rekommendationer för mätvärden baserade på instrumentpanelsdata finns i [Arbeta med Tableau Pulse-mätvärden och instrumentpaneler](https://help.tableau.com/current/online/sv-se/pulse_dashboard.htm).

## Bädda in mätvärden

Du kan använda inbäddnings-API för att bädda in Tableau Pulse-mätvärden på webbsidor.Mer information finns i [Bädda in Tableau Pulse](https://help.tableau.com/current/api/embedding_api/sv-se/docs/embedding_api_pulse.html).