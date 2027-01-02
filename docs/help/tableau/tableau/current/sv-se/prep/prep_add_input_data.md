---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6ea897187974abd2c31c6d2b945a9b77ced0a3a9195f4f40761ee12f8e3dfff
title: Lägga till mer data i inmatningssteget
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/prep/prep_add_input_data.md
canonical_url: https://help.tableau.com/current/prep/sv-se/prep_add_input_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd8a4b88c69c7c055bc57fabd5e93981f358db2579fe53c51445fc0cd9eb6a92
description: Add, refresh, replace, and union data in the input step of a Tableau Prep flow.
---
[Hoppa till huvudinnehåll](#main-content)

# Lägga till mer data i inmatningssteget

**Obs!** Från och med version 2020.4.1 kan du nu skapa och redigera flöden i Tableau Server och Tableau Cloud. Innehållet i det här avsnittet gäller alla plattformar, såvida inget annat uttryckligen anges. Mer information om hur du redigerar flöden på webben finns i **Tableau Prep på webben** i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/prep_web_auth.htm) och [Tableau Cloud](https://help.tableau.com/current/online/sv-se/prep_web_auth.htm).

När du har anslutit till dina datakällor och börjat bygga ditt flöde kanske du vill uppdatera dina dataanslutningar när nya data kommer in. Du kan också koppla eller förena datauppsättningar i inmatningssteget för att göra det mer effektivt att arbeta med större datakällor.

## Uppdatera data från inmatningssteg eller ändra din anslutning

Om data ändras i indatafilerna eller -tabellerna efter att du har börjat arbeta med flödet kan du uppdatera inmatningssteget för att hämta in dessa nya data. Du kan också enkelt ändra och uppdatera individuella anslutningar till inmatningssteg utan att bryta flödet.

### Uppdaterar datakällan

I en Tableau Prep-session finns det flera alternativ för att uppdatera data i ett flöde. De flesta datatyper kan uppdateras med de alternativ som beskrivs i det här avsnittet, men det finns vissa begränsningar.

- **Filindata**: Du kan uppdatera de här datatyperna i Tableau Prep Builder och Tableau Server. Du kan inte uppdatera den här datatypen i Tableau Cloud. Du kan i stället uppdatera fildata i Tableau Prep Builder och sedan publicera om flödet till Tableau Cloud.
- **Google Drive-, OneDrive-, Dropbox- och Box-indata**: Redigera och ersätt anslutningen för att uppdatera de här typerna av datakällor.

#### Uppdatera datakällan i rutan Flöde

I rutan Flöde högerklickar du på inmatningssteget du vill uppdatera och väljer Uppdatera på menyn.

![En listrutemeny med alternativet att uppdatera de valda elementen.](/tableau/current/sv-se/prep/sv-se/Img/prep_refresh_data.png)

#### Uppdatera datakällan från den översta menyn

Från och med version 2026.1 kan du se när en datakälla senast uppdaterades i en flödessession. Om datakällan inte har uppdaterats i flödessessionen är statusen för uppdateringen Aldrig. Första gången du öppnar flödet har alla datakällor i listan statusen Aldrig. Den här statusen uppdateras inte heller av att flöden körs enligt ett schema.

![Lista över datakällor som finns i flödet och när de senast uppdaterades i Tableau Prep.](/tableau/current/sv-se/prep/sv-se/Img/prep_refresh_data_list.png)

Välj en enskild datakälla i listan för att uppdatera den eller uppdatera alla datakällor i flödet genom att klicka på uppdateringsknappen. Datakällor som inte kan uppdateras med den här metoden visas också, men är nedtonade.

Gör något av följande om du vill uppdatera en datakälla från uppdateringsmenyn:

- I rutan Flöde på den översta menyn klickar du på knappen Uppdatera för att uppdatera data för alla inmatningssteg. Det är bara datakällor som kan uppdateras med den här metoden som uppdateras.
    
    ![Uppdateringsikonen.](/tableau/current/sv-se/prep/sv-se/Img/prep_refresh_top_menu.png)
- Om du vill uppdatera datakällan för ett enda inmatningssteg klickar du på pilen i listrutan bredvid uppdateringsknappen och väljer önskad datakälla i listan.

### Byt ut datakällan

_Gäller filtyper, datakällor och extrakt i Tableau Prep Builder och på webben._

Uppdatera datakällan genom att redigera individuella indataanslutningar eller ersätta enskilda flödesdatakällor med en annan datakälla.

#### Redigera anslutningen

Använd det här alternativet för att uppdatera dina inloggningsuppgifter eller ersätta datakällan med samma typ av datakälla.

**Obs!** För att bibehålla prestandan använder Tableau Prep urval av stora datauppsättningar. Om urval av dina data används kan det hända att du inte ser dina nya data i rutan Profil. Du kan ändra inställningarna för hur urval av dina data ska användas på fliken Dataurval i inmatningssteget, men det kan påverka prestandan. Mer information om hur du ställer in dataurvalsstorleken finns i [Konfigurera storleken på dataurvalet](https://help.tableau.com/current/prep/sv-se/prep_configure_dastaset.htm#sample).

1. Högerklicka eller Ctrl-klicka (MacOS) på datakällan i rutan Anslutningar och välj Redigera.
    
    ![Högerklicksmenyn för en anslutning i rutan Data med alternativet Redigera markerat.](/tableau/current/sv-se/prep/sv-se/Img/prep_edit_connection.png)
2. Återupprätta anslutningen genom att logga in i databasen eller välja filen eller extraktet för Tableau igen.

#### Byt ut indataanslutningen

Byt enkelt ut en befintlig datakälla i flödet med en ny valfri datakälla utan att bryta flödesanslutningen. Beroende på versionen av Tableau Prep kan du dra och släppa en ny datakälla över den gamla datakällan eller manuellt koppla bort och återansluta den.

**Dra och släpp för att ersätta indataanslutningen** (version 20224. och senare)

1. Öppna rutan Anslutningar och dra den nya tabellen till rutan Flöde ovanpå det inmatningssteg du vill ersätta och släpp den på alternativet Ersätt.
    
    ![Ersätt ett fält i Tableau Prep.](/tableau/current/sv-se/prep/sv-se/Img/prep_input_replace.png)
2. Konfigurera om alla inställningar och åtgärda eventuella fel efter behov.
    
    ![Dra och släpp nya tabeller till rutan Flöde för att ersätta indataanslutningen.](/tableau/current/sv-se/prep/sv-se/Img/prep_replace_input_settings.png)

Koppla manuellt bort och återanslut en indatakälla (version 2022.3 och tidigare)

1. I flödesfönstret högerklickar du på inmatningssteget du vill uppdatera och väljer Ta bort på menyn.
    
    ![Högerklicksmenyn för ett inmatningssteg för ett Tableau Prep-flöde, med alternativet Ta bort markerat.](/tableau/current/sv-se/prep/sv-se/Img/prep_refresh1.png)
    
    Detta gör att flödet tillfälligt hamnar i ett feltillstånd.
    
    ![Ett flöde utan ett inmatningssteg som visar ett feltillstånd.](/tableau/current/sv-se/prep/sv-se/Img/prep_refresh2.png)
2. Anslut till den nya eller uppdaterade datakällan.
3. Dra tabellen till rutan Flöde ovanpå det andra steget i flödet där du vill lägga till inmatningssteget. Släpp den på alternativet Lägg till för att återansluta den till flödet.
    
    ![Dra en anslutning till Tableau Prep-arbetsytan och släpp den för att manuellt lägga till ett inmatningssteg i flödet.](/tableau/current/sv-se/prep/sv-se/Img/prep_refresh_remove.png)

## Förena filer och databastabeller i inmatningssteget

_Inmatningsföreningar kan endast redigeras och skapas i Tableau Prep Builder, men kan schemaläggas att köras på webben._

När du arbetar med flera filer eller databastabeller från en enda datakälla kan du tillämpa filter för att söka efter filer eller använda en jokerteckensökning för att hitta tabeller och sedan förena data för att inkludera alla fil- eller tabelldata i inmatningssteget. För att förena filer måste filerna vara i samma katalog eller underordnade katalog.

**Obs!** Det här alternativet är inte tillgängligt för Tableau-extrakt.

Nya filer som läggs till i samma mapp som matchar filterkriteriet inkluderas automatiskt i föreningen nästa gång du öppnar flödet eller kör det från kommandoraden.

Paketerade flödesfiler (.tflx) plockar inte upp nya filer automatiskt eftersom filerna redan är paketerade med flödet. För att inkludera nya filer för paketerade flöden öppnar du flödesfilen (.tfl) i Tableau Prep Builder för att plocka upp de nya filerna och packar sedan om flödet för att inkludera dina nya fildata.

För att förena databastabeller måste tabellerna vara i samma databas och databasanslutningen måste ha stöd för att använda jokerteckensökning. Följande databaser stöder den här typen av förening:

- Amazon Redshift
- Microsoft SQL Server
- MySQL
- Oracle
- PostgreSQL

Om du lägger till eller tar bort filer eller tabeller efter att du skapat föreningen kan du uppdatera inmatningssteget för att uppdatera flödet med nya eller ändrade data.

Om du behöver förena data från olika datakällor kan du göra det med hjälp av ett föreningssteg. Mer information om hur du skapar föreningssteg finns i [Förena dina data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm#Union) .

### Förena filer

Som standard förenar Tableau Prep Builder alla .csv-filer i samma katalog som .csv-filen du är ansluten till eller alla blad i Excel-filen du är ansluten till.

Om du vill ändra standardföreningen kan du ange ytterligare filterkriterier för att hitta de filer eller blad som du vill inkludera i föreningen.

#### Kärnfilterkriterier

I Tableau Prep Builder version 2022.1.1 och tidigare kan du välja bland följande kriterier:

- Sök i: Välj katalogen som ska användas för att söka efter filer. Markera kryssrutan Inkludera undermappar om du vill inkludera filer i underkatalogen till den överordnade mappen.
- Filer: Välj om du vill inkludera eller utesluta filerna som matchar kriterierna för jokerteckensökningen.
- Matchande mönster (xxx\*): Ange ett mönster för jokerteckensökningen för att hitta filer som har tecknen i filnamnet. Om du till exempel anger order\* returneras alla filer som innehåller ”order” i filnamnet. Lämna det här fältet tomt om du vill inkludera alla filer i den angivna katalogen.

#### Ytterligare filter

_Stöds i Tableau Prep Builder version 2022.2.1 och senare och för flöden som publicerats till Tableau Cloud._

**Obs!** Om du använder ytterligare filter i ditt flöde är schemaläggning av flöden för närvarande endast tillgängligt med Tableau Cloud. Du kan köra flödet manuellt i Tableau Prep Builder eller via kommandoradsgränssnittet. Den här funktionen är inte kompatibel med Tableau Server version 2022.1 och tidigare.

Från och med Tableau Prep Builder version 2022.2.1 har filtreringsalternativen vid sökning efter filer att förena ändrats. Du anger fortfarande en katalog och underkatalog att söka i, men nu kan du ställa in flera filter för att utföra en mer detaljerad sökning.

De här filtreringsalternativen gäller filtyperna Text, Microsoft Excel och Statistik. Du kan välja flera filter. Varje filter tillämpas separat i den ordning du väljer dem, uppifrån och ned. Filter kan för närvarande inte flyttas runt när de väl har lagts till, men du kan ta bort och lägga till filter efter behov.

![Ytterligare filter i Tableau Prep.](/tableau/current/sv-se/prep/sv-se/Img/prep_wildcard_union_filters.png)

Välj bland följande filter:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Filter</th><th>Beskrivning</th></tr><tr><td>Filnamn</td><td>Välj <span class="uicontrol">Matcha</span> eller <span class="uicontrol">Matcha inte</span> för ett filnamnsmönster. Till exempel ”ordrar*”.</td></tr><tr><td>Filstorlek</td><td><p>Filtrera filer genom att välja ett <span class="uicontrol">Storleksintervall</span> eller <span class="uicontrol">Sorterat efter storlek</span>.</p><p><span class="uicontrol">Storleksintervall</span>:Välj bland följande alternativ:</p><ul><li>Ange ett värdeintervall.</li><li>Välj operatorn <span class="uicontrol">Mindre än</span>, <span class="uicontrol">Mindre än eller lika med</span>, <span class="uicontrol">Större än eller lika med</span> eller <span class="uicontrol">Större än</span> och tillämpa den på ett enskilt värde.</li></ul><p><span class="uicontrol">Sorterat efter storlek</span>: Inkludera eller exkludera de N största eller minsta filerna.</p></td></tr><tr><td>Datum skapat</td><td><p>Filtrera filer genom att välja ett <span class="uicontrol">Datumintervall</span>, ett <span class="uicontrol">Relativt datum</span> eller <span class="uicontrol">Sorterat efter datum</span>.</p><p><span class="uicontrol">Datumintervall</span>:Välj bland följande alternativ:</p><ul><li>Ange ett datum- och tidsintervall.</li><li>Välj operatorn <span class="uicontrol">Före</span>, <span class="uicontrol">Före eller samma som</span>, <span class="uicontrol">Efter eller samma som</span> eller <span class="uicontrol">Efter</span> och tillämpa den på ett enskilt värde.</li></ul><p><span class="uicontrol">Relativt datum</span>: Inkludera eller exkludera ett exakt intervall av år, kvartal, månader, veckor eller dagar. Du kan också konfigurera ett ankare som är relativt till ett specifikt datum.</p><p class="note"><b>Obs!</b> ”Sista” datumperioder inkluderar hela den aktuella tidsenheten. Detta gäller även om vissa datum inte har inträffat ännu. Om du till exempel väljer den senaste månaden och det aktuella datumet är 7 januari visar Tableau datumen för 1 till 31 januari.</p><p><span class="uicontrol">Sorterat efter datum</span>: Inkludera eller exkludera de N nyaste eller äldsta filerna.</p></td></tr><tr><td>Datum ändrat</td><td><p>Filtrera filer genom att välja ett <span class="uicontrol">Datumintervall</span>, ett <span class="uicontrol">Relativt datum</span> eller <span class="uicontrol">Sorterat efter datum</span>.</p><p><span class="uicontrol">Datumintervall</span>:Välj bland följande alternativ:</p><ul><li>Ange ett datum- och tidsintervall.</li><li>Välj operatorn <span class="uicontrol">Före</span>, <span class="uicontrol">Före eller samma som</span>, <span class="uicontrol">Efter eller samma som</span> eller <span class="uicontrol">Efter</span> och tillämpa den på ett enskilt värde.</li></ul><p><span class="uicontrol">Relativt datum</span>: Inkludera eller exkludera ett exakt intervall av år, kvartal, månader, veckor eller dagar. Du kan också konfigurera ett ankare som är relativt till ett specifikt datum.</p><p class="note"><b>Obs!</b> ”Sista” datumperioder inkluderar hela den aktuella tidsenheten. Detta gäller även om vissa datum inte har inträffat ännu. Om du till exempel väljer den senaste månaden och det aktuella datumet är 7 januari visar Tableau datumen för 1 till 31 januari.</p><p><span class="uicontrol">Sorterat efter datum</span>: Inkludera eller exkludera de N nyaste eller äldsta filerna.</p></td></tr></tbody></table>

**Obs!** Instruktionerna nedan varierar beroende på din version av Tableau Prep Builder.

#### Skapa en inmatningsförening

_Gäller Tableau Prep Builder version 2022.2.1 och senare_

1. Klicka på knappen Lägg till anslutning ![En knapp för att lägga till en dataanslutning.](/tableau/current/sv-se/prep/sv-se/Img/prep_addconnection.png). Under Anslut klickar du sedan på Textfil för .csv-filer, Microsoft Excel för Excel-filer eller Statistikfil för statistikfiler och väljer en fil som du vill öppna.
2. Välj fliken Tabeller i rutan Inmatning och välj sedan Förena flera tabeller.
    
    ![Tabellen Inmatning med Förena flera tabeller valt för källan.](/tableau/current/sv-se/prep/sv-se/Img/prep_inputunion1.png)
3. Välj en mapp att söka i. Du kan också inkludera alla undermappar som listas i en viss katalog för att utöka din sökning.
4. Klicka på Lägg till filfilter och välj bland följande alternativ:
    
    - Filnamn: Ange ett namnmönster att söka på.
    - Filstorlek: Sök efter storleksintervall eller sorterat efter storlek.
    - Datum skapat: Sök efter datumintervall, relativt datum eller sorterat efter datum.
    - Datum ändrat: Sök efter datumintervall, relativt datum eller sorterat efter datum.
5. Klicka på Lägg till filfilter igen för att lägga till fler filter.
    
    Filterresultat visas i avsnittet Inkluderade tabeller.
    
    ![Tabellen Inmatning med två inkluderade tabeller.](/tableau/current/sv-se/prep/sv-se/Img/prep_inputunion2.png)
6. Klicka på Tillämpa för att förena filerna.

När du lägger till ett nytt steg i flödet kan du se alla filer som har lagts till i datauppsättningen i fältet Filsökvägar i rutan Profil. Det här fältet läggs till automatiskt.

![När du lägger till ett nytt steg i flödet kan du se alla filer som har lagts till i datauppsättningen i fältet Filsökvägar i rutan Profil.](/tableau/current/sv-se/prep/sv-se/Img/prep_inputunion3.png)

Skapa en inmatningsförening (version 2022.1.1 och tidigare)

1. Klicka på knappen Lägg till anslutning ![En knapp för att lägga till en dataanslutning.](/tableau/current/sv-se/prep/sv-se/Img/prep_addconnection.png). Under Anslut klickar du sedan på Textfil för .csv-filer eller Microsoft Excel för Excel-filer och väljer en fil som du vill öppna.
2. Välj fliken Flera filer i rutan Inmatning och välj sedan Förening med jokertecken.
    
    ![En inmatningsförening som använder ett matchande mönster.](/tableau/current/sv-se/prep/sv-se/Img/prep_wildcard.png)
    
    Exemplet nedan visar en inmatningsförening som använder ett matchande mönster. Plustecknet på filikonen i inmatningssteget Orders\_Central i rutan Flöde indikerar att det här steget innehåller en inmatningsförening. Filerna i föreningen listas under Inkluderade filer.
    
    ![En inmatningsförening som använder ett matchande mönster.](/tableau/current/sv-se/prep/sv-se/Img/prep_wildcard_apply.png)
3. Använd alternativen Sök, Fil och Matchande mönster för att hitta filerna som du vill förena.
4. Klicka på Tillämpa för att förena filerna.

När du lägger till ett nytt steg i flödet kan du se alla filer som har lagts till i datauppsättningen i fältet Filsökvägar i rutan Profil. Det här fältet läggs till automatiskt.

![Alla filer som har lagts till i datauppsättningen i fältet Filsökvägar i rutan Profil.](/tableau/current/sv-se/prep/sv-se/Img/prep_wildcard2.png)

### Förena databastabeller

_Stöds i Tableau Prep Builder version 2018.3.1 och senare_

**Obs!** Inmatningsföreningens gränssnitt för databastabeller har uppdaterats i Tableau Prep Builder version 2022.2.1. Dina alternativ kan se något olika ut beroende på version.

1. Klicka på knappen Lägg till anslutning![En knapp för att lägga till en dataanslutning.](/tableau/current/sv-se/prep/sv-se/Img/prep_addconnection.png). Under Anslut ansluter du till en databas som har stöd för inmatningsföreningar.
2. Dra en tabell till rutan flöde.
3. Välj fliken Tabeller i rutan Inmatning och välj sedan Förena flera tabeller.
    
    _I tidigare versioner väljer du fliken Flera tabeller och sedan Förening med jokertecken._
    
    ![Fliken Tabeller i rutan Inmatning i ett Tableau Prep-flöde.](/tableau/current/sv-se/prep/sv-se/Img/prep_databaseunion_2022.2.png)
4. I fältet Tabeller väljer du Inkludera eller Exkludera från alternativen i listrutan. Ange sedan ett matchande mönster för att hitta de tabeller som du vill förena.
    
    _I tidigare versioner använder du alternativen Sök, Tabeller och Matchande mönster._
    
    Endast tabeller som visas i rutan Anslutningar i avsnittet Tabeller kan inkluderas i föreningen. Sökningen med inmatningsförening söker inte över scheman eller över databasanslutningen för att hitta tabeller.
5. Klicka på Tillämpa för att förena tabelldata.
    
    När du lägger till ett nytt steg i flödet kan du se alla tabeller som lagts till i datauppsättningen i fältet Tabellnamn i rutan Profil. Det här fältet läggs till automatiskt.
    
    ![Ett Tableau Prep-flöde som visar fältet Tabellnamn tillagt efter sammanslutning av flera tabeller i inmatningssteget.](/tableau/current/sv-se/prep/sv-se/Img/prep_database_tables_2022.2.png)

### Slå samman fält efter en förening

När du har skapat en förening i inmatningssteget kanske du vill slå samman fält. Du kan göra detta i alla efterföljande steg utom stegen Inmatning och Utmatning. Mer information finns i [Fler alternativ för att slå samman fält](https://help.tableau.com/current/prep/sv-se/prep_combine.htm#merge_fields).

## Koppla data i inmatningssteget

När du ansluter till databaser som innehåller tabeller med relationsdata i Tableau Prep Builder (version 2019.3.1 och senare) och på webben kan Tableau Prep upptäcka och visa vilka fält i en tabell som identifieras som den unika identifieraren och vilka fält som identifieras som ett relaterat fält samt visa de relaterade tabellnamnen för fälten.

En ny kolumn med namnet Länkade nycklar visas i rutan Inmatning och visar följande relationer om de finns:

- ![En ikon som föreställer en husnyckel. ](/tableau/current/sv-se/prep/sv-se/Img/prep_pirmary_key_icon.png) Unik identifierare. Det här fältet identifierar varje rad i tabellen unikt. Det kan finnas flera unika identifierare i en tabell. Värdena i fälten måste vara unika och får inte vara tomma eller null.
- ![Ikonen för relaterade nycklar.](/tableau/current/sv-se/prep/sv-se/Img/prep_related_key_icon.png) Relaterat fält. Det här fältet relaterar tabellen till en annan tabell i databasen. Det kan finnas flera relaterade fält i en tabell.
- ![En ikon med två nycklar och en länk, som representerar en unik identifierare i en tabell och även relaterar tabellen till en annan tabell i databasen.](/tableau/current/sv-se/prep/sv-se/Img/prep_combo_key_icon.png) Både unik identifierare och relaterat fält. Fältet är en unik identifierare i den här tabellen och relaterar också tabellen till en annan tabell i databasen.

![En exempeltabell med beskrivningar av länkade nycklar.](/tableau/current/sv-se/prep/sv-se/Img/prep_linked_keys1.png)

Du kan utnyttja de här relationerna för att snabbt hitta och lägga till de relaterade tabellerna i flödet eller skapa kopplingar från inmatningssteget. Den här funktionen är tillgänglig för alla databaskopplingar som stöds där tabellrelationer definieras.

1. Anslut till en databas (till exempel Microsoft SQL Server) som innehåller relationsdata för fält, till exempel unika identifierare eller relaterade fält (sekundärnyckel).
2. I rutan Inmatning klickar du på ett fält som är markerat som ett ![Ikonen för relaterade nycklar.](/tableau/current/sv-se/prep/sv-se/Img/prep_related_key_icon.png) relaterat fält eller som ![En ikon med två nycklar och en länk, som representerar en unik identifierare i en tabell och även relaterar tabellen till en annan tabell i databasen.](/tableau/current/sv-se/prep/sv-se/Img/prep_combo_key_icon.png) både en unik identifierare och ett relaterat fält.
    
    En dialogruta öppnas som visar en lista över relaterade tabeller.
3. Hovra över tabellen som du vill lägga till eller koppla och klicka på plusknappen för att lägga till tabellen i flödet, eller klicka på knappen koppla för att skapa en koppling till den valda tabellen.
    
    ![Menyalternativet Relaterade tabeller.](/tableau/current/sv-se/prep/sv-se/Img/prep_linked_keys2.png)
    
    Om du skapar en koppling använder Tableau Prep den definierade fältrelationen för att koppla tabellerna och visar dig en förhandsgranskning av kopplingssatserna som programmet kommer att använda för att skapa kopplingen.
    
    ![Ett exempel på länkade nycklar från två tabeller.](/tableau/current/sv-se/prep/sv-se/Img/prep_linked_keys3.png)
4. Alternativt kan du koppla relaterade tabeller från menyn i rutan Flöde. Klicka på plusikonen ![En knapp med ett plustecken.](/tableau/current/sv-se/prep/sv-se/Img/prep_addicon.png) och välj sedan Lägg till koppling för att se en lista över relaterade tabeller. Tableau Prep skapar kopplingen baserat på de fält som utgör förhållandet mellan de två tabellerna.
    
    **Obs!** Om din tabell inte har tabellrelationer definierade kan det här alternativet inte användas.
    
    ![Ett menyalternativ som visar hur man lägger till en koppling med exempeltabeller.](/tableau/current/sv-se/prep/sv-se/Img/prep_linked_keys4.png)

Mer information om att arbeta med kopplingar finns i [Koppla dina data](https://help.tableau.com/current/prep/sv-se/prep_combine.htm#Join).