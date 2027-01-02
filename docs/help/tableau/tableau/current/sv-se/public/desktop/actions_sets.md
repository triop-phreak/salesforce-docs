---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5af7254ec1a7e0435b19306ec11f92bfc623ea74f3c68fa69962dd73c7045ccd
title: Uppsättningsåtgärder
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/actions_sets.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/actions_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c2698fec8c4864883bdb50d249f503f3477a561aeefa21a9645e893ac9f8888
description: Create set actions to enable users to interact directly with a viz or dashboard to control aspects of their analysis.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Uppsättningsåtgärder

Använd uppsättningsåtgärder och låt din publik interagera direkt med en visualisering eller instrumentpanel och styra aspekter av sin analys. När någon väljer markeringar i vyn kan uppsättningsåtgärder ändra värdena i en uppsättning. Exempel på hur uppsättningsåtgärder kan användas finns i [Exempel på uppsättningsåtgärder](#Examples).

![Bild som visar en instrumentpanel som använder uppsättningsåtgärder. En användare väljer en markering på en del av instrumentpanelen för att styra de värden som visas i en annan del av instrumentpanelen.](/tableau/current/sv-se/public/desktop/sv-se/Img/setactions_overview.gif)

Uppsättningsåtgärder tar en befintlig uppsättning och uppdaterar värdena i den uppsättningen baserat på användaråtgärder i en visualisering. Du kan definiera vilka uppsättningsåtgärd som ska ingå:

- det eller de källblad som åtgärden gäller.
- det användarbeteende som kör åtgärden (hovra, välj eller meny).
- måluppsättningen (den datakälla och uppsättning som ska användas).
- vad som ska hända när markeringen rensas.

Om du vill ändra eller påverka visualiseringen måste den uppsättning som refereras till i åtgärden användas på något sätt i visualiseringen. Du kan till exempel använda uppsättningen i en beräkning eller använda uppsättningen på en hylla eller kortet Markeringar.

Du kan skapa uppsättningsåtgärder i Tableau Desktop, Tableau Cloud och Tableau Server. Men du kan inte använda uppsättningsåtgärder med [Berättelser](https://help.tableau.com/current/public/desktop/sv-se/stories.htm).

## Allmänna steg för uppsättningsåtgärder

1. Skapa en eller flera uppsättningar. De uppsättningar du skapar kommer att vara associerade med den datakälla som är markerad. Information om hur du skapar uppsättningar finns i [Skapa uppsättningar](https://help.tableau.com/current/public/desktop/sv-se/sortgroup_sets_create.htm).
2. Skapa en [uppsättningsåtgärd](#Create) som använder sig av en av de uppsättningar du skapade. Du kan skapa flera uppsättningsåtgärder för olika syften.
3. Skapa ett beräknat fält som använder uppsättningen. Information om hur du skapar beräknade fält finns i [Skapa ett beräknat fält](https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_create.htm#Create).
4. Skapa en visualisering som använder en uppsättning som refereras till av en uppsättningsåtgärd. Om du till exempel skapar ett beräknat fält som använder uppsättningen så skapar du vyn med den beräkningen. Eller så kan du dra uppsättningen till Färg på kortet Markeringar.
5. Testa uppsättningsåtgärden och justera inställningarna efter behov för att få det beteende du vill att din publik ska uppleva.

**Komma igång**: En översikt över vad du behöver veta för att skapa uppsättningsåtgärder finns i [On Your Marks, Get Set, Go: Everything You Need to Know to Get Started with Set Actions](http://www.lindseypoulter.com/2018/12/18/getsetgo/) på [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/)\-bloggen.

## Skapa en uppsättningsåtgärd

1. Välj Arbetsblad >Åtgärder i ett arbetsblad. På en instrumentpanel väljer du Instrumentpanel >Åtgärder.
2. Klicka på Lägg till åtgärd i dialogrutan Åtgärder och välj Ändra uppsättningsvärden.
    
    ![Dialogrutan Åtgärder med Lägg till åtgärd-knappen klickad och åtgärden Ändra uppsättningsvärden markerad för att skapa en uppsättningsåtgärd.](/tableau/current/sv-se/public/desktop/sv-se/Img/Actions_dialog.png)
3. I dialogrutan Lägg till/redigera uppsättningsåtgärd anger du ett eget namn för åtgärden.
4. Välj ett källblad eller en datakälla. Det aktuella bladet väljs som standard. Om du väljer en datakälla eller en instrumentpanel kan du välja enskilda blad i dem.
    
    ![I dialogrutorna Lägg till uppsättningsåtgärd/Redigera uppsättningsåtgärd visas olika inställningar för uppsättningsåtgärder.](/tableau/current/sv-se/public/desktop/sv-se/Img/Edit_Set_Action_dialog1.png)
5. Välj hur användarna ska köra åtgärden.
    
    - Hovra – Körs när en användare hovrar över en markering i vyn.
    - Välj – Körs när en användare klickar på en markering i vyn. Det här alternativet fungerar bra för uppsättningsåtgärder.
    - Meny – Körs när en användare högerklickar (Ctrl-klickar på Mac) på en vald markering i vyn och sedan väljer ett alternativ på snabbmenyn.
6. Ange måluppsättningen. Välj först datakällan och därefter uppsättningen.
    
    De uppsättningar som är tillgängliga i måluppsättningen kommer från den valda datakällan eller från uppsättningar som skapats i arbetsboken för den datakällan.
    
    ![I dialogrutorna Lägg till uppsättningsåtgärd/Redigera uppsättningsåtgärd visas olika inställningar för uppsättningsåtgärder.](/tableau/current/sv-se/public/desktop/sv-se/Img/Edit_Set_Action_dialog2.png)
    
    I det här exemplet använder måluppsättningen sig av _Global Superstore 2016_ som datakälla och _High Shipping Cost Orders_ som uppsättning.
7. Ange vad som ska hända när åtgärden körs i vyn:
    
    - **Tilldela värden till uppsättning** – Byter ut alla värden i uppsättningen mot de valda värdena.
    - **Lägg till värden i uppsättning** – Lägger till individuellt markerade värden i uppsättningen.
    - **Ta bort värden från uppsättning** – Tar bort individuellt markerade värden från uppsättningen.

**Obs!** Om du väljer **Lägg till värden i uppsättning** eller **Ta bort värden från uppsättning** i dialogrutan för uppsättningsåtgärd så ändras de markerade värdena på fliken Allmänt i uppsättningens definition – precis som när du väljer **Tilldela värden till uppsättning**. Det skiljer sig från funktionerna **Lägg till i** och **Ta bort från** i redigeringsläget på uppsättningens snabbmeny i verktygstipset. Det senare förenar eller tar bort värden till och från uppsättningen efter att de villkor som anges har tillämpats.

9. Ange vad som ska hända när urvalet rensas i vyn:
    
    - **Behåll uppsättningsvärden** – De aktuella värdena i uppsättningen blir kvar i uppsättningen.
    - **Lägg till alla värden i uppsättning** – Lägger till alla möjliga värden i uppsättningen.
    - **Ta bort alla värden från uppsättning** – Tar bort tidigare markerade värden från uppsättningen.
10. Klicka på OK för att spara ändringarna och återgå till vyn.
11. Testa uppsättningsåtgärden genom att interagera med visualiseringen. Ändra inställningar för åtgärden för att justera markeringsbeteendet vid behov.

## Exempel på uppsättningsåtgärder

Följande exempel visar på några av de sätt på vilka du kan använda uppsättningsåtgärder. Det är lättare att hänga med om du vet hur du skapar och använder uppsättningar och beräknade fält. Mer information finns i [Skapa uppsättningar](https://help.tableau.com/current/public/desktop/sv-se/sortgroup_sets_create.htm) och [Skapa ett beräknat fält](https://help.tableau.com/current/public/desktop/sv-se/calculations_calculatedfields_create.htm#Create).

**Läs mer**: Du får ytterligare mer ingående exempel på hur du kan använda de uppsättningsåtgärder som demonstreras i Tableau här:

- [8 sätt att få kraftfulla nya jämförelser för visualiseringspubliker med uppsättningsåtgärder](https://www.tableau.com/sv-se/about/blog/2018/11/8-ways-bring-powerful-new-comparisons-viz-audiences-set-actions-97207) i [Tableau-bloggen](https://www.tableau.com/sv-se/about/blog)
- [8 analyskoncept att uttrycka med uppsättningsåtgärder i Tableau](https://www.tableau.com/sv-se/about/blog/2018/12/8-analytic-concepts-express-tableau-set-actions-99108) (Tableau-bloggen)
- [Skapa avancerade analysapplikationer med uppsättningsåtgärder i Tableau](https://www.tableau.com/sv-se/about/blog/2019/1/designing-advanced-analytics-applications-tableau-set-actions-100554) (Tableau-bloggen)
- Ämnen som rör uppsättningsåtgärder på [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/)\-bloggen
- Exempel på uppsättningsåtgärder på webbplatsen [Art of the Vizable](https://www.artofthevizable.com/#) av TabLabs.

**Titta på en video**:

- [Ready, set, action!](https://youtu.be/rs8VpWXxhsI) (1 timme)
- [Sets Appeal](https://youtu.be/MwNpmHCl19E) (1 timme)
- [Beyond set actions | Interactive statistics](https://youtu.be/3cwTcKlRLjw) (1 timme)

### Proportionell bakgrundsfyllning

Ett klassiskt användningsfall för uppsättningsåtgärder är proportionell bakgrundsfyllning. Läs mer i [Så här utför du proportionell bakgrundsfyllning med uppsättningsåtgärder](https://www.tableau.com/sv-se/about/blog/2018/8/how-do-proportional-highlighting-set-actions-latest-tableau-beta-92168) (på engelska) i [Tableau-bloggen](https://www.tableau.com/sv-se/about/blog) och [Tableau-uppsättningsåtgärder](https://www.theinformationlab.com/2018/08/13/tableau-set-actions/) (på engelska) i [The Information Lab-bloggen](https://www.theinformationlab.com/category/blog/) (samt andra exempel).

![Exempel på uppsättningsåtgärd som visar proportionell bakgrundsfyllning i en instrumentpanel. Om du klickar på ett fält i vyn så visas andelen värden i det andra stapeldiagrammet.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_pb7.gif)

Detaljer för exemplet på proportionell bakgrundsfyllning

I det här exemplet används datakällan **Urval – Superstore**. Den här uppsättningsåtgärden ändrar färgen på markeringar baserat på den andel av markeringen som är inuti eller utanför uppsättningen.

1. Anslut till **Urval – Superstore**\-data i Tableau Desktop.
2. I ett nytt blad drar du mätvärdet **Försäljning** till Kolumner och dimensionen **Segment** till Rader.
    
    ![Fält som används för att skapa en Försäljning efter segment-visualisering.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_pb1.png)
3. I ett annat tomt blad drar du mätvärdet **Försäljning** till Kolumner och dimensionen **Underkategori** till Rader.
    
    ![Fält som används för att skapa en Försäljning efter underkategori-visualisering.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_pb2.png)
4. Skapa en uppsättning för dimensionen **Segment** som du kallar _Segmentuppsättning_.
    
    ![Högerklicka på fältet Segment, välj Skapa och därefter Uppsättning.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_pb3.png)
5. I det blad som visar Försäljning efter underkategori drar du **Segmentuppsättning** till **Färg** i kortet Markeringar.
    
    ![Segmentuppsättnign placerad på Färg-egenskapen i kortet Markeringar.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_pb4.png)
    
    Byt ut de färger som används för att visa markeringar IN eller UT från uppsättningen.
    
    ![Ett exempel på en uppsättningsåtgärd med färgformatering.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_sets_editcolors.gif)
6. Skapa en ny instrumentpanel. Dra bägge blad till instrumentpanelen.
    
    På menyn Instrumentpanel väljer du Åtgärder. Klicka på Lägg till åtgärd och välj Ändra uppsättningsvärden.
    
    ![Öppna dialogrutan Åtgärder från menyn Instrumentpaneler.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_pb5.png)
7. Konfigurera åtgärden med följande inställningar:
    
    ![Namnge uppsättningsåtgärden Proportionell bakgrundsfyllning, välj instrumentpanelen och bägge blad, Kör åtgärd vid markering, ange Måluppsättningen till Superstore-databasen och Segment-uppsättningen, ange rensa markering för att Lägga till alla värden till uppsättningen.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_pb6.png)
8. Klicka på OK för att spara ändringarna och återgå till vyn.
9. Testa uppsättningsåtgärden genom att klicka på markeringen för varje segment.

### Assymetrisk detaljnivå

Uppsättningsåtgärder kan även användas i flera uppsättningar för att skapa mer komplexa interaktioner. Om en datauppsättning har hierarkisk information, som Kategori, Underkategori och Tillverkare, så utökas vanligtvis alla värden på en viss nivå när du går nedåt i hierarkin. Du kan dock använda uppsättningsåtgärder för assymetrisk detaljnivå och endast öppna nästa hierarkinivå för det valda värdet.

![Exempel på uppsättningsåtgärd.](/tableau/current/sv-se/public/desktop/sv-se/Img/set-actions-demo-asymdrill.gif)

Exempelinformation för assymetrisk detaljnivå

I det här exemplet används datakällan **Urval – Superstore**.

Uppsättningsåtgärder används här tillsammans med två beräknade fält för att skapa en assymetrisk detaljnivåupplevelse.

1. Skapa en uppsättning för fältet Kategori som du kallar _Kategoriuppsättning_.
    
    Välj att en kategori ska vara medlem i den uppsättningen. Medlemskapet är tillfälligt och skrivs över av uppsättningsåtgärden.
2. Skapa ett beräknat fält som du kallar _Assymetrisk underkategori_.
    
    Högerklicka på fältet **Underkategori** i rutan Data och välj Skapa beräknat fält.
    
    Skriv följande beräkning:
    
    `IF [Category set] THEN [Sub-Category] ELSE [Category] END`
    
    ![Beräkningsfönstret som visar beräkningen.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_ad1.png)
    
    Om kategorin för markeringen eller markeringarna i vyn finns i Kategori-uppsättningen så returnerar beräkningen Underkategorierna för den Kategorin. Annars returneras Kategorin igen.
    
    Uppsättningen används inte i vyn än och inga åtgärder är associerade med den, så den är statisk för tillfället.
3. Skapa vyn genom att dra fälten **Kategori** och **Assymetrisk underkategori** till Rader (i den ordningen). Dra därefter **Försäljning** till Text på kortet Markeringar.
    
    ![Exempel på uppsättningsåtgärd.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_ad3.png)
4. Skapa en uppsättningsåtgärd.
    
    Välj Åtgärder på menyn Arbetsblad. Klicka på Lägg till åtgärd och välj Ändra uppsättningsvärden.
    
    Namnge åtgärden _Assymetrisk detaljnivå till underkategori_.
    
    ![Dialogrutan Lägg till uppsättningsåtgärd med inställningar.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_ad4.png)
    
    Välj följande alternativ:
    
    - Källblad: Se till att endast det aktuella bladet är markerat.
    - Kör åtgärd på: välj Välj. Då används åtgärden när användaren väljer en eller flera markeringar i vyn.
    - Måluppsättning: välj den aktuella datakällan i den första listrutan och uppsättningen Kategori i den andra.
    - Rensa urvalet: Välj Ta bort alla värden från uppsättningen.
    
    Klicka på OK för att spara ändringarna.
5. Testa uppsättningsåtgärden.
    
    När du klickar på en rubrik eller markering i vyn så utökas den till nästa nivå. Om du klickar på ett kategorifält så utökas dess underkategorier.

### Färgskalning

Färgvärden i en visualisering kan ofta bli förvrängda av extremvärden. När ett land har ett markant högre värde än andra länder så kan nyansskillnaderna mellan de länderna utan extremvärden gå förlorade.

En uppsättningsåtgärd kan uppdatera värdena i en landsuppsättning baserat på markeringen i visualiseringen. Den uppsättningen används sedan i ett beräknat fält som beräknar värdet för det relevanta mätvärdet för enbart land i den uppsättningen och det beräknade fältet placeras i färg. När länderna nu markeras på kartan, baseras färgpaletten endast på de länder som uppvisar större visuella skillnader mellan de värdena.

![Exempel som visar ett urval av en delmängd markeringar på världskartan. Färgvärdesintervallet ändras beroende på urvalet.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_sets_colorscaling.gif)

Information om färgskalningsexempel

I det här exemplet används [datakällan Global Superstore](http://www.tableau.com/sites/default/files/training/global_superstore.zip).

1. Skapa en uppsättning på fältet **Land** som du kallar _Landsuppsättning_. Välj ett land som ska vara medlem i uppsättningen. Medlemskapet är tillfälligt och skrivs över av uppsättningsåtgärden.
2. Skapa ett beräknat fält som du kallar _Fraktkostnader för land_.
    
    Högerklicka i rutan Data och välj Skapa beräknat fält.
    
    Skriv följande beräkning:
    
    `IF [Country set] THEN ([Shipping Cost]) END`
    
    ![Beräkningsfönstret som visar beräkningen.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_cs1.png)
    
    Om markeringarnas land i vyn finns i Land-uppsättningen så returnerar beräkningen Fraktkostnad. Annars gör den ingenting.
    
    Det beräknade fältet knyter uppsättningen till vyn.
3. Dubbelklicka på dimensionen **Land** för att skapa en karta automatiskt.
4. Dra **Fraktkostnad land** till Färg i kortet Markeringar. Kartan borde automatiskt uppdateras till en ifylld karta.
    
    ![Världskarta med Fraktkostnad land i färg.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_cs2.png)
5. Skapa uppsättningsåtgärden: _Landsfärgskalning_.
    
    Välj Åtgärder på menyn Arbetsblad. Klicka på Lägg till åtgärd och välj Ändra uppsättningsvärden.
    
    Namnge åtgärden _Landsfärgskalning_.
    
    ![Redigera dialogrutan Uppsättningsåtgärd.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_cs3.png)
    
    Välj följande alternativ:
    
    - Källblad: Välj endast aktuellt blad.
    - Kör åtgärd på: välj Välj. Då används åtgärden när användaren väljer en eller flera markeringar i vyn.
    - Måluppsättning: välj den aktuella datakällan i den första listrutan och uppsättningen Kategori i den andra.
    - Rensa urvalet: Välj Lägg till alla värden till uppsättningen.
6. Klicka på OK för att spara ändringarna.
7. Testa uppsättningsåtgärden.
    
    När du väljer en markering eller grupp med markeringar i vyn så uppdateras färgpaletten för de markeringarna, inte för hela datauppsättningen.

### Relativa datum

Det här instrumentpanelsexemplet innehåller flera relativa datumberäkningar. Baserat på ett måldatum visar instrumentpanelen skillnaden mot föregående dag, den procentuella skillnaden mot samma månad föregående år, försäljningen hittills i år för aktuellt år och motsvarade försäljning hittills i år för föregående år.

Uppsättningsåtgärden i den här instrumentpanelen uppdaterar beräkningar för måldatum och relevanta datum till svar på att en användare klickar på en markering på en tidslinje.

![Exempel som visar hur klick på ett tidslinjedatum uppdaterar andra delar av instrumentpanelen.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_sets_relativedate.gif)

Information om relativa datum-exemplet

I det här exemplet används [datakällan Global Superstore](http://www.tableau.com/sites/default/files/training/global_superstore.zip).

Uppsättningsåtgärden i det här exemplet tillämpas på tidslinjen och använder det bladet för instrumentpanelens beteende. När en användare väljer en markering i Tidslinje-vyn uppdaterar uppsättningsåtgärden Markerat datum-uppsättningen med ett enskilt datumvärde.

I det här exemplet:

- En markerat datum-uppsättning bygger på fältet Beställningsdatum.
- En Uppdatera måldatum-uppsättningsåtgärd uppdaterar Markerat datum-uppsättningen så att datumet för den valda markeringen är det enda värdet i uppsättningen.
- Ett beräknat fält av typen Måldatum hämtar in datumvärdet från Markerat datum-uppsättningen. Det beräknade fältet används av andra beräkningar av relativt datum i visualiseringen.
- Alla blad på instrumentpanelen använder beräknade fält för att uppdatera sina värden.

**Obs!** Eftersom det här exemplet är mer komplicerat sammanfattar beskrivningen nedan de huvudsakliga steg och inställningar som krävs i stället för att gå in på specifika detaljer.

Inställningar för Tidslinje-bladet

**Försäljning** är på Rader. Ett beräknat fält med namnet **Måldatum** placeras på Detalj för att göra det tillgängligt för referenslinjen.

![Försäljningsfältet placeras på hyllan Rader. Det beräknade fältet Måldatum placerat på Detalj.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_rd2.png)

**Från och med Tableau 2020.2**: Den föregående bilden motsvarar inte det senaste användargränssnittet. För varje tabell eller mapp i rutan Data avgränsar en grå linje dimensioner (över linjen) och mätvärden (under linjen). Etiketterna Dimensioner och Mätvärden används inte längre i rutan Data.

**Beställningsdatum** finns på Kolumner som Exakt datum.

![Beställningsdatum placeras på hyllan Kolumner. Högerklicka på fältet Beställningsdatum i vyn för att ange datumtyp till Exakt datum.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_rd4.png)

Referenslinjen tillämpas på fältet Beställningsdatum och anges att vara Minimum för Måldatum.

![Referenslinjen tillämpad på Beställningsdatum-fältet. Referenslinjen har angetts att vara minimum för Måldatum.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_rd3.png)

En uppsättningsåtgärd har tillämpats på det här bladet som uppdaterar Markerat datum-uppsättningen baserat på vilken markering som valts i vyn.

![Uppsättningsåtgärd som agerar på Markerat datum-uppsättningen baserat på de valda markeringarna.](/tableau/current/sv-se/public/desktop/sv-se/Img/actions_set_rd1.png)