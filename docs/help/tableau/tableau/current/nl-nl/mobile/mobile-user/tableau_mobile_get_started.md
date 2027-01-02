---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f0716288ec8951fa363909a1a591a994caab90b66f1808ceef50ca3ca00127d6
title: Aan de slag met Tableau Mobile
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/mobile/mobile-user/tableau_mobile_get_started.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_get_started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f524f953acbe77c318fc4e3d1605c6d76f2b195f8129f7f9ef4d32ce3c28099
description: "Tip: wilt u Tableau Mobile implementeren voor uw organisatie?Zie de Implementatiegids voor Tableau Mobile"
---
[Doorgaan naar hoofdinhoud](#main-content)

# Aan de slag met Tableau Mobile

> [!TIP]
> 
> wilt u Tableau Mobile implementeren voor uw organisatie?Zie de [Implementatiegids voor Tableau Mobile](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_intro.htm).

## Releaseopmerkingen

### Toegevoegd in oktober 2026

#### Tableau Mobile bedienen met uw stem

U kunt nu spraakopdrachten gebruiken om door Tableau-inhoud te navigeren en kennisgevingen en meldingen te controleren.Deze opdrachten zijn momenteel alleen beschikbaar voor iOS.Als u deze opdrachten wilt gebruiken, schakelt u eerst VoiceOver voor iOS in.Voor de volledige lijst met spraakopdrachten raadpleegt u [Navigeren met spraakopdrachten (alleen iOS)](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_explore.htm#voice).

**Waarschuwing:** als u een upgrade uitvoert naar iOS 27, kunt u zich mogelijk niet aanmelden bij Tableau Server of Tableau Cloud.Zie [Aanmelden bij Tableau Mobile kan mislukken op iOS 27](https://help.salesforce.com/s/articleView?id=005460854&type=1) voor meer informatie.

### Toegevoegd in augustus 2026

#### Statistiekdiagrammen begrijpen met samenvattingen voor schermlezers

Met de instelling AI-samenvattingen voor schermlezers gebruikt Tableau Mobile de AI-mogelijkheden op uw apparaat om een beschrijving te genereren van de sparkline-diagrammen voor Tableau Pulse-statistieken.De beschrijving bevat belangrijke details over de visuele elementen van het diagram, zodat u uw data kunt begrijpen terwijl u VoiceOver op iOS of TalkBack op Android gebruikt.Geen van uw data worden naar de AI-provider verzonden.Deze beschrijvingen worden versleuteld en veilig op uw apparaat opgeslagen.Zie [Instellingen wijzigen of van site wisselen](#Change) als u wilt bekijken hoe u de instellingen voor Tableau Mobile kunt aanpassen.

#### Voorbereiden op de buitengebruikstelling van de Tableau Mobile voor Workspace ONE-app

De Tableau Mobile voor Workspace ONE-app voor beheersystemen voor mobiele toepassingen wordt buiten gebruik gesteld.Als u de Tableau Mobile for Workspace ONE-app gebruikt, vraag uw de beheerder dan om hulp bij de overgang naar een andere app.Zie [De app implementeren met beheer van mobiele toepassingen](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_intro.htm#deploy-the-app-with-mobile-application-management) voor meer informatie over de buitengebruikstelling van de app.

### Toegevoegd in juli 2026

#### Uw statistieken bekijken in de donkere modus

Het tabblad Tableau Pulse maakt nu gebruikt van het thema dat u voor Tableau Mobile hebt ingesteld.U kunt uw thema wijzigen in de instellingen van Tableau Mobile.

1. Selecteer het menupictogram (☰) in de linkerbovenhoek van het scherm.
2. Selecteer Instellingen.
3. Selecteer bij Thema de optie Donkere modus.

![Tabblad Pulse met statistieken in de donkere modus](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_dark_mode_mobile.png)

#### Datadetails onderzoeken

U hebt in Tableau Mobile nu toegang tot datadetails.Datadetails bevatten informatie over de databron en velden die door een weergave worden gebruikt, evenals gebruiksinformatie voor die weergave.Voor toegang tot datadetails selecteert u in een weergave het menu Acties (⋯) en selecteert u vervolgens Datadetails weergeven.

Datadetails zijn onderdeel van Tableau Catalog.Als u datadetails wilt bekijken, moet uw Tableau-licentie Databeheer omvatten en moet uw beheerder Tableau Catalog inschakelen voor uw site.Zie [Over Tableau Catalog](https://help.tableau.com/current/online/nl-nl/dm_catalog_overview.htm) voor meer informatie.

![Menuoptie Datadetails op een dashboard](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_data_details1.png)![Datadetails die weergaven van het blad tonen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_data_details2.png)

#### Uw statistieken synchroniseren wanneer uw apparaat is vergrendeld (alleen iOS)

Schakel de nieuwe Tableau Mobile-instelling voor systeemtoegang in, zodat de widget Pulse-statistieken ook gesynchroniseerd kan worden met uw data als uw apparaat is vergrendeld.Als u deze instelling niet inschakelt, kan de widget alleen worden gesynchroniseerd wanneer uw apparaat is ontgrendeld.Zie [De Tableau-widget configureren om statistieken op uw startscherm te tonen](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#widget) voor meer informatie over de widget.

Beheerders kunnen deze instelling afdwingen met de AppConfig-instelling `DisableSystemAccessWhenLocked`.Zie [Tableau Mobile aanpassen met AppConfig](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_ace.htm) voor meer informatie.

Deze instelling geldt voor iOS-apparaten.Android-apparaten kunnen zonder aanvullende configuratie met uw data worden gesynchroniseerd wanneer ze zijn vergrendeld.

1. Selecteer het menupictogram (☰) in de linkerbovenhoek van het scherm.
2. Selecteer Widgetopties.
3. Selecteer het instellingenpictogram in de rechterbovenhoek van het scherm.
4. Schakel de schakelaar Systeemtoegang in.

![Instelling voor systeemtoegang op het scherm met widgetinstellingen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_system_access.png)

### Toegevoegd in mei 2026

#### Vegen tussen bladen in een werkmap

In een werkmap met meerdere bladen kunt u nu met drie vingers vegen om van het ene blad naar het andere te gaan.Als u wilt overschakelen op een specifiek blad, kunt u nog steeds het weergavepictogram in de koptekst gebruiken om dat blad te selecteren.

![Vegen tussen bladen in de Superstore-werkmap](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_switch_sheets.gif)

### Toegevoegd in april 2026

#### De Pulse-statistieken monitoren op uw startscherm.

Als u uw favoriete Pulse-statistieken beter in de gaten wilt houden, dan voegt u de Tableau-widget toe aan uw startscherm.Om de Pulse-statistieken in de widget weer te geven, moet u statistieken toevoegen als favorieten en de app-instellingen aanpassen zodat de widget toegang heeft tot uw data.Zie [De Tableau-widget configureren om statistieken op uw startscherm te tonen](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#widget) voor meer informatie over het configureren van de instellingen en het selecteren van statistieken voor de widget.

![Widget met statistieken voor spreektijd en wachttijd](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_widget.png)

### Toegevoegd in januari 2026

#### Meldingen voor een statistiek uitschakelen

U ontvangt een melding wanneer een statistiek die u volgt een ongunstig drempelbereik overschrijdt of een nieuwe ongunstige trend vertoont.Als u voor een specifieke statistiek geen meldingen wilt ontvangen, schakelt u meldingen voor die statistiek uit.U schakelt meldingen uit door het menu Acties (⋯) voor die statistiek te selecteren en daarna Meldingen uitschakelen te selecteren.U kunt ook naar links vegen over een melding en vervolgens Uitschakelen selecteren.

![Naar links vegen om een melding uit te schakelen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_turn_off_alert.png)

Voor een lijst met de statistieken waarvoor u meldingen hebt uitgeschakeld, selecteert u het meldingspictogram in de rechterbovenhoek van de Pulse-startpagina en vervolgens het tabblad Meldingen uit.Als u weer meldingen wilt ontvangen, veegt u naar links over een statistiek en selecteert u Inschakelen.

### Toegevoegd in november 2025

#### Pushmeldingen ontvangen voor belangrijke wijzigingen in uw statistieken

Tableau Mobile stuurt u nu pushmeldingen wanneer het ongunstige wijzigingen detecteert in statistieken die u volgt.Deze meldingen worden onder andere gegeven wanneer een statistiek een ongunstig drempelbereik overschrijdt en wanneer een nieuwe ongunstige trend wordt gedetecteerd.Tik op een melding om meer te weten te komen over deze wijzigingen in uw data.

![Mobiele melding voor ongunstige trend](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_push_notification.png)

Als u pushmeldingen wilt ontvangen, moet u meldingen voor de Tableau-app op uw apparaat inschakelen.U ontvangt deze meldingen ook als de Tableau Mobile-app gesloten is, maar alleen als u meldingen hebt ingeschakeld.Op Android-apparaten worden deze meldingen standaard uitgeschakeld wanneer u de Tableau-app installeert.

##### Meldingen inschakelen op Android

1. Ga op uw Android-apparaat naar Instellingen > Meldingen > App-meldingen.
2. Selecteer Alle apps in het menu.
3. Selecteer Tableau.
4. Selecteer onder de meldingscategorieën de optie Toon ongebruikte categorieën.
5. Selecteer Overige.
6. Zorg ervoor dat de Tableau Pulse\-schakeloptie is ingeschakeld.

##### Meldingen inschakelen op iOS

1. Ga op uw iOS-apparaat naar Instellingen > Meldingen.
2. Selecteer Tableau.
3. Zorg ervoor dat de Sta meldingen toe\-schakeloptie is ingeschakeld.

### Toegevoegd in augustus 2025

#### Ontdek de aanbevelingen van Tableau Pulse

Bekijk het gedeelte 'Aanbevelingen voor u' op het tabblad Pulse om statistieken over trends te bekijken.Als u de kop 'Aanbevelingen' selecteert, wordt u naar een scherm met meer aanbevelingen geleid.Op sites met een Tableau+-licentie-editie ziet u ook aanbevolen vragen die u kunt stellen met de Verbeterde vraag-en-antwoordfunctie.Zie [Aanbevelingen van Tableau Pulse weergeven en verbergen](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#pulse-recommendations) voor informatie over de zichtbaarheid van deze aanbevelingen.

![Aanbevelingen voor Tableau Pulse-statistieken](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_recommendations.png)

#### Gemakkelijk toegang tot visualisaties die verbonden zijn met Snowflake

Voor visualisaties waarbij u verbinding moet maken met een Snowflake-databron, verwerkt Tableau Mobile nu de authenticatie in de app. U hoeft dus geen browser te openen om te authenticeren.Zie [OAuth configureren voor Snowflake-verbindingen](https://help.tableau.com/current/pro/desktop/nl-nl/snowflake_oauth.htm) voor informatie over het instellen van een Snowflake-verbinding.

### Toegevoegd in mei 2025

#### Statistiekvolgers toevoegen en verwijderen

U kunt nu volgers voor statistieken beheren op het tabblad Pulse in Tableau Mobile.Voorheen kon u zelf statistieken volgen of niet meer volgen, maar u kon niet andere gebruikers als volgers toevoegen.

Wanneer u de filters voor een bestaande Tableau Pulse-statistiek wijzigt, maakt u een nieuwe statistiek met die set filters als die nog niet bestaat.Volgers van de vorige statistiek worden niet overgedragen.Voeg volgers toe zodat anderen de nieuwe statistiek kunnen volgen.Zie [Volgers beheren](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#followers) voor meer informatie.

### Toegevoegd in april 2025

#### Statistieken dempen in uw samenvatting van inzichten

Tableau Pulse geeft bovenaan het tabblad een samenvatting van de inzichten weer om zo de aandacht te vestigen op de belangrijkste inzichten van de statistieken die u volgt.Als u niet wilt dat Tableau Pulse informatie over specifieke statistieken in deze samenvatting opneemt, kunt u deze statistieken dempen.De gedempte statistieken worden nog steeds weergegeven in de sectie met gevolgde statistieken en in samenvattingen. Bovendien kunt u het dempen op elk gewenst moment opheffen.

Als u een statistiek wilt dempen, tikt u op het tabblad Tableau Pulse op het actiemenu (...) voor de statistiek en selecteert u Dempen in samenvatting van inzichten.De statistiek wordt gedempt wanneer de samenvatting van inzichten de volgende keer wordt vernieuwd.Deze wijziging is van toepassing op de samenvatting van inzichten in uw e-mail- en Slack-samenvattingen, evenals op de samenvattingen die worden weergegeven in Tableau Mobile en Tableau Cloud.Zie [Uw startpagina en samenvattingen aanpassen](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#Grouping) voor meer informatie.

![Optie Statistiek dempen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_muting.png)

#### Filters voor statistieken aanpassen

U kunt nu filteren op dimensie in Tableau Pulse-statistieken.Voorheen kon u deze filters bekijken in Tableau Mobile, maar u kon ze niet aanpassen.Zie [Filters voor statistieken aanpassen](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#time-filter) voor meer informatie.

![Statistiekfilters aanpassen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_filters.png)

### Toegevoegd in maart 2025

#### Waarschuwingen ontvangen voor nieuwe ongunstige trends

Als Tableau Pulse een nieuwe ongunstige trend detecteert in de data voor een statistiek die u volgt, ontvangt u een melding op uw mobiele apparaat.Zie [Meldingen ontvangen over Tableau Pulse-inzichten](https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm) voor meer informatie.

![Tableau Pulse: nieuwe melding bij ongunstige trend](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_alert.png)

#### Ontdek meer inzichten met de verbeterde vraag-en-antwoordfunctie (Tableau+, alleen Engelstalig)

Met de verbeterde vraag-en-antwoordfunctie (Verkennen) kunt u snel een eenvoudig inzichten verkennen in groepen bedrijfskritische statistieken, en vervolgens op de pagina Verkennen dieper ingaan op de details.Omdat deze optie wordt aangestuurd door AI in Tableau, kunt u vragen stellen in uw eigen woorden en krijgt u antwoorden over uw data.

Wanneer u de statistieken in Tableau Pulse groepeert op databron, definitie of tijdsperiode, gebruikt Verkennen een statistisch algoritme om alle gegroepeerde statistieken te bekijken en inzichten te verkrijgen die relevant, interessant en de moeite van het onderzoeken waard zijn.

Verbeterde vraag- en antwoordfunctie is beschikbaar als Premium-functie van Tableau+.Om toegang te krijgen tot de verbeterde vraag-en-antwoordfunctie op Tableau Mobile, selecteert u Meer verkennen voor een groep statistieken.Zie [Vragen stellen en inzichten ontdekken in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm) voor meer informatie.

![Verbeterde vraag-en-antwoordfunctie van Tableau Pulse](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_discover.png)

### Toegevoegd in december 2024

#### Bekijk meer Pulse-statistieken op uw telefoon

De lay-out van het tabblad Pulse is vernieuwd. Er worden nu meer statistieken op het scherm weergegeven, zodat u snel een overzicht van uw data krijgt.Deze compacte indeling is beschikbaar voor telefoons.

![Tabblad Pulse van Tableau Mobile met 5 statistieken](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_home_revamp_multi_metrics.png)

### Toegevoegd in oktober 2024

#### Schakelen tussen Tableau Cloud-sites

De siteswitcher is nu beschikbaar voor gebruikers die lid zijn van meerdere Tableau Cloud-sites.Zie [Instellingen wijzigen of van site wisselen](#Change) voor meer informatie over het wisselen van site.Om te leren hoe u het wisselen tussen sites mogelijk kunt maken die u beheert, verwijzen wij u naar [Gebruikers gemakkelijk van site laten wisselen op Tableau Cloud](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_sso.htm#switch).

### Toegevoegd in september 2024

#### Het tabblad Pulse aanpassen (alleen Tableau+)

U kunt het tabblad Pulse nu aanpassen door statistieken te sorteren en groeperen, zodat u eenvoudig de statistieken kunt vinden die voor u het belangrijkst zijn.Zie [Het tabblad Pulse aanpassen](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#sort) voor meer informatie.

### Toegevoegd in juli 2024

#### Pulse als uw startpagina instellen

U kunt nu het tabblad Pulse, Verkennen of Start instellen als uw startpagina in Tableau Mobile.Zie [Uw startpagina instellen](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_explore.htm#start) voor meer informatie.

#### Het tijdfilter voor statistieken wijzigen

Wanneer u een statistiek bekijkt die u volgt, kunt u nu het tijdfilter aanpassen om data uit verschillende perioden te bekijken.Zie [Filters voor statistieken aanpassen](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#time-filter) voor meer informatie.

### Toegevoegd in juni 2024

#### Tableau Pulse-herinnering

Bent u ooit vergeten uw data te controleren?Tableau Mobile stuurt nu een herinnering wanneer u Tableau Pulse niet recentelijk hebt geopend. Zo mist u nooit meer een inzicht.U kunt deze herinnering in- of uitschakelen door de meldingsinstellingen van uw apparaat voor Tableau Mobile aan te passen.

Toegevoegd in maart 2024

#### Uw data volgen en inzichten krijgen met Tableau Pulse

Tableau Pulse is nu beschikbaar voor alle Tableau Cloud-sites.In Tableau Mobile ziet u de Tableau Pulse-statistieken die u volgt. Zo hebt u onderweg toegang tot gepersonaliseerde inzichten.Zie [Op de hoogte blijven van uw Tableau Pulse-statistieken](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#pulse) voor meer informatie.Als u toegang wilt tot Tableau Pulse op Tableau Mobile, moet uw beheerder Tableau Pulse voor uw site inschakelen.

Toegevoegd in januari 2024

#### De Tableau Pulse-bètaversie uitproberen

Tableau Pulse is nu als bètaversie beschikbaar voor Tableau Mobile.Met Tableau Pulse kunt u statistieken bijhouden die u volgt, inzichten verkrijgen en antwoorden krijgen op vragen over uw data.Zie [Op de hoogte blijven van uw Tableau Pulse-statistieken](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#pulse) voor meer informatie.

Toegevoegd in maart 2023

#### Uw thema naar de donkere modus wijzigen

We hebben een nieuw donker thema toegevoegd aan Tableau Mobile.Om de donkere modus in te schakelen, selecteert u Instellingen > Thema.Kies uit de standaardinstellingen van het systeem. Deze respecteren uw voorkeuren voor de donkere modus als deze op systeemniveau is ingesteld. Hetzelfde geldt voor de lichte modus.

![Thema-instellingen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_dark_mode.png)

#### Interactie met onderliggende data

Wanneer u de onderliggende data voor een visualisatie in Tableau Mobile bekijkt, ziet u nu een interactieve tabel die u op veld kunt filteren.Om de onderliggende data te bekijken, selecteert u in een weergave vanuit het menu Acties (…) de optie Downloaden > Data.

De weergaveopties voor data op Tableau Mobile zijn hetzelfde als die voor Tableau Cloud of Tableau Server, maar zijn geoptimaliseerd voor een mobiel scherm.U moet verbonden zijn met Tableau Cloud of Tableau Server versie 2023.1 of hoger om de nieuwe ervaring bij het bekijken van data te kunnen gebruiken.Zie [Onderliggende data weergeven](https://help.tableau.com/current/pro/desktop/nl-nl/inspectdata_viewdata.htm) voor informatie over de data die u kunt bekijken bij Data weergeven en hoe u deze kunt aanpassen.

Toegevoegd in oktober 2022

#### Een snellere manier om links te openen

Wanneer u een link naar een weergave of statistiek opent, krijgt u nu automatisch de optie om u aan te melden bij de relevante site voordat u naar de inhoud wordt geleid.Voorheen kreeg u een foutmelding als u niet was aangemeld en moest u zich handmatig aanmelden bij de site.Zie [Externe links naar weergaven en statistieken openen](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#deep-links) voor meer informatie.

## Over Tableau Mobile

Tableau Mobile is de bijbehorende app van Tableau Cloud en Tableau Server en biedt toegang tot uw Tableau-site als u onderweg bent.Tableau Mobile is beschikbaar voor Android en iOS en laat u met de inhoud van uw site communiceren en inzichten in data ontdekken. Zelfs als u offline bent.

![Startscherm van Mobile](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_home.png)

Tableau Mobile is bedoeld voor het bekijken van visualisaties, maar niet voor het maken ervan.Om een visualisatie te maken, gebruikt u Tableau Cloud of Tableau Server in een webbrowser.

### Tableau Mobile downloaden

[![Downloaden op Google Play](https://help.tableau.com/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_google_play.png)](https://play.google.com/store/apps/details?id=com.Tableau.TableauApp)[![Downloaden via de App Store](https://help.tableau.com/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_app_store.png)](https://apps.apple.com/us/app/tableau-mobile/id434633927)

Controleer de [Technische specificaties voor Tableau Mobile](https://www.tableau.com/nl-nl/products/techspecs#mobile) om de vereisten voor het besturingssysteem en de Tableau-versie te bekijken.

## Aanmelden

Om Tableau Mobile te gebruiken, moet u zich aanmelden bij een account van Tableau Server of Tableau Cloud.Als u geen account hebt, kunt u zich [aanmelden voor een proefperiode van Tableau Cloud](https://www.tableau.com/nl-nl/products/cloud-bi).

Voordat u zich aanmeldt, moet u ervoor zorgen dat u verbonden bent met uw bedrijfs-VPN (indien nodig).Als u herhaaldelijk problemen ondervindt bij het aanmelden, neem dan contact op met uw Tableau-beheerder.De manier waarop u zich verifieert is afhankelijk van uw Tableau-omgeving.

### Tableau Server versus Tableau Cloud

Ga met een webbrowser naar uw Tableau-site.Om te bepalen of u Tableau Server of Tableau Cloud gebruikt, vergelijkt u de URL in de adresbalk met de volgende voorbeelden.

- Een site op Tableau Server: `https://my-server/#/site/my-site/home`
- Een site op Tableau Cloud: `https://10az.online.tableau.com/#/site/my-site/home`

U kunt zich niet aanmelden bij Tableau Public (https://public.tableau.com) met de Tableau Mobile-app.U kunt de [Tableau Public-website](https://public.tableau.com/nl-nl) echter wel openen via een mobiele browser.

### Aanmelden bij Tableau Server

1. Selecteer in Tableau Mobile Aan de slag, als u het aanmeldscherm niet ziet.
2. Voer in het veld Server-URL het adres van uw Tableau Server in.Begin met `https://` of `http://` en eindig voor het symbool `/#`.Bijvoorbeeld `https://my-server`.
    
    **Opmerking:** als u `https://` of `http://` weglaat, zal Tableau Mobile vanaf uw URL alleen beveiligde (HTTPS) verbindingen proberen.
    
    HTTP wordt niet gebruikt als u `http://` weglaat, omdat er geen serververificatie is en de communicatie niet vertrouwelijk kan worden gehouden.Als uw server HTTP gebruikt, moet u `http://` aan het begin van uw URL invoeren om verbinding te maken met die server.
    
    Mogelijk ziet u ook een lijst met aangepaste servers die door uw beheerder zijn toegevoegd.Selecteer een van deze servers om u aan te melden.
3. Selecteer Verbinding maken met de server.
    
    U wordt naar het aanmeldscherm van uw server geleid.Als u zich niet kunt aanmelden, neem voor hulp dan contact op met uw Tableau-beheerder.

### Aanmelden bij Tableau Cloud

1. Selecteer in Tableau Mobile Aan de slag, als u het aanmeldscherm niet ziet.
2. Selecteer Verbinding maken met Tableau Cloud.
3. U wordt omgeleid naar het aanmeldscherm van Tableau Cloud.Als u zich niet kunt aanmelden, neem voor hulp dan contact op met uw Tableau-beheerder.

## Instellingen wijzigen of van site wisselen

1. Selecteer het pictogram Menu in de linkerbovenhoek van het scherm.
2. Selecteer Instellingen om de standaardinstellingen van de app te wijzigen.
    
    ![Tableau Mobile-instellingen openen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/tableau_mobile_settings.gif)
3. Selecteer Site wisselen en selecteer vervolgens de site waarnaar u wilt overschakelen.Als de site waarnaar u wilt overschakelen niet op de lijst staat, selecteer dan Afmelden en meld u vervolgens op de nieuwe site aan.
    
    ![Menu-optie Van site wisselen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/tableau_mobile_site_switch.png)