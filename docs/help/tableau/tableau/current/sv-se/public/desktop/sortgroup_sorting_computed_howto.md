---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5194745a4cdf4f03d50de7160260a9c2f1fda3b48806c1efcde4f538d70b16fb
title: Sortera data i en visualisering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/sortgroup_sorting_computed_howto.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/sortgroup_sorting_computed_howto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 67dce391545a26ead6df533ce29ecd4e783dcd8775d65a89dbdd2e3d9099f234
description: Sort data in a Tableau visualization using axis, header, or toolbar options.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Sortera data i en visualisering

Det finns många sätt att sortera data på i Tableau.När du visar en visualisering kan data sorteras med ett enda klicka från en axel, en rubrik eller en fältetikett.I redigeringsmiljön finns ytterligare sorteringsalternativ, såsom manuell sortering i rubriker och förklaringar med sorteringsikonerna i verktygsfältet eller sortering från sorteringsmenyn.

> [!TIP]
> 
> **Tips**: Om du vill utforska dem på egen hand kan du ladda ner [arbetsboken](https:\\mkt.tableau.com\Help\Sorting.twbx) som används för de här exemplen (Tableau Desktop krävs).

## Sortera snabbt och lätt från en axel, rubrik eller fältetikett

Det finns flera sätt att sortera en visualisering på, med ett klick på en sorteringsknapp.

**Ett** klick sorterar i fallande ordning, **två** klick sorterar i stigande ordning och **tre** klick rensar sorteringen.

![Sorteringsikonernas lägen i en visualisering.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_quicksorticons.png)

Sorteringsikoner visas på en fältetikett (nyans), en rubrik (ljusgrön) eller en axel (mätvärde A)

Sorteringen uppdateras om underliggande data ändras.

### Sortera från en axel

1. Hovra över en numerisk axel för att visa sorteringsikonen.
2. Klicka på ikonen för att sortera.

![Sortera från en axel.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_fromaxis.png)

Sortering: Färg sorteras inom varje Nyans i fallande ordning för Mätvärde A

Sorteringen här tillämpas sorteringen på **Färg** (sorterar raderna) utifrån värdena för **Mätvärde A**. Om det finns hierarkiska dimensioner som Nyans > Färg, så tillämpas sorteringen på den innersta dimensionen.I det här exemplet sorteras **Färg** inuti **Nyans** .Mörk magenta kan inte sorteras längst upp i visualiseringen eftersom den måste hållas inom ramen för nyansen Lila.

### Sortera från en rubrik

1. Hovra över en rubrik för att visa sorteringsikonen.Alternativt kan du klicka på en rubrik för att visa verktygstipset, som innehåller sorteringsalternativ.
2. Klicka på ikonen för att sortera.

![Sortera från en rubrik.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_fromheader.png)

Sortering: Material sorteras i fallande ordning för Mätvärde B för Grön.

Den här sorteringen tillämpas på **Material** (sorterar ordningen av kolumner – Färg, Tyg, och Papper) utifrån Mätvärde B:s värden för Grön, eftersom den rubriken användes för sorteringen.

### Sortera från en fältetikett

1. Hovra över en fältetikett för att visa sorteringsikonen.
    
    Sorteringsikonen för en fältetikett skiljer sig något från en rubrik eller axel.Standardalternativet är att sortera i bokstavsordning, men det finns även en meny där du kan välja att sortera efter ett fält i vyn.
    
    ![Sortera från en fältetikettmeny.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_fieldlabelmenu.png)
2. Klicka på ikonen A–Ö ![en ikon som visar ett A staplat över ett Ö med en nedåtpil bredvid bokstäverna](/tableau/current/sv-se/public/desktop/sv-se/Img/icon_sort_az.png)för att sortera i bokstavsordning.Du kan också klicka på menyn för att välja ett fält att sortera efter.Ikonen växlar till fältikonen och du kan klicka för att sortera.

![Sortera från en fältetikett.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_fromfieldlabel.png)

Sortering: Nyanser sorteras i fallande ordning efter Mätvärde B.

Sorteringen här tillämpas på den yttersta dimensionen (Nyans) utifrån totalsumman för Mätvärde B (Mätvärde B aggregeras för alla färger inom varje nyans och det sammanslagna värdet används för sortering av Nyans).Därför är Lila först, sedan Grön, sedan Blå.)

### Saknade sorteringsikoner

Om sorteringsikonerna inte visas kan det hända att den här funktionen har inaktiverats eller att det inte är möjligt att sortera vyn.Sorteringsikoner är inte tillgängliga på axlarna i punktdiagram eller för tabellberäkningar.Till exempel går det inte att sortera punktdiagram från en numerisk axel, då markeringarnas position bestäms av data.

## Sorteringsalternativ under redigering

I redigeringsmiljöer finns det fler alternativ.

### Sortera från verktygsfältet

1. Välj den dimension som du vill sortera.
    
    Om du inte väljer ett fält innan du sorterar sorteras den djupaste dimensionen som standard.
2. Tryck på önskad sorteringsknapp (stigande eller fallande) i verktygsfältet.

![Sortera rader från verktygsfältet.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_fromtoolbar.gif)

I det här exemplet sker sorteringen efter **Nyans** om inte fältet **Material** väljs innan sorteringen utförs.Sorteringen via verktygsfältet tillämpas även på mätvärdet längst till vänster, i det här fallet Mätvärde B. För att sortera efter Mätvärde A måste du invertera mätvärdesordningen på hyllan Kolumner först, eller använda en annan sorteringsmetod.Det här exemplet visar effekten av att sortera efter material.Nyans tas bort från vyn.

### Sortera genom att dra och släppa

Sortera manuellt genom att välja en rubrik i en visualisering eller en förklaring och dra den till rätt plats. En tjock svart linje anger var du ska släppa rubriken.

![Sortera i en förklaring genom att dra och släppa.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_legend.png)

**Obs!** Sortering i en förklaring ändrar även ordningen på markeringarna, och inte bara hur förklaringen visas.Det som visas längst ner i förklaringen blir den nedersta markeringen i visualiseringen. Det kan antingen vara det värde som ligger närmast axeln eller närmast rubriken, eller till och med nedanför dem om det gäller punktdiagram eller andra typer av visualiseringar som kan ha överlappande markeringar.

### Sortera specifika fält i visualiseringen

Tableau använder det aktuella biblioteket International Components for Unicode (ICU) för att bestämma sorteringsordning.Du kan anpassa sortering genom att använda menyn Sortering för specifika fält.(Menyn Sortering är inte tillgänglig för kontinuerliga mätvärden.)

1. Högerklicka (Windows) eller kontroll-klicka (Mac) på det fält du vill sortera och välj Sortera.
2. Välj ett alternativ för Sortera efter och konfigurera beteendet:

- Ordning på datakälla sorterar baserat på hur data sortersa i datakällan.För relationella datakällor brukar detta oftast vara naturlig sorteringsordning.Naturlig sorteringsordning är en bokstavsordning där nummer som innehåller flera siffror behandlas som ett enda tecken.Till exempel placerar naturlig sorteringsordning 2 före 19 eftersom 2 är mindre än 19, medan bokstavsordning placerar 19 före 2 eftersom 1 är mindre än 2.
    
    Om du använder en flerdimensionell kubdatakälla definieras ordningen på datakällan hierarkiskt efter medlemmarna inom en dimension.
- Bokstavsordning sorterar data enligt alfabetet.Den här typen av sortering är skiftlägeskänslig, sorterar \[A–Ö\] före \[a–ö\] och behandlar siffror enskilt (det vill säga 19 kommer före 2).
    
    Du kan skapa en icke skiftlägeskänslig sortering genom att skapa ett beräknat fält med hjälp av funktionerna UPPER() eller LOWER() så att variationer i användandet av versaler och gemener tas bort.Mer information finns i [Strängfunktioner](https://help.tableau.com/current/public/desktop/sv-se/functions_functions_string.htm).
- Med Fält kan du ange det fältvärde som ska användas för att fastställa sorteringsordningen.Fältet behöver inte användas i visualiseringen.Du kan också välja en aggregering för sorteringsfältet.Aggregeringsalternativen varierar beroende på fälttyp.
- Med Manuell kan du välja ett värde och flytta det till önskad plats, antingen genom att dra det i listan eller genom att använda pilarna till höger.
- Med Kapslad kan du välja det fältvärde som ska användas för att fastställa sorteringsordningen.Fältet behöver inte användas i visualiseringen.Du kan också välja en aggregering för sorteringsfältet.Aggregeringsalternativen varierar beroende på fälttyp.

## Kapslade sorteringar

När värdena som ska sorteras är i flera rutor finns det två olika sätt att sortera på: kapslad och icke-kapslad sortering.I bilden nedan visas alla tre värden för **Nyans** för alla tre **Material**.Kapslad sortering behandlar värden enskilt per ruta i stället för att aggregera flera rutor.

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Kapslad</td><td>Icke-kapslad</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/sort_nested.png" alt="En kapslad sortering."></td><td><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/sort_nonested.png" alt="En icke-kapslad sortering."></td></tr><tr><td><p>En kapslad sortering behandlar varje ruta enskilt och sorterar rader per ruta.</p><p>Lila sorteras ovanför Grön för Tyg och Papper, men under Grön för Färg.</p></td><td><p>En icke-kapslad sortering behandlar värden från flera rutor och har samma värdeordning i varje ruta.</p><p>Lila är ovanför Grön för alla material eftersom Lila sammanlagt är högre än Grön.</p></td></tr><tr><td>Kapslade sorteringar ser korrekta ut inom ramen för rutan, men förmedlar inte den aggregerade informationen om det sammantagna förhållandet mellan värdena.</td><td>Icke-kapslade sorteringar kan se felaktiga ut i en enskild ruta, men förmedlar det sammantagna förhållandet mellan värdena.</td></tr><tr><td>Sortering från en axel ger som standard en kapslad sortering.</td><td>Sortering från en fältetikett ger som standard en icke-kapslad sortering.</td></tr></tbody></table>

**Obs!** När du skapar en kapslad sortering ärvs sorteringen när du går nedåt genom dimensionerna.Till exempel tillämpas en kapslad sortering på Nyans även på Färg.

Om en dimension har placerats på samma hylla som ett mätvärde får mätvärdet en axel i vyn för varje värde i dimensionen.Om du använder sorteringsikonen för axel skapas en kapslad sortering för just det värdet.

![En kapslad axelsortering.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_nestedaxes.png)

I det här scenariot läggs ett ytterligare fält till i menydialogrutan för den sorterade dimensionen.Avmarkera rutan Filtrera efter för att sluta dela upp sorteringen efter det här värdet.

![Ett kapslat sorteringsfilter.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_nestedfilterby.png)

## Förstå ”felaktiga” sorteringar

Det är lätt att tro att en vy har sorterats felaktigt när det i själva verket är sorteringslogiken som inte är helt tydlig.En vy med en kapslad sortering kan uppfattas som felaktig när man förväntar sig en icke-kapslad sortering (och vice versa).Om du sorterar när det finns flera rutor kan du också få ett resultat som verkar osorterat.

Till exempel kan den här vyn se osorterad ut när den i själva verket har sorterats på Nyans efter Mätvärde A.

![En vy sorterad efter nyans.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_incorrect1.png)

Sorteringen blir tydligare om du förenklar vyn.

![En förenklad vy sorterad efter nyans.](/tableau/current/sv-se/public/desktop/sv-se/Img/sort_incorrect2.png)

Du kan tydliggöra sorteringen genom att hovra över sorteringsikonerna för att se en beskrivning av sorteringen eller genom att tillfälligt förenkla vyn.

## Rensa sorteringar

Du kan sortera data från flera områden i en vy.Ibland kan det vara praktiskt att rensa alla sorteringar på en gång.

Du tar bort sorteringen på ett specifikt fält genom att högerklicka och öppna menyn, där du väljer Rensa sortering.

Du tar bort alla sorteringar i vyn genom att öppna menyn bredvid ikonen Rensa blad i verktygsfältet och välja Rensa sorteringar.Du kan också klicka på Rensa > Sorteringar på menyn Arbetsblad.

## Ta bort möjligheten att sortera

Som utvecklare kan du inaktivera sorteringsikonerna i publicerat innehåll.Detta kan vara bra om du vill bevara den aktuella sorteringen så som du skapade den.Visa menyn Arbetsblad och avmarkera alternativet Visa sorteringskontroller.Då visas inga sorteringsikoner när vyns användare hovrar över en axel, rubrik eller fältetikett.

Om du döljer fältetiketter, rubriker och axlar tar du även bort sorteringsikonerna.