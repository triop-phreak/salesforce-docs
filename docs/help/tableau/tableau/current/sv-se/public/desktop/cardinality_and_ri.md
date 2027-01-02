---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba1d255a4368084167e0d76e5e75c26833757b32206636fdd86f6cddf1b89ce3
title: Kardinalitet och referensintegritet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/cardinality_and_ri.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/cardinality_and_ri.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d0e91f191524d55bdb8c30b8c933e2b33acb952a8c9c49919245eb6d0f849b3
description: Understand cardinality and referential integrity and how they affect Tableau data source performance.
---
[Hoppa till huvudinnehåll](#main-content)

# Kardinalitet och referensintegritet

Konfigurationen av en datakälla kräver, oavsett hur du kombinerar data, kunskap om datastrukturen för varje tabell och om hur de kan kombineras. Det finns flera viktiga element som bör övervägas: 

- **Detaljnivå**: hur detaljerade data är – dess detaljnivå. Du kan se det som ett svar på frågan ”vad definierar en rad?”. Mer information om detaljnivå finns i [Strukturera data för analys](https://help.tableau.com/current/public/desktop/sv-se/data_structure_for_analysis.htm#what-is-a-row)
- **Delat fält**: Det måste finnas minst ett fält som kan användas som en länk mellan tabeller. För en koppling definierar dessa fält _kopplingssatsen_. I relaterade tabeller fastställer de _relationen_.
- **Kardinalitet**: hur många eller hur få unika värden som finns för det delade fältet (unikhet). Mer information finns i nästa avsnitt.
- **Referensintegritet**: ett värde i en tabell garanteras en matchning i den andra tabellen. Med andra ord kan det inte finnas en post i en tabell som inte har en motsvarande post i den andra tabellen. Mer information finns nedan.

## Kardinalitet

_Kardinalitet_ i en enskild kolumn eller ett enskilt fält pekar på hur unika värdena är. Låg kardinalitet innebär att det endast finns ett fåtal unika värden (som till exempel i ett fält för ögonfärg). Hög kardinalitet innebär att det finns många unika värden (som till exempel i ett fält för telefonnummer).

Kardinaliteten är ungefär lika hög i tabellerna, men pekar på huruvida en rad från en tabell _kan_ länkas till mer än en rad i en annan tabell. (Det är viktigt att komma ihåg att kardinalitet inte visar om det finns data som saknas i någon tabell. Att data saknas är referensintegritet. Även om dessa koncept fungerar tillsammans finns det två olika attribut i relationen.)

Alternativen är en-till-en, en-till-många, många-till-en och många-till-många.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 75%;"><col style="width: 25%;"></colgroup><tbody><tr><td><p><b>En-till-en</b></p><ul><li><i>Definition</i>: Varje värde i det delade fältet i en tabell relaterar till <b>högst</b> ett värde i det delade fältet i den andra tabellen.&nbsp;</li><li><i>Förkortning</i>: 1:1</li></ul><p><i>Exempel</i>: Varje bil har en egen registreringsskylt och en registreringsskylt är specifik för en enskild bil. Bil-till-registreringsskylt är en-till-en.</p><p>Observera att även om en bil är oregistrerad eller om en registreringsskylt inte har tilldelats en bil, så beskrivs den avvikelsen av referensintegriteten. En bil kan endast ha en registreringsskylt och en registreringsskylt kan endast tilldelas en bil, så kardinaliteten förblir en-till-en.</p></td><td><p>&nbsp;</p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/1-1.png" alt="Ett vågrätt stapeldiagram med tre färgade staplar."></td></tr><tr><td><p><b>En-till-många</b> eller <b>Många-till-en</b></p><ul><li><i>Definition</i>: Varje värde i det delade fältet i en tabell kan relateras till flera rader i den andra tabellen (det värdet upprepas i den andra tabellen).</li><li><i>Förkortning</i>:&nbsp;m:1 eller 1:m</li><li>Tabellordningen bestämmer om det är många-till-en eller en-till-många (likt vänster och höger kopplingar).</li></ul><p><i>Exempel</i>: Många anställda har samma chef. Anställda-till-chef är många-till-en. Chef-till-anställda är en-till-många.</p></td><td><p>&nbsp;</p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/1-M.png" alt="Ett flödesschema med sex stycken sammankopplade pastellfärgade rutor."><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/M-1.png" alt="Ett exempel på en en-till-många-relation."></p></td></tr><tr><td><p><b>Många-till-många</b></p><ul><li>Flera värden i det delade fältet i en tabell kan relateras till flera rader i den andra tabellen (värden i det delade fältet kan upprepas i flera rader i vilken tabell som helst).</li><li>Förkortas m:m.</li><li>Det här är standardinställningen om inga andra inställningar identifieras i datakälla.</li></ul><p><i>Exempel</i>: En skådespelare spelar i många filmer och en film innehåller många skådespelare. Skådespelare-till-film är många-till-många. Flera böcker kan köpas i samma transaktion och en bok kan köpas flera gånger. ISBN-till-Order-ID är många-till-många.</p></td><td><p>&nbsp;</p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/M-M.png" alt="Ett exempel på en många-till-många-relation."></td></tr></tbody></table>

Kardinalitet kan anges i inställningarna Prestanda-alternativ. Mer information finns i [Optimera relationssökningar med prestandaalternativ](https://help.tableau.com/current/public/desktop/sv-se/datasource_relationships_perfoptions.htm).

## Referensintegritet

Det finns ett koncept som kallas referensintegritet, vilket innebär att en rad i en tabell alltid har en matchande rad i den andra tabellen, baserat på värdet i de delade fälten. Om databasen inte innehåller några poster för bilar utan registreringsskyltar eller registreringsskyltar utan bilar har den relationen referensintegritet.

I Tableau konfigureras referensintegritet på båda sidor av relationen. I inställningarna Prestanda-alternativ innebär Vissa poster matchar att det inte finns (eller att du inte vet om det finns) referensintegritet. Alla poster matchar innebär att det finns referensintegritet. Standardinställningen är att inte anta referensintegritet (Vissa poster matchar).

Mer information finns i [Optimera relationssökningar med prestandaalternativ](https://help.tableau.com/current/public/desktop/sv-se/datasource_relationships_perfoptions.htm).

## Testa dig själv

Kan du definiera kardinaliteten och referensintegriteten för varje diagram? Vad innebär detta i ord? 

Exempel:

 ![](/tableau/current/sv-se/public/desktop/sv-se/Img/cardinality_RI_example.png)

Om vi ställer in tabellen till vänster som böcker och tabellen till höger som författare länkade via Författar-ID, översätt diagrammet till ord: 

- **En bok kan ha flera författare** (de lila posterna visar en rad i boktabellen till vänster som motsvarar flera poster i författartabellen till höger).
- **Inga författare har mer än en bok** (varje författarpost till höger leder endast till en bokpost till vänster).
- **Det finns inga böcker utan författare** (alla poster till vänster motsvarar en post till höger).
- **Det kan hända att vissa författare inte har några böcker** (den grå författarposten till höger har ingen motsvarande bokpost till vänster).

_Klicka på varje del nedan för att expandera._

Kontrollera dina kunskaper

![](/tableau/current/sv-se/public/desktop/sv-se/Img/cardinality_RI_tryit.png)

Lösning

![](/tableau/current/sv-se/public/desktop/sv-se/Img/cardinality_RI_solution.png)

## Varför spelar det någon roll?

Att korrekt konfigurera kardinaliteten eller referensintegriteten kan förbättra prestandan genom frågeoptimering. Felaktiga konfigurationer däremot kan leda till problem med aggregering, på grund av förlorade eller duplicerade data. Standardinställningarna för prestanda-alternativ är Många för kardinalitet och Vissa poster matchar för referensintegritet. Dessa inställningar bör endast justeras om du är säker på egenskaperna hos dina data.

Mer information om hur Tableau hanterar varje inställning finns i [Vad inställningarna för kardinalitet och referensintegritet innebär](https://help.tableau.com/current/public/desktop/sv-se/datasource_relationships_perfoptions.htm#OptionalSettings).

### Ett exempel i Tableau

Låt oss se vad som händer när kardinalitet konfigureras felaktigt.

**Obs!** I följande exempel används en delmängd tabeller från [Datauppsättningen Bookshop](https://help.tableau.com/current/public/desktop/sv-se/bookshop_data.htm). Du kan [ladda ner arbetsboken](https://help.tableau.com/samples/en-us/bookshop/cardinality_RI.twbx) för att följa med, eller ladda ner rådata för att skapa datakällan på egen hand. De tabeller som används är **Bok**, **Info** och **Utgåva** från _Bookshop.xlsx_ (bara några fält) samt **Biblioteksprofil** och **Katalog** från _BookshopLibraries.xlsx_.

Tabellerna Bok och Info har ett en-till-en-förhållande – Info är i princip extra kolumner för tabellen Bok. Därför är det, även om de hade kunnat relateras, logiskt att koppla samman dem för att skapa en ny logisk tabell som innehåller alla kolumner. Utgåva har ett många-till-en-förhållande med den här kombinerade tabellen, då det kan finnas flera utgåvor av en enskild bok, vanligtvis i olika format. (Observera att diagrammet nedan visar relationen från tabellen Bok+Info till Utgåva, så förhållandet är en-till-många.)

Utgåva relaterar till Katalog som en-till-många genom ISBN. Tabellerna Katalog och Biblioteksprofil har ett många-till-många-förhållande genom Biblioteks-ID. En viktig poäng är att tabellen Biblioteksprofil har flera rader per bibliotek, en för varje personaltyp (Bibliotekarie, Biblioteksassistent och Bibliotekstekniker). Mer information om strukturen för dessa tabeller finns i [Datauppsättningen Bookshop](https://help.tableau.com/current/public/desktop/sv-se/bookshop_data.htm).

![](/tableau/current/sv-se/public/desktop/sv-se/Img/bookshop_schema_manytomany.jpeg)

#### Rätt inställningar

När relationen Katalog–Biblioteksprofil är korrekt konfigurerad kan vi göra en enkel visualisering som visar antalet anställda för varje bibliotek för flera böcker. Det här är en ganska löjligt visualisering, men den visar tydligt själva poängen. Idle Hour Library har 130 anställda oavsett vilken bok vi talar om. Det finns tre värden för personaltyp, så varje totalsumma utgörs av tre poster (numret inom parentes).

![](/tableau/current/sv-se/public/desktop/sv-se/Img/mm_right.png)

**Personalantal efter bibliotek och titel. (Siffrorna inom parentes anger antalet poster i varje markering.)**

#### Fel inställningar: en-till-en

När relationen felaktigt konfigureras till en-till-en paras varje titel i Katalog ihop med endast en post i tabellen Biblioteksprofil (som framgår av antalet poster inom parentes).

![](/tableau/current/sv-se/public/desktop/sv-se/Img/mm_wrong11.png)

**Personalantal efter bibliotek och titel. (Siffrorna inom parentes anger antalet poster i varje markering.)**

Ovan ser vi att varje bibliotek endast visar det minsta antalet anställda. (Se numren i fetstil i visualisering nedan. Det lägsta antalet anställda är det antal som återspeglas i visualiseringen Antal anställda.)

![](/tableau/current/sv-se/public/desktop/sv-se/Img/staffcounts.png)

**Personal efter typ och bibliotek.**

Mer information om hur relationer blir kontextuella kopplingar för en visualisering finns i [Introducing the new data modeling in Tableau](https://www.tableau.com/sv-se/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model) i Tableaus blogg.

#### Fel inställning: koppling

Medan det finns metoder för att kringgå den här sortens problem (LOD-uttryck är en vanlig metod), kan koppling av tabeller som har olika detaljnivå eller ”många” i kardinaliteten leda till duplicering. Här är antalet anställda korrekt för titlar som endast har ett format, men för de böcker som har två format i tabellen Utgåva förs dupliceringen vidare till antalet anställda (notera att antalet poster inom parentes är sex i stället för det korrekta antalet tre).

![](/tableau/current/sv-se/public/desktop/sv-se/Img/mm_wrong_join.png)

**Personalantal efter bibliotek och titel. (Siffrorna inom parentes anger antalet poster i varje markering.)**

#### Fel inställning: felaktigt antagande av referensintegritet

Att tala om för Tableau att det finns referensintegritet (alla poster matchar) när så inte är fallet kan leda till sänkta värden. I det här fallet liknar de två visualiseringarna varandra, men den till höger kommer från en datakälla som har konfigurerats till att anta referensintegritet. I den visualiseringen visas inte null-värdena. Medan detta kan vara okej under vissa omständigheter är det viktigt att förstå vad null-värdena representerar. Här, där visualiseringen visar antalet utgåvor i varje bibliotek, indikerar null-värdena två utgåvor som finns i tabellen Utgåva men som inte finns på något bibliotek. Detta kan vara en viktig miss, och det är en miss som ett felaktigt antagande av referensintegritet skulle leda till.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/ri_comparison.png)

[Utforska arbetsboken](https://help.tableau.com/samples/en-us/bookshop/cardinality_RI.twbx) och dess datakällor för att se vilka andra problem som kan komma att uppstå ur felaktigt kombinerade tabeller.

## Prestandainverkan

Om felaktig konfiguration av dessa inställningar kan leda till att data missas eller dupliceras, varför tillåter Tableau att de ändras överhuvudtaget? I många fall kan och bör du låta standardinställningarna vara: relatera tabeller i ställer för att koppla samman dem, låt kardinaliteten vara många-till-många och anta inte referensintegritet. Särskilt om du är osäker på vilka inställningar som är rätt.

Men kardinalitet och referensintegritet är Prestanda-alternativ för att standardinställningarna kan ha en inverkan på prestandan. Om du är säker på strukturen för dina data kan korrekt konfiguration av inställningarna öka hastigheten i genomförandet av en fråga.

### Under huven

**Obs!** I det här avsnittet används liknelser med andra tekniker för datakombination för att tillhandahålla ett begreppsmässigt ramverk. Det är inte en teknisk beskrivning av hur Tableau använder prestandainställningarna för relationer.

**Kardinalitet**

Kardinaliteten för relationen har en inverkan på när aggregering sker. Detta kan ses som kombination. Datakombination frågar två datakällor oberoende av varandra. Varje datakälla aggregeras efter behov till önskad detaljnivå för vyn, oaktat den andra datakällan. För relationer har kardinalitetsinställningen en inverkan p huruvida aggregering sker före eller efter kopplingen.

I exemplet ovan innebär inställningen Många att antalet anställda på varje bibliotek aggregeras innan data kombineras med bokinformationen, vilket säkerställer att varje bok har korrekt antal. När kardinaliteten var felaktigt inställd på En aggregerades inte antalet anställda innan det kombinerades med bokdata, vilket ledde till felaktiga värden.

Observera att inte bara visas felaktiga värden, utan alla värden tilldelas personaltypen Bibliotekarie, trots att de hämtas från alla tre personaltyper. Felkonfiguration av den här inställningen kan leda till oförutsägbara och felaktiga värden. Den här filtreringen av resultat sker endast när ett fält från en annan tabell på den andra sidan av den felaktigt inställda relationen används i vyn.

![](/tableau/current/sv-se/public/desktop/sv-se/Img/1-1aggregation.png)

Om värdena är unika kan Tableau ta bort den förkopplade aggregeringen om detta optimerar frågan.

**Referensintegritet**

Även om referensintegritet avser en inställning för relationer kan den ses som en kopplingstyp. En komplett yttre koppling bevarar alla poster, oavsett om det finns en matchning i den andra tabellen eller inte, men detta görs på bekostnad av prestanda. Om du är osäker på om poster kommer att gå förlorade är en yttre koppling det säkraste alternativet. Så här behandlas tabeller när det inte är säkert att det finns referensintegritet (Vissa poster matchar).

En inre koppling bevarar endast de poster som har en matchning i båda tabeller, och poster som inte finns i någon av tabellerna försvinner. Om du är säker på att en inre koppling inte kommer att ta bort viktiga data är detta alternativet effektivare. Om Prestanda-alternativ har ställts in på Alla poster matchar antas referensintegritet och kopplingar utförs utan tanke på omatchade värden.

En felaktig referensintegritetsinställning kan ha en filterliknande effekt på kombinerade data, då omatchade värden tas bort. Mer information om kraften i att bevara omatchade poster finns i [Asking questions across multiple related tables](https://www.tableau.com/sv-se/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables) i Tableaus blogg. Mer information om kopplingstyper finns i [Koppla dina data](https://help.tableau.com/current/public/desktop/sv-se/joining_tables.htm).

## Behåll standardinställningarna

Om analysen har godtagbar prestanda rekommenderar vi starkt att du behåller standardinställningarna för prestanda-alternativ, d.v.s. många-till-många och att inte anta referensintegritet. Kraften i relationer kommer från förmågan att tillhandahålla korrekta, kontextuellt lämpliga resultat baserade på de tabeller som används i analysen. Om du ändrar dessa inställningar tar du bort den [semantiska flexibiliteten i relationer](https://www.tableau.com/sv-se/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model).