---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a0bccb6010af83c6f5ded37f17d725bc0cd4fed8262b728a133ba141453e57a
title: Interactie met data op Tableau Mobile
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/mobile/mobile-user/tableau_mobile_interact.md
canonical_url: https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 20578c39b62ff269e8748af0144c06110a08b6625bfc3d6bede56999924f2441
description: Binnen Tableau Mobile kunt u werken met weergaven en statistieken die zijn gepubliceerd op Tableau Server en Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Interactie met data op Tableau Mobile

Binnen Tableau Mobile kunt u werken met weergaven en statistieken die zijn gepubliceerd op Tableau Server en Tableau Cloud.

## Op de hoogte blijven van uw Tableau Pulse-statistieken

**Opmerking:** Tableau Pulse is alleen beschikbaar voor Tableau Cloud. Als u Tableau Pulse niet ziet, vraag uw beheerder dan om dit voor uw site in te schakelen. Zie [Over Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_intro.htm) voor meer informatie over Tableau Pulse.

Open de Tableau Pulse-statistieken die u op Tableau Mobile volgt en bekijk inzichten in uw data wanneer u die nodig hebt. Tableau Pulse is beschikbaar voor Tableau Cloud en combineert een statistische laag. Hierop definiëren leden van uw organisatie kerncijfers die ze willen bijhouden, met een inzichtenplatform dat u informeert over trends, uitschieters en andere wijzigingen in die statistische data. Zie [Statistieken verkennen met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm) en [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor informatie over het gebruik van Tableau Pulse binnen Tableau Cloud.

Om Tableau Pulse te openen, selecteert u in het navigatiemenu de optie Pulse. Wanneer u Tableau Pulse opent, ziet u een samenvatting van de belangrijkste inzichten voor uw statistieken, samen met een feed van alle statistieken die u volgt. De inzichten en statistieken die op dit scherm staan, worden offline opgeslagen. Zo kunt u de meest recente waarden voor uw statistieken zien, zelfs als u geen verbinding hebt. Als u geen offline voorbeeld ziet, heeft uw beheerder deze voorbeelden mogelijk uitgeschakeld.

![Startscherm van Tableau Pulse](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_home_revamp_insight_summary.png)

Als u geen statistieken volgt, ziet u geen statistieken. Meld u aan bij Tableau Cloud met een webbrowser en ga naar Tableau Pulse om alle statistieken op uw site te bekijken. Zo vindt u de statistieken die u kunt volgen. Zie [Aan de slag met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#get-started-with-tableau-pulse) voor meer informatie. Als u de siterol 'Creator', 'Sitebeheerder Explorer' of 'Explorer (kan publiceren)' hebt, kunt u ook statistiekdefinities maken in Tableau Cloud. Zie [Een statistiekdefinitie maken](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#create-a-metric-definition) voor meer informatie.

### Inzichten verkennen

Tik op een statistiek om de bijbehorende inzichtenanalyse te openen. Alle statistieken die u selecteert in een Slack- of e-mailoverzicht, worden automatisch ook geopend in het scherm Inzichtenanalyse in Tableau Mobile. Op het scherm Inzichtenanalyse kunt u schakelen tussen het tabblad Overzicht, waarop de waarde voor de meetwaarde gedurende de huidige periode wordt weergegeven, en het tabblad Uitsplitsen, waarop wordt weergegeven hoe verschillende dimensies bijdragen aan de waarde.

![Scherm voor inzichtenanalyse van statistiek](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_metric.png)

Onder het overzicht en het deel met de uitsplitsing kunt u een van de voorgestelde vragen selecteren om meer te weten te komen over de factoren die veranderingen in uw data veroorzaken. Als er ongebruikelijke wijzigingen in uw data zijn, worden deze hier ook weergegeven in Tableau Pulse.

![Inzichtvragen en -antwoorden](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_qa.png)

### Filters voor statistieken aanpassen

1. Open de statistiek waarop u wilt filteren.
2. Selecteer het bewerkingspictogram naast de actuele filters.
3. Pas de tijdsperiode aan en selecteer velden om te filteren op de weergegeven dimensies.  
    ![Opties voor het filter Statistieken](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_filters.png)
4. Selecteer Filters toepassen.

Elke statistiek in Tableau Pulse vertegenwoordigt een unieke combinatie van een tijdsbereik en filters. Wanneer u een statistiek filtert, maakt Tableau Pulse een nieuwe statistiek waarop die filters zijn toegepast als die statistiek nog niet bestaat. Volgers van de vorige statistiek worden niet overgedragen naar de nieuwe statistiek. Volg de nieuwe statistiek in uw e-mail- en Slack-samenvattingen en op het tabblad Tableau Pulse.

### Volgers beheren

De volgers van een statistiek zien die statistiek op hun Tableau Pulse-startpagina en in Slack en in e-mailoverzichten.

#### Volgers toevoegen

1. Selecteer het menu Acties (...) voor de statistiek die u wilt beheren.
2. Selecteer Volgers beheren.
3. Voer de gebruikers- of groepsnamen in die u wilt toevoegen en selecteer vervolgens Toevoegen.

Als u gebruikers als onderdeel van een groep aan een statistiek toevoegt, kunnen ze zichzelf niet individueel verwijderen. Als u gebruikers controle wilt geven over de statistieken die ze volgen, kunt u ze als individu toevoegen.

#### Volgers verwijderen

1. Selecteer het menu Acties (...) voor de statistiek die u wilt beheren.
2. Selecteer Volgers beheren.
3. Veeg naar links over de naam die u wilt verwijderen en selecteer Verwijderen.

### Statistieken delen

Om een link naar een statistiek te delen, tikt u op het pictogram Delen bovenin het scherm. Met deze knop opent u de opties voor delen voor uw mobiele apparaat. Tableau Pulse biedt momenteel geen ondersteuning om statistieken te delen met personen via de Tableau-optie die wordt beschreven in [Inhoud delen](#share).

![Optie Statistiek delen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_share.png)

### Het tabblad Pulse aanpassen

U kunt het tabblad Pulse van Tableau Mobile aanpassen door statistieken te sorteren en groeperen. Sorteer statistieken op basis van hoe recent u de statistiek hebt gevolgd. U kunt ook statistieken met een gemeenschappelijke statistiekdefinitie of databron groeperen.

1. Selecteer het sorteerpictogram op het tabblad Pulse.  
    ![Pictogram met sorteerpijl](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_sort.png)
2. Selecteer hoe u wilt dat uw statistieken worden gesorteerd, bijvoorbeeld gegroepeerd op statistiekdefinitie en oplopend gesorteerd.
3. Selecteer Toepassen om deze sorteervolgorde alleen in Tableau Mobile te gebruiken, of selecteer Standaardvolgorde instellen om deze sorteervolgorde ook toe te passen op uw Tableau Pulse-webstartpagina, Slack-overzicht en e-mailoverzicht.

### Uw meldingen controleren

U ontvangt een melding wanneer een statistiek die u volgt een ongunstig drempelbereik overschrijdt of een nieuwe ongunstige trend vertoont. Zie [Tableau Pulse-meldingen ontvangen](https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm) voor meer informatie over meldingen.

1. Selecteer op het tabblad Pulse het meldingspictogram in de rechterbovenhoek.
    
    ![Pictogram Pulse-meldingen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_alert_icon.png)
2. Het tabblad Alle meldingen bevat meldingen uit de afgelopen 24 uur. Als u statistieken wilt bekijken waarvoor u meldingen hebt uitgeschakeld, selecteert u het tabblad Meldingen uit.

### Meldingen beheren voor een statistiek

U kunt bepalen of u meldingen ontvangt voor afzonderlijke statistieken.

#### Meldingen uitschakelen

1. Veeg op het tabblad Alle meldingen naar links over een statistiek.
2. Selecteer Uitschakelen. Met deze optie worden alle meldingen voor die statistiek uitgeschakeld.

#### Meldingen inschakelen

1. Veeg op het tabblad Meldingen uit naar links over een statistiek.
2. Selecteer Inschakelen.

### De Tableau-widget configureren om statistieken op uw startscherm te tonen

De Tableau-widget toont maximaal twee van uw favoriete Pulse-statistieken. Zie [Widgets toevoegen, bewerken en verwijderen op de iPhone](https://support.apple.com/guide/iphone/add-edit-and-remove-widgets-iphb8f1bf206/26/ios/26) in de iPhone-gebruikershandleiding en [Apps, snelkoppelingen en widgets toevoegen aan uw startschermen.](https://support.google.com/android/answer/9450271) in Android Help voor meer informatie over het toevoegen van widgets aan uw apparaat.

1. Selecteer Widgetopties in het navigatiedeelvenster van Tableau Mobiel.
    
    ![Mobiel navigatiedeelvenster met gehighlighte widgetopties](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_options1.png)
2. De statistieken onder Weergavevolgorde verschijnen in de widget. De statistieken onder de widgetlijst zijn uw overige favoriete statistieken. Selecteer het pictogram ≡ om een statistiek naar boven of naar beneden te verplaatsen. Als u op dit scherm geen statistieken ziet, voeg dan de statistieken die u volgt toe aan uw favorieten door op het sterpictogram bij een statistiek te klikken.
    
    ![Widgetopties die de statistieken voor spreektijd en wachttijd in het weergavegedeelte tonen.](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_options2.png)
3. Klik rechtsboven in Widgetopties op het pictogram Instellingen.
4. Schakel Appvergrendeling uit en schakel Offline voorbeelden inschakelen in. Deze instellingen moeten op deze manier geconfigureerd worden om de Tableau-widget met uw data te kunnen synchroniseren. Als deze instellingen door de beheerder zijn in- of uitgeschakeld, neem dan contact op met uw Tableau-beheerder voor hulp.
    
    ![Widgetspecifiek instellingenscherm voor Appvergrendeling en Offline voorbeelden inschakelen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/pulse_mobile_options3.png)
5. Als u een iOS-apparaat hebt, ziet u een extra instelling **Systeemtoegang**. Schakel deze instelling in om toe te staan dat de Pulse-widget wordt gesynchroniseerd met uw data als uw apparaat vergrendeld is.

### Aanbevelingen van Tableau Pulse weergeven en verbergen

In het gedeelte 'Aanbevelingen' op het tabblad 'Pulse' worden statistieken over trends weergegeven. U kunt ervoor kiezen om dit gedeelte te verbergen of weer te geven.

1. Om het gedeelte met aanbevelingen te verbergen, selecteert u op het tabblad Pulse de optie X op de kaart Aanbevelingen voor u.
2. Om de sectie met aanbevelingen terug te halen, opent u de instellingen van Tableau Mobile en selecteert u Pulse-aanbevelingen tonen.

## Interactie met offline werkmappen en weergaven

Tableau Mobile slaat interactieve voorbeelden van werkmappen en weergaven op die u kunt openen wanneer u offline bent. Op die manier kunt u altijd uw data bekijken, zelfs als u onderweg bent en geen verbinding hebt. Deze voorbeelden geven de laatste keer weer dat ze zijn gesynchroniseerd, zodat u weet hoe actueel ze zijn.

Er worden voorbeelden gegenereerd voor werkmappen en weergaven die u als startpagina hebt ingesteld, voor werkmappen en weergaven in uw favorieten en voor werkmappen en weergaven in verzamelingen die u aan uw favorieten hebt toegevoegd.

Met voorbeelden kunt u scrollen, pannen en zoomen in een visualisatie, knopinfo voor data bekijken en highlights toepassen. De volgende functies zijn echter niet beschikbaar: filteren, gecombineerde knopinfo voor meerdere geselecteerde markeringen, knopinfo-visualisatie en geavanceerde analyses zoals trend- en referentielijnen.

Wanneer u online bent, worden deze voorbeelden weergegeven terwijl de nieuwste weergave wordt geladen. Nadat het laden is voltooid, schakelt u automatisch over van het voorbeeld naar de nieuwste weergave. Als u met het voorbeeld communiceert, vindt er geen overgang plaats, zodat u geen enkele analyse verliest die u hebt uitgevoerd. Wanneer u klaar bent om de laatste weergave te bekijken, selecteert u de pijl in de voettekst om over te schakelen.

![Een visualisatie met onderaan een bericht waarin staat dat de nieuwste weergave beschikbaar is en wanneer deze voor het laatst is gesynchroniseerd.](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_latest_view.png)

Als de weergave niet kan worden geladen, wordt er een foutmelding weergegeven met de optie om de foutgegevens te bekijken. Zorg dat u verbinding hebt en dat u (indien nodig) verbinding maakt met uw bedrijfs-VPN om de nieuwste weergave te laden.

U kunt interactieve voorbeelden in- of uitschakelen in de [app-instellingen](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_get_started.htm#Change). Beheerders van Tableau Server schakelen interactieve voorbeelden soms uit voor hele organisaties. Bijzonder complexe weergaven kunnen als afbeeldingen worden weergegeven, ook al worden interactieve voorbeelden ondersteund. Uw beheerder kan de drempelwaarde voor complexiteit wijzigen. Als u vaak statische afbeeldingen ziet, vraag uw Tableau-beheerder dan om de [instellingen voor rendering op de client aan te passen](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_snapshots.htm#optimize-clientside-rendering-with-tableau-server).

## Statistieken aanpassen en vergelijken (beëindigd)

**Buitengebruikstelling verouderde functie Statistieken**

De verouderde functie Statistieken van Tableau is in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. In oktober 2023 heeft Tableau de mogelijkheid buiten gebruik gesteld om verouderde statistieken in Tableau Cloud en Tableau Server versie 2023.3 in te sluiten. Met Tableau Pulse hebben we een verbeterde ervaring ontwikkeld waarmee u statistieken kunt bijhouden en vragen kunt stellen over uw data. Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor meer informatie over de nieuwe ervaring en [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor de buiten gebruik gestelde functie.

In dit gedeelte wordt verwezen naar de oude functie voor statistieken. Zie [Op de hoogte blijven van uw Tableau Pulse-statistieken](#pulse) voor informatie over Tableau Pulse-statistieken op Tableau Mobile.

Met statistieken kunt u data over belangrijke cijfers bijhouden, zoals de wekelijkse verkoop. De statistieken zijn geoptimaliseerd voor mobiele apparaten en zijn in één oogopslag duidelijk. Zie [Statistieken maken en problemen oplossen](https://help.tableau.com/current/pro/desktop/nl-nl/metrics_create.htm) voor meer informatie over statistieken.

Statistieken hebben een functie die alleen beschikbaar is in Tableau Mobile. Hiermee kunt u het datumbereik aanpassen dat op de tijdlijn van de statistiek wordt weergegeven, en de vergelijking wijzigen. Dankzij deze aanpassingen kunt u zich concentreren op de belangrijkste data.

1. Open een statistiek en selecteer de knop Aanpassen en vergelijken. Deze knop verschijnt alleen voor statistieken met een tijdlijn.
2. Selecteer onder Datumbereik het bereik dat u op de tijdlijn wilt weergeven.
3. Selecteer onder Vergelijken met de datum waarmee u de huidige waarde wilt vergelijken, of selecteer Geen vergelijking. Dit heeft invloed op de wijzigingswaarde die onder de statistiekwaarde waarde wordt weergegeven.
4. Om een vergelijkingslijn op de statistische tijdlijn weer te geven, schakelt u Vergelijkingslijn tonen in.
5. Selecteer de knop Terug om uw wijzigingen voor de statistiek te bekijken.

![Vergelijkingstabel tussen twee jaar statistische data](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_metrics_comparison.png)

### Met statistieken worden data weergegeven vanuit het perspectief van de eigenaar

Wanneer u naar een statistiek kijkt, kunnen de weergegeven getallen voor een meetwaarde afwijken van de getallen die u in de verbonden weergave ziet. Dit komt doordat sommige weergaven data filteren op basis van de referenties van de lezer. De referenties van de eigenaar worden gebruikt bij het ophalen van de data voor een statistiek. Zo bekijkt u de data vanuit het perspectief van de eigenaar.

## Inhoud delen

Wanneer u inhoud via Tableau rechtstreeks met andere gebruikers deelt, ontvangen ze een melding met een link naar die inhoud. De inhoud wordt bovendien toegevoegd aan Gedeeld met mij, zodat ze deze later eenvoudig kunnen terugvinden. Meldingen kunnen via e-mail, het meldingencentrum in de app en in de Tableau voor Slack-app worden ontvangen als de site is verbonden met een Slack-werkruimte.

Rechtstreeks inhoud delen via Tableau:

1. Selecteer het pictogram Delen bij de inhoud die u wilt delen.
2. Selecteer Met personen via Tableau. Tableau Pulse-statistieken bieden geen ondersteuning om inhoud met personen te delen via de Tableau-optie.  
    ![Menu opties voor Delen](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_share_options.png)
3. Voer de naam of gebruikersnaam in van de persoon met wie u wilt delen en selecteer de gebruiker vervolgens in de lijst. Deze persoon moet een account hebben op uw Tableau-site.
4. Selecteer het pijltje voor Verzenden.

Met de opties voor delen die worden vermeld onder Andere opties kunt u de link naar de inhoud kopiëren of de link versturen via andere apps van derden die u hebt geïnstalleerd. Er wordt echter geen melding verzonden in de Tableau- of Slack-app en de inhoud wordt niet weergegeven in het gedeelte Gedeeld met mij van de ontvanger.

Delen in Tableau geeft de ontvanger geen toestemming om de gedeelde inhoud te bekijken. Als de optie Toegang aanvragen is ingeschakeld voor uw site, kunnen gebruikers toegang aanvragen tot inhoud waarvoor ze op dat moment geen toestemming hebben. Machtigingen kunnen niet in Tableau Mobile worden geconfigureerd. Gebruik in plaats daarvan Tableau Cloud of Tableau Server in een webbrowser. Zie [Machtigingen](https://help.tableau.com/current/server/nl-nl/permissions.htm) voor meer informatie.

## Link van de ene naar de andere weergave

Links tussen meerdere Tableau-weergaven worden rechtstreeks in Tableau Mobile geopend in plaats van in een browser. U hoeft dus niet terug te schakelen naar de app. U zult dit vooral waarderen als uw organisatie groepen dashboardlinks gebruikt waarmee u naar andere Tableau-inhoud kunt gaan.

## Externe links naar weergaven en statistieken openen

Als iemand u een link naar een weergave of statistiek stuurt, of als u een e-mailmelding met een link ontvangt, kunt u deze link rechtstreeks in Tableau Mobile openen. Selecteer de link en deze wordt geopend in de app of in een webbrowser. Hierna wordt u automatisch doorgestuurd naar de app. Als er een prompt verschijnt waarin uw toestemming wordt gevraagd om de link in Tableau Mobile te openen, accepteert u de prompt.

Als u een link opent voor een versie van Tableau Server die ouder is dan 2020.2 of als uw Tableau-beheerder deze functie heeft uitgeschakeld, wordt de link niet automatisch in de app geopend. In plaats daarvan wordt de link geopend in een webbrowser en kunt u de banner Openen in Tableau Mobile selecteren om deze in de app te openen.

![Open in Tableau Mobile banner](/tableau/current/nl-nl/mobile/mobile-user/nl-nl/Img/mobile_open_banner.png)

Zie [Deep Linking voor Tableau Mobile aansturen](https://help.tableau.com/current/mobile/mobile-admin/nl-nl/admin_mobile_links.htm) voor meer informatie.