---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4ea689d5808b7e6336a8c14ea17b2e4dcea07d14164fa4fa672ff362efabf5b
title: Behörighetsfunktioner och mallar
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server-linux/permissions_capabilities.md
canonical_url: https://help.tableau.com/current/server-linux/sv-se/permissions_capabilities.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 490d752f30340bc9792218fcfd3cb82a5f9e24dec0ea8bd15b600389d2285efb
description: Understand permission capabilities and templates for assigning content access.
---
[Hoppa till huvudinnehåll](#main-content)

# Behörighetsfunktioner och mallar

Behörigheter består av funktioner - eller möjligheten att utföra en viss åtgärd på en viss del av innehållet - till exempel visa, filtrera, ladda ner eller ta bort. Varje rad i området Behörighetsregler i dialogrutan är en _behörighetsregel_. Behörighetsregler är inställningen för respektive funktion (tillåten, nekad eller ospecificerad) för gruppen eller användaren i den raden. Tillståndsregler har _mallar_ som gör det enklare att tilldela funktioner snabbt. Tillståndsregler kan också kopieras och klistras in.

**Obs!** I behörighetsdialogrutan för projekt finns det flikar för varje innehållstyp: Projekt, Arbetsböcker, Datakällor osv. När en behörighetsregel läggs till är standardvärdet för alla funktioner för alla innehållstyper ospecificerat. Du måste gå till respektive flik i tur och ordning för att tillåta eller neka funktioner för respektive innehållstyp. Detta anger mönstret för allt innehåll av den typen i projektet (som alla arbetsböcker). I behörighetsdialogrutan för ett visst innehåll finns det inga flikar, och behörighetsreglerna gäller bara för just det innehållet.

## Mallar

Mallgruppsuppsättningar med funktioner som ofta tilldelas tillsammans baserat på vanliga användarscenarier, Visa, Utforska, Publiceraoch Administrera. När du tilldelar en mall är dess inkluderade funktioner inställda på Tillåtna, medan resten förblir Ospecificerade. Mallarna är kumulativa, varför Utforska-mallen innehåller allt från Visa-mallen plus ytterligare funktioner. Allt innehåll har också en mall för **Ingen** (som anger alla funktioner som ospecificerade) och **Nekad** (som anger alla funktioner som nekade).

Mallar är avsedda att vara en startpunkt och kan justeras efter att de har applicerats. Behörigheter kan också beviljas eller nekas utan att använda någon mall alls. I båda fallen visas sedan Anpassad i mallkolumnen.

## Kopiera och klistra in behörigheter

Om det finns en behörighetsregel som måste tilldelas flera grupper eller användare kan du kopiera och klistra in från en regel till en annan. Du kan inte kopiera från eller klistra in i en regel som involverar status som projektledare.

1. Öppna åtgärdsmenyn (...) för den befintliga regeln som du vill kopiera från och välj Kopiera behörigheter. Detta är endast tillgängligt när regeln inte är i redigeringsläge.
2. Välj en befintlig regel som du vill klistra in över. Du kan också skapa en ny regel genom att klicka på + Lägg till grupp-/användarregel och välja en grupp eller användare.
3. Öppna menyn Åtgärder (…) och välj Behörigheter.

## Gällande behörigheter

Kom ihåg att en användare inte har möjlighet att utföra en åtgärd bara för att han eller hon har beviljats en kapacitet i en viss regel. Det finns platsrollstak för vad en användare kan göra (se [Behörigheter, platsroller och licenser](https://help.tableau.com/current/server-linux/sv-se/permission_license_siterole.htm)) och flera behörighetsregler kan behöva jämföras för att utvärdera de slutliga funktionerna för en viss användare (se [Gällande behörigheter](https://help.tableau.com/current/server-linux/sv-se/permission_effective.htm)).

## Behörigheter

Respektive innehållstyp har specifika funktioner:

### Projekt

Projekten har endast två funktioner och två mallar. Mer information om projektledare och hur man tilldelar dem finns i [Projektadministration](https://help.tableau.com/current/server-linux/sv-se/permissions_projects.htm#projectpermissions).

#### Visa mall

![Vyikonen.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_view_icon.png)**Visa** låter en användare se projektet. Om en användare inte har beviljats visningsfunktionen kommer projektet inte att vara synligt för denne. Att bevilja visningskapacitet för ett projekt innebär inte att en användare kan se något innehåll i projektet, bara själva projektets existens.

#### Publicera mall

![Ikonen för att spara.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_save_icon.png)**Publicera** låter en användare publicera innehåll i projektet från Tableau Desktop eller Tableau Prep Builder. Publiceringsförmågan krävs också för att flytta innehåll till projektet eller spara innehåll i projektet från webbredigering.

### Arbetsböcker

#### Visa mall

![Vyikonen.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_view_icon.png)**Visa** låter en användare se arbetsboken eller vyn. Om en användare inte har beviljats visningsfunktionen kommer arbetsboken inte att vara synlig för denne.

![Filterikonen.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_filter_icon.png)**Filter** låter en användare interagera med filter i vyn, inklusive filter för ”behåll endast” samt ”uteslut”. Användare som saknar denna funktion kommer inte att se filterkontroller i vyn.

![Ikonen för att visa kommentarer.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_viewcomments_icon.png)**Visa kommentarer** låter en användare visa de kommentarer som är associerade med vyerna i en arbetsbok.

![Ikonen för att lägga till kommentarer.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_addcomments_icon.png)**Lägg till kommentarer** låter en användare lägga till kommentarer i vyer i en arbetsbok.

![Ikonen för att ladda ner fullständiga data.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_downloadimage_icon.png)**Ladda ner bild/PDF** låter en användare ladda ner varje vy som en PNG, PDF eller PowerPoint.

![Ikonen för att ladda ner sammanfattade data.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_downloadsumdata_icon.png)Med **Ladda ned sammanfattade data** kan en användare visa aggregerade data i en vy eller i de markeringar de har valt, samt ladda ner dessa data (som en CSV-fil).

#### Utforska mallen

![Ikonen för att dela anpassade vyer.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_sharecustomized_icon.png)**Dela Anpassade** låter användare lägga till sina anpassade vyer i listan med ”Andra vyer” som visas i en arbetsbok.

- När denna funktion nekas kommer användarna inte att se alternativet ”Gör synlig för andra” när de skapar en anpassad vy. Mer information finns i [Använda anpassade vyer](https://help.tableau.com/current/pro/desktop/sv-se/customview.htm). Den här funktionen påverkar inte möjligheten att dela en anpassad vy med delningsdialogrutan eller genom att kopiera länken.

![Ikonen för att ladda ner fullständiga data.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_downloadfulldata_icon.png)**Ladda ner fullständiga data** låter en användare se underliggande data i en vy - eller i de markeringar de har valt - samt ladda ner dessa data (som en CSV-fil).

- Ladda ner fullständiga data är inte samma sak som Fullständig datafråga, vilket används av API:er för användarens räkning.

![Ikonen för webbredigering.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_webedit_icon.png)**Webbredigering** låter en användare redigera vyn i en webbläsarbaserad redigeringsmiljö.

- Det krävs en specifik kombination av funktioner för att skapa nytt innehåll i webbläsaren eller spara vyer från webbredigeringsgränssnittet. Mer information finns i [Webbändring och webbredigering](https://help.tableau.com/current/server-linux/sv-se/permissions.htm#webauthor).
- Webbredigeringsfunktionen måste också vara aktiverad för hela platsen, annars kommer inte ens användare med denna behörighet att kunna redigera webben. Se [Ange webbredigeringsåtkomst för en plats](https://help.tableau.com/current/server/sv-se/web_author_enable.htm) för mer information.

![](/tableau/current/sv-se/server-linux/sv-se/Img/perms_explain_data_icon.png)**Kör Förklara data** låter en användare köra Förklara data på markeringar i redigerings- och visningsläge.

- För att Förklara data ska visas som ett alternativ när en användare väljer en markering i en arbetsbok måste funktionen också vara aktiverad som en platsinställning. För att göra Förklara data tillgängligt i visningsläge måste funktionen också tillåtas av redigeraren inifrån en arbetsbok i Förklara data-inställningarna. Mer information finns i [Kontrollera åtkomst till Förklara data](https://help.tableau.com/current/pro/desktop/sv-se/explain_data_control_access.htm).

![Fullständig datafråga](/tableau/current/sv-se/server-linux/sv-se/Img/perms_full_data_query.png) **Full Data Query** låter ett API eller en agent komma åt underliggande data i en arbetsboksdatakälla.

- Fullständig datafråga (FDQ) är inte samma sak som Ladda ner fullständiga data. FDQ är en funktion för genomflödesbehörighet som fungerar tillsammans med API-åtkomst eller AI-åtkomst för att tillåta att ett API eller en agent frågar arbetsbokens data för användarens räkning.
- FDQ garanterar att användarfilter endast tillämpas när de är datakällsfilter, inte filter på arbetsboks- eller bladnivå. Säkerhet på radnivå med användarfilter måste ställas in som datakällsfilter.
- VizQL Data Service-interaktion med arbetsbokens data kräver behörighetsfunktioner för både FDQ och API-åtkomst.
- Om FDQ inte tillåts har Tableau Agent i instrumentpaneler endast tillgång till sammanfattningsdata och därmed begränsad möjlighet att upptäcka djupare insikter och analyser. FDQ krävs för fullständig funktionalitet i Tableau Agent.

#### Publicera mall

![Ikonen för att ladda ner en arbetsbok och spara som.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_downloadwkbksaveas_icon.png)**Ladda ner arbetsbok/Spara en kopia** låter en användare ladda ner en paketerad arbetsbok (som en TWBX-fil). Låter en användare spara (publicera) en kopia från webbredigeringsgränssnittet som en ny arbetsbok.

![Ikonen för att spara.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_save_icon.png)Med **Skriv över** kan en användare skriva över (spara) innehållet eller resursen på servern.

- När det är tillåtet kan användaren återpublicera en arbetsbok, datakälla eller ett flöde, eller spara en arbetsbok eller ett flöde i webbredigeringen, och därmed bli ägare och få tillgång till alla behörigheter. Efter den här ändringen av ägarskap bestäms den ursprungliga ägarens åtkomst till arbetsboken av dennes behörigheter, precis som för alla andra användare.

![Ikonen för API-åtkomst.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_api_access_icon.png)**API-åtkomst** låter en användare fråga arbetsbokens datakälla med VizQL Data Service. Mer information finns i [VizQL Data Service](https://help.tableau.com/current/api/vizql-data-service/sv-se/index.html) (på engelska).

![](/tableau/current/sv-se/server-linux/sv-se/Img/perms_ai_access.png)**AI-åtkomst** låter en användare använda Tableau Agent i instrumentpaneler, inklusive Instrumentpanelsöversikt, Instrumentpanelsinsikter och Frågor och svar för instrumentpaneler.

- Bevilja även Fullständig datafråga så att AI-verktyget kan komma åt mer än sammanfattningsdata i visualiseringarna.

![](/tableau/current/sv-se/server-linux/sv-se/Img/perms_metrics_icon.png)**Skapa/uppdatera mätvärden** låter en användare skapa mätvärden för vyerna i en arbetsbok, och möjliggör uppdatering av eventuella mätvärden som en användare skapar från vyerna. Den gamla funktionen Mätvärden fasade ut i februari 2024 för Tableau Cloud och i Tableau Server version 2024.2. Mer information finns i [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm).

#### Administrera mall

![Ikonen för att flytta.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_move_icon.png)**Flytta** låter en användare flytta arbetsböcker mellan projekt. Mer information finns i [Flytta innehåll](https://help.tableau.com/current/server-linux/sv-se/permissions.htm#MoveContent).

![Ikonen för att radera.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_delete_icon.png)**Ta bort** låter en användare ta bort arbetsboken.

![Ikonen för att ange behörigheter.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_setperms_icon.png)**Ange behörigheter** låter en användare skapa behörighetsregler för arbetsboken.

![Ikon för extraktuppdateringsfunktionen](/tableau/current/sv-se/server-linux/sv-se/Img/perms_extract_refresh.jpg)**Uppdatera extrakt** låter en användare utlösa en extraktuppdatering för arbetsboken.

### Vyer

I en arbetsbok som inte finns i ett låst projekt och inte visar kalkylark som flikar för navigering ärver vyer (kalkylark, instrumentpaneler, berättelser) arbetsboksbehörigheterna vid publicering, men eventuella ändringar av behörighetsreglerna måste göras i de enskilda vyerna. Visningsfunktionerna är desamma som för arbetsböcker, med undantag för **Skriv över**, **Ladda ner arbetsbok/Spara en kopia** och **Flytta**, vilka enbart är tillgängliga på arbetsboksnivå.

Vi rekommenderar att du visar navigeringsbladsflikar närhelst det är möjligt, så att vyerna fortsätter att ärva sina behörigheter från arbetsboken.

### Datakällor

#### Visa mall

![Vyikonen.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_view_icon.png)**Visa** låter en användare se datakällan på servern.

![Anslutningsikonen.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_connect_icon.png)**Anslut** låter en användare ansluta till en datakälla i Tableau Desktop, Tableau Prep Builder, Fråga data eller webbredigering.

- Om en arbetsboksredigerare bäddar in sina referenser i en publicerad datakälla i en publicerad arbetsbok, bäddar denne i huvudsak in sin **Anslut**\-tillgång. Därför kan användare se datan i arbetsboken oavsett deras egen **Anslut**\-tillgång för den datakällan. Om arbetsbokens redigerare inte bäddar in sina till den publicerade datakällan behöver användaren sin egen **Anslut**\-tillgång till datakällan för att utnyttja arbetsboken. Mer information finns i [Dataåtkomst för publicerade Tableau-datakällor](https://help.tableau.com/current/server-linux/sv-se/permissions.htm#PublishedData).
- En användare måste ha **Anslut**\-tillgång till en datakälla för att kunna använda Fråga data och skapa Fråga data-linser. Mer information finns i [Aktivera Fråga data för platser och datakällor](https://help.tableau.com/current/pro/desktop/sv-se/ask_data_enable.htm#ensure-that-users-can-access-a-data-source).

#### Utforska mallen

![Ikonen för att ladda ner en datakälla.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_downloaddatasource_icon.png)**Ladda ner datakälla** låter en användare ladda ner datakällan från servern (som en TDSX).

- Kubdatakällor, som de för Microsoft Analysis-tjänster eller Oracle Essbase-anslutningar, måste användas lokalt. För att ladda ner den publicerade datakällan till Tableau Desktop måste användaren ha nedladdningsåtkomst. Mer information finns i [Kubdatakällor](https://help.tableau.com/current/server-linux/sv-se/datasource_cube.htm).

#### Publicera mall

![Ikonen för att spara.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_save_icon.png)**Skriv över** låter en användare publicera en datakälla på servern och skriva över datakällan på servern.

![](/tableau/current/sv-se/server-linux/sv-se/Img/perms_api_access_icon.png)**API-åtkomst** låter en användare fråga datakällan med VizQL Data Service. Mer information finns i [VizQL Data Service](https://help.tableau.com/current/api/vizql-data-service/sv-se/index.html) (på engelska).

![Ikonen för att skapa mätvärdesdefinitioner](/tableau/current/sv-se/server-linux/sv-se/Img/perms_pulse_metric_icon.png) **Skapa mätvärdesdefinitioner** låter en användare ansluta till en datakälla för att skapa Tableau Pulse-mätvärdesdefinitioner. Mer information finns i [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm).

#### Administrera mall

![Ikonen för att radera.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_delete_icon.png)**Ta bort** låter en användare ta bort datakällan.

![Ikonen för att ange behörigheter.](/tableau/current/sv-se/server-linux/sv-se/Img/perms_setperms_icon.png)Med **Ange behörigheter** kan en användare skapa och redigera behörighetsregler för datakällan.

![Ikon för extraktuppdateringsfunktionen](/tableau/current/sv-se/server-linux/sv-se/Img/perms_extract_refresh.jpg)**Uppdatera extrakt** låter en användare utlösa en extraktuppdatering för datakällan.

### Andra typer av resurser

<table class="table--plain" style="width: 100%;"><colgroup><col><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"><col style="width: 22%;"></colgroup><tbody><tr><td>&nbsp;</td><td>Visa mall</td><td>Utforska mallen</td><td>Publicera mall</td><td>Administrera mall</td></tr><tr><td>Flöden</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_view_icon.png" alt="Vyikonen."><b>Visa</b> låter en användare se flödet.</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_downloaddatasource_icon.png" alt="Ikonen för att ladda ner en datakälla."><b>Ladda ned flöde</b> låter en användare ladda ner flödet (som en TFLX).</td><td><p><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_connect_icon.png" alt="Anslutningsikonen."><b>Kör</b> låter en användare köra flödet.</p><p><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_save_icon.png" alt="Ikonen för att spara."><b>Skriv över</b> låter en användare publicera ett flöde och skriva över det publicerade flödet.</p></td><td rowspan="7"><p><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_move_icon.png" alt="Ikonen för att flytta."><b>Flytta</b> låter en användare flytta resurser mellan olika projekt. Mer information finns i <a href="https://help.tableau.com/current/server-linux/sv-se/permissions.htm#MoveContent" class="xref">Flytta innehåll</a>.</p><p><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_delete_icon.png" alt="Ikonen för att radera."><b>Ta bort</b> låter en användare ta bort resursen.</p><p><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_setperms_icon.png" alt="Ikonen för att ange behörigheter."><b>Ange behörigheter</b> låter en användare skapa behörighetsregler för resursen.</p><p>&nbsp;</p></td></tr><tr><td>Dataroller</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_view_icon.png" alt="Vyikonen."><b>Visa</b> låter en användare visa dataroller.</td><td>Ej tillämpligt</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_save_icon.png" alt="Ikonen för att spara.">Med <b>Skriv över</b> kan en användare publicera dataroller, skriva över publicerade dataroller och redigera synonymer till publicerade dataroller.</td></tr><tr><td>Mätvärden (utfasat)</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_view_icon.png" alt="Vyikonen."><b>Visa</b> låter en användare visa mätvärden.</td><td>Ej tillämpligt</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_save_icon.png" alt="Ikonen för att spara.">Med <b>Skriva över</b> kan en användare<span> skriva över ett mätvärde och redigera uppgifterna om ett mätvärde. </span></td></tr><tr><td>Fråga data-linser</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_view_icon.png" alt="Vyikonen."><b>Visa</b> låter en användare se linsen.</td><td>Ej tillämpligt</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_save_icon.png" alt="Ikonen för att spara."><b>Skriv över</b> låter en användare redigera linsen.</td></tr><tr><td>Virtuella anslutningar</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_view_icon.png" alt="Vyikonen."><b>Visa</b> låter en användare se den virtuella anslutningen. <p><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_connect_icon.png" alt="Anslutningsikonen."><b>Anslut</b>* låter en användare ansluta till data med en virtuell anslutning.</p></td><td>Ej tillämpligt</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_save_icon.png" alt="Ikonen för att spara."><b>Skriv över</b> låter en användare redigera den virtuella anslutningen.</td></tr><tr><td>Databaser</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_view_icon.png" alt="Vyikonen."><b>Visa</b> låter en användare se databasen.</td><td>Ej tillämpligt</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_save_icon.png" alt="Ikonen för att spara."><b>Skriv över</b> låter en användare redigera metadata för databasen.</td></tr><tr><td>Tabeller</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_view_icon.png" alt="Vyikonen."><b>Visa</b> låter en användare se tabellen.</td><td>Ej tillämpligt</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_save_icon.png" alt="Ikonen för att spara."><b>Skriv över</b> låter en användare redigera metadata för tabellen.</td></tr><tr><td>Samlingar</td><td><img src="https://help.tableau.com/current/server-linux/sv-se/Img/perms_view_icon.png" alt="Vyikonen."><b>Visa</b> låter en användare visa samlingar.</td><td>Ej tillämpligt</td><td>Ej tillämpligt</td><td>Ej tillämpligt</td></tr></tbody></table>

\*Virtuella anslutningar har som standard en anpassad mall som ställer in visningsfunktionen men inte anslutningsfunktionen som Tillåts. Var noga med att ställa in funktionen Anslut till Tillåtet, detta så att användare kan ansluta med hjälp av den virtuella anslutningen.