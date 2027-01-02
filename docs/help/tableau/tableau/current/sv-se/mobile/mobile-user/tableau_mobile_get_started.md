---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 90395dc0b5b1532e62e180ec8c0375734f7eb328d0fdad94846d97c732f4c300
title: Komma igång med Tableau Mobile
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f28f46c0d5558c0a1c5deef95d69f1ec71a81b332c2114ae72fe91cfd3eb9e93
description: "Tips: Vill du driftsätta Tableau Mobile för er organisation?Läs driftsättningsguiden för Tableau Mobile"
---
[Hoppa till huvudinnehåll](#main-content)

# Komma igång med Tableau Mobile

> [!TIP]
> 
> **Tips:** Vill du driftsätta Tableau Mobile för er organisation?Läs [driftsättningsguiden för Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_intro.htm).

## Versionsinformation

### Tillagt i oktober 2026

#### Styr Tableau Mobile med rösten

Nu kan du använda röstkommandon för att navigera i Tableau-innehåll och kontrollera dina meddelanden och aviseringar.De här kommandona är för närvarande endast tillgängliga för iOS.Om du vill använda kommandona ska du först aktivera VoiceOver för iOS.En fullständig lista över röstkommandon finns i [Navigera med röstkommandon (endast iOS)](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_explore.htm#voice).

**Varning:** Om du uppgraderar till iOS 27 kan det hända att du inte kan logga in på Tableau Server eller Tableau Cloud.Mer information finns i [Inloggning i Tableau Mobile kan misslyckas på iOS 27](https://help.salesforce.com/s/articleView?id=005460854&type=1) (på engelska).

### Tillagt i augusti 2026

#### Förstå mätvärdesdiagram med skärmläsarsammanfattningar

Med inställningen AI-sammanfattningar för skärmläsare använder Tableau Mobile AI-funktionerna på din enhet för att generera en beskrivning av miniatyrdiagrammen för Tableau Pulse-mätvärden.Beskrivningen innehåller viktig information om diagrammets visuella element för att du ska förstå dina data när du använder VoiceOver på iOS eller TalkBack på Android.Inga av dina data skickas till AI-leverantören.De här beskrivningarna krypteras och lagras säkert på din enhet.Mer information om hur du justerar inställningarna för Tableau Mobile finns i [Ändra inställningar eller växla plats](#Change).

#### Förbereda inför utfasningen av Tableau Mobile for Workspace ONE

Tableau Mobile for Workspace ONE-appen för MAM-system (Mobile Application Management) håller på att fasas ut.Om du använder Tableau Mobile for Workspace ONE-appen kontaktar du administratören för att få hjälp med att byta till en annan app.Mer information om utfasningen finns i [Driftsätta appen med hantering av mobilappar (MAM)](https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management).

### Tillagt i juli 2026

#### Visa dina mätvärden i mörkt läge

Fliken Tableau Pulse använder nu det tema som du har ställt in för Tableau Mobile.Du kan ändra temat i Tableau Mobile-inställningarna.

1. Välj menyikonen (☰) högst upp till vänster på skärmen.
2. Välj Inställningar.
3. Välj Mörkt läge under Tema.

![Fliken Pulse med mätvärden i mörkt läge](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_dark_mode_mobile.png)

#### Undersök datainformation

Nu kan du komma åt datainformation i Tableau Mobile.Datainformation innehåller information om datakällan och fälten som används av en vy samt användningsinformation för vyn.Välj menyn Åtgärder (⋯) i en vy och därefter Visa datainformation för att komma åt datainformation.

Datainformation ingår i Tableau Catalog.Din Tableau-licens måste inkludera Data Management och din administratör måste aktivera Tableau Catalog för din plats för att du ska kunna visa datainformation.Mer information finns i [Om Tableau Catalog](https://help.tableau.com/current/online/sv-se/dm_catalog_overview.htm).

![Menyalternativet Datainformation på en instrumentpanel](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_data_details1.png)![Datainformation som visar vyer av bladet](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_data_details2.png)

#### Synkronisera mätvärden när enheten är låst (endast iOS)

Aktivera den nya Tableau Mobile-inställningen för systemåtkomst för att tillåta att Pulse-mätvärdeswidgeten synkroniserar med dina data även när enheten är låst.Om du inte aktiverar den här inställningen kan widgeten endast synkroniseras när enheten är upplåst.Mer information om widgeten finns i [Konfigurera Tableau-widgeten för att visa mätvärden på hemskärmen](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#widget).

Administratörer kan tillämpa den här inställningen med AppConfig-inställningen `DisableSystemAccessWhenLocked`.Mer information finns i [Anpassa Tableau Mobile med AppConfig](https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_ace.htm).

Den här inställningen är för iOS-enheter.Android-enheter kan synkronisera med dina data när de är låsta utan ytterligare konfiguration.

1. Välj menyikonen (☰) högst upp till vänster på skärmen.
2. Välj Widgetalternativ.
3. Välj inställningsikonen högst upp till höger på skärmen.
4. Aktivera alternativet Systemåtkomst.

![Systemåtkomstinställningen på skärmen för widgetinställningar](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_system_access.png)

### Tillagt maj 2026

#### Svep mellan arbetsblad i en arbetsbok

I arbetsböcker som har flera blad kan du nu använda tre fingrar för att svepa mellan arbetsbladen.Om du vill växla till ett specifikt blad kan du fortfarande använda vyikonen i sidhuvudet för att välja det bladet.

![Svepa mellan blad i arbetsboken Superstore](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_switch_sheets.gif)

### Tillagt i april 2026

#### Övervaka Pulse-mätvärden på hemskärmen

Om du vill hålla ett öga på dina favoritmätvärden från Pulse kan du lägga till Tableau-widgeten på hemskärmen.För att widgeten ska visa Pulse-mätvärden måste du lägga till mätvärden som favoriter och justera appinställningarna så att widgeten kan få åtkomst till dina data.Mer information om hur du konfigurerar inställningar och väljer mätvärden för widgeten finns i [Konfigurera Tableau-widgeten för att visa mätvärden på hemskärmen](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#widget).

![Widget som visar mätvärden för samtalstid och väntetid](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_widget.png)

### Tillagt i januari 2026

#### Inaktivera aviseringar för ett mätvärde

Du får en avisering när ett mätvärde som du följer överskrider ett ogynnsamt tröskelvärde eller uppvisar en ny ogynnsam trend.Om du inte vill få aviseringar för ett visst mätvärde kan du inaktivera aviseringar för det mätvärdet.Du inaktiverar aviseringarna genom att visa åtgärdsmenyn (⋯) för det aktuella mätvärdet och sedan välja Inaktivera aviseringar.Du kan också svepa åt vänster på en avisering och välja Inaktivera.

![Svep åt vänster för att inaktivera aviseringen](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_turn_off_alert.png)

Om du vill visa en lista över de mätvärden som du har inaktiverat aviseringar för kan du välja aviseringsikonen som visas i det övre högra hörnet på startsidan i Pulse och sedan välja fliken Aviseringar av.Om du skulle bestämma dig för att du vill få aviseringar igen kan du svepa åt vänster på ett mätvärde och sedan välja Aktivera.

### Lades till i november 2025

#### Ta emot push-meddelanden om viktiga ändringar i dina mätvärden

Tableau Mobile skickar nu aviseringar i form av push-meddelanden om programmet upptäcker negativa förändringar i de mätvärden som du följer.De här aviseringarna kan bland annat meddela dig när ett mått överskrider ett negativt tröskelvärdesintervall eller när en ny negativ trend upptäcks.Tryck på en avisering om du vill veta mer om de ändringar som skett i dina data.

![Mobilavisering för negativ trend](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_push_notification.png)

Om du vill ta emot push-meddelanden måste du aktivera aviseringar för Tableau-appen på din enhet.Du får de här aviseringarna även om Tableau Mobile-appen är stängd, så länge aviseringar är aktiverade.Om du har en Android-enhet är aviseringarna inaktiverade som standard när du installerar Tableau-appen.

##### Aktivera aviseringar på Android

1. På din Android-enhet navigerar du till Inställningar > Aviseringar > Appaviseringar.
2. Välj Alla appar i menyn.
3. Välj Tableau.
4. Välj Visa oanvända kategorierunder meddelandekategorier.
5. Välj Övriga.
6. Kontrollera att växlingsknappen för Tableau Pulse är påslagen.

##### Aktivera aviseringar på iOS

1. På din iOS-enhet navigerar du till Inställningar > Notiser.
2. Välj Tableau.
3. Kontrollera att reglaget Tillåt notiser är aktiverat.

### Tillagt i augusti 2025

#### Utforska Tableau Pulse-rekommendationer

Läs avsnittet Rekommendationer för dig på fliken Pulse för att utforska mätvärden som trendar.Om du väljer rekommendationsrubriken kommer du till en skärm med fler rekommendationer.På platser med en Tableau+-licensutgåva visas även rekommenderade frågor som du kan ställa med Enhanced Q&A.Mer information om de här rekommendationernas synlighet finns i [Dölja och visa Tableau Pulse-rekommendationer](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#pulse-recommendations).

![mätvärdesrekommendationer från Tableau Pulse](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_recommendations.png)

#### Kom enkelt åt visualiseringar som är kopplade till Snowflake

För visualiseringar där du uppmanas att ansluta till en Snowflake-datakälla sköter Tableau Mobile nu autentiseringen i appen, och du behöver inte öppna en webbläsare för att autentisera.Mer information om hur du konfigurerar en Snowflake-anslutning finns i [Konfigurera OAuth för Snowflake-anslutningar](https://help.tableau.com/current/pro/desktop/sv-se/snowflake_oauth.htm).

### Lades till maj 2025

#### Lägga till och ta bort mätvärdesföljare

Nu kan du hantera följare av mätvärden på Pulse-fliken i Tableau Mobile.Tidigare kunde du själv följa eller sluta följa mätvärden, men inte lägga till andra som följare.

När du ändrar filtreringen av ett befintligt Tableau Pulse-mätvärde skapar du ett nytt mätvärde med den uppsättningen filter, såvida det inte redan finns.Följarna från det tidigare mätvärdet överförs inte till det nya mätvärdet.Lägg till följare så att andra kan spåra det nya mätvärdet.Mer information finns i [Hantera följare](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#followers).

### Tillagt i april 2025

#### Dölja mätvärden från insiktssammanfattningen

Tableau Pulse visar en insiktssammanfattning överst på fliken, där viktiga insikter från de mätvärden du följer lyfts fram.Om du inte vill att Tableau Pulse ska inkludera information om specifika mätvärden i den här sammanfattningen kan du dölja dessa mätvärden.De dolda mätvärdena visas fortfarande i avsnittet med mätvärden som du följer och i sammanfattningar, och du kan när som helst visa dem igen.

Om du vill dölja ett mätvärde går du till fliken Tableau Pulse, trycker på menyn Åtgärder (...) för mätvärdet och väljer Uteslut från insiktssammanfattning.Mätvärdet döljs nästa gång insiktssammanfattningen uppdateras.Den här ändringen gäller insiktssammanfattningarna i mejl- och Slack-sammanfattningar samt de sammanfattningar som visas i Tableau Mobile och Tableau Cloud.Mer information finns i [Anpassa startsidan och sammanfattningar](https://help.tableau.com/current/online/sv-se/pulse_explore_metrics.htm#Grouping).

![Alternativ för att dölja mätvärde](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_muting.png)

#### Justera filter för mätvärden

Nu kan du filtrera efter dimension i Tableau Pulse-mätvärden.Tidigare kunde du visa de här filtren i Tableau Mobile, men du kunde inte justera dem.Mer information finns i [Justera filter för mätvärden](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#time-filter).

![Justera mätvärdesfilter](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_filters.png)

### Lades till mars 2025

#### Få aviseringar om nya ogynnsamma trender

Om Tableau Pulse identifierar en ny ogynnsam trend i data för ett mätvärde som du följer får du en avisering om detta på din mobilenhet.Mer information finns i [Få aviseringar om Tableau Pulse-insikter](https://help.tableau.com/current/online/sv-se/pulse_alerts.htm).

![Avisering om ny ogynnsam trend i Tableau Pulse](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_alert.png)

#### Hitta fler insikter med Enhanced Q&A (Tableau+, endast på engelska)

Med Enhanced Q&A (Upptäck) är det enklare att hitta insikter i olika grupper med affärskritiska mätvärden och sedan undersöka dem närmare på sidan Upptäck.Eftersom funktionen drivs av AI i Tableau kan du ställa frågor med dina egna ord för att få svar om data.

När mätvärden i Tableau Pulse grupperas efter datakälla, definition eller tidsintervall använder funktionen Upptäck en statistisk algoritm för att undersöka grupperade mätvärden och hitta insikter som är relevanta, intressanta och värda att undersöka.

Enhanced Q&A finns som en premiumfunktion i Tableau+.Om du vill komma åt Enhanced Q&A i Tableau Mobile väljer du Utforska mer för en grupp mätvärden.Mer information finns i [Ställa frågor och hitta insikter i Tableau Pulse](https://help.tableau.com/current/online/sv-se/pulse_ask_discover_qa.htm).

![Enhanced Q&A i Tableau Pulse](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_discover.png)

### Lades till december 2024

#### Visa fler Pulse-mätvärden på din telefon

En förnyad layout av Pulse-fliken visar fler mätvärden på skärmen, så att du snabbt kan få en överblick över dina data.Den här kompakta layouten är tillgänglig för telefoner.

![Pulse-fliken i Tableau Mobile, som visar fem mätvärden.](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/pulse_mobile_home_revamp_multi_metrics.png)

### Lades till oktober 2024

#### Växla mellan Tableau Cloud-platser

Platsväxlaren är nu tillgänglig för användare som är medlemmar på flera Tableau Cloud-platser.Mer information om hur du växlar plats finns i [Ändra inställningar eller växla plats](#Change).Mer information om hur du förenklar växling mellan de platser som du administrerar finns i [Gör det enkelt för användare att växla plats i Tableau Cloud](https://help.tableau.com/current/mobile/mobile-admin/sv-se/admin_mobile_sso.htm#switch).

### Lades till september 2024

#### Anpassa Pulse-fliken (endast Tableau+)

Du kan nu anpassa Pulse-fliken genom att sortera och gruppera mätvärden för att enkelt hitta de som är viktigast för dig.Mer information finns i [Anpassa Pulse-fliken](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#sort).

### Lades till juli 2024

#### Ställa in Pulse som startsida

Du kan nu ställa in fliken Pulse, Utforska eller Hem som startsida i Tableau Mobile.Mer information finns i [Ställa in en startsida](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_explore.htm#start).

#### Ändra tidsfiltret på mätvärden

När du visar ett mätvärde som du följer kan du nu justera tidsfiltret för att se data från olika perioder.Mer information finns i [Justera filter för mätvärden](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#time-filter).

### Lades till juni 2024

#### Tableau Pulse-påminnelse

Har du någonsin glömt att kontrollera dina data?Tableau Mobile skickar nu en påminnelse när du inte har öppnat Tableau Pulse på ett tag, så att du aldrig missar en insikt.Du kan aktivera eller inaktivera den här typen av påminnelse genom att ändra enhetens aviseringsinställningar för Tableau Mobile.

Lades till mars 2024

#### Spåra data och hitta insikter med Tableau Pulse

Tableau Pulse finns nu för alla Tableau Cloud-platser.I Tableau Mobile ser du Tableau Pulse-mätvärden som du följer, så att du kan få personliga insikter när du är på språng.Mer information finns i [Håll dig uppdaterad med dina Tableau Pulse-mätvärden](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#pulse).Tänk på att administratören måste aktivera Tableau Pulse för platsen om du ska kunna komma åt Tableau Pulse via Tableau Mobile.

Lades till januari 2024

#### Prova betaversionen av Tableau Pulse

Tableau Pulse är nu tillgängligt i betaversion för Tableau Mobile.Med Tableau Pulse kan du spåra mätvärden du följer, få insikter och svar på frågor om data.Mer information finns i [Håll dig uppdaterad med dina Tableau Pulse-mätvärden](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#pulse).

Lades till mars 2023

#### Ändra ditt tema till mörkt läge

Vi har lagt till ett nytt tema med mörkt läge till Tableau Mobile.Välj inställningar > Tema för att aktivera mörkt läge.Välj från systemstandarden som respekterar din preferens gällande mörkt läge om det är inställt på systemnivån för ljust läge och mörkt läge.

![Inställningar för teman](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_dark_mode.png)

#### Interagera med underliggande data

När underliggande data visas för en visualisering i Tableau Mobile skapas en interaktiv tabell som kan filtreras per fält.Välj Ladda ner > Data för att se underliggande data, från åtgärdsmenyn (…), i en vy.

Alternativen för Visa data på Tableau Mobile är samma som för Tableau Cloud eller Tableau Server, men optimerade för en mobil skärm.Du måste vara ansluten till Tableau Cloud eller Tableau Server version 2023.1 eller senare för att se den nya upplevelsen med Visa data.Se [Visa underliggande data](https://help.tableau.com/current/pro/desktop/sv-se/inspectdata_viewdata.htm) för mer information om data som visas av Visa data och hur de anpassas.

Lades till oktober 2022

#### Ett snabbare sätt att öppna länkar

Nu när du öppnar en länk till en vy eller ett mätvärde får du automatiskt möjlighet att logga in på den relevanta platsen innan du dirigeras till innehållet.Tidigare visades ett felmeddelande om du inte var inloggad och du var tvungen att logga in manuellt på platsen.Mer information finns i [Öppna externa länkar till vyer och mätvärden](https://help.tableau.com/current/mobile/mobile-user/sv-se/tableau_mobile_interact.htm#deep-links).

## Om Tableau Mobile

Tableau Mobile är en kompletterande app för Tableau Cloud och Tableau Server, som ger dig tillgång till Tableau-platsen när du är på resande fot.Med Tableau Mobile, som finns för Android och iOS, kan du interagera med innehållet på platsen och hitta datainsikter, även offline.

![Hemskärmen för Tableau Mobile](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_home.png)

Tableau Mobile används för att visa visualiseringar, men inte för att skapa dem.Om du vill skapa en visualisering använder du Tableau Cloud eller Tableau Server i en webbläsare.

### Hämta Tableau Mobile

[![Hämta det på Google Play](https://help.tableau.com/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![Ladda ner i App Store](https://help.tableau.com/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/mobile_app_store.png)](https://apps.apple.com/us/app/tableau-mobile/id434633927)

Läs de [tekniska specifikationerna för Tableau Mobile](https://www.tableau.com/sv-se/products/techspecs#mobile) som innehåller mer om kraven för operativsystem och Tableau-versioner.

## Inloggning

När du vill använda Tableau Mobile måste du logga in på ett konto på antingen Tableau Server eller Tableau Cloud.Om du inte har något konto kan du [registrera dig för en gratis testversionTableau Cloud](https://www.tableau.com/sv-se/products/cloud-bi).

Se till att du är ansluten till företagets VPN, om det behövs, innan du loggar in.Om du har upprepade problem att logga in kontaktar du Tableau-administratören.Autentiseringssättet kan variera beroende på Tableau-miljön.

### Tableau Server jämfört med Tableau Cloud

Gå till Tableau-platsen med en webbläsare.Du kan avgöra om du använder Tableau Server eller Tableau Cloud genom att jämföra URL:en i adressfältet med följande exempel.

- En plats på Tableau Server: `https://my-server/#/site/my-site/home`
- En plats på Tableau Cloud: `https://10az.online.tableau.com/#/site/my-site/home`

Du kan inte logga in på Tableau Public (https://public.tableau.com) med Tableau Mobile-appen.Du kan däremot besöka [webbplatsen för Tableau Public](https://public.tableau.com) med mobilenhetens webbläsare.

### Logga in på Tableau Server

1. Om du inte ser inloggningsfönstret väljer du Kom igång i Tableau Mobile.
2. I fältet Server-URL anger du adressen till Tableau Server.Börja med `https://` eller `http://` och sluta innan symbolen `/#`.Exempel: `https://my-server`.
    
    **Obs!** Om du utelämnar `https://` eller `http://` från URL:en använder Tableau Mobile enbart säkra anslutningar (HTTPS).
    
    HTTP används inte när du utesluter `http://`, eftersom det saknar serververifiering och inte kan hålla kommunikation konfidentiell.Om servern använder HTTP måste du ange `http://` i början av URL:en för att ansluta till den servern.
    
    Det kan också visas en lista med anpassade servrar som lagts till av administratören.Välj en av dessa servrar för att logga in.
3. Välj Anslut till server.
    
    Du kommer till serverns inloggningsfönster.Om du inte kan logga in kontaktar du Tableau-administratören för att få hjälp.

### Logga in på Tableau Cloud

1. Om du inte ser inloggningsfönstret väljer du Kom igång i Tableau Mobile.
2. Välj Anslut tillTableau Cloud.
3. Du kommer till inloggningsfönstret för Tableau Cloud.Om du inte kan logga in kontaktar du Tableau-administratören för att få hjälp.

## Ändra inställningar eller växla plats

1. Välj menyikonen högst upp till vänster på skärmen.
2. Välj Inställningar för att ändra standardinställningarna för appen.
    
    ![Öppna inställningarna för Tableau Mobile](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/tableau_mobile_settings.gif)
3. Välj Växla plats och därefter platsen som du vill växla till.Om platsen som du vill växla till inte finns i listan väljer du Logga ut och loggar sedan in på den nya platsen.
    
    ![Menyalternativ för Växla plats](/tableau/current/sv-se/mobile/mobile-user/sv-se/Img/tableau_mobile_site_switch.png)