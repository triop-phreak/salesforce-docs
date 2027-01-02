---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77e2945b8e3c0717a5a79c2e5fd240794e829907a7b0b15450d25c848f4d33d6
title: Bearbeta med och Datapartitionering i prediktiv modellering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/predictions_compute_using.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/predictions_compute_using.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1438304f1a58f54ae82cdc5daa47e78164a8f08bb4b7bcb06aa54e35598d932d
description: Understand Compute Using and data partitioning in predictive modeling functions.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Bearbeta med och Datapartitionering i prediktiv modellering

Du gör prognoser från data genom att inkludera [funktioner för prediktiv modellering](https://help.tableau.com/current/pro/desktop/sv-se/predictions_overview.htm), MODEL\_QUANTILE eller MODEL\_PERCENTILE, i en tabellberäkning.

Kom ihåg att alla tabellberäkningar måste ha en riktning för Bearbeta med angiven. En översikt över hur olika adresserings- och partitioneringsdimensioner kan påverka resultaten finns i [Omvandla värden med tabellberäkningar](https://help.tableau.com/current/public/desktop/sv-se/calculations_tablecalculations.htm).

![snabbmeny över Beräkna med](/tableau/current/sv-se/public/desktop/sv-se/Img/predict-compute1.png)

**Obs!** När du lägger tabellberäkning måste du använda alla dimensioner i detaljnivån antingen för partitionering (omfattning) eller adressering (riktning). De dimensioner som definierar hur beräkningen ska grupperas (omfattningen av data som den utförs på) kallas för partitioneringsfält. Tabellberäkningen utförs separat inom respektive partition. De återstående dimensionerna, på vilka tabellberäkningen utförs, kallas för adressringsfält och bestämmer beräkningsriktningen. Mer information finns i [Grundläggande information: Adressering och partitionering](https://help.tableau.com/current/pro/desktop/sv-se/calculations_tablecalculations.htm#the-basics-addressing-and-partitioning).

I funktioner för prediktiv modellering används alternativet Beräkna med för att partitionera (omfatta) den datauppsättning som ska användas för att skapa den prediktiva modellen.

Funktioner för prediktiv modellering har _inte_ ett adresseringskoncept (riktning), då modellen returnerar ett distinkt resultat för varje markering utifrån de valda prediktorerna. Med andra ord är funktioner för preditktiv modellering inte sekventiella, till skillnad från Löpande totalsumma, där adresseringsdimensionen fastställer ordningen i vilken fälten läggs till och resultaten returneras. De beräknar resultat med hjälp av en modell från de data som definierats av funktionens mål och prediktorer, till den detaljnivå som har angetts av visualiseringen. Inom dessa data finns det inte något sekvenskoncept, såvida inte en prediktor, som till exempel en datumdimension, används.

Vidare används alltid detaljnivån i visualiseringen vid definitionen av vilka data som ska användas för att skapa modellen. Alla tabellberäkningar ligger på samma detaljnivå som själva visualiseringen, och funktioner för prediktiva modeller är inget undantag.

## Rekommendationer för funktioner för prediktiva modeller

Vi rekommenderar att du väljer en specifik dimension att partitionera på när du använder funktioner för prediktiva modeller. Eftersom du kan ha flera prognosberäkningar i en visualisering eller instrumentpanel säkerställer valet av en specifik partitioneringsdimension att du skapar modeller med samma underliggande datauppsättning för varje enskild funktion, och att du därmed jämför resultat från lika modeller.

När du arbetar med funktioner för prediktiva modeller i Tableau är det viktigt att du säkerställer att du är konsekvent över olika instansieringar, både i olika iterationer av modellen (t.ex. när du väljer olika prediktorer) och i olika visualiseringar. Genom att använda riktningsalternativet Bearbeta med öppnar du upp möjligheten att en liten ändring i visualiserade data har en betydande inverkan på data som används för att skapa modellen. Därmed påverkas även giltigheten och konsekvensen hos data i olika visualiseringar.

### Välja dimensioner

I följande exempel används datakällan **Urval - Superstore** som ingår i Tableau Desktop.

När du väljer en dimension får du inte glömma att Tableau skapar en prediktiv modell _över_ den dimensionen. Det innebär att om du väljer Orderdatum som partitioneringsdimension använder Tableau data _inom_ någon annan upprättad partition, men _längs med_ värden för Orderdatum.

På bilden nedan visas data som används för att skapa modellen som framhävs i gult och modellutdata som framhävs i orange. Eftersom det inte finns några prediktorer är alla svar i det här fallet identiska inom en given underkategori. Du får mer meningsfulla resultat om du väljer optimala prediktorer. Mer information om optimala prediktorer finns i [Att välja prediktorer](https://help.tableau.com/current/public/desktop/sv-se/predictions_choosing_predictors.htm).

![tabell som visas identiska resultat](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute1.png)

På liknande skulle Tableau använda data _inom_ en given månad men _längs med_ flera underkategorier, enligt nedan, om underkategori hade valts som en partitioneringsdimension. Om data delas upp ytterligare i rutor skulle rutornas gränser respekteras när en modell skapas.

![tabell som visar identiska resultat för varje underkategori](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute2.png)

## En anmärkning om partitionering

Observera att partitionering av data har betydande visuella effekter på de data som används för att skapa en modell och generera prognoser. Om du lägger till en högre detaljnivå (till exempel både Län och Stad på en enda hylla) partitioneras dina data efter den högre detaljnivån. Detta är sant oavsett ordning på fälten som placeras på hyllan. Till exempel returnerar dessa identiska prognoser:

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/pmf_compute3.png" alt="Fältet Stad och fältet Län på hyllan Rader"></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/pmf_compute4.png" alt="Fältet Län och fältet Stad på hyllan Rader"></td></tr></tbody></table>

Om du lägger till ett fält som ändrar detaljnivån partitioneras data om det läggs till hyllar Rader eller hyllan Kolumner, eller till Färg, Storlek, Etikett, Detaljer eller Form på kortet Markeringar. Om du lägger till ett fält med en annan detaljnivå till Verktygstips _partitioneras_ inte dina data.

I exemplet nedan partitioneras modellen automatiskt efter Kategori eftersom fälten Kategori och Underkategori båda är på Rader. Prognosberäkningen beräknas över Underkategori inom gränserna för fältet på högre nivå, Kategori.

![tabell som visar identiska resultat för varje underkategori](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute2.png)

Detta har en inverkan på hur dina prediktorer tillämpas. Här följer ett exempel. I det här fallet har vi tre MODEL\_QUANTILE-tabellberäkningar:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Förutse_Försäljning_Stad</b></td><td><b>Förutse_Försäljning_Delstat</b></td><td><b>Förutse_Försäljning_Region</b></td></tr><tr><td><code>MODEL_QUANTILE(0.5,sum([Sales]),<br>ATTR([City]))</code></td><td><code>MODEL_QUANTILE(0.5,sum([Sales]),<br>ATTR([State]))</code></td><td><code>MODEL_QUANTILE(0.5,sum([Sales]),<br>ATTR([Region]))</code></td></tr></tbody></table>

För alla tre har vi valt Bearbeta med > Stad. Nu tittar vi på några städer i North Carolina:

![tabell som visar resultat efter Stad](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute5.png)

Observera att resultaten från alla tre beräkningarna är identiska inom en given delstat, trots att vi använder olika prediktorer.

Om vi tar bort Region från hyllan Rader händer ingenting med resultaten – de är fortfarande identiska inom en given delstat:

![tabell som visar samma resultat om Region tas bort](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute6.png)

Men om vi tar bort Län från hyllan Rader ser vi andra resultat för varje beräkning:

![tabell som visar olika resultat om Län tas bort](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute7.png)

### Vad händer?

I det första exemplet partitioneras städerna av Region och Län på hyllan Rader. Därför får modellerna för **Förutse\_Försäljning\_Stad**, **Förutse\_Försäljning\_Delstat** och **Förutse\_Försäljning\_Region** samma data och genererar samma prognoser.

Eftersom vi redan har partitionerat data visuellt inom Län och Region tillför ingen av prediktorerna något värde till modellen och har ingen inverkan på resultaten:

![tabell som visar prediktorer tillför inte värde till modellen](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute8.png)

När vi tar bort Region från hyllan Rader partitionerar vi fortfarande efter Län, så det finns ingen förändring i de data som används för att skapa modellen. Återigen, eftersom vi redan har partionerat data visuellt inom Län tillför ingen av prediktorerna något värde till modellen och har ingen inverkan på resultaten:

![tabell som visar prediktorer tillför inte värde till modellen](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute9.png)

Däremot när vi tar bort Län avpartitioneras data och vi ser olika prognoser för varje beräkning. Vi tar en närmare titt på vad som händer:

![tabell som visar olika prognoser när Län tas bort](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute7.png)

För **Förutse\_Försäljning\_Stad** använder vi [ATTR(\[Stad\])](https://kb.tableau.com/articles/howto/when-to-use-the-attribute-attr-function?lang=sv-se) som prediktor. Eftersom detta är på samma detaljnivå som visualiseringen tillförs inget värde och den ignoreras. Vi aggregerar Försäljning för alla städer, skickar dem till statistikmotorn och beräknar den förutsedda försäljningen. Eftersom inga andra prediktorer inkluderas ser vi samma resultat för varje stad. Om vi hade inkluderat ett eller flera mätvärden skulle resultaten variera.

![tabell som visar samma resultat för varje stad](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute10.png)

För **Förutse\_Försäljning\_Län** använder vi ATTR(\[Län\]) som prediktor. _Prediktorn_ partitionerar alla data för Stad efter Län. Vi förväntar oss att se identiska resultat _inom_ en delstat, men olika resultat för _varje_ delstat.

Men observera att det inte är vad vi får. Städerna Cary, Chapel Hill och Charlotte har alla identiska prognoser på 2 084 dollar. Burlington har dock en annan prognos på 9 366 dollar.

![tabell som visar att Burlington har ett annat resultat](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute12.png)

Det beror på att det finns en stad med namnet ”Burlington” i flera delstater (Iowa, North Carolina och Vermont). Därför får Län en \*, vilket innebär ”fler än ett värde”. Alla markeringar där Län får en \* utvärderas tillsammans, så om någon annan stad också finns i flera delstater skulle den också få en prognos på 9 366 dollar.

För **Förutse\_Försäljning\_Region** använder vi ATTR(\[Region\]) som prediktor. _Prediktorn_ partitionerar alla data för Stad efter Region. Vi förväntar oss att se identiska resultat _inom_ en region, men olika resultat för _varje_ region.

![tabell som visar att Region får samma resultat som Burlington](/tableau/current/sv-se/public/desktop/sv-se/Img/pmf_compute13.png)

Eftersom Burlington finns i flera regioner (centrala, östra och södra) får Region en \*. Burlingtons prognoser matchar endast de städer som också finns i flera regioner.

Som du ser är det väldigt viktigt att kontrollera att dimensionella prediktorer är korrekt justerade till både visualiseringens detaljnivå och partitioneringen. Om du delar upp visualiseringen ytterligare efter någon dimension kan det leda till oönskade effekter på prognosen.