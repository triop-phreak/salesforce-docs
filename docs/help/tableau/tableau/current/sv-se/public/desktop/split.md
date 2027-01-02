---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cac89d57579bded84e3f4f3d65b2dc1045f06e3291b7efc7c99794884e67dc21
title: Dela upp ett fält i flera fält
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/split.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/split.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7963af889997b4b47eb62e2e0f7396356e375b67cd0846f2b106b6a510d3a1f
description: Split a string field into multiple fields in Tableau.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Dela upp ett fält i flera fält

Om du har strängfält i dina data som innehåller flera informationsenheter, (till exempel kundens för- och efternamn) kan du kanske dela upp värdena i separata fält.

![Ett fält som är uppdelat i två kolumner.](/tableau/current/sv-se/public/desktop/sv-se/Img/split.png)

Du kan använda alternativ för delning i Tableau Desktop för att separera värdena baserat på en separator (avgränsare) eller ett upprepat mönster av värden som finns i respektive rad. I exemplet för Kundnamn är den gemensamma avgränsaren ett mellanslag (” ”) mellan förnamn och efternamn.

## Hitta alternativet Dela

Tableau Desktop, men inte webbredigering i webbläsaren, har ett menyalternativ för automatiska eller anpassade delningar. Dessa baseras på strängfunktionen DELA som också kan användas manuellt i en beräkning för fullständig kontroll över delningen.

Alla datakällor har inte stöd för DELA. Du kan se om dina data stöder [funktionen DELA](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_string.htm#SPLIT) genom att kontrollera menyalternativen Dela och Anpassad delning:

- På sidan Datakälla, kontrollera menyn för Delning och Anpassad delning.
    
    ![Ett fälts snabbmeny med alternativet att dela.](/tableau/current/sv-se/public/desktop/sv-se/Img/split_split_command.png)
- I rutan Data på ett blad, kontrollera menyn för Konvertera > Dela och Anpassad delning.
    
    ![högerklickmenyn för ett fält i datarutan, som visar delat och anpassat delat inkapslat under transformeringsalternativet](/tableau/current/sv-se/public/desktop/sv-se/Img/split_data_pane.jpg)

### Dela på webben

Webbredigering stöder inte delning från en meny. Om du vill dela data medan du arbetar i webbläsaren kan du skapa en DELA-beräkning manuellt. Se [Alternativ för delning från menyn.](#Alternat).

## Dela fält

Ett strängfält kan delas automatiskt baserat på en gemensam separator som Tableau upptäcker i fältet. Du kan också definiera delningen manuellt

Beroende på anslutningstyp kan en delning automatiskt separera fältvärden i upp till tio nya fält.

### Dela ett fält automatiskt

**På sidan Datakälla**, i rutnätet klickar du pilen för listrutemenyn intill fältnamnet och välj sedan Dela.

Högerklicka på det fält du vill dela i rutan Data och välj sedan Konvertera > Delning.

Resultaten av delningen är standardberäknade fält som kan redigeras eller tas bort som alla andra beräknade fält. Datatypen för de nya fält som genereras av delningen kan variera beroende på den mönsterkombination som Tableau upptäcker.

### Dela ett fält med anpassad delning

Använd alternativet för anpassad delning för bättre kontroll över delningen. Du kan ange separatorn och välja att dela upp värdena vid de första N förekomsterna av separatorn, de sista N förekomsterna eller vid alla förekomster.

I rutnätet **på sidan Datakälla** klickar du på pilen för listrutemenyn intill fältnamnet. Välj Anpassad uppdelning.

**Från rutan Data** högerklickar du på det fält du vill dela och väljer sedan Konvertera > Anpassad delning.

De nya fälten som genereras av den anpassade uppdelningen resulterar alltid i en strängdatatyp.

**Obs!** I vissa fall, om den automatiska delningen tar för lång tid att generera nya fält eller Tableau inte kan hitta en gemensam separator, visas en dialogruta för anpassad delning.

Anpassad delning är användbar när antalet avgränsare varierar från värde till värde. I dessa fall kan du inte använda automatisk delning.

Anta till exempel att fältet Information om anställd innehåller följande värden:

- jsmith| redovisning | norr
- dnguyen | personal
- lscott | rekrytering| väst
- karnold |rekrytering |väst

Den anpassade delningen kan konfigureras för att dela med vertikalstrecket (”|”) och dela upp alla kolumner. För värdet utan en region kommer det tredje resultatfältet att vara null för den raden.

![Dialogrutan Anpassad delning med ett vertikalstreck för avgränsare och alternativet att dela upp alla kolumner](/tableau/current/sv-se/public/desktop/sv-se/Img/split_custom.jpg)

### Alternativ för delning från menyn.

**Dela manuellt med funktionen DELA**

Funktionen DELA fungerar på samma sätt som en anpassad delning, men endast ett resultatfält returneras per beräkning. Ange ett symbolnummer för att definiera avgränsaren och ange vilket värde som ska returneras.

Om du till exempel vill dela upp Kundnamn i Förnamn och Efternamn skapar du två beräknade fält:

- Förnamn: `SPLIT([Customer Name], " ", 1)`
- Efternamn: `SPLIT([Customer Name], " ", 2)`

Exemplet Information om anställda (t.ex. ”jsmith| redovisning | norr”) skulle använda tre beräknade fält:

- Användarnamn: `SPLIT([Employee Info], |, 1)`
- Avdelning: `SPLIT([Employee Info], |, 2)`
- Region: `SPLIT([Employee Info], |, 3)`

Mer information finns i [funktionen DELA](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_string.htm#SPLIT).

**Dela manuellt med funktionerna VÄNSTER och HÖGER**

Om ditt användningsfall är mer för att extrahera en specifik del av en sträng än för att dela den baserat på en avgränsar kan du använda funktionerna VÄNSTER och HÖGER. Dessa returnerar bara en del av strängen baserat på ett angivet antal tecken.

Om till exempel värdet på en rad är IGW8892:

<table class="table--plain" style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Beräkning</td><td style="font-weight: bold;">Resultat</td></tr><tr><td><code>RIGHT([Value], 4)</code></td><td>8892</td></tr><tr><td><code>LEFT([Value], 4)</code></td><td>IGW8</td></tr><tr><td><code>LEFT(RIGHT([Value], 2) , 1)</code></td><td>9</td></tr></tbody></table>

Mer information finns i VÄNSTER och HÖGER i [Strängfunktioner](https://help.tableau.com/current/public/desktop/sv-se/functions_functions_string.htm).

**Använd reguljära uttryck för fält som innehåller blandade avgränsare**

Fält kan inte delas automatiskt om avgränsartyperna är olika. Anta till exempel att ett fält innehåller följande värden:

- smith.accounting
- dnguyen-humanresources
- lscott\_recruiting
- karnold\_recruiting

I sådana här fall kan du överväga att använda reguljära uttryck för att extrahera önskad information. Du hittar mer information i [Ytterligare funktioner (regex, Hadoop Hive, Google Big Query)](https://help.tableau.com/current/public/desktop/sv-se/functions_functions_additional.htm).

## Arbeta med delningar och anpassade delningar

Saker att tänka på när du arbetar med delningar och anpassade delningar.

- Nya fält kan inte användas som nycklar för att koppla tabeller, men kan däremot användas för att blanda datakällor.
- Du kan inte använda nya fält en pivottabell.
- Alternativen för delning och anpassad delning stöds inte för uppsättningar, grupper, parametrar och klasser (bins).
- Microsoft SQL Server tillåter endast upp till fyra delade fält.
- Om du vill generera fler än tio nya fält kan du överväga att dela upp dem flera gånger. Du kan använda delning på ett fält från den första delningen som fortfarande innehåller flera delar av information.

## Felsökning av delningar och anpassade delningar

Kända problem du kan komma att uppleva när du använder delningar och anpassade delningar:

- **Alternativ för delning och anpassad delning saknas för en datakälltyp som stöds:** Alternativ för delning och anpassad delning är endast tillgängliga för fält som är en strängdatatyp.
- **Nullvärden:** När du har skapat en delning eller en anpassad delning kan nya fält komma att innehålla nullvärden eller inga värden alls. Null-värden eller tomma celler uppstår när det inte finns några värden för de förväntade nya fälen.
- **Data har tagits bort:** Tableau kan komma att använda delar av fältets värden som separator. Om en del av ett fälts värde används som separator visas dessa värden inte längre i de nya fälten.
    
    Exempel:

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Ursprungligt värde</td><td style="font-weight: bold;">Dela fältvärden</td></tr><tr><td>Zip-98102</td><td>98102</td></tr><tr><td>Zip-98109</td><td>98109</td></tr><tr><td>Zip-98119</td><td>98199</td></tr><tr><td>Zip-98195</td><td>98195</td></tr></tbody></table>

Delningen skapar inte ett separat fält för ”Zip-” eftersom hela strängen används som avgränsare.