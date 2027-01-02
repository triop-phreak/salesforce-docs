---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e700e6389a444f5dd8819329f9d446fa68d8806c893b3aac370ab9c43fbfc761
title: Formatera nummer och null-värden
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/formatting_specific_numbers.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/formatting_specific_numbers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0148dda4cbaae7c1d92121991babc95217c03eb1ad6867e5eada664e5e559c2b
description: Format numbers and null values, including custom number formats and currency.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Formatera nummer och null-värden

Du kan ange formatet för numeriska värden som visas i din visualisering, inklusive mätvärden, dimensioner, parametrar, beräknade fält och axeletiketter.När du anger ett nummerformat kan du välja från en uppsättning standardformat, såsom nummer, valuta, vetenskapligt och procentandel.Du kan också definiera ett anpassat nummerformat där du kan inkludera specialtecken.

När ett mått innehåller null-värden kan du använda formatering för att hantera null-värdena på ett annat sätt, som att ersätta null-värden med nollor eller dölja dem.

## För Tableau Desktop

### Ange ett nummerformat

1. Högerklicka (kontroll-klicka på Mac) på ett nummer i vyn och välj Format.
2. I rutan Format klickar du på listrutemenyn Siffror.
3. Ange ett nummerformat.
    
    Vissa format kräver ytterligare inställningar.Om du till exempel väljer Vetenskapligmåste du också ange antalet decimaler.
    
    ![En formateringsruta med alternativ för att välja antalet decimaler för vetenskapliga tal.](/tableau/current/sv-se/public/desktop/sv-se/Img/numbers1.png)

Här är de nummerformat och relaterade alternativ som är tillgängliga i Tableau.

<table class="table--plain"><tbody><tr><td style="text-align: center;">NUMMERFORMAT</td><td style="text-align: center;">FORMATALTERNATIV</td></tr><tr><td><b>Automatiskt</b>: Formatet väljs automatiskt baserat på antingen det format som har angetts av datakällan eller på de data som inkluderas i fältet.</td><td>Inget.</td></tr><tr><td><b>Nummer (Standard)</b>: formatet är baserat på valt språk.</td><td><b>Plats</b>: Ändringar i nummerformat baserat på vald geografisk plats.</td></tr><tr><td><b>Nummer (anpassat)</b>: Formatet anpassas efter ditt val.</td><td><p><b>Decimaler</b>: antalet decimaler som ska visas.</p><p><b>Negativa värden</b>: hur negativa värden ska visas.</p><p><b>Enheter</b>: numret visas i de angivna enheterna.Om numret till exempel är 20&nbsp;000 och enheterna är tusental, visas numret som 20K.</p><p><b>Prefix/suffix</b>: tecken som föregår och följer ett visat nummer.</p><p><b>Inkludera tusentalsavgränsare</b>: om numret ska visa avgränsare vid varje tusental (exempel: 100&nbsp;000 eller 100000).</p></td></tr><tr><td><b>Valuta (Standard)</b>: format och valutasymbol baseras på vald plats.</td><td><b>Plats</b>: valutaformat baserat på den valda geografiska platsen.</td></tr><tr><td><b>Valuta (anpassad)</b>: Format och valutasymbol anpassas efter till val.</td><td><p><b>Decimaler</b>: antalet decimaler som ska visas.</p><p><b>Negativa värden</b>: hur negativa värden ska visas.</p><p><b>Enheter</b>: numret visas i de angivna enheterna.Om numret till exempel är 20&nbsp;000 och enheterna är tusental, visas numret som 20K.</p><p><b>Prefix/suffix</b>: tecken som föregår och följer ett visat nummer.</p><p><b>Inkludera tusentalsavgränsare</b>: om numret ska visa avgränsare vid varje tusental (exempel: 100&nbsp;000 eller 100000).</p></td></tr><tr><td><b>Vetenskaplig</b>: siffror visas i vetenskaplig notation.</td><td><b>Decimaler</b>: antalet decimaler som ska visas.</td></tr><tr><td><b>Procent</b>: siffror visas som en procentandel med procentsymbolen.Värdet 1 tolkas som 100&nbsp;% och 0 som 0&nbsp;%</td><td><b>Decimaler</b>: antalet decimaler som ska visas.</td></tr><tr><td><b>Anpassat</b>: format baseras helt på vad som anges i formatalternativen.</td><td><b>Anpassat</b>: skriv in det format du vill använda, inklusive specialtecken (valfritt).Mer information finns i ”Definiera ett anpassat nummerformat”.</td></tr></tbody></table>

### Skala värden automatiskt

Med en `[scale]`\-token kan du formatera anpassade nummersträngar för att skala värden dynamiskt och lägga till korrekta SI-suffix (International System of Unit) baserat på deras storhet.

Denna token passar perfekt när ett enskilt fält sträcker sig över flera storheter (som tusen och miljoner), vilket säkerställer att alla värden visas tydligt i ett läsbart format och undanröjer behovet av en enhetlig enhet för kolumnen.

Medan visningsenheter (som tusen, miljoner eller miljarder) använder en enda fast enhet för alla värden i ett fält, så använder `[scale]`\-token dynamisk skalning för individuella värden.

- **Visningsenheter**: bäst för att få enhetliga enheter för alla tal.
- **`[scale]`\-token**: bäst för adaptiv formatering på värdenivå inom ett enskilt fält.

#### Så här fungerar `[scale]`\-token

När du använder en `[scale]`\-token på ett anpassat format utlöses följande process:

- Tableau utvärderar varje datapunkt individuellt.
- Värdena divideras med potenser med 1 000 som bas efter behov.
- Utdata får ett matchande SI-suffix.

#### Exempel på formatering av skalade värden

Med 0.0`[scale]`:

- 12 återges som 12.0
- 1,000 återges som 1.0k
- 1,500,000 återges som 1.5M
- 2,300,000,000 återges som 2.3G
- 0.004 återges som 4.0m

#### Använd `[scale]` i en anpassad värdesträng

1. Högerklicka (kontrollklicka på macOS) på målnumret i vyn och välj Formatera.
2. Navigera till rutan Formatera, öppna listrutemenyn Nummer och välj Anpassat.
3. Infoga `[scale]`\-token i rutan Formatera (till exempel `0.0[scale]`).

#### Viktiga kommentarer om suffix och enheter

- `[scale]` använder standardiserade SI-prefix, inklusive `k`, `M`, `G` och `T` för större enheter samt `m`, `µ` och `n` för mindre enheter.
- SI-enhetsprefix skiljer sig från standardetiketter för visningsenheter.Till exempel så visas 1 000 000 000 med `G` (giga) i stället för `B` (miljarder).
- `[scale]`\-token skrivs direkt i textsträngen för anpassad nummerformatering.

### Definiera ett anpassat nummerformat

Så här använder du ett anpassat nummerformat i din visualisering:

1. Högerklicka (kontroll-klicka på Mac) på ett nummer i vyn och välj Format.
2. I rutan Format klickar du på listrutemenyn Nummer och väljer Anpassat.
3. I fältet Format definierar du dina formateringspreferenser med följande syntax: `Positive number format;Negative number format;Zero values`.

Tänk på följande när du definierar din nummerformatskod:

- Du kan specificera formateringen för upp till tre typer av nummer i följande ordning: positiva nummer, negativa nummer och nollor.
- Varje nummertyp måste separeras med ett semikolon (;).
- Om du endast anger en nummertyp används formatet för den typen för alla nummer.
- Om du anger två nummertyper tillämpas formatet för den första typen på positiva nummer och nollor, medan formatet för den andra typen tillämpas på negativa nummer.
- Om du hoppar över typer i din nummerformatskod måste du inkludera ett semikolon (;) för var och en av typerna som saknas.

#### Exempel på anpassade nummerformat

Se följande tabell för exempel på vanliga anpassade nummerformatskoder som du kan använda i din visualisering.

Syntaxen har tre delar: `<positive number format>;<negative number format>;<zero format>` separerade med semikolon.

<table class="table--plain"><tbody><tr><td style="text-align: center;">ANVÄNDNINGSFALL</td><td><p style="text-align: center;">NUMMERKODSYNTAX</p></td><td style="text-align: center;">EXEMPELUTDATA</td></tr></tbody><tbody><tr><td>Visa endast positiva värden</td><td><p>#,##; ;</p><p>(observera blanksteget efter andra och tredje semikolonet)</p></td><td>Positiva värden: 1,234<br>Negativa värden: (endast blanksteget visas)<br>Nollvärden: (endast blanksteget visas)</td></tr><tr><td>Visa endast negativa värden</td><td>;-#,##;</td><td>Positiva värden: (ingenting visas)<br>Negativa värden: -1,234<br>Nollvärden: (ingenting visas)</td></tr><tr><td>Visa endast nollvärden</td><td>;;0;</td><td>Positiva värden: (ingenting visas)<br>Negativa värden: (ingenting visas)<br>Nollvärden: 0</td></tr><tr><td>Dölj nollvärden</td><td>#,###;-#,###;;</td><td>Positiva värden: 1,234<br>Negativa värden: -1,234<br>Nollvärden: (ingenting visas)</td></tr><tr><td>Visa negativa värden inom parentes</td><td>#,###;(#,###);;</td><td>Positiva värden: 1,234<br>Negativa värden: (1,234)<br>Nollvärden: (ingenting visas)</td></tr><tr><td>Lägg till ett teckenprefix till ett värde</td><td>$#,###.##;-$#,###.##;$0;</td><td>Positiva värden: $1,234.56<br>Negativa värden: -$1,234.56<br>Nollvärden: $0</td></tr><tr><td>Lägg till ett teckensuffix till ett värde</td><td>#%;-#%;0%;</td><td>Positiva värden: 12%<br>Negativa värden: -34%<br>Nollvärden: 0%</td></tr><tr><td>Lägg till textdeskriptorer</td><td>"$"#,#" överskott ";"$"-##" brist "; "$"0;</td><td>Positiva värden: $1,234 överskott<br>Negativa värden: $-1,234 underskott<br>Nollvärden: $0</td></tr></tbody></table>

Det finns flera sätt att anpassa ditt nummerformat för att passa dina behov.Mer vägledning och exempel på koder finns i [Överse riktlinjer för anpassning av talformat](https://support.microsoft.com/sv-se/office/review-guidelines-for-customizing-a-number-format-c0a1d1fa-d3f4-4018-96b7-9c9354dd99f5) i Microsofts kunskapsbas.

**Obs!** Det finns små avvikelser mellan alternativen som beskrivs av Microsoft och dem som finns tillgängliga i Tableau.Till exempel är anpassade nummerformat som justerar text inom kolumner inte relevanta i Tableau.Dessutom är anpassade nummerformat för att färgkoda text inte tillämpliga eftersom du kan tillämpa färg på text med kortet Markeringar.(Mer information om tillämpning av färg finns i [Kontrollera utseendet på markeringar i vyn](https://help.tableau.com/current/pro/desktop/sv-se/viewparts_marks_markproperties.htm).)Se till att endast använda anpassade nummerformat som är tillämpliga i Tableau.

#### Inkludera specialtecken i ett anpassat nummerformat

En av fördelarna med anpassad nummerformatering är möjligheten att inkludera specialtecken eller symboler.Symboler kan göra det lättare att snabbt förstå jämförelser mellan mätvärden och beräkningar i din visualisering.

Låt oss till exempel säga att du vill visa en månad-till-månad-jämförelse av vinster för tre av ditt företags mest sålda produkter.Istället för att använda standardetiketten för att visa att vinsten för dessa produkter ändrades med +5 %, -2 % och 0 % från förra månaden, kan du ställa in det anpassade nummerformatet så här för att visa ändringarna som ▲5%,▼2% och ►0.

![Anpassat nummerformat definierat med specialtecken](/tableau/current/sv-se/public/desktop/sv-se/Img/CustomNumberFormatCode.png)

### Ange standardnummerformat för ett fält.

Högerklicka (Control+klick på Mac) på fältet i rutan Data och välj Standardegenskaper \> Talformat.

I den efterföljande dialogrutan anger du ett talformat som ska användas när fältet läggs till i vyn.Standardformatet för tal sparas med arbetsboken.Det exporteras också när du exporterar anslutningsinformationen.

**Obs!** Formateringsnummer som används i rutan Format åsidosätter alla nummerformateringar som används på andra ställen.

### Formatera ett mätvärde som valuta

Vyn i följande bild visar vinst över tid.Observera att vinstsiffrorna på den vertikala axeln inte är formaterade som valuta.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/FormattingNumbersDates_InitialView.png)

**Så här formaterar du siffrorna som valuta:**

1. Högerklicka på Vinst-axeln och välj **Format**.
    
    ![](/tableau/current/sv-se/public/desktop/sv-se/Img/FormattingNumbersDates_FormatAxis.png)
2. På fliken Axel i rutan Format, under Skala, väljer du listrutemenyn **Siffror** och väljer sedan något av följande:
    
    **Valuta (standard)** för att lägga till ett dollartecken och två decimaler till siffrorna.
    
    ![](/tableau/current/sv-se/public/desktop/sv-se/Img/FormattingNumbersDates_FormatCurrency.png)
    
    **Valuta (anpassad)** för att ange antalet decimaler, hur negativa värden ska visas, enheterna, om ett prefix eller suffix ska inkluderas samt om ett skiljetecken ska inkluderas.

### Använd språk för att ange nummerformat

Som standard använder Tableau datorns plats- och språkinställningar för att formatera siffror.Du kan emellertid uttryckligen ställa in en annan plats i rutan **Format**.

Följande steg visar hur du ställer in schweizisk tysk valuta med samma vy som i föregående avsnitt.

1. Högerklicka på Vinst-axeln och välj **Format**.
2. På fliken Axel, under Skala, markerar du listrutemenyn **Siffror** och väljer sedan **Valuta (standard)**.
3. I listrutemenyn **Språkzon** visas objekt i ett **språkformat (land)**.I det här exemplet väljer du **Tyska (Schweiz)**.Vyn uppdateras för att visa försäljningssiffrorna i schweiziska franc, formaterade för det tyska språket.

**Tips:** Du kan ändra standardvalutainställningen så att varje gång du drar mätvärdet Vinst till en vy används de inställningar du vill ha.I rutan Data högerklickar du på **Vinst** (eller annat penningmätvärde) och väljer sedan **Standardegenskaper** > **Talformat**.Formatera sedan fältet enligt ovan.

### Formatera nullvärden

Om ett mätvärde innehåller null-värden ritas de vanligtvis ut som noll i en vy.Ibland ändras då emellertid vyn, och det vore bättre att helt enkelt undertrycka nullvärden helt och hållet.Du kan formatera varje mätvärde för att hantera nullvärden på ett unikt sätt.

**Så här formaterar du nullvärden för ett specifikt fält:**

1. Högerklicka på fältet i vyn som har nullvärdet (kontroll-klicka på Mac) och välj Format.
2. Gå till fliken **Ruta**.
3. I området Specialvärden anger du om du vill visa nullvärdet med hjälp av en indikator i vyns nedre högra hörn, rita upp det med ett standardvärde (t.ex. noll för nummerfält), dölja värdet men koppla ihop linjen, eller dölja och bryta linjen för att indikera att ett nullvärde finns.
    
    ![En formateringsruta med alternativ för hur man visar null-värden.](/tableau/current/sv-se/public/desktop/sv-se/Img/nullvalues3.png)
4. Om du anger text i fältet **Text** visas den i vyn för ett nullvärde när markeringsetiketter är aktiverade.Se [Visa, dölj och formatera markeringsetiketter](https://help.tableau.com/current/pro/desktop/sv-se/annotations_marklabels_showhideworksheet.htm#show-and-hide-individual-mark-labels) .

**Obs!** Området Specialvärden är inte tillgängligt för dimensioner eller diskreta mätvärden.

## För Tableau Server eller Tableau Cloud

### Ange ett nummerformat

När du skriver en vy på webben kan du ange talformatet för ett fält som används i vyn.

1. I redigeringsläget för webben högerklickar du på ett mätvärde i vyn och väljer **Formatnummer**.
    
    ![En snabbmeny för mätvärde med alternativ för att formatera siffror.](/tableau/current/sv-se/public/desktop/sv-se/Img/format_numbers_web1.png)
2. Välj ett talformat i dialogrutan som visas.
    
    Vissa format ger ytterligare inställningar.Om du till exempel väljer Valuta kan du också ange antalet decimaler och enheter samt om du vill inkludera skiljetecken, till exempel kommatecken.
    
    I det här exemplet formateras försäljning som en valuta med noll decimaler och i enheter om tusen (k).Försäljningsnummer i vyn uppdateras med dessa inställningar.Etiketter och verktygstips uppdateras också.
    
    ![En listrutemeny med alternativ för att formatera nummer som automatiska, standardnummer, anpassade nummer, standardvaluta, anpassad valuta, procent, vetenskapliga eller anpassade.](/tableau/current/sv-se/public/desktop/sv-se/Img/format_numbers_web2.png)
    
    Här är de nummerformat och relaterade alternativ som är tillgängliga i Tableau.
    
    <table class="table--plain"><tbody><tr><td style="text-align: center;">NUMMERFORMAT</td><td style="text-align: center;">FORMATALTERNATIV</td></tr></tbody><tbody><tr><td><b>Automatiskt</b>: Formatet väljs automatiskt baserat på antingen det format som har angetts av datakällan eller på de data som inkluderas i fältet.</td><td>Inget.</td></tr><tr><td><b>Nummer (anpassat)</b>: Formatet anpassas efter ditt val.</td><td><p><b>Decimaler</b>: antalet decimaler som ska visas.</p><p><b>Enheter</b>: numret visas i de angivna enheterna.Om numret till exempel är 20&nbsp;000 och enheterna är tusental, visas numret som 20K.</p><p><b>Inkludera avgränsare</b>: om numret ska visa avgränsare vid varje tusental (exempel: 100&nbsp;000 eller 100000).</p></td></tr><tr><td><b>Valuta (anpassad)</b>: Format och valutasymbol anpassas efter till val.</td><td><p><b>Decimaler</b>: antalet decimaler som ska visas.</p><p><b>Enheter</b>: numret visas i de angivna enheterna.Om numret till exempel är 20&nbsp;000 och enheterna är tusental, visas numret som 20K.</p><p><b>Inkludera avgränsare</b>: om numret ska visa avgränsare vid varje tusental (exempel: 100&nbsp;000 eller 100000).</p></td></tr><tr><td><b>Procent (anpassad)</b>: siffror visas i procent med procentsymbolen.Värdet 1 tolkas som 100&nbsp;% och 0 som 0&nbsp;%</td><td><b>Decimaler</b>: antalet decimaler som ska visas.</td></tr><tr><td><b>Vetenskaplig (anpassad)</b>: siffror visas i vetenskaplig notation.</td><td><b>Decimaler</b>: antalet decimaler som ska visas.</td></tr></tbody></table>