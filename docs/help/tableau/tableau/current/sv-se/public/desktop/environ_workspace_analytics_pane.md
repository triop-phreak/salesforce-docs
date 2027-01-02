---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8d2fbdf7a18af1654f9ba8bdd6b4db85e1a741a4a0b8e17f8bd5c0b16a06a22
title: Rutan Analys
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/environ_workspace_analytics_pane.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/environ_workspace_analytics_pane.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31abea3f4526914c9433b62c3e08e02c587c435e9de0000412eaa72449d34e52
description: Use the Analytics pane to add reference lines, trend lines, forecasts, and box plots to a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Tillämpa avancerad analys på en vy (rutan Analys)

Dra referenslinjer, lådor och morrhår, trendlinjer, prognoser och andra objekt till vyn från rutan Analys.Växla mellan rutan Data och rutan Analys genom att klicka på flikarna längst upp i det vänstra sidofältet.

![Rutan Analys som visar alternativ för att lägga till analysobjekt i vyn.](/tableau/current/sv-se/public/desktop/sv-se/Img/environ_analytics_pane.png)

Rutan Analys i Tableau Desktop

I Tableau Desktop kan du lägga till analysobjekt i vyn från menyn/rutan Analys eller i vyns kontext.Till exempel är referenslinjer och band tillgängliga när du redigerar en axel, och trendlinjer och prognoser är tillgängliga på menyn Analys.

Från rutan Analys kan du använda ”dra och släpp” för att komma åt de olika alternativen.

På webben är de flesta analysobjekten tillgängliga från rutan Analys.

## Lägga till ett analysobjekt i vyn

Om du vill lägga till ett objekt från rutan Analys drar du det till vyn.När du drar ett objekt från rutan Analys visas de möjliga destinationerna för objektet i Tableau.Urvalet varierar beroende på typen av objekt och den aktuella vyn.

I ett enkelt fall skulle släppområdet erbjuda följande tre alternativ:

![En visualisering där fältet Median med kvartiler dras till bladet.](/tableau/current/sv-se/public/desktop/sv-se/Img/analytics_drop_options_simple.png)

Termerna Tabell, Ruta och Cell definierar objektets omfattning:

![Tre stapeldiagram som jämför försäljningen för tre regioner under 2009 och 2010 och visar genomsnittlig försäljning för hela tabellen, per ruta och per cell.](/tableau/current/sv-se/public/desktop/sv-se/Img/reflines_scope1.png)

För en mer komplicerad vy – till exempel en vy med dubbla axlar – skulle Tableau visa ett utökat område där du kan släppa objekt. Området ser ut så här:

![Alternativet Lägg till en median med kvartiler visas för tabell, ruta och cell.](/tableau/current/sv-se/public/desktop/sv-se/Img/analytics_drop_options.png)

Om du släpper objektet i en av de tre större rutorna i rubriken högst upp i släppområdet, till exempel rutan Tabell, skulle en separat median med kvartiler läggas till för varje axel:

![Ett linjediagram som visar korrelationen mellan vinst och försäljning över tid.](/tableau/current/sv-se/public/desktop/sv-se/Img/analytics_drop_table_result_497x310.png)

Men om du släpper objektet i någon av de sex nedre rutorna som är i höjd med ett specifikt mätvärde läggs medianen med kvartiler bara till på motsvarande axel med den angivna omfattningen.

## Ta bort ett analysobjekt från vyn

Du kan ta bort ett analysobjekt från vyn genom att klicka på Ångra eller dra objektet från vyn för att ta bort det.

Du kan också klicka på ett objekt och välja Ta bort från verktygstipset.

**Obs!** Vissa objekt i rutan Analys (Median med kvartiler och Genomsnitt med 95 % CI) lägger till både en referenslinje och en referensdistribution.Om du inte använder Ångra måste du ta bort de här objekten för sig.

## Redigera ett analysobjekt i vyn

Om du vill redigera ett objekt som du har lagt till från rutan Analys klickar du på objektet och väljer Redigera i verktygstipset.Ytterligare redigeringsalternativ finns i avsnittet för en viss objekttyp under Definitioner för analysobjekt nedan.

## Definitioner för analysobjekt

Följande objekt kan dras från rutan Analys och släppas i vyn.Om ett analysobjekt inte kan tillämpas på den aktuella konfigurationen för fälten i vyn så är det inte tillgängligt.

### Konstant linje

Lägger till en eller flera konstanta linjer i vyn.Du kan lägga till en konstant linje för ett specifikt mätvärde, för alla mätvärden eller för datumdimensioner.När du lägger till en konstant linje visas ett meddelande i Tableau med en uppmaning om att du ska ange värdet för konstanten:

![Ett värdefält med ett manuellt angivet datum i fältet.](/tableau/current/sv-se/public/desktop/sv-se/Img/analytics_drop_constant.png)

I Tableau Desktop är värdeuppmaningen för ett datumvärde en kalenderkontroll:

![Ett värdefält med en kalender för val av ett konstant datumvärde.](/tableau/current/sv-se/public/desktop/sv-se/Img/analytics_drop_constant_date.png)

Du kan klicka på en resulterande konstant linje och välja Redigera eller Ta bort.I Tableau Desktop finns ett tredje alternativ: Formatera.Om du väljer Redigera öppnas dialogrutan Redigera referenslinje.Mer information finns i [Redigera befintliga referenslinjer, band och distributioner](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) i artikeln **Referenslinjer, band, distributioner och rutor**.Ett annat sätt att redigera en linje i Tableau Desktop är att högerklicka (kontroll-klicka på Mac) på den aktuella axeln och välja Redigera referenslinje.

### Genomsnittlig linje

Lägger till en eller flera genomsnittslinjer i vyn.Du kan lägga till en genomsnittslinje för ett specifikt mätvärde eller för alla mätvärden.

Du kan klicka på en resulterande genomsnittslinje och välja en annan aggregering, till exempel Totalsumma eller Summa.Du kan också välja Redigera eller Ta bort.I Tableau Desktop finns ett tredje alternativ: Formatera.Om du väljer Redigera öppnas dialogrutan Redigera referenslinje.Mer information finns i [Redigera befintliga referenslinjer, band och distributioner](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) i artikeln **Referenslinjer, band, distributioner och rutor**.Ett annat sätt att redigera en linje i Tableau Desktop är att högerklicka (kontroll-klicka på Mac) på den aktuella axeln och välja Redigera referenslinje.

### Median med kvartiler

Lägger till en eller flera uppsättningar medianlinjer och distributionsband i vyn.Du kan lägga till en median med kvantiler för ett specifikt mätvärde eller för alla mätvärden.

Distributionsbanden beräknas som kvartiler – de två mittersta kvartilerna är skuggade.

Du kan klicka på en resulterande medianlinje eller distribution och välja Redigera eller Ta bort.I Tableau Desktop finns ett tredje alternativ: Formatera.Medianlinjer och distributioner måste redigeras, formateras eller tas bort separat.Om du väljer Redigera öppnas dialogrutan Redigera referenslinje.Du måste klicka på ytterkanten av ett distributionsband för att visa alternativen. Om du klickar i mitten av bandet händer ingenting.Mer information finns i [Redigera befintliga referenslinjer, band och distributioner](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm#Edit_Existing_Reference_Lines_and_Bands) i artikeln **Referenslinjer, band, distributioner och rutor**.Ett annat sätt att redigera en linje eller distribution i Tableau Desktop är att högerklicka (kontroll-klicka på Mac) på den aktuella axeln och välja Redigera referenslinje.En undermeny ger dig två val: Kvartiler och Median.

Mer information om distributionstyper, inklusive kvartiler, finns i [Lägga till referensdistributioner](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm#Add_Reference_Distributions) i artikeln **Referenslinjer, band, distributioner och lådor**.

### Låda och morrhår

Lägger till en eller flera lådor och morrhår i vyn.Du kan lägga till lådor och morrhår för ett specifikt mätvärde eller för alla mätvärden.Uppdelningen av ett låddiagram är alltid Cell (och aldrig Tabell eller Ruta).

Klicka på eller håll muspekaren över någon av de vågräta linjerna i låddiagrammet för att se statistisk information om morrhår, kvartiler och median.

Du kan också välja Redigera eller Ta bort när du klickar på en linje.I Tableau Desktop finns ett tredje alternativ: Formatera.Om du väljer Redigera öppnas dialogrutan Redigera referenslinje.Ett annat sätt att redigera ett lådor och morrhår i Tableau Desktop är att högerklicka (kontroll-klicka på Mac) på den aktuella axeln och välja Redigera referenslinje.

**Obs!** I Tableau Desktop finns två objekt som heter Låda och morrhår i rutan Analys.För alternativet Låda och morrhår i sektionen Sammanfatta läggs ett låddiagram till automatiskt i Tableau för det angivna målet.För alternativet Låda och morrhår i avsnittet Anpassad öppnas dialogrutan efter att du har angett ett mål.

### Totalsummor

Lägger till totalsummor i vyn.När du lägger till totalsummor är släppalternativen Delsummor, Slutsummor för kolumner och Slutsummor för rader.

Mer information finns i [Visa totalsummor i en visualisering](https://help.tableau.com/current/public/desktop/sv-se/calculations_totals_grandtotal_turnon.htm).

Om du vill ta bort totalsummor klickar du på kolumn- eller radrubriken och väljer Ta bort.

I Tableau Desktop kan du också klicka på en kolumn- eller radrubrik för totalsummor efter att du har lagt till totalsummor och ställa in aggregeringen från verktygstipset:

![En expanderad listrutemeny som visar alternativen Automatisk, Summa, Genomsnitt, Minimum och Maximum.](/tableau/current/sv-se/public/desktop/sv-se/Img/analytics_pane_configure_totals.png)

### Genomsnitt med 95 % KI

Lägger till en eller flera uppsättningar av genomsnittslinjer med distributionsband. Distributionsbanden konfigureras med ett 95 % konfidensintervall.Du kan lägga till de här objekten för ett specifikt mätvärde eller för alla mätvärden.

Distributionsbanden för konfidensintervallet skuggar den region där befolkningsgenomsnittet kommer att sjunka 95 % av tiden.

Du kan klicka på en resulterande genomsnittslinje eller distribution och välja Redigera eller Ta bort.I Tableau Desktop finns ett tredje alternativ: Formatera.Om du väljer Redigera öppnas dialogrutan Redigera referenslinje.Genomsnittslinjer och distributioner måste redigeras, formateras eller tas bort separat.Du måste klicka på ytterkanten av ett distributionsband för att visa alternativen. Om du klickar i mitten av bandet händer ingenting.Ett annat sätt att redigera en linje eller distribution i Tableau Desktop är att högerklicka (kontroll-klicka på Mac) på den aktuella axeln och välja Redigera referenslinje.En undermeny ger dig två val: Genomsnitt och 95 % konfidensintervall.

Du kan även ta bort linjer och band genom att dra bort dem från vyn.

### Median med 95 % KI

Lägger till en eller flera uppsättningar av medianlinjer med distributionsband. Distributionsbanden konfigureras med ett 95 % konfidensintervall.Du kan lägga till de här objekten för ett specifikt mätvärde eller för alla mätvärden.

Distributionsbanden för konfidensintervallet skuggar den region där befolkningsmedianen kommer att sjunka 95 % av tiden.

Du kan klicka på en resulterande medianlinje eller distribution och välja Redigera, Formatera eller Ta bort.I Tableau Desktop finns ett tredje alternativ: Formatera.Om du väljer Redigera öppnas dialogrutan Redigera referenslinje.Medianlinjer och distributioner måste redigeras, formateras eller tas bort separat.Du måste klicka på ytterkanten av ett distributionsband för att visa alternativen. Om du klickar i mitten av bandet händer ingenting.Ett annat sätt att redigera en linje eller distribution i Tableau Desktop är att högerklicka (kontroll-klicka på Mac) på den aktuella axeln och välja Redigera referenslinje.En undermeny ger dig två val: Median och 95 % konfidensintervall.

Du kan även ta bort linjer och band genom att dra bort dem från vyn.

### Trendlinje

Lägger till en eller flera trendlinjer i vyn.När du lägger till trendlinjer identifierar släppalternativen de modelltyper för trendlinjer som finns tillgängliga i Tableau: Linjär, Logaritmisk, Exponentiell och Polynom.För vissa vyer är endast en delmängd av de här alternativen tillgängliga.

Mer information finns i [Typer av trendlinjemodeller](https://help.tableau.com/current/public/desktop/sv-se/trendlines_add.htm#modeltype).

Klicka på en trendlinje för att ta bort eller redigera den, eller för att visa en statistisk definition.Du kan också ta bort en trendlinje genom att dra bort den från vyn.

### Prognos

Lägger till en prognos i vyn.Det här alternativet finns bara i Tableau Desktop, inte när du redigerar en vy på webben.Prognostisering är endast möjligt när det finns minst ett mätvärde i vyn.

Prognostisering stöds inte för vyer som är baserade på flerdimensionella datakällor.Vyn kan dessutom inte innehålla något av följande:

- Tabellberäkningar
- Uppdelade mätvärden
- Procentberäkningar
- Slutsummor eller delsummor
- Datumvärden med aggregering inställd på Exakt datum

En tidsserie som innehåller null-värden medför också begränsningar.

Mer information finns i [Prognostisering](https://help.tableau.com/current/public/desktop/sv-se/forecasting.htm).

Om du vill ta bort, redigera eller läsa en beskrivning av den aktuella prognosen går du till menyn Analys och väljer Prognos.

### Anpassad referenslinje

Du kan lägga till referenslinjer för ett specifikt mätvärde eller för alla mätvärden i vyn.

När du har dragit en referenslinje från rutan Analys och släppt den på ett mål öppnas automatiskt en redigeringsdialogruta i Tableau.Information om tillgängliga alternativ finns i [Lägga till en referenslinje](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm#Add_a_Reference_Line) i artikeln **Referenslinjer, band, distributioner och lådor**.Klicka på linjen och välj Redigera om du vill komma tillbaka till den här dialogrutan senare.

### Anpassat referensband

Du kan lägga till referensband för ett specifikt mätvärde eller för alla mätvärden i vyn.

När du har dragit ett referensband från rutan Analys och släppt det på ett mål öppnas en redigeringsdialogruta automatiskt i Tableau.Information om tillgängliga alternativ finns i [Lägga till referensband](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm#Add_Reference_Bands) i artikeln **Referenslinjer, band, distributioner och lådor**.Klicka på bandet och välj Redigera om du vill komma tillbaka till den här dialogrutan senare.Klicka på ytterkanten av ett referensband för att visa alternativen. Om du klickar i mitten av bandet händer ingenting.

### Anpassat distributionsband

Du kan lägga till referensdistributioner för ett specifikt mätvärde eller för alla mätvärden i vyn.

När du har dragit en referensdistribution från rutan Analys och släppt den på ett mål öppnas en redigeringsdialogruta automatiskt i Tableau.Information om tillgängliga alternativ finns i [Lägga till referensdistributioner](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm#Add_Reference_Distributions) i artikeln **Referenslinjer, band, distributioner och lådor**.Klicka på bandet och välj Redigera om du vill komma tillbaka till den här dialogrutan senare.Klicka på ytterkanten av ett distributionsband för att visa alternativen. Om du klickar i mitten av bandet händer ingenting.

### Anpassat låddiagram

I Tableau Desktop – men inte när du redigerar en vy på webben – kan du dra lådor och morrhår från rutan Analys och släppa dem på ett mål.(Men kom ihåg att på webben kan du lägga till ett låddiagram från sektionen Sammanfatta i rutan Analys.)När du drar låddiagrammet från sektionen Anpassat öppnas dialogrutan Redigera referenslinje, band eller låda automatiskt i Tableau.Information om tillgängliga alternativ finns i [Skapa låda och morrhår](https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm#Add_a_Box_Plot) i artikeln **Referenslinjer, band, distributioner och lådor**.Uppdelningen av ett låddiagram är alltid Cell (och aldrig Tabell eller Ruta).

Klicka på någon av de vågräta linjerna i låddiagrammet för att se statistisk information om morrhår, kvartiler och median.

Klicka på bandet och välj Redigera om du vill komma tillbaka till den här dialogrutan senare.