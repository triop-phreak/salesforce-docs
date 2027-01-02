---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ee2cf5470c9933bc734379384421bfb6a7a2021d2b95670c4729583d377d2b2
title: Utveckla vyer för tillgänglighet
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/accessibility_create_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/accessibility_create_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8aaf742a69697a610950c0ad2318b370a44a70c5583bc6ff65d9dc8e042c93f4
description: Author and publish WCAG-compliant accessible views in Tableau, including descriptive alt text and titles.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Utveckla vyer för tillgänglighet

Den här artikeln innehåller mer information om de designriktlinjer som nämns i [Bästa praxis vid utformning av tillgängliga vyer](https://help.tableau.com/current/pro/desktop/sv-se/accessibility_best_practice.htm) och beskriver de steg som krävs för att skapa vyerna i Tableau Desktop.

## Allmänna steg

Som innehållsförfattar kan du skapa vyer som hjälper till att anpassa dig till Web Content Accessibility Guidelines (WCAG) genom att följa dessa generella steg:

**Steg 1:** Skapa vyer med bästa praxis för tillgänglighet.

**Steg 2:** Publicera vyerna till Tableau Server eller Tableau Cloud (version 10.2 och senare).

**Steg 3:** Dela länken så att användare kan komma åt innehållet i Tableau Cloud eller Tableau Server eller bädda in vyerna på en webbsida.

Om du skapar vyer enligt riktlinjerna för bästa praxis blir de mer tillgängliga. De bearbetas av skärmläsare som bilder med en titel och en beskrivning.Användare kan använda tangentbordsnavigering för att öppna fönstret Visa data och komma åt underliggande data för vyn.

## Skapa vyerna

Många av de principer som gäller för att skapa effektiva vyer i Tableau gäller även för att skapa tillgängliga vyer.Den största skillnaden med att skapa tillgängliga vyer är att du alltid ska tillhandahålla andra typer av markeringskodning när du använder färg i vyn.Du bör även använda texten mer liberalt i vyn för att skapa en vy med markeringar som erbjuder mer sammanhang.

### Håll det enkelt

Håll det enkelt när du skapar tillgängliga vyer.Enkelhet hjälper användare att enklare se relationerna och skärningspunkterna i data.

Hur kan du förenkla en vy?Betona endast de mest relevanta och viktigaste uppgifterna.Minska antalet markeringar i vyn för att bara visa det som är nödvändigt.Begränsa vyns detaljnivå och detaljerna i den för att förhindra kognitiv överbelastning.

När du utformar vyer bör du tänka på att användarna kommer åt vyns underliggande data.Data som inkluderas i vyn är de som skärmläsare läser på fliken Sammanfattning i rutan Visa data.

Riktlinjer som stöder enkelhet:

- [Begränsa antalet markeringar i vyn](#LimitMarks)
- [Positionera vyerna för läslighet](#OrientForLegibility)
- [Begränsa antalet färger och former i en enda vy](#LimitColorsShapes)
- [Använda filter för att minska antalet markeringar i en vy vid en viss tid](#UseFiltersInViews)

#### Begränsa antalet markeringar i vyn

Håll antalet markeringar under 1 000 för att säkerställa att vyn återges i webbläsaren och inte på servern.

**Obs**! Klientåtergivna vyer kan vara mer tillgängliga än serveråtergivna.För att säkerställa att en inbäddad vy visas i webbläsaren ska du se till att den har mindre än 1000 markeringar, inklusive objekt i förklaringar och filter.

Du kan se antalet markeringarna en vy har när du skapar vyn i Tableau Desktop (nedre vänstra hörnet av fönstret).

Exempel på en vy med för många markeringar

Det här exemplet visar en vy med över 20 000 markeringar.Vyn visar en mer detaljerad detaljnivå i data (jämfört med aggregerad).Flera dimensioner (Region, Kategori, Underkategori) och mätvärden (Försäljning, Vinst, Vinst per beställning och Vinstförhållande) har lagts till i vyn.Produktnamnet finns i Detalj som lägger till en markering för varje produkt som ingår i datauppsättningen.

![visualisering med fler än 2 000 markeringar](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_toomanymarks.png)

**Exempel på en vy med färre markeringar**

Nästa exempel visar en mer tillgänglig vy (färre än 100 markeringar).Data aggregeras och data med en mindre detaljerad detaljnivå visas.Två dimensioner (Region och Produktkategori) och ett mätvärde (Försäljning) används i vyn.

Mer information om dessa begrepp finns i [Dataaggregering i Tableau](https://help.tableau.com/current/pro/desktop/sv-se/calculations_aggregation.htm) och [Så här påverkar dimensioner detaljnivån i vyn](https://help.tableau.com/current/pro/desktop/sv-se/datafields_typesandroles.htm#DimLOD).

![visualisering med färre än 100 markeringar](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_fewermarks.png)

Det finns flera sätt att begränsa antalet markeringar:

- Skapa vyer av aggregerade data istället för att visa mer detaljerade detaljer i vyn.Placera inte dimensioner som innehåller tusentals värden på hyllan **Information** på kortet Markeringar.
- Om du vill använda en dimension som ingår i en hierarki, utan att göra hierarkin tillgänglig i vyn, använder du en kopia av just den dimensionen.Kopiera det fält som du vill använda och skapa vyn med den kopierade versionen av dimensionen.
    
    Detta hindrar användare från att utöka hierarkin i den inbäddade vyn, vilket skulle kunna öka antalet markeringar i vyn och leda till att vyn återges på servern i stället för i webbläsaren.
    
    ![Menyprocess för att duplicera en dimension](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_nonhierarch_dimension.png)
    
    1. Högerklicka på en dimension i hierarkin och välj sedan på Duplicera.En kopia av dimensionen visas.
    2. Högerklicka på den kopierade dimensionen och välj sedan på Byt namn.Ge den kopierade dimensionen ett unikt, meningsfullt namn.Använd den dimensionen för att skapa vyn.
- Begränsa antalet mätvärden och dimensioner som används för att skapa vyn.
    
    **Mindre tillgängligt**: Tre mätvärden på Rader och fyra dimensioner på Kolumner.Om du har fler fält skapar det en mer komplex vy.
    
    ![En komplex vy med fyra mätvärden på Rader och tre dimensioner på Kolumner](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_toomanyfields.png)
    
    **Mer tillgängligt**: Två dimensioner på Kolumner och ett mätvärde på Rader.Den kognitiva överbelastningen minskar om du har färre fält i visningsstrukturen.
    
    ![En förenklad vy med två dimensioner på Kolumner och ett mätvärde på Rader.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_fewerfields_cbpalette.png)

#### Positionera vyerna för läslighet

Etiketter och titlar i horisontell riktning är enklare att läsa än etiketter i vertikal riktning.

**Mindre tillgängligt**: I det här exemplet visas texten vertikalt.

![Ett kolumndiagram med vertikala etiketter](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_verticalmarklabels.png)

**Mer tillgängligt**: I det här exemplet har utrymme lagts till i vyn för att visa texten horisontellt.

![Ett kolumndiagram med horisontella etiketter](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_horizontalmarklabels.png)

Om du vill ändra vyns riktning och dess titlar och etiketter kan du klicka på knappen **Byt ut** i verktygsraden eller ändra vyns storlek för att ge mer utrymme för horisontella etiketter.I det här exemplet har tabellen ändrat storlek.Mer information finns i [Ändra storlek på tabeller och celler](https://help.tableau.com/current/pro/desktop/sv-se/formatting_resizetable.htm).

![Ett kolumndiagram där ikonen för storleksändring visas och är förstorad.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_resizeview.png)

#### Begränsa antalet färger och former i en vy

Om du vill visa en dimension för Färg eller Form ska du inte använda mer än 10 färger och former i en vy. Detta låter användare urskilja varje färg och form och se viktiga mönster.

**Gör inte så här**: I följande exempel har radfärgerna börjat upprepas efter att den tionde markeringen har tillämpat på produkttypen.

![Ett komplext linjediagram med fler än 10 markeringar där färgerna börjar upprepas efter 10 markeringar](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_toomanyshapesandcolors.png)

**Gör så här**: I följande exempel har filter använts för att begränsa antalet markeringar som kan visas samtidigt.Detta gör att antalet färger och former i vyn aldrig är fler än tio.

![En vy med filtrerade markeringar så att inte fler än 10 markeringar visas samtidigt](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_lessthan10marks.png)

#### Använda filter för att minska antalet markeringar i en vy

Med hjälp av filter kan du lyfta fram de markeringar som du vill att användarna ska se i en vy.Mer information om hur du skapar filter finns i [Filtrera data från dina vyer](https://help.tableau.com/current/pro/desktop/sv-se/filtering.htm).

Du kan även visa följande filterlägen för att användarna ska kunna styra vilka data som finns i vyn.De filterlägen som har stöd för mer tillgängliga vyer i Tableau är:

- **Enskilt värde (lista)**: ett filter med alternativknappar.Du kan bara välja ett objekt i taget.Filter med ett enda värde är praktiska för att minska antalet markeringar i vyn för användarna.
- **Flera värden (lista)**: ett filter med en lista över objekt (med kryssrutor) som kan väljas samtidigt.Filter med flera värden visar fler markeringar samtidigt.
    
    ![en lista med ett enskilt värde med alternativknappar följt av en lista med flera värden med kryssrutor](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_filters_list.png)
- **Enkelt värde (listruta)**: ett filter med en listruta med objekt.Du kan bara välja ett objekt i taget.Filter med ett enda värde är praktiska för att minska antalet markeringar i vyn för användarna.
- **Flera värden (listruta)**: ett filter med en listruta över objekt som kan väljas samtidigt.Filter med flera värden låter fler markeringar visas samtidigt.
    
    ![En listruta med ett enskilt värde följt av en listruta med flera värden med kryssrutor](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_filters_dropdown.png)

Om du vill visa ett filter högerklickar du på det fält du vill använda som filter och väljer sedan Visa filter.

![En undermeny för Orderdatum med möjligheten att visa filter](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_showfilter_date.png)

När du vill välja filterläge går du till listrutemenyn för ett filter och väljer Enskilt värde (lista), Enskilt värde (listruta), Flera värden (lista) eller Flera värden (listruta).

![listrutemeny med en lista med ett enskilt värde, listruta med ett enskilt värde, lista med flera värden och listruta med flera värden med alternativ framhävda.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_selectfiltertype.png)

För ett Enskilt värde (lista) eller ett Enskilt värde (listrutefilter) kan du ta bort alternativet Alla från filtret.I listrutemenyn för filtret väljer du Anpassa och avmarkerar sedan alternativet Visa värdet ”Alla”.

Följande bild visar alternativet **Anpassa** i ett filter.

![En filterlistrutemeny med en undermeny för anpassning visas med alternativet att visa alla värden.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_hideshowall.png)

När du använder flera filter i ett arbetsblad bör du tänka på följande riktlinjer:

- När du skapar en vy bör du testa webbläsarens zoom upp till 200 % för att se till att alla komponenter i vyn visas som avsett.
- Undvik att placera filter horisontellt i ett arbetsblad.Om webbläsarfönstret inte är tillräckligt brett kommer komponenterna i vyn (såsom filter) att överlappa visualiseringen.
- Placera inte om filtren när du har lagt till dem i vyn.Om du flyttar filtren eller ändrar deras ordning kan även flikordningen ändras.

Detta exempel visar en vy med ett filter med ett Enskilt värde (lista) för produktkategorin och ett filter med Flera värden (lista) för produktbeställningsdatum.Filtret Enskilt värde (lista) tillåter endast att en produkttyp visas åt gången (Alla är dolt).

![En vy med ett listfilter med ett enskilt värde för produktkategorin och ett listfilter med flera värden för produktens orderdatum.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_filtertolimitmarks.png)

### Visa mer text och gör den användbar

Se till att visa titlar, bildtexter och markeringsetiketter i dina vyer.Du kan redigera titlar och bildtexter för att ge mer sammanhang och information som hjälper användarna att förstå vyn.

- Var noggrann och konsekvent när du namnger varje objekt i vyn.
- Tillhandahåll text som förklarar hur komponenter i en visualisering är relaterade.
- Förenkla texten för att ta bort redundans.

Du kan även byta namn på mätvärden och dimensioner i rutan Data för att säkerställa att fältnamnen i vyn är meningsfulla.

Nedan följer de olika element i en vy som du kan visa och redigera:

- **Titlar (arbetsblad, filter och förklaringar)**.Visa titlar för arbetsblad, filter och förklaringar.Standardtiteltexten är det tabellnamn eller fältnamn som filtret eller förklaringen hänvisar till.Du kan redigera alla titlar för att ge mer sammanhang.
- **Bildtexter (i arbetsblad)**.Visa bildtexten i arbetsbladet.Standardtexten ger en sammanfattning av vad som visas i vyn.Du kan lägga till text i denna för att ge mer sammanhang.
- **Etiketter (kortet Markeringar, etikettknapp)**.Som standard visas inte etiketter i en vy. Alternativet att visa dem måste därför väljas.

**Mindre tillgänglig**: Detta exempel visar en vy med begränsad text.Många textelement visas inte: arbetsbladets titel, markeringsetiketter, en beskrivande titel och ytterligare text om vyn i området Titel.Dessutom har inte filtret och förklaringstitlarna redigerats för att erbjuda mer sammanhang.

![Ett bubbeldiagram med begränsad text.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_lackoftext.png)

**Mer tillgänglig**: Detta exempel visar samma vy med flera textelement som visas för att ge mer information och sammanhang.Titlar och bildtexter visas i arbetsbladet.Arbetsbladets titel redigerades för att inkludera text som beskriver hur data anges i vyn.Arbetsbladets titel innehåller den standardsammanfattningstext som genereras automatiskt av Tableau.Förklaringstitlarna har redigerats för att vara mer logiska i denna vy.Markeringsetiketter visar vinstvärden så att användarna inte bara behöver förlita sig på färgen.

![Ett bubbeldiagram med titlar och bildtexter för att erbjuda mer information.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_helptextbulbblechart.png)

Du kan även skapa vyer som bara visar text som detta exempel på vyn Texttabell som visar liknande data.

![En texttabell med sex kolumner och ett filter.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_table.png)

Så här visar och redigerar du titlar och bildtexter för arbetsbladet

1. Välj Arbetsblad > Visa titel och välj sedan Arbetsblad > Visa bildtext.
    
    ![Arbetsbladets listrutemeny med kryssrutor bredvid visa titel och visa bildtext](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_showtitlescaptions.png)
2. Klicka på listrutan i rutan Titel längst upp i vyn och klicka sedan på **Redigera titel**.
    
    ![Titelns listrutelåda med Redigera titel framhävd](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_editworksheettitle.png)
    
    Skriv in text i textområdet och formatera den och klicka sedan på **OK**.Du kan lägga till text utöver markeringstext eller byta ut markeringstexten.
3. Klicka på listrutan i rutan Bildtext och klicka sedan på **Redigera bildtext**.
    
    ![Bildtextens listrutelåda med Redigera bildtext framhävd](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_editcaption.png)
    
    Skriv in text i textområdet och formatera texten, klicka på listrutan och sedan på **OK**.Du kan lägga till text utöver standardtexten eller byta ut standardtexten.

Så här visar du markeringsetiketter i vyn

- Klicka på **Etikett** på kortet Markeringar och klicka sedan på **Visa markeringsetiketter**.
    
    ![Kortet Markeringar med etikettmenyn utökad och rutan Visa markeringsetiketter markerad](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_showmarklabels.png)

Så här redigerar du fältnamn i rutan Data

1. Högerklicka på dimensionen eller mätvärdet och klicka sedan på **Byt namn**.
    
    ![En fältalternativmeny som visar alternativet att byta namn på fältet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_renamefield.png)
2. Redigera namnet och tryck på Retur.
    
    Mer information finns i [Byt namn på fält](https://help.tableau.com/current/pro/desktop/sv-se/datafields_dwfeatures.htm#Rename).

Så här redigerar du filter- eller förklaringstitlar

Texten som är relaterad till förklaringar och filter bör tydligt beskriva deras syfte.Redigera titlar för filter och förklaringar för att ange funktion.Hänvisa till filter efter namn i eventuella anvisningar du ger i arbetsbladets titel eller bildtext.

1. Klicka på filtrets listruta och klicka sedan på Redigera titel.
    
    ![Listrutemenyn för ett filter som visar möjligheten att redigera ett filters titel.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_editfiltertitle.png)
2. Redigera texten och välj sedan på **OK**.
    
    ![Formateringsrutan för att redigera titeln med alternativen att ändra titel, teckensnitt, storlek och typsnitt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_editfiltertitle2.png)

#### Teckenstorlek  

Om du ökar teckenstorleken på texten kan den bli mer tillgänglig.Välj Format > Arbetsbok för att ändra den standardiserade textstorleken för hela arbetsboken.Mer information finns i [Formatera ditt arbete](https://help.tableau.com/current/pro/desktop/sv-se/formatting.htm).  
  
![Menyn för att formatera arbetsböcker som finns i Tableau](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_wkbkformat1.png)![Menyn för att formatera teckensnitt som finns på arbetsboksnivå i Tableau Desktop](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_wkbkformat2_defaults.png)  

Du kan även ändra teckenstorleken på arbetsblad.

### Redigera alt-texten så att den blir mer beskrivande (Tableau Cloud och Tableau Desktop)

Från och med Tableau Cloud 23.2 och Tableau Desktop 23.3 kan du anpassa den automatiskt genererade alt-texten för att göra den mer beskrivande och meningsfull för målgruppen.Alt-text beskriver bilders utseende eller funktion på webbsidor, och läses upp av skärmläsare.Den implementeras i webbsidans kod och visas inte i visualiseringen.

På en instrumentpanel kommer du åt redigeraren för alt-text via snabbmenyn.

1. Tryck på visualiseringen för att markera den, utöka menyn Fler alternativ och välj Tillgänglighet.
2. Uppdatera alt-texten i beskrivningsrutan för alt-text och välj sedan OK.  
      
    ![Processen för att lägga till alt-text i en visualisering på en instrumentpanel](/tableau/current/sv-se/pro/desktop/sv-se/Img/accessibility_dashboard_alttext.gif)

I ett arbetsblad kommer du åt redigeraren för alt-text via verktygsfältet eller rutan Dataguide.

Från verktygsfältet:  

1. Välj Arbetsblad och välj sedan Tillgänglighet.
2. Uppdatera alt-texten i beskrivningsrutan för alt-text och välj sedan OK.

Från rutan Dataguide:

1. Öppna rutan Dataguide i redigeringsläget genom att klicka på ikonen Dataguide ![Ikonen för Dataguide, som föreställer en skylt på en stolpe.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dataguideicon.png).
2. Öppna Tillgänglighet och välj Redigera alternativ text.  
      
    ![Rutan Tillgänglighet i rutan Dataguide för redigering av alt-text](/tableau/current/sv-se/pro/desktop/sv-se/Img/accessibility_alttext.png)
3. Uppdatera alt-texten i beskrivningsrutan för alt-text och välj sedan OK.

**Obs!** Du måste vara i redigeringsläge för att redigera alt-text.Kontakta administratören om du inte har tillgång till dataguiden.Administratören kan ha gömt dataguiden för hela organisationen.

## Styra uppläsning om markeringar

Du kan välja vilken information som ska läsas upp av skärmläsare när en användare navigerar bland markeringarna i en vy.På så sätt kan du anpassa detaljnivån och göra upplevelsen mer skräddarsydd för användarna.

### Uppläsning av markeringsmetadata (standard)

Som standard läser skärmläsare upp metadata för markeringar, som innehåller fältnamn och motsvarande värden för den valda markeringen.Den här inställningen ser till att data är tillgängliga även om du inte har konfigurerat verktygstips för vyn.

### Uppläsning av innehåll i verktygstips

Du kan ändra den här inställningen så att skärmläsaren läser upp innehållet i verktygstipset i stället för råa metadata.Det här är ofta det bästa valet om du har anpassat verktygstipsen med en berättelse eller ett specifikt sammanhang som är lättare att förstå än en lista med fält.

Upplästa verktygstips är till exempel enklare att förstå för kartvyer.Kartmetadata innehåller ofta latitud- och longitudkoordinater, som kan vara svåra att följa när de läses upp av hjälpmedel.Även om du inte har anpassat verktygstipset brukar upplevelsen bli tydligare och mer meningsfull för kartanvändarna om du väljer det här alternativet.

I ett arbetsblad kan du ändra vad som läses upp av skärmläsaren via verktygsfältet eller rutan Dataguide.

I verktygsfältet:  

1. Välj Arbetsblad och välj sedan Tillgänglighet.
2. Markera rutan bredvid Använd verktygstips för markeringar för alternativtext på markeringar och välj sedan OK.  
      
    ![En dialogruta för tillgänglighet som visar alternativ för att anpassa alternativtext för visualiseringar och en kryssruta för att använda verktygstips för markeringar för alternativtext på markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_mark_tooltips.png)

I rutan Dataguide:

1. Öppna rutan Dataguide i redigeringsläget genom att klicka på ikonen Dataguide ![Ikonen för Dataguide, som föreställer en skylt på en stolpe.](/tableau/current/sv-se/pro/desktop/sv-se/Img/dataguideicon.png).
2. Öppna Tillgänglighet och välj Redigera alternativ text.
3. Markera rutan bredvid Använd verktygstips för markeringar för alternativtext på markeringar och välj sedan OK.

**Obs!** Om alternativet att använda verktygstips inte är tillgängligt (nedtonat) i tillgänglighetsinställningarna betyder det att verktygstips är inaktiverade för det arbetsbladet.Om du vill att hjälpmedel ska kunna läsa upp innehåll i verktygstips måste du först aktivera verktygstips för visualiseringen.

## Använd färg med eftertanke och skapa kontrast

Det finns olika färgpaletter beroende på vilken typ av fält som placeras på Färg på kortet Markeringar.För alla färgpaletter som används ska du se till att ge tillräckligt med kontrast och tilldelar färger som skiljer sig från varandra i spektrumet ljus/mörk.

- För dimensioner (diskreta) rekommenderas det att använda paletten Färgblind.Du kanske måste justera de färger som tilldelats olika dimensionsvärden.Försök att ge tillräckligt med kontrast och tilldela färger som skiljer sig från varandra i spektrumet ljus/mörk.För monokrom färg kan du prova paletten **Seattle-gråa nyanser** med **Graderad färg** inställt på 5.
- För mätvärden (kontinuerliga) kan du prova paletten Blå eller Divergerande orange-blått med alternativet Graderad färg inställt på 5.Du kanske måste justera antalet steg som används.För monokrom färg kan du överväga paletten **Grå** med **Graderad färg** inställt på 5.

För textfärg är allmänna riktlinjer att den visuella presentationen av text och bilder av text har ett kontrastförhållande på minst 4,5:1 (stor text 3:1).Standardfärgformateringen för Tableau följer dessa föreskrivna kontrastförhållanden.Du kan använda ett verktyg för [kontrastanalys](https://www.paciellogroup.com/resources/contrastanalyser/) för att testa kontrastförhållandena för textfärger och bakgrunder.

**Viktigt**: När du använder färg i vyn måste du även ange andra typer av kodning för markeringar, till exempel etiketter, storlek, form och position.Du ska inte bara lita på färg för att kommunicera skillnader i markeringar.

#### Dimension på färg

**Mindre tillgänglig**: Den här vyn visar ett exempel på en diskret dimension som placeras på färg som är inställd på paletten för Tableau 20.Linjens bana visar praktisk positionsinformation men färgerna särskiljer inte linjemarkeringarna tillräckligt tydligt.

![En vy med en diskret dimension placerad på Färg på kortet Markeringar, som är satt till paletten Tableau 20](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_confusingcolor.png)

**Mer lättillgänglig**: I följande exempel används paletten Färgblind.Form används också för att förstärka det som visas i färg.

![En vy med en diskret dimension placerad på Färg på kortet Markeringar, som är satt till paletten Färgblind.Dimensionen är även placerad på formen för att förstärka det som visas i färg.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_lessthan10marks.png)

#### Mätvärde på färg

**Mindre tillgänglig**: Den här vyn visar ett exempel på ett kontinuerligt mätvärde som är placerat på Färg, som är inställt på paletten för blågrönblått med toningsfärger.Vyn erbjuder inte tillräckligt med kontrast mellan färger och det finns inte tillräckligt med kontrast på spektrumet ljus/mörk.Genom att använda storlek hjälper du denna vy, men färgpalettet kan göra det svårt för människor med bristande färgseende att se kontrastskillnader mellan markeringar.

![Ett bubbeldiagram som använder paletten blå-turkos.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_bubble_notgoodcolor.png)

**Mer tillgänglig**: Denna vy använder den paletten med divergerande orange-blått med graderade färger.Denna palett ger förbättrad kontrast mellan markeringar.

![Ett bubbeldiagram som använder den orange-blåa divergerande paletten med graderade färger.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_bubble_goodcolor.png)

Så här väljer du en palett

Du måste redan ha ett mätvärde eller en dimension på Färg i vyn för att detta alternativ ska vara tillgängligt.

1. Klicka på **Färg** på kortet Markeringar och klicka sedan på Redigera färger.
2. För Välj färgpalett klickar du på listrutepilen och väljer paletten.
    
    Det här exemplet visar valet av paletten Färgblind.
    
    ![Paletten Färgblind som visas i menyn Redigera färger på kortet Markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_colorblindpalette.png)
    
    För paletten Färgblind klickar du på **Tilldela palett** och sedan på OK.I annat fall klickar du på **OK**.
    
    Så här ändrar du färgen på ett värde:
    
    1. Klicka på ett värde till vänster under Välj dataobjekt.
    2. Klicka på en ny färg i paletten till höger.Håll muspekaren över ett färgprov för att identifiera färgen.Upprepa detta för de som ska ändras.
    3. Klicka på OK för att avsluta dialogrutan Redigera färger.
    
    Följande exempel visar paletten med divergerande orange-blått med Graderad färg inställd på 5 steg.
    
    ![den divergerande orange-blåa paletten med Graderad färg satt till fem steg.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_orangebluepalette.png)
3. För paletten Färgblind klickar du på **Tilldela palett** och sedan på OK.I annat fall klickar du på **OK**.
    
    Mer information om färger och paletter finns i [Färgegenskaper](https://help.tableau.com/current/pro/desktop/sv-se/viewparts_marks_markproperties.htm#ColorProp).

### Ge visuella ledtrådar utöver färg: position, storlek och form

När du använder färg för fältvärden måste du även ange andra typer av kodning för markeringar, [till exempel etiketter](#UseText) och position, storlek och form.Använd position, storlek eller form för samma fältvärden för att förstärka skillnaderna mellan markeringarna.Dessa mekanismer kommunicerar all information om data till dina användare.

Om du använder färg för att visa mätvärden eller dimensionsvärden ska du se till att tillhandahålla tillräckligt med ljus/mörk spektrumkontrast för de färger som du tilldelar olika markeringar.

**Mindre tillgänglig**: Det här exemplet visar samma punktdiagram utan att använda färg, form eller storlek för att skapa kontrast.Placeringen av markeringarna tillhandahåller meningsfull information, men vyn kan använda mer visuella ledtrådar.

![Ett punktdiagram utan att använda färg, form eller storlek för att skapa kontrast](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_suboptimal_scatterplot.png)

**Mer tillgänglig**: Detta exempel visar ett beräknat fält kallat Kvadrant som används för färg och form.Position, färg och form används för att särskilja varje markering.Axlarna förtydligar även markeringens position och innebörd.

![Ett punktdiagram med f-färg, -form och -storlek som används för att skapa kontrast och en axel som används för att klargöra positionen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_scatterplotstructure.png)

### Sätta ihop allting

Nästa exempel visar hur text, form, färg och storlek kan arbeta tillsammans och skapa en tillgänglig vy.Försäljning representeras av storleken på varje cirkel (markering).Vinst representeras av färg och text.Vyns titel och bildtext visas och har redigerats för att ge mer sammanhang.Filtret och förklaringstitlarna har också redigerats för att ge mer sammanhang.

![Ett bubbeldiagram med text, form, färg och storlek som samverkar för att skapa en tillgänglig vy.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_allinone.png)

## Genomgång: Resan från mindre tillgänglig till mer tillgänglig

Vi konverterar en visualisering som inte är särskilt tillgänglig till en som är det.Data i denna startvy har en mer detaljerad detaljnivå och en struktur som kan bidra till kognitiv överbelastning med en skärmläsare.

![Ett horisontellt stapeldiagram med många markeringar, minimal text och mycket liten kontrast när det gäller färg.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_walkthru_originalview.png)

Denna vy är utformad för att visa den totala försäljningen för varje försäljningsregion, tillsammans med vinstförhållandet för att fastställa vilka typer av produkter som verkar sälja bra men som faktiskt inte är lönsamma.Vinst och Vinst per beställning visas också.

Vi kommer att göra ändringar [baserat på de koncept och bästa praxis](#BuildAccViews) som nämnts tidigare i denna artikel.

### Steg 1: Minska detaljnivån i vyn.

Eftersom dimensionen Produktnamn är i Detalj representeras varje produkt i datauppsättningen med ett markering i vyn.

- Ta bort Produktnamn från Detalj.Denna ändring minskar antalet markeringar i vyn från över 20 000 till 272.

Minska antalet markeringar i vyn för att hjälpa till att säkerställa att den inbäddade vyn återges i webbläsaren och inte på servern.

![Ett horisontellt stapeldiagram med 272 markeringar](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_walkthru_limitdetail.png)

### Steg 2: Skapa en mer aggregerad vy av data.

1. Minska antalet mätvärden i kolumner och antalet dimensioner på rader.
2. Ta bort region (vi kan använda ett filter för region).Antalet markeringar ändras till 68.
3. Ersätt Kategori och Underkategori (båda dimensionerna som ingår i produkthierarkin) med kopior (ingår inte i en hierarki) som har bytt namn till Produktkategori och Produkttyp.Ta bort filtret för underkategori.
    
    Detta förhindrar att användare kan utöka hierarkin i den inbäddade vyn, vilket skulle kunna öka antalet markeringar i vyn och leda till att vyn återges i webbläsaren i stället för på servern.

![Ett horisontellt stapeldiagram med 68 markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_walkthru_limitdimensions.png)

Vyn är redan mer aggregerad och förenklad, men vi fortsätter.

- Flytta Vinst, Vinst per beställning och Vinstförhållande från hyllan Kolumner till**Verktygstips**.

Antalet markeringar är nu 17.De underliggande detaljerna i data kommer fortfarande att finnas tillgängliga i fönstret Visa data, men det reducerade antalet markeringar ser till att vyn är mer tillgänglig eftersom den återges i webbläsaren.

![Ett horisontellt stapeldiagram med 17 markeringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_walkthru_limitmeasures.png)

### Steg 3: Kontrollera inställningarna av färgpaletten.

Paletten är inställd på divergerande orange-blått.

- Ställ in **Graderad färg** på 5.

![Ett horisontellt stapeldiagram med 17 markeringar som använder en orange-blå divergerande palett med graderad färg satt till 5.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_walkthru_steppedcolor.png)

### Steg 4: Uppdatera och visa text i vyn.

1. Ändra titeln för att ge den nya vyn mening.
2. Visa arbetsbladets bildtext.
3. Visa markeringsetiketter.
4. Dra Vinstförhållande till Etikett på kortet Markeringar.
5. Redigera filter- och förklaringstitlar.

![Ett horisontellt stapeldiagram med 17 markeringar som använder en orange-blå divergerande palett med graderad färg satt till 5 samt en titel, en markeringsetikett och bildtexter i arbetsbladet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_walkthru_text.png)

### Steg 5: Öppna fönstret Visa data till fliken Sammanfattning.

Detta är den text som skärmläsare läser för den här vyn.De fyra mätvärdena ingår i de underliggande uppgifterna för varje produkttyp.

![Sammanfattningsflik i fönstret Visa data som visar en tabell med underliggande data för en visualisering](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_walkthru_viewdata_summary.png)

## Publicera och dela vyn

När du har skapat dina vyer kan du göra dem mer tillgängliga genom att:

- Publicera vyer till Tableau Server eller Tableau Cloud och dela länken eller bädda in vyn på en tillgänglig webbplats.Information om hur du publicerar en vy finns i [Omfattande steg för att publicera en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_howto.htm).
- Se till att användarna har åtkomstbehörighet till vyerna och kan visa underliggande data i fönstret Visa data.

### Publicera i Tableau Public

När du har skapat din arbetsbok och sparat den i Tableau Public måste alternativet ”Tillåt arbetsbok och dess data att laddas ner av andra” vara aktiverat för att slutanvändaren ska kunna öppna fönstret Visa data.

![Kryssruta för inställningar av verktygsfältet ”Tillåt att arbetsboken och dess data laddas ner av andra”.](/tableau/current/sv-se/pro/desktop/sv-se/Img/accessibility_public.png)

### Stäng av behörigheter för Webbredigering

Om du vill förhindra att användarna ser alternativet Redigera i visningsverktygsfältet anger du behörigheten Webbredigering till Neka när du publicerar arbetsboken.Du bör även meddela din Tableau Cloud-administratör när du publicerar arbetsböcker som inte ska tillåta att användare kommer åt webbredigeringsläget.

1. Välj Server > Publicera arbetsbok i Tableau Desktop.
2. Under Behörigheter väljer du Redigera, sedan Alla användare och Redigera igen.
    
    ![Rutan för behörigheter för webbredigering med alla användare markerade.](/tableau/current/sv-se/pro/desktop/sv-se/Img/accessibility_web_edit_allusers.png)
3. För behörigheter för Webbredigering väljer du Neka.Klicka på Tillämpa och sedan på Ok.
    
    ![Alternativknappen för webbredigering är satt till markerad för alla användare.](/tableau/current/sv-se/pro/desktop/sv-se/Img/accessible_web_edit_permissions.png)

### Dela eller bädda in vyn

När du är redo att dela ska du öppna vyn i Tableau Server eller Tableau Cloud och klicka på knappen Dela i visningsverktygsfältet för att kopiera länken eller dela med en användare på platsen.Visningsverktygsfältet och navigeringspanelen stöds för överensstämmelse och har ett alternativ för ”Hoppa till innehåll” för navigering med tangentbord och även en fokusindikator.

Alternativt kan vyer bäddas in i HTML-koden på en WCAG-kompatibel webbsida.Mer information om hur du bäddar in vyer finns i [Bädda in vyer i webbsidor](https://help.tableau.com/current/pro/desktop/sv-se/embed.htm).

#### Exempel på inbäddningskod

<script type='text/javascript' src='http://_Your\_Server_/javascripts/api/viz\_v1.js'></script>
<div class='tableauPlaceholder' style='width: 1256px; height: 818px;'>
  <object class='tableauViz' width='1256' height='818' style='display:none;'>
    <param name='host\_url' value='http%3A%2F%2F_Your\_Server_%2F' /> 
    <param name='site\_root' value='' />
    <param name='name' value='_name of the visualization_' />
    <param name='tabs' value='yes' />
    <param name='showShareOptions' value='true' />
  </object>
</div>

I en URL för vy:

`https://myserver/t/Sales/views/MyCoSales/SalesScoreCard?embed=y`

Inbäddade vyer måste återges i webbläsaren (inte servern)

Serveråtergivna vyer är mindre tillgängliga än klientåtergivna.För att säkerställa att en inbäddad vy visas i webbläsaren ska du se till att vyn har mindre än 1000 markeringar eller ange _återge_ till _sant_ i den inbäddade vyns URL.

Till exempel:

`http://localhost/views/Supplies/MyView?:render=true`

Återgivning på klientsidan är aktiverad (_true_) som standard.

### Om behörigheter

Användare som behöver åtkomst till underliggande data måste ha rätt platsroll och behörigheter för att kunna visa och interagera med de inbäddade vyerna.Detta inkluderar åtkomst till de projekt och arbetsböcker som finns i vyerna.Användare måste minst ha behörighet att visa och ladda ner sammanfattningsdata.Användare som använder skärmläsare måste kunna visa underliggande data.

Användare som tittar på den inbäddade vyn måste ha:

- Platsrollen Explorer, Viewer eller Gäst.
    
    **Obs!** Platsrollen Viewer är mer begränsad och kommer inte att kunna använda filter eller visa fliken Fullständiga data.
- Behörigheten **Visa** för det projekt som arbetsboken befinner sig i.
- Behörigheten **Visa** för arbetsboken och dess vyer.
- Behörigheten **Hämta sammanfattningsdata** för att läsa underliggande data i vyn på fliken Sammanfattning i fönstret Visa data.
- Behörigheten **Ladda ner fullständig data** om användaren måste kunna läsa alla tillgängliga data i datakällan på fliken Fullständiga data i fönstret Visa data.

Information om hur du ställer in behörigheter för arbetsböcker och vyer finns i [Ange innehållsbehörigheter](https://help.tableau.com/current/online/sv-se/permissions.htm#set-permissions) i onlinehjälpen för Tableau Cloud.

### Testa vyn

Testa din inbäddade vy med hjälp av [kortkommandon för inbäddade vyer](https://help.tableau.com/current/pro/desktop/sv-se/access_keyboard_navigation.htm).Ge dina användare denna information i din användardokumentation.