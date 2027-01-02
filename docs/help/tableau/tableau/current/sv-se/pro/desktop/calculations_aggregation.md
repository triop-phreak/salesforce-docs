---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 188c4bd267129f717cb5893e36433471d77cf20b41903ae204dca9311b80f2eb
title: Dataaggregering i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/calculations_aggregation.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/calculations_aggregation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c64795fd26fff7d9305ba3fc80fc66feac5b1df09d33fed9ee21a036bc152bd9
description: Understand data aggregation in Tableau, change measure aggregations, and disaggregate data.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Dataaggregering i Tableau

I Tableau kan du aggregera mätvärden eller dimensioner, även om det är vanligare att aggregera mätvärden. När du lägger till ett mätvärde i vyn används som standard en aggregering på värdet. Vilken typ av aggregering som tillämpas beror på vyns sammanhang.

## Ändra aggregering av ett mätvärde i vyn

När du lägger till ett mätvärde till vyn aggregeras värdena automatiskt av Tableau. Summa, genomsnitt och median är vanliga aggregeringar. En fullständig lista finns i [Lista över fördefinierade aggregeringar i Tableau](#AggFuncs).

Den aktuella aggregeringen visas som en del av mätvärdets namn i vyn. Till exempel blir Försäljning SUM(Försäljning). Alla mätvärden har en standardaggregering som ställs in av Tableau när du ansluter till en datakälla. Du kan visa eller ändra standardaggregeringen för ett mätvärde. Se [Ange standardaggregering för ett mätvärde](#DefaultAgg).

Du kan endast aggregera mätvärden med Tableau för relationella datakällor. Flerdimensionella datakällor innehåller data som redan har aggregerats. I Tableau stöds flerdimensionella datakällor bara i Windows.

Du kan ändra aggregeringen av ett mätvärde i vyn från dess snabbmeny:

![En bild som visar hur du ändrar aggregeringen av ett mätvärde med hjälp av fältets snabbmeny.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg2.png)

## Aggregera dimensioner

Du kan aggregera en dimension i vyn som Minst, Högst, Antal eller Antal (distinkt). När du aggregerar en dimension kan du skapa en ny tillfällig kolumn för mätvärden, så att dimensionen faktiskt får mätvärdets egenskaper.

![En bild som visar hur du aggregerar en dimension med hjälp av alternativen i fältets snabbmeny.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg4.png)

Ett annat sätt att visa en dimension på är att behandla den som ett attribut genom att välja Attribut i snabbmenyn för dimensionen. Aggregeringen Attribut har flera användningsområden:

- Den kan säkerställa en konsekvent detaljnivå när du kombinerar flera olika datakällor.
- Den kan tillhandahålla en metod för att aggregera dimensioner vid tabellberäkningar, som kräver ett aggregeringsuttryck.
- Den kan förbättra frågeprestandan, då den beräknas

Tableau beräknar Attribut med följande formel:

`IF MIN([dimension]) = MAX([dimension]) THEN MIN([dimension]) ELSE "*" END`

Formeln beräknas i Tableau efter att data har hämtats från den inledande frågan. Asterisken (\*) är en visuell indikator för en särskild typ av null-värde som uppstår när det finns flera värden. Mer information om asterisken finns i [Felsöka kombinerade data](https://help.tableau.com/current/pro/desktop/sv-se/multipleconnections_troubleshooting.htm).

Här ges ett exempel på hur Attribut används i en tabellberäkning. I tabellen visas försäljning efter marknad, marknadsstorlek och delstat. Anta att du vill beräkna hur stor andel av den totala försäljningen som varje delstat bidrog med. När du lägger till en snabb tabellberäkning av procent av totalvärde (se [Snabba tabellberäkningar](https://help.tableau.com/current/pro/desktop/sv-se/calculations_tablecalculations_quick.htm)), som gör en beräkning för Län, görs beräkningen inom det röda området. Detta beror på att dimensionen Marknadsstorlek partitionerar data.

![En tabell som visar försäljningssiffror i dollar för små och stora marknader i flera amerikanska delstater. De stora marknaderna i den östra regionen (Florida, Massachusetts och New York) är markerade tillsammans med respektive försäljningssummor.](/tableau/current/sv-se/pro/desktop/sv-se/Img/attribute1.png)

När du aggregerar Marknadsstorlek som Attribut görs beräkningen inom Marknad (på följande bild i region Öst) och marknadsstorleken används enbart som en etikett.

![En tabell som visar försäljningssiffror i dollar för små och stora marknader i flera amerikanska delstater. De stora och små marknaderna i den östra regionen är markerade tillsammans med respektive försäljningssummor.](/tableau/current/sv-se/pro/desktop/sv-se/Img/attribute2.png)

## Lista över fördefinierade aggregeringar i Tableau

Ibland är det en bra idé att titta på numeriska data i ett aggregerat format, som en summa eller ett genomsnitt. De matematiska funktionerna som genererar aggregerade data kallas aggregeringsfunktioner. Aggregeringsfunktioner utför en beräkning på en uppsättning värden och returnerar ett enskild värde. Exempel: Ett mätvärde som innehåller värdena 1, 2, 3, 3, 4 aggregerade som en summa returnerar ett enskilt värde: 13. Eller om du har 3 000 försäljningstransaktioner för 50 produkter kanske du vill visa den totala försäljningen per produkt, så att du kan avgöra vilka produkter som ger högst intäkter.

**Obs!** Om du använder flyttalsvärden med aggregeringar kan det ibland uppstå oväntade resultat. Mer information finns i [Förstå datatyper i beräkningar](https://help.tableau.com/current/pro/desktop/sv-se/functions_operators.htm#Data).

Tableau tillhandahåller en uppsättning fördefinierade aggregeringar, som visas i tabellen. Du kan ange standardaggregering för alla mätvärden som inte är beräknade fält som i sin tur innehåller en aggregering, som `AVG([Discount])`. Se [Ange standardaggregering för ett mätvärde](#DefaultAgg). Du kan även ange aggregeringen för ett fält som redan finns i vyn. Mer information finns i [Ändra aggregering av ett mätvärde i vyn](#Measures).

<table class="Basic-NoTitle" style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left: none; border-right: none; border-collapse: collapse;"><colgroup><col title="1" style="width: 20%;"><col title="2" style="width: 60%;"><col title="3" style="width: 20%;"></colgroup><thead><tr><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Aggregering</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Beskrivning</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">Resultat för mätvärde som innehåller 1, 2, 2, 3</th></tr></thead><tbody><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Attribut</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Returnerar värdet för det givna uttrycket om det endast har ett enskilt värde för alla rader i gruppen. I annat fall visas en asterisk (*). Null-värden ignoreras. Den här aggregeringen är användbar vid aggregering av en dimension. Du ställer in ett mätvärde i vyn på den här aggregeringen genom att högerklicka (kontroll-klicka på Mac) på mätvärdet och välja <span class="uicontrol">Attribut</span>. Fältet ändras då så att texten ATTR visas:</p><p><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/calc_agg_attr.png" alt="Fältet Attribut för försäljning."></p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">*&nbsp;</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Dimension</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Returnerar alla unika värden i ett mätvärde eller en dimension.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">3 värden (1, 2, 3)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Summa</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Returnerar summan av siffrorna i ett mätvärde. Null-värden ignoreras.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1&nbsp;värde (8)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Genomsnitt</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Returnerar det aritmetiska medelvärdet för siffrorna i ett mätvärde. Null-värden ignoreras.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1&nbsp;värde (2)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Antal (distinkt)</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Returnerar antalet unika värden i ett mätvärde eller en dimension. Vid tillämpning på en dimension skapar Tableau en ny tillfällig kolumn som är ett mätvärde eftersom resultatet av ett antal är ett nummer. Du kan räkna nummer, datum, booleska värden och strängar. Null-värden ignoreras alltid.</p><p>Den här aggregeringen är inte tillgänglig för följande typer av arbetsböcker:</p><ul><li>Arbetsböcker som skapats före <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 8.2 och som använder Microsoft Excel- eller textfilsdatakällor.</li><li>Arbetsböcker som använder äldre anslutningar.</li><li>Arbetsböcker som använder Microsoft Access-datakällor.</li></ul><p>Om du är ansluten till en arbetsbok som använder någon av dessa typer blir Antal (distinkt) otillgängligt och meddelandet ”Kräver extrakt” visas. Extrahera dina data för att använda den här aggregeringen. Läs mer i <a href="https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm" class="xref">Extrahera data</a>.</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1&nbsp;värde (3)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Minst</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Returnerar det minsta numret i ett mätvärde eller en kontinuerlig dimension. Null-värden ignoreras.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1&nbsp;värde (1)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Maximalt</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Returnerar det största numret i ett mätvärde eller i det givna uttrycket baserat på en provgrupp. Null-värden ignoreras. Returnerar null om det finns färre än 2&nbsp;medlemmar i urvalet som inte är null. Använd den här funktionen om data representerar ett urval av populationen.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1&nbsp;värde (3)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Standard- avvikelse (pop.)</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Returnerar standardavvikelsen för alla värden i det givna uttrycket, utifrån en ensidig population. Antar att dess argument består av hela populationen. Använd den här funktionen för stora urvalsstorlekar.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1&nbsp;värde (0,7071)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Varians</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Returnerar variansen för alla värden i det givna uttrycket baserat på ett urval. Null-värden ignoreras. Returnerar null om det finns färre än 2&nbsp;medlemmar i urvalet som inte är null. Använd den här funktionen om data representerar ett urval av populationen.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1&nbsp;värde (0,6667)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Varians (pop.)</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Returnerar variansen för alla värden i det givna uttrycket baserat på ett partiskt urval. Antar att dess argument består av hela populationen. Använd den här funktionen för stora urvalsstorlekar.</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">1&nbsp;värde (0,5000)</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-left: none;">Dela upp</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>Returnerar alla poster i den underliggande datakällan. Du kan dela upp alla mätvärden i vyn genom att välja <span class="uicontrol">Aggregera mätvärden</span> på menyn Analys (så att kryssmarkeringen rensas).</p><p>Med Tableau kan du visa data i uppdelat format (endast relationella databaser). När data delas upp kan du visa de enskilda raderna för datakällan. Exempel: Du upptäcker att den totala försäljningen av gummiband uppgår till 14&nbsp;600&nbsp;dollar och vill se resultatet fördelat på enskilda försäljningstransaktioner. För att kunna svara på den här frågan måste du skapa en vy där enskilda datarader visas. Med andra ord måste du dela upp data (se <a href="#DisAggData" class="xref">Dela upp data</a>). Ett annat sätt att se uppdelade data på är att visa underliggande data för hela eller delar av vyn. Mer information finns i <a href="https://help.tableau.com/current/pro/desktop/sv-se/inspectdata_viewdata.htm" class="xref">Visa underliggande data</a>.</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-right: none;">4 värden (1, 2, 2, 3)</td></tr></tbody></table>

Du kan även definiera anpassade aggregeringar enligt beskrivningen i [Aggregera funktioner i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/calculations_calculatedfields_aggregate_create.htm). Beroende på vilken typ av data du skapar tillämpar Tableau dessa aggregeringar på lämplig detaljnivå. Till exempel tillämpar Tableau aggregeringen på enskilda dimensionsmedlemmar (den genomsnittliga leveranstiden i region Öst) på alla medlemmar i en given dimension (den genomsnittliga leveranstiden i region Öst, Väst och Central) eller på dimensionsgrupper (den totala försäljningen för alla regioner och för alla marknader).

## Ange standardaggregering för ett mätvärde

Du kan ange standardaggregering för alla mätvärden som inte är beräknade fält som i sin tur innehåller en aggregering, som `AVG([Discount])`. En standardaggregering är en föredragen beräkning för summering av ett kontinuerligt eller diskret fält. Standardaggregeringen används automatiskt när du drar ett mätvärde till en vy.

Ändra standardaggregering:

Högerklicka (kontroll-klicka på Mac) på ett mätvärde i rutan Data och välj Standardegenskaper > Aggregering och välj sedan ett av aggregeringsalternativen.

![En serie av snabbmenyval som börjar med att välja mätvärdet Budgetmarginal, följt av Standardegenskaper, Aggregering och Summa.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg_function.png)

**Obs!** Du kan använda Tableau till att endast aggregera mätvärden med relationella datakällor. Flerdimensionella datakällor innehåller bara aggregerade data.  
  
Det går inte att ange standardaggregeringar för publicerade datakällor. Standardaggregeringen ställs in när datakällan först publiceras. [Skapa en lokal kopia](http://kb.tableau.com/articles/howto/edit-a-published-data-source?lang=sv-se) av den publicerade datakällan för att justera standardaggregeringen.

## Dela upp data

När du lägger till ett mätvärde i vyn används som standard en aggregering på värdet. Denna standard styrs av inställningen Aggregera mätvärden på menyn Analys.

Om du bestämmer dig för att du vill se alla markeringar i vyn på högsta möjliga detaljnivå kan du dela upp menyn. Att dela upp data innebär att Tableau visar en separat markering för varje datavärde i varje rad för datakällan.

Dela upp alla mätvärden i vyn:

- Avmarkera alternativet Analys > Lägg till användare till en plats. Om det redan är markerat klickar du på Aggregera mätvärden en gång för att avmarkera det.
    
    ![Menyn Analys med Aggregera mätvärden valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg3.png)

När Aggregera mätvärden har markerats försöker Tableau som standard att aggregera mätvärden i vyn. Individuella radvärden från din datakälla aggregeras till ett enda värde (en enda markering) på detaljnivån i vyn.

De olika tillgängliga aggregeringarna för ett mätvärde avgör hur de enskilda värdena samlas in. De kan adderas (SUM), räknas som ett genomsnitt (AVG) eller ställas in till ett högsta (MAX) eller lägsta (MIN) värde från de enskilda radvärdena.

En fullständig lista över tillgängliga aggregeringar finns i [Lista över fördefinierade aggregeringar i Tableau](#AggFuncs).

Detaljnivån avgörs av dimensionerna i vyn. Mer information om detaljnivå finns i [Så här påverkar dimensioner detaljnivån i vyn](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm#DimLOD).

Det kan vara en bra idé att dela upp data för att analysera mätvärden som du vill använda både enskilt och beroende i vyn. Till exempel kanske du analyserar resultaten från en undersökning om produktnöjdhet med deltagarna ålder längs en axel. Du kan aggregera fältet Ålder för att avgöra deltagarnas genomsnittliga ålder eller dela upp data för att avgöra vilken åldersgrupp som var mest nöjd med produkten.

Det kan vara användbart att dela upp data när du visar data som ett punktdiagram. Se [Exempel: Punktdiagram, aggregering och detaljnivå](#ExampleScatter).

**Obs!** Om datakällan är mycket stor kan uppdelning av data leda till betydligt sämre prestanda.

## Exempel: Punktdiagram, aggregering och detaljnivå

Om du placerar ett mätvärde på hyllan Rader och ett annat mätvärde på hyllan Kolumner ber du Tableau att jämföra två numeriska värden. I sådana fall väljer Tableau vanligtvis ett punktdiagram som standardvisualisering. Den inledande vyn är sannolikt en enskild markering som visar summan av alla värden för de två mätvärdena. Det beror på att du måste öka detaljnivån i vyn.

[Börja bygga punktdiagrammet](#InitialView)

[Använda dimensioner för att lägga till detaljer](#DimOnDetail)

[Prova att lägga till fler fält till hyllan Rader och hyllan Kolumner](#RowColOpt2)

[Prova att dela upp data](#TryDisAgg)

### Börja bygga punktdiagrammet

Det finns ett antal olika sätt att lägga till detaljer på i ett vanligt punktdiagram. **Du kan använda dimensioner för att lägga till detaljer**, du kan lägga till fler fält till hyllorna Rader och Kolumner eller så kan du **dela upp data**. Du kan även använda en kombination av de här alternativen. I det här avsnittet tittar vi på de här alternativen med datakällan **Sample – Superstore**.

Följ de här stegen för att skapa den inledande vyn:

1. Placera mätvärdet Försäljning på hyllan Kolumner.
2. Placera mätvärdet Vinst på hyllan Rader.

Mätvärdena aggregeras automatiskt som summor. Standardaggregeringen (SUM) indikeras i fältnamnen. De värden som visas i verktygstipset visar summan av försäljning och vinst över alla rader i datakällan.

![Ett diagram som visar korrelationen mellan försäljning och vinst.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg10.png)

Följ dessa steg för att använda dimensioner för att lägga till detaljer i vyn och dela upp data.

### Använda dimensioner för att lägga till detaljer

Följ dessa steg för att utveckla punktdiagramsvyn du skapade genom att lägga till dimensioner som visar fler detaljnivåer.

1. Dra dimensionen Kategori till Färg på kortet Markeringar.
    
    Detta delar upp data i tre markeringar (en för varje dimensionsmedlem) som sedan kodas med färg.
    
    ![Ett diagram som visar korrelationen mellan försäljning och vinst, med en markör som hovrar över en datapunkt för att visa att den punkten representerar kategorin Kontorsmaterial, med en vinst på 122 491 USD och en försäljning på 719 047 USD.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg11.png)
2. Dra dimensionen Län till Detalj på kortet Markeringar.
    
    Nu visas betydligt fler markeringar i vyn. Antalet markeringar är likvärdigt antalet distinkta delstater i datakällan multiplicerat med antalet kategorier.
    
    ![Ett diagram som visar korrelationen mellan försäljning och vinst, med en markör som hovrar över en datapunkt som representerar kategorin Kontorsmaterial i delstaten New York, med en vinst på 25 994 USD och en försäljning på 90 020 USD.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg24.png)

Även om fler markeringar visas nu är mätvärdena fortfarande aggregerade. Så oavsett om det finns en rad i datakällan där Delstat = North Dakota och Kategori = Möbler eller om det finns 100 sådana rader är resultatet alltid en markering.

Kanske utvecklar den här processen vyn i en riktning som du tycker är användbar, eller kanske föredrar du att gå i en annan riktning. Du bestämmer vilka frågor som ska ställas.

### Prova att lägga till fler fält till hyllan Rader och hyllan Kolumner

Återgå till den ursprungliga enmarkeringsvyn och följ de här stegen för att utveckla punktdiagramsvyn genom att lägga till fält till hyllorna Rader och Kolumner.

1. Dra dimensionen Län till hyllan Kolumner.
    
    Även om du släpper Kontinent till höger om SUM(Försäljning) flyttar Tableau det till vänster om SUM(Försäljning). Detta beror på att det inte går att infoga en dimension på en kontinuerlig axel. I stället visas en separat axel för varje dimensionsmedlem i vyn.
    
    ![En visualisering med Delstat och Sum (försäljning) på hyllan Kolumner och Sum (vinst) på hyllan Rader, samt ett diagram som visar försäljning jämfört med vinst per delstat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg26.png)
2. Dra dimensionen Segment till hyllan Rader.
    
    Du har nu en vy som ger en översikt över Försäljning och Vinst över delstater och kundsegment. Det kan vara intressant att hovra över markeringarna i vyn för att se verktygstips för olika segment:
    
    ![Ett diagram som visar korrelationen mellan försäljning och vinst, med en markör som hovrar över en datapunkt som representerar företagssegmentet i Arizona med en förlust på −789 USD och en försäljning på 11 736 USD.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg27.png)

### Prova att dela upp data

Ett annat sätt att ändra det ursprungliga punktdiagrammet med en markering på så att fler markeringar visas är att dela upp data.

Avmarkera alternativet Analys > Lägg till användare till en plats. Om det redan är markerat klickar du på Aggregera mätvärden en gång för att avmarkera det.

![Menyn Analys med Aggregera mätvärden valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg3.png)

Det du gör är att dela upp data, då detta kommando är ett reglage som ursprungligen var aktivt (kryssrutan markerad). Tableau aggregerar data i vyn som standard.

Nu ser du många markeringar, en för varje rad i den ursprungliga datakällan:

![Ett diagram som visar korrelationen mellan försäljning och vinst, med en markör som hovrar över en datapunkt som representerar en vinst på 328 USD och en försäljning på 8 188 USD.](/tableau/current/sv-se/pro/desktop/sv-se/Img/calc_agg25.png)

När du delar upp mätvärden ser du inte längre genomsnittet eller summan av värdena i raderna i datakällan. I stället visas en markering för varje rad i datakällan. Att dela upp data är ett sätt att titta på hela dataytan. Det är ett sätt som gör att du förstår formen på dina data och kan identifiera utstickare. I det här fallet visar vyn att det finns en konsekvent relation mellan försäljning och vinst, vilket indikeras av markeringslinjen som går i en 45-gradig vinkel.