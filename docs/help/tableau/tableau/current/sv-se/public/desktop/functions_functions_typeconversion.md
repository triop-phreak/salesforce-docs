---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2aabe1a88af6be420f3d641635d7510d2de22977764c6da3c0e83840577c6e81
title: Typkonvertering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/functions_functions_typeconversion.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/functions_functions_typeconversion.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3eb90ec80a1add44b565195f96a94588c81b18536faf6a4a16d3e60d7d48e7b
description: Reference for type conversion functions that cast fields between data types.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Typkonvertering

Den här artikeln introducerar funktioner för typkonvertering och deras användning i Tableau. Den visar även hur du kan skapa en typkonverteringsberäkning med hjälp av ett exempel.

## Varför använda typkonverteringsfunktioner

Med funktionerna för typkonvertering kan du konvertera fält från en datatyp till en annan (detta kallas ibland ”casting” på engelska). Om du till exempel har datuminformation i ett fält vars datatyp är sträng kan du inte använda det fältet i datumberäkningar om inte fältets datatyp ändras till datum.

Om du till exempel vill använda ett fält vars datatyp är sträng i en DATEDIFF-funktion måste du också använda en datatypkonvertering för datum:

`DATEDIFF('day', [Date Field], DATE([String Date Field]) )`

Om DATE-funktionen inte ändrar datatypen visas ett felmeddelande om att ”DATEDIFF anropas med (sträng, datum, sträng)”.

![Ett beräkningsfel som visar ett typkonverteringsfel](/tableau/current/sv-se/public/desktop/sv-se/Img/function_typeconversion_error.png)

> [!TIP]
> 
> **Tips**: Fält har [Datatyper](https://help.tableau.com/current/public/desktop/sv-se/datafields_typesandroles_datatypes.htm) i rutan Data. I många fall behöver du inte använda någon typkonverteringsfunktion alls. Du kan ändra fältets datatyp genom att klicka på ikonen. I vissa fall kan det dock vara praktiskt att ändra datatypen enbart för en viss beräkning, annars kanske Tableau inte kan konvertera fältets innehåll till den önskade datatypen korrekt (till exempel kanske datumformatet inte kan identifieras). I så fall skulle du behöva använda en typkonverteringsfunktion som de nedanstående.

## Typkonverteringsfunktioner i Tableau

### DATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATE(expression)</code></td></tr><tr><td>Utdata</td><td>Datum</td></tr><tr><td>Definition</td><td>När ett nummer, en sträng eller ett datumuttryck anges returernas ett datum.</td></tr><tr><td>Exempel</td><td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre xml:space="preserve">DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre></td></tr><tr><td>Obs!</td><td><p>Till skillnad från <a href="https://help.tableau.com/v0.0/pro/desktop/sv-se/functions_functions_date.htm#dateparse" target="_blank">DATEPARSE</a> behöver du inte ange något mönster, eftersom DATE automatiskt identifierar många standarddatumformat. Om DATE dock inte känner igen inmatningen kan du försöka använda DATEPARSE och ange formatet.</p><p><a href="https://help.tableau.com/v0.0/pro/desktop/sv-se/functions_functions_date.htm#makedate" target="_blank">MAKEDATE</a> är en annan liknande funktion, men MAKEDATE kräver inmatning av numeriska värden för år, månad och dag.</p></td></tr></tbody></table>

### DATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DATETIME(expression)</code></td></tr><tr><td>Utdata</td><td>Datum/tid</td></tr><tr><td>Definition</td><td>När ett nummer, en sträng eller ett datumuttryck anges returernas datum/tid.</td></tr><tr><td>Exempel</td><td><pre>DATETIME("April 15, 2005 07:59:00") = April 15, 2005 07:59:00</pre></td></tr></tbody></table>

### FLOAT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>FLOAT(expression)</code></td></tr><tr><td>Utdata</td><td>Flyttalsvärde (decimalt)</td></tr><tr><td>Definition</td><td>Sänder argumentet som ett flyttalsnummer.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">FLOAT(3) = 3.000</pre></td></tr><tr><td>Obs!</td><td>Se även INT, som returnerar ett heltal.</td></tr></tbody></table>

### INT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>INT(expression)</code></td></tr><tr><td>Utdata</td><td>Heltal</td></tr><tr><td>Definition</td><td>Sänder argumentet som ett heltal. För uttryck trunkerar den här funktionen resultat till närmaste heltal, mot noll.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">INT(8/3) = 2</pre><pre xml:space="preserve">INT(-9.7) = -9</pre></td></tr><tr><td>Obs!</td><td><p>När en sträng konverteras till ett heltal konverteras det först till ett flyttal och avrundas sedan.</p><p>Se även FLOAT, som returnerar ett decimaltal.<br>Se även <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_number.htm#round" target="_blank">ROUND</a>, <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_number.htm#ceiling" target="_blank">CEILING</a> och <a href="https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_number.htm#floor" target="_blank">FLOOR</a></p></td></tr></tbody></table>

### MAKEDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEDATE(year, month, day)</code></td></tr><tr><td>Utdata</td><td>Datum</td></tr><tr><td>Definition</td><td>Returnerar ett datumvärde som konstruerats från angivet år, angiven månad och angiven dag.</td></tr><tr><td>Exempel</td><td><pre>MAKEDATE(1986,3,25) = #1986-03-25#</pre><p>Tänk på att felaktigt inmatade värden justeras till ett datum, till exempel MAKEDATE(2020,4,31) = May 1, 2020 i&nbsp;stället för att returnera ett fel om att den 31&nbsp;april inte finns.</p></td></tr><tr><td>Obs!</td><td><p>Tillgängligt för Tableau-dataextrakt. Kontrollera om det är tillgängligt i andra datakällor.</p><p>MAKEDATE kräver numeriska inmatningar för delarna av ett datum. Om dina data är en sträng som ska vara ett datum kan du prova DATE-funktionen. DATE känner automatiskt igen många standarddatumformat. Om DATE inte känner igen inmatningen kan du prova att använda DATEPARSE.</p></td></tr></tbody></table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEDATETIME(date, time)</code></td></tr><tr><td>Utdata</td><td>Datum/tid</td></tr><tr><td>Definition</td><td>Returnerar datum/tid som kombinerar ett datum och en tidpunkt. Datumet kan vara ett datum, datum/tid eller en sträng. Tidpunkten måste vara datum/tid.</td></tr><tr><td>Exempel</td><td><p></p><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><p></p><p></p><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre><p></p></td></tr><tr><td>Obs!</td><td><p>Den här funktionen finns endast tillgänglig för MySQL-kompatibla anslutningar (för Tableau är dessa MySQL och Amazon Aurora).</p><p>MAKETIME är en liknande funktion som är tillgänglig för Tableau-dataextrakt och vissa andra datakällor.</p></td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKELINE(&lt;Spatial Point1&gt;,&lt;Spatial Point2&gt;)</code></td></tr><tr><td>Utdata</td><td>Geometrispatialt objekt (linje)</td></tr><tr><td>Definition</td><td>Genererar en linjemarkering mellan två punkter.</td></tr><tr><td>Exempel</td><td><pre>MAKELINE(OriginPoint, DestinationPoint)</pre><pre>MAKELINE( MAKEPOINT(OriginLat],[OriginLong]) , MAKEPOINT([DestinationLat],[DestinationLong] )</pre></td></tr><tr><td>Obs!</td><td>Användbart för att ta fram ursprung-destinationskartor eller för att med MAKEPOINT förvandla latitud- och longitudkoordinater till spatiala objekt.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEPOINT(&lt;latitude&gt;, &lt;longitude&gt;)</code></td></tr><tr><td>Utdata</td><td>Geometrispatialt objekt (punkt)</td></tr><tr><td>Definition</td><td>Konverterar data från latitud- och longitudkolumner till spatiala objekt.</td></tr><tr><td>Exempel</td><td><pre>MAKEPOINT([AirportLatitude],[AirportLongitude])</pre></td></tr><tr><td>Obs!</td><td><p>Med MAKEPOINT kan du aktivera en datakälla spatialt, så att du kan koppla den till en spatialfil med hjälp av en spatial koppling. Mer information finns i <a href="https://help.tableau.com/current/public/desktop/sv-se/maps_spatial_join.htm" class="xref">Koppla spatialfiler i Tableau</a>.</p><p>För att använda MAKEPOINT måste dina data innehålla latitud- och longitud-koordinater.</p></td></tr></tbody></table>

### MAKETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKETIME(hour, minute, second)</code></td></tr><tr><td>Utdata</td><td>Datum/tid. Läs det som står under Obs!.</td></tr><tr><td>Definition</td><td>Returnerar ett datumvärde utifrån timme, minut och sekund som har angetts.</td></tr><tr><td>Exempel</td><td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre></td></tr><tr><td>Obs!</td><td><p>Eftersom Tableau inte stöder en tidsdatatyp, endast datum och tid, är utdatan datum och tid. Fältets datumdel kommer att vara 1/1/1899.</p><p>Liknande funktion som MAKEDATETIME, som endast är tillgänglig för MYSQL-kompatibla anslutningar.</p></td></tr></tbody></table>

### STR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>STR(expression)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Sänder argumentet som en sträng.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">STR([ID])</pre></td></tr></tbody></table>  

## Konvertera booleska uttryck

Ett booleskt uttryck kan konverteras till ett heltal, ett flyttal eller en sträng, men inte till ett datum.

- `True` mappar till 1, 1,0 eller ”1”
- `False` mappar till 0, 0,0 eller ”0”
- `Unknown` mappar till `Null`

## Skapa en typkonverteringsberäkning

Följ stegen nedan för att läsa hur du skapar en typkonverteringsberäkning.

1. I Tableau Desktop ansluter du till den sparade datakällan **Urval - Superstore**, som ingår i Tableau.
2. Navigera till ett arbetsblad.
3. Välj Analys > Skapa beräknat fält.
4. I beräkningsredigeraren som öppnas konverteras postnummerfältet från en siffra till en sträng:

- Namnge det beräknade fältet, postnummersträng.
- Ange följande formel:
    
    `STR([Postal Code])`
- Klicka på **OK** när du är klar.

Det nya beräknade fältet visas under Dimensioner i rutan **Data**. Precis som med de andra fälten kan du använda detta i en eller flera visualiseringar.

Genom att konvertera det här fältet från ett tal till en sträng så ser du till att Tableau behandlar det som en sträng och inte ett tal (och därför inte aggregerar det).

## Se även

[Datatyper](https://help.tableau.com/current/public/desktop/sv-se/datafields_typesandroles_datatypes.htm)

[Konvertera ett fält till ett datumfält](https://help.tableau.com/current/public/desktop/sv-se/data_dateparse.htm)

[Skriva beräkningar i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions_operators.htm)

[Funktioner i Tableau](https://help.tableau.com/current/public/desktop/sv-se/functions.htm)

[Tableau-funktioner (i bokstavsordning)](https://help.tableau.com/current/public/desktop/sv-se/functions_all_alphabetical.htm)

[Tableau-funktioner (efter kategori)](https://help.tableau.com/current/public/desktop/sv-se/functions_all_categories.htm)