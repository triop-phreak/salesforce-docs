---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9419f2bb94b0051da0acf2d6524bc261d81b73985103a6189dc97bb3c977f934
title: Dimensioner och mätvärden, blått och grönt
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46e6c8979443915b8db144aa68d84a1d7afbd8273a8a5a9db79004690d455f86
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[Hoppa till huvudinnehåll](#main-content)

# Dimensioner och mätvärden, blått och grönt

Tableau identifierar varje fält som en dimension eller ett mätvärde i fönstret Data, beroende på vilken typ av data fältet innehåller.Du använder dessa fält för att skapa en analys.

Relaterade resurser och videoklipp finns i [Dimensioner och mätvärden jämfört med diskreta och kontinuerliga variabler](https://www.tableau.com/sv-se/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089).

## Om datafältroller och -typer

Datafält skapas från kolumnerna i din datakälla.Varje fält tilldelas automatiskt en datatyp, som heltal, sträng eller datum, och en roll: en diskret dimension eller kontinuerligt mätvärde (eller mindre vanligt, en kontinuerlig dimension eller ett diskret mätvärde).

- _Dimensioner_ grupperar eller segmenterar data.Dimensioner innehåller vanligtvis kvalitativa värden (som namn, datum eller geografiska data).Du kan använda dimensioner för att kategorisera dina data.Dimensioner påverkar detaljnivån i vyn.
- _Mätvärden_ aggregeras.Mätvärden innehåller vanligtvis numeriska, kvantitativa värden som du kan mäta.När du drar ett mätvärde till vyn tillämpar Tableau en aggregering på fältet.
    - Du kan läsa mer om aggregering i [Lista över fördefinierade aggregeringar i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/calculations_aggregation.htm#AggFuncs) och [Aggregera funktioner i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_aggregate_create.htm).

### Blåa kontra gröna fält

Tableau representerar data på olika sätt i vyn beroende på om fältet är diskret eller kontinuerligt._Kontinuerlig_ och _diskret_ är matematiska termer.

- _Kontinuerlig_ betyder ”bilda en obruten helhet, utan avbrott”.Dessa fält är gröna.När ett kontinuerligt fält placeras på hyllan Rader eller Kolumner skapas en axel i vyn.
- _Diskret_ betyder ”individuellt separat och åtskilt”.Dessa fält är blåa.När ett diskret fält placeras på hyllan Rader eller Kolumner skapas en rubrik i vyn.

### Möjliga fälttyper i Tableau

I den här tabellen visas exempel på hur fyra olika typer av fält ser ut i vyn.Om du vill veta mer om skillnaden mellan de här fälttyperna kan du titta på utbildningsvideon [Dimensioner och mätvärden jämfört med diskreta och kontinuerliga fält](https://www.tableau.com/sv-se/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables?playlist=509089) (på engelska, 3 minuter).

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Diskreta dimensioner</td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/discrete_dim.png" alt="En blå knapp som är märkt Produktnamn."></td></tr><tr><td>Kontinuerliga dimensioner*</td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/continuous_dim.png" alt="Ett grönt fält för kontinuerliga dimensioner."></td></tr><tr><td>Diskreta mätvärden</td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/discrete_meas.png" alt="En blå knapp som är märkt SUM(vinst)"></td></tr><tr><td>Kontinuerliga mätvärden</td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/continuous_meas.png" alt="Ett grönt fält för kontinuerliga mätvärden."></td></tr></tbody></table>

\*Dimensioner med datatypen Sträng eller Boolesk kan inte vara kontinuerliga.Datum är den vanligaste kontinuerliga dimensionen.

### Känna igen ett mätvärde

Ett visuellt tecken på att ett fält är ett mätvärde är att fältet är aggregerat med en funktion i vyn (ofta kallad "pill").Aggregeringen indikeras före fältnamnet, t.ex. `AVG([Age])`.

Men det finns undantag:

- Datum har vanligtvis detaljindikatorer, som ”week” i `WEEK([Order Date])` även när de är dimensioner.
- Dimensioner kan ibland aggregeras med specifika aggregeringar som CNT eller ATTR, vilket effektivt förvandlar dem till mätvärden.
- Tabellberäkningar är mätvärden.De visar en deltaikon och kan ha eller inte ha en aggregering: ![](/tableau/current/sv-se/pro/desktop/sv-se/Img/field_tablecalc.png "En grön fältindikator med en triangelikon")
- Om hela vyn är uppdelad så är alla fälten per definition dimensioner.Detaljer finns i [Dela upp data](https://help.tableau.com/current/pro/desktop/sv-se/calculations_aggregation.htm#DisAggData).
- Om du använder en flerdimensionell datakälla så aggregeras fälten i datakällan och aggregeringen visas inte i fältet.
    - Med en kubdatakälla (flerdimensionell) är alternativen för att ändra dataroller begränsade.I Tableau Desktop stöds kuber bara i Windows.Du kan ändra vissa mätvärden från kontinuerliga till diskreta, men generellt sett kan du inte ändra dataroller för fält i kubdatakällor.Du hittar relaterad information i [Kubdatakällor](https://help.tableau.com/current/pro/desktop/sv-se/cubes.htm).

> [!TIP]
> 
> **Tips**: Du kan ange standardaggregering och andra egenskaper och inställningar för fält.Information om hur du kan anpassa fälten i rutan Data finns i [Ordna och anpassa fält i rutan Data](https://help.tableau.com/current/pro/desktop/sv-se/datafields_dwfeatures.htm), [Redigera standardinställningarna för fält](https://help.tableau.com/current/pro/desktop/sv-se/datafields_fieldproperties.htm) och [Arbeta med datafält i rutan Data](https://help.tableau.com/current/pro/desktop/sv-se/datafields_understanddatawindow.htm).

## Exempel på kontinuerliga och diskreta fält som används i en vy

Information om hur du konverterar kontinuerliga och diskreta fält finns i [Konvertera diskreta fält till kontinuerliga och tvärtom](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles_convertdisctocont.htm).

I exemplet till vänster skapar Mängd\-fältet en vågrät axel längst botten av vyn eftersom fältet är **Kontinuerligt**.Det gröna fältet och axeln hjälper dig att se att det är ett kontinuerligt fält.

I exemplet till höger är fältet **Mängd**Diskret.Det skapar vågräta rubriker i stället för en axel.Det blå fältet och de vågräta rubrikerna hjälper dig att se att det är ett diskret fält.

<table class="table--plain"><colgroup><col style="width: 417px;"><col style="width: 12px;"><col style="width: 420px;"></colgroup><tbody><tr><td style="text-align: center;">Mängd-fältet <b>Kontinuerlig</b></td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;">Mängd-fältet <b>Diskret</b></td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/cont_disct_1.png" alt="Ett linjediagram över försäljning kontra antal."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/cont_disct_2.png" alt="Ett stapeldiagram över försäljning efter volym."></td></tr></tbody></table>

I bägge exempel har fältet **Försäljning** angetts som **Kontinuerligt**.Det skapar en lodrät axel eftersom det är kontinuerligt och har lagts på hyllan Rader.Om det hade lagts på hyllan Kolumner så skulle axeln varit vågrät.SUM-aggregeringen indikerar att det är ett mätvärde.

Frånvaron av en aggregeringsfunktion i fältnamnet **Mängd** indikerar att det rör sig om en dimension.

## Dimensionsfält i vyn

Ofta är fält från området Dimension diskreta när du lägger till dem i en vy, med blå bakgrund.Datumdimensioner och numeriska dimensioner kan vara diskreta eller kontinuerliga och alla mätvärden kan vara diskreta eller kontinuerliga.

När du drar ett diskret dimensionsfält till Rader eller Kolumner skapar Tableau kolumn- eller radrubriker.

![Dimensionen Kategori med kolumnrubrikerna Möbler, Kontorsmaterial och Teknik.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dim_meas1.png)

När du har dragit en dimension till Rader eller Kolumner kan du ändra fältet till ett mätvärde.Klicka på fältet, välj Mätvärde och välj sedan en aggregering.Nu innehåller vyn en kontinuerlig axel istället för kolumn- eller radrubriker och fältet är grönt:

![Ett vågrätt stapeldiagram som visar den kontinuerliga axeln för totalt tre kategorier.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dim_meas2.png)

Datumdimensioner kan vara diskreta eller kontinuerliga.Dimensioner som innehåller strängar eller booleska värden kan inte vara kontinuerliga.

Tableau aggregerar inte dimensioner.En diskussion om de olika typer av aggregering som Tableau kan utföra finns i [Lista över fördefinierade aggregeringar i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/calculations_aggregation.htm#AggFuncs).

I Tableau-frågor uttrycks dimensioner i vyn i SQL som ”Gruppera efter”-satser.

## Så här påverkar dimensioner detaljnivån i vyn

Detaljnivån i en vy refererar till hur detaljerad data är givet dimensions- och mätvärdesdata i vyn.

Allteftersom du lägger till dimensioner till Rader eller Kolumner kan antalet markeringar i vyn öka.

Gör följande för att förstå varför fler dimensioner ökar antalet markeringar i vyn:

1. Dra Segment till Kolumner.
    
    Statusfältet längst ned på Tableau-fönstret visar att det nu finns tre markeringar i vyn:
    
    ![Fliken Datakälla som visar tre markeringar och en tabell med en rad och tre kolumner.](/tableau/current/sv-se/pro/desktop/sv-se/Img/add_dims1.png)
    
    Dessa markeringar innehåller platshållartext, `Abc`, eftersom du bara skapar vyns struktur just nu.
2. Dra Region till Kolumner.
    
    Nu finns det 12 markeringar.Tre värden i Segment multiplicerat med fyra värden i Region blir 12.
3. Dra \[Leveransdatum\] till Rader.
    
    Totalt är nu 57 markeringar (tre segment över fyra regioner över fem år är 60, men tre möjliga kombinationer saknar data).
    
    Vi skulle kunna fortsätta att lägga till dimensioner till Rader och Kolumner för att se hur antalet totala markeringar fortsätter att öka.Om du kodar en dimension med en egenskap på kortet Markeringar (som Färg eller Storlek) ökar antalet markeringar utan att rubriker läggs till.Den här användningen av dimensioner för att få detaljer om markeringarna kallas för att ange _detaljnivån_.
    
    Om du lägger till en dimension till någon av följande platser i Tableau så påverkar det detaljnivån:
    
    ![Hyllor och visualiseringsavsnitt som är relaterade till LOD-uttryck är markerade på en tom Tableau-instrumentpanel.De markerade områdena är Sidor, Kolumner, Rader och Blad och följande markeringar visas på kortet Markeringar: Färg, Storlek, Etikett, Information och Bana.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calculations_lod_shelves.png)
4. Vyn innehåller nu 57 separata instanser av `Abc` – vyn är bara struktur och inget innehåll.Dra Försäljning till Text för att se värdena.Vyn kan nu anses vara slutförd:
    
    ![Ett Tableau-arbetsblad med en texttabell över försäljningssumma per segment och region, år för år.](/tableau/current/sv-se/pro/desktop/sv-se/Img/add_dims2.png)

### Anmärkningar

- Ibland kan antalet markeringar i vyn öka när du lägger till ett mätvärde till vyn.Till exempel med Försäljning på Rader är antalet markeringar 57.Men om Vinstockså placeras på Rader ökar antalet markeringar till 114.Det är dock inte detsamma som att öka vyns detaljnivå.
- Antalet markeringar i vyn är inte alltid detsamma som att multiplicera antalet medlemmar i varje dimension.Det finns flera orsaker till varför antalet markeringar skulle kunna vara lägre.Om du vill att en markeringen visas för alla möjliga kombinationer kan du Visa saknade värden.Mer information om hur du visar saknade värden finns i [Visa eller dölj saknade värden eller tomma rader och kolumner](https://help.tableau.com/current/pro/desktop/sv-se/missing_values.htm).
    
    ![En snabbmeny för en axel med alternativ för att endast behålla, exkludera, dölja, gå nedåt, formatera, rotera etiketten, visa rubriken och visa saknade värden.](/tableau/current/sv-se/pro/desktop/sv-se/Img/add_dims3.png)

## Mätvärdesfält i vyn

När du drar ett mätvärde till vyn aggregeras det som standard.Aggregeringstypen varierar beroende på typ av vy.Kontrollera alltid aggregeringen och ändra den vid behov.Information finns i Ändra standardaggregering i [Redigera standardinställningarna för fält](https://help.tableau.com/current/pro/desktop/sv-se/datafields_fieldproperties.htm).Mer information om aggregering finns i [Dataaggregering i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/calculations_aggregation.htm).

När du drar ett kontinuerligt fält från rutan Data till Rader eller Kolumner skapar Tableau en kontinuerlig axel för det fältet.

![Ett vågrätt stapeldiagram som visar försäljning efter kategorierna Möbler, Kontorsmaterial och Teknik.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dim_meas3.png)

Om du klickar på fältet och ändrar det till Diskret så blir värdena kolumnrubriker.

![En tabell över diskreta försäljningsdata per kategori.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dim_meas4.png)

Tableau fortsätter att aggregera värden för fältet.Även om fältet nu är diskret så är det fortfarande ett mätvärde och Tableau aggregerar mätvärden som standard.

I de fall då Tableau felaktigt har klassificerat ett fält som en dimension eller ett mätvärde kan du konvertera det och ändra dess roll.Om ett mätvärde inte ska aggregeras (t.ex. ett numeriskt ID) omvandlar du fältet till en dimension.

Du hittar relaterad information i [Konvertera ett mätvärde till en dimension](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles_convertdimtomeas.htm).

Information om hur du konverterar kontinuerliga och diskreta fält finns i [Konvertera diskreta fält till kontinuerliga och tvärtom](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles_convertdisctocont.htm).

## Så här ändrar kontinuerliga och diskreta fält vyn

_Kontinuerlig_ och _diskret_ är matematiska termer.Kontinuerlig syftar på ”att bilda en obruten helhet, utan avbrott” och diskret betyder ”individuellt distinkt och separat”.

Fält kan vara antingen kontinuerliga eller diskreta.När du drar ett grönt fält till Kolumner eller Rader så är värdena kontinuerliga och Tableau skapar en axel.När du drar ett blått fält till Kolumner eller Rader så är värdena diskreta och Tableau skapar kolumn- eller radrubriker.

### Kontinuerliga fält skapa axlar

Om ett fält innehåller värden som är siffror som kan läggas till, beräknas som medelvärden eller på annat sätt aggregeras så läggs det till som ett mätvärdesfält i rutan Data första gången du ansluter till en datakälla.Tableau antar att värdena är kontinuerliga.

Tableau visar en axel när du drar ett kontinuerligt fält till Rader eller Kolumner.En axel är en mätvärdeslinje som visar värden mellan ett minimum och maximum.Linjaler och analoga termometrar är exempel på fysiska objekt som har en axel i den bemärkelsen.

Även om det finns värdeetiketter på en kontinuerlig axel (0, 0,5, ...3,0 i följande bild) behöver datamarkeringarna inte ligga i linje med dessa skalstreck.I den här bilden sträcker sig det blå fältet till värdet 6,940 på den vågräta axeln, inte till exakt 7,0.

![Ett stapeldiagram som visar de genomsnittliga IMDb-betygen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dim_meas5.png)

Antalet potentiella värden för kontinuerliga fält är omöjligt att förutsäga.Om du till exempel har ett fält med namnet Betyg och de inledande värdena är 1, 3, 3,5, 3,6 och 4 så är det fem distinkta värden.Men om du tar med Betyg till Rader är det aggregerade värdet ett sjätte värde (3,02) som inte fanns förrän du lade till fältet i vyn.Om du därefter tillämpade ett filter som eliminerade två av de inledande värdena ändras genomsnittet till ett annat värde.Och om du därefter ändrade aggregeringen ...Ja du förstår.Antalet potentiella värden är, om inte obegränsat, så åtminstone enormt.

Det faktum att ett fält innehåller siffror indikerar inte automatiskt att värdena är kontinuerliga.Postnummer är ett klassiskt exempel: även om de ofta består helt av siffror så är de faktiskt strängvärden som inte ska läggas ihop eller beräknas som medelvärden.Om Tableau tilldelar ett sådant fält som ett mätvärde till rutan Data så ska du dra det till ett dimensioner-område för att ändra det till ett dimensionsfält.

### Diskreta fält skapar rubriker

Om ett fält innehåller värden som inte är siffror, identifieras det som en dimension i rutan Data.Tableau behandlar värdet som diskret.

Tableau skapar rubriker när du drar ett diskret fält till Kolumner eller Rader.De enskilda värdena för ett diskret fält blir rad- eller kolumnrubrikerna.

### Diskreta kontra kontinuerliga fält på filter

- När du släpper ett diskret dimensionsfält på hyllan Filter så ber Tableau dig välja vilka medlemmar av det diskreta fältet som ska inkluderas i vyn.
    
    ![Fliken Allmänt i dialogrutan Filterinställningar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/cont_disct4.png)
- När du släpper ett datumfält på Filter så kan resultatet vara ett diskret filter eller ett kontinuerligt filter.Mer information finns i [Filtrera datum](https://help.tableau.com/current/pro/desktop/sv-se/filtering.htm#FilterDates).
- När du släpper ett kontinuerligt mätvärde på Filter, uppmanar Tableau dig först att välja en aggregering för filtret.
- När du släpper en kontinuerlig dimension på Filter (förutom ett datum) ber Tableau dig ange hur det kontinuerliga intervallet med värden ska filtreras.

Mer om filtrering av olika typer av fält finns i [Dra dimensioner, mätvärden och datumfält till hyllan Filter](https://help.tableau.com/current/pro/desktop/sv-se/filtering.htm#Drag).

### Diskreta kontra kontinuerliga fält på färg

När du släpper ett diskret fält på Färg i kortet Markeringar använder Tableau en kategorisk palett med en färg tilldelad till varje värde i fältet.

När du släpper ett kontinuerligt fält på Färg använder Tableau en kvantitativ förklaring med ett kontinuerligt intervall av färger.

Mer information om färgpaletter finns i [Färgpaletter och effekter](https://help.tableau.com/current/pro/desktop/sv-se/viewparts_marks_markproperties_color.htm).