---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 832fb71ff509070934290bb1a920da430f9a48ffe4d62d684728a144159bd25b
title: Referenslinjer, band, distributioner och lådor
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/reference_lines.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/reference_lines.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de149ec8f7921fbb4afa42df9285132c238ccc758cdeab710aef5a3542e9dea5
description: Add reference lines, bands, distributions, and box plots to a continuous axis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Referenslinjer, band, distributioner och lådor

Du kan lägga till en referenslinje, ett band, en distribution eller låda och morrhår för att identifiera ett specifikt värde, en viss region eller ett visst intervall på en kontinuerlig axel.Om du till exempel analyserar den månatliga försäljningen för flera produkter kan du ta med en referenslinje över genomsnittlig försäljning som jämförelse.

Tableau stödjer valfritt antal referenslinjer, band, distributioner och lådor och morrhår i vyer.

## Typer av referenslinjer, band, distributioner och lådor

Du kan lägga till referenslinjer, band, distributioner eller (i Tableau Desktop men inte på webben) lådor och morrhår till en kontinuerlig axel i vyn.

- **Referenslinjer** – lägg till en referenslinje vid ett konstant eller beräknat värde på axeln.Beräknade värden kan baseras på ett visst fält.Du kan även inkludera konfidensintervall med en referenslinje.
    
    ![Ett stapeldiagram som visar försäljning för tre olika segment och en referenslinje.](/tableau/current/sv-se/public/desktop/sv-se/Img/reflines1.png)
- **Referensband** – referensband skuggar ett område bakom markeringarna i vyn, mellan två konstanta eller beräknade värden på axeln.
    
    ![Ett stapeldiagram som visar försäljning för tre olika segment och en referenslinje.](/tableau/current/sv-se/public/desktop/sv-se/Img/reflines2.png)
- **Referensdistributioner** – referensdistributioner tillför en skuggskala som anger värdedistributionen längs axeln.Distributionen kan anges som procentandel, percentiler, kvantiler (som på bilden nedan) eller standardavvikelse.
    
    ![Ett stapeldiagram som visar försäljning för tre olika segment och en referenslinje.](/tableau/current/sv-se/public/desktop/sv-se/Img/reflines3.png)
    
    Referensdistributioner kan även användas för att skapa jämförande stapeldiagram.Mer information finns i [Lägga till ett jämförande stapeldiagram](#Add_Bullet_Graphs) längre ner i den här artikeln.
- Låda och morrhår – Låda och morrhår är en standardiserad graf som beskriver distributionen av värden längs en axel.I låda och morrhår visas kvartiler (även kallade gångjärn) och morrhår.Tableau erbjuder olika format för låda och morrhår, med alternativ för att konfigurera placeringen av morrhår och andra detaljer.
    
    ![Ett låddiagram som jämför två uppsättningar data.](/tableau/current/sv-se/public/desktop/sv-se/Img/refline_boxplot_modern.png)

## Lägga till en referenslinje

Du kan lägga till en referenslinje till valfri kontinuerlig axel i vyn.

**Lägga till en referenslinje:**

1. Dra Referenslinje från rutan Analys till vyn.Tableau visar möjliga destinationer.Urvalet varierar beroende på typen av objekt och den aktuella vyn.
    
    I ett enkelt fall erbjuder målområdet tre alternativ:
    
    ![Dra och släpp ett referensband.](/tableau/current/sv-se/public/desktop/sv-se/Img/reference_bands_simple_drop_web.png)
    
    Den här vyn kommer från en webbredigeringssession.I Tableau Desktop är processen densamma, men användargränssnittet ser lite annorlunda ut.Termerna Tabell, Ruta och Cell definierar objektets omfattning:
    
    ![Tre stapeldiagram som jämför försäljningen för tre regioner under 2009 och 2010 och visar genomsnittlig försäljning för hela tabellen, per ruta och per cell.](/tableau/current/sv-se/public/desktop/sv-se/Img/reflines_scope1.png)
    
    För en mer komplicerad vy – till exempel en vy med dubbla axlar – visar Tableau ett utökat område där du kan släppa objekt:
    
    ![Alternativet Lägg till ett referensband med typerna Tabell, Ruta och Cell.](/tableau/current/sv-se/public/desktop/sv-se/Img/reference_lines_notsimple_drop_web.png)
    
    Om du släpper objektet i någon av de tre större lådorna i sidhuvudet läggs en separat referenslinje till för varje kontinuerligt fält i vyn:
    
    ![Ett linjediagram över vinst och försäljning över tid.](/tableau/current/sv-se/public/desktop/sv-se/Img/reference_lines_we2.png)
    
    Om du släpper objektet i en nedre låda som är justerad till ett specifikt kontinuerligt fält läggs linjen till på den axeln, med angiven omfattning.
    
    När du släpper linjen i målområdet visas en dialogruta i Tableau:
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-version</b></td><td><b>Webbversion</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/addline2.png" style="text-align: center;" alt="En dialogruta med alternativ för att redigera referenslinjer, band eller rutor."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/reference_lines_web3.png" alt="Dialogrutan Redigera linje för en linje, ett band eller ett distributionsband."></p></td></tr></tbody></table>
2. Alternativet Linje är valt längst upp i dialogrutan.
3. Välj ett kontinuerligt fält från fältet Värde som ska användas som utgångspunkt för referenslinjen.Du kan även välja en parameter.
    
    Du kan inte välja ett kontinuerligt fält som inte finns med i vyn som utgångspunkt för referenslinjen.Om du vill använda ett sådant kontinuerligt fält gör du följande:
    
    1. Dra det kontinuerliga fältet från fönstret Data till målet Information på kortet Markeringar.
    2. Ändra vid behov det kontinuerliga fältets aggregering.
        
        Vyn ändras inte om du gör det här, men du kan använda det kontinuerliga fältet som grund för ditt referensband.
    3. Klicka på referenslinjen i vyn och välj Redigera för att öppna dialogrutan Redigera linje på nytt.
4. Välj en aggregering.Vilka aggregeringar som visas beror på vilket kontinuerligt fält du väljer:
    
    - **Totalsumma** – placerar en linje vid aggregeringen av alla värden i antingen cellen, rutan eller hela vyn.Detta alternativ är särskilt användbart vid beräkning av ett vägt genomsnitt snarare än ett medelvärde.Det är också användbart när du arbetar med en beräkning med en anpassad aggregering.Totalsumman beräknas med hjälp av underliggande data och beter sig på samma sätt som när du väljer ett av alternativen för totalsummor på menyn Analys.
    - **Summa** – placerar en linje vid summan av alla värden i antingen cellen, rutan eller hela vyn.
    - **Konstant** – placerar en linje vid det angivna värdet på axeln.
    - **Minimum** – placerar en linje vid det minsta värdet.
    - **Maximum** – placerar en linje vid det största värdet.
    - **Genomsnitt** – placerar en linje vid det genomsnittliga värdet längs axeln.
    - **Median** – placerar en linje vid medianvärdet.
5. Välj hur du vill etikettera linjen:
    
    - **Inget** – välj det här alternativet för att inte visa någon etikett för referenslinjen.
    - **Värde** – välj det här alternativet för att visa en etikett som motsvarar linjens värde på axeln.
    - **Beräkning** – välj det här alternativet för att visa namnet på det fält som är utgångspunkt för referenslinjen, samt eventuella beräkningar som utförs.
    - **Anpassad** - välj det här alternativet för att skapa en anpassad etikett i textrutan.Du kan använda menyn till höger om textrutan för att infoga värden som t.ex. beräkningen eller värdet.Du kan också skriva text direkt i rutan, vilket betyder att du kan skapa ett värde som `<Field Name> = <Value>`.
6. Välj hur du vill att verktygstipset ska visas.
    - **Inget** – välj det här alternativet för att inte visa något verktygstips för referenslinjen.
    - **Automatiskt** – välj det här alternativet för att visa standardverktygstipset för referenslinjen.
    - **Anpassad** - välj det här alternativet för att skapa en anpassad etikett i verktygstipset.Du kan använda menyn till höger om textrutan för att infoga värden som t.ex. beräkningen eller värdet.Du kan också skriva text direkt i rutan, vilket betyder att du kan skapa ett värde som `<Field Name> = <Value>`.
7. Ange om du vill visa linjen med ett konfidensintervall, endast linjen eller endast konfidensintervallet.
    
    Distributionsbanden i konfidensintervallet skuggar regionen där populationsgenomsnittet faller _n_ % av gångerna. _n_ är det värde som du väljer i listrutan till höger.Du kan välja ett av de angivna numeriska värdena eller välja en parameter.
    
    ![En listrutemeny med olika alternativ för genomsnitt, inklusive 95.](/tableau/current/sv-se/public/desktop/sv-se/Img/reference_lines_web4.png)
    
    Ju högre värde du väljer, desto bredare blir banden.
8. I Tableau Desktop kan du även ange formateringsalternativ för linjen.
    
    ![En dialogruta med alternativ för att formatera en linje, inklusive linjetyp, färg och vikt.](/tableau/current/sv-se/public/desktop/sv-se/Img/addline5.png)
9. Alternativt kan du lägga till en fyllnadsfärg ovanför och under linjen.
    
    ![Dialogrutan för linjeformatering, med alternativ för att fylla ovanför och under linjerna med en färgpalett på 18 nyanser, från djupt svart till ljusblå.](/tableau/current/sv-se/public/desktop/sv-se/Img/addline6.png)
    
    När du visar både linje och konfidensintervall blir skuggningen mörkare inom konfidensintervallet och ljusare utanför det:
    
    ![Ett låddiagram som visar medianinternetanvändning per region och linjer som har lagts till vid konfidensnivåer.](/tableau/current/sv-se/public/desktop/sv-se/Img/addline8.png)
    
    När du visar konfidensintervall utan linje ignoreras fyllnadsfärgerna.Inställningarna du gjort tillämpas om du senare skulle bestämma dig för att visa en linje.
10. Ange om du vill Visa omberäknad linje för markerade eller valda datapunkter.Mer information finns i [Jämför markeringsdata med omberäknade rader](https://help.tableau.com/current/public/desktop/sv-se/data_explore_analyze_interact.htm#RecalcLines).

## Lägga till referensband

Referensband är skuggade områden bakom markeringarna i vyn, mellan två konstanta eller beräknade värden på axeln.Du kan lägga till referensband till valfri kontinuerlig axel i vyn.

**Lägga till ett referensband:**

1. Dra Referensband från rutan Analys till vyn.Tableau visar möjliga destinationer.Urvalet varierar beroende på typen av objekt och den aktuella vyn.
    
    I ett enkelt fall erbjuder målområdet endast tre alternativ:
    
    ![Dra och släpp ett referensband.](/tableau/current/sv-se/public/desktop/sv-se/Img/reference_bands_simple_drop_web.png)
    
    Termerna Tabell, Ruta och Cell definierar objektets omfattning:
    
    ![Tre stapeldiagram som jämför försäljningen för tre regioner under 2009 och 2010 och visar genomsnittlig försäljning för hela tabellen, per ruta och per cell.](/tableau/current/sv-se/public/desktop/sv-se/Img/reflines_scope1.png)
    
    För en mer komplicerad vy – till exempel en vy med dubbla axlar – visar Tableau ett utökat område där du kan släppa objekt. Området ser ut så här:
    
    ![Alternativet Lägg till ett referensband med typerna Tabell, Ruta och Cell.](/tableau/current/sv-se/public/desktop/sv-se/Img/reference_bands_notsimple_drop_web.png)
    
    Om du släpper objektet i någon av de tre större lådorna i sidhuvudet läggs en separat uppsättning band till för varje kontinuerligt fält i vyn:
    
    ![En försäljningsprognos för konsumenter, företag och hemmakontor per månad.](/tableau/current/sv-se/public/desktop/sv-se/Img/reference_bands_web2.png)
    
    Om du istället släpper objektet i någon av de nedre lådorna som är justerade till ett specifikt fält läggs bandet till på fältets axel, med angiven omfattningen.
    
    När du släpper bandet i målområdet visas en dialogruta i Tableau:
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-version</b></td><td><b>Webbversion</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/addband2.png" style="text-align: center;" alt="En dialogruta för att redigera referenslinjer, band eller rutor i ett diagram."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/reference_bands_web3.png" alt="Ett formulär för redigering av ett band, med alternativ för lägsta och högsta värden och möjlighet att räkna om bandet för valda data."></p></td></tr></tbody></table>
2. Området Band har redan valts längst upp i dialogrutan.
3. Välj två kontinuerliga fält som ska användas som utgångspunkt för referensbandet, ett i varje Värde\-fält.Du kan även välja en parameter från listrutorna.Välj inte samma kontinuerliga fält och aggregering i båda områden.
    
    Du kan inte välja ett kontinuerligt fält som inte finns med i vyn som utgångspunkt för referensbandet.Om du vill använda ett sådant kontinuerligt fält gör du följande:
    
    1. Dra det kontinuerliga fältet från fönstret Data till målet Information på kortet Markeringar.
    2. Ändra vid behov det kontinuerliga fältets aggregering.
        
        Vyn ändras inte om du gör det här, men du kan använda det kontinuerliga fältet som grund för ditt referensband.
    3. Klicka på referensbandet i vyn och välj Redigera för att öppna dialogrutan Redigera band på nytt, och välj det kontinuerliga fältet i området Värde (från) och ett i området Värde (till).
4. Välj en beräkning för varje värde.Vilka aggregeringar som visas beror på vilket kontinuerligt fält du väljer:
    
    - **Totalsumma** – utökar bandet till ett värde som är aggregeringen av alla värden i antingen cellen, rutan eller hela vyn.Detta alternativ är särskilt användbart vid beräkning av ett vägt genomsnitt snarare än ett medelvärde.Det är också användbart när du arbetar med en beräkning med en anpassad aggregering.Totalsumman beräknas med hjälp av underliggande data och beter sig på samma sätt som när du väljer ett av alternativen för totalsummor på menyn Analys.
    - **Summa** – utökat bandet till ett värde som är summan av alla värden i antingen cellen, rutan eller hela vyn.
    - **Konstant** – utökar bandet till ett värde som motsvarar det angivna värdet på axeln.
    - **Minimum** – utökar bandet till ett värde som motsvarar det minsta värdet.
    - **Maximum** – utökar bandet till ett värde som motsvarar det största värdet.
    - **Genomsnitt** – utökar bandet till ett värde som motsvarar det genomsnittliga värdet på axeln.
    - **Median** – utökar bandet till ett värde som motsvarar medianvärdet.
5. Välj hur du vill etikettera banden:
    
    - **Inget** – välj det här alternativet för att inte visa någon etikett för referensbandet.
    - **Värde** – välj det här alternativet för att visa en etikett som motsvarar bandets värde på axeln.
    - **Beräkning** – välj det här alternativet för att visa namnet på det kontinuerliga fält som är utgångspunkt för referensbandet, samt eventuella beräkningar som utförs.
    - **Anpassad** - välj det här alternativet för att skapa en anpassad etikett i textrutan.Du kan använda menyn till höger om textrutan för att infoga värden som t.ex. beräkningen eller värdet.Du kan också skriva text direkt i rutan, vilket betyder att du kan skapa ett värde som `<Field Name> = <Value>`.
6. Välj hur du vill att verktygstipset ska visas.
    
    - **Inget** – välj det här alternativet för att inte visa något verktygstips för referensbandet.
    - **Automatiskt** – välj det här alternativet för att visa standardverktygstipset för referensbandet.
    - **Anpassad** - välj det här alternativet för att skapa en anpassad etikett i verktygstipset.Du kan använda menyn till höger om textrutan för att infoga värden som t.ex. beräkningen eller värdet.Du kan också skriva text direkt i rutan, vilket betyder att du kan skapa ett värde som `<Field Name> = <Value>`.

1. I Tableau Desktop kan du även ange formateringsalternativ för banden.Du kan markera de två värdena med en linje eller välja en skuggfärg för bandet.
    
    ![En dialogruta för att redigera band med alternativ för linje- och bakgrundsfärg.](/tableau/current/sv-se/public/desktop/sv-se/Img/addband8.png)
2. Ange om du vill Visa omberäknad linje för markerade eller valda datapunkter.Mer information finns i [Jämför markeringsdata med omberäknade rader](https://help.tableau.com/current/public/desktop/sv-se/data_explore_analyze_interact.htm#RecalcLines).

## Lägga till referensdistributioner

När du lägger till en referensdistribution anger du ett, två eller flera värden.Med ett värde är resultatet en linje, med två eller fler värden är resultatet en uppsättning av ett, två eller fler band.

**Lägga till en referensdistribution:**

1. Dra Distributionsband från rutan Analys till vyn.Tableau visar möjliga destinationer.Urvalet varierar beroende på typen av objekt och den aktuella vyn.
2. Välj en omfattning för distributionen.Termerna Tabell, Ruta och Cell definierar objektets omfattning:
    
    ![Tre stapeldiagram som jämför försäljningen för tre regioner under 2009 och 2010 och visar genomsnittlig försäljning för hela tabellen, per ruta och per cell.](/tableau/current/sv-se/public/desktop/sv-se/Img/reflines_scope1.png)
3. Välj den beräkning som ska användas för att skapa distributionen.
    
    - **Procentandelar** – skuggar intervallet mellan de angivna procentvärdena.Använd ett kommatecken för att separera två eller fler procentvärden (till exempel `60, 80`) och ange vilket mätvärde och vilken aggregering som ska användas för procentvärdena.
        
        ![En dialogruta som visar beräkningsprocentsatser på 60 % och 80 %.](/tableau/current/sv-se/public/desktop/sv-se/Img/distribution6.png)
    - **Percentil** – skuggar intervall vid de angivna percentilerna.Välj _Ange ett värde_ från listrutan Värde och ange sedan minst två numeriska värden, avgränsade med kommatecken (till exempel `60,80` eller `25, 50, 75`).
    - **Kvantiler** – delar upp vyn i det angivna antalet sektioner med hjälp av skuggor och linjer.När du väljer den här beräkningen måste du även ange antalet sektioner (från 3 till 10).Om du till exempel väljer 3 beräknar Tableau gränserna mellan den första, andra och tredje tertialen genom att anropa den allmänna kvantilfunktionen och begära kvantilerna 33,33 och 66,66.Sedan skuggas de tre tertialerna annorlunda.
        
        Tableau använder uppskattningstyp 7 i R-standarden för att beräkna kvantiler och percentiler.
    - **Standardavvikelse** – placerar linjer och skuggor som indikerar det angivna antalet standardavvikelser över och under medelvärdet.När du väljer det här alternativet måste du ange faktorn, det vill säga antalet standardavvikelser, och om beräkningen har gjorts på ett urval eller på populationen.
4. Välj hur du vill etikettera distributionsbanden:
    
    - **Inget** – välj det här alternativet för att inte visa någon etikett för distributionsbanden.
    - **Värde** – välj det här alternativet för att visa en etikett som motsvarar varje distributionsbands värde på axeln.
    - **Beräkning** – välj det här alternativet för att visa namnet på det kontinuerliga fält som är utgångspunkt för distributionsbanden, samt eventuella beräkningar som utförs.
    - **Anpassad** - välj det här alternativet för att skapa en anpassad etikett i textrutan.Du kan använda menyn till höger om textrutan för att infoga värden som t.ex. beräkningen eller värdet.Du kan också skriva text direkt i rutan, vilket betyder att du kan skapa ett värde som `<Field Name> = <Value>`.
5. Ange om du vill Visa omberäknat band för markerade eller valda datapunkter.Mer information finns i [Jämför markeringsdata med omberäknade rader](https://help.tableau.com/current/public/desktop/sv-se/data_explore_analyze_interact.htm#RecalcLines) i onlinehjälpen för Tableau Desktop.

## Lägga till ett jämförande stapeldiagram

Referensdistributioner kan även användas för att skapa jämförande stapeldiagram.Ett jämförande stapeldiagram är en variation av ett stapeldiagram som har utvecklats för att ersätta instrumentbrädans mätare.Det jämförande stapeldiagrammet används vanligtvis för att jämföra ett primärt mätvärde med ett eller flera andra mätvärden inom ramen för kvalitativa prestandaintervall, som dålig, tillfredsställande och bra.Du kan skapa ett jämförande stapeldiagram genom att lägga till en distribution som indikerar de kvalitativa prestandaintervallen och en linje som indikerar målet.I följande procedur används Visa mig för att göra processen enklare.

1. Välj en eller flera dimensioner och två mätvärden i rutan Data.I det jämförande stapeldiagrammet jämförs mätvärden.Till exempel budget kontra faktiskt värde, faktiskt värde kontra målvärde o.s.v. Välj flera fält i rutan Data genom att hålla inne Ctrl-tangenten medan du klickar på fälten.Om du använder exempelarbetsboken Superstore kan du välja de fält som visas nedan:
    
    ![En lista över dimensioner och mätvärden från Superstore-datauppsättningen, med alternativen Produktkategori och Underkategori samt mätvärdena Vinst och Försäljning valda.](/tableau/current/sv-se/public/desktop/sv-se/Img/bulletgraph1web.png)
2. Klicka på **Visa mig** i verktygsfältet.
    
    ![Rutan Data med dimensionen Orderdatum och mätvärdet Vinst markerade.](/tableau/current/sv-se/public/desktop/sv-se/Img/example6b_10.0.png)
3. Välj **Jämförande stapeldiagram** i rutan Visa mig.
    
    ![Visa mig-rutan, med flera tillgängliga visualiseringsalternativ.Jämförande stapeldiagram är valda och texten ”För jämförande stapeldiagram kan du prova 0 eller fler dimensioner, eller 2 mätvärden” visas.](/tableau/current/sv-se/public/desktop/sv-se/Img/bulletgraph3_10.0.png)

Tableau lägger till en referensdistribution som anges till 60 % och 80 % av genomsnittet av mätvärdet i Detalj.Det lägger även till en referenslinje som markerar genomsnittet för samma mätvärde.Det andra mätvärdet placeras på hyllan Rader.

![En visualisering med ett jämförande stapeldiagram som visar vinst per kategori och underkategori.](/tableau/current/sv-se/public/desktop/sv-se/Img/bulletgraph4.png)

Du kan redigera något av dessa för att ändra definitionen.Det kan till exempel hända att du vill lägga till 100 % till uppsättningen av distributionsbandsvärden eller dra en linje vid ett konstant värde.Klicka på ytterkanten eller ett distributionsband, eller på linjen, och välj sedan Redigera.

## Skapa låda och morrhår

I Tableau Desktop, men inte på webben, kan du lägga till låda och morrhår till en kontinuerlig axel.

Använd låda och morrhår, även känd som låda- och morrhårsdiagram för att visa fördelningen av värden längs en axel.

Lådor anger de mellersta 50 procenten av data (det vill säga de två mittersta kvartilerna av datafördelningen). Du kan konfigurera linjer, så kallade _morrhår_, för att visa alla punkter inom 1,5 gånger kvartilavståndet (med andra ord, alla punkter inom 1,5 gånger bredden på den angränsande lådan) eller alla punkter vid maximal omfattning av data, såsom visas på följande bild:

![Ett låddiagram som visar genomsnittlig vikt efter kön.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot1.png)

Låda och morrhår finns även tillgängligt i rutan Visa mig om du har minst ett mätvärde i vyn:

![Visa mig-rutnätet med diagramalternativ, där alternativet att skapa ett låddiagram är valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot2.png)

Mer information om Visa mig finns i [Använd Visa mig för att starta en vy](https://help.tableau.com/current/public/desktop/sv-se/buildauto_showme.htm).

**Lägga till låda och morrhår:**

1. Högerklicka (Ctrl-klicka på Mac) på en kvantitativ axel och välj Lägg till referenslinje.
    
    ![En snabbmeny för en diagramaxel, med alternativ för att redigera axelintervallet, välja markeringar, synkronisera axeln, formatera axeln, visa rubriken och lägga till en referenslinje.](/tableau/current/sv-se/public/desktop/sv-se/Img/addline1.png)
2. I dialogrutan Lägg till referenslinje, band eller låda väljer du Låda och morrhår.
    
    ![En dialogruta med alternativ för att lägga till en linje, band, distribution eller låda och morrhår.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot3.png)
3. Under Diagramalternativ anger du placeringen av morrhåren:
    
    - Data inom 1,5 gånger kvartilavståndet – placerar morrhår på 1,5 gånger kvartilavståndet, d.v.s. 1,5 gånger längre ut än den angränsande lådans bredd.Detta kallas även en schematisk låda och morrhår.
    - Max utsträckning för data – placerar morrhår vid den mest avlägsna datapunkten (markeringen) i distributionen.Detta kallas även en grundläggande låda och morrhår.
4. Ange om underliggande markeringar ska döljas (utom utstickare), d.v.s. om alla markeringar utom dem som ligger utanför morrhåren ska döljas.
5. Konfigurera utseendet på diagrammet genom att välja Stil , Fyllnad, Kant och Morrhår.

### Alternativ för låda och morrhår: Visa mig kontra Lägg till referenslinje, band eller låda

Skillnaden mellan att lägga till låda och morrhår med hjälp av Visa mig och att lägga till låda och morrhår med hjälp av Lägg till referenslinje är att med Visa mig är det låda och morrhår som är själva visualiseringen, medan du med Lägg till referenslinje, band eller låda lägger till låda och morrhår i en befintlig visualisering.Du kan till exempel skapa följande vy genom att välja en cirkelvy i Visa mig och sedan lägga till låda och morrhår från Lägg till referenslinje:

![Ett låddiagram med orange cirklar.](/tableau/current/sv-se/public/desktop/sv-se/Img/boxplot4.png)

## Redigera befintliga referenslinjer, band och distributioner

Du kan redigera befintliga linjer, band eller distributioner.Du kan göra det genom att klicka på en linje eller på ytterkanten av ett band och välja Redigera för att öppna redigeringsrutan för objektet på nytt.

![Ett linjediagram över konsumentförsäljningsprognoser, med en listrutemeny för att justera eller ta bort maxvärdet.](/tableau/current/sv-se/public/desktop/sv-se/Img/reference_lines_web5.png)

## Ta bort referenslinjer, band eller distributioner

Du kan ta bort en referenslinje, ett band eller en distribution genom att klicka på en linje eller på ytterkanten av ett band och sedan välja Ta bort.Det går även att dra bort en linje från vyn.