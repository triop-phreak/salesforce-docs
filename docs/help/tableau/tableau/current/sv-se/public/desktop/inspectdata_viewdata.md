---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 06884a1288b9798341f41dc7f918cff348c60eee04fafc0966566b3e2a5610ec
title: Visa underliggande data
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/inspectdata_viewdata.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/inspectdata_viewdata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 079751743300dcfeed7590cbbb484780b4055aa587700b76a060078fb848ac3d
description: Use the View Data window to see the underlying data behind marks and views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Visa underliggande data

När du ser en Tableau-visualisering undrar du då vilka data de olika markeringarna eller hela visualiseringen består av?En vanlig visualisering består av aggregerade mätvärden baserat på strukturen för den dimension som finns i vyn.Varje markering du ser i visualiseringen har underliggande kolumn- och raddata.I fönstret Visa data visas dessa data i tabellformat och begränsas till det aktuella urvalet eller den aktuella vyn.

Om du har de behörigheter som krävs kan du visa underliggande data i arbetsbladet, blad på en instrumentpanel eller på sidan Datakälla.I arbetsbladet kan du [anpassa](#CustomizeView) fönstret Visa data och [ladda ner](#DownloadAll) den anpassade vyn i CSV-format.

**Obs!** Anpassade sorteringsresultat ingår inte i nedladdade data.

Som standard visar fönstret Visa data upp till 10 000 rader med data i Tableau Desktop och upp till 200 rader med data i Tableau Cloud och Tableau Server.

**Obs!** Kolumner kanske inte visas på samma sätt i fönstret Visa data och kolumnordningen kan vara en annan när du exporterar den till CSV-format.I Tableau version 2022.1 och senare kan du anpassa kolumnordningen manuellt innan du exporterar data.  
  
Den här ändringen i hur kolumnordningen hanteras i fönstret Visa data är nödvändig för att ge stöd för relationer och logiska tabeller.Om du har skript som använder en anpassad kolumnordning rekommenderar vi att du laddar ned underliggande data till CSV-format med hjälp av API:et för Tableau-tillägg för Visa data.

## Öppna fönstret Visa data från olika ställen

Vilka data som visas i fönstret Visa data varierar beroende på i vilket sammanhang du öppnar det.

<table class="table--plain"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col style="width: 280px;"></colgroup><thead><tr><th>Sammanhang</th><th>Omfattning</th><th>Hur</th></tr></thead><tbody><tr><td><p><b>Arbetsblad: vald markering eller valda markeringar</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Om du väljer en eller flera markeringar i ett arbetsblad och sedan väljer Visa data på verktygstipsmenyn visas underliggande data begränsade till den enskilda markeringen eller gruppen med markeringar.</p><p><b>Obs!</b> Alternativet <span class="uicontrol">Inkludera kommandoknappar</span> måste vara markerat för verktygstips om knappen Visa data ska vara tillgänglig.</p><p>Den här vyn kan anpassas och laddas ned.</p></td><td><p>Välj en eller flera markeringar i vyn och välj sedan <span class="uicontrol">Visa data</span> på verktygstipsmenyn.</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_commandbutton.png" alt="En markering väljs på en visualisering och en meny öppnas.Ikonen för Visa data (en tabell) markeras."></p></td></tr><tr><td><p><b>Sidan Datakälla: per tabell</b></p><p>Tableau Cloud, Tableau Server, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>På sidan Datakälla kan du öppna Visa data för varje tabell i datakällan (vänster ruta).</p><p>Du kan flytta och sortera kolumnerna i den här vyn, men du kan inte ladda ner data.</p></td><td><p>Välj Visa data bredvid en tabell i den vänstra rutan på sidan Datakälla.</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_datasource.png" alt="Boken väljs och ikonen för Visa data (en tabell) markeras."></p><p>Du kan också visa fönstret Visa data för anpassad SQL genom att klicka på <span class="uicontrol">Förhandsgranska resultat</span> i dialogrutan Anpassad SQL.</p></td></tr><tr><td><p><b>Arbetsblad: nedladdningsknapp i verktygsfältet</b></p><p>Tableau Cloud och Tableau Server</p></td><td><p>Om du i ett arbetsblad (visnings- eller redigeringsläge) väljer Data på menyn för nedladdningsknappen visas alla underliggande data som används i en visualisering.</p><p>På en instrumentpanel kan du visa underliggande data baserat på det valda arbetsbladet.Välj ett blad på instrumentpanelen innan du klickar på knappen Ladda ned för att göra alternativet Data tillgängligt.</p><p>Den här vyn kan anpassas och laddas ned.</p></td><td><p>Välj <span class="uicontrol">Data</span> på menyn för nedladdningsknappen.</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_open_web.png" alt="En markör väljer Data från listrutemenyn Ladda ner."></p></td></tr><tr><td><p><b>Arbetsblad: rutan Data</b></p><p>Endast <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Om du i ett arbetsblad väljer Visa data längst upp i rutan Data visas data i tabellformat för alla fält i datakällan, ordnade efter tabell.</p><p>Den här vyn kan anpassas och laddas ned.</p></td><td><p>Klicka på knappen Visa data bredvid sökfältet i rutan Data.</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_datapane_open.png" alt="Ikonen för Visa data (en tabell) bredvid sökfältet och filterikonen."></p></td></tr><tr><td><p><b>Arbetsblad: menyn Analys</b></p><p>Endast <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Om du i ett arbetsblad väljer Visa data på menyn Analys visas alla underliggande data som används i en visualisering. Motsvarande tabell eller tabeller för mätvärden som används i visualiseringen listas i rutan Flikar.</p><p>Den här vyn kan anpassas och laddas ned.</p></td><td><p>Välj <span class="uicontrol">Visa data</span> på menyn Analys.</p><p>I visualiseringar som inte är texttabeller kan du också högerklicka i vyn och välja <span class="uicontrol">Visa data</span>.</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_rtclk.png" alt="Visa data är markerat i menyn Analys."></p></td></tr><tr><td><b>Instrumentpanel: menyn Analys</b><p>Endast <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></p></td><td><p>Om du på en instrumentpanel väljer Visa data på menyn Analys visas alla underliggande data som används på det valda bladet.Om inget blad är aktivt för tillfället visas data för standardbladet.Motsvarande tabell eller tabeller för mätvärden som används i visualiseringen visas i rutan Flikar.</p><p>Den här vyn kan anpassas och laddas ned.</p></td><td><p>Välj <span class="uicontrol">Visa data</span> på menyn Analys.</p><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_dashboard.png" alt="Dialogrutan Visa data ovanpå en instrumentpanel, det valda bladet är de data som visas i dialogrutan."></p><p>Lägg märke till den mörkare kanten runt bladet <b>Orderinformation</b>, som anger att det valdes på instrumentpanelen, och dialogrutan Visa data visar data för <b>orderinformation</b>.</p></td></tr></tbody></table>

## Öppna Visa data i ett arbetsblad

När du öppnar Visa data i ett arbetsblad kan du anpassa hur fönstret ser ut och ladda ner den anpassade vyn.

Fönstret Visa data har flera flikar i den vänstra delen.Vilken typ av flikar som visas och hur många beror på den aktuella omfattningen.

- På fliken Sammanfattning visas de dimensioner som definierar vyn och det eller de aggregerade mätvärden som markeringen består av.  
    När fler än ett kontinuerligt datumfält används i en vy slås raderna för fältvärden inte samman i sammanfattningsdata.Det här beteendet gäller kontinuerliga dimensioner i allmänhet, men inträffar oftast med datumfält.
- En flik för varje tabell som har ett mätvärde med i vyn, som visar alla fält från den tabellen.Fliken Fullständiga data visas för datakällor med en enda tabell.  
    Om du vill visa alla fält väljer du (Alla) under Visa fält.När (Alla) är valt visar varje flik alla dimensioner som definierar vyn, oavsett vilken tabell de kommer från.
- Fältnamn visas som kolumnrubriker.Hovra nära toppen av en kolumn för att visa listrutemenyn och sorteringsknappen.Du kan också klicka var som helst i en kolumnrubrik för att visa dess listrutemeny.
- Vissa beräkningar som används i vyn kan också visas på flikar:
    - Beräkningar som inte hör till någon tabell i rutan Data, som aggregerade beräkningar eller beräkningar som sträcker sig över flera tabeller.
    - LOD-beräkningar (endast `FIXED` eller `INCLUDE`), även om de finns i en tabell i rutan Data.LOD-beräkningar av ad hoc-typ visas inte i Visa data.
    - Alla relevanta fält som används i beräkningen visas, oavsett ursprunglig tabell, liksom värdet på själva beräkningen.

### Öppna Visa data i en visualisering för en eller flera markeringar

Klicka på en markering för att visa dess verktygstips.Klicka på ikonen för Visa data ![Ikonen för Visa data, som föreställer en förenklad tabell.](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdata_icon_solo.png) på verktygstipsmenyn.Du kan också välja flera markeringar samtidigt och sedan klicka på Visa data på verktygstipsmenyn för att visa det kombinerade resultatet för Visa data.

![En markering väljs på en visualisering och en meny öppnas.Ikonen för Visa data (en tabell) markeras.](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdata_commandbutton.png)

**Obs!** Alternativet Inkludera kommandoknappar måste vara markerat för verktygstips i visualiseringen om knappen Visa data ska vara tillgänglig.

### Öppna Visa data för hela vyn

#### Tableau Cloud och Tableau Server

Om du vill visa underliggande data för hela vyn, i visnings- eller redigeringsläge, klickar du på knappen Ladda ner i verktygsfältet och väljer Data.Se till att inga markeringar har valts i vyn, eftersom data i så fall begränsas till urvalet.

På en instrumentpanel kan du visa underliggande data baserat på det valda arbetsbladet.Välj ett blad på instrumentpanelen innan du klickar på knappen Ladda ned för att göra alternativet Data tillgängligt.

![En markör väljer Data från listrutemenyn Ladda ner.](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdata_open_web.png)

#### Tableau Desktop

Om du vill visa underliggande data för hela vyn väljer du Visa data på menyn Analys.Fönstret Visa data visas med liknande resultat som när du visar data för en markering, men i stället visas alla data som används i vyn.

### Öppna Visa data för rutan Data

Om du vill visa underliggande data för alla fält i datakällan, listade efter tabell, klickar du på ikonen Visa data ![Ikonen för Visa data, som föreställer en förenklad tabell.](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdata_icon_solo.png) längst upp i rutan Data, bredvid sökfältet.

![Ikonen för Visa data (en tabell) bredvid sökfältet och filterikonen.](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdata_datapane_open.png)

Du kan bara öppna Visa data för rutan Data i Tableau Desktop.

## Öppna Visa data på sidan Datakälla

Du kan öppna fönstret Visa data per tabell för datakällan.Det kan vara bra att visa data för datakällan före eller under analys för att få en uppfattning om omfattningen för varje tabell, dess fält och värden samt en allmän bild av data.

När du öppnar Visa data på sidan Datakälla kan du flytta och sortera fältkolumnerna i fönstret Visa data, men du kan inte ladda ner data.

Hovra över en tabell eller ett blad i den vänstra rutan på sidan Datakälla för att visa ikonen Visa data ![Ikonen för Visa data, som föreställer en förenklad tabell.](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdata_icon_solo.png) och klicka sedan på ikonen.

![Boken väljs och ikonen för Visa data (en tabell) markeras.](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdata_datasource.png)

Fönstret Visa data visar data för den tabellen.

## Anpassa fönstret Visa data

Alla anpassningsalternativ är tillgängliga när du öppnar Visa data i ett arbetsblad och används för nedladdade data.

De anpassningar du gör finns kvar tills du stänger fönstret Visa data.När du stänger fönstret Visa data kastas alla anpassningar.

**Obs!** På sidan Datakälla kan du bara sortera och flytta fält för Visa data.

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><thead><tr><th>Alternativ</th><th>Hur</th><th>Var</th></tr></thead><tbody><tr><td><p><b>Visa eller dölja fältkolumner</b></p></td><td><p>Klicka på <span class="uicontrol">Visa fält</span> och markera eller avmarkera ett fältnamn.Om du vill visa alla fält väljer du <span class="uicontrol">(Alla)</span>.</p><p>Fälten läggs till till höger om de fält som redan visas.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_showfields.png" alt="Knappen Visa fält är markerad och värden är listade.Vissa fält är markerade."></p></td></tr><tr><td><p><b>Flytta fältkolumner</b></p></td><td><p>Välj en eller flera fältkolumner och klicka sedan på höger- eller vänsterpilarna längst upp i fönstret.Du kan också välja listrutemenyn och klicka på <span class="uicontrol">Flytta åt höger</span> och <span class="uicontrol">Flytta åt vänster</span>.</p><p class="note"><b>Tips:</b>&nbsp;Om du vill gruppera diskontinuerliga kolumner trycker du på Ctrl-tangenten när du markerar dem och flyttar sedan de valda kolumnerna till vänster eller höger.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_move.png" alt="En tabellkolumn är vald.En pil i en listrutemeny är markerad och ikoner för att flytta kolumner är markerade.Det finns även en textmeny med alternativ för att flytta kolumner."></p></td></tr><tr><td><p><b>Ta bort fältkolumner</b></p></td><td><p>Välj en fältkolumn och välj sedan <span class="uicontrol">Ta bort</span> på listrutemenyn.Du kan också klicka på <span class="uicontrol">Visa fält</span> och avmarkera fältet för att ta bort dess kolumn.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_remove.png" alt="En kolumn är vald och listrutemenyn är markerad.Alternativet för att ta bort är markerat."></p></td></tr><tr><td><p><b>Sortera data</b></p></td><td><p>Hovra nära toppen av en kolumn för att visa sorteringsknappen.Klicka på sorteringsknappen för att ändra sorteringen.</p><p>Du kan också klicka på listrutemenyn och välja <span class="uicontrol">Sortera stigande</span> eller <span class="uicontrol">Sortera fallande</span></p><p class="note"><b>Obs!</b> Anpassade sorteringsresultat ingår inte i nedladdade data.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_sort.png" alt="En tabell med utvecklarinformation visas.Sorteringsikonen är markerad högst upp i kolumnen Utvecklarens födelsedag."></p></td></tr><tr><td><p><b>Redigera maximalt antal rader som visas</b></p></td><td><p>Som standard visar fönstret Visa data upp till de första 10&nbsp;000&nbsp;raderna med data i <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> och upp till de första 200&nbsp;raderna med data i Tableau Cloud och Tableau Server.</p><p>Du kan öka eller minska det maximala antalet rader som visas i fönstret Visa data.Den här inställningen har ingen effekt på det antal rader som exporteras när du klickar på knappen <span class="uicontrol">Ladda ner</span>.</p><p>Klicka i fältet för antal rader för att redigera det.Klicka på pilknappen eller tryck på returtangenten för att använda ändringen.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_numrows.png" alt="Fältet för att redigera det maximala antalet rader visar värdet 12&nbsp;000."></p></td></tr><tr><td><p><b>Visa alias</b></p></td><td><p>Klicka på knappen <span class="uicontrol">Inställningar</span> för att visa eller dölja alias för alla fältnamn.</p></td><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/viewdata_aliases.png" alt="En markör hovrar över en kugghjulsikon för inställningar.Visa alias är markerat."></p></td></tr></tbody></table>

## Ladda ner data från fönstret Visa data

Om du vill exportera alla data för den valda fliken klickar du på knappen Ladda ner i det övre högra hörnet av fönstret.

Data exporteras till en CSV-fil med den aktuella konfigurationen för fönstret Visa data och begränsas inte till det antal rader som för tillfället visas i fönstret Visa data.

Null-värden laddas ner som tomma strängar.Anpassade sorteringsresultat ingår inte i nedladdade data.

![Visa data för bokhandel visas.Knappen Ladda ner är markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdata_download_all.png)

> [!TIP]
> 
> **Tips!** Om du är arbetsboksutvecklare och vill försäkra dig om att målgruppen inte kan kopiera eller ladda ner underliggande data kan du [stänga av kommandoknapparna i verktygstipsen](https://help.tableau.com/current/pro/desktop/sv-se/view_parts.htm#disable-tooltip-commands) eller neka dem [behörighet](https://help.tableau.com/current/server/sv-se/permissions.htm#capabilities) att ladda ner både sammanfattningsdata och fullständiga data.

### Konfigurera nedladdningsinställningar

Om du behöver konfigurera inställningarna för nedladdning klickar du på kugghjulsikonen bredvid nedladdningsknappen.I listrutemenyn kan du välja om alias ska visas eller inte, vilken listavgränsare som ska användas samt vilken kodning som ska användas.

![menyn för nedladdningsinställningar med avsnitt för alias, listavgränsare och kodning](/tableau/current/sv-se/public/desktop/sv-se/Img/viewdata_download_settings.png)

**Alias**

Om du markerar Visa alias laddas värdena från visualiseringen ner i stället för underliggande data.Om du avmarkerar det här alternativet bevaras värdena i de ursprungliga data och resultatet kan skilja sig från det som visas i visualiseringen.

Mer information finns i [Skapa alias för att byta namn på medlemmar i vyn](https://help.tableau.com/current/public/desktop/sv-se/datafields_fieldproperties_aliases_ex1editing.htm).

**Listavgränsare för nedladdning**

Listavgränsaren avgränsar värden som tillhör olika fält.Om data innehåller tecknet för listavgränsare placeras den strängen inom citattecken.Exempel:

TH143, "Elephant House, The", nonfiction, Palimpsest Printing, "Spanogle, John W.", hardcover

Alternativ för listavgränsare för nedladdning inkluderar kommatecken (`,`), semikolon (`;`), mellanslag (), tabb (`⇥`) och lodstreck (`|`).

Vilken listavgränsare som är standard beror på språkzon och datorinställningar.Kommatecken är vanligast, men i vissa operativsystem används tabb som standardavgränsare för listor.Och i exempelvis tyska används kommatecken som decimalavgränsare, så nedladdningen använder då semikolon som listavgränsare.

Information om språk- och språkzonsinställningar finns i resurserna nedan:

- Tableau Desktop: [Språk och språkzon](https://help.tableau.com/current/pro/desktop/sv-se/workbook_language.htm#set-a-locale)
- Tableau Cloud: [Ändra språk och språkzon](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm#change-language-and-locale)
- Tableau Server: [Språk och språkzon](https://help.tableau.com/current/server/sv-se/lang_intro.htm)

**Kodning**

Unicode-kodningen definierar hur tecken skrivs i filen.Tableau exporterar till UTF-8 och UTF-16LE (little endian).

### Kopiera data från fönstret Visa data

Du kan kopiera delar av data från fönstret Visa data och använda dem i ett kalkylblad eller en annan Tableau-arbetsbok (i princip överallt där du kan klistra in text).Null-värden kopieras som tomma strängar.

- Välj de celler du är intresserad av och tryck på Ctrl+C (Windows) eller Kommando+C (Mac) och klistra sedan in data i ett kalkylblad, i en annan Tableau-arbetsbok eller på något annat ställe.

**Obs!** Om du vill ladda ner alla värden i underliggande data klickar du på knappen Ladda ner.När du markerar och kopierar en kolumn är det bara de värden som för tillfället lästs in i fönstret Visa data som kopieras, och det är inte säkert att alla värden i underliggande data ingår.

## Varför ser jag inte ikonen Visa data? 

Om du inte hittar ikonen Visa data för en markering kontrollerar du att verktygstips och kommandoknappar för verktygstipsmenyn är aktiverade.Närmare bestämt så måste alternativen Visa verktygstips och Inkludera kommandoknappar vara markerade för verktygstipsen i visualiseringen om knappen Visa data ska vara tillgänglig i ett verktygstips.Du kan också högerklicka på en markering och välja Visa data på listrutemenyn.Detta fungerar när verktygstips och kommandoknappar inte har aktiverats.

Det finns flera orsaker till att ikonen Visa data för en markering kanske inte visas i en publicerad visualisering:

- Verktygstips är inte aktiverade.
- Verktygstipsens kommandoknappar har stängts av.
- Du kanske inte har de behörigheter som krävs för att visa data.