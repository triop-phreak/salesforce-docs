---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99447cd4c5a42d166ade9329b877cb321b0ecd9d127cdde035b9abb1d68cbdb3
title: Ta en rundtur på din Tableau-plats
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/navigating.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/navigating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eafc17db76a56a40cbad38141d0374242a47320a588dbde4000f8f4e3c1f926b
description: Tour your Tableau site to find projects, workbooks, views, and data sources.
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Ta en rundtur på din Tableau-plats

När du loggar in på Tableau Server eller Tableau Cloud ser den första sidan likadan ut som följande exempel.

![Startsida](/tableau/current/sv-se/pro/desktop/sv-se/Img/home_overview_262.4.png)

- **A** – [Platsväljare](#Identify) (om du har tillgång till mer än en plats)
- **B** - Hem
- **C** - Navigeringsmeny
- **D** - Anmälningar
- **E** – [Ditt innehåll och dina kontoinställningar](https://help.tableau.com/current/pro/desktop/sv-se/useracct.htm)

Du kan se ytterligare funktioner om din plats är licensierad för Data Management, som inkluderar Tableau Catalog, Tableau Prep Conductor och andra funktioner för datahantering. När Tableau Catalog är aktiverad kan du se en sida med externa tillgångar, visa dataursprungsinformation och mycket mer. Du kan också se virtuella anslutningar listade som en annan Tableau-innehållstyp. Mer information finns i Använda Datahantering i hjälpen för [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_overview.htm) eller [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_overview.htm).

Från startsidan och sidan Utforska kan du även ladda upp arbetsböcker direkt till Tableau-platsen. Från och med Tableau Cloud version 2026.2.4 kan du även ladda upp flöden. Mer information finns i [Ladda upp arbetsböcker till en Tableau-plats](https://help.tableau.com/current/pro/desktop/sv-se/upload.htm) eller [Hantera ett flöde](https://help.tableau.com/current/online/sv-se/prep_conductor_manage_flow.htm).

## Bläddra och hitta innehåll

Om du vill se allt innehåll som du har tillgång till på din Tableau-plats klickar du på Utforskai navigeringsmenyn. Din platsroll och dina behörigheter avgör vilket innehåll du kan se och vilka alternativ som är tillgängliga.

![Utforska-sidan](/tableau/current/sv-se/pro/desktop/sv-se/Img/navigate_site.png)

- **A** - Innehållstypmeny
- **B** - [Snabbsökning](https://help.tableau.com/current/pro/desktop/sv-se/search.htm#Quick)
- **C** - Filtrera resultaten

Som standard visar Utforska projekt på toppnivå. Om du vill se andra typer av innehåll väljer du dem i rullgardinsmenyn för innehållstyp.

![Utforska innehållstypmenyn](/tableau/current/sv-se/pro/desktop/sv-se/Img/explore_content_type.png)

### Projekt

Projekt ger ett sätt att organisera innehållet på din plats. Projekt på toppnivå kan innehålla andra (inkapslade) projekt, vilket bildar en hierarki som du navigerar genom i likhet med filsystemet på din dator.

När du öppnar ett projekt ser du allt innehåll som projektet innehåller på en enda sida, inklusive eventuella inkapslade projekt.

![Projektsida](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_project.png)

Om du bara vill se specifika innehållstyper i ett projekt klickar du på rullgardinsmenyn Innehållstyp och väljer de innehållstyper du vill se. Du kan välja alternativet Visa arbetsböcker som vyer för att se alla enskilda vyer och anpassade vyer i en arbetsbok som visas på projektsidan.

![Projektets innehållstypmeny](/tableau/current/sv-se/pro/desktop/sv-se/Img/content_type.png)

### Arbetsböcker

En arbetsbokssida visar vyerna som ingår i arbetsboken, datakällorna som används av arbetsboken, mätvärden skapade från vyerna i arbetsboken, anpassade vyer, användarprenumerationer på antingen arbetsboken eller individuella vyer, ursprungsdata (om Tableau Catalog är aktiverat) samt användningsstatistik.

![Arbetsbokssida](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_wkbks.png)

Mer information om hur du skapar arbetsböcker finns i [Creator: Kom igång med webbredigering](https://help.tableau.com/current/pro/desktop/sv-se/getstarted_web_authoring.htm).

### Vyer

En vysida visar alternativ för interaktion med vyn, inklusive delning, prenumeration och redigering. De tillgängliga alternativen i verktygsfältet varierar beroende på platsens konfiguration och dina behörigheter.

![Visa sida](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_view.png)

När en arbetsbok publiceras från Tableau Desktop med alternativet Visa arbetsblad som flikar markerat, kan du se varje arbetsblad genom att klicka på flikarna under vyens verktygsfält.

![Ett Tableau Cloud-verktygsfält med navigeringsalternativen Översikt, Produkt, Kunder, Frakt, Prestanda, Provisionsmodell, Orderinformation, Prognos och Vad händer om-prognos. Menyraden har även knappar för att redigera data och visa originaldata.](/tableau/current/sv-se/pro/desktop/sv-se/Img/nav_tab_view1.png)

Mer information om hur man arbetar med vyer finns i [Vad kan jag göra med en Tableau-webbvy?](https://help.tableau.com/current/pro/desktop/sv-se/viewer_tut.htm).

### Mätvärden

En mätvärdessida visar det aktuella mätvärdet, den tidpunkt då mätvärdet senast uppdaterades och information om mätvärdet, till exempel ägare, beskrivning och definition. Om mätvärdet har en datumdimension som en del av sin definition visas en tidslinje som visar historiska värden för mätvärdet.

![Mätvärdessida](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_metric.png)

Du hittar mer information om mätvärden i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/pro/desktop/sv-se/metrics_create.htm).

**Utfasning av gammal mätvärdesfunktion**

Tableaus gamla funktion Mätvärden togs bort i Tableau Cloud i februari 2024 och i Tableau Server version 2024.2. I oktober 2023 fasade Tableau ut möjligheten att bädda in gamla mätvärden i Tableau Cloud och i Tableau Server version 2023.3. Med Tableau Pulse har vi utvecklat en förbättrad upplevelse i vilken du kan spåra mätvärden och ställa frågor om data. Mer information finns i [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm). Där kan du lära dig mer om den nya upplevelsen och [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm) för den utfasade funktionen.

### Datakällor

Sidan Datakälla visar anslutningar till databaser eller filbaserade data liksom arbetsböcker som är anslutna till datakällan. Om datakällan är ett utdrag visas schemalagda uppdateringar av utdraget.

Du kan använda Fråga data för att undersöka dina data direkt från sidan Datakälla. Skriv en fråga och få omedelbart en visualisering som svar. Mer information finns i [Skapa vyer automatiskt med Fråga data](https://help.tableau.com/current/pro/desktop/sv-se/ask_data.htm).

![Sidan Datakälla](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_dspage.png)

När du visar en lista över datakällor väljer du Anslutningari menyn Visa för att se anslutnings- och autentiseringsinformation.

![Menyalternativ för datakälla](/tableau/current/sv-se/pro/desktop/sv-se/Img/contentanal_ds_show.png)

### Fråga data-linser

En Fråga data-lins tillhandahåller en utvald delmängd av data från en datakälla, vilket gör det enklare för dig att hitta relevanta svar på dina frågor. Mer information finns i [Skapa linser som fokuserar på Fråga data för specifika målgrupper](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_lenses.htm#ask_data_lenses.htm).

![Fråga data-linssidan](/tableau/current/sv-se/pro/desktop/sv-se/Img/ask_data_lens_page.png)

### Dataroller

En datarollsida visar anpassade dataroller som publicerats på din plats eller server. Du kan skapa anpassade dataroller Tableau Prep Builder genom att använda fältvärdena i datauppsättningen och publicera dem till Tableau Server eller Tableau Cloud för att dela dem med andra. Du kan använda dataroller för att validera fältvärden när du rensar dina data.

![En tabell som visar datarollvärden, ett sökfält och en ofullständig lista med namn.](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_data_role.png)

Mer information om hur du skapar och använder dataroller för att rensa data finns i [Använd dataroller för att validera dina data](https://help.tableau.com/current/prep/sv-se/prep_validate_data.htm) i onlinehjälpen för Tableau Prep.

### Flöden

Flödessidan låter dig visa, redigera, övervaka och underhålla ditt flöde och köra det på begäran. Om du har en Data Management\-licens med Tableau Prep Conductor aktiverat kan du schemalägga ditt flöde för att köra eller ställa in länkade uppgifter för att köra flera flöden efter varandra.

![Flödessida](/tableau/current/sv-se/pro/desktop/sv-se/Img/mycontent_flow.png)

För mer information om hur du arbetar med flöden, se [Håll flödesdata uppdaterade](https://help.tableau.com/current/prep/sv-se/prep_conductor_overview.htm) i Tableau Prep-hjälpen.

### Virtuella anslutningar

Virtuella anslutningar skapar en central åtkomstpunkt till data. Du kan använda en virtuell anslutning för att skapa en datakälla, en arbetsbok eller ett flöde. Du kan lita på att data är aktuella eftersom extraktuppdateringsschemat redan har angetts. Och du kan dela innehåll fritt, eftersom du vet att du inte riskerar säkerheten då datapolicyer som tillämpar säkerhet på radnivå alltid tillämpas. Mer information finns i Använda en virtuell anslutning i [Tableau Cloud](https://help.tableau.com/current/online/sv-se/dm_vconn_use.htm)\- eller [Tableau Server](https://help.tableau.com/current/server/sv-se/dm_vconn_use.htm)\-hjälpen.

![Välja en virtuell anslutning vid anslutning till data](/tableau/current/sv-se/pro/desktop/sv-se/Img/dm_vconn_content_type_tour.png)

## Snabb åtkomst till viktigt innehåll

Förutom att bläddra bland innehåll i projekt, dra nytta av följande områden på din plats för att hålla reda på de objekt som är viktiga för dig:

- Personlig yta - en privat plats där Explorers och Creators kan spara eller redigera arbete. Mer information finns i [Skapa och redigera privat innehåll i Personligt utrymme](https://help.tableau.com/current/pro/desktop/sv-se/personal_space.htm).
- Favoriter - Lägg till alla typer av innehåll i dina favoriter.
- Senaste - Visa de vyer, mätvärden och flöden som du senast har öppnat.
- Delat med mig - Hitta objekt som andra användare har skickat till dig.
- Samlingar - Skapa din egen samling av relaterade objekt, eller få tillgång till samlingar gjorda av andra användare. Mer information finns i [Organisera objekt i en samling](https://help.tableau.com/current/pro/desktop/sv-se/collections.htm).

## Visa innehåll som lista eller rutnät

Du kan visa innehåll som en lista eller som ett rutnät av miniatyrbilder genom att klicka på ikonerna Visa som.

Här är listvyn:

![Listvy](/tableau/current/sv-se/pro/desktop/sv-se/Img/navigate_list.png)

I listvyn:

- ![Projektikon](/tableau/current/sv-se/pro/desktop/sv-se/Img/project_icon.png) indikerar ett projekt
- ![Arbetsboksikon](/tableau/current/sv-se/pro/desktop/sv-se/Img/wkbk_icon.png) indikerar en arbetsbok
- ![Vyikon](/tableau/current/sv-se/pro/desktop/sv-se/Img/view_icon.png) indikerar en vy
- ![Mätvärdesikon](/tableau/current/sv-se/pro/desktop/sv-se/Img/metrics_icon.png) indikerar ett mätvärde
- ![Fråga data-linsikon](/tableau/current/sv-se/pro/desktop/sv-se/Img/lens_icon.png) indikerar en Fråga data-lins
- ![Ikon för datakälla](/tableau/current/sv-se/pro/desktop/sv-se/Img/datasource_icon_published.png) indikerar en datakälla
- ![Ikon för dataroll](/tableau/current/sv-se/pro/desktop/sv-se/Img/data_role_icon.png) indikerar en dataroll
- ![Flödesikon](/tableau/current/sv-se/pro/desktop/sv-se/Img/flow_icon.png) indikerar ett flöde
- ![Ikon för virtuell anslutning](/tableau/current/sv-se/pro/desktop/sv-se/Img/vconn_icon.png) indikerar en virtuell anslutning

Och här är rutnätsvyn:

![Miniatyrbildsvy](/tableau/current/sv-se/pro/desktop/sv-se/Img/navigate_thumbnail.png)

I rutnätsvyn kan du föra muspekaren över miniatyrbilder för att se detaljer om innehållet.

![Verktygstips för en vy](/tableau/current/sv-se/pro/desktop/sv-se/Img/content_tooltip.png)

## Sortera innehåll

Om du vill sortera objekt klickar du på rullgardinsmenyn Sortera efter. Du kan sortera efter egenskaper som namn, ägare, antal visningar och skapandedatum.

Det här exemplet visar sorteringsalternativen för antal sidvisningar.

![Välja sorteringsalternativ](/tableau/current/sv-se/pro/desktop/sv-se/Img/nav_sort.png)

Du kan också sortera en lista genom att klicka på kolumnrubriken. En pil anger ordningen: stigande (uppåtpil) eller fallande (nedåtpil).

![Klicka på rubriken för att sortera](/tableau/current/sv-se/pro/desktop/sv-se/Img/navigate_list_sort.png)

## Identifiera och navigera platser

Varje plats på Tableau Server och Tableau Cloud har ett namn och ett ID.

På Tableau Server heter den platsen Standard om det bara finns en plats. När du är inloggad på standardplatsen ser webbläsarens webbadress ut ungefär så här:

https://server-name/#/home

Om du har åtkomst till flera platser väljer du en när du loggar.

På Tableau Cloud eller en instans av Tableau Server som kör flera platser innehåller webbläsarens URL #/site/ följt av plats-ID:t. Om webbadressen inte innehåller /platsär du inloggad på standardplatsen.

Följande URL visar en lokal Tableau Server-plats vars plats-ID är ekonomi:

**https://localhost/#/site/finance/home**

När du är inloggad kan du navigera till en annan plats genom att välja den i platsväljaren. Om du bara har tillgång till en plats kommer du inte att se platsväljaren.

![Platsmeny](/tableau/current/sv-se/pro/desktop/sv-se/Img/ms_sitemenu2.png)

## Tableau Pulse

Tableau Pulse är tillgängligt för Tableau Cloud och hjälper dig att hålla dig uppdaterad med data genom att ge insikter om mätvärden. Du kan följa mätvärden för att få en sammanfattning med ändringar av data via e-post eller Slack, och du kan besöka en sida med detaljer om ett mätvärde på Tableau Cloud för att ställa frågor och lära dig mer om data.

![Mätvärdesöversikt i Pulse](/tableau/current/sv-se/pro/desktop/sv-se/Img/pulse_metric_details.png)

Mätvärden i Tableau Pulse är baserade på datakällor som publicerats på din Tableau-plats, men Tableau Pulse-mätvärden är separata från det andra innehållet på platsen och visas inte i projekt under Utforska. Du öppnar Tableau Pulse genom att gå till navigeringsmenyn och välja Pulse. Mer information finns i [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm).

![Ingångspunkt för Pulse i platsnavigeringen](/tableau/current/sv-se/pro/desktop/sv-se/Img/pulse_nav_entry.png)