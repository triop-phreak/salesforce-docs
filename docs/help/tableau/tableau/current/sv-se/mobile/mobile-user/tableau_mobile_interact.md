---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ddc84411c4a1e0348f2e543353c98d451d1b7127768da5563e8394cbf8a9a1d2
title: Interagera med data i Tableau Mobile
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/mobile/mobile-user/tableau_mobile_interact.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdd1ce5ddb7a4f9b851e407ff4598ffa06e2f87fd7734a66b0f88fbe7ccda1fd
description: Med Tableau Mobile kan du interagera med vyer och mätvärden som är publicerade i Tableau Server och Tableau Cloud
---
[Hoppa till huvudinnehåll](#main-content)

# Interagera med data i Tableau Mobile

Med Tableau Mobile kan du interagera med vyer och mätvärden som är publicerade i Tableau Server och Tableau Cloud.

## Håll dig uppdaterad med dina Tableau Pulse-mätvärden

**Obs!** Tableau Pulse finns bara för Tableau Cloud. Om du inte ser Tableau Pulse ber du administratören att aktivera det för platsen. Mer information om Tableau Pulse finns i [Om Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_intro.htm).

Få åtkomst till Tableau Pulse-mätvärden som du följer i Tableau Mobile och visa insikter om dina data när du behöver dem. Tableau Pulse är tillgänglig för Tableau Cloud och kombinerar ett mätvärdeslager, där medlemmar i din organisation definierar nyckeltal att spåra, med en insiktsplattform med information om trender, utstickare och andra förändringar av mätvärdena. Mer information om hur du använder Tableau Pulse i Tableau Cloud finns i [Utforska mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm) och [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm).

Välj Pulse i navigeringsmenyn för att öppna Tableau Pulse. När du öppnar Tableau Pulse ser du en sammanfattning av de främsta insikterna för dina mätvärden, tillsammans med ett flöde med alla mätvärden som du följer. Insikterna och mätvärdena som presenteras på den här skärmen lagras offline, så att du kan se de senaste värdena för dina mätvärden även om du inte har någon anslutning. Om du inte ser någon förhandsgranskning offline kan administratören ha stängt av de här förhandsgranskningarna.

![Tableau Pulses startskärm](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_home_revamp_insight_summary.png)

Du kommer inte att se mätvärden om du inte följer några. Om du vill hitta mätvärden att följa loggar du in på Tableau Cloud via en webbläsare och går till Tableau Pulse för att bläddra igenom alla mätvärden på din plats. Mer information finns i [Komma igång med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#get-started-with-tableau-pulse). Om du har platsrollen Creator, platsadministratör – Explorer eller Explorer (kan publicera) kan du även skapa mätvärdesdefinitioner i Tableau Cloud. Mer information finns i [Skapa en mätvärdesdefinition](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm#create-a-metric-definition).

### Utforska insikter

Tryck på ett mätvärde för att öppna dess skärm för insiktsutforskande. Alla mätvärden som du väljer i ett Slack- eller e-postsammandrag öppnas också automatiskt på skärmen för insiktsutforskande i Tableau Mobile. På skärmen för insiktsutforskande kan du växla mellan fliken Översikt, som visar mätvärdets värde under den aktuella perioden, och fliken Uppdelning, som visar hur olika dimensioner bidrar till värdet.

![Skärmen för utforskande av mätvärdesinsikter](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_metric.png)

Välj bland föreslagna frågor under avsnittet Översikt och Uppdelning för att lära dig mer om faktorerna som bidrar till förändringar i dina data. Om det finns några ovanliga förändringar av dina data presenterar Tableau Pulse dem här.

![Frågor och svar om insikter](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_qa.png)

### Justera filter för mätvärden

1. Öppna mätvärdet som du vill filtrera.
2. Välj redigeringsikonen bredvid de aktuella filtren.
3. Justera tidsperioden och välj fält för att filtrera efter de angivna dimensionerna.  
    ![Alternativ för mätvärdesfilter](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_filters.png)
4. Välj Använd filter.

Varje mätvärde i Tableau Pulse representerar en unik kombination av tidsintervall och filter. När du filtrerar ett mätvärde skapar Tableau Pulse ett nytt mätvärde med dessa filter, om det inte redan finns. Följare från det tidigare mätvärdet överförs inte till det nya mätvärdet. Om du vill spåra det nya mätvärdet i dina mejl- och Slack-sammanfattningar och på Tableau Pulse-fliken följer du det.

### Hantera följare

De som följer ett mätvärde ser mätvärdet på sin Tableau Pulse-startsida, i Slack och i e-postsammandrag.

#### Lägga till följare

1. Gå till det mätvärde som du vill hantera och välj menyn Åtgärder (…).
2. Välj Hantera följare.
3. Ange de användar- eller gruppnamn som du vill lägga till och välj sedan Lägg till.

Om du lägger till användare för ett mätvärde som en del av en grupp kommer de inte att kunna ta bort sig själva individuellt. Lägg till användarna som individer för att de ska ha kontroll över vilka mätvärden de följer.

#### Ta bort följare

1. Gå till det mätvärde som du vill hantera och välj menyn Åtgärder (…).
2. Välj Hantera följare.
3. Svep åt vänster på namnet som du vill ta bort och välj sedan Ta bort.

### Dela mätvärden

Tryck på delningsikonen högst upp på skärmen för att dela en länk till ett mätvärde. Den här knappen öppnar delningsalternativen för din mobila enhet. Tableau Pulse har för närvarande inte stöd för delning med personer via Tableau-alternativet som beskrivs under [Dela innehåll](#share).

![Alternativet för mätvärdesdelning](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_share.png)

### Anpassa Pulse-fliken

Du kan anpassa Pulse-fliken i Tableau Mobile genom att sortera och gruppera mätvärden. Sortera mätvärden baserat på hur nyligen du började följa mätvärdet, eller gruppera mätvärden som delar en mätvärdesdefinition eller en datakälla.

1. Välj sorteringsikonen på Pulse-fliken.  
    ![Sorteringsikon med pil](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_sort.png)
2. Välj hur du vill att dina mätvärden ska sorteras, till exempel grupperade efter mätvärdesdefinition och med stigande sortering.
3. Välj Tillämpa för att använda sorteringsordningen i Tableau Mobile eller välj Ange som standardordning för att även tillämpa sorteringsordningen på din Tableau Pulse-webbsida, Slack-sammanfattning och e-postsammanfattning.

### Kolla dina aviseringar

Du får en avisering när ett mätvärde som du följer överskrider ett ogynnsamt tröskelvärde eller uppvisar en ny ogynnsam trend. Mer information om aviseringar finns i [Få Tableau Pulse-aviseringar](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm).

1. Visa fliken Pulse och välj aviseringsikonen som visas i det övre högra hörnet.
    
    ![Aviseringsikon i Pulse](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_alert_icon.png)
2. Fliken Alla aviseringar visar aviseringar som kommit under de senaste 24 timmarna. Om du vill visa mätvärden som du har inaktiverat aviseringar för väljer du fliken Aviseringar av .

### Hantera aviseringar för ett mätvärde

Du kan bestämma vilka enskilda mätvärden du ska få aviseringar för.

#### Inaktivera aviseringar

1. Svep åt vänster på ett mätvärde på fliken Alla aviseringar .
2. Välj Inaktivera. Det här alternativet inaktiverar alla aviseringar för det aktuella mätvärdet.

#### Aktivera aviseringar

1. Svep åt vänster på ett mätvärde på fliken Aviseringar av .
2. Välj Aktivera.

### Konfigurera Tableau-widgeten för att visa mätvärden på hemskärmen

Tableau-widgeten visar upp till två av dina favoritmätvärden från Pulse. Om du vill veta mer om hur du gör för att lägga till widgetar på din enhet läser du avsnittet [Lägg till, redigera och ta bort widgetar på iPhone](https://support.apple.com/sv-se/guide/iphone/iphb8f1bf206/26/ios/26) i iPhone Användarhandbok och [Lägga till appar, genvägar och widgetar på startskärmarna](https://support.google.com/android/answer/9450271) i Android Hjälp.

1. Välj Widget-alternativ från navigeringspanelen i Tableau Mobile.
    
    ![Navigeringspanelen i Mobile med Widget-alternativ markerat](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_options1.png)
2. Mätvärdena under Visningsordning visas i widgeten. Mätvärdena nedanför widget-listan är resten av dina favoritmätvärden. Välj ikonen ≡ för att flytta ett mätvärde längst upp eller längst ned. Om inga mätvärden visas på den här skärmen lägger du till mätvärden som du följer i dina favoriter genom att markera stjärnikonen för ett mätvärde.
    
    ![Widget-alternativ med mätvärden för samtalstid och väntetid i visningssektionen](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_options2.png)
3. Klicka på inställningsikonen längst upp till höger i Widget-alternativ.
4. Stäng av Applås och slå på Aktivera förhandsgranskningar offline. De här inställningarna måste konfigureras så här för att Tableau-widgeten ska synkroniseras med dina data. Om inställningarna har aktiverats eller inaktiverats på administratörsnivå kontaktar du Tableau-administratören för att be om hjälp.
    
    ![Widget-specifik inställningsskärm för Applås och aktivera förhandsgranskningar offline](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_options3.png)
5. Om du har en iOS-enhet visas ytterligare en **Systemåtkomst**\-inställning. Aktivera den här inställningen för att tillåta att Pulse-widgeten synkroniserar med dina data när enheten är låst.

### Dölja och visa Tableau Pulse-rekommendationer

Avsnittet Rekommendationer på fliken Pulse visar mätvärden som trendar. Du kan välja att dölja eller visa det här avsnittet.

1. Om du vill dölja avsnittet med rekommendationer väljer du X på kortet Rekommendationer för dig på fliken Pulse.
2. Om du vill visa avsnittet med rekommendationer igen öppnar du inställningarna för Tableau Mobile och väljer Visa Pulse-rekommendationer.

## Interagera med arbetsböcker och vyer offline

Tableau Mobile lagrar interaktiva förhandsgranskningar av arbetsböcker och vyer som du kan komma åt när du är offline. På så sätt kan du fortfarande visa data om du till exempel är på resande fot och saknar uppkoppling. De här förhandsgranskningarna visas som de senast synkroniserades, så du vet hur aktuella de är.

Förhandsgranskningar genereras för arbetsböcker och vyer som du har angett som startsidor, arbetsböcker och vyer i dina favoriter samt arbetsböcker och vyer som ingår i samlingar som du har lagt till i dina favoriter.

I de här förhandsgranskningarna kan du rulla, panorera och zooma i en visualisering, visa verktygstips för data samt framhäva markeringar. Däremot är följande funktioner inte tillgängliga: filtrering, kombinerade verktygstips för flera valda markeringar, visualisering i verktygstips samt avancerade analyser som trender och referenslinjer.

När du är uppkopplad visas de här förhandsgranskningarna medan den senaste vyn läses in. När det är klart skickas du automatiskt vidare från förhandsgranskningen till den senaste vyn. Om du interagerar med förhandsgranskningen växlas du inte över. Detta är för att du inte ska förlora analyser du gjort. När du är redo att visa den senaste vyn trycker du på pilen i sidfoten för att växla över.

![En visualisering med ett meddelande längst ner om att den senaste vyn är tillgänglig och när den senast synkroniserades.](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_latest_view.png)

Om det inte går att läsa in vyn visas ett felmeddelande med möjlighet att få mer information om felet. Se till att du är uppkopplad och ingår i företagets VPN, vid behov, för att läsa in den senaste vyn.

Du kan aktivera och inaktivera interaktiva förhandsgranskningar i [inställningarna för appen](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_get_started.htm#Change). Tänk på att Tableau Server\-administratörer ibland inaktiverar interaktiva förhandsgranskningar för hela organisationer. Mycket komplexa vyer kan återges som bilder, även om interaktiva förhandsgranskningar stöds. Administratören kan ändra tröskelvärdet för komplexitet. Om du ofta ser statiska bilder kan du be Tableau-administratören att [ändra inställningarna för återgivning på klientsidan](https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_snapshots.htm#optimize-clientside-rendering-with-tableau-server).

## Justera och jämföra mätvärden (utfasat)

**Utfasning av gammal mätvärdesfunktion**

Tableaus gamla funktion Mätvärden togs bort i Tableau Cloud i februari 2024 och i Tableau Server version 2024.2. I oktober 2023 fasade Tableau ut möjligheten att bädda in gamla mätvärden i Tableau Cloud och i Tableau Server version 2023.3. Med Tableau Pulse har vi utvecklat en förbättrad upplevelse i vilken du kan spåra mätvärden och ställa frågor om data. Mer information finns i [Skapa mätvärden med Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_create_metrics.htm). Där kan du lära dig mer om den nya upplevelsen och [Skapa och felsöka mätvärden (utfasad)](https://help.tableau.com/current/online/sv-se/metrics_create.htm) för den utfasade funktionen.

Det här avsnittet hänvisar till en gammal mätvärdesfunktion. Mer information om Tableau Pulse-mätvärden i Tableau Mobile finns i [Håll dig uppdaterad med dina Tableau Pulse-mätvärden](#pulse).

Med hjälp av mätvärden kan du spåra data för viktiga siffror, som försäljning per vecka. Eftersom mätvärdena är optimerade för mobilenheter är de enkla att förstå direkt. Mer information om mätvärden finns i [Skapa och felsöka mätvärden](https://help.tableau.com/current/pro/desktop/sv-se/metrics_create.htm).

I Tableau Mobile (och enbart där) finns det en funktion för mätvärden med vilken du kan justera det datumintervall som visas på mätvärdets tidslinje och ändra jämförelsen. Tack vare de här justeringarna är det enklare att fokusera på de viktigaste data.

1. Öppna ett mätvärde och tryck på knappen Justera och jämför. Den här knappen visas bara för mätvärden med en tidslinje.
2. Under Datumintervall väljer du det intervall du vill visa på tidslinjen.
3. Under Jämför med väljer du det datum som du vill jämföra det aktuella värdet med eller så väljer du Ingen jämförelse. Detta påverkar det ändringsvärde som visas nedanför mätvärdet.
4. Om du vill visa en jämförelserad på mätvärdets tidslinje växlar du Visa jämförelselinje till på.
5. Använd bakåtknappen för att visa ändringarna på mätvärdet.

![Jämförelse mellan två års mätvärdesdata](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_metrics_comparison.png)

### Mätvärden visar data från ägarens perspektiv

När du tittar på ett mätvärde kan de siffror som visas skilja sig från de siffror som visas i den anslutna vyn. Det beror på att vissa vyer filtrerar data baserat på inloggningsuppgifterna för den person som visar dem. Ägarens inloggningsuppgifter används för att hämta data för ett mätvärde, och därför ser du dessa data ur ägarens perspektiv.

## Dela innehåll

När du delar innehåll direkt med andra användare via Tableau får de ett meddelande med en länk till det delade innehållet, och innehållet läggs även till i Har delats med mig, så att de enkelt kan hitta det igen. De här meddelandena kan komma via e-post, i meddelandecenter inuti appar eller i Tableau för Slack-appen om platsen är ansluten till en Slack-arbetsyta.

Så här delar du direkt via Tableau:

1. Välj delningsikonen på det innehåll du vill dela.
2. Välj Med personer via Tableau. Tableau Pulse-mätvärden har inte stöd för alternativet att dela med personer via Tableau.  
    ![Meny med alternativ för att dela](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_share_options.png)
3. Ange namnet på eller användarnamnet för den person som du vill dela innehållet med. Välj sedan användaren i listan. Den här personen måste ha ett konto på den aktuella Tableau-platsen.
4. Tryck på skicka-pilen.

Med de delningsalternativ som visas under Andra alternativ kan du kopiera länken till innehållet eller skicka länken via andra externa appar som du har installerat, men dessa skickar inga meddelanden i Tableau eller Slack-appen och innehållet visas inte i mottagarens ”Har delats med mig”.

När du delar något i Tableau ger det inte mottagaren behörighet att visa det delade innehållet. Användarna kan begära att få åtkomst till innehåll som de inte har behörighet att visa, om åtkomstbegäranden är aktiverade för platsen. Du kan inte konfigurera behörigheter i Tableau Mobile. Använd Tableau Cloud eller Tableau Server med en webbläsare i stället. Mer information finns i [Behörigheter](https://help.tableau.com/current/server/sv-se/permissions.htm).

## Länka från en vy till en annan

Länkar från en Tableau-vy till en annan öppnas direkt i Tableau Mobile i stället för i en webbläsare, och därför behöver du inte växla tillbaka till appen. Detta är särskilt uppskattat i organisationer som använder grupper med instrumentpanelslänkar för att navigera till annat Tableau-innehåll.

## Öppna externa länkar till vyer och mätvärden

Om någon skickar en länk till en vy eller ett mätvärde till dig, eller om du får ett e-postmeddelande med en länk, kan du öppna länken direkt i Tableau Mobile. Tryck på länken. Den öppnas antingen direkt i appen eller i en webbläsare som automatiskt omdirigerar dig till appen. Om det visas en fråga som ber dig bekräfta att du vill öppna länken i Tableau Mobile, så bekräftar du det.

Om du öppnar en länk för en tidigare version av Tableau Server än 2020.2, eller om Tableau-administratören har stängt av den här funktionen, öppnas länken inte automatiskt i appen. Länken öppnas i stället i en webbläsare, där du kan välja Öppna i Tableau Mobile för att öppna den i appen.

![Open in Tableau Mobile banner](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_open_banner.png)

Mer information finns i [Styra djuplänkar för Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_links.htm).