---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c913aa1902c4a2c6e275d64f2cb3be61a3750f6a256e6017faf01bad9ab2447
title: Komma igång med webbredigering
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/getstarted_web_authoring.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/getstarted_web_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 617c192ee265c02c193700548a9abe9e2b8c45d364bc18683c9ae6c387877748
description: "Get started with web authoring as a Creator: connect to data and build views on the web."
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Creator: Kom igång med webbredigering

Det finns mycket du kan göra med Tableau på webben.Som en Creator kan du ansluta till data direkt för att driva analyser, skapa fantastiska datavisualiseringar och dela dessa insikter med andra.I den här guiden ser vi över Tableau Cloud-miljön, ansluter till och förbereder dina data för analys, skapar en arbetsbok och delar dessa insikter med andra.

**Vet du inte vilken användarnivå du har?**Kontrollera det genom att välja ikonen med dina initialer eller din profilbild i det övre högra hörnet och välj sedan **Mina kontoinställningar**.**Platsrollen** indikerar om du är en Creator, Explorer eller Viewer.

[Steg 1: Logga in och utforska projekt](#Step6)

[Steg 2: Skapa en ny arbetsbok och anslut till data](#Step7)

[Steg 3: Förbered dina data](#Step)

[Steg 4: Skapa en vy](#Step2)

[Steg 5: Presentera ditt arbete](#Step3)

[Steg 6: Spara ditt arbete](#Step4)

[Steg 7: Samarbeta och dela resultaten](#Step5)

## Steg 1: Logga in och utforska projekt

Ange ditt användarnamn och lösenord för att logga in på din Tableau-plats för att komma igång.Klicka sedan på Utforska i navigeringsrutan för att se allt innehåll du har tillgång till över platsen.

Inledningsvis visas projekt på översta nivån.Du kan bläddra bland dessa projekt eller välja andra innehållstyper.

![Val av innehållstyp](/tableau/current/sv-se/pro/desktop/sv-se/Img/explore_content_type.png)

Arbetsböcker, datakällor, dataroller och flöden kan sparas på platser som kallas projekt.Projekt kan också innehålla kapslade projekt.Precis som kataloger på skrivbordet är projekt ett sätt att sortera och hantera innehåll på din plats.Om du har bjudits in till en befintlig plats kan du se projekt skapade av ditt team.

Förutom projekt kan du spara arbetsböcker privat på en plats som heter Personligt utrymme.Du kan använda Personligt utrymme för att skapa eller läsa arbetsböcker och flytta dem till ett projekt, när du är redo att dela dem med andra.Mer information finns i [Skapa och redigera privat innehåll i Personligt utrymme](https://help.tableau.com/current/pro/desktop/sv-se/personal_space.htm).

Både Personligt utrymme och ett standardprojekt är platser som kan användas för att läsa om andra projekt inte är tillgängliga för dig.

Från och med 2019.3 är Tableau Catalog tillgänglig med Data Management i Tableau Server och Tableau Cloud.När Tableau Catalog är aktiverat i din miljö kan du, förutom att navigera och ansluta till data från Explore, även navigera och ansluta till flera typer av data såsom databaser och tabeller från externa resurser.Mer information om Tableau Catalog finns i ”Om Tableau Catalog” i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).

## Steg 2: Skapa en ny arbetsbok och anslut till data

På något sätt måste du ansluta till data för att analysera dem och skapa en arbetsbok.Som Creator-användare kan du med Tableau ansluta direkt till datakällor via webben. Du kan också ansluta till datakällor som [publicerats i Tableau Cloud via Tableau Desktop](https://help.tableau.com/current/online/sv-se/to_publish.htm).

Klicka på knappen Ny och välj Arbetsbok för att börja.

![Knappen Skapa arbetsbok](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_new_workbook.png)

I dialogrutan Ansluta till data visas en rullningsbar lista över blandat innehåll som är populärt.Om du har en Data Management\-licens kan du ansluta till data med en virtuell anslutning. Om du har Data Management med Tableau Catalog aktiverat kan du även ansluta till extern resurser såsom databaser, filer och tabeller.

I det responsiva sökfältet visas en lista med förslag som uppdateras när du skriver in text.Filtrera sökresultat per typ av data, certifieringsstatus eller andra filter som beror på typen av data som har valts.Vissa typer av data kan till exempel låta dig filtrera baserat på taggar, anslutningstyp, datakvalitetsvarningar eller andra kriterier.Äldre versioner av dialogrutan ser något annorlunda ut och fungerar något annorlunda, men den övergripande funktionen är snarlik.

![Fönstret Anslut till data](/tableau/current/sv-se/pro/desktop/sv-se/Img/connect_to_data.png)

Du kan ansluta till data som driver din arbetsbok på flera olika sätt:

- Anslut till publicerade datakällor från fliken På den här platsen.
    
    Om du har en Data Management\-licens kan du ansluta till data med en virtuell anslutning. Om du har Data Management med Tableau Catalog aktiverat kan du även ansluta till extern resurser såsom databaser, filer och tabeller.
- Ladda upp Excel- eller textbaserade datakällor från fliken Filer.
- Anslut till server- eller molndatakällor från fliken Kopplingar.

- I Tableau Cloud kan du snabbt redigera och analysera data från LinkedIn Sales Navigator, Oracle Eloqua, Salesforce, ServiceNow ITSM och Marketo via **Mall för instrumentpanel**.

Se [Creator: Anslut till data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_connect.htm) för mer information om att ansluta till data på webben.

### Användare av Tableau Catalog kan skapa arbetsböcker från externa resurser

När du har Data Management med Tableau Catalog aktiverat kan du skapa en ny arbetsbok medan en katalogstödd anslutning från sidan Externa resurser skapas:

![Knappen Ny arbetsbok på sidor i databaser och tabeller](/tableau/current/sv-se/pro/desktop/sv-se/Img/db_table_new_wkbk.png)

Och från sidor i databaser och tabeller:

![Knappen Ny arbetsbok på fliken Externa resurser](/tableau/current/sv-se/pro/desktop/sv-se/Img/external_assets_new_wkbk.png)

Om Catalog inte har stöd för anslutningen visas inte **Ny arbetsbok**.

## Steg 3: Förbered dina data

När du har anslutit till data kan du använda datakällan för att förbereda dina data för analys.

### Delar av sidan Datakälla

![Sidan Datakälla](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_datasource.png)

Sidan Datakälla är uppdelad i fyra områden: 

1. **Vänster ruta**: Visar information om dina data.För filbaserade data kan det hända att filnamnet och arbetsbladen i filen visas i rutan till vänster.För relationsbaserade data kan det hända att servern, databasen eller scheman samt tabellerna i databasen visas i rutan till vänster.
2. **Arbetsyta**: När du är ansluten till de flesta relations- och filbaserade data kan du dra en eller flera tabeller till arbetsytans område för att konfigurera din Tableau-datakälla för analys.
3. **Datarutnät**: Du kan använd datarutnätet för att granska fälten och de första 1000 raderna med data i Tableau-datakällan.
4. **Metadatarutnät**: Knappen tar dig till metadatarutnätet som visar fälten, i din datakälla, som rader vilket låter dig se över dess struktur.

Du kan förbereda dina data för analys på sidan Datakälla genom att: 

- Byta namn på datakällan
- Rengöra dina data med hjälp av datatolken
- Ställa in alternativ för textfiler
- Relatera dina data
- Redigera datakolumner

Se [Creator: Förbereda dina data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_data_prep.htm) för att läsa mer om hur du förbereder dina data för analys på webben.

När dina data är redo för analys kan du klicka på **Blad 1** längst ned på skärmen för att komma till Tableau-arbetsytan och skapa en vy.

## Steg 4: Skapa en vy

Du har anslutit till data, konfigurerat dem för analys och är nu redo att skapa en visuell analys av dem.Tableau kallar detta för en **vy**.Om du har använt Tableau Desktop tidigare är arbetsytan väldigt lika.

### Arbetsyta

Det här är layouten för Tableau-arbetsytan:

![Ett Tableau Cloud-arbetsblad med olika bildtexter för olika delar av vyn.](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_workspace.png)

1. **Arbetsbokens namn**.En arbetsbok innehåller blad.Ett blad kan vara ett arbetsblad, en instrumentpanel eller en berättelse.Se [Arbetsböcker och blad](https://help.tableau.com/current/pro/desktop/sv-se/environ_workbooksandsheets.htm) för mer information.
2. **Hyllan Sidor, hyllan Filter, kortet Markeringar** – dra fält till korten och hyllorna i arbetsytan för att lägga till data i vyn.Se [Hyllor och kort](https://help.tableau.com/current/pro/desktop/sv-se/buildmanual_shelves.htm) för mer information.
3. **Hyllorna Kolumner och Rader** – dra fält till korten och hyllorna i arbetsytan för att lägga till data i vyn.Se [Hyllor och kort](https://help.tableau.com/current/pro/desktop/sv-se/buildmanual_shelves.htm) för mer information.
4. **Verktygsfält** – använd verktygsfältet för att komma åt kommandon samt analys- och navigationsverktyg.Se [Knappreferensen för Tableau-verktygsfältet](https://help.tableau.com/current/pro/desktop/sv-se/environment_workspace.htm#ToolbarButtons).
5. **Vy** – det här är arbetsytan där du skapar datavisualiseringar.
6. **Sidofält** – i ett arbetsblad innehåller sidofältet rutan Data och rutan Analys.
7. Gå till sidan **Datakälla**.Se [Creator: Förbereda data på webben](https://help.tableau.com/current/pro/desktop/sv-se/creator_data_prep.htm) för mer information.
8. **Bladflikar** – flikar representerar varje blad i arbetsboken.Detta kan inkludera arbetsblad, instrumentpaneler och berättelser.

**Från och med Tableau 2020.2**: För varje tabell eller katalog i rutan Data separerar en grå linje alla dimensioner (över linjen) och mätvärden (under linjen).Etiketterna **Dimensioner** och **Mätvärden** används inte längre i rutan Data.

### Olika sätt att börja skapa en vy

Varje gång du drar ett fält till vyn eller till en hylla ställer du en fråga om dessa data.Frågan varierar beroende på vart du drar olika fält, vilka typer av fält de är och i vilken ordning du drar fält till vyn.

För varje fråga du ställer ändras vyn så att den representerar svaret visuellt – med visuella markeringar (former, text, hierarkier, tabellstrukturer, axlar och färg).

I arbetsbladet visas kolumnerna från datakällan som fält till vänster i rutan Data.Rutan Data innehåller en mängd olika typer av fält som är organiserade per tabell.

![Rutan Data med en lista över dimensioner och mätvärden.](/tableau/current/sv-se/pro/desktop/sv-se/Img/schema3.png)

När du skapar en vy kan du lägga till fält från rutan Data.Du kan göra detta på olika sätt.Exempel:

- Dra fält från rutan Data och släpp dem på korten och hyllorna som ingår i alla Tableau-arbetsblad.
    
    ![Dra ett fält från rutan Data till hyllan Kolumner.](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_drag_pill.gif)
- Dubbelklicka på ett eller flera fält i rutan Data.
    
    ![Dubbelklicka på regionen för att placera den på hyllan Kolumner.](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_double_click.gif)
- Välj ett eller flera fält i rutan Data och välj sedan en diagramtyp i Visa mig, som identifierar de diagramtyper som lämpar sig för de valda fälten.Se [Visa mig](https://help.tableau.com/current/pro/desktop/sv-se/buildauto_showme.htm) för mer information.
    
    ![Visa mig-funktionen i Tableau Cloud.](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_show_me.gif)

### Filtrera data

Du kan vilja filtrera dina data så att endast en viss mängd visas i vyn.Du kan filtrera dina data på ett antal sätt inklusive:

När du lägger till fält på hyllan Filter visas ett interaktivt filter i vyn.Du kan sedan välja de objekt som ska inkluderas eller exkluderas i vyn.

- Dra ett dimensions-, mätvärdes- eller datumfält till hyllan Filter för att skapa ett filter i Tableau på webben.
    
    När du lägger till ett fält på hyllan Filter visas ett interaktivt filter i vyn.Du kan välja objekt som ska inkluderas eller exkluderas från vyn, eller välja ett värdeintervall.
    
    ![Kryssrutan Kategori med alternativen Alla, Möbler, Kontorsmaterial och Teknik valda.](/tableau/current/sv-se/pro/desktop/sv-se/Img/filter_web_dimension.png)
- Du kan även interagera med en publicerad vy genom att välja en enda markering (datapunkt) eller klicka och dra i vyn för att välja flera.I verktygstipset som visas kan du välja Behåll endast för att endast behålla de valda markeringarna i vyn. Alternativt kan du välja Exkludera för att ta bort de valda markeringarna från vyn.
    
    ![Välj markeringar för att utesluta dem.](/tableau/current/sv-se/pro/desktop/sv-se/Img/exclude1.gif)

Se [Filtrera data i dina vyer](https://help.tableau.com/current/pro/desktop/sv-se/filtering.htm) för mer information om filtrering i Tableau, inklusive Tableaus åtgärdsordning.

### Använda kortet Markeringar

Du kan använda kortet Markeringar för att lägga till sammanhang och detaljer till markeringarna i vyn.Du använder kortet Markeringar för att ställa in markeringstypen och koda dina data med färg, storlek, form, detalj och text.

![Kortet Markeringar med hyllorna Segment, Region och Sum (kvantitet).](/tableau/current/sv-se/pro/desktop/sv-se/Img/build_manual_shelves_marks1.png)

När du har lagt till ett fält på kortet Markeringar kan du klicka på ikonen bredvid fältet för att ändra egenskapen som används.Du kan även klicka på egenskapsknappen på kortet Markeringar för att ändra inställningarna.

![Kortet Markeringar med hyllorna Segment, Region och Sum (kvantitet).För mätvärdet Sum (kvantitet) visas en snabbmeny med alternativen Färg, Etikett, Form, Detalj och Verktygstips.](/tableau/current/sv-se/pro/desktop/sv-se/Img/build_manual_shelves_marks2.png)

Många egenskaper kan ha flera fält.Du kan till exempel lägga till flera fält för Etikett, Detalj, Verktygstips och Färg.Storlek och Form kan bara ha ett fält i taget.Se [Referenser för markeringars egenskaper](https://help.tableau.com/current/pro/desktop/sv-se/viewparts_marks_markproperties.htm).

### Ångra ditt arbete

Tableau är extremt flexibelt och mycket förlåtande.När du skapar en vy och märker att du inte får svar på din fråga, kan du alltid ångra dig och återgå till en tidigare punkt i förklaringen.

- Om du vill ångra eller göra om något kan du klicka på Ångra ![En pil som pekar åt vänster.](/tableau/current/sv-se/pro/desktop/sv-se/Img/undo.png) eller Gör om ![Ikonen för att göra om.](/tableau/current/sv-se/pro/desktop/sv-se/Img/redo.png) i verktygsfältet.

Du kan ångra dig hela vägen tillbaka till senaste gången du öppnade arbetsboken.Du kan ångra och göra om hur många gånger som helst.

### Skapa och redigera vyer på webben

Det finns många sätt att utforska data i Tableau.För instruktioner om hur du skapar specifika diagramtyper på webben kan du se [Redigera Tableau-vyer på webben](https://help.tableau.com/current/pro/desktop/sv-se/web_author_build_view.htm). För fler tillgängliga funktioner som hjälper dig att skapa en visualisering i Tableau kan du även se [Skapa och utforska datavyer](https://help.tableau.com/current/pro/desktop/sv-se/building_overview.htm).

## Steg 5: Presentera ditt arbete

Det finns flera olika sätt att berätta en historia eller övertyga andra med de datainsikter du har hittat i dina vyer.

### Formatera ditt arbete

Du kan formatera nästan allt i en arbetsbok, inklusive delar av en vy samt arbetsbokens teckensnitt och graflinjer.

- [Läs om bästa praxis för visualiseringar](https://help.tableau.com/current/pro/desktop/sv-se/visual_best_practices.htm)
- [Formatera delar av en vy](https://help.tableau.com/current/pro/desktop/sv-se/formatting_specific.htm)
- [Skapa anpassade färgpaletter](https://help.tableau.com/current/pro/desktop/sv-se/formatting_create_custom_colors.htm)
- [Formatera text och nummer](https://help.tableau.com/current/pro/desktop/sv-se/formatting_specific.htm)
- [Formatera på arbetsboksnivå](https://help.tableau.com/current/pro/desktop/sv-se/formatting_workbook.htm)

### Instrumentpaneler

En **instrumentpanel** är en samling med flera arbetsblad och stödjande information som visas på samma ställe vilket låter dig jämföra och övervaka olika data samtidigt.

Klicka på ikonen Ny instrumentpanel längst ned i arbetsboken för att öppna ett nytt instrumentpanelsblad och börja skapa en instrumentpanel:

![Ikonen för ny instrumentpanel.](/tableau/current/sv-se/pro/desktop/sv-se/Img/web_author_new_dashboard_icon.png)

Instrumentpanelen visas till vänster och listar bladen i arbetsboken.Du kan lägga till en eller flera vyer till en instrumentpanel, lägga till objekt som webbsidor, tomt utrymme och layoutbehållare eller interaktivitet för att associera olika vyer på ditt blad.

![En Tableau Cloud-instrumentpanel med tre visualiseringar.](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_dashboard.png)

- [Läs mer om instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/dashboards.htm)
- [Läs om tips och tricks från experterna på instrumentpaneler](https://www.tableau.com/sv-se/about/blog/2017/10/7-tips-and-tricks-dashboard-experts-76821)

### Berättelser

En **berättelse** är ett blad som innehåller en sekvens med arbetsblad och instrumentpaneler som samverkar för att förmedla information.Du kan använda berättelser för att skapa ett övertygande fall genom att visa hur fakta hänger ihop och hur beslut skapar berättelser för att framföra en databerättelse, erbjuda sammanhang, visa hur beslut relaterar till resultat eller skapa övertygande argument med dina data.

[Skapa en berättelse](https://help.tableau.com/current/pro/desktop/sv-se/story_create.htm) eller [läs mer om berättelser](https://help.tableau.com/current/pro/desktop/sv-se/stories.htm).

![En Tableau-berättelse.](/tableau/current/sv-se/pro/desktop/sv-se/Img/story_intro.png)

## Steg 6: Spara ditt arbete

Välj **Arkiv > Spara som** för att när som helst spara arbetsboken.Arbetsboken sparas i katalogen den skapades i.

Du kan även spara din datakälla för att skapa en annan arbetsbok senare. Alternativt kan du göra det möjligt för medlemmar i teamet att använda denna data för sin egen analys.

Du kan spara en datakälla genom att hovra över datakällans namn på fliken Data, i arbetsytan, till en pil visas.Välj pilen och sedan **Spara**.

![En meny med alternativ för att redigera, uppdatera, byta namn på, stänga och spara din datakälla.](/tableau/current/sv-se/pro/desktop/sv-se/Img/online_datasource_save.png)

**Obs!** När du sparar en datakälla på webben visas den som en publicerad datakälla i fönstret **Anslut till data** samt i avsnittet **Datakällor**.

Välj **Arkiv > Stäng** för att stänga arbetsytan när du är klar.

## Steg 7: Samarbeta och dela resultaten

Det finns ett antal sätt att dela ditt arbete och vara aktuell.

### Samarbeta

Andra som är Creator eller Explorer inom organisationen kan redigera eller uppdatera dina arbetsböcker och vyer om de har fått åtkomst till projektet där arbetsboken finns.Åtkomsten kontrolleras av platsadministratören som kan ställa in projektbehörigheter, flytta innehåll mellan projekt och ändra en användares roll.Om du har sparat datakällan kan dessa användare ansluta till dina data och använda dem för att skapa nya arbetsböcker.

### Dela vyer och insikter

Varje vy eller arbetsbok som har sparats på din plats kan delas via länkar i e-post och andra applikationer. Alternativt kan de bäddas in direkt på webbsidor, wikis och webbapplikationer.

För att se en vy måste användare ha åtkomstbehörighet till den i Tableau Server eller Tableau Cloud.

Lär dig att:

- [Dela webbvyer](https://help.tableau.com/current/pro/desktop/sv-se/shareworkbooks.htm) (länk till en vy eller bädda in en vy).
- [Prenumerera på vyer](https://help.tableau.com/current/pro/desktop/sv-se/subscribe_user.htm) för att med jämna mellanrum få en ögonblicksbild av den via e-post.
- Skapa [](https://help.tableau.com/current/pro/desktop/sv-se/data_alerts.htm)[datadrivna aviseringar](https://help.tableau.com/current/pro/desktop/sv-se/data_alerts.htm) för att få e-postmeddelanden när data når viktiga gränsvärden.
- [](https://help.tableau.com/current/pro/desktop/sv-se/comment.htm)[Kommentera på vyer](https://help.tableau.com/current/pro/desktop/sv-se/comment.htm) för att dela en konversation med andra användare.
- [Bädda in vyer och instrumentpaneler](https://help.tableau.com/current/pro/desktop/sv-se/embed_landing.htm) på webbsidor.
- [Ladda ner vyer eller arbetsböcker](https://help.tableau.com/current/pro/desktop/sv-se/export.htm).