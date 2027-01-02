---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec2b27908cea57fe89373569fbf950fb547b80ec335ac816617370afd5e8a1d6
title: Skapa instrumentpaneler som är tillgängliga för alla
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/accessibility_dashboards.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/accessibility_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42b4550599c8c2e2efda34810ba269400ad5048f08394cea181352a76947cae1
description: Build WCAG 2.2 AA-compliant dashboards with keyboard navigation, focus order, and accessible formatting.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Skapa instrumentpaneler som är tillgängliga för alla

Du kan använda Tableau för att skapa instrumentpaneler som följer riktlinjerna i WCAG 2.2 AA (Web Content Accessibility Guidelines). Detta är praktiskt om du vill att instrumentpanelerna ska vara tillgängliga för så många som möjligt eller om ditt arbete omfattas av kraven i [US Section 508](https://www.section508.gov/) eller andra lagar och förordningar som rör tillgänglighet.

Så här gör du en instrumentpanel tillgänglig för alla:

1. Skapa en instrumentpanel i Tableau Desktop eller i webbredigeringsläge i Tableau Server eller Tableau Cloud.
2. Publicera och bädda in instrumentpanelen på en webbsida som följer riktlinjerna i WCAG 2.2 AA (Web Content Accessibility Guidelines).

I det här avsnittet beskrivs hur skärmläsare kan göra det lättare för användare att navigera på instrumentpaneler, i vilken ordning skärmläsare läser objekt eller vyer på en instrumentpanel, vilka objekt som är tillgängliga och hur du gör en befintlig instrumentpanel mer lättillgänglig.

## Tangentbordsnavigering och fokusordning på instrumentpaneler

Tableau innehåller kortkommandon som gör det enklare för användarna att navigera med bara tangentbordet. Mer information finns i [Tangentbordshjälpmedel för Tableau på webben](https://help.tableau.com/current/pro/desktop/sv-se/access_keyboard_navigation.htm).

När du skapar en instrumentpanel läser skärmläsare vyerna eller objekten på en instrumentpanel i den ordning som de lades till. Om en instrumentpanel till exempel innehåller ett textobjekt med information som förklarar hur instrumentpanelen fungerar, lägger du till det objektet först på instrumentpanelen.

Du kan också ändra instrumentpanelens hierarki direkt genom att redigera XML-filen. Mer information finns i följande inlägg från Tableaus community: [How can I set the focus order of the views and objects in a dashboard?](https://community.tableau.com/s/question/0D54T00000C6USYSA3/how-can-i-set-the-focus-order-of-the-views-and-objects-in-a-dashboard)

## Skapa instrumentpaneler som är tillgängliga för alla

Många element och objekt på arbetsytan i Tableau har stöd för tangentbordsnavigering och hjälpmedelstekniker som till exempel skärmläsare. Du kan använda följande objekt på en instrumentpanel som du vill göra tillgänglig för alla användare:

- [Lägga till instrumentpanelsobjekt och ange alternativ](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_create.htm#Add_objects)
    
    - textobjekt
    - webbsideobjekt
    - knappobjekt
    - bildobjekt.
- Verktygsfält
- Titlar för instrumentpaneler
- Vyer, mer specifikt:
    - Titel
    - flikar i arbetsböcker
    - Fönstret Visa data
    - bildtexter (när de visas)
    - kategoriska förklaringar
    - filter med enstaka eller flera värden.
        
        ![Olika delar av Tableau där tillgänglighetsprinciper kan användas med bildtexter numrerade från 1 till 8.](/tableau/current/sv-se/pro/desktop/sv-se/Img/accessibility_callout1.png)

Mer information om vyer finns i [Bygga datavyer för tillgänglighet](https://help.tableau.com/current/pro/desktop/sv-se/accessibility_overview.htm)

**Obs!** Interaktivitet inom en vy (markeringsval, verktygstips med mera) är inte tillgängligt.

## Genomgång: Göra befintliga instrumentpaneler tillgängliga för fler

Här börjar vi med en färdig arbetsbok och arbetar oss bakåt för att göra den mer lättillgänglig.

![Ett stapeldiagram med tidsserier som visar Superstore-försäljning efter produktkategori och region med interaktiva kryssrutor för att filtrera efter kategori och år.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_dashboard1.png)

För att göra den här arbetsboken mer tillgänglig ska vi göra följande:

1. [Formatera för tillgänglighet på instrumentpanels- och arbetsboksnivå](#Format)
2. [Aggregera och minska antalet markeringar](#Aggregat)
3. [Ta bort överflödig information](#Eliminat)
4. [Använda färg och form för att särskilja markeringar](#Use)
5. [Använda filter för att minska antalet markeringar i en vy](#Use2)
6. [Lägga till bildtexter och förklaringar](#Add)

Den här instrumentpanelen är utformad att visa totalförsäljningen för varje försäljningsregion och produkttyp. Linjediagrammet längst ned återger månadsförsäljningen efter produkttyp. Instrumentpanelens konstruktör ville använda gröna och grå nyanser på instrumentpanelen för att återspegla Superstores varumärkesprofil.

Dessvärre har den här instrumentpanelen flera egenskaper som kan göra den svårtillgänglig för användarna. Ett exempel är företagets färgschema. Stegen nedan visar hur du kan göra instrumentpanelen mer lättillgänglig på några olika sätt.

### Formatera för tillgänglighet på instrumentpanels- och arbetsboksnivå

Kontrasten mellan den gröna texten och den grå bakgrunden är inte tillräckligt skarp för användare med nedsatt kontrastkänslighet. Vi kommer att göra bakgrunden vit och ändra textfärgen i diagrammet till svart för att förbättra kontrasten så mycket som möjligt.

Du kan uppdatera skuggningen för instrumentpanelen genom att ändra alternativet för skuggning på menyn **Formatera instrumentpanel** till **Ingen**.

![Dialogrutan Formatera instrumentpanel med en rad alternativ för att anpassa instrumentpanelens utseende, bland annat skuggning, teckensnitt och justering.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_dashboard2.png)

För att ändra textformateringen skulle vi så klart kunna ändra formateringen manuellt för varje arbetsblad. Men det tar lång tid. Den här instrumentpanelen har bara två vyer, men många instrumentpaneler innehåller fler.

För att uppdatera texten på instrumentpanelen till svart väljer du **Formatera arbetsbok** och ändrar **Teckensnitt > Allt** till **Svart**.

![En dialogruta som visar en rad teckensnittsfärger på den ljusa paletten i Tableau.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_dashboard3.png)

Nu ändras teckenfärgen på alla blad i arbetsboken till svart, och samma ändring tillämpas sedan på instrumentpanelens vyer. Extern information om färgkontrast finns i [Färgkontrast – vad du bör tänka på](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/) (på engelska).

<table style="width: 100%;"><colgroup><col style="width: 491px;"><col></colgroup><tbody><tr><td>Sämre tillgänglighet – lägre kontrast</td><td>Bättre tillgänglighet – högre kontrast</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard_color2.png" alt="Ett stapeldiagram med tidsserier som visar Superstore-försäljning för produktkategorier och regioner med färgkodning för varje produkt."></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard_color.png" alt="Ett linjediagram med tidsserier som visar månadsförsäljningen för tio produkter under en fyraårsperiod samt ett stapeldiagram som ger en heltäckande bild av försäljningen efter produktkategori och region."></td></tr></tbody></table>

Mer information om hur du lägger till bakgrundsfärger för objekt finns i [Lägga till utfyllnad, kantlinjer och bakgrundsfärger för objekt](https://help.tableau.com/current/pro/desktop/sv-se/dashboards_organize_floatingandtiled.htm#Add).

### Aggregera och minska antalet markeringar

Kanske har du en stor mängd information som du vill förmedla på en instrumentpanel eller i en vy. Tänk dock på att en mycket detaljerad vy med många markeringar, som stapeldiagrammet överst i vår vy, kan vara svår att förstå för någon som använder en skärmläsare eller ett tangentbord.

Den översta vyn på vår instrumentpanel har fler än 5 000 markeringar eftersom varje stapel i diagrammet innehåller namnet på varje produkt i den aktuella kategorin. Om en vy har fler än 1 000 markeringar återges den på servern i stället för i webbläsaren. Vyer som återges på servern stöds inte i WCAG. Begränsa antalet markeringar till de som framhäver de viktigaste datapunkterna.

För att göra den här vyn mer lättillgänglig kan du förvandla det staplade stapeldiagrammet till ett vanligt stapeldiagram genom att ta bort fältet **Produktnamn** från **Information**. Genom att göra det kan du minska antalet markeringar i vyn från över 5 000 till 68.

<table><tbody><tr><th style="text-align: left;">Sämre tillgänglighet – för många markeringar</th><th style="text-align: left;">Bättre tillgänglighet – aggregerad vy</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard4.png" alt="Ett vågrätt staplat stapeldiagram som visar försäljningsdata efter region och produktkategori med färgkodning för varje produkts försäljning."><p>&nbsp;</p></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard5.png" alt="Ett vågrätt staplat stapeldiagram som visar försäljningsdata efter region och produktkategori med färgkodning för varje produkts försäljning."></td></tr></tbody></table>

Användare kan också komma åt fönstret Visa data (aktiverat som standard) för att granska underliggande data för markeringarna. Användare kan också ladda ner data från den sidan till ett tillgängligt program för att visa dem på det sättet.

För att minska den kognitiva belastningen och minska antalet markeringar i fältet ännu mer kan vi skapa grupper med relaterade medlemmar i ett fält. Så här skapar du en grupp med produkter som hör ihop:

1. Högerklicka på fältet och välj **Skapa** \> **Grupp**.  
    ![Ett fält i rutan Data med en snabbmeny som visar var man ska gruppera fält eller skapa ett beräknat fält.](/tableau/current/sv-se/pro/desktop/sv-se/Img/ad-hoc4.png)
2. I dialogrutan Skapa grupp väljer du de medlemmar som ska ingå i gruppen och klickar sedan på **Grupp**.

Mer information om hur du grupperar data finns i [Gruppera dina data](https://help.tableau.com/current/pro/desktop/sv-se/sortgroup_groups_creating.htm). Så här såg vyn ut innan vi grupperade och aggregerade data, jämfört med efteråt:

<table><tbody><tr><th style="text-align: left;">Sämre tillgänglighet – för många markeringar</th><th style="text-align: left;">Bättre tillgänglighet – aggregerad och grupperad vy</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard4.png" alt="Ett vågrätt staplat stapeldiagram som visar försäljningsdata efter region och produktkategori med färgkodning för varje produkts försäljning."></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard6.png" alt="Ett vågrätt staplat stapeldiagram som visar försäljningsdata efter region och produktkategori med färgkodade segment för varje produkt."></td></tr></tbody></table>

Information om och exempel på hur du skapar den här sortens vyer finns i [Håll det enkelt](https://help.tableau.com/current/pro/desktop/sv-se/accessibility_create_view.htm#SimpleAggregated) i [Utveckla vyer för tillgänglighet](https://help.tableau.com/current/pro/desktop/sv-se/accessibility_create_view.htm).

### Ta bort överflödig information

Det aggregerade och grupperade stapeldiagrammet minskar användarnas kognitiva belastning, men fortfarande används färger för att förmedla innebörden av data även då det inte är nödvändigt. Eftersom storleken på varje stapel representerar försäljning behöver fältet Försäljning inte finnas på Färg på kortet Markeringar. När du tar bort färgen tar du även bort färgförklaringen som skärmläsaren läser.

<table><tbody><tr><th style="text-align: left;">Sämre tillgänglighet – onödiga markeringar</th><th style="text-align: left;">Bättre tillgänglighet – onödiga markeringar har tagits bort</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard6.png" alt="Ett vågrätt staplat stapeldiagram som visar försäljningsdata efter region och produktkategori med färgkodade segment för varje produkt."></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/accessible_dashboard7.png" alt="Ett vågrätt stapeldiagram som visar försäljningen efter produktkategori i fyra regioner."></td></tr></tbody></table>

### Använda färg och form för att särskilja markeringar

Linjediagrammet på den här instrumentpanelen innehåller markeringar som endast skiljer sig åt i fråga om färg, vilket gör det svårt för färgblinda användare att skilja markeringarna åt. Linjernas bana visar praktisk positionsinformation, men färgerna särskiljer inte linjemarkeringarna tillräckligt tydligt.

![Ett linjediagram som används för att visa månadsförsäljningen för olika produkttyper.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_dashboard7.png)

Du kan göra diagrammet mer lättillgängligt genom att använda paletten **Färgblind** och lägga till former som gör det tydligt vad som visas i färg.

Så här tillämpar du paletten Färgblind:

1. Välj **Färg** på kortet **Markeringar**.
2. Välj **Färgblind** på menyn **Färgpalett**.
    
    ![Dialogrutan Redigera färger med paletten Färgblind vald, så att du kan välja ett dataobjekt och en färg som ska användas på det valda dataobjektet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_dashboard8.png)
3. Tillämpa paletten i vyn genom att välja **Tilldela palett** följt av **Tillämpa**.

Förutom färger kan du lägga till former i linjediagrammet genom att skapa ett kombinationsdiagram, eller ett diagram med dubbla axlar:

1. Ctrl-dra (kommando-dra på Mac) fältet på hyllan **Rader** för att kopiera det och placera det till höger om det första fältet. Nu skapas två flikar på kortet Markeringar, ett för varje fält på hyllan Rader.
2. Välj fliken längst ned på kortet Markeringar, med namnet **\[Fältnamn (2)\]**. Välj **Form** på listrutemenyn på kortet Markeringar.  
    ![Listrutemeny på kortet Markeringar med alternativ för markeringstyp, bland annat form, stapel, linje, område, kvadrat, cirkel, text, karta, Gantt-stapel, polygon och densitet.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_dashboard10.png)
3. Välj markeringen Färg till höger om fältnamnet och välj Form.
4. ![Kodningsalternativ på kortet Markeringar, bland annat form, färg, storlek, etikett, detalj och verktygstips.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_dashboard11.png)

När du gör det skapas separata former för var och en av markeringarna i fältet. Nu har vi två olika diagram – ett linjediagram med färger och ett punktdiagram med former.

För att slå samman de två diagrammen i ett diagram med dubbla axlar väljer du fältet till höger på hyllan Rader och väljer sedan **Dubbel axel**. Mer information om kombinationsdiagram finns i [Skapa ett kombinationsdiagram](https://help.tableau.com/current/pro/desktop/sv-se/qs_combo_charts.htm).

<table><tbody><tr><th style="text-align: left;">Sämre tillgänglighet</th><th style="text-align: left;">Bättre tillgänglighet – paletten Färgblind och former</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard13.png" alt="Linjediagram som visar månadsförsäljning efter produktkategori."></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard14.png" alt="Linjediagram som visar månadsförsäljning efter produkttyp med distinkta linjer för varje produktkategori."></td></tr></tbody></table>

Diagrammet har förbättrats, men linjefärgerna och formerna börjar upprepa sig efter den tionde markeringen. Det gör vyn svårtolkad och svåröverskådlig, vilket leder till kognitiv belastning. Vi kan åtgärda detta genom att lägga till filter och förklaringar.

### Använda filter för att minska antalet markeringar i en vy

Med hjälp av filter kan du lyfta fram de markeringar som du vill att användarna ska se i en vy.

Du kan använda följande filterlägen för att låta användarna styra vilka data som visas i vyn. Tableau har för närvarande stöd för följande filterlägen som stöder riktlinjerna i WCAG:

- **Enskilt värde (lista)**: ett filter med alternativknappar. Du kan bara välja ett objekt i taget. Filter med ett enda värde är praktiska för att minska antalet markeringar i vyn för användarna.
- **Flera värden (lista)**: ett filter med en lista över objekt (med kryssrutor) som kan väljas samtidigt. Filter med flera värden visar fler markeringar samtidigt.
    
    ![Två listor, där den första är en lista med enskilda värden för produktkategori och den andra är en lista med flera värden för produktens orderdatum.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_filters_list.png)
- **Enskilt värde (listruta)**: ett filter med en listruta med objekt. Du kan bara välja ett objekt i taget. Filter med ett enda värde är praktiska för att minska antalet markeringar i vyn för användarna.
- **Flera värden (listruta)**: ett filter med en listruta med objekt som kan väljas samtidigt. Filter med flera värden visar fler markeringar samtidigt.
    
    ![Två listrutor, där den ena är en listruta med enskilda värden för produktkategori och den andra en listruta med flera värden för orderdatumets år.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_filters_dropdown.png)

Om du vill visa ett filter högerklickar du på det fält du vill använda som filter och väljer sedan Visa filter.

![Snabbmeny för ett fält i rutan Data med ”Visa filter” markerat.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_showfilter_date.png)

När du vill välja filterläge går du till listrutemenyn för ett filter och väljer Enskilt värde (lista), Enskilt värde (listruta), Flera värden (lista) eller Flera värden (listruta).

![Snabbmeny för Filter med en lista med filteralternativ, bland annat enskilt värde, flera värden, endast relevanta värden, alla värden i databas, inkludera värden och uteslut värden.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_selectfiltertype.png)

Eftersom linjediagrammet är en lista av typen Enskilt värde kan vi ta bort alternativet Alla från filtret. I listrutemenyn för filtret väljer du Anpassa och avmarkerar sedan alternativet Visa värdet ”Alla”.

![Snabbmeny för Filter med alternativet Visa värdet ”Alla” valt.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_hideshowall.png)

Genom att göra det kan du minska antalet markeringar som visas i vyn och på så sätt undvika onödig kognitiv belastning för användarna.

<table><tbody><tr><th style="text-align: left;">Sämre tillgänglighet – för många markeringar</th><th style="text-align: left;">Bättre tillgänglighet – färre markeringar i vyn</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard14.png" alt="Linjediagram som visar månadsförsäljning efter produkttyp med distinkta linjer för varje produktkategori."></td><td><img src="https://help.tableau.com/current/pro/desktop/sv-se/Img/access_dashboard15.png" alt="Linjediagram som visar trender för månadsförsäljning efter produktkategori med distinkta linjer för tillbehör, kopiatorer, datorer, telefoner och teknik."></td></tr></tbody></table>

Mer information finns i [Använda filter för att minska antalet markeringar i en vy](https://help.tableau.com/current/pro/desktop/sv-se/accessibility_create_view.htm#UseFiltersInViews).

Ett annat sätt att göra det enklare att använda visualiseringen är att

### Lägga till bildtexter och förklaringar

För att göra innehållet ännu tydligare för användarna kan vi lägga till ett **textobjekt** med en beskrivning av instrumentpanelen och anvisningar om hur de interagerar med den, inklusive hur filter och förklaringar används. Så här lägger du till ett textobjekt:

1. Ta tag i och dra Text från menyn Objekt till instrumentpanelen.  
    ![Ett antal olika instrumentpanelsobjekt, bland annat text, bilder, webbsidor, knappar och tillägg.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_dashboard16.png)
2. Använd fönstret **Redigera text** för att lägga till text som förklarar syftet med instrumentpanelen och hur den används.

Du kan också lägga till bildtexter för diagram på instrumentpanelen. Standardbildtexten är en sammanfattning av vyn, men du kan redigera den här texten om det behövs. Klicka i så fall på ett diagram på instrumentpanelen och välj **Bildtext** i listrutemenyn **Fler alternativ**.

![En omfattande lista över åtgärder som kan utföras på ett blad på en instrumentpanel, som att navigera till bladet, duplicera det, justera visningen, lägga till titlar, förklaringar, filter eller framhävningar, visa sidkontrollen eller visningsverktygsfältet, använda bladet som ett filter, ignorera åtgärder, konfigurera det som flytande, välja layoutbehållaren eller ta bort det från instrumentpanelen.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_dashboard18.png)

Till sist kan vi uppdatera rubrikerna i förklaringarna så att de refererar till sina respektive associerade diagram och minska mängden text som skärmläsarna läser. Dubbelklicka bara på rubriken till en förklaring, eller högerklicka och välj **Redigera titel**, och lägg sedan till eller redigera text i fönstret **Redigera filtertitel**.

Resultatet är en instrumentpanel som innehåller en förklaring av instrumentpanelen och diagrambildtexter, där mängden text har minimerats för att underlätta för användarna.

![Ett stapeldiagram och ett linjediagram som visar Superstore-försäljning efter produktkategori och region samt månadsförsäljning efter produkttyp.](/tableau/current/sv-se/pro/desktop/sv-se/Img/access_dashboardafter.png)

## Publicera och bädda in instrumentpanelen

När du har skapat vyer som du vill göra kompatibla med WCAG måste du göra följande:

- Publicera vyerna till Tableau Server eller Tableau Cloud och bädda in dem på en WCAG-kompatibel webbsida. Information om hur du publicerar en vy finns i [Omfattande steg för att publicera en arbetsbok](https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_howto.htm).
- Webbredigering stöds inte i WCAG-kompatibla vyer, och därför måste behörigheter för webbredigering inaktiveras i den publicerade arbetsboken.
- Dölja knapparna Anpassade vyer, Prenumerationer och Aviseringar i verktygsfältet i de inbäddade vyerna.
- Se till att användarna har åtkomstbehörighet till de inbäddade vyerna och att de kan visa underliggande data i fönstret Visa data.

Information om vart och ett av dessa steg finns i [Publicera och bädda in vyn](https://help.tableau.com/current/pro/desktop/sv-se/accessibility_create_view.htm#Publish) i Författarvyer för tillgänglighet.