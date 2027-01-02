---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06546a4daab8acad9695828363b1ddc3c9ce0af9fe6b250b03400c6920917167
title: Så här fungerar identifiering av fälttyper och namnoptimering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/data_clean_adm.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/data_clean_adm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19b47e3266cf950b3a16b73d54971debf91ed00e04d45c08975533d317e4608e
description: Understand how Tableau detects field types and improves field names automatically.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Så här fungerar identifiering av fälttyper och namnoptimering

Tableau använder en samling vanliga mönster för att upptäcka och omvandla dina data för att göra det lättare för dig att interagera med dessa. När du till exempel arbetar med fält i rutan Data tar Tableau data från datakällan, identifierar dess typ och delar in den i dimensioner och mätvärden.

> [!TIP]
> 
> **Obs!** Tableau utför aldrig ändringar i dina underliggande data.

Tableau kan också upptäcka fält som bör behandlas som dimensioner och rensa upp fältnamn genom att göra dem mer läsbara. Du ser dessa förbättringar endast när fältnamnen, som kommer från kolumnrubriker i datakällan, uppfyller de mönster eller villkor som beskrivs nedan.

## Nya fält som lagts till i underliggande data

Om du lägger till nya fält i dina underliggande data och sedan uppdaterar datakällan i Tableau kommer de nyligen tillagda fälten att behålla sina ursprungliga databasnamn. Om du vill att Tableau automatiskt ska byta namn på dessa fält måste du skapa en ny anslutning till samma datakälla.

Om du föredrar att behålla fälttyper och fältnamn från underliggande data, se avsnittet [Ångra ändringar som gjorts av Tableau](#Revert) längst ner i den här artikeln.

## Fält som behandlas som en dimension

Fältnamn som innehåller vissa nyckelord behandlas som dimensioner, även om värdena för dessa fält är numeriska.

### Nyckelordskod, nyckel och ID

Fältnamn som innehåller följande nyckelord och uppfyller de angivna villkoren behandlas som dimensioner istället för mätvärden.

**Villkor:**

- Innehåller sökordskod, ID eller nyckel.
- Nyckelord separeras antingen från annan text i fältnamnet med tecken som inte är bokstäver, alla i versaler, eller också är den första bokstaven i ett fältnamn som annars har kombinerade tecken en versal.
- Nyckelord finns i början eller slutet av fältnamnet, med inledande eller efterföljande tecken som inte är bokstäver. På kinesiska, japanska och koreanska måste nyckelordet finnas i slutet av fältnamnet.

| Språk | Nyckelord |
| --- | --- |
| Engelska (Storbritannien och USA) | Code, Id, Key |
| Kinesiska (förenklad) | 代码, ID, 键 |
| Kinesiska (traditionell) | 代碼, ID, 金鑰 |
| Nederländska | Code, ID, Sleutel |
| Franska (Kanada och Frankrike) | Code, ID, Clé |
| Tyska | Code, ID, Schlüssel |
| Italienska | Codice, ID, Chiave |
| Japanska | コード, ID, キー |
| Koreanska | 코드, ID, 키 |
| Portugisiska | Código, ID, Chave |
| Spanska | Código, ID, Clave |
| Svenska | Kod, ID, nyckel |
| Thai | รหัส, ID, คีย์ |

### Nyckelord Nummer, Num och Nbr

Fältnamn som slutar med Tal, Num eller Nbr behandlas som en dimension istället för mätvärden. Till exempel behandlas ”Postens nummer” som en dimension, medan ”Antalet poster” inte är det. Dessutom måste det koreanska fältnamnet vara fyra eller färre tecken långt.

| Språk | Nyckelord |
| --- | --- |
| Engelska (Storbritannien och USA) | Nummer, Num, Nbr |
| Kinesiska (förenklad) | 数字 |
| Kinesiska (traditionell) | 數字 |
| Nederländska | Nummer, nr. |
| Franska (Kanada och Frankrike) | Nombre |
| Tyska | Nr, Nummer |
| Italienska | Numero, N° |
| Japanska | 数値 |
| Koreanska | 숫자 |
| Portugisiska | Número |
| Spanska | Número |
| Svenska | Nummer |
| Thai | ตัวเลข |

### Nyckelord relaterade till datum

Fältnamn som innehåller nyckelord som känns igen som datumdelar behandlas som dimensioner. Dessa fältnamn kan bara innehålla ytterligare ett ord som inte är relaterat till datum för att kvalificeras. Till exempel behandlas ”räkenskapsår” som en dimension, medan ”räkenskapsårsuppgifter” inte gör det. Dessutom måste kinesiska fältnamn vara fyra eller färre tecken långa och får inte innehålla siffror. Japanska och koreanska fältnamn måste vara fyra eller färre tecken långa.

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 50%;"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Språk</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Nyckelord</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Engelska (Storbritannien och USA)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Year, Yr, Day, Day of Week, Week, Wk, Month, Quarter, Qtr, FY</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kinesiska (förenklad)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 周中某天, 周, 月, 季度, 会计年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kinesiska (traditionell)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 天, 週中某天, 週, 月, 季, 會計年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nederländska</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jaar, Jr, Dag, Dag Van De Week, Week, Wk, Maand, Kwartaal, Q</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Franska (Kanada och Frankrike)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Année, Jour, Jour de la Semaine, Semaine, Mois, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tyska</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Jahr, Tag, Wochentag, Woche, Monat, Quartal, GJ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Italienska</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Anno, Giorno, Giorno della Settimana, Settimana, Sett, Mese, Trimestre, Trim, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Japanska</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">年, 日, 曜日, 週, 月, 四半期, 年度</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Koreanska</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">년, 일, 요일, 주, 월, 분기, 회계 연도</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Portugisiska</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Ano, Dia, Dia da Semana, Semana, Mês, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Spanska</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Año, Día, Día de la Semana, Semana, Mes, Trimestre, AF</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Svenska</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">År, Dag, Veckodag, Vecka, Månad, Kvartal, Räkenskapsåret</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Thai</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ปี, วัน, วันของสัปดาห์, สัปดาห์, เดือน, ไตรมาส, FY</td></tr></tbody></table>

## Upprensning av fältnamn

Fältnamn som innehåller specifika tecken eller har versaler på ett visst sätt döps om. Fältvärden som innehåller hakparenteser konverteras automatiskt till parenteser.

### Fältnamn med understreck, mellanslag eller tabulatortecken

Icke-ledande och efterföljande understreck (\_) i fältnamn omvandlas till blanksteg ( ). Radmatning eller radmatningstecken i ett fältnamn tas bort. Fältnamn som innehåller inledande understreck förblir emellertid oförändrade. Dessutom tas inledande och efterföljande blanksteg i fältnamn bort. Den här typen av upprensning av fältnamn gäller endast för engelska, franska, tyska, portugisiska och spanska.

> **Exempel 1:** Fältnamnet ”Country\_Name” konverteras till ”Country Name”.  
> **Exempel 2:** Fältnamnet “\_Days\_On\_Market” konverteras till “\_Days On Market”.

Fältnamn med flera understreck i rad förblir oförändrade. Till exempel förblir ”Country\_\_Name” just ”Country\_\_Name”.

Om ett fältnamn innehåller flera tabulatortecken konverteras tabbarna till understreck.

### Fältnamn och versaler

Fältnamn som endast använder versaler och tecken som inte är bokstäver konverteras alla till små bokstäver (gemener), med undantag för tecknen omedelbart efter tecknet som inte är en bokstav.

Dessutom konverteras fältnamn som bara använder små bokstäver så att den första bokstaven i fältnamnet skrivs med stor bokstav.

Den här typen av upprensning av fältnamn gäller endast för engelska, franska, tyska, portugisiska och spanska.

> **Exempel 1:** Fältnamnet ”PC1” konverteras till ”Pc1”. Fältnamnet ”COUNTRY\_NAME” konverteras till ”Country Name”. ”Budget KUGGAR” förblir emellertid ”Budget KUGGAR”.  
> **Exempel 2:** Fältnamnet ”FDA” ändras inte. Fältnamnet ”FDA\_Sales” konverteras emellertid till ”Fda Sales”.  
> **Exempel 3:** Fältnamnet ”ålder” konverteras till ”Ålder”.

Mellanslagstecken läggs till i skiftlägesgränserna för fältnamn som innehåller kombinerade bokstäver med tecken som inte är bokstäver.

**Exempel:** Fältnamnet ”ThisCase” konverteras till ”This Case”.

## Fältnamn som är två eller tre bokstäver långa

Fältnamn som är två eller tre bokstäver långa och som är en del av en fras med flera ord konverteras så att varje bokstav i ordet skrivs med versaler, detta såvida inte ordet med två eller tre bokstäver innehåller en vokal (dvs. a, e, i, o eller u).

> **Exempel:**Fältnamnet ”Unit Qty” konverteras till ”Unit QTY”. Fältnamnet ”Försäljningsbelopp” förblir dock ”Försäljningsbelopp”.

Flera trebokstavsförkortningar konverteras till enbart versaler. Exempel på akronymer med tre bokstäver inkluderar följande:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">CIF</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FDA</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MPI</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DMA</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">MSA</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">DOB</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">FTE</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">SKU</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">EIN</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">KPI</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">UPC</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ESP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">LOB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">URL</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">USD</td></tr></tbody></table>

Följande fältnamn konverteras till enbart gemener, såvida inte namnet förekommer i början av fältnamnet:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 118px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"><col style="width: 108px;" class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">första</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">som</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">nedåt</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">av</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">(suffix efter ett tal)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">andra</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">kl.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">för</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">på</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">än</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">tredje</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">men</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">i</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">av</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">en/ett</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">av</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">inkl.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">eller</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">till</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">en/ett</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">de</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">till</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">över</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">vs</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">och</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">da</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">la</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">per</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">med</td></tr></tbody></table>

**Obs!** Bokstavsstorleken hos fältnamn som är en bokstav långa förblir oförändrad.

## Ångra ändringar gjorda av Tableau

Om du föredrar att behålla de fälttyper och fältnamn som anges av underliggande data kan du ångra ändringar som gjorts av Tableau antingen manuellt, på datakällnivå eller automatiskt på programnivå.

**För att ångra ändringar manuellt**

1. Öppna arbetsboken och gå till sidan Datakälla.
2. Klicka på listrutepilen för fältet med de ändringar du vill ångra och välj Återställ namn.

**Om det finns flera fält du vill ändra**

1. Öppna arbetsboken och gå till sidan Datakälla.
2. Du kan också klicka på knappen för metadatarutnät.
3. **Ctrl+klicka** (Windows) eller **Kommando+klicka** (Mac) för att markera fälten med de ändringar som du vill ångra.
4. Klicka på listrutepilen för något av de markerade fälten och välj **Återställ namn**.

Om du automatiskt vill ångra ändringar som gjorts av Tableau på programnivå följer du proceduren i artikeln [Åsidosätt automatisk ändring av fältnamn](http://kb.tableau.com/articles/howto/overriding-automatic-field-renaming?lang=sv-se). Denna metod påverkar alla datakällor som du kommer åt från Tableau Desktop.