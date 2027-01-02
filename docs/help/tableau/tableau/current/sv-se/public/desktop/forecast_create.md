---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14d42d22d9f0ed6382bb9d5fe7983e16dc8ea3151ee3ade15d39269809e37997
title: Skapa en prognos
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4b00e8c65f76a07d3b200a62dc03a79aca905e68656173dcf864696dbea29cc
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa en prognos

Om du vill skapa en prognos måste din vy använda sig av minst en datumdimension och ett mätvärde.

Du aktiverar prognostisering genom att högerklicka (Ctrl-klicka på Mac) på visualiseringen och välja Prognos >Visa prognos eller välja Analys >Prognos >Visa prognos.

Vart och ett av följande exempel indikerar den struktur som stöder skapande av prognoser.

- Fältet du vill förutsäga är på hyllan Rader och ett kontinuerligt datumfält finns på hyllan Kolumner.
- Fältet du vill förutsäga finns på hyllan Kolumner och ett kontinuerligt datumfält finns på hyllan Rader.
- Fältet du vill förutsäga på antingen hyllan Rader eller Kolumner samt diskreta datum finns på antingen hyllan Rader eller Kolumner. Minst en av de ingående datumnivåerna måste vara År.
- Fältet du vill förutsäga är på kortet Markeringar och ett kontinuerligt datum eller diskret datauppsättning finns på Rader, Kolumner eller Markeringar.

**Obs**! Du kan även skapa en prognos utan att ha en datumdimension om det finns en dimension i vyn som har heltalsvärden. Läs [Prognostisering när det inte finns något datum i vyn](https://help.tableau.com/current/public/desktop/sv-se/forecast_no_date.htm).

Med förutsägelser aktiverat visualiserar Tableau beräknade framtida värden för mätvärdet, utöver faktiska historiska värden. De beräknade värdena visas som standard i en ljusare nyans av den färg som visas för historiska data:

![Ett linjediagram som visar försäljningstrender från 2011 till 2016.](/tableau/current/sv-se/public/desktop/sv-se/Img/forecast.png)

## Förutsägelseintervall

Det skuggade området i bilden ovan visar 95 %% förutsägelseintervallet för förutsägelsen. Det innebär att modellen fastställt att det föreligger en 95 % sannolikhet att värdet på försäljningen kommer att vara inom det skuggade området för förutsägelseperioden. Du kan konfigurera procentandelar för förutsägelsebanden samt om förutsägelsebanden ingår i förutsägelsen med hjälp av inställningen Visa förutsägelseintervall i dialogrutan Förutsägelsealternativ:

![En listrutemeny med alternativ för förutsägelseintervall: 90 %, 95 % och 99 %.](/tableau/current/sv-se/public/desktop/sv-se/Img/forecast_prediction_intervals.png)

Rensa kryssrutan om du inte vill visa förutsägelserutan i prognoserna. Ange förutsägelseintervall genom att välja ett av värdena eller ange ett anpassat värde. Ju lägre procentandel du anger för konfidensnivå desto snävare blir förutsägelsbanden.

Hur dina förutsägelseintervall visas beror på markeringstyp för dina förutsagda markeringar:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Prognosmarkeringstyp</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Förutsägelseintervall visas med hjälp av</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Linje</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Band</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Form, fyrkant, cirkel, stolpe eller cirkel</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Morrhår</td></tr></tbody></table>

I följande exempel indikeras prognosdata av ljusare skyggade cirklar och förutsägelseintervall indikeras av linjer som slutar i morrhår:

![Ett punktdiagram som visar vinst efter försäljning för räkenskapsåren 2010 till 2015.](/tableau/current/sv-se/public/desktop/sv-se/Img/forecast_scatterplot.png)

## Förbättra prognoser

För varje prognosvärde bör du överväga att verifiera kvalitet eller precision för prognosen genom att dra en annan instans av prognosmätvärdet från rutan Data på hyllan Detalj på kortet Markeringar och därefter högerklicka på fältet för att öppna innehållsmenyn och välja ett av de tillgängliga alternativen:

![En listrutemeny som visar alternativ för att redigera prognosformeln, visa prognosresultat och styra verktygstipset.](/tableau/current/sv-se/public/desktop/sv-se/Img/ForecastEnhance2.png)

Beskrivningar av dessa alternativ finns i [Prognostisera fältresultat](https://help.tableau.com/current/public/desktop/sv-se/forecast_field_results.htm).

Du kan upprepa processen för att lägga till ytterligare resultattyper för varje prognosvärde. Se typen ”Ändra förutsägelseresultat” i [Prognostisera fältresultat](https://help.tableau.com/current/public/desktop/sv-se/forecast_field_results.htm) för information om hur du ändrar resultattyp.

Genom att lägga till sådana resultattyper på hyllan Information kan du lägga till information om förutsägelsen till knappbeskrivningar för alla markeringar som baseras på förutsägelsedata.

![Ett verktygstips med prognosen för april 2015 som visar en försäljning på 54 753 USD.](/tableau/current/sv-se/public/desktop/sv-se/Img/ForecastEnhance.png)