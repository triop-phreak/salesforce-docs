---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4211b4e1a090d988de3a93b0ac74e003d8cf86b211c757a74d6d7435a88a99d
title: Skapa extrakt på webben
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/datasource_extract.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/datasource_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d68be5e58234bf830ebba1beaf1b95582f017989701f63501b7615efba16992
description: Create data source extracts on the web to improve performance and enable more analytical functions.
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa extrakt på webben

Du kan extrahera datakällor på webben (utan att använda Tableau Desktop) för att förbättra datakällans prestanda och stödja ytterligare analytiska funktioner.När du extraherar datakällan kommer Tableau att kopiera data från din fjärrdatalagring till Tableau Server eller Tableau Cloud.Mer information om fördelarna med att extrahera data finns i [Extrahera data](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm).På webben kan du extrahera medan du är i webbredigering eller i Content Server.

## Skapa extrakt i webbredigering

Du kan skapa extrakt direkt i webbredigering med standardinställningar för extrakt.

### Extrahera en inbäddad datakälla i webbredigering

![Sida för datakälla som visar typen av extraktanslutning](/tableau/current/sv-se/server-linux/sv-se/Img/datasource_extract1w_border.png)

Slutför följande steg för att skapa ett extrakt i webbredigering.

> [!TIP]
> 
> **Tips**: Vi rekommenderar att du slutför din datamodell innan du skapar extraktet.Skapandet av extrakt kan ta lång tid och eventuella ändringar i din datamodell, till exempel att lägga till nya logiska tabeller, kommer att ogiltigförklara extraktet.

1. Välj fliken Datakälla längst ner till vänster i rutan för webbredigering.För nya arbetsböcker börjar du på fliken Datakälla.
2. Ändra anslutningstyp från Live till Extrakt i det övre högra hörnet.
3. Välj Skapa extrakt.Dialogrutan Skapa exktrakt visas.

Skapande av extrakt kan ta lång tid och du kan stänga din författarsession medan extraktet skapas.Välj Meddela mig när du är klar i dialogrutan och ange en plats där den extraherade arbetsboken ska sparas för att säkerställa att det extrakt som du skapar inte går förlorat.Om extraheringen lyckas kommer arbetsboken att sparas på den angivna platsen och du kommer att meddelas att du kan fortsätta din webbredigeringssession.

Om skapandet av extraktet misslyckas kommer du att meddelas att extraktet inte kunde skapas och du kan återställa dina osparade ändringar genom att öppna den ursprungliga arbetsboken i webbredigering.

### Definiera dina extraktinställningar

Du kan konfigurera ett eller flera av följande alternativ som styr hur Tableau ska lagra, definiera filter för och begränsa mängden data i ditt extrakt.

![Sidan för Extrahera data visar valen för logiska eller fysiska tabeller](/tableau/current/sv-se/server-linux/sv-se/Img/incremental_refresh_extract_data.png)

**Bestämma hur extraktdata ska lagras**

Du kan välja att lagra data i ett extrakt med någon av två strukturer (scheman): logiska tabeller (denormaliserat schema) eller fysiska tabeller (normaliserat schema).Mer information om logiska och fysiska tabeller finns i [Tableaus datamodell](https://help.tableau.com/current/pro/desktop/sv-se/datasource_datamodel.htm).Vilket alternativ du väljer beror på vad du behöver.

Logiska tabeller

Logiska tabeller lagrar data i en extrakttabell för varje logisk tabell i datakällan.Fysiska tabeller som definierar en logisk tabell slås samman och lagras med den logiska tabellen.Om en datakälla till exempel består av en enda logisk tabell lagras data i en enda tabell.

Om en datakälla består av tre logiska tabeller (som var och en innehåller flera fysiska tabeller) lagras extraktdata i tre tabeller – en för varje logisk tabell.

Välj Logiska tabeller när du vill begränsa mängden data i ett extrakt med ytterligare extraktegenskaper såsom extraktfilter, aggregering, översta n posterna eller andra funktioner som kräver denormaliserade data.Välj också det här alternativet om du använder genomflödesfunktioner (RAWSQL) med data.Det här är den standardstruktur som Tableau använder för att lagra extraktdata.

Om du använder det här alternativet när ett extrakt innehåller kopplingar, tillämpas kopplingarna när extraktet skapas.  

Fysiska tabeller

Fysiska tabeller lagrar data med hjälp av en extrakttabell för varje fysisk tabell i datakällan.

Välj Fysiska tabeller om ditt extrakt består av tabeller i kombination med en eller flera likvärdiga kopplingar och uppfyller villkoren för att använda alternativet Fysiska tabeller nedan.Om du använder det här alternativet så görs kopplingarna i samband med frågekörningen.

Potentiellt kan det här alternativet förbättra prestanda och bidra till att minska storleken på extraktfilen.För mer information om hur Tableau rekommenderar att du använder alternativet Fysiska tabeller, se [Tips för användning av alternativet Fysiska tabeller](https://help.tableau.com/current/pro/desktop/sv-se/extracting_data.htm#noramlized_tips) i hjälpavsnittet för Tableau Desktop.

I vissa fall kan du också använda det här alternativet för att hantera säkerheten på radnivå.Mer information om radnivåsäkerhet vid användning av Tableau finns i [Begränsa åtkomst på dataradnivå](https://help.tableau.com/current/pro/desktop/sv-se/publish_userfilters.htm) i Tableau Desktops hjälpavsnitt.  

### Villkor för att använda alternativet Fysiska tabeller

För att kunna lagra extrakt med hjälp av alternativet Fysiska tabeller måste data som finns i ett extrakt uppfylla samtliga nedanstående villkor.

- Alla kopplingar mellan fysiska tabeller är likvärdiga (=) kopplingar.
- Datatyperna för kolumnerna som används för relationer eller kopplingar är identiska.
- Inga genomflödesfunktioner (RAWSQL) används.
- Ingen inkrementell uppdatering har konfigurerats.
- Inga extraktfilter har konfigurerats.
- Översta N posterna eller sampling har inte konfigurerats.
- När extraktet lagras som fysiska tabeller kan du inte lägga till data i det.
- När det gäller logiska tabeller kan du inte lägga till data i extrakt som har mer än en logisk tabell.

**Obs!** Alternativen Logiska tabeller och Fysiska tabeller påverkar endast hur data i ett extrakt lagras.De påverkar inte hur tabeller i extraktet visas på sidan Datakälla.

**Avgöra hur mycket data som ska extraheras** 

Välj Lägg till för att definiera ett eller flera filter som begränsar hur mycket data som extraheras baserat på fälten och deras värden.

**Aggregera data i extraktet** 

Välj Aggregera data för synliga dimensioner om du vill aggregera mätvärdena med standardaggregeringen.Genom att aggregera data kan du konsolidera rader, minimera storleken på extraktfilen och öka prestandan.

När du väljer att aggregera data kan du också använda Summera datum på en viss datumnivå, t.ex. år eller månad. Följande exempel illustrerar hur data extraheras med de olika tillgängliga aggregeringsalternativen.

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Ursprungliga data</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/aggregate1.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-family: Merriweather;">Varje post visas som en separat rad.Det finns sju rader i dina data.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Aggregera data för synliga dimensioner</span><p><i>(ingen summering)</i></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/aggregate2.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-family: Merriweather;">Poster med samma datum och region har aggregerats på en enda rad.Det finns fem rader i extraktet.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Aggregera data för synliga dimensioner<br></span><i>(summera datum till månad)</i></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/sv-se/Img/aggregate3.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-family: Merriweather;">Datum har summerats på nivån Månad och poster med samma region har aggregerats på en enda rad.Det finns tre rader i extraktet.</td></tr></tbody></table>

Välj de rader som ska extraheras

Välj hur många rader du vill extrahera.

Du kan extrahera alla rader eller de överstaN raderna.Tableau börjar med att tillämpa eventuella filter och aggregeringar och extraherar sedan antalet rader från det filtrerade och aggregerade resultatet.Alternativet för antal rader beror på vilken typ av datakälla du extraherar från.

**Obs!**

- Alla datakällor har inte stöd för sampling.Därför kanske du inte ser alternativet Sampling i dialogrutan Extrahera data.
- Fält som du döljer först på sidan Datakälla eller på fliken för bladet tas inte med i extraktet.

Konfigurera inställningar för inkrementell uppdatering

De flesta datakällorna stöder inkrementell uppdatering.Istället för att uppdatera hela extraktet kan du konfigurera en uppdatering som bara lägger till de rader som är nya sedan den senaste dataextraktionen.

Du kan till exempel ha en datakälla som uppdateras dagligen med nya försäljningstransaktioner.I stället för att bygga om hela extraktet varje dag lägger du bara till de nya transaktioner som inträffat under dagen.Om inkrementell uppdatering ska vara ett alternativ när du schemalägger en uppdatering måste du först definiera inställningarna.

Då och då kanske du vill göra en fullständig uppdatering för att vara säker på att data är aktuella.

**Obs!** Om datastrukturen för källdata ändras (till exempel om en ny kolumn läggs till) måste du göra en fullständig extraktuppdatering innan du kan börja göra inkrementella uppdateringar igen.

### Konfigurera inkrementell uppdatering

Följ stegen nedan för att ställa in inkrementell uppdatering för ett extrakt.Kontrollera att du har valt Alla rader i avsnittet Antal rader.

Inkrementella uppdateringar kan endast definieras när du extraherar alla rader i databasen.Du kan inte göra en inkrementell uppdatering av ett provextrakt.

1. Expandera avsnittet Inkrementell uppdatering.
2. Markera kryssrutan **Inkrementell uppdatering**.
3. Välj en tabell att uppdatera.
4. Välj en kolumn att använda för att identifiera nya rader.
5. (Valfritt) Ange en tid och tidsenhet i fältet Minsta datumintervall att uppdatera för att extrahera nya data som har lagts till sedan den senaste uppdateringen och ersätta ett delintervall av befintliga data i extraktet för att fånga upp ändringar som kan ha inträffat i datakällan.Du har möjlighet att definiera tidslängden på flera olika sätt i det här fältet – från sekunder till år.Du kan till exempel ange ”2” och ”månader” för att få extraktet att uppdatera med alla nya rader samt uppdatera de föregående två månadernas data.

**Obs!** Det kan vara komplicerat att förstå hur det fungerar att konfigurera extraktuppdateringar tillsammans med ett minsta datumintervall för uppdatering.Mer information finns i [Konfigurera en inkrementell extraktuppdatering](https://help.tableau.com/current/pro/desktop/sv-se/extracting_refresh.htm#configure-an-incremental-extract-refresh).

![](/tableau/current/sv-se/server-linux/sv-se/Img/subrange_incremental_refresh.png)

### Använda avancerade inställningar

Du kan utöka **Avancerade inställningar** för att fastställa hur nya rader hämtas.

**Obs!** Om du har ställt in ett minsta datumintervall för uppdatering är funktionen Avancerade inställningar otillgänglig.

Med de avancerade inställningarna kan du antingen ersätta de senaste raderna som lagts till genom att uppdatera värden som är lika med eller större än det senast registrerade värdet eller behålla de senaste raderna som lagts till genom att bara uppdatera extraktet med värden som är större än det senast registrerade värdet.

Med det förstnämnda tillvägagångssättet kan användare uppdatera extrakt inkrementellt med en icke-unik nyckelkolumn som datum, datum/tid eller ID i Tableau.

Den här metoden lägger till ett nytt steg när du utför en inkrementell uppdatering.Tableau börjar med att ta bort rader i extraktet som är lika med det tidigare högsta värdet som förekommit.Tableau frågar sedan efter alla rader som är högre än eller lika med det tidigare högsta värdet, vilket hämtar alla borttagna rader och eventuella nya.

Omvänt kan du fortfarande välja att inte ersätta de senast tillagda raderna och bara lägga till rader med värden som är större än det senast registrerade värdet.

Avsluta genom att välja **Skapa extrakt**.

#### Att tänka på vid uppdatering av extrakt

**Redigera ett extrakt:**

Om du redigerar ett befintligt extrakt visas den senaste uppdateringen, så att du kan vara säker på att du uppdaterar extraktet med rätt data.

**Fullständig uppdatering:**

En fullständig uppdatering ersätter alla rader med data som finns i den ursprungliga datakällan varje gång du uppdaterar extraktet.En fullständig uppdatering kan ta längre tid och vara väldigt resurskrävande för databasen.

**Precision för datum-/tidsvärden och extrakt:**

Datamotorn, som är den underliggande mekanism som Tableau använder för att skapa extrakt, lagrar tidsvärden med en precision på upp till 3 decimaler.

Om du anger en datum/tid- eller tidsstämpelkolumn för att identifiera nya rader med kolumnen, och databasen använder en högre precision än Tableau, kan det hända att du får duplicerade rader efter en inkrementell uppdatering.

Om databasen till exempel har två rader, en med ett datum-/tidvärde på 2015-03-13 17:30:56.502352 och en med ett datum-/tidvärde på 2015-03-13 17:30:56.502852, lagrar Tableau båda raderna med hjälp av ett datum-/tidvärde på 2015-03-13 17:30:56.502 och skapar därigenom duplicerade rader.

### Begränsningar

- Du kan inte skapa extrakt för inbäddade datakällor som refererar till publicerade datakällor.För att kringgå det här problemet kan du skapa extraktet direkt mot den publicerade datakällan.Mer information finns i Extrahera en publicerad datakälla på innehållsservern.
- Du kan inte skapa extrakt för filbaserade datakällor.Filbaserade datakällor har redan särskilda prestandafunktioner och det finns inga prestandafördelar med att lägga till extrahering.
- Den här funktionen gäller inte för Bridge-baserade datakällor i Tableau Cloud.
- Begränsning för anpassad SQL: Anpassade SQL-frågor stöds inte med avancerade inställningar.Användare som använder anpassad SQL måste anpassa sitt tillvägagångssätt om de vill använda de avancerade inställningarna för inkrementell uppdatering.

## Skapa extrakt i innehållsservern

### Extrahera en publicerad datakälla på innehållsservern

![Datakällsidan visar extraheringsalternativet i menyn](/tableau/current/sv-se/server-linux/sv-se/Img/datasource_extract2_wborder.png)

Slutför följande steg för att ersätta en publicerad datakälla.

1. Logga in som administratör eller som datakällans ägare.
2. Välj Utforska på fliken Innehåll och därefter Datakällor.
3. Välj en datakälla genom att klicka på datakällans namn.
4. Längst upp på skärmen, under datakällans namn, väljer du rullgardinsmenyn där det står **Live**.
5. Ändra anslutningstypen från **Live** till **Extrakt**.Om funktionen Extraktkryptering i vila är aktiverad på platsen väljer du antingen **Krypterat** eller **Okrypterat**.
6. Om du ser ett felmeddelande om inbäddade inloggningsuppgifter bäddar du in dina inloggningsuppgifter i datakällan.Välj **Redigera anslutning** för att göra detta.Välj ”Inbäddat lösenord i anslutning” och välj sedan **Spara**.

### Extrahera en inbäddad datakälla på innehållsservern

![Alternativet extrahera i åtgärdsmenyn på datakällans sida](/tableau/current/sv-se/server-linux/sv-se/Img/datasource_extract3w_border.png)

Utför följande steg för att extrahera en eller flera datakällor som är inbäddade i en publicerad arbetsbok.

1. Logga in som administratör eller som datakällans ägare.
2. Navigera till den publicerade arbetsboken.
3. Navigera till fliken Datakällor
4. Välj en eller flera datakällor.
5. Välj knappen **Åtgärd**.
6. Välj **Extrakt**.Om funktionen Extraktkryptering i vila är aktiverad på platsen väljer du antingen **Krypterat** eller **Okrypterat**.

### Begränsningar

- Inloggningsuppgifterna för anslutningen måste vara inbäddade i datakällan.
- Du kan inte skapa extrakt för inbäddade datakällor som refererar till publicerade datakällor.För att kringgå det här problemet kan du [skapa extraktet direkt mot den publicerade datakällan](#extract-published-data-source).
- Du kan inte skapa extrakt för filbaserade datakällor.Filbaserade datakällor har redan särskilda prestandafunktioner och det finns inga prestandafördelar med att lägga till extrahering.
- Från och med version 2023.1 kommer alla extraktfilter som tidigare skapats på Tableau Desktop eller via webbredigering att tas bort om du ändrar en liveanslutning till ett extrakt på innehållsservern.
- Den här funktionen gäller inte för Bridge-baserade datakällor i Tableau Cloud.

## Håll extraktdata färska

Efter att all data extraherats kan du ställa in valfritt uppdateringsschema för extrakt för att hålla alla data uppdaterade.Mer information finns i [Uppdatera data enligt ett schema](https://help.tableau.com/current/server-linux/sv-se/schedule_add.htm).

## Övervaka och hantera extrakt

Serveradministratörer kan övervaka skapandet av extrakt i administratörsvyn för **bakgrundsaktiviteter för extrakt**.Mer information finns i [Bakgrundsaktiviteter för extrakt](https://help.tableau.com/current/server-linux/sv-se/adminview_backgrnd.htm).

Serveradministratörer kan hantera extrakt på jobbsidan.Mer information finns i [Hantera bakgrundsjobb i Tableau Server](https://help.tableau.com/current/server-linux/sv-se/server_backgrounder_job_management.htm).

Jobb för skapande av extrakt, liksom jobb för uppdatering av extrakt, har en maximal gräns för antalet frågor innan de når tidsgränsen.Detta för att förhindra att jobb körs för evigt och då använder en obegränsad mängd serverresurser.Tidsgränsen för extraktfrågor kan konfigureras av serveradministratörer med hjälp av konfigurationsinställningen `backgrounder.querylimit` för TSM-kommandoradsgränssnitt. Mer information finns i [Alternativ för tsm configuration set](https://help.tableau.com/current/server-linux/sv-se/cli_configuration-set_tsm.htm).

Serveradministratörer kan hantera webbredigering.Mer information finns i [Ange webbredigeringsåtkomst och funktioner för en plats](https://help.tableau.com/current/server-linux/sv-se/web_author_enable.htm).