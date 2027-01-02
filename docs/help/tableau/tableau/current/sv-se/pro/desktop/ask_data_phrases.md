---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 85f6773e22ac6065281bad77f4b71585baf1b8dd1ed992e2e3c37c4065fce3e1
title: Analytiska funktioner som stöds för Fråga data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/ask_data_phrases.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/ask_data_phrases.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb41d5f7b2ea2657e9944901820a9adcae4a34da52a659c96bd32f30d5391f0f
description: Viktiga ändringar för Fråga data och Mätvärden
products:
  - Tableau Server
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Analytiska funktioner som stöds för Fråga data

**Viktiga ändringar för Fråga data och Mätvärden**

Tableaus funktioner Fråga data och Mätvärden fasades ut Tableau Cloud i februari 2024 och i Tableau Server version 2024.2. Tack vare framsteg inom tekniken för naturligt språk kan vi utveckla ett förbättrat gränssnitt, där det är enklare att ställa frågor om data och hålla koll på förändringar. Mer information finns i blogginlägget [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/sv-se/blog/tableau-pulse-and-tableau-gpt) (på engelska).

Fråga data har stöd för de grundläggande analysfunktionerna i Tableau, såsom aggregering, gruppering, sortering samt numerisk och kategorisk filtrering.

**Obs!** Fråga data kräver analysfraser på engelska, men fungerar utmärkt med icke-engelska data. Till exempel kan du fråga ”how many pedidos where fruta is manzanas” om du har spanska data om frukt.

### Aggregeringar

Här är några exempel på aggregeringsfraser när du använder Fråga data: ”Sum of Sales” (försäljningssumma), ”Average Profit” (genomsnittlig vinst) och ”Count of Customers” (antal kunder). Det går också bra att använda vanliga synonymer för dessa termer, såsom ”mean” för genomsnitt eller ”cnt” för antal.

- Sum (summa)
- Genomsnitt
- Median
- Antal
- Distinct count (unikt antal)
- Minimum
- Maximalt

### Gruppering

Grupperingsfraser innehåller ordet ”by” (efter), till exempel ”by Region” (efter region) och ”by Sales” (efter försäljning).

Det här uttrycket är detsamma som att placera en dimension eller ett oaggregerat mätvärde på hyllan Kolumner eller hyllan Rader under redigering av en vanlig Tableau-visualisering.

### Sortering

Exempel på sorteringsfraser: ”sort Products in ascending order by sum of Profit” (sortera produkter i stigande ordning efter total vinst), ”sort Customer Name in alphabetical order” (ortera kundnamn i bokstavsordning). Det går även bra att använda synonymer som ”from smallest” (från minsta) för stigande ordning och ”from largest” (från största) för fallande ordning.

- Ascending (stigande)
- Descending (fallande)
- Alphabetical (bokstavsordning)

### Numeriska filter

Med Fråga data kan du filtrera data ner till det numeriska intervall som du är intresserad av och sedan [finjustera intervallet efter behov](https://help.tableau.com/current/pro/desktop/sv-se/ask_data.htm#Customize_fields). Exempelfraser: ”sum of Sales at least $2,000” (försäljningssumma minst 2 000 dollar) eller ”prices between $10 and $20” (priser mellan 10 och 20 dollar).

- At least (minst)
- At most (mest)
- Between (mellan)

### Numeriska gränser (högsta och lägsta värden)

Du kan snabbt se de högsta och lägsta värdena för ett fält med hjälp av fraser som ”top 10 cars sold last year” (10 mest sålda bilarna förra året) och ”bottom Region by average Profit” (sämsta region efter genomsnittlig vinst).

- Top (främsta)
- Bottom (sämsta)

Fråga data har även stöd för vanliga termer som ofta används om data, såsom ”low” (låg), ”high” (hög), ”lowest” (lägsta) och ”highest” (högsta). Med valutabaserade fält kan du använda synonymer för dessa termer, som till exempel ”cheap” (billig) för ”låg” och ”expensive” (dyr) för ”hög” (till exempel ”show me the cheapest houses in Ballard” (visa mig de billigaste husen i Ballard)).

### Kategorifilter för textvärden

Med kategorifilter kan du begränsa data till de specifika textvärden som du är intresserad av. Se exempel för varje typ av filter nedan:

- Är (till exempel ”State is Ohio” (Län är Ohio))
- Är inte (”State is not Ohio” (Län är inte Ohio))
- Börjar på (”State starts with ”O” (Län börjar på ”O”))
- Slutar på (”State ends with ”O” (Län slutar på ”O”))
- Innehåller (”State contains ”O” (Län innehåller ”O”))
- Innehåller inte (”State does not contain ”hi” (Län innehåller inte ”hi”))

### Tidsfiltrering

Fråga data har stöd för tidsfiltrering, med fraser som ”Sales in the last 10 years” (försäljning de senaste 10 åren) och ”Profit between 2012 and 2014” (vinst mellan 2012 och 2014). Det går även bra att använda synonymer till fraserna, som till exempel ”starts in” (startar den) i stället för ”starts at” (startar kl).

- In (den) (följt av ett specifikt datum)
- Föregående
- Senaste
- Following (följande)
- Nästa
- Between (mellan)
- Starting at (startar kl.)
- Ending at (slutar kl.)

**Tips:** Du kan även [jämföra skillnader över tid](https://help.tableau.com/current/pro/desktop/sv-se/ask_data.htm#Compare) med hjälp av tabellberäkningar.