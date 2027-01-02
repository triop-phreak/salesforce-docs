---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20c247f44a88e8583b993deedf4ccf49e5a4bf154bbb1b6d0e6a1b3c83f21a85
title: Versionsinformation för Tableau Pulse
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/sv-se/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce516cdc4ca1b248faab81ab26de5ec222686ad5638bdd955727565958d7c450
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Versionsinformation för Tableau Pulse

Läs mer om nyheterna i de senaste versionerna av Tableau Pulse.Allmän information om Tableau Pulse finns i [Om Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_about.htm).Versionsinformationen på den här sidan är specifik för Tableau Pulse.För andra funktioner i Tableau Cloud, se [Tableau Cloud-versionsinformation](https://help.tableau.com/current/online/sv-se/whatsnew_online.htm).

## Versionsinformation

### Tillagt 23 oktober 2026

#### Fråga Tableau Agent i Pulse om valfritt datum i data (Tableau+ eller Prova AI krävs)

Oavsett om du frågar om för tre dagar sedan eller för tre år sedan filtrerar Tableau Agent i Pulse data för att besvara frågan utan att det behövs någon anpassad kalender eller jämförelse.Du kan utforska alla datum som finns i datakällan liksom alla jämförelsedatum.Tidigare var du begränsad till att fråga om period hittills, fullständig period och rullande tidsfönster, som är tillgängliga som mätvärdesfilter.

Tableau Agent i Pulse använder förbearbetade insikter för att besvara frågor om dessa datum, så att du kan lita på att insikterna bygger på samma statistiska analys som ligger till grund för andra Tableau Pulse-insikter.Tableau Agent i Pulse länkar emellertid bara till en mätvärdeskälla för en insikt om ett mätvärde kan genereras för den tidsperioden, vilket är möjligt om tidsperioden överensstämmer med de tillgängliga filtren för period hittills, fullständig period eller rullande tidsfönster.

Mer information om hur du kommer åt Tableau Agent i Pulse finns i [Ställa frågor med Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm#quick-query).

![Tableau Agent i Pulse jämför marknadsandelen för augusti och september med juni och juli](/tableau/current/sv-se/online/sv-se/Img/pulse_agent_specific_time_period.png)

### Tillagt 8 oktober 2026

#### Lägga till länkar i dimensionsmedlemmar för ett mätvärde

Hjälp mätvärdesanvändare att få mer information eller vidta åtgärder genom att lägga till länkar i stapeldiagrammen för uppdelning och insikter för mätvärden.Du lägger till länkar i dimensionerna som visas i de här diagrammen som en del av steget Insikter när du skapar eller redigerar en mätvärdesdefinition.Länkarna du definierar kan innehålla dimensioner som variabler för att skapa dynamiska länkar, som är specifika för enskilda dimensionsmedlemmar.Om du till exempel har unika arbetsflöden för olika produktregioner kan du infoga en variabel för att skicka användarna till rätt arbetsflöde baserat på region när de visar mätvärden.Mer information finns i [Lägga till dimensionslänkar](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#dimension-links).

När du hovrar över en stapel i ett diagram kan du se om den dimensionsmedlemmen har några associerade länkar.Klicka på stapeln för att komma åt länkarna.Om en dimensionsmedlem inte har några länkar och du klickar på stapeln, så kommer du till ett mätvärde som filtrerats efter den dimensionsmedlemmen.Om en dimensionsmedlem har länkar visas ett alternativ ovanför länkarna för att gå till det filtrerade mätvärdet.

![En länk till CSAT-feedback om medlemmen Burgare för dimensionen Menykategori](/tableau/current/sv-se/online/sv-se/Img/pulse_insight_link.png)

#### Få en fullständig bild av mätvärdena i Slack

Du behöver inte lämna Slack för att undersöka och samarbeta kring mätvärden.När du nu delar en länk till ett mätvärde i Slack visar den länken hela mätvärdet, inklusive de viktigaste insikterna och eventuella aviseringar.Klicka på mätvärdet för att visa mer information och konversationshistoriken.På fliken Konversationer visas alla offentliga trådar där länken till mätvärdet har delats, så att du håller dig uppdaterad och så att diskussioner om data är transparenta för alla i organisationen.Mer information finns i [Dela mätvärden i Slack](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#slack-share).

![Mätvärdet Marknadsandel utökat i Slack med informationsrutan öppen för att visa filter, värde, jämförelse, status, aviseringar och insikter](/tableau/current/sv-se/online/sv-se/Img/pulse_slack_unfurling.png)

### Tillagt 26 augusti 2026

#### Ta emot sammanfattningar och aviseringar för mätvärden i Microsoft Teams

Med Tableau Pulse blir det enklare att övervaka data i arbetsflödet.Nu kan du få viktiga uppdateringar om mätvärden skickade till dig i Microsoft Teams.Tableau Pulse-sammanfattningar och aviseringar visas i meddelandena, så du behöver inte öppna appen för att se hur det går för mätvärdena.Mer information om Tableau-appen för Microsoft Teams finns i [Visa Tableau-innehåll i Microsoft 365](https://help.tableau.com/current/online/sv-se/teams_explore.htm).

![Tableau Pulse-sammanfattning som skickats som ett Microsoft Teams-meddelande med tre försäljningsmätvärden](/tableau/current/sv-se/online/sv-se/Img/pulse_teams_digest.png)

Om du vill ta emot sammanfattningar och aviseringar i Microsoft Teams måste du använda Tableau-appen minst en gång och följa minst ett mätvärde.De här sammanfattningarna levereras enligt de inställningar som du har angett på Tableau Pulse-webbplatsen.Om du vill få sammanfattningar med ett annat intervall, bara få favoritmätvärden i sammanfattningar eller stänga av aviseringar för specifika mätvärden väljer du Hantera sammanfattning för att gå till Tableau Pulse-webbplatsen och uppdatera inställningarna.Mer information finns i [Hantera Tableau Pulse-sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#manage-digest) och [Inaktivera aviseringar för ett mätvärde](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm#turn-off).

#### Ordna mätvärden med taggar

Nu kan du lägga till upp till 10 taggar i en mätvärdesdefinition när du konfigurerar kärndefinitionen.Mer information om hur du gör detta finns i [Konfigurera kärndefinitionen](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#create).De taggar som du lägger till visas på definitionen och på mätvärden som bygger på den definitionen.Med de här taggarna kan du sortera mätvärden och filtrera mätvärdesdefinitioner.

Om du vill sortera mätvärdena går du till fliken Följer på startsidan för Tableau Pulse, väljer menyn Sortera efter och sedan Taggar.

![Mätvärden på startsidan för Tableau Pulse sorterade efter taggen Sales Leaders (säljettor)](/tableau/current/sv-se/online/sv-se/Img/pulse_sort_tags.png)

Taggar visas även som filter på fliken Bläddra bland mätvärden på startsidan för Tableau Pulse.Om du vill filtrera mätvärdesdefinitioner efter tagg väljer du en av taggarna ovanför listan med definitioner.

![En lista över mätvärdesdefinitioner som filtrerats efter taggen Sales Leaders (säljettor)](/tableau/current/sv-se/online/sv-se/Img/pulse_browse_tags.png)

#### Fråga Tableau Agent i Pulse om dimensionsmedlemmar med minst och störst inflytande (Tableau+ eller Prova AI krävs)

Vill du veta vilka produkter som säljer bäst eller vilka konton som går sämre?Fråga Tableau Agent i Pulse om vilka faktorer som har störst eller minst negativt eller positivt inflytande på en dimension.Om det finns mål eller tröskelvärden som kan delas upp för den dimensionen kan du fråga hur dimensionsmedlemmarna presterar i förhållande till målet eller tröskelvärdet.

Som standard rapporterar Tableau Agent i Pulse de sju översta eller nedersta dimensionsmedlemmarna om du inte anger något antal.Du kan ta reda på mer om upp till 50 dimensionsmedlemmar genom att ange antalet i frågan.Mer information om hur du kommer åt Tableau Agent i Pulse finns i [Ställa frågor med Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm#quick-query).

![Ett stapeldiagram som visar de 20 bästa säljarna efter marknadsandel](/tableau/current/sv-se/online/sv-se/Img/pulse_discover_top_n.png)

#### Starta en konversation med Tableau Agent i Pulse från en mejlsammanfattning (Tableau+ eller Prova AI krävs)

Undersök mätvärdena i mejlsammanfattningen genom att välja frågorna som visas bredvid mätvärdenas gruppnamn.De här frågorna öppnar Tableau Agent i Pulse, där du kan fortsätta konversationen för att få ytterligare insikter om en grupp mätvärden.Om de här frågorna ska visas i mejlsammanfattningen måste du sortera mätvärden efter datakälla eller mätvärdesdefinition.

![En mejlsammanfattning med frågan Vad ligger bakom de här förändringarna?Fråga Tableau Agent i Pulse.](/tableau/current/sv-se/online/sv-se/Img/tableau_email_digest_hook.png)

### Tillagt 2 juli 2026

#### Visa dina mätvärden i mörkt läge

Tableau Pulse använder nu det tema som du har ställt in för Tableau Cloud.Du kan ställa in ditt tema på inställningssidan för Tableau Cloud-kontot.

1. Gå till startsidan för Tableau Cloud för att ställa in ditt tema.Om du visar Tableau Pulse kan du navigera tillbaka till Tableau Cloud genom att välja pilikonen bredvid Tableau Pulse-titeln i rubriken.
2. Välj din profilikon i högst upp till höger.
3. Välj Mina kontoinställningar.
4. Välj Mörkt för Tema under Tillgänglighet.
5. Välj Spara ändringar.

![Tableau Pulse-startsidan som visar mätvärden i mörkt läge](/tableau/current/sv-se/online/sv-se/Img/pulse_dark_mode.png)

#### Få förbättrade svar med en uppgraderad Tableau Agent i Pulse (Enhanced Q&A)

Tableau Agent i Pulse (tidigare kallat Enhanced Q&A eller Upptäck) drivs nu av GPT-5.2.Den här uppgraderade stora språkmodellen gör att Tableau Agent i Pulse kan hantera mer komplexa data med större noggrannhet när funktionen besvarar dina frågor.Mer information om Tableau Agent i Pulse finns i [Ställa frågor och hitta insikter i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm).

GPT-5.2-modellen valdes för att den passar bäst för att ge tillförlitliga svar för Tableau Agent i Pulse.Observera att den här modellen inte analyserar dina data.Istället bygger den på förberäknade insikter, vilka i sin tur bygger på statistisk analys som har gjorts av Tableau för att svara på frågor om dina mätvärden.

#### Ta reda på vem som redigerade en mätvärdesdefinition

Den nya etiketten Senast ändrad av visar den användare som senast redigerade en mätvärdesdefinition.Den här etiketten visas på fliken Bläddra bland mätvärden på startsidan, på sidan som listar mätvärden baserat på en definition och i metadatainformationen för ett mätvärde.

![Kolumnen Senast ändrad i listan över mätvärdesdefinitioner](/tableau/current/sv-se/online/sv-se/Img/pulse_last_modified_browse.png)

![Listan Senast ändrad i metadata för mätvärdesinformation](/tableau/current/sv-se/online/sv-se/Img/pulse_last_modified_details.png)

### Tillagt 18 juni 2026

#### Prova Tableau Agent i Pulse (Enhanced Q&A) kostnadsfritt på din befintliga Tableau-plats

Om du är Tableau-platsadministratör kan du nu aktivera en provversion av Tableau Agent i Pulse (Enhanced Q&A) med Prova AI-platsinställningen.Prova AI är det enda sättet att testa AI-funktioner på en befintlig Tableau-plats.Det är lika enkelt att starta provversionen som att aktivera inställningen i Tableau Cloud, och ingen Salesforce-organisationskonfiguration krävs.Provversionen är aktiv i 60 dagar och du kan begränsa åtkomsten till Tableau Agent i Pulse (Enhanced Q&A) till specifika användargrupper eller göra funktionen tillgänglig för alla användare på en plats.Mer information finns i [Testa Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/tableau_gai_trial.htm).

#### Begränsa åtkomsten till Tableau Agent i Pulse (Enhanced Q&A)

Som Tableau-platsadministratör kan du begränsa åtkomsten till specifika användargrupper när du aktiverar Tableau Agent i Pulse (Enhanced Q&A).Den här inställningen gör det enkelt för en undergrupp av användare att utforska Tableau Agent i Pulse innan du gör funktionen tillgänglig för alla användare på en plats.Mer information om hur du justerar platsinställningarna finns i [Aktivera Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-enhancedQA-discover).

**Obs!** Enhanced Q&A (Upptäck) har bytt namn till Tableau Agent i Pulse.Funktionerna förblir desamma.Det är bara namnet som har ändrats.Du kommer att se namnbytet i kommande versioner.

### Tillagt 4 juni 2026

#### Skapa mätvärden vid en viss tidpunkt för att spåra ögonblicksbilder av data

Den nya tidsaspektsinställningen för en mätvärdesdefinition har två alternativ: över tid och senaste tidpunkten.Den här tidsaspektsinställningen styr om ett mätvärde är kumulativt över hela perioden eller en ögonblicksbild av data från det senaste datumet.Mer information om hur du konfigurerar kärndefinitionen för mätvärden finns i [Definiera mätvärdet](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#Define).

![Tidsaspektsinställning för kärndefinitionen](/tableau/current/sv-se/online/sv-se/Img/pulse_point_in_time_setting.png)

När du anger tidsaspekten till den senaste tidpunkten är mätvärdet aggregeringen av data vid det senaste datumet i perioden.Om punkterna i mätvärdesdiagrammet representerar fler än en enda dag, är värdet för varje punkt i diagrammet det senaste datumet i den period som punkten representerar.Den här inställningen är användbar för data där ett kumulativt mätvärde för hela tidsperioden inte är betydelsefullt, till exempel lagerdata.Märket ”Senaste tidpunkten” visas för mätvärden av den här typen.

![Tidpunktsmärke på sidan med mätvärdesinformation](/tableau/current/sv-se/online/sv-se/Img/pulse_point_in_time_badge.png)

Över tid är standardtidsaspekten.Värdet för mätvärden med en över tid-aspekt är kumulativt för hela tidsperioden, och varje punkt i ett icke-kumulativt mätvärdesdiagram är det aggregerade värdet för perioden som omfattas av den punkten.Innan tidsaspektsinställningen introducerades hade alla mätvärden över tid-aspekten, såvida du inte använde den avancerade redigeraren för att beräkna ett tidpunktsmätvärde.

### Tillagt 14 april 2026

#### Övervaka Pulse-mätvärden på hemskärmen

Om du vill hålla ett öga på dina favoritmätvärden från Pulse kan du lägga till Tableau-widgeten på hemskärmen.För att widgeten ska visa Pulse-mätvärden måste du lägga till mätvärden som favoriter och justera appinställningarna så att widgeten kan få åtkomst till dina data.Mer information om hur du konfigurerar inställningar och väljer mätvärden för widgeten finns i [Konfigurera Tableau-widgeten för att visa mätvärden på hemskärmen](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#widget).

![Widget som visar mätvärden för samtalstid och väntetid](/tableau/current/sv-se/online/sv-se/Img/pulse_mobile_widget.png)

### Tillagt 26 mars 2026

#### Filtrera Pulse-mätvärden på instrumentpaneler

Objektet Pulse ger dig möjlighet att lägga till mätvärden på instrumentpaneler tillsammans med visualiseringar.Du kan nu konfigurera Pulse-objektet så att det svarar när du väljer ett inmatningsfilter på instrumentpanelen.För att Pulse-objektet ska svara på ett filter måste filtret vara en dimension från samma datakälla som mätvärdesdefinitionen ansluter till, och den dimensionen måste vara ett justerbart mätvärdesfilter i mätvärdesdefinitionen.Information om hur du konfigurerar Pulse-objektet och om hur filter fungerar med Pulse-objektet finns i [Lägga till mätvärden på en instrumentpanel](https://help.tableau.com/current/online/sv-se/pulse_dashboard.htm#dashboard-object).

![Filteralternativ för instrumentpanelsobjekt i Pulse](/tableau/current/sv-se/online/sv-se/Img/pulse_dashboard_object_filters.png)

#### Visa Pulse-mätvärden i instrumentpanelsprenumerationer och exportera bilder

Om du får en instrumentpanelsprenumeration som innehåller en bild, eller om du exporterar en bild av en instrumentpanel, så ingår Pulse-mätvärden nu i instrumentpanelsbilden.Observera att PDF- och PowerPoint-exporter av instrumentpaneler ännu inte har stöd för Pulse-mätvärden.Läs mer i [Skapa en prenumeration på en vy eller arbetsbok](https://help.tableau.com/current/online/sv-se/subscribe_user.htm).

![Pulse-försäljningsmätvärden i en e-postprenumerationsbild](/tableau/current/sv-se/online/sv-se/Img/pulse_dashboard_subscription.png)

### Tillagt 12 mars 2026

#### Få en sammanfattning över dina mätvärden med överskådliga e-postsammanfattningar

E-postsammanfattningar från Tableau Pulse har fått en ny layout som hjälper dig att snabbt få koll på dina mätvärden.Det kompakta formatet visar nu viktig information om fler mätvärden.Om du vill säkerställa att du får e-postsammanfattningar, se [Hantera Tableau Pulse-sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#manage-digest).

![En kompakt lista över mätvärden i en e-postsammanfattning](/tableau/current/sv-se/online/sv-se/Img/pulse_digest_redesign.png)

#### Förstå Enhanced Q&A-insikter med infogade visualiseringar (Tableau+-licens krävs)

När du får svar på en fråga via Enhanced Q&A, så får du en insiktssammanfattning med referenser för varje insiktskälla.I insiktssammanfattningen ingår nu en infogad visualisering från den viktigaste insiktskällan.Tidigare var du tvungen att klicka på de enskilda referenserna för att få se insiktskällan.Om det finns flera insiktskällor kan du ändå klicka på referensnumren för att visa de andra insiktskällorna och deras visualiseringar.Mer information om hur du kan använda Enhanced Q&A finns under [Utforska grupper av mätvärden med Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm#Explore).

![Ett infogat stapeldiagram som visas som stöd i en insikt om totala intäkter](/tableau/current/sv-se/online/sv-se/Img/pulse_inline_viz.png)

### Tillagt 6 februari 2026

#### Utforska dina data enkelt från startsidan för Tableau Pulse (Tableau+-licens krävs)

Den nya knappen Upptäck med AI på Tableau Pulse-startsidan ger dig snabb åtkomst till Enhanced Q&A-upplevelsen.Enhanced Q&A, som även kallas Upptäck, är en AI-driven funktion som du kan använda för att undersöka dina data genom konversationer.Ställ en fråga på naturligt språk så söker Enhanced Q&A igenom mätvärdena i en grupp och tar fram insikter.För att knappen Analysera med AI ska visas på startsidan måste du sortera mätvärdena efter datakälla eller definition.Mer information om Enhanced Q&A finns under [Utforska grupper av mätvärden med Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm#Explore).

![Knappen Analysera med AI som visas ovanför en grupp mätvärden](/tableau/current/sv-se/online/sv-se/Img/pulse_discover_quick_query.png)

### Tillagt 29 januari 2026

#### Inaktivera aviseringar för ett mätvärde

Du får en avisering när ett mätvärde som du följer överskrider ett ogynnsamt tröskelvärde eller uppvisar en ny ogynnsam trend.Om du inte vill få aviseringar för ett visst mätvärde kan du inaktivera aviseringar för det mätvärdet.Du inaktiverar aviseringarna genom att visa åtgärdsmenyn (⋮ eller ⋯) för det aktuella mätvärdet och sedan välja Inaktivera aviseringar.

![Menyalternativet Inaktivera aviseringar för ett mätvärde](/tableau/current/sv-se/online/sv-se/Img/pulse_turn_off_alert.png)

Om du vill visa en lista över de mätvärden som du har inaktiverat aviseringar för kan du välja din användarikon i det övre högra hörnet på valfri sida i Tableau Pulse-sida.Välj Inställningar och sedan fliken Aviseringar.Om du skulle bestämma dig för att du vill få aviseringar igen kan du klicka på önskat mätvärde i den här listan så att det öppnas, välja åtgärdsmenyn och sedan välja Aktivera aviseringar.

![Lista med mätvärden som aviseringar har inaktiverats för](/tableau/current/sv-se/online/sv-se/Img/pulse_alert_preferences.png)

#### Skapa anpassade namn för mål och tröskelvärden

Om standardetiketterna ”mål” och ”tröskelvärde” inte passar in på din organisations data kan du skapa anpassade etiketter och visa dem för mätvärdenas användare.Du kan skapa anpassade etiketter för både mål och tröskelvärden för datakällor och manuella mål och tröskelvärden.Mer information om att ställa in mål och tröskelvärden finns i [Konfigurera mål och tröskelvärden för datakällor](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#ds-goal) och [Sätta manuella mål och tröskelvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_goals.htm).

![Alternativ för anpassad etikett för ett mål](/tableau/current/sv-se/online/sv-se/Img/pulse_custom_goal_label.png)

Den anpassade etiketten visas i förloppsindikatorn för målet eller tröskeln, i mätvärdesdiagrammet samt i insikter.Till exempel skulle ett mål med den anpassade etiketten ”försäljningsmål” visa hur stor andel av ett försäljningsmål som har uppnåtts.

![En anpassad etikett som visar indikatorn för andelen av försäljningsmålet som har uppnåtts](/tableau/current/sv-se/online/sv-se/Img/pulse_custom_goal_progress.png)

#### Utforska korrelerade mätvärden med Enhanced Q&A (Tableau+-licens krävs)

Nu kan du ställa frågor om likheter mellan mätvärden till Enhanced Q&A.Enhanced Q&A tar fram insikter om korrelationens styrka och riktning, och anger om den är positiv eller negativ.Om du vill komma åt Enhanced Q&A kan du välja knappen Fråga för ett mätvärde och sedan välja en förbättrad fråga att använda.Du kan också välja en förbättrad fråga för en viss grupp mätvärden på startsidan i Pulse.

![Sammanfattning av insikt om korrelerade mätvärden som visar förhållandet mellan COGS och materialpris per enhet](/tableau/current/sv-se/online/sv-se/Img/pulse_discover_correlation.png)

Enhanced Q&A söker endast efter korrelationer mellan mätvärdesdefinitioner som har angivna korrelationskandidater.Villkoren för att Enhanced Q&A ska kunna förklara en är att korrelationskoefficienten måste vara minst 0,7 och att korrelationen måste förekomma inom den specifika tidsperiod som din fråga gäller.Mer information om hur du konfigurerar korrelationskandidater finns under [Konfigurera insikter](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#configure-insights).

### Tillagt 8 januari 2026

#### Övervaka om ett mätvärde utvecklas planenligt mot sitt mål (Tableau+-licens krävs)

För mätvärden som har ett angivet mål kan du nu se om mätvärdet förväntas nå sitt mål i slutet av den aktuella perioden.Statusen Planenligt eller Ej planenligt för ett mätvärde visas bredvid förloppet mot mål, och prognoslinjen i diagrammet blir grön eller röd för att spegla den här statusen.Om du inte vill visa den här informationen på ett mätvärde kan du inaktivera insiktstypen Tempo mot mål i mätvärdesdefinitionen.Mer information finns i [Konfigurera insikter](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#configure-insights).

![Insikten Tempo mot mål som visar ett mål som ligger planenligt till för kvartalet](/tableau/current/sv-se/online/sv-se/Img/pulse_pace_to_goal.png)

#### Håll koll på favoritmätvärden

Om det finns viktiga mätvärden som du vill övervaka markerar du stjärnikonen för att lägga till dem i dina favoriter.Om du vill lägga till ett mätvärde som en favorit måste du följa det.

![Favoritikon (stjärna) på ett mätvärde](/tableau/current/sv-se/online/sv-se/Img/pulse_favorite_metric.png)

Du kan filtrera mätvärdena som visas på Tableau Pulse-startsidan så att du bara ser favoriterna.Du kan också justera inställningarna för sammanfattningar så att endast favoritmätvärden visas i mejl- och Slack-sammanfattningar.Tänk på att även om du ställer in sammanfattningar på att bara visa favoriter, så får du ändå aviseringar för alla mätvärden som du följer.Mer information om hur du anger inställningar för sammanfattningar finns i [Hantera Tableau Pulse-sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#manage-digest).

![Mätvärdesalternativen Filtrera efter och Favoriter](/tableau/current/sv-se/online/sv-se/Img/pulse_favorite_filter.png)

### Tillagt 18 december 2025

#### Validera en anpassad kalender

När du konfigurerar en anpassad kalender som en del av en mätvärdesdefinition validerar Tableau Pulse data för att säkerställa att de har rätt format.Om den anpassade kalendern inte blir godkänd i den här valideringen visas ett felmeddelande som hjälper dig att felsöka kalendern.Det fel som visas är det första fel som Tableau Pulse stöter på.Information om hur Tableau Pulse validerar fält i en anpassad kalender finns i [Krav för anpassade kalendrar](https://help.tableau.com/current/online/sv-se/pulse_data_source_requirements.htm#ds-requirement-calendar).

![Felmeddelande för anpassad kalender om att månaden redan används](/tableau/current/sv-se/online/sv-se/Img/pulse_custom_calendar_validation.png)

### Tillagt 20 november 2025

#### Få mobilaviseringar om viktiga ändringar i dina mätvärden

Tableau Mobile skickar nu aviseringar i form av push-meddelanden om programmet upptäcker ogynnsamma förändringar i de mätvärden som du följer.De här aviseringarna kan bland annat informera om när ett mått övergått i ett ogynnsamt tröskelintervall eller när en ny ogynnsam trend identifieras.Tryck på en avisering om du vill veta mer om de ändringar som skett i dina data.

![Mobilavisering för ogynnsam trend](/tableau/current/sv-se/online/sv-se/Img/pulse_mobile_push_notification.png)

Om du vill ta emot push-meddelanden måste du aktivera aviseringar för Tableau-appen på din enhet.Du får de här aviseringarna även om Tableau Mobile-appen är stängd, så länge aviseringar är aktiverade.Om du har en Android-enhet är aviseringarna inaktiverade som standard när du installerar Tableau-appen.

##### Aktivera aviseringar på Android

1. På din Android-enhet navigerar du till Inställningar > Aviseringar > Appaviseringar.
2. Välj Alla appar på menyn.
3. Välj Tableau.
4. Välj Visa oanvända kategorierunder meddelandekategorier.
5. Välj Övriga.
6. Kontrollera att växlingsknappen för Tableau Pulse är påslagen.

##### Aktivera aviseringar på iOS

1. På din iOS-enhet navigerar du till Inställningar > Notiser.
2. Välj Tableau.
3. Kontrollera att reglaget Tillåt notiser är aktiverat.

#### Få insikter från Enhanced Q&A om mål och tröskelvärden (Tableau+-licens krävs)

Om ett mätvärde har ett mål eller ett tröskelvärde så har Enhanced Q&A nu tillgång till det sammanhanget och kan ge dig insikter om hur dina data presterar i förhållande till målet eller tröskeln.Om du vill komma åt Enhanced Q&A kan du välja knappen Fråga för ett mätvärde och sedan välja en förbättrad fråga att använda.Du kan också välja en Enhanced Q&A-fråga för en viss grupp mätvärden på startsidan i Tableau Pulse.

![Insikt om sannolikheten att målet nås](/tableau/current/sv-se/online/sv-se/Img/pulse_discover_goal.png)

#### Kontrollera mål och tröskelvärden på din startsida i Tableau Pulse

Mätvärdeskorten som visas på fliken Följer på startsidan innehåller nu information om mål och tröskelvärden.Du kan snabbt kontrollera hur alla dina mätvärden presterar, både jämfört med föregående period och i förhållande till mål eller tröskelvärden.

![Mål för kvartalet som visas på ett mätvärdeskort](/tableau/current/sv-se/online/sv-se/Img/pulse_home_card_goal.png)

#### Gå till den anslutna datakällan för ett mätvärde

Mätvärden och mätvärdesdefinitioner länkar nu till datakällan som de är anslutna till, så att du enkelt kan öppna datakällan från Tableau Cloud.

- Öppna en mätvärdesdefinition, gå till steget kärndefinition och välj sedan datakällans namn.
    
    ![Länk till datakälla i mätvärdesdefinition](/tableau/current/sv-se/online/sv-se/Img/pulse_definition_data_source_link.png)
- Öppna ett mätvärde, välj informationsikonen för att visa metadata för mätvärdet och välj sedan datakällans namn.
    
    ![Länk till datakälla i mätvärde](/tableau/current/sv-se/online/sv-se/Img/pulse_metric_data_source_link.png)

### Tillagt 6 november 2025

#### Visa beskrivande förklaringar i diagram

Översiktsdiagrammet för ett mätvärde innehåller nu en förklaring med etiketter för alla de olika elementen i diagrammet.Förklaringen hjälper dig att förstå vilka data i diagrammet som är slutförda, vilka som pågår och vilka som är prognoser, inklusive eventuella mål eller tröskelvärden.

![Diagramförklaring som visar slutförda och pågående värden och prognoser](/tableau/current/sv-se/online/sv-se/Img/pulse_legend.png)

#### Filtrera data med användarfunktioner i avancerade definitioner

När du skapar en mätvärdesdefinition i den avancerade redigeraren kan du nu lägga till användarfunktioner som filtrerar data för vissa användare eller grupper.De här funktionerna är användbara när det inte finns säkerhet på radnivå för den datakälla som mätvärdesdefinitionen är ansluten till.Mer information om hur du skriver användarfunktioner finns i [Användarfunktioner](https://help.tableau.com/current/pro/desktop/sv-se/functions_functions_user.htm).

### Tillagt 23 oktober 2025

#### Styr vilka kanaler användare kan ta emot sammanfattningar i

Som Tableau Cloud-administratör kan du nu stänga av möjligheten för användare att få Tableau Pulse-sammanfattningar och aviseringar via e-post och Slack.När en kanal har stängts av visas ett meddelande om det för användarna i deras Tableau Pulse-inställningar.Mer information finns i [Konfigurera sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#digest-time).

![Platsinställning för sammanfattningskanaler](/tableau/current/sv-se/online/sv-se/Img/pulse_channel_setting.png)

#### Ange vilken dag sammanfattningar ska genereras

Som Tableau Cloud-administratör kan du nu ange på vilken veckodag eller dag i månaden som vecko- och månadssammanfattningar ska genereras.Tableau Pulse börjar generera sammanfattningar vid angiven starttid på dessa dagar.Mer information finns i [Konfigurera sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#digest-time).

![Platsinställning för sammanfattningsschema](/tableau/current/sv-se/online/sv-se/Img/pulse_schedule_setting.png)

### Tillagt 3 oktober 2025

#### Kontrollera prognosen för ett mätvärde

I översiktsdiagrammet för ett mätvärde visas nu en prognos över hur mätvärdet förväntas prestera under resten av perioden.Prognoser är tillgängliga på platser med en Tableau+-licensutgåva, och de visas endast för mätvärden med tidsintervall av typen period till datum.Om Tableau Pulse gett en prognos en låg konfidensgrad visas prognosen inte i översiktsdiagrammet, men du kan ändå visa prognosen med hjälp av knappen Fråga.Om du inte vill visa prognoser för ett visst mätvärde kan du inaktivera insiktstypen prognos i mätvärdesdefinitionen.Du hittar mer information i avsnittet [Insiktstyper i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_insights_platform_insight_types.htm#InsightTypesList).

![Mätvärdesprognos fram till slutet av månaden](/tableau/current/sv-se/online/sv-se/Img/pulse_forecast.png)

#### Klona en befintlig mätvärdesdefinition

Underlätta skapandet av mätvärdesdefinitioner genom att klona en befintlig definition.När du klonar en definition överförs hela konfigurationen från den ursprungliga definitionen, med undantag för styrningssteget.Kloning är särskilt användbart om du behöver ställa in definitioner för flera olika mätvärden från samma datakälla.Om du vill spara en klonad definition måste du ändra minst en inställning för mätvärde, aggregering, tidsdimension eller justerbara mätvärdesfilter, så att den klonade definitionen skiljer sig från den ursprungliga definitionen.Mer information finns i [Klona en mätvärdesdefinition](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#clone).

![Knappen Klona definition](/tableau/current/sv-se/online/sv-se/Img/pulse_clone_definition.png)

#### Ställ frågor om rullande tidsperioder med Enhanced Q&A

Nu kan du ställa frågor om vad som hänt med dina data under de senaste 7, 14, 30, 60 eller 90 dagarna.Med Enhanced Q&A får du svar som innehåller analyser av den aktuella perioden, med samma rullande filter för datumfönster som du kan tillämpa på mätvärden.Om du vill komma åt Enhanced Q&A kan du välja knappen Fråga för ett mätvärde och sedan välja en förbättrad fråga att använda.Du kan också välja en förbättrad fråga för en viss grupp mätvärden på startsidan i Pulse.Enhanced Q&A kräver en Tableau+-licensutgåva.

![Resultat för Enhanced Q&A för de senaste 14 dagarna](/tableau/current/sv-se/online/sv-se/Img/pulse_discover_last_14_days.png)

### Tillagt 11 september 2025

#### Ställa in en datumförskjutning som anpassar sig dynamiskt för dina data

För mätvärden med tidsintervall av typen period till datum visas värdet för dagens datum.Om datakällan för mätvärdet saknar data för dagens datum är mätvärdet null.Du kan dock ställa in en dynamisk datumförskjutning i mätvärdesdefinitionen. så att värdet för ett tidigare datum visas istället för null.Med en dynamisk datumförskjutning anpassar Tableau Pulse tidsserien för mätvärdet så att tar det senaste datumet som innehåller data som slutpunkt.Mer information finns i [Ställa in en datumförskjutning](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#date-offset).

![Inställning för dynamisk datumförskjutning](/tableau/current/sv-se/online/sv-se/Img/pulse_dynamic_offset.png)

#### Mer lättlästa Upptäck-sammanfattningar

Enhanced Q&A (Upptäck) använder nu smart markdown-formatering, vilket gör insiktssammanfattningarna som genereras lättare att läsa.AI-genererade insiktssammanfattningar struktureras automatiskt med rubriker, punktlistor och sammanfattningar, så att du lättare kan skumma igenom och förstå dina insikter.

**Obs!** Anpassade formateringskontroller stöds för närvarande inte för insiktssammanfattningar i Upptäck.

![Insiktssammanfattning i Upptäck](/tableau/current/sv-se/online/sv-se/Img/pulse_discover_formatted_briefs.png)

### Tillagt 28 augusti 2025

#### Visa fler inflytanden i fördelningsdiagrammet

Är du nyfiken på hur olika dimensionsmedlemmar bidrar till ett mätvärde?Välj Visa mer om du vill ta med fler inflytanden i listan i uppdelningsdiagrammet.Fördelningsdiagrammet visar 7 inflytanden till att börja med, och ytterligare 7 visas varje gång du väljer Visa fler upp till högst 50 inflytanden.

![Knappen Visa fler inflytanden](/tableau/current/sv-se/online/sv-se/Img/pulse_show_more.png)

#### Ställa in ett mätvärdes tidsintervall till ett rullande tidsfönster

Med ett rullande tidsfönster visas data från de senaste 7, 14, 30, 60 eller 90 dagarna.Du kan även välja ett tidsfönster där data för ett år visas per månad, med den senaste avslutade månaden som slutpunkt.Jämförelseperioden för de här mätvärdena följer samma rullande tidsfönster.

Välj alternativet Filter för ett mätvärde om du vill justera tidsintervallet.När du konfigurerar filtret skapas ett nytt mätvärde om det inte redan finns ett som har samma filter.Se till att följa det filtrerade mätvärdet så att du kan spåra det.Följare överförs inte från det tidigare mätvärdet.

![Alternativ för rullande tidsfönster](/tableau/current/sv-se/online/sv-se/Img/pulse_rolling_window.gif)

#### Ställ frågor med generativ AI när du utforskar ett mätvärde (Tableau+)

För alla mätvärden kan du klicka på Fråga om du vill ställa frågor via semantisk sökning eller gå på djupet med generativ AI.Från ett och samma gränssnitt kan du använda Ask Q&A för att snabbt hitta betrodda insikter eller använda Enhanced Q&A (Upptäck) om du vill starta en samtalsliknande, LLM-ledd utforskning i samma kontext.

![Frågor om ett mätvärde med generativ AI](/tableau/current/sv-se/online/sv-se/Img/pulse_insight_ask_discover.png)

Klicka på knappen Fråga, som visas under Upptäck populära insikter på alla sidor med mätvärdesdetaljer i Tableau Pulse.Skriv en fråga i det första sökfältet om du vill köra en semantisk sökning bland identifierade insikter.Klicka på en fråga med glitterikonen om du vill använda Enhanced Q&A och starta en LLM-ledd utforskning.På sidan Upptäck som öppnas kan du ställa följdfrågor om samma mätvärde eller relaterade mätvärden som du följer, i ett och samma konversationsflöde.

Du kan även ställa frågor om mätvärden som delar samma datakälla.LLM-svaren kan variera beroende på tillgängliga data och insiktstäckning.Endast tillgängligt i Tableau+.

#### Geomedveten dirigering av LLM-förfrågningar stöds nu i Enhanced Q&A (Upptäck) samt i insiktssammanfattningar

Tableau Pulse Enhanced Q&A (Upptäck) har nu stöd för geomedveten LLM-dirigering genom Einstein GPT-gatewayen med hjälp av Azure Open AI.(Tableau+ eller Einstein 1 krävs.)LLM-förfrågningar dirigeras till närmaste region som stöds för din specifika Salesforce-organisation, vilket ger bättre svarstider och efterlevnad med krav rörande datalagring.Upptäck-förfrågningar görs med ditt organisations-ID för Salesforce, vilket medger styrning av maskering och dirigering när nödvändigt berättigande används.Insiktssammanfattningar i Tableau Pulse, som använder Tableau-hanterade organisations-ID:n, har också stöd för geomedvetna LLM-frågor.

Ingen manuell konfiguration och inget regionval krävs utöver nödvändiga berättigande.Maskering kan styras förutsatt att den är knuten till betalt berättigande.

Om din närmaste region är otillgänglig eller överbelastad är fallback-alternativet att trafiken automatiskt omdirigeras till Azure OpenAI-platsen i USA.Fallback från alla Azure OpenAI-regioner sker alltid till den amerikanska Azure OpenAI-regionen, aldrig direkt till OpenAI.Mer information finns [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm).

Det går inte att inaktivera fallback-inställningen.Endast Tableau+-kunder har åtkomst till granskningsloggar där fallback-händelser visas, och kan därmed hämta fallback-händelsedata från granskningsloggar.

### Tillagt 14 augusti 2025

#### Se hur relaterade mätvärden liknar varandra eller skiljer sig åt med insikten Korrelerade mätvärden

Korrelerade mätvärden är en ny typ av insikt som kan svara på frågor som ”Hur hänger kundnöjdhet ihop med väntetid?”.Tableau Pulse kan nu visa hur ett mätvärde liknar eller skiljer sig från ett annat mätvärde som har flaggats som en möjlig kandidat.

![Mätvärdesdiagram som visar korrelation](/tableau/current/sv-se/online/sv-se/Img/pulse_insight_correlated_metric.png)

När du redigerar en mätvärdesdefinition kan du välja upp till fem kandidater som Tableau Pulse kan överväga att korrelera till mätvärdet.De här kandidaterna är mätvärdesdefinitioner som du anser vara relaterade till mätvärdet och som förväntas röra sig på likartade eller mycket olikartade sätt.

![Alternativ för att välja korrelationskandidater](/tableau/current/sv-se/online/sv-se/Img/pulse_insight_correlated_metric_candidates.png)

Mer information om hur du konfigurerar korrelerade mätvärden finns i [Konfigurera insikter](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#configure-insights).

#### Håll dig uppdaterad med Tableau Pulse-insikter och aviseringar i Tableau-appen för Microsoft Teams

Nu finns det ännu fler Tableau Pulse-funktioner i Tableau-appen.

- Insiktssammanfattning: Titta på insiktssammanfattningen på startsidan för Tableau Pulse för att få en översikt över viktiga förändringar i data.
- Aviseringar: Visa aviseringar för ogynnsamma förändringar av de mätvärden du följer.
- Mätvärdesinsikter på önskat språk: De insikter som visas för enskilda mätvärden speglar automatiskt det språk som angetts för Microsoft Teams.Tänk på att insiktssammanfattningen använder det språk som angetts för Tableau-appen, vilket är en annan inställning än språkinställningen för Microsoft Teams.

![Tableau Pulse i Microsoft Teams-appen](/tableau/current/sv-se/online/sv-se/Img/pulse_teams_app.png)

Information om Tableau-appen för Microsoft Teams finns i [Installationsguide: Tableau-appen för Microsoft Teams](https://github.com/tableau/tableau-app-msft-teams) (på engelska).

### Tillagt 7 augusti 2025

#### Visa mål eller tröskelvärden i diagrammet med mätvärdesfördelning

På fliken Fördelning för ett mätvärde kan du ändra diagraminformationen så att den visar mål- eller tröskeldata.Det här alternativet visas bara om det finns ett datakällsmål eller -tröskelvärde i definitionen för ett mätvärde.Du kan inaktivera det här alternativet genom att justera insikten Fördelning av mål och tröskelvärde i insiktsinställningarna för en mätvärdesdefinition.Mer information om hur du justerar insikter finns i [Konfigurera insikter](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#configure-insights).Mer information om mätvärdesinformation finns i [Utforska mätvärden i detalj, justera tidsintervall eller använda filter](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#explore-detail).

![Alternativ för diagraminformation](/tableau/current/sv-se/online/sv-se/Img/pulse_chart_detail.png)

#### Få Slack-aviseringar utanför cykeln

Om Tableau Pulse identifierar en avisering en dag när du enligt schemat inte ska få någon Slack-sammanfattning så får du nu ett Slack-meddelande med den aviseringen.Tableau Pulse kontrollerar de mätvärden som du följer var 24:e timme för att se om de har gått in i ett ogynnsamt intervall eller om det finns en ny ogynnsam trend för data.De dagar då du får en Slack-sammanfattning visas aviseringen överst i sammanfattningen i stället för som ett separat meddelande.Mer information om aviseringar finns i [Få Tableau Pulse-aviseringar](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm).

![Tableau Pulse-avisering i Slack](/tableau/current/sv-se/online/sv-se/Img/pulse_slack_alert.png)

### Tillagt 24 juli 2025

#### Få tröskelvärdesaviseringar

När ett mätvärde som du följer går in i ett ogynnsamt intervall får du ett meddelande via e-post, Slack och Tableau Mobile, och det visas en avisering på Tableau Pulse-platsen.Mer information finns i [Få Tableau Pulse-aviseringar](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm).

![Avisering om passerat tröskelvärde](/tableau/current/sv-se/online/sv-se/Img/pulse_threshold_crossed_alert.png)

#### Ställa in ett ogynnsamt intervall för tröskelvärde

Definiera om ett mätvärde bör ligga över eller under ett tröskelvärde.Du kan ange ett ogynnsamt intervall för både datakällströskelvärden och manuella tröskelvärden.När det aggregerade värdet för ett mätvärde går in i det ogynnsamma intervallet genererar Tableau Pulse en tröskelvärdesavisering.Mer information finns i [Konfigurera mål och tröskelvärden för datakällor](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#ds-goal) och [Skapa ett manuellt mål eller tröskelvärde](https://help.tableau.com/current/online/sv-se/pulse_goals.htm#create-goal).

![Inställning för ogynnsamt intervall för tröskelvärde](/tableau/current/sv-se/online/sv-se/Img/pulse_threshold_unfavorable_range.png)

#### Söka efter och sortera mätvärdesdefinitioner

På fliken Bläddra bland mätvärden väljer du sökikonen för att söka i listan med mätvärdesdefinitioner.Välj kolumnrubriken Certifierad, Mätvärdesdefinition eller Mätvärden beroende på vilken du vill sortera efter.

![Söka efter mätvärdesdefinitioner](/tableau/current/sv-se/online/sv-se/Img/pulse_search_definitions.png)

### Tillagt 10 juli 2025

#### Få insikter för flera mätvärden med mätvärdesöverskridande analys

Enhanced Q&A (Upptäck) har nu stöd för mätvärdesöverskridande analys, vilket gör att du kan jämföra mätvärden sida vid sida och visa betydelsefulla mönster.Funktionen kan lyfta fram delade inflytanden, identifiera när trender rör sig tillsammans eller i motsatta riktningar, flagga entiteter som är utstickare i flera mätvärden och identifiera mätvärden som tillsammans ligger över eller under förväntade intervall – allt i ett och samma svar på naturligt språk.Mer information finns i [Ställa frågor och hitta insikter i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm).

### Tillagt 5 juni 2025

#### Håll dig informerad med e-postmeddelanden om aviseringar utanför cykeln

Tableau Pulse skickar nu ett e-postmeddelande om programmet identifierar aviseringar dagar då du inte är schemalagd att få sammandrag.Tidigare skickades aviseringar endast som en del av sammandrag.Om din sammandragsfrekvens var inställd på veckovis eller månadsvis fick du inga e-postmeddelanden om aviseringar från dagar utan sammandrag.Mer information om aviseringar finns i [Få Tableau Pulse-aviseringar](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm).

![E-postmeddelande om Tableau Pulse-avisering](/tableau/current/sv-se/online/sv-se/Img/pulse_alert_email.png)

### Tillagt 22 maj 2025

#### Ställ in tröskelvärden för mätvärden

Mät hur ett mätvärde presterar i förhållande till ett tröskelvärde genom att ställa in en datakälla eller ett manuellt tröskelvärde.Tröskelvärden för datakällor är dynamiska värden som du ställer in för en mätvärdesdefinition.Manuella tröskelvärden är ett enskilt statiskt värde som du ställer in för ett enskilt mätvärde.Alla som visar ett mätvärde kan se tröskelvärdet.Mer information finns i [Konfigurera mål och tröskelvärden för datakällor](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#ds-goal) och [Sätta manuella mål och tröskelvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_goals.htm).

![Tröskelvärde inställt på ett mätvärde](/tableau/current/sv-se/online/sv-se/Img/pulse_threshold.png)

### Tillagt 7 maj 2025

#### Ställa in en anpassad kalender

Om den gregorianska standardkalendern inte passar organisationens data kan du ställa in en anpassad kalender.Nu har du möjlighet att konfigurera kalendrar som exempelvis en 4-5-4-handelskalender.Tableau Pulse aggregerar mätvärdesdata för olika tidsintervall och jämförelseperioder utifrån den anpassade kalendern.Mer information finns i [Ställa in en anpassad kalender](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#custom-calendar).

![Inställningar för anpassad kalender](/tableau/current/sv-se/online/sv-se/Img/pulse_custom_calendar.png)

#### Ställ frågor baserat på dimensionsmedlemmar i Enhanced Q&A (Upptäck)

Låt användarna få utlopp för sin nyfikenhet genom att utforska olika regioner, segment eller tidsperioder – allt på naturligt språk i Enhanced Q&A (Upptäck).Funktionen Upptäck kan nu hantera frågor som filtrerar mätvärden baserat på dimensionsvärden (region, produkt, segment) eller jämför dimensionsmedlemmar (väst kontra öst) för att identifiera betydelsefulla mönster.

Du kan till exempel skriva ”Visa försäljning för Kalifornien” eller ”Jämför APAC med EMEA” för att automatiskt utöka din utforskning till den fullständiga uppsättningen av kompatibla mätvärden.Mer information finns i [Ställa frågor och hitta insikter i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm#top).

![Sidan Upptäck med en fråga om dimensionsmedlemmar för kontextomfattning](/tableau/current/sv-se/online/sv-se/Img/pulse_discover_dimension_question.png)

#### Ställ frågor och få svar på det språk du föredrar med Enhanced Q&A (Upptäck)

Enhanced Q&A (Upptäck) har nu stöd för frågor och svar på flera språk, baserat på de språk som stöds av Tableau Cloud.Förslag på frågor, uppföljningsfrågor och insiktssammanfattningar anpassas efter platsens språkinställning.Upptäck identifierar inmatningsspråket när du ställer frågor och returnerar språkmodellsvar på samma språk – även om det skiljer sig från platsens eller datans språk.Mätvärdesnamn och filter står alltid på det ursprungliga språket för tydlighet och enhetlighet.Mer information finns i [Stöd för frågor och svar på flera språk i Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm#Multilin).

![Enhanced Q&A (Upptäck)-sida med en insiktssammanfattning och fråga på spanska](/tableau/current/sv-se/online/sv-se/Img/pulse_discover_multilingual.png)

### Tillagt 24 april 2025

#### Certifiera mätvärdesdefinitioner

Informera andra om att en mätvärdesdefinition är tillförlitlig och rekommenderas genom att certifiera den.Ett certifieringsmärke visas på mätvärden som bygger på certifierade definitioner.Märket talar om för användarna att de kan känna sig trygga med att använda dessa mätvärden för att fatta affärsbeslut.

Du certifierar en mätvärdesdefinition i det nya styrningssteget som ingår i att redigera eller skapa definitioner.De befintliga behörighetsinställningarna för mätvärdesdefinitioner har också flyttats till styrningssteget.Mer information finns i [Konfigurera styrning](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#configure-governance).

![Reglage för certifierad definition](/tableau/current/sv-se/online/sv-se/Img/pulse_certified_definition.png)

### Tillagt 10 april 2025

#### Anpassa mätvärdena i en insiktssammanfattning

När du följer ett mätvärde kan viktiga förändringar av det mätvärdet visas i insiktssammanfattningen överst på startsidan för Tableau Pulse samt i Slack- och mejlsammanfattningar.Nu kan du anpassa de här sammanfattningarna ytterligare genom att dölja mätvärden.När du döljer ett mätvärde tas insikter om just det mätvärdet bort från sammanfattningen utan att du slutar följa mätvärdet.Mer information finns i [Anpassa startsida och sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#Grouping).

### Tillagt 27 mars 2025

#### Ange ett anpassat jämförelsedatum för mätvärden

För mätvärden som filtreras till I dag eller I går åsidosätter en anpassad jämförelse en jämförelse med föregående dag eller samma dag för ett år sedan.Med det här jämförelsealternativet kan du jämföra data för händelser som inte infaller på samma datum varje år.Mer information finns i [Ställa in en anpassad dagsjämförelse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#custom-daily).

![Inställningar för anpassad dagsjämförelse och referensdatum](/tableau/current/sv-se/online/sv-se/Img/pulse_custom_comparison.png)

#### Välja antal decimaler för mätvärden

Om data alltid måste formateras med samma antal decimaler kan du välja det exakta antalet, från 0 till 5.Som standard avgör Tableau Pulse automatiskt hur många decimaler som ska visas och högre värden visas med färre decimaler.Mer information finns i [Definiera mätvärdesalternativ](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#options).

![Decimalalternativ 0 till 5](/tableau/current/sv-se/online/sv-se/Img/pulse_decimal_places.png)

Tillagt 13 mars 2025

#### Hitta fler insikter med Enhanced Q&A (Tableau+)

Med Enhanced Q&A (Upptäck) är det enklare att utforska insikter i olika grupper med affärskritiska mätvärden och sedan undersöka dem närmare på sidan Upptäck.När mätvärden i Tableau Pulse grupperas efter datakälla, definition eller tidsintervall använder funktionen Upptäck statistiska algoritmer för att undersöka grupperade mätvärden och hitta insikter som är relevanta, intressanta och värda att undersöka.

![Sidan Upptäck i Tableau Pulse med kortfattad insiktstext, mätvärdeskällor och ny fråga som skrivits av en användare](/tableau/current/sv-se/online/sv-se/Img/pulse_discover_intro.png)

Enhanced Q&A bidrar med viktiga insikter, relevanta visualiseringar, källhänvisningar och förslag på uppföljningsfrågor som hjälper dig att fördjupa dig.Eftersom funktionen drivs av AI i Tableau kan du ställa frågor med dina egna ord för att få relevanta svar om data på ett naturligt språk.

Enhanced Q&A (Upptäck) är en funktion i Tableau Pulse som ingår i licenstypen Tableau+ på både webben och mobilen.Enhanced Q&A (Upptäck) måste vara aktiverat i platsinställningarna för Tableau Cloud och kräver en anslutning till en Salesforce-organisation som har generativ AI med Einstein konfigurerat för den valda Salesforce-organisationen.Mer information finns i [Ställa frågor och hitta insikter i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm) och [Aktivera Tableau Agent i Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-enhancedQA-discover).

#### Bättre semantiska matchningar på alla språk för Ask Q&A

Om du aktiverar den här inställningen förbättras den semantiska matchningen för alla språk när du använder Ask Q&A.När den här inställningen är aktiverad skickas frågor och insiktstexter till OpenAI som en del av den semantiska matchningen.Alla anrop till OpenAI går via [Einstein Förtroendelager](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).Mer information finns i [Aktivera bättre semantiska matchningar för Ask Q&A i Tableau](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-better-semantic-match-ask).

#### Få aviseringar om nya ogynnsamma trender

Om Tableau Pulse identifierar en ny ogynnsam trend i data för ett mätvärde som du följer får du en avisering om den trenden via mejl och i Slack-sammanfattningar.Om du använder Tableau Mobile får du även ett meddelande på mobilenheten.Mer information finns i [Få Tableau Pulse-aviseringar](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm).

![Pulse-avisering för ny ogynnsam trend i Tableau Mobile](/tableau/current/sv-se/online/sv-se/Img/pulse_mobile_alert.png)

#### Styra vem som kan skapa mätvärdesdefinitioner från en datakälla

Det finns en ny behörighet för Skapa mätvärdesdefinitioner för datakällor.Med den här funktionen kan du nu styra vem som kan skapa mätvärdesdefinitioner från en datakälla och vem som kan visa mätvärden som använder den datakällan var för sig.Mer information finns i [Behörigheter för att skapa mätvärdesdefinitioner](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#permissions-create-definition).

![Datakällsbehörighet för Skapa mätvärdesdefinitioner](/tableau/current/sv-se/online/sv-se/Img/pulse_data_source_permission.png)

#### Anpassa när Tableau Pulse börjar generera sammanfattningar

Platsadministratörer för Tableau kan ställa in den tid då Tableau Pulse börjar generera mejl och Slack-sammanfattningar.På så sätt speglar sammanfattningarna de senaste uppgifterna när data uppdateras vid en specifik tidpunkt.Mer information finns i [Konfigurera sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#digest-time).

![Platsinställning för sammanfattningens starttid](/tableau/current/sv-se/online/sv-se/Img/pulse_digest_site_setting.png)

#### Ställa in aggregeringstyp för datakällsmål

Du kan nu välja hur Tableau Pulse aggregerar data för ett datakällsmål.Mätvärden kan aggregeras som en summa, ett medelvärde, median, maximum eller minimum och dimensioner kan aggregeras som antal eller antal (distinkt) för att producera ett mätvärde.Tidigare aggregerades alla datakällsmål som en summa.Dessutom kan du nu ställa in datakällsmål för mätvärdesdefinitioner oavsett vilken aggregering de använder.Tidigare kunde du bara skapa datakällsmål för mätvärdesdefinitioner där mätvärdet aggregerades som en summa eller antal.Mer information finns i [Konfigurera mål och tröskelvärden för datakällor](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#ds-goal).

![Val av aggregering för datakällsmål](/tableau/current/sv-se/online/sv-se/Img/pulse_ds_goal_aggregation.png)

#### Skapa ett avancerat datakällsmål

Med den avancerade redigeraren kan du skapa datakällsmål i den välbekanta Tableau-miljön.Du kan använda den avancerade redigeraren för att skapa mål som bygger på beräknade fält.Mer information finns i [Konfigurera mål och tröskelvärden för datakällor](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#ds-goal).

![Alternativ för avancerat mål för datakällsmål](/tableau/current/sv-se/online/sv-se/Img/pulse_ds_goal_advanced.png)

Lades till januari 2025

#### Datakällsmål i Tableau Pulse

När du skapar eller redigerar en mätvärdesdefinition kan du ställa in ett mål som använder ett fält från datakällan för att ange målvärdena.Detta mål visas på mätvärdena baserat på definitionen och summeras baserat på ett mätvärdes tidsintervall.Mer information finns i [Konfigurera mål och tröskelvärden för datakällor](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#ds-goal) och [Krav på datakälla för mätvärdesdefinitioner](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#ds-requirement-goals).

#### Tableau Pulse finns på 14 språk

Tableau Pulse speglar nu det språk och den språkzon som ställts in av användaren i Tableau Cloud och det språk som ställts in för enheten i Tableau Mobile.Tableau har stöd för engelska (USA), engelska (Storbritannien), franska (Frankrike), franska (Kanada), tyska, italienska, spanska, brasiliansk portugisiska, svenska, japanska, koreanska, traditionell kinesiska, förenklad kinesiska och thailändska.Mer information finns i [Tekniska specifikationer för Tableau Cloud](https://www.tableau.com/sv-se/products/techspecs).

#### Tableau Pulse-länkar till relaterat innehåll

När du skapar eller redigerar en mätvärdesdefinition kan du lägga till länkar till relaterat innehåll.De här länkarna visas på varje mätvärdes sida Utforska insikter.Överväg att inkludera länkar till relaterade instrumentpaneler, Slack-kanaler eller arbetsflöden så att det blir lättare för andra att göra uppföljningar.Mer information finns i [Konfigurera kärndefinitionen](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#create).

#### Ny kantstil för instrumentpanelsobjekt i Tableau Pulse

När du bäddar in ett mätvärde på en instrumentpanel kan du välja stilalternativ i Tableau Pulse så att instrumentpanelsobjekten liknar mätvärdeskorten med rundade hörn i Tableau Pulse.Utan det här stilalternativet liknar mätvärdena på en instrumentpanel andra kantlösa instrumentpanelsobjekt.Mer information finns i [Lägga till mätvärden på instrumentpaneler och skapa mätvärden från instrumentpaneler](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#dashboard-object).

Lades till december 2024

#### Stänga av insikten Oväntade värden i Tableau Pulse

I inställningarna för mätvärdesdefinition (fliken Insikter) kan du stänga av insikten Oväntade värden för att dölja textbeskrivningen och det förväntade intervallet (blåtonat i diagrammet).Mer information finns i [Insiktstyper i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_insights_platform_insight_types.htm#InsightTypesList).

Lades till november 2024

#### Inställningen Personlig insiktsrankning i Tableau Pulse

Administratörer kan inaktivera eller aktivera personlig insiktsrankning i Tableau Pulse i platsinställningarna, oberoende av inställningen för att driftsätta Tableau Pulse.Mer information finns i [Stäng av personlig insiktsrankning](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#PersonalizedInsightRankingSet).

Lades till september 2024

#### Valutainställning i Tableau Pulse

När du ställer in en definition på att använda nummerformatet för valutor kan du nu ställa in vilket lands valuta som ska användas. Tableau Pulse visar vald valutasymbol och valt nummerformat.

### Lades till augusti 2024

#### Instrumentpanelsobjekt i Tableau Pulse

Nu kan du lägga till Pulse-mätvärdesobjekt på instrumentpaneler.När du lägger till det här objektet kan du välja bland mätvärden som är kopplade till samma publicerade datakällor som används av arbetsboken.Mer information finns i [Lägga till mätvärden på instrumentpaneler och skapa mätvärden från instrumentpaneler](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#dashboard-object).

#### Gruppera och sortera i Tableau Pulse

Anpassa Tableau Pulse-startsidan och sammanfattningarna genom att sortera och gruppera mätvärden.Nu kan du sortera mätvärden baserat på hur nyligen du började följa dem eller gruppera mätvärden som delar en mätvärdesdefinition eller en datakälla.Mer information finns i [Anpassa startsida och sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#Grouping).

#### Tableau Pulse-mål

Skapa ett mål i Tableau Pulse för att spåra ett mätvärdes förlopp mot det målet.När ett mål har skapats ser du förloppet mot det målet i Tableau Pulse-sammanfattningarna och på Tableau Pulse-startsidan.Mer information finns i [Sätta manuella mål och tröskelvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_goals.htm).

#### Förbättrad frågeupplevelse för att utforska insikter i Tableau Pulse

Ställ fler frågor om ett mätvärde för att få förslag på insikter som bygger på samma mätvärdesdefinition.Du kan ställa frågor som justerar detaljnivån för tid och använder dimensionsfilter för den aktuella mätvärdesvyn.Du kan till exempel skriva ”Försäljningen i Kalifornien förra veckan”, ”Zooma in på teknik” eller ”Hur såg det ut igår?”.Mer information finns i [Så här hanterar Tableau Pulse språkteknologi med frågor och svar som alla kan använda](https://www.tableau.com/sv-se/blog/how-tableau-pulse-approaches-nlp-with-qa) (på engelska).

#### Tableau Pulse-app för Salesforce

Tableau Pulse-appen för Salesforce kopplar Salesforce-organisationen till Tableau, skapar mätvärden utifrån Salesforce-data och visar dessa mätvärden i Salesforce.Mer information finns i [Konfigurera Pulse-appen för Salesforce](https://help.tableau.com/current/online/sv-se/pulse_salesforce.htm).

Lades till juli 2024

#### Minsta detaljnivå för tid i Tableau Pulse

Du kan nu ställa in en minsta detaljnivå för tid för en mätvärdesdefinition, vilket begränsar de tidsintervall som användare kan välja när de filtrerar för att skapa mätvärden.Detta hindrar användarna från att välja tidsintervall som skulle resultera i ett tomt diagram på grund av att det saknas data för tidsperioden.Mer information finns i [Definiera mätvärdet](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#Define).

#### Veckostart baserat på datakälla i Tableau Pulse

Om den datakälla som ett mätvärde ansluter till har en annan veckostart än standardvärdet (söndag) speglar mätvärdet den startdagen.Den dagen visas som den första dagen i veckan för mätvärdesdiagram och insikter som rör veckovärden.

#### Begränsa redigering av mätvärdesdefinitioner i Tableau Pulse

Du kan begränsa vem som kan redigera eller ta bort en mätvärdesdefinition så att bara specifika användare och grupper har åtkomst.Mer information finns i [Begränsa redigering för definitioner och manuella mål och tröskelvärden](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#edit-permissions).

#### Insiktstypen Utstickare på postnivå i Tableau Pulse

En ny insiktstyp, Utstickare på postnivå, finns nu så att du enkelt kan identifiera utstickare i data som påverkar mätvärdena.Den här insiktstypen visar extremt höga eller låga värden för ett mätvärde när det gäller värden på radnivå för mätvärdet under en viss tidsperiod.Mer information finns i [Insiktstyper i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_insights_platform_insight_types.htm#InsightTypesList).

#### Inställning för insikter om utstickare i Tableau Pulse

Aktivera eller inaktivera insiktstypen Utstickare på postnivå för att styra om Tableau Pulse letar efter extremt höga eller låga värden i data.Mer information finns i [Konfigurera insikter](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#configure-insights).

Lades till juni 2024

#### Datumförskjutningar i Tableau Pulse

Du kan nu lägga till en datumförskjutning till mätvärdesdefinitioner för att ändra den sista punkten i tidsserien från ”Idag” till ett visst antal dagar i det förflutna.Mer information finns i [Definiera mätvärdet](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#Define).

#### Förbättringar av justerbara mätvärdesfilter i Tableau Pulse

De alternativ för mätvärdesfilter som du kan välja visar nu endast relevanta värden när definitionsfilter har tillämpats på en mätvärdesdefinition.Detta innebär att om en mätvärdesdefinition har ett definitionsfilter inställt för att begränsa data till en viss region, till exempel, kommer endast orter i den regionen att visas som alternativ för justerbara mätvärdesfilter.

#### Personlig insiktsrankning i Tableau Pulse

Förbättra din insiktsupplevelse genom att låta Tableau Pulse veta vilka insikter du tycker är mest värdefulla.Din feedback i form av en tumme upp eller en tumme ner om insikter påverkar vilka insikter som visas först.

#### Tableau Pulse-diagram i Slack

När du går igenom Tableau Pulse-sammanfattningar i Slack kommer du nu att se ett miniatyrdiagram som visar data för den perioden.

Lades till mars 2024

#### Förbättrade mätvärdesrekommendationer för instrumentpaneler i Tableau Pulse

När du utforskar rekommenderade mätvärden för instrumentpaneler visar Tableau nu mer relevanta och informativa rekommendationer.Dessutom visas nu beräknade fält från datakällan i rekommendationer.

#### Föraggregerade fält i mätvärdesdefinitioner i Tableau Pulse

När du skapar en definition kan du nu välja ett fält som är föraggregerat i datakällan och använda det som mätvärde.

#### Tillämpade filter för mätvärden i Tableau Pulse

När du går till sidan Utforska insikter för ett mätvärde visas nu de specifika filtren som tillämpas på det mätvärdet ovanför diagrammet.

#### Förbättrade navigeringsalternativ i Tableau Pulse

Tableau Pulse-rutan (i det övre vänstra hörnet av sidan Utforska insikter) innehåller nu listrutealternativ för att navigera till Tableau Clouds startsida och mätvärden du följer.

#### Ad hoc-frågor för insikter i Tableau Pulse

I den guidade insiktsupplevelsen klickar du på knappen Fråga och anger dina egna frågor relaterade till insikterna som visas för ett mätvärde.Ta emot semantiskt matchade förslag för fler insikter.Mer information finns i [Så här hanterar Tableau Pulse språkteknologi med frågor och svar som alla kan använda](https://www.tableau.com/sv-se/blog/how-tableau-pulse-approaches-nlp-with-qa) (på engelska).

Lades till februari 2024

#### Följa mätvärden i Tableau Pulse

Justera filtervärden och följ olika mätvärden baserade på samma definition.När du följer ett mätvärde bevaras tidsperioden och filtervalen på dina Tableau Pulse-startsida och i sammanfattningar.Mer information finns i [Följa mätvärden](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#follow).

#### Guidade insikter i Tableau Pulse

Tableau Pulse ger dig möjlighet att utforska data genom frågor för varje insikt som funktionen upptäcker för ett mätvärde.När du klickar dig igenom de föreslagna frågorna om dina data visas svaren i lättlästa diagram med insikter om underliggande data.Mer information finns i [Utforska mätvärden i detalj, justera tidsintervall eller använda filter](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#explore-detail).

#### Insiktsplattformen i Tableau Pulse

Insiktsplattformen upptäcker automatiskt drivkrafter, trender, bidragsgivare och utstickare för mätvärden.Den flaggar och beskriver proaktivt viktiga insikter på ett naturligt språk och med hjälp av visuella förklaringar.Du hittar mer information i [Insiktsplattformen och insiktstyperna i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_insights_platform_insight_types.htm).

#### Insiktssammanfattningar i Tableau Pulse

Tableau Pulse ser över de mätvärden som du följer och utnyttjar AI i Tableau för att sammanfatta de viktigaste förändringarna.Insiktssammanfattningar använder en stor språkmodell (LLM) för att ge en personlig översikt i klarspråk.AI i Tableau bygger på Einstein Förtroendelager, vilket innebär att det möjliggör tillförlitliga, etiska och öppna AI-drivna upplevelser utan att kompromissa med datasäkerhet och integritet.Mer information finns i [Insiktssammanfattningar belyser intressanta mätvärden](https://help.tableau.com/current/online/sv-se/pulse_insights_platform_insight_types.htm#insight-summaries).

#### Mätvärdeslager i Tableau Pulse

Mätvärdeslagret tillhandahåller en enda källa till sanning för data.Skapa mätvärdesdefinitioner för att specificera kärnmetadata som mätvärdena baseras på. Justera sedan filter och tidsalternativ för att skapa mätvärden för olika grupper av följare.Mer information finns i [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm).

#### Rekommenderade mätvärden för instrumentpaneler i Tableau Pulse

Få ett försprång i skapandet av mätvärden genom att välja de rekommenderade mätvärdena som visas för Tableau-instrumentpaneler.Mer information finns i [Lägga till mätvärden på instrumentpaneler och skapa mätvärden från instrumentpaneler](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#recommended-metrics).

#### Inställning för driftsättning av Tableau Pulse

Välj att driftsätta Tableau Pulse för en enda grupp användare eller för alla användare på din Tableau-plats.Mer information finns i [Driftsätta Tableau Pulse för en plats](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#site-setting).

#### Inställning för insiktssammanfattningar i Tableau Pulse

Insiktssammanfattningar kan slås på eller av oberoende av platsinställningen som används för driftsättningen av Tableau Pulse.Mer information finns i [AI i Tableau för Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_set_up.htm#tableau-ai).

#### Stöd för räkenskapskalender i Tableau Pulse

Tableau Pulse återspeglar nu räkenskapskalendrar som har ställts in på en datakälla eller på specifika fält i en datakälla.Mer information finns i [Så fungerar räkenskapskalendrar med mätvärden](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#fiscal).

#### Admin Insights i Tableau Pulse

Tableau Pulse-metadata har lagts till i datakällorna för platsinnehåll, användare och prenumerationer för Admin Insights.Administratörer kan använda dessa datakällor för att lära sig mer om definitioner och mätvärden på en plats.Mer information finns i [Använda Admin Insights för att skapa anpassade vyer](https://help.tableau.com/current/online/sv-se/adminview_insights.htm).

#### Primär tidsjämförelse i Tableau Pulse

Du kan nu ställa in en primär tidsjämförelse som en del av en mätvärdesdefinition, och alla mätvärden baserade på definitionen kommer att använda den jämförelsen i sammanfattningar och insikter.Mer information finns i [Definiera mätvärdet](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#Define).