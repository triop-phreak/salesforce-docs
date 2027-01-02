---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d28e1442749a396a2875a93b7ac2b6ae496f42c80d2ce7309411940cbc23735
title: Delar av vyn
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/view_parts.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/view_parts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3dcac7620cb39ca00545ffeb4ac9a33378647395c93c58472b5bdc7d83cd6460
description: Understand the basic parts of a Tableau view.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Delar av vyn

I det här avsnittet beskrivs de grundläggande elementen av vyer som du kan skapa i Tableau.Du kan visa eller dölja delar av vyn efter behov (beskrivs nedan).Varje vy har en tabell i någon form, som kan innehålla rader, kolumner, rubriker, axlar, rutor, celler och markeringar.Vyer kan även innehålla verktygstips, titlar, bildtexter, fältetiketter och förklaringar.

## Vyområdet

Datavyer visas i en tabell på alla arbetsblad.En tabell är en samling rader och kolumner och består av följande komponenter: rubriker, axlar, rutor, celler och markeringar.Utöver dessa kan du välja att visa eller dölja titlar, bildtexter, fältetiketter och förklaringar.

![Komponenterna i en visualisering, med etiketter som motsvarar följande textbeskrivningar.](/tableau/current/sv-se/public/desktop/sv-se/Img/view_parts3.png)

**A.**[Fältetiketter](#FieldLabels) – Etiketten för ett diskret fält läggs till rad- eller kolumnhyllan som beskriver medlemmarna av fältet.Till exempel är Kategori ett diskret fält som innehåller tre medlemmar: Möbler, Kontorsmaterial och Teknik.

**B.**[Titlar](#Titles) – Det namn du ger arbetsbladet, instrumentpanelen eller berättelsen.Titlar visas automatisk för arbetsblad och berättelser, och du kan aktivera dem så att de visas i dina instrumentpaneler.

**C.**[Markeringar](#Marks) – De data som representerar skärningspunkten mellan fälten (dimensioner och mätvärden) i vyn.Markeringar kan representeras av linjer, staplar, former, kartor och så vidare.

**D.**[Förklaringar](#Legends) – Beskriver hur data kodas i vyn.Om du till exempel använder former eller färger i vyn beskriver förklaringen var varje form eller färg representerar.

**E.**[Axlar](#Axes) – Skapas när du lägger till ett mätvärde (fält som innehåller kvantitativ, numerisk information) i vyn.Som standard genererar Tableau en kontinuerlig axel för dessa data.

**F.**[Rubriker](#Headers) – Medlemsnamnet för ett fält.

**G.**[Bildtexter](#Captions) – Text som beskriver data i vyn.Bildtexter kan genereras automatiskt och kan växlas av och på.

Se även information om [Celler](#Cells) och [Rutor](#Panes).

## Rubriker

Rubriker skapas när du placerar en dimension eller ett diskret fält på hyllan Rader eller hyllan Kolumner.I rubrikerna visas medlemsnamnen för varje fält på hyllorna.I vyn nedanför kolumnrubrikerna till exempel visas medlemmarna av fältet Orderdatum och i radrubrikerna visas medlemmarna av fältet Underkategori.

![En vy med kolumnrubriker som visar värdena i fältet Orderdatum och radrubriker som visar värdena i fältet Underkategori.](/tableau/current/sv-se/public/desktop/sv-se/Img/headers1.png)

Du kan när som helst visa och dölja rad- och kolumnrubriker.

**Dölja rubriker:**

- Högerklicka (kontroll-klicka på Mac) på rubrikerna i vyn och välj Visa rubrik.
    
    ![En snabbmeny med alternativet Visa rubrik markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/headers4.png)

**Visa rubriker:**

- Välj det fält i vyn vars rubrik du vill visa och välj Visa rubrik på fältmenyn.
    
    ![En listrutemeny med alternativet Visa rubrik markerat.](/tableau/current/sv-se/public/desktop/sv-se/Img/headers5.png)

Det kan vara användbart att dölja rubriker när du arbetar med flera mätvärden.I vyn nedan till exempel visas både försäljning och vinst för varje region längs en enskild axel.Om rubriken Mätvärdesnamn visas ser vyn rörig ut.Eftersom Mätvärdesnamn även indikeras av markeringsfärgen kan du dölja de överflödiga rubrikerna och därmed rensa upp vyn.

![Visa en rubrik.](/tableau/current/sv-se/public/desktop/sv-se/Img/headers6.gif)

## Axlar

Axlar skapas när du placerar ett mätvärde eller ett kontinuerligt fält på hyllan Rader eller hyllan Kolumner.Som standard visas värdena för mätvärdesfältet längs en kontinuerlig axel.

![Ett staplat kolumndiagram som visar försäljning per region och segment.](/tableau/current/sv-se/public/desktop/sv-se/Img/axes1.png)

Du kan när som helst visa eller dölja axlar.

**Dölja axlar:**

- Högerklicka (kontroll-klicka på Mac) på axeln i vyn och välj Visa rubrik för att avmarkera kryssrutan bredvid det här alternativet.
    
    ![Ett staplat kolumndiagram som visar försäljningssiffror per region.En snabbmeny med alternativet Visa rubrik valt.](/tableau/current/sv-se/public/desktop/sv-se/Img/axes2.png)

**Visa axlar:**

- Högerklicka (kontroll-klicka på Mac) på det mätvärde i vyn vars axel du vill visa och välj Visa rubrik på fältmenyn.
    
    ![Ett staplat kolumndiagram som visar försäljningssiffror per region.En snabbmeny med alternativen Visa rubrik, Inkludera i verktygstips och Mätvärde valda.](/tableau/current/sv-se/public/desktop/sv-se/Img/axes3.png)

## Rutor

En ruta definieras av skärningspunkten mellan fält på hyllan Rader och hyllan Kolumner.

I en tabellberäkning visas detta som en eller flera celler som tillhör samma fält, som beräknas nedåt eller på tvärs, som i nedanstående exempel:

![](/tableau/current/sv-se/public/desktop/sv-se/Img/table_calculations5.png)

Du hittar mer information i [Omvandla värden med tabellberäkningar](https://help.tableau.com/current/public/desktop/sv-se/calculations_tablecalculations.htm).

## Celler

Celler är de grundläggande komponenterna av tabeller som du kan skapa i Tableau och definieras av skärningspunkten mellan en rad och en kolumn.I en texttabell till exempel är en cell platsen där text visas, så som i vyn nedan:

![En tabell som visar försäljning per underkategori och kvartal, med cellen för försäljning av tillbehör under Q1 markerad.](/tableau/current/sv-se/public/desktop/sv-se/Img/cells1.png)

## Markeringar

När du drar fält till en vy visas data genom markeringar.Varje markering representerar skärningspunkten mellan alla dimensionerna i vyn.

Exempel: I en vy med dimensionerna Region och År finns en markering för varje kombination av dessa två dimensioner (Öst 2011, Öst 2012, Väst 2011, Väst 2012 o.s.v.).I det här fallet är markeringstypen inställd på Text, så **Abc** representerar platsen där värdet för textmarkeringen visas, när ett mätvärde som till exempel **Försäljning** läggs till i vyn.

![En tabell med kolumner för orderdatum efter år och rader för regioner.](/tableau/current/sv-se/public/desktop/sv-se/Img/viewparts_marks1_9.2.png)

Mer information om hur du skapar och anpassar markeringar finns under [Kortet Markeringar](https://help.tableau.com/current/public/desktop/sv-se/buildmanual_shelves.htm#Marks), [Kontrollera utseendet på markeringar i vyn](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties.htm), [Ändra typ av markering i vyn](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_marktypes.htm), [Staplade markeringar](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_stacking.htm)

Markeringar kan visas på flera olika sätt, till exempel som linjer, former, staplar och kartor.Du kan visa ytterligare information om data med hjälp av markeringsegenskaper som färg, storlek, form, etiketter o.s.v. Vilken typ av markering du använder och markeringsegenskaperna styrs av kortet Markeringar.Dra fält till kortet Markeringar för att visa mer data.Till exempel visas samma ovanstående vy igen nedan, men den här gången med Vinst på Färg.Med denna ytterligare information är det tydligt att region Väst har högst vinst år 2014.

![En tabell som visar vinst per region för åren 2011 till 2014.](/tableau/current/sv-se/public/desktop/sv-se/Img/viewparts_marks2_9.2.png)

Styr markeringarna i vyn med hjälp av kortet Markeringar.Använd listrutemenyn för att ange vilken typ av markering som ska visas.Dra fält till kortet Markeringar och använd listrutekontrollerna för att lägga till mer information i vyn och styra färg, form, storlek, etiketter och antal markeringar i vyn.

## Verktygstips

Verktygstips är ytterligare datainformation som visas när du hovrar över en eller flera markeringar i vyn.När du väljer en eller flera markeringar och hovrar med markören innehåller verktygstips även alternativ för att filtrera markeringar (Utesluta och Behåll endast), visa markeringar som har samma värden, skapa grupper, skapa uppsättningar eller visa underliggande data.Om du inte vill att användare ska kunna komma åt verktygstipskommandon så kan du inaktivera dem.

![Ett verktygstips med ytterligare information om de markeringar som har valts i vyn.](/tableau/current/sv-se/public/desktop/sv-se/Img/environ_workspace_tooltips1.png)

Mer information om formatering av verktygstips och andra inställningar finns i [Formatera enskilda delar av vyn](https://help.tableau.com/current/public/desktop/sv-se/formatting_specific_titlecaption.htm), [Lägga till verktygstips till markeringar](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_markproperties.htm#TooltipProp) och [Skapa vyer i verktygstips (visualisering i verktygstips)](https://help.tableau.com/current/public/desktop/sv-se/viz_in_tooltip.htm).Mer information om analysalternativ i verktygstips finns i [Utforska och inspektera data i en vy](https://help.tableau.com/current/public/desktop/sv-se/data_explore_analyze_interact.htm).

### Verktygstips-kommandoknappar för att utforska data i en visualisering

Längst upp i verktygstipset anges kommandon för att filtrera data, skapa en grupp, sortera urvalet och visa underliggande data.Till exempel kan du använda verktygstipset för att snabbt ta bort en utstickare i ett punktdiagram.Alla kommandon beskrivs nedan.

Om du vill se verktygstipskommandon hovrar du över en markering och håller markören stilla.Alternativet

- Behåll endast skapar ett filter som tar bort alla andra data.Se [Välja att behålla eller utesluta datapunkter i vyn](https://help.tableau.com/current/public/desktop/sv-se/filtering.htm#SelectData) för att läsa mer.
- Uteslut skapar ett filter som tar bort de valda data.Se [Välja att behålla eller utesluta datapunkter i vyn](https://help.tableau.com/current/public/desktop/sv-se/filtering.htm#SelectData) för att läsa mer.
- Gruppmedlemmar skapar en grupp utifrån valet.Om valet innehåller flera dimensioner kan du gruppera efter en dimension eller efter alla dimensioner.Mer information finns i [Korrigera datafel eller kombinera dimensionsmedlemmar genom att gruppera dina data](https://help.tableau.com/current/public/desktop/sv-se/sortgroup_groups.htm).
- Skapa uppsättning (endast Tableau Desktop) skapar en ny uppsättning med de valda medlemmarna.Du kan skapa en ny uppsättning eller lägga till medlemmar till en befintlig uppsättning.Mer information finns i [Skapa uppsättningar](https://help.tableau.com/current/public/desktop/sv-se/sortgroup_sets_create.htm).
- Visa data öppnar ett fönster där data visas.Du kan visa sammanfattade data eller underliggande data.Mer information finns i [Visa underliggande data](https://help.tableau.com/current/public/desktop/sv-se/inspectdata_viewdata.htm).

Dessa kommandon visas som standard.Du kan inaktivera kommandon i dialogrutan Redigera verktygstips genom att avmarkera **Inkludera kommandoknappar**.Om du gör det döljs även aggregeringssammanfattningen om flera markeringar väljs.

### Inaktivera verktygstipskommandon

Om du inte vill att användare ska kunna komma åt verktygstipskommandon så kan du inaktivera dem.

1. Klicka på Verktygstips på kortet Markeringar eller välj Arbetsblad\>Verktygstips.
2. I dialogrutan Redigera verktygstips avmarkerar du kryssrutan Inkludera kommandoknappar.

Verktygstipsinställningar tillämpas på det aktiva arbetsbladet och kan skilja sig åt från blad till blad i arbetsboken.

### Brödtext och märkning i verktygstips

Brödtexten i ett verktygstips innehåller information om en specifik markering eller ett urval av flera markeringar.Till exempel i ett stapeldiagram över försäljning efter region kan brödtexten i verktygstipset innehålla faktiska försäljningsbelopp och regionsnamn.Standardverktygstipset baseras på de fält som används i vyn.Du kan anpassa vad som visas i verktygstipset genom att dra fält till Verktygstips på kortet Markeringar.

Om du vill anpassa ett verktygstips och dess format klickar du på Verktygstips på kortet Markeringar.

Alternativt kan du välja Arbetsblad > Verktygstips.

### Åtgärdslänkar

Om det finns några åtgärder på bladet anges åtgärdslänkarna under brödtexten i verktygstipset.En åtgärd tillför sammanhang och interaktivitet till data genom filter, framhävning och länkar till externa resurser.Mer information om hur du lägger till åtgärder i arbetsboken finns i [Åtgärder](https://help.tableau.com/current/public/desktop/sv-se/actions.htm).

## Titlar

Du kan visa titlar på vilket arbetsblad, vilken instrumentpanel eller vilken berättelse som helst.För arbetsblad och berättelser visas en titel som standard, men det går att ta bort den.För instrumentpaneler kan du lägga till en titel.Som standard är titeln namnet på bladet, men det går att redigera titeln genom att till exempel ändra texten eller inkludera dynamiska värden som sidnummer och bladnamn.Mer information om hur du formaterar titlar finns i [Formatera enskilda delar av vyn](https://help.tableau.com/current/public/desktop/sv-se/formatting_specific_titlecaption.htm).

### Visa och dölja titlar på arbetsblad

Titlar visas som standard på arbetsblad och inkluderas som en del av arbetsbladet längst upp i vyn.Du kan flytta titeln åt sidorna eller till botten av vyn.Men när du flyttar titeln från toppen av vyn blir titeln till ett titelkort och visas som vilket annat kort som helst i vyn.

**Obs!** Om du flyttar en titel från den översta positionen och sedan döljer den visas den längst upp i arbetsbladet, i standardpositionen, när du väljer att visa titeln igen.

![Ett exempel på sömlösa titlar.](/tableau/current/sv-se/public/desktop/sv-se/Img/SeamlessTitles.png)

**Visa eller dölja titlar på ett arbetsblad**

- Från verktygsmenyn klickar du på Arbetsblad > Visa titel.
- På verktygsfältet klickar du på listrutepilen på knappen Visa/dölj kort och väljer Titel på snabbmenyn.
    
    Aktivera eller inaktivera kryssmarkeringen för att visa eller dölja titeln.

### Visa och dölja titlar i instrumentpaneler

Du kan aktivera titlar för instrumentpaneler.Titeln visas som en del av instrumentpanelen.

Du visar eller döljer titlar i en instrumentpanel genom att välja Instrumentpanel > Visa titel på verktygsmenyn.

![Ett stapeldiagram som visar 2013 års försäljningssiffror per region, tillsammans med en koropletkarta över USA som visar försäljningsresultat per delstat.](/tableau/current/sv-se/public/desktop/sv-se/Img/title2.png)

När du lägger till arbetsblad på instrumentpanelen visas titeln på arbetsbladet automatiskt, även om du har inaktiverat titeln på själva arbetsbladet.Ta följande steg för att inaktivera titeln på arbetsbladet i instrumentpanelen:

1. I instrumentpanelen väljer du arbetsbladet för att framhäva det.
2. Längst upp till höger på det framhävda arbetsbladet klickar du på listrutepilen och väljer Titel på snabbmenyn för att rensa kryssmarkeringen.

### Visa och dölja titlar i berättelser

Berättelsetitlar visas som standard.Du kan aktivera eller inaktivera berättelsetitlar genom att välja Berättelse > Visa titel på menyn högst upp och där lägga till eller ta bort kryssmarkeringen.

## Bildtexter

Alla vyer kan ha en bildtext som antingen genereras automatiskt eller manuellt.Bildtexten visas på kortet Bildtext.

Du visar en bildtext på ett arbetsblad genom att välja det på verktygsmenyn Visa/dölj kort![Ikonen för att visa/dölja kort.](/tableau/current/sv-se/public/desktop/sv-se/Img/worksheet_windows.png) eller genom att välja Arbetsblad > Visa bildtext.

![En textruta med texten ”Summa av försäljning för varje kategori.Färgerna indikerar region.Vyn filtreras efter regionerna Centralt, Öst och Syd.”](/tableau/current/sv-se/public/desktop/sv-se/Img/caption_1.png)

Som standard genereras bildtexten automatiskt.

Du kan redigera bildtexten genom att dubbelklicka på området Bildtext i vyn.I dialogrutan Redigera bildtext kan du ändra teckensnitt, teckenstorlek, teckenfärg samt justering och stil.

![Dialogrutan Redigera bildtext med ett fält för bildtextredigering.](/tableau/current/sv-se/public/desktop/sv-se/Img/caption_2.png)

Klicka på menyn Infoga för att lägga till automatisk text, som till exempel sidnummer, bladnamn samt fält- och parametervärden.

Bildtexten kan även inkluderas vid utskrift, utskrift till PDF och publicering till Tableau Server.När du exporterar vyn som en bild till ett annat program, som Microsoft PowerPoint, kan du välja att inkludera bildtexten.

## Fältetiketter

Genom att placera diskreta fält på hyllorna Rader och Kolumner kan du skapa rubriker i vyn som visar medlemmarna av fältet.Om du till exempel placerar ett fält som innehåller produkter på hyllan Rader visas varje produktnamn som en radrubrik.

Utöver att visa dessa rubriker kan du även visa fältetiketter, som är etiketter för rubrikerna.I det här exemplet är raderna etiketterade Kategori för att indikera att de diskreta kategorinamnen är medlemmar av fältet Kategori.

![Fältetiketterna Kategori och Region/orderdatum markerade i en visualisering.](/tableau/current/sv-se/public/desktop/sv-se/Img/field_label1.png)

Fältetiketter gäller endast diskreta fält.När du lägger till kontinuerliga fält till vyn skapar Tableau en axel.Axeln har etiketterats med en rubrik.

Som standard visas fältetiketter.

Du visar eller döljer fältetiketter genom att välja Analys > Tabellayout > Visa fältetiketter för rader eller Visa fältetiketter för kolumner.

![Menyn Analys är expanderad och alternativen Tabellayout och Visa fältetiketter för rader är valda.](/tableau/current/sv-se/public/desktop/sv-se/Img/field_labels2.png)

Du kan formatera teckensnitt, justering, skugga och avgränsare för fältetiketter.

## Förklaringar

När du lägger till fält till Färg, Storlek och From på kortet Markeringar visas en förklaring för att indikera hur vyn kodas i förhållande till dina data.

**Färgförklaring**

![En färgförklaring som visar olika färger för var och en av fyra separata regioner.](/tableau/current/sv-se/public/desktop/sv-se/Img/legend4.png)

**Storleksförklaring**

![En storleksförklaring som visar olika stora cirklar för summan av försäljningsvärden, där storleken på varje cirkel ökar i samband med försäljningsvärdena.](/tableau/current/sv-se/public/desktop/sv-se/Img/legend6.png)

**Formförklaring**

![En formförklaring som visar olika former för tre produktkategorier.](/tableau/current/sv-se/public/desktop/sv-se/Img/legend5.png)

Förklaringar hjälper dig inte bara att förstå kodning, utan du kan även använda förklaringar till att sortera, filtrera och framhäva specifika datauppsättningar.Mer information finns i [Framhävning av förklaring](https://help.tableau.com/current/public/desktop/sv-se/actions_highlight_colorlegend.htm).

## Mätvärden och färgförklaringar

Om du inkluderar fälten Mätvärden och Mätvärdesnamn i dina vyer kan du skapa antingen en enskild kombinerad färgförklaring eller separata färgförklaringar för dina mätvärden.Om du drar fältet Mätvärden till Färg på kortet Markeringar skapar Tableau som standard en enskild färgförklaring som gäller en färgpalett för alla markeringar i vyn.Om du vill skilja mellan vissa mätvärden i vyn kan du skapa separata färgförklaringar för mätvärden och tilldela en unik färgpalett till varje förklaring.

Mer information om Mätvärden och Mätvärdesnamn finns i [Mätvärden och Mätvärdesnamn](https://help.tableau.com/current/public/desktop/sv-se/datafields_understanddatawindow_meavalues.htm).

I följande exempel visas hur du skapar separata färgförklaringar.I det här exemplet används datauppsättningen Sample Superstore.

1. Anslut till datauppsättningen Sample – Superstore.
2. Från rutan Data:
    
    - Dra Orderdatum till hyllan Kolumner och Kategori och Underkategori till hyllan Rader.
    - Dra Mätvärdesnamn till hyllan Kolumner och släpp det till höger om Orderdatum.
    - Dra Mätvärden till Färg på kortet Markeringar.
3. På kortet Mätvärden drar du mätvärden från kortet så att du endast behåller SUM(Försäljning) och SUM(Vinst).
4. Klicka på Etikett på kortet Markeringar och välj Visa markeringsetiketter för att visa mätvärden i vyn.
    
    När du drar Mätvärden till Färg på kortet Markeringar skapar Tableau en enskild färgförklaring och lägger till den till vyn.Vyn ska nu se ut ungefär så här.
    
    ![En visualisering där mätvärden har dragits till Färg på kortet Markeringar, vilket har resulterat i en förklaring med en färg.](/tableau/current/sv-se/public/desktop/sv-se/Img/legends_permeasure_combined1.png)
5. Du skapar separata förklaringar för varje mätvärde i vyn genom att klicka på listrutepilen på fältet Mätvärden på kortet Markeringar, där du väljer Använd separata förklaringar på snabbmenyn.
    
    <table style="width: 100%;"><colgroup><col style="width: 347px;"><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-version</b></td><td><b>Webbversion</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/legends_permeasure_separateoption.png" style="text-align: center;" alt="En Tableau Desktop-vy för val av alternativen Använd separata förklaringar i fältet Mätvärden på kortet Markeringar."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/legends_permeasure_separateoption_web.png" alt="En webbversionsvy för val av alternativen Använd separata förklaringar i fältet Mätvärden på kortet Markeringar."></p></td></tr></tbody></table>
    
    Tableau skapar en individuell färgförklaring för varje mätvärde i vyn med hjälp av standardfärgpaletten.
    
    ![En visualisering med separata färgförklaringar för vart och ett av de två uppmätta värdena med hjälp av standardfärgpaletten.](/tableau/current/sv-se/public/desktop/sv-se/Img/legends_permeasure_separate2.png)
    
    Gör något av följande för att tilldela en annan färgpalett till färgförklaringen:
    
    - I Tableau Desktop klickar du på listrutepilen längst upp till höger för varje färgförklaring och väljer Redigera färger.Välj därefter en färg från listrutan Palett.
    - I Tableau Server eller Tableau Cloud klickar du på listrutepilen längst upp till höger för varje färgförklaring.Välj därefter en färg från listrutan Palett.
    
    Vyn kan se ut ungefär som följande exempel:
    
    ![En visualisering med separata färgförklaringar för vart och ett av de två uppmätta värdena med hjälp av en anpassad färgpalett.](/tableau/current/sv-se/public/desktop/sv-se/Img/legends_permeasure_separate1.png)
6. Du kombinerar de separata förklaringarna till en enskild förklaring genom att klicka på listrutepilen på fältet Mätvärden på kortet Markeringar, där du väljer Kombinera förklaringar på snabbmenyn.
    
    <table style="width: 100%;"><colgroup><col style="width: 347px;"><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-version</b></td><td><b>Webbversion</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/legends_permeasure_combinedoption.png" style="text-align: center;" alt="En Tableau Desktop-vy för val av alternativet Kombinera förklaringar i snabbmenyn för fältet Mätvärden."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/sv-se/Img/legends_permeasure_combinedoption_web.png" alt="En webbversionsvy för val av alternativet Kombinera förklaringar i snabbmenyn för fältet Mätvärden."></p></td></tr></tbody></table>