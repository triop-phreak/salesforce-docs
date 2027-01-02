---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7bc9d01fcdc30bc0dde78d1f27510205cbc26bc46fa8270684b56cc0b6600e3
title: Skapa klasser från ett kontinuerligt mätvärde
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/calculations_bins.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/calculations_bins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6761eb9c0f75397697541a3116b3b1e951d9cfdc07a520ec298cc4e3db950ba1
description: Create bins from a continuous measure to group values.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa klasser från ett kontinuerligt mätvärde

Ibland är det användbart att konvertera ett kontinuerligt mätvärde (eller en numerisk dimension) till klasser.

Alla diskreta fält i Tableau kan betraktas som en uppsättning klasser. Vi antar att du har skapat en vy med Vinst på Rader och Län på Kolumner. Du kan betrakta fältet Län som en uppsättning klasser – varje vinstvärde sorteras i en klass som motsvarar det tillstånd från vilket värdet registrerades. Om du dock vill se värden för Vinst tilldelade till klasser utan hänvisning till en dimension kan du skapa en numerisk klass, där varje enskild klass motsvarar ett värdeintervall.

**Obs!** Du kan endast lagra data i klasser för relationella datakällor och klassfält kan inte användas i beräkningar. Det är dock möjligt att skapa ett beräknat fält som replikerar en klass av en specifik storlek. Till exempel: `(FLOOR([Sales]/1000)*1000)` skapar klasser med en storlek på 1 000 som kan användas med kubdatakällor och beräknade fält.

När du skapar klasser från ett mätvärde skapar du en ny dimension. Det händer då du skapar ett fält med en begränsad och diskret uppsättning möjliga värden från ett fält med ett obegränsat och kontinuerligt värdeintervall. När dimensionen har skapats kan du dock konvertera den till en kontinuerlig dimension. Detta kan vara användbart om du till exempel vill skapa ett histogram. Se [Skapa ett histogram från en klassdimension](#CreateHisto).

**Skapa en klassdimension:**

1. Högerklicka (kontroll-klicka på Mac) på ett mätvärde i rutan Data och välj Skapa > Klasser.
    
    ![En listrutemeny med alternativ för att skapa ett beräknat fält, en grupp eller klasser, med Klasser valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/calc_bins5.png)
2. I dialogrutan Skapa klasser kan du acceptera det föreslagna nya fältnamnet eller anger ett annat namn för det nya fältet.
    
    ![En grafik som visar dialogrutan Skapa klasser.](/tableau/current/sv-se/public/desktop/sv-se/Img/calc_bins3.png)
    
    På webben heter dialogrutan Redigera klasser och har ett något annorlunda utseende, men alternativen är samma.
3. Ange antingen ett värde i fältet Storlek på klasser eller låt Tableau beräkna ett värde åt dig.
    - Om Tableau kan utföra optimeringsberäkningen tillräckligt snabbt är det initiala värdet du ser i Storlek på klasser Tableaus uppskattning av den optimala klasstorleken.
    - Fältet Storlek på klasser återgår som standard till 10 om Tableau inte kan utföra optimeringsberäkningen tillräckligt snabbt. I det här fallet kan du klicka på Föreslå klasstorlek för att låta Tableau utföra optimeringsberäkningen. Den formel som Tableau använder för att beräkna den optimala klasstorleken är `Number of Bins = 3 + log2(n) * log(n)`.
        
        I formeln är _n_ antalet distinkta rader i tabellen. Storleken på varje klass fastställs genom att dividera skillnaden mellan det minsta och det största värdet med antalet klasser.

De fyra skrivskyddade fälten i den nedre delen av dialogrutan Skapa klass visar de data som Tableau använder för att föreslå en klasstorlek. Du kan även överväga dessa värden för att ställa in en klasstorlek manuellt. Värdena är:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Min</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Fältets minimala värde.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Max</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Fältets maximala värde.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Diff</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Skillnaden mellan fältets lägsta och högsta värden.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">CntD</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Antalet distinkta värden (rader) i datan.</td></tr></tbody></table>

När du har klickat på OK för att stänga dialogrutan Skapa klasser visas ett nytt klassfält i rutan Data.

När du lägger till en klassdimension i vyn fungerar varje klass som en behållare av lika storlek som sammanfattar data för ett specifikt värdeintervall. Kolumn- eller radrubriker skapas där varje klassetikett anger det nedre gränsvärdet för intervallet med nummer som är tilldelat till klassen. Observera att det nedre gränsvärdet är inklusive.

## Skapa ett histogram från en klassdimension

Om du skapar en klassdimension kan du använda den som utgångspunkt för att skapa ett histogram. Använd dimensionen Försäljning (klass) som har skapats enligt instruktionerna ovan och använd följande steg för att skapa ett histogram.

**Obs!** Ett snabbare sätt att skapa ett histogram är att använda Visa mig. Se [Skapa ett histogram](https://help.tableau.com/current/public/desktop/sv-se/buildexamples_histogram.htm), i avsnittet med Bygg det själv-övningar, för information om hur du skapar ett histogram med Visa mig.

1. Klicka på dimensionen Försäljning (klass) i rutan Data och välj Konvertera till kontinuerlig.
2. Dra dimensionen Försäljning (klass) från rutan Data och släpp den på hyllan Kolumner.
3. Dra det ursprungliga fältet Försäljning från rutan Data och släpp det på hyllan Rader.
4. Klicka på SUM(Sales) på Rader och ändra aggregeringen från Sum till Count.

Resultatet är ett histogram:

![Ett diagram som visar korrelationen mellan försäljning och antal försäljningar.](/tableau/current/sv-se/public/desktop/sv-se/Img/calc_bins7.png)