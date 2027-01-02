---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39e6202c0ebd6ed94968226d6a5b2d6a0c7f34c172c1e48b08ff9b66985a764b
title: "Konfigurera inställningar för Tableau-databerättelser: Analys"
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_stories_analytics.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_stories_analytics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c3646d2243407c702acbd2023d61c587436a864f4b07ba8f507c9bee0561c430
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Konfigurera inställningar för Tableau-databerättelser: Analys

**Viktiga ändringar för Tableau Databerättelser**

Tableau Databerättelser fasades ut i Tableau Desktop, Tableau Cloud och Tableau Server i januari 2025 (2025.1). Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau Pulse powered by Tableau AI is Reimagining the Data Experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-ai) (på engelska).

I Tableau-databerättelsen kan du välja vilken analys du vill skriva om och när dessa analyser skrivs om. Olika typer av analyser är tillgängliga beroende på berättelsetypen och på hur många dimensioner och mätvärden berättelsen har. Analyser för berättelser av punktdiagramstyp stöds dock inte för tillfället. Mer information finns i [Välja rätt berättelsetyp för en databerättelse i Tableau Desktop](https://help.tableau.com/current/public/desktop/sv-se/data_stories_story_types.htm).

## Konfigurera analyser för din berättelse

1. [Lägg till en Tableau-databerättelse till en instrumentpanel](https://help.tableau.com/current/public/desktop/sv-se/data_stories_create.htm).
2. Från instrumentpanelen klickar du på ikonen Inställningar i det övre vänstra hörnet av Databerättelse\-objektet.
3. Klicka på fliken Analys i dialogrutan Databerättelse.
4. Klicka på reglagen för att aktivera olika typer av analyser.
5. För Segment och Trendlinje expanderar du Inställningar för att ange tröskelvärden för att utföra dessa analyser.
6. Klicka på Spara.

## Förstå olika typer av analyser

### Korrelation

Använd Korrelation för att identifiera sanna statistiska korrelationer mellan två serier. Om du har fler än två serier analyseras alla kombinationer för korrelationer. Du kan till exempel aktivera Korrelation för att identifiera när två produkter ofta köps tillsammans.

### Klustring

Använd Klustring för att identifiera distinkta grupper av datapunkter (kluster) med en enda statistisk analys. Du kan till exempel aktivera Klustring för att identifiera när en produkt är mycket populär i en specifik geografisk region.

### Fördelning

Använd Distribution för att rangordna datapunkter i förhållande till varandra med hjälp av icke-statistiska observationer, som medelvärde, median, skevhet osv. Du kan till exempel aktivera Distribution för att identifiera vilken produkt som har högst vinstkvot.

### Segment

Använd Segment för att framhäva anmärkningsvärda ändringar av datapunkter inom en serie. Ställ först in den minsta procentuella förändringen som du vill att det ska skrivas om i ett segment. Det skrivs inte om ändringar som faller under det angivna tröskelvärdet. Om du till exempel ställer in segmentströskeln för ändringar som är större än 60 %, så skriver inte berättelsen om dalar i en tidsserie som har en minskning med 30 %.

När du har ställt in tröskelvärdet väljer du om du vill Tillämpa formatering och ställer in den minsta procentandelen av ändringar som du vill formatera.

### Trendlinje

Använd Trendlinje för att beräkna en linjär linje som passar och identifiera data som faller inom en definierad procentandel av konfidens. Data som har hög variabilitet har en lägre konfidensnivå än data som är mer konsekvent, och den konfidensnivån påverkar om det skrivs om trendlinjer. Du kan använda trendlinjer för berättelser som har en dimension och ett mätvärde, eller så kan du använda trendlinjer när du går nedåt i detaljnivån. Mer information om hur du går nedåt i detaljnivån finns i [Konfigurera inställningar för Tableau-databerättelse: Berättelse](https://help.tableau.com/current/public/desktop/sv-se/data_stories_narrative.htm).

Ange minsta procentandel av konfidens för din trendlinje. Om du ställer in tröskelvärdet på 95 %, men en trendlinje kan dras med 90 % konfidens, så skriver berättelsen inte om trendlinjer. När du har ställt in tröskelvärdet väljer du om du vill tillämpa formatering. Ställ sedan in den minsta procentandel av förändringar som du vill ska formateras.

Tableau-databerättelser om trendlinjer kommunicerar den absoluta förändringen under en period. Berättelsen som skrivs om trendlinjen varierar beroende på nivån av utförlighet du anger för berättelsen. Om berättelsen använder hög utförlighet, så skriver berättelsen om R-kvadratvärdet, vilket är ett statistiskt koncept som kvantifierar hur väl data passar trendlinjen. Mer information om utförlighetsinställningar finns i [Konfigurera inställningar för Tableau-databerättelse: Berättelse](https://help.tableau.com/current/public/desktop/sv-se/data_stories_narrative.htm).

I inställningarna för trendlinje kan du också välja hur många perioder in i framtiden som du vill att berättelsen ska skriva förutsägelser för. När du använder förutsägelser använder berättelsen lutningen och skärningen av trendlinjen för att beräkna förutsedda värden för framtida perioder. Förutsägelsens konfidens lägger till övre och nedre gränser för konfidensintervallet du anger för trendlinjer. Du kan använda förutsägelser när berättelsen har minst 30 datapunkter som är linjära.

### Volatilitet

Använd Volatilitet för att analysera standardavvikelser över tid. Använd till exempel Volatilitet när du vill att berättelsen ska skriva om värden som faller utanför det genomsnittliga dataintervallet.

## Visa hur analyser används för att generera berättelser

Vid det här laget kanske du undrar hur analysen för olika berättelsetyper fungerar. Låt oss ta en titt på ett exempel för varje berättelsetyp och analysera varje mening i berättelsen.

### Förstå analyser för diskreta berättelser

Eftersom kontinuerliga berättelser mäter trender över tid skriver Databerättelser om prestanda, framsteg, medelvärden, totaler, sviter, volatilitet, segment och förutsägelser.

Följande exempel på en kontinuerlig berättelse handlar om försäljning per månad:

![En exempelberättelse med textinsikter om försäljning per månad. Texten i den här bilden är transkriberad i följande tabell.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_stories_continuous_analytics.png)

<table style="border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Exempelberättelse</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Berättelseuppdelning</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Den genomsnittliga försäljningen var <b>47 858 USD</b> under alla <b>48</b> månader.</li><li>Det lägsta värdet var <b>4&nbsp;520&nbsp;USD</b> (februari 2014) och det högsta värdet var <b>118&nbsp;448 USD</b> (november 2017).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De två första meningarna använder medelvärdes- och intervallfunktioner för att skriva om medel-, max- och minimivärden under perioden du analyserar.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Försäljningen ökade med <b>489 %</b> under loppet av serien, men slutade med en nedåtgående trend som minskade under den sista månaden.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den tredje meningen handlar om det övergripande resultatet av åtgärden under perioden. En mening kan till exempel handla om huruvida försäljningen ökade, minskade eller trendade annorlunda under en viss period.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Den största enskilda ökningen på procentuell basis inträffade i mars 2014 (<b>+1 132 %</b>). Den största enskilda ökningen på absolut basis inträffade dock i september 2014 (<b>+53 868 USD</b>).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den fjärde meningen använder framstegsanalys. Denna mening skriver om den största ökningen och minskningen baserat på måttet under perioden med både procentuell och absolut basis.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Av de <b>tre</b> serierna var det starkaste sambandet mellan Företag och Hemmakontor, som hade en måttlig positiv korrelation, vilket tyder på att när den ena (Företag) ökar, gör den andra (Hemmakontor) i allmänhet det också, eller vice versa.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Denna mening är en <b>korrelationsinsikt</b>. Denna typ av analytisk insikt skriver om anmärkningsvärda korrelationer mellan olika serier i data.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Försäljningen upplevde cyklikalitet och upprepade varje cykel ungefär var <b>tolfte</b> månad. Det fanns också ett mönster av mindre cykler som upprepades ungefär var <b>tredje</b> månad.</li><li>Försäljningen hade en <b>betydande positiv topp mellan oktober 2014 (31 453 USD) och februari 2015 (11&nbsp;951 USD), och steg till 78 629 USD i november 2014</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den här meningen är en <b>segmentinsikt</b>. Denna typ av analytisk insikt skriver om anmärkningsvärda ökningar och minskningar över tid.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Den <b>övergripande linjära trenden för serien steg till 902 USD per månad</b> för en absolut förändring <b>på 42&nbsp;394 USD</b> under seriens gång. Om denna trend fortsatte under den kommande månaden <b>förutspås försäljningen bli cirka 69 958 USD</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Den här meningen är en <b>trendlinjeinsikt</b>. Denna typ av insikt skriver om hur väl trender passar data med en viss procentandel av konfidens, och med trendlinjer kan du göra förutsägelser baserade på historiska trender.</td></tr></tbody></table>

### Förstå analyser för diskreta berättelser

Eftersom diskreta berättelser låter dig jämföra värden och förstå fördelningen av data skriver berättelsen om fördelning, medelvärden, totaler och grupperingar eller kluster över data.

Följande exempel på en diskret berättelse handlar om försäljning per produkt:

![En exempelberättelse med textinsikter om försäljning per produkt. Texten i den här bilden är transkriberad i följande tabell.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_stories_discrete_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Exempelberättelse</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Berättelseuppdelning</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Den totala försäljningen är <b>2,3 miljoner USD</b> för alla <b>17</b> produkter.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den första meningen beräknar det totala värdet av måttet.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Försäljningen på <b>2,3 miljoner USD</b> drevs av <u>Telefoner</u> med <b>330&nbsp;007 USD</b>, <u>stolar</u> med <b>328&nbsp;449 USD</b> och <u>Lagring</u> med <b>223&nbsp;844 USD</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den andra meningen skriver om dimensionsdrivkrafterna. I det här exemplet är dimensionsdrivkrafterna de produkter som bidrog mest till den totala försäljningen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Fördelningen är positivt skev eftersom genomsnittet på<b> 135&nbsp;129 USD</b> är större än medianen på<b> 114&nbsp;880 USD</b>.</li><li>Försäljningen är relativt koncentrerad med <b>78&nbsp;%</b> av totalen representerad av <b>8</b> av de <b>17</b> produkterna (<b>47&nbsp;%</b>).</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den tredje och fjärde meningen analyserar fördelningen av data. Detta analyserar medelvärden, medianer, koncentration av data (om någon sådan finns) och hur data är skeva. Detta hjälper till att identifiera hur balanserade dessa grupperade variabler är jämfört med varandra.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>De <b>två</b> bästa produkterna står sammanlagt för över en fjärdedel (<b>29&nbsp;%</b>) av den totala försäljningen.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den här meningen använder <span class="uicontrol">klustring</span> för att skriva om åtgärder som kan grupperas. Detta hjälper till att identifiera om det finns distinkta grupper som sticker ut i data.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li><u>Telefoner</u> (<b>330 007 USD</b>) är mer än två gånger större än genomsnittet för de <b>17</b> produkterna.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Den sista meningen skriver om anmärkningsvärda utstickare.</td></tr></tbody></table>

### Förstå analyser för punktdiagramsberättelser

Punktdiagramsberättelser används bäst för att förstå sambandet mellan två mätvärden, och av den anledningen kräver punktdiagramsberättelser 2–3 mätvärden. Punktdiagramsanalysen skriver om sambandet (regression) mellan två mätvärden, och den skriver om grupper (kluster) inom data, om sådana finns.

Följande exempel på en punktdiagramsberättelse handlar om vinst och försäljning över en dimension:

![En exempelberättelse med textinsikter om vinst och försäljning. Texten i den här bilden är transkriberad i följande tabell.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_stories_scatter_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Exempelberättelse</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Berättelseuppdelning</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>I takt med att kvantiteten ökade och vinsten ökade, ökade försäljningen baserat på de uppgifter som lämnats. Närmare bestämt, när kvantiteten ökade med <b>1</b> ökade försäljningen med<b> 49,55 USD</b>, och när vinsten ökade med <b>1,00 USD</b> ökade försäljningen med<b> 1,20 USD</b>.</li><li>Få kunder avvek från detta allmänna förhållande, vilket tyder på bra överensstämmande.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">De två första meningarna drivs av regressionsanalys. Regression visar hur ett mätvärde påverkar ett annat. Lägg märke till att i den första meningen har berättelsen identifierat ett samband mellan vinst och försäljning.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>Vid sortering i grupper med liknande vinst, kvantitet och försäljningsvärde sticker en distinkt grupp ut. Det fanns <b>651</b> kunder som hade vinstvärden mellan <b>-6 626</b> och <b>1 488 USD</b>, en kvantitet mellan <b>2</b> och <b>122</b> och försäljning mellan <b>4,83</b> och <b>5 690 USD</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den tredje meningen härrör från klustring. Klusteranalys försöker identifiera viktiga grupper eller kluster över alla variabler i data.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><u>Tamara Chand</u>, <u>Raymond Buch</u>och <u>Sanjit Chand</u>var, bland andra, utstickare med höga vinst- och försäljningsvärden. Sean Miller stack ut med låg vinst och högt försäljningsvärde.</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den fjärde meningen är skriven om utstickare – värden som ligger betydligt över eller under genomsnittet.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Minsta vinstvärde är <b>-6 626 USD</b> (<u>Cindy Stewart</u>) och det högsta värdet är <b>8&nbsp;981 USD</b> (<u>Tamara Chand</u>), en skillnad på <b>15&nbsp;608 USD</b>. Den genomsnittliga vinsten per kund är <b>361 USD</b> och medianen är <b>228 USD</b>.</li><li>Minsta kvantitetsvärde är <b>2</b> (<u>Anthony O'Donnell</u>) och maxvärdet är <b>150</b> (<u>Jonathan Doherty</u>), en skillnad på <b>148</b>. Den genomsnittliga kvantiteten per kund är <b>47,76</b> och medianen är <b>44</b>.</li><li>Fördelningen av försäljningen sträcker sig från <b>4,83 USD</b> (<u>Thais Sissman</u>) till <b>25 043 USD</b> (<u>Sean Miller</u>), en skillnad på <b>25 038 USD</b>. Den genomsnittliga försäljningen per kund är <b>2 897 USD</b> och medianen är <b>2 256 USD</b>.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">De återstående meningarna för punktdiagramsberättelser använder intervalls- och genomsnittsanalys för att skriva insikter.</td></tr></tbody></table>

### Förstå analyser för procent av hela berättelser

Procent av hela berättelsetyper är bäst för att förstå vilken del av en helhet en dimension eller ett mätvärde representerar.

Följande exempel på en procentandel av hela berättelsen handlar om försäljning per segment:

![En exempelberättelse med textinsikter om försäljning per segment. Texten i den här bilden är transkriberad i följande tabell.](/tableau/current/sv-se/public/desktop/sv-se/Img/data_stories_pie_analytics.png)

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 50%;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Exempelberättelse</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Berättelseuppdelning</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>Total SUM(Försäljning) är 2,3 miljoner för alla tre enheter.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den första meningen beräknar det totala värdet av måttet.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li><p>SUM(Försäljning) på 2,3 miljoner drevs av Kund med 1,2 miljoner, Företag med 706 146 och Hemmakontor med 429 653.</p></li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Den andra meningen skriver om drivkrafter. I det här exemplet är drivkrafterna segment som bidrog mest till den totala försäljningen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><ul><li>Minsta värdet är 429 653 (Hemmakontor) och maxvärdet är 1,2 miljoner (Kund), en skillnad på 731 748, i genomsnitt 765 734.</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Den sista meningen analyserar fördelningen av data.</td></tr></tbody></table>