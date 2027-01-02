---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c945c5f20b1f00578f1185946f0b761f44e068a2d7e431adc6dda441fa700845
title: Hantera webbinnehåll
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/qs_content_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/qs_content_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b41f088cbaaa9797df1838d638c31412c99b24de5bdc945c9ff153127aa7631
description: Manage web content by editing descriptions and moving or renaming items.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Hantera webbinnehåll

Använd alternativen som beskrivs i detta ämne för att redigera objektbeskrivningar eller för att utföra åtgärder som att flytta eller byta namn på objekt på din Tableau-webbplats. Alternativen som finns tillgängliga för dig baseras på din webbplatsroll och dina behörigheter.

**Obs!** Om Tableau Catalog är aktiverad på webbplatsen kan du lägga till beskrivningar till fält på en publicerad sida för datakälla. Du kan även få åtkomst till externa resurser (databaser och tabeller). Vissa av alternativen för externa resurser skiljer sig från alternativen för Tableau-innehåll (projekt, arbetsböcker, vyer, datakällor, dataroller och flöden).

Tableau Catalogue finns tillgänglig i Data Management för Tableau Server och Tableau Cloud. Mer information finns i ”Om Tableau Catalog” i hjälpen för [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_catalog_overview.htm) eller [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).

## Åtkomstalternativ

Högst upp på sidan för varje objekt visas namnet på objektet och ägaren eller kontakten. Vissa sidor kan visa ytterligare information, till exempel en beskrivning av objektet eller datumet då objektet senast ändrades.

![Innehållsalternativ](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_menus.png)

Du kan använda ikonerna bredvid objektnamnet för att:

- **A** – Lägga till objektet i dina [favoriter](https://help.tableau.com/current/pro/desktop/sv-se/favorites.htm).
- **B** – Visa information om objektet.
- **C** – [Utföra åtgärder](#ContentActions) på objektet.

## Lägg till eller redigera beskrivningar

Beskrivningar gör det lättare för alla i din organisation att hitta rätt objekt. Om du äger ett objekt eller har rätt behörigheter kan du redigera objektets beskrivning.

### Beskriv projekt, arbetsböcker och datakällor

1. Välj Utforska i navigeringsfönstret.
2. Gå till projektet, arbetsboken eller datakällan du vill beskriva.
3. Klicka på informationsikonen ![i-ikon](/tableau/current/sv-se/pro/desktop/sv-se/Img/i_icon.png).
4. Till höger om Om, klicka på Redigera.
5. Ange en beskrivning i fältet Om. Det går att formatera texten i ett meddelande med fetstil, understrykning och kursiv stil samt inkludera en länk eller en bild. För att se textformateringstips klickar du på Visa formateringstips under textrutan.
6. Klicka på Spara.

![Projektbeskrivning](/tableau/current/sv-se/pro/desktop/sv-se/Img/description_project.png)

Från och med Tableau Cloud från juni 2024 kan du få generativ AI att skapa utkast till arbetsboks- och datakällsbeskrivningar åt dig om både Tableau Catalog och AI i Tableau är aktiverade. Mer information finns i [Använda AI för att skapa utkast till arbetsboks-, datakälls- och tabellbeskrivningar](#gen-ai-description).

### Beskriv mätvärden, dataroller, Fråga data-linser och samlingar

1. Välj Utforska i navigeringsfönstret.
2. Gå till det innehåll du vill beskriva.
3. För mätvärden och dataroller för du muspekaren över rubriken Beskrivning och klickar någonstans på den grå bakgrunden som visas. (Den gamla funktionen Mätvärden fasade ut i februari 2024 för Tableau Cloud och i Tableau Server version 2024.2. Mer information finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm).)
    
    ![Beskrivning av mätvärden](/tableau/current/sv-se/pro/desktop/sv-se/Img/description_metric.png)
    
    För linser och samlingar för du muspekaren över beskrivningstexten och klickar någonstans på den grå bakgrunden som visas.
    
    ![Beskrivning av samling](/tableau/current/sv-se/pro/desktop/sv-se/Img/collections_description.png)
4. Ange en beskrivning och klicka sedan på Spara.

### Beskriv flöden

1. Välj Utforska i navigeringsfönstret.
2. Välj Alla flöden i listrutan.
3. Markera flödet du vill beskriva i kolumnen Namn.
4. På fliken Översikt klickar du på redigeringsikonen bredvid Beskrivning.
5. Ange en beskrivning. Det går att formatera texten i ett meddelande med fetstil, understrykning och kursiv stil samt inkludera en länk eller en bild. För att se textformateringstips klickar du på Visa formateringstips under textrutan.
6. Klicka på Spara.

![Beskrivning av flöde](/tableau/current/sv-se/pro/desktop/sv-se/Img/description_flow.png)

### Beskriv databaser och tabeller (tillgängliga om Tableau Catalog är aktiverad)

1. Välj Externa resurser i navigeringsfönstret.
2. Välj Databaser och filer eller Tabeller och objekt.
3. Markera den resurs du vill beskriva i kolumnen Namn.
4. Från listrutan Åtgärden (…) till höger om resursen namn och välj Redigera beskrivning.
    
    ![Hur du öppnar dialogrutan Redigera beskrivning](/tableau/current/sv-se/pro/desktop/sv-se/Img/description_database.png)
5. I dialogrutan Redigera beskrivning anger du en beskrivning. Formatera texten med fet, understruken eller kursiv stil och inkludera en länk eller en bild. För att se tips om textformatering klickar du på Formateringsguide under textrutan.
6. Klicka på Spara. Det kan dröja lite innan du ser ändringen.

Från och med Tableau Cloud från juni 2024 kan du få generativ AI att skapa utkast till tabellbeskrivningar åt dig om både Tableau Catalog och AI i Tableau är aktiverade. Mer information finns i [Använda AI för att skapa utkast till arbetsboks-, datakälls- och tabellbeskrivningar](#gen-ai-description).

### Beskriv tabellkolumner (tillgängliga om Tableau Catalog är aktiverad)

1. Välj Externa resurser i navigeringsfönstret.
2. Välj Databaser och filer eller Tabeller och objekt.
3. Välj namnet på resursen med kolumnen du vill beskriva från listan.
4. Välj kolumnens namn på tabellsidan under Kolumner.
5. I dialogrutan Kolumninformation väljer du redigeringsikonen till höger om Beskrivning.
    
    ![Hur du öppnar dialogrutan Kolumnbeskrivning](/tableau/current/sv-se/pro/desktop/sv-se/Img/cat_col_description.png)
6. Ange en beskrivning i fältet Beskrivning. Det går att formatera texten i ett meddelande med fetstil, understrykning och kursiv stil samt inkludera en länk eller en bild. För att se tips om textformatering klickar du på Formateringsguide under textrutan.
7. Klicka på Spara.

När du lägger till beskrivningen kan det dröja lite innan du ser ändringen. När beskrivningen har tillämpats kan du se den i kolumnen Beskrivning på sidan Tabell på fliken Ursprung.

### Beskriv fält i en publicerad datakälla (tillgänglig om Tableau Catalog är aktiverad)

1. Välj Utforska i navigeringsfönstret.
2. Välj Alla datakällor i listrutan.
3. Klicka på datakällans namn för att öppna sidan Datakälla.
4. Välj det fält du vill beskriva på fliken Ursprung.
5. I dialogrutan Fältinformation väljer du redigeringsikonen till höger om Beskrivning.
6. Ange en beskrivning i fältet Beskrivning. Det går att formatera texten i ett meddelande med fetstil, understrykning och kursiv stil samt inkludera en länk eller en bild. För att se tips om textformatering klickar du på Formateringsguide under textrutan.
7. Klicka på Spara.

![Ett exempel på hur du anger en fältbeskrivning](/tableau/current/sv-se/pro/desktop/sv-se/Img/dm_writable_descrip_col.png)

När du lägger till beskrivningen kan det dröja lite innan du ser ändringen. När beskrivningen har tillämpats kan du se den i kolumnen Beskrivning på sidan Datakälla på fliken Ursprung. När du skapar en visualisering kan du se beskrivningen på fliken Data genom att föra muspekaren över fältnamnet.

### Hur fältbeskrivningar ärvs (om Tableau Catalog är aktiverad)

När en beskrivning finns uppströms från ett fält som inte har någon lokal beskrivning ärver fältet närmaste uppströmsbeskrivning. Det visas även information om varifrån beskrivningen ärvs.

Vid webbredigering på Tableau Server eller Tableau Cloud visas alltid ärvda beskrivningar. I Tableau Desktop visas bara ärvda beskrivningar när du är ansluten till Tableau Server eller Tableau Cloud.

Obs! Ärvda beskrivningar visas inte när du använder virtuella anslutningar i Tableau Desktop eller i webbredigering.

![Ett exempel på beskrivningsarv i Tableau Desktop och webbredigering](/tableau/current/sv-se/pro/desktop/sv-se/Img/dm_descrip_inherit_webauthoring.png)

På Tableau Server och Tableau Cloud visas även ärvda beskrivningar på ursprungssidor och i rutan Datainformation.

![Exempel på beskrivningsarv på ursprungssidor](/tableau/current/sv-se/pro/desktop/sv-se/Img/dm_descrip_inherit_lineage.png)

![Ett exempel på beskrivningsarv i rutan Datainformation](/tableau/current/sv-se/pro/desktop/sv-se/Img/dm_descrip_inherit.png)

Ärvda beskrivningar har följande varningar. De:

- Visas inte för beräknade fält.
- Stöds inte om datakällan eller arbetsboken har fler än 500 fält.
- Stöds inte om datakällan eller arbetsboken är så stor att tidsgränsen för arvsfrågan går ut.

### Använda AI för att skapa utkast till arbetsboks-, datakälls- och tabellbeskrivningar

Från och med Tableau Cloud från juni 2024 kan du få generativ AI att skapa utkast till arbetsböcker, datakällor och tabellbeskrivningar åt dig om både Tableau Catalog och AI i Tableau är aktiverade. Den här funktionen är endast tillgänglig i Tableau Cloud. Mer information om hur du aktiverar AI i Tableau finns i [Aktivera AI i Tableau för en plats](https://help.tableau.com/current/online/sv-se/setup_tabAI_site_setting.htm) i produkthjälpen för Tableau Cloud.

**Obs!** Den här funktionen använder generativ AI, som bygger på Einstein Förtroendelager. Dina data skyddas tack vare data- och integritetskontroller som är omärkbart integrerade i användarupplevelsen. Mer information finns i [Einstein Förtroendelager](https://help.tableau.com/current/tableau/sv-se/tableau_gai_einstein_trust_layer.htm).

**Skapa ett utkast till en arbetsboks- eller datakällsbeskrivning med hjälp av AI**

1. Välj menyn Åtgärder (…) för tillgången och sedan Redigera beskrivning ….
2. I dialogrutan Redigera beskrivning använder du knappen Utkast med AI för att generera ett förslag baserat på metadata, som fältnamn. Klicka på knappen Utkast med AI fler än en gång för att se alternativa förslag.
3. Justera utkastet om det behövs. Du kan ändra texten eller formatera den med fet, understruken eller kursiv stil. Du kan också inkludera en länk eller en bild. För att se tips om textformatering väljer du Formateringsguide under textrutan.
4. Välj Spara.

![Redigera beskrivningsdialogrutan med knappen Utkast med Einstein](/tableau/current/sv-se/pro/desktop/sv-se/Img/catalog-description-draft-with-genai.png)

**Skapa ett utkast till en tabellbeskrivning med hjälp av AI**

1. Välj Externa resurser i navigeringsrutan.
2. Välj Databaser och filer eller Tabeller och objekt.
3. Välj den tabell du vill beskriva i kolumnen Namn.
4. På listrutemenyn Åtgärder (…) till höger om tabellnamnet väljer du Redigera beskrivning.
5. Välj knappen Skriv ett utkast med AI för att generera ett förslag baserat på metadata, som tabell- och kolumnnamn. Klicka på knappen Utkast med AI fler än en gång för att se alternativa förslag.
6. Justera utkastet om det behövs. Formatera texten med fet, understruken eller kursiv stil, och inkludera en länk eller en bild. För att se tips om textformatering klickar du på Formateringsguide under textrutan.
7. Klicka på Spara.

## Få tillgång till ditt innehåll

Om du vill se det innehåll du äger klickar du på din profilbild eller på dina initialer högst upp på sidan och klickar sedan på Mitt innehåll.

![Dina alternativ](/tableau/current/sv-se/pro/desktop/sv-se/Img/useracct_menus_content.png)

Sidan Ditt innehåll visar din användarinformation och det innehåll som du äger. Från den här sidan kan du även komma åt dina aviseringar, prenumerationer och kontoinställningar. Mer information finns i [Hantera kontoinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm).

![Sidan Ditt innehåll](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_mypage.png)

För de vyer du äger kan du se vilka användare som har tittat på en viss vy genom att välja **Vem har sett den här vyn?**

![Bild av Vem har sett den här vyn? markerad i åtgärdsmenyn](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_actions_who.png)

## Utför åtgärder

Klicka på kryssrutorna för att markera objekt och klicka sedan på listrutan Åtgärder för åtkomst till kommandon som är tillgängliga för dessa objekt.

Om du inte har behörighet att utföra en åtgärd på det markerade objektet kommer åtgärden att inaktiveras. Om du markerar flera objekt och inte har behörighet att utföra en åtgärd på ett av de markerade objekten får du ett fel när du försöker utföra åtgärden på det objektet.

![Menyn Åtgärder](/tableau/current/sv-se/pro/desktop/sv-se/Img/navigate_select_content.png)

**Obs!** Olika typer av objekt har olika åtgärder tillgängliga. Om du väljer mer än en typ, till exempel en arbetsbok och en datakälla, begränsas de åtgärder du ser till de som är gemensamma för typerna.

Öppna åtgärdsmenyn för objekt du för närvarande har öppet genom att klicka på ... högst upp på sidan. Den här åtgärdsmenyn är inaktiverad om du har markerat kryssrutor för andra objekt på sidan. Istället använder du åtgärdsmenyn som visas ovan för att ändra markerade objekt.

![Åtkomst till åtgärd för innehåll som för närvarande är öppet](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_wkbk_actions.png)

Öppna åtgärdsmenyn från det nedre högra hörnet av en miniatyrbild i rutnätsvyn.

![Åtkomst till åtgärder från miniatyrbild](/tableau/current/sv-se/pro/desktop/sv-se/Img/actions_content_ellipse_thumb.png)

Öppna menyn Åtgärder till höger om objektets namn i listvyn.

![Åtkomst till åtgärder från miniatyrbild](/tableau/current/sv-se/pro/desktop/sv-se/Img/actions_content_ellipse_list.png)

### Ta bort innehåll

Om du vill ta bort innehåll måste du uppfylla något av följande kriterier:

- Ha en webbplatsroll som Explorer (kan publicera) eller Creator OCH har funktionen Ta bort för innehållet
- Vara innehållsägaren
- Om objektet är i ett projekt och inte i ett personligt utrymme: vara projektägare eller projektledare där innehållet finns.

Mer information om hur behörigheter och webbplatsroller samverkar finns i [Gällande behörigheter](https://help.tableau.com/current/server/sv-se/permission_effective.htm).

> [!TIP]
> 
> **Tips:** Var försiktig när du tar bort innehåll från din webbplats. Att ta bort är en permanent åtgärd för alla typer av innehåll förutom vyer.

Så här tar du bort innehåll:

1. Välj Utforska i navigeringsfönstret.
2. Gå till det innehåll du vill ta bort.
3. Från listrutan Åtgärder (…), välj Ta bort.

Vissa områden på din webbplats, som samlingar, rekommendationer och externa resurser, tillhandahåller länkar eller referenser till objekt. Dessa länkar eller referenser påverkar inte själva objekten. Du kan ta bort ett objekt från en samling eller dölja en rekommendation utan att du behöver oroa dig över att ta bort det ursprungliga objektet.

#### Konsekvenser av att ta bort innehåll

<table class="table--plain"><colgroup><col style="width: 33%;"><col></colgroup><thead><tr><th>Typ av innehåll</th><th>Konsekvens</th></tr></thead><tbody><tr><td>Arbetsböcker, mätvärden, flöden och dataroller</td><td>Innehållet tas bort permanent. Du kan inte ångra den här åtgärden.</td></tr><tr><td>Vyer</td><td>Vyn tas bort från webbplatsen, men den är fortfarande tillgänglig om du redigerar eller laddar ner arbetsboken. Effekten är densamma som om vyn hade varit dold när den publicerades. Mer information finns i <a href="https://help.tableau.com/current/pro/desktop/sv-se/publish_workbooks_howto.htm#show-hide" class="xref">Visa eller dölja blad</a>.</td></tr><tr><td>Projekt</td><td><p>Projektet, och även allt Tableau-innehåll i det, tas bort permanent.</p><p>Externa resurser flyttas till <span class="uicontrol">Standardprojektet för externa resurser</span>. (I Tableau Server 2022.3 och tidigare är externa resurser irrelevanta eftersom de inte kan finnas i en mapp till att börja med.)</p></td></tr><tr><td>Samlingar</td><td>Samlingen tas bort permanent, men de objekt som läggs till i samlingen yas inte bort.</td></tr></tbody></table>