---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0133ac6395a85c50c5874b62587b550e7c12e4d753fb792f7ab7d167bdd9450d
title: Releaseopmerkingen voor Tableau Pulse
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/pulse_intro.md
canonical_url: https://help.tableau.com/current/online/nl-nl/pulse_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: caf03c3e8306e1b31a017fdf95a28b647edd051dacd80e57e464beef31671920
description: Release notes for Tableau Pulse.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Releaseopmerkingen voor Tableau Pulse

Ontdek wat er nieuw is in recente releases van Tableau Pulse. Zie [Over Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_about.htm) voor algemene informatie over Tableau Pulse. De releaseopmerkingen op deze pagina zijn specifiek voor Tableau Pulse. Voor andere functies in Tableau Cloud raadpleegt u [Release-opmerkingen voor Tableau Cloud](https://help.tableau.com/current/online/nl-nl/whatsnew_online.htm).

## Releaseopmerkingen

### Toegevoegd op 23 oktober 2026

#### Tableau Agent in Pulse vragen naar een willekeurige datum in uw data (Tableau+ of AI uitproberen vereist)

Of u nu vraagt naar drie dagen geleden of naar drie jaar geleden, Tableau Agent in Pulse filtert de data om uw vraag te beantwoorden zonder dat u een aangepaste kalender of vergelijking nodig hebt. U kunt elke datum die in uw databron voorkomt en elke vergelijkingsdatum verkennen. Voorheen kon u alleen vragen stellen over de periode tot nu toe, de volledige periode en de doorlopende tijdsperiodes die beschikbaar zijn als statistiekfilters.

Tableau Agent in Pulse gebruikt vooraf berekende inzichten om uw vragen over deze datums te beantwoorden. Zo kunt u erop vertrouwen dat de inzichten zijn gebaseerd op dezelfde statistische analyse die ten grondslag ligt aan andere Tableau Pulse-inzichten. Tableau Agent in Pulse verwijst echter alleen naar een statistiekbron voor een inzicht als er voor die periode een statistiek kan worden gegenereerd. Dit is mogelijk als de periode overeenkomt met de beschikbare filters voor periode tot nu toe, volledige periode en doorlopende tijdsperiode.

Zie [Vragen stellen met Tableau Agent in Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm#quick-query) voor meer informatie over de toegang tot Tableau Agent in Pulse.

![Tableau Agent in Pulse vergelijkt het marktaandeel voor augustus en september met dat voor juni en juli](/tableau/current/nl-nl/online/nl-nl/Img/pulse_agent_specific_time_period.png)

### Toegevoegd op 8 oktober 2026

#### Links toevoegen aan de dimensieleden van een statistiek

Help gebruikers van statistieken meer informatie te krijgen of actie te ondernemen door links toe te voegen aan de staafdiagrammen voor uitsplitsing van en inzichten in statistieken. Als onderdeel van de stap Inzichten voegt u links toe aan de dimensies die in deze diagrammen worden weergegeven wanneer u een statistiekdefinitie maakt of bewerkt. De links die u definieert, kunnen dimensies bevatten als variabelen voor het maken van dynamische links die specifiek zijn voor individuele dimensieleden. Als u bijvoorbeeld unieke workflows hebt voor verschillende productregio's, kunt u een variabele invoegen om statistiekgebruikers naar de juiste workflow voor elk gebied te sturen. Zie [Dimensielinks toevoegen](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#dimension-links) voor meer informatie.

Wanneer u met de muis een staaf in een diagram aanwijst, kunt u zien of dat dimensielid bijbehorende links heeft. Klik op de staaf om toegang te krijgen tot de links. Als een dimensielid geen links heeft, gaat u naar een statistiek die is gefilterd op dat dimensielid als u op de staaf klikt. Als een dimensielid wel links heeft, verschijnt er boven de links een optie om naar de gefilterde statistiek te gaan.

![Een link naar CSAT-feedback over het lid Burger voor de dimensie Menucategorie](/tableau/current/nl-nl/online/nl-nl/Img/pulse_insight_link.png)

#### Het volledige beeld krijgen van uw statistieken in Slack

U hoeft Slack niet te verlaten om statistieken te onderzoeken en ermee samen te werken. Wanneer u nu een statistieklink in Slack deelt, wordt die link uitgevouwen en wordt de volledige statistiek weergegeven, inclusief de belangrijkste inzichten en eventuele meldingen. Klik op de statistiek om meer details en de gespreksgeschiedenis te openen. Op het tabblad Gesprekken ziet u alle openbare threads waarin de link naar de statistiek is gedeeld. Zo blijft u op de hoogte en worden discussies over de data transparant voor iedereen in uw organisatie. Zie [Statistieken delen in Slack](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#slack-share) voor meer informatie.

![De statistiek Marktaandeel uitgevouwen in Slack met het deelvenster Details geopend, zodat de filters, waarde, vergelijking, status, meldingen en inzichten zichtbaar zijn](/tableau/current/nl-nl/online/nl-nl/Img/pulse_slack_unfurling.png)

### Toegevoegd op 26 augustus 2026

#### Statistieksamenvattingen en meldingen ontvangen in Microsoft Teams

Met Tableau Pulse kunt u de data in uw workflow monitoren. U kunt nu belangrijke updates over uw statistieken ontvangen in Microsoft Teams. Tableau Pulse-samenvattingen en -meldingen verschijnen in uw berichten, zodat u de app niet hoeft te openen om te zien hoe uw statistieken presteren. Zie [Toegang tot Tableau-inhoud in Microsoft 365](https://help.tableau.com/current/online/nl-nl/teams_explore.htm) voor informatie over de Tableau-app voor Microsoft Teams.

![Tableau Pulse-samenvatting verzonden als Microsoft Teams-bericht met 3 verkoopstatistieken](/tableau/current/nl-nl/online/nl-nl/Img/pulse_teams_digest.png)

Bovendien moet u de Tableau-app minimaal één keer openen en minimaal één statistiek volgen om samenvattingen en meldingen te ontvangen in Microsoft Teams. Deze samenvattingen worden geleverd volgens de voorkeuren die u op de Tableau Pulse-website hebt ingesteld. Als u samenvattingen met een andere frequentie wilt ontvangen, alleen uw favoriete statistieken in samenvattingen wilt ontvangen of meldingen voor specifieke statistieken wilt uitschakelen, selecteert u Samenvattingen beheren om naar de Tableau Pulse-website te gaan en uw voorkeuren bij te werken. Zie [Uw Tableau Pulse-samenvatting beheren](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#manage-digest) en [Meldingen voor een statistiek uitschakelen](https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm#turn-off) voor meer informatie.

#### Statistieken ordenen met tags

U kunt nu maximaal 10 tags aan een statistiekdefinitie toevoegen wanneer u de kerndefinitie instelt. Zie [De kerndefinitie configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#create) om te leren hoe dat moet. De tags die u toevoegt, worden weergegeven in de definitie en in de statistieken op basis van die definitie. Met deze tags kunt u statistieken sorteren en statistiekdefinities filteren.

Als u uw statistieken wilt sorteren, selecteert u op het tabblad Volgend op de startpagina van Tableau Pulse eerst het menu Sorteren op en vervolgens Tags.

![Statistieken op de startpagina van Tableau Pulse gesorteerd op de tag Sales Leaders](/tableau/current/nl-nl/online/nl-nl/Img/pulse_sort_tags.png)

Tags worden ook als filters weergegeven op het tabblad Door statistieken bladeren op de startpagina van Tableau Pulse. Als u statistiekdefinities wilt filteren op tag, selecteert u een van de tags boven de lijst met definities.

![Een lijst met statistiekdefinities gefilterd op de tag Sales Leaders](/tableau/current/nl-nl/online/nl-nl/Img/pulse_browse_tags.png)

#### Tableau Agent in Pulse vragen naar dimensieleden die het meest of minst bijdragen (Tableau+ of AI uitproberen vereist)

Wilt u weten welke producten het beste verkopen of welke accounts problemen hebben? Vraag Tableau Agent in Pulse naar de meest of minst bijdragende factoren en naar de tegenwerkende of stimulerende factoren voor een dimensie. Als er doelen of drempels zijn die voor die dimensie kunnen worden uitgesplitst, kunt u vragen hoe de dimensieleden presteren ten opzichte van het doel of de drempel.

Als u het aantal niet opgeeft, rapporteert Tableau Agent in Pulse standaard de zeven best of slechtst presterende dimensieleden. U kunt meer te weten komen over maximaal 50 dimensieleden door het aantal in uw vraag te vermelden. Zie [Vragen stellen met Tableau Agent in Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm#quick-query) voor meer informatie over de toegang tot Tableau Agent in Pulse.

![Een staafdiagram dat de 20 beste vertegenwoordigers op basis van marktaandeel weergeeft](/tableau/current/nl-nl/online/nl-nl/Img/pulse_discover_top_n.png)

#### Vanuit een e-mailsamenvatting een gesprek starten met Tableau Agent in Pulse (Tableau+ of AI uitproberen vereist)

Onderzoek de statistieken in uw e-mailsamenvatting door de vragen te selecteren die naast de namen van statistiekgroepen worden weergegeven. Met deze vragen opent u Tableau Agent in Pulse, waar u het gesprek kunt voortzetten om meer inzichten over die groep statistieken te ontdekken. Deze vragen verschijnen alleen in uw e-mailsamenvatting als uw statistieken zijn gesorteerd op databron of statistiekdefinitie.

![Een e-mailsamenvatting met de vraag Wat is de oorzaak van deze wijzigingen? Vraag Tableau Agent in Pulse.](/tableau/current/nl-nl/online/nl-nl/Img/tableau_email_digest_hook.png)

### Toegevoegd op 2 juli 2026

#### Uw statistieken bekijken in de donkere modus

Tableau Pulse gebruikt nu het thema dat u hebt ingesteld voor Tableau Cloud. U kunt uw thema instellen op de pagina met uw Tableau Cloud-accountinstellingen.

1. Ga naar de startpagina van Tableau Cloud om uw thema in te stellen. Als u Tableau Pulse weergeeft, navigeert u terug naar Tableau Cloud door het pijlpictogram naast de Tableau Pulse-titel in de koptekst te selecteren.
2. Selecteer uw profielpictogram in de rechterbovenhoek.
3. Selecteer Mijn accountinstellingen.
4. Selecteer onder Toegankelijkheid de optie Donker bij Thema.
5. Selecteer Wijzigingen opslaan.

![De startpagina van Tableau Pulse met statistieken in de donkere modus](/tableau/current/nl-nl/online/nl-nl/Img/pulse_dark_mode.png)

#### Betere antwoorden krijgen dankzij het verbeterde Tableau Agent in Pulse (verbeterde vraag-en-antwoordfunctie)

Tableau Agent in Pulse (voorheen bekend als de verbeterde vraag-en-antwoordfunctie of Verkennen) wordt nu aangestuurd door GPT-5.2. Met dit geüpgrade LLM kan Tableau Agent in Pulse uw vragen beter beantwoorden doordat complexere data nauwkeuriger worden verwerkt. Zie [Vragen stellen en inzichten ontdekken in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm) voor meer informatie over Tableau Agent in Pulse.

We hebben het GPT-5.2-model gekozen omdat dit de meest betrouwbare antwoorden biedt voor Tableau Agent in Pulse. Houd er rekening mee dat dit model uw data niet analyseert. Het maakt gebruik van vooraf berekende inzichten die zijn gebaseerd op statistische analyses die door Tableau zijn uitgevoerd om vragen over uw statistieken te beantwoorden.

#### Ontdekken wie een statistiekdefinitie heeft bewerkt

Gebruik het nieuwe label Laatst gewijzigd door om te zien welke gebruiker een statistiekdefinitie het meest recent heeft bewerkt. Dit label wordt weergegeven op het tabblad Door statistieken bladeren op de startpagina, op de pagina met statistieken op basis van een definitie en in de metadata voor een statistiek.

![Kolom Laatst gewijzigd in lijst met statistiekdefinities](/tableau/current/nl-nl/online/nl-nl/Img/pulse_last_modified_browse.png)

![Vermelding van Laatst gewijzigd voor de metadata van statistiekdetails](/tableau/current/nl-nl/online/nl-nl/Img/pulse_last_modified_details.png)

### Toegevoegd op 18 juni 2026

#### Tableau Agent in Pulse (verbeterde vraag-en-antwoordfunctie) gratis uitproberen op uw bestaande Tableau-site

Tableau-sitebeheerders kunnen nu een proefversie van Tableau Agent in Pulse (verbeterde vraag-en-antwoordfunctie) activeren met de site-instelling AI uitproberen. AI uitproberen is de enige manier om AI-mogelijkheden op een bestaande Tableau-site te testen. Het starten van de proefversie is net zo eenvoudig als het activeren van de instelling in Tableau Cloud. U hoeft er geen Salesforce-organisatie voor in te stellen. De proefversie is 60 dagen geldig en u kunt de toegang tot Tableau Agent in Pulse (de verbeterde vraag-en-antwoordfunctie) beperken tot specifieke gebruikersgroepen of deze functie beschikbaar stellen voor alle gebruikers van een site. Zie [Tableau Agent in Pulse uitproberen](https://help.tableau.com/current/online/nl-nl/tableau_gai_trial.htm) voor meer informatie.

#### De toegang beperken tot Tableau Agent in Pulse (verbeterde vraag-en-antwoordfunctie)

Wanneer u als Tableau-sitebeheerder Tableau Agent in Pulse (de verbeterde vraag-en-antwoordfunctie) inschakelt, kunt u de toegang beperken tot specifieke gebruikersgroepen. Met deze instelling kunnen subgroepen van gebruikers Tableau Agent in Pulse eenvoudig verkennen voordat u deze toegankelijk maakt voor alle gebruikers op een site. Zie [Tableau Agent in Pulse inschakelen](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#tableau-enhancedQA-discover) voor meer informatie over het aanpassen van de site-instellingen.

**Opmerking:** de naam 'Verbeterde vraag-en-antwoordfunctie (Verkennen)' is gewijzigd in Tableau Agent in Pulse. De functionaliteit blijft hetzelfde. Alleen de naam is veranderd. U zult de naamswijziging zien in aankomende releases.

### Toegevoegd op 4 juni 2026

#### Tijdpuntstatistieken maken om momentopnamen van uw data te volgen

De nieuwe instelling voor de tijdsperiode van een statistiekdefinitie beschikt over twee opties: Na verloop van tijd en Laatste tijdpunt. Deze instelling voor de tijdsperiode bepaalt of een statistiekwaarde cumulatief is voor de gehele periode of dat het een momentopname betreft van de data op de laatste datum. Zie [De statistiekwaarde definiëren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#Define) voor meer informatie over het configureren van de kernstatistiekdefinitie.

![De instelling Tijdsperiode in de kernstatistiekdefinitie](/tableau/current/nl-nl/online/nl-nl/Img/pulse_point_in_time_setting.png)

Wanneer u de tijdsperiode instelt op het laatste tijdpunt, is de statistiekwaarde de aggregatie van de data op de laatste datum in de periode. Wanneer de punten op de statistiekgrafiek meer dan één dag vertegenwoordigen, verwijst de waarde voor elk punt in de grafiek naar de laatste datum in de periode die dat punt vertegenwoordigt. Deze instelling is handig voor data waarbij een cumulatieve statistiekwaarde voor de gehele tijdsperiode weinig zin heeft, zoals voorraaddata. Voor dit soort statistieken wordt de badge 'Laatste tijdpunt' weergegeven.

![Badge voor tijdpunt op de detailpagina van de statistiek](/tableau/current/nl-nl/online/nl-nl/Img/pulse_point_in_time_badge.png)

Na verloop van tijd is de standaardinstelling voor Tijdsperiode. De waarde voor statistieken met een tijdsperiode Na verloop van tijd is cumulatief voor de gehele tijdsperiode en elk punt in een niet-cumulatieve statistiekgrafiek is de geaggregeerde waarde voor de periode die dat punt bestrijkt. Vóór de introductie van de instelling voor de tijdsperiode gold voor alle statistieken de instelling Na verloop van tijd, tenzij u de geavanceerde editor gebruikte om een statistiek op een bepaald tijdpunt te berekenen.

### Toegevoegd op 14 april 2026

#### De Pulse-statistieken monitoren op uw startscherm

Als u uw favoriete Pulse-statistieken beter in de gaten wilt houden, dan voegt u de Tableau-widget toe aan uw startscherm. Om de Pulse-statistieken in de widget weer te geven, moet u statistieken toevoegen als favorieten en de app-instellingen aanpassen zodat de widget toegang heeft tot uw data. Zie [De Tableau-widget configureren om statistieken op uw startscherm weer te geven](https://help.tableau.com/current/mobile/mobile-user/nl-nl/tableau_mobile_interact.htm#widget) voor meer informatie over het configureren van de instellingen en het selecteren van statistieken voor de widget.

![Widget met statistieken voor spreektijd en wachttijd](/tableau/current/nl-nl/online/nl-nl/Img/pulse_mobile_widget.png)

### Toegevoegd op 26 maart 2026

#### Filter Pulse-statistieken op dashboards

Met het Pulse-object kunt u naast visualisaties ook statistieken aan dashboards toevoegen. U kunt het Pulse-object nu zo configureren dat het reageert wanneer u een invoerfilter selecteert op het dashboard. Om ervoor te zorgen dat het Pulse-object op een filter reageert, moet het filter een dimensie zijn uit dezelfde databron waarmee de statistiekdefinitie is verbonden, en moet die dimensie een instelbaar statistiekfilter zijn in de statistiekdefinitie. Zie [Statistieken toevoegen aan een dashboard](https://help.tableau.com/current/online/nl-nl/pulse_dashboard.htm#dashboard-object) voor informatie over het configureren van het Pulse-object en over hoe filters werken met het Pulse-object.

![Filteroptie voor objecten op het Pulse-dashboard](/tableau/current/nl-nl/online/nl-nl/Img/pulse_dashboard_object_filters.png)

#### Pulse-statistieken bekijken in het dashboardabonnement en exportafbeeldingen

Als u een dashboardabonnement ontvangt dat een afbeelding bevat, of als u een afbeelding van een dashboard exporteert, worden Pulse-statistieken nu in de dashboardafbeelding opgenomen. Houd er rekening mee dat PDF- en PowerPoint-exports van dashboards nog geen ondersteuning bieden voor Pulse-statistieken. Zie [Een abonnement voor een weergave of werkmap maken](https://help.tableau.com/current/online/nl-nl/subscribe_user.htm) voor meer informatie over een abonnement nemen op een dashboard.

![Pulse-verkoopstatistieken in een afbeelding van een e-mailabonnement](/tableau/current/nl-nl/online/nl-nl/Img/pulse_dashboard_subscription.png)

### Toegevoegd op 12 maart 2026

#### Een overzicht van uw statistieken verkrijgen in de vorm van gestroomlijnde e-mailsamenvattingen

De e-mailsamenvattingen van Tableau Pulse hebben een nieuwe lay-out waarmee u snel uw statistieken kunt inzien. Dankzij het compacte ontwerp ziet u belangrijke informatie over meer van uw statistieken op het scherm. Zie [Uw Tableau Pulse-samenvatting beheren](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#manage-digest) om er zeker van te zijn dat u e-mailsamenvattingen ontvangt.

![Een compacte lijst met statistieken in een e-mailsamenvatting](/tableau/current/nl-nl/online/nl-nl/Img/pulse_digest_redesign.png)

#### Inzichten van de Verbeterde vraag-en-antwoordfunctie begrijpen dankzij inline visualisaties (licentie voor Tableau+ vereist)

Wanneer de Verbeterde vraag-en-antwoordfunctie uw vraag beantwoordt, wordt een korte samenvatting van de inzichten weergegeven, compleet met vermelding van de bron van elk inzicht. Die samenvatting van de inzichten wordt nu geïllustreerd met een inline visualisatie van de belangrijkste bron van inzichten. Voorheen moest u op elke bronvermelding klikken om de informatiebron te bekijken. Als er meerdere bronnen van inzichten zijn, kunt u nog steeds op de vermelde nummers klikken om de andere inzichtbronnen en hun visualisaties te bekijken. Zie [Groepen statistieken verkennen met Tableau Agent in Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm#Explore) voor meer informatie over het gebruik van de verbeterde vraag- en antwoordfunctie.

![Een inline staafdiagram dat inzicht geeft in de totale omzet](/tableau/current/nl-nl/online/nl-nl/Img/pulse_inline_viz.png)

### Toegevoegd op 6 februari 2026

#### Gemakkelijk dieper ingaan op uw data vanaf uw Tableau Pulse-startpagina (Tableau+-licentie-editie vereist)

Met de nieuwe knop Ontdekken met AI op de startpagina van Tableau Pulse hebt u snel toegang tot de verbeterde vraag-en-antwoordfunctie. De verbeterde vraag-en-antwoordfunctie, ook wel Verkennen genoemd, is een door AI aangedreven, conversationele manier om uw data te onderzoeken. U kunt een vraag stellen in natuurlijke taal en de verbeterde vraag- en antwoordfunctie analyseert vervolgens de statistieken binnen een groep om inzichten te verkrijgen. Als u de knop Analyseren met AI op uw startpagina wilt laten weergeven, moeten uw statistieken gesorteerd zijn op databron of definitie. Zie [Groepen statistieken verkennen met Tableau Agent in Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm#Explore) voor meer informatie over de verbeterde vraag- en antwoordfunctie.

![De knop Analyseren met AI boven een groep statistieken](/tableau/current/nl-nl/online/nl-nl/Img/pulse_discover_quick_query.png)

### Toegevoegd op 29 januari 2026

#### Meldingen voor een statistiek uitschakelen

U ontvangt een melding wanneer een statistiek die u volgt een ongunstig drempelbereik overschrijdt of een nieuwe ongunstige trend vertoont. Als u voor een specifieke statistiek geen meldingen wilt ontvangen, schakelt u meldingen voor die statistiek uit. U schakelt meldingen uit door het menu Acties (⋮ of ⋯) voor die statistiek te selecteren en daarna Meldingen uitschakelen te selecteren.

![Menuoptie Meldingen uitschakelen voor een statistiek](/tableau/current/nl-nl/online/nl-nl/Img/pulse_turn_off_alert.png)

Voor een lijst met de statistieken waarvoor u meldingen hebt uitgeschakeld, selecteert u uw gebruikerspictogram in de rechterbovenhoek van een willekeurige Tableau Pulse-pagina. Selecteer Voorkeuren en selecteer vervolgens het tabblad Meldingen. Als u weer meldingen wilt ontvangen, klikt u op een statistiek in deze lijst om de statistiek te openen. Selecteer vervolgens het menu Acties en selecteer Meldingen inschakelen.

![Lijst met statistieken waarvoor meldingen zijn uitgeschakeld](/tableau/current/nl-nl/online/nl-nl/Img/pulse_alert_preferences.png)

#### Uw doel of drempel een aangepaste naam geven

Als het standaardlabel 'doel' of 'drempel' niet geschikt is voor de data van uw organisatie, kunt u een aangepast label invoeren dat gebruikers die de statistiek bekijken te zien krijgen. U kunt een aangepast label instellen voor databrondoelen en drempels, en handmatige doelen en drempels. Zie [Doelen en drempelwaarden voor databronnen configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#ds-goal) en [Handmatig doelen en drempels instellen met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_goals.htm) voor informatie over het instellen van doelen en drempels.

![Optie voor aangepast label voor doel](/tableau/current/nl-nl/online/nl-nl/Img/pulse_custom_goal_label.png)

Dit aangepaste label wordt weergegeven op de voortgangsindicator voor een doel of drempelwaarde, de statistiekgrafiek en in de inzichten. Een doel met het aangepaste label 'verkoopdoel' geeft bijvoorbeeld aan hoeveel van het doel is bereikt.

![Aangepast label dat aangeeft hoeveel van een doel is bereikt](/tableau/current/nl-nl/online/nl-nl/Img/pulse_custom_goal_progress.png)

#### Meer te weten komen over gecorreleerde statistieken met de verbeterde vraag-en-antwoordfunctie (Tableau+-licentie-editie vereist)

U kunt nu de verbeterde vraag-en-antwoordfunctie vragen stellen over overeenkomsten tussen statistieken. De verbeterde vraag-en-antwoordfunctie biedt inzichten in de sterkte en richting van de correlatie, en of deze positief of negatief is. Voor toegang tot de verbeterde vraag- en-antwoordfunctie selecteert u de knop Vragen bij een statistiek. Selecteer vervolgens een vraag. Of ga naar de startpagina van Pulse en selecteer een van de vragen uit de verbeterde vraag- en-antwoordfunctie voor een groep statistieken.

![Kort inzicht in gecorreleerde statistieken dat het verband tussen COGS en de materiaalprijs per eenheid laat zien](/tableau/current/nl-nl/online/nl-nl/Img/pulse_discover_correlation.png)

De verbeterde vraag- en-antwoordfunctie zoekt alleen naar correlaties op basis van statistiekdefinities waarvoor correlatiekandidaten zijn vastgesteld. Als u wilt dat de verbeterde vraag-en-antwoordfunctie een correlatie nader toelicht, moet de correlatiecoëfficiënt minimaal 0,7 zijn en moet de correlatie zich voordoen binnen de specifieke tijdsperiode waarover u de vraag hebt gesteld. Zie [Inzichten configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#configure-insights) voor informatie over het configureren van correlatiekandidaten.

### Toegevoegd op 8 januari 2026

#### Monitoren of een statistiek op schema ligt om het doel te bereiken (Tableau+-licentie-editie vereist)

Bij statistieken waarvoor een doel is ingesteld, kunt u nu zien of de statistiek naar verwachting aan het einde van de huidige periode dat doel zal bereiken. De status Op schema of Niet op schema voor een bepaalde statistiek wordt naast de vorderingen richting dat doel weergegeven, en de prognoselijn in de grafiek kleurt groen of rood om deze status te weerspiegelen. Als u deze informatie niet voor een statistiek wilt weergeven, schakelt u het inzichtstype Tempo richting doel uit in de statistiekdefinitie. Zie [Inzichten configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#configure-insights) voor meer informatie.

![Inzicht Tempo richting doel dat aangeeft dat een statistiek op schema ligt om een doel voor het kwartaal te bereiken](/tableau/current/nl-nl/online/nl-nl/Img/pulse_pace_to_goal.png)

#### Uw favoriete statistieken bijhouden

Als er belangrijke statistieken zijn die u wilt monitoren, selecteert u het sterpictogram om ze aan uw favorieten toe te voegen. U kunt een statistiek alleen als favoriet toevoegen als u deze volgt.

![Sterpictogram dat een favoriete statistiek aangeeft](/tableau/current/nl-nl/online/nl-nl/Img/pulse_favorite_metric.png)

U kunt de statistieken op uw Tableau Pulse-startpagina zo filteren dat alleen uw favorieten worden weergegeven. U kunt uw voorkeuren voor samenvattingen ook aanpassen, zodat alleen uw favoriete statistieken in e-mail- en Slack-samenvattingen worden weergegeven. Houd er rekening mee dat als u uw samenvattingen zo instelt dat alleen favorieten worden weergegeven, u nog steeds meldingen ontvangt voor alle statistieken die u volgt. Zie [Uw Tableau Pulse-samenvatting beheren](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#manage-digest) voor informatie over het instellen van uw voorkeuren voor samenvattingen.

![Opties voor filteren op alle statistieken of op favoriete statistieken](/tableau/current/nl-nl/online/nl-nl/Img/pulse_favorite_filter.png)

### Toegevoegd op 18 december 2025

#### Uw aangepaste kalender valideren

Wanneer u een aangepaste kalender configureert als onderdeel van een statistiekdefinitie, valideert Tableau Pulse de data om er zeker van te zijn dat deze de juiste indeling hebben. Als deze validatie van uw aangepaste kalender mislukt, ziet u een foutmelding waarmee u de problemen met de kalender kunt oplossen. De fout die wordt weergegeven is de eerste fout die Tableau Pulse tegenkomt. Raadpleeg [Vereisten voor aangepaste kalenders](https://help.tableau.com/current/online/nl-nl/pulse_data_source_requirements.htm#ds-requirement-calendar) om te begrijpen hoe Tableau Pulse de velden in uw aangepaste kalender valideert.

![Foutmelding over aangepaste kalender voor maand die al in gebruik is](/tableau/current/nl-nl/online/nl-nl/Img/pulse_custom_calendar_validation.png)

### Toegevoegd op 20 november 2025

#### Mobiele meldingen ontvangen voor belangrijke wijzigingen in uw statistieken

Tableau Mobile stuurt u nu pushmeldingen wanneer het ongunstige wijzigingen detecteert in statistieken die u volgt. Deze meldingen worden onder andere gegeven wanneer een statistiek een ongunstig drempelbereik overschrijdt en wanneer een nieuwe ongunstige trend wordt gedetecteerd. Tik op een melding om meer te weten te komen over deze wijzigingen in uw data.

![Mobiele melding voor ongunstige trend](/tableau/current/nl-nl/online/nl-nl/Img/pulse_mobile_push_notification.png)

Als u pushmeldingen wilt ontvangen, moet u meldingen voor de Tableau-app op uw apparaat inschakelen. U ontvangt deze meldingen ook als de Tableau Mobile-app gesloten is, maar alleen als u meldingen hebt ingeschakeld. Op Android-apparaten worden deze meldingen standaard uitgeschakeld wanneer u de Tableau-app installeert.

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

#### Inzichten krijgen in doelen en drempelwaarden via de Verbeterde vraag-en-antwoordfunctie (Tableau+-licentie-editie vereist)

Als een statistiek een doel of drempel heeft, biedt de Verbeterde vraag- en antwoordfunctie die context nu en krijgt u inzicht in hoe de data presteren ten opzichte van het doel of de drempel. Voor toegang tot de Verbeterde vraag- en antwoordfunctie selecteert u de knop Vragen bij een statistiek. Selecteer vervolgens een vraag. Of ga naar de startpagina van Tableau Pulse en selecteer een van de vragen uit de Verbeterde vraag- en antwoordfunctie voor een groep statistieken.

![Inzicht in de waarschijnlijkheid dat een doel wordt bereikt](/tableau/current/nl-nl/online/nl-nl/Img/pulse_discover_goal.png)

#### Doelen en drempels controleren op uw Tableau Pulse-startpagina

De statistiekkaarten op het tabblad 'Volgen' op de startpagina tonen nu informatie over doelen en drempelwaarden. U kunt in één oogopslag de prestaties van al uw statistieken zien, vergeleken met de voorafgaande periode en ten opzichte van doelstellingen of drempels.

![Doel voor het kwartaal, weergegeven op een statistiekkaart](/tableau/current/nl-nl/online/nl-nl/Img/pulse_home_card_goal.png)

#### Naar de verbonden databron voor een statistiek gaan

Statistieken en statistiekdefinities zijn nu gekoppeld aan de databron waarmee ze verbonden zijn, zodat u de desbetreffende databron gemakkelijk kunt openen in Tableau Cloud.

- Ga in de definitie van een statistiek naar de stap voor de kerndefinitie en selecteer vervolgens de naam van de databron.
    
    ![Koppeling met databron in statistiekdefinitie](/tableau/current/nl-nl/online/nl-nl/Img/pulse_definition_data_source_link.png)
- Selecteer bij een statistiek het informatiepictogram om de metadata van de statistiek weer te geven en selecteer vervolgens de naam van de databron.
    
    ![Koppeling met databron in statistiek](/tableau/current/nl-nl/online/nl-nl/Img/pulse_metric_data_source_link.png)

### Toegevoegd op 6 november 2025

#### Een beschrijvende legenda op grafieken weergeven

Het overzichtsdiagram voor een statistiek bevat nu een legenda met labels voor elk element in het diagram. Dankzij de legenda kunt u zien welke data in de grafiek compleet zijn, welke nog in ontwikkeling zijn en welke een prognose vormen. Ook kunt u zien wat de doelstellingen en drempelwaarden zijn.

![Legenda van grafiek met waarden voor data die compleet zijn, data in ontwikkeling en data die een prognose vormen](/tableau/current/nl-nl/online/nl-nl/Img/pulse_legend.png)

#### Data filteren met gebruikersfuncties in geavanceerde definities

Wanneer u een statistiekdefinitie maakt met behulp van de geavanceerde editor, kunt u nu gebruikersfuncties toevoegen waarmee u de data kunt filteren voor specifieke gebruikers of groepen. Deze functies vormen een handig alternatief als u geen beveiliging op rijniveau hebt voor de databron waaraan de statistiekdefinitie is gekoppeld. Zie [Gebruikersfuncties](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_user.htm) voor meer informatie over het schrijven van gebruikersfuncties.

### Toegevoegd op 23 oktober 2025

#### De kanalen beheren waar gebruikers samenvattingen kunnen ontvangen

Als Tableau Cloud-beheerder kunt u nu de mogelijkheid uitschakelen waarmee gebruikers Tableau Pulse-samenvattingen en -meldingen via e-mail en Slack kunnen ontvangen. Wanneer een kanaal wordt uitgeschakeld, verschijnt er een bericht in de voorkeuren van Tableau Pulse waarin gebruikers hiervan op de hoogte worden gesteld. Zie [Samenvattingen configureren](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#digest-time) voor meer informatie.

![Site-instelling voor samenvattingskanalen](/tableau/current/nl-nl/online/nl-nl/Img/pulse_channel_setting.png)

#### Instellen op welke dag samenvattingen worden gegenereerd

Als Tableau Cloud-beheerder kunt u nu de dag van de week en de dag van de maand instellen waarop wekelijkse en maandelijkse samenvattingen worden gegenereerd. Tableau Pulse begint op deze dagen op de aangegeven starttijd met het genereren van samenvattingen. Zie [Samenvattingen configureren](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#digest-time) voor meer informatie.

![Site-instelling voor het samenvattingsschema](/tableau/current/nl-nl/online/nl-nl/Img/pulse_schedule_setting.png)

### Toegevoegd op 3 oktober 2025

#### De voorspelling voor een statistiek controleren

Het overzichtsdiagram voor een statistiek toont nu de voorspelde prestaties van de statistiek gedurende de rest van de periode. Prognoses zijn beschikbaar voor sites met een Tableau+-licentie-editie en worden alleen weergegeven voor statistieken met tijdsbereiken tot heden. Als Tableau Pulse geen vertrouwen heeft in een prognose, wordt de prognose niet weergegeven in het overzichtsdiagram. Met de knop Vragen kunt u de prognose alsnog bekijken. Als u geen prognose wilt tonen voor een statistiek, schakelt u het prognose-inzichtstype uit in de statistiekdefinitie. Zie [Inzichttypen in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_insights_platform_insight_types.htm#InsightTypesList) voor meer informatie hierover.

![Statistiekprognose voor het einde van de maand](/tableau/current/nl-nl/online/nl-nl/Img/pulse_forecast.png)

#### Een bestaande statistiekdefinitie klonen

Bespaar kostbare tijd en maak direct een statistiekdefinitie door een bestaande definitie te klonen. Wanneer u een definitie kloont, wordt de volledige configuratie van de oorspronkelijke definitie overgenomen, behalve de governance-stap. Klonen is vooral handig als u definities voor verschillende meetwaarden uit dezelfde databron moet instellen. Om een gekloonde definitie op te slaan, moet u een of meer van de filters voor meetwaarden, aggregaties, tijdsdimensies of aanpasbare statistieken wijzigen, zodat de gekloonde definitie niet identiek is aan de oorspronkelijke definitie. Zie [Een statistiekdefinitie klonen](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#clone) voor meer informatie.

![De knop Definitie klonen](/tableau/current/nl-nl/online/nl-nl/Img/pulse_clone_definition.png)

#### Vragen stellen over doorlopende tijdsperioden met de verbeterde vraag-en-antwoordfunctie

U kunt nu vragen stellen over wat er de afgelopen 7, 14, 30, 60 of 90 dagen met uw data is gebeurd. Met de verbeterde vraag- en antwoordfunctie krijgt u een antwoord dat de precieze periode analyseert. Hierbij wordt hetzelfde filter voor doorlopende datumvensters gebruikt dat u ook op statistieken kunt toepassen. Voor toegang tot de Verbeterde vraag- en antwoordfunctie selecteert u de knop Vragen bij een statistiek. Selecteer vervolgens een vraag. Of ga naar de startpagina van Pulse en selecteer een van de vragen uit de Verbeterde vraag- en antwoordfunctie voor een groep statistieken. Voor de Verbeterde vraag- en antwoordfunctie is een Tableau+-licentie-editie vereist.

![Resultaten van de verbeterde vraag- en antwoordsessie voor de afgelopen 14 dagen](/tableau/current/nl-nl/online/nl-nl/Img/pulse_discover_last_14_days.png)

### Toegevoegd op 11 september 2025

#### Een datumafwijking instellen die dynamisch wordt aangepast aan uw data

Voor statistieken die een bepaalde periode bestrijken, is de weergegeven waarde voor een statistiek die van de huidige dag. Als de databron voor de statistiek geen data voor vandaag heeft, is de statistiekwaarde null. Stel een dynamische datumafwijking in voor de statistiekdefinitie, zodat de statistiek de waarde voor een datum in het verleden weergeeft in plaats van een null-waarde. Met een dynamische afwijking past Tableau Pulse de tijdreeks voor een statistiek aan, zodat deze eindigt met de meest recente datum waarvoor data beschikbaar zijn. Zie [Een datumafwijking instellen](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#date-offset) voor meer informatie.

![Dynamische afwijking voor de tijdinstelling](/tableau/current/nl-nl/online/nl-nl/Img/pulse_dynamic_offset.png)

#### Gemakkelijker te lezen samenvattingen in Verkennen

De Verbeterde vraag-en-antwoordfunctie (Verkennen) past nu intelligente 'markdown'-opmaak toe om gemakkelijk leesbare en inzichtelijke samenvattingen te genereren. Door AI gegenereerde samenvattingen met inzichten worden automatisch gestructureerd met koppen, opsommingstekens en overzichten, waardoor u uw inzichten sneller kunt scannen en begrijpen.

**Opmerking:** Aangepaste opmaakopties worden momenteel in Verkennen niet ondersteund voor samenvattingen met inzichten.

![Samenvattingen met inzichten verkennen](/tableau/current/nl-nl/online/nl-nl/Img/pulse_discover_formatted_briefs.png)

### Toegevoegd op 28 augustus 2025

#### Meer bijdragers tonen op het uitsplitsingsdiagram

Wilt u weten hoe verschillende leden van een dimensie bijdragen aan een statistiek? Selecteer Meer weergeven om meer bijdragers in het diagram te vermelden. In het begin toont het diagram 7 bijdragers. Elke keer dat u op 'Meer weergeven' klikt, worden er 7 extra weergegeven, tot een totaal van 50 bijdragers.

![Knop 'Meer bijdragers weergeven'](/tableau/current/nl-nl/online/nl-nl/Img/pulse_show_more.png)

#### Het tijdsbereik van een statistiek instellen op een doorlopend tijdsvenster

In een doorlopend venster worden de meest recente 7, 14, 30, 60 of 90 dagen aan data weergegeven. U kunt ook een venster selecteren waarin de data voor 1 jaar worden weergegeven in maanden. Dat venster eindigt met de meest recente volledige maand. De vergelijkingsperiode voor deze statistieken volgt hetzelfde doorlopende venster.

Om het tijdsbereik aan te passen, selecteert u de optie Filter op een statistiek. Wanneer u dit filter instelt, maakt u een nieuwe statistiek aan als er nog geen statistiek bestaat met deze filters. Zorg ervoor dat u de gefilterde statistiek volgt om deze bij te houden. Volgers worden niet overgedragen vanuit de vorige statistiek.

![Opties voor doorlopend tijdsvenster](/tableau/current/nl-nl/online/nl-nl/Img/pulse_rolling_window.gif)

#### Generatieve AI gebruiken om vragen te stellen bij het verkennen van een statistiek (Tableau+)

Voor elke statistiek kunt u op Vragen klikken om vragen te stellen met behulp van semantisch zoeken of om dieper op een kwestie in te gaan met generatieve AI. Gebruik de vraag-en-antwoordfunctie in dezelfde interface om snel betrouwbare inzichten te vinden, of gebruik de verbeterde vraag-en-antwoordfunctie (Verkennen) voor een meer conversationele, LLM-gestuurde verkenning in dezelfde context.

![Generatieve AI-vragen over een statistiek](/tableau/current/nl-nl/online/nl-nl/Img/pulse_insight_ask_discover.png)

Ga naar een willekeurige pagina met statistische details in Tableau Pulse en klik op de knop Vragen onder de optie Beste inzichten verkennen. Typ een vraag in de eerste zoekbalk om een semantische zoekopdracht uit te voeren op de gedetecteerde inzichten. Klik in de zoekresultaten op een vraag met het fonkelende pictogram een verbeterde vraag- en antwoordsessie met LLM-verkenning te gebruiken. Op de pagina Verkennen die wordt geopend, kunt u vervolgvragen stellen over dezelfde statistiek of een gerelateerde statistiek die u volgt, allemaal in dezelfde gespreksflow.

U kunt vragen stellen over statistieken die dezelfde databron delen. De reacties van het LLM-model kunnen variëren op basis van de beschikbare data en de dekking van de inzichten. Alleen beschikbaar in Tableau+.

#### Geo-bewuste LLM-aanvraagroutering wordt nu ondersteund in de verbeterde vraag-en-antwoordfunctie (Verkennen) en bij samenvattingen met inzichten

De verbeterde vraag-en-antwoordfunctie (Verkennen) van Tableau Pulse biedt nu ondersteuning voor geo-bewuste LLM-routering via de Einstein GPT-gateway met behulp van Azure Open AI. (Tableau+ of Einstein 1 is vereist.) LLM-aanvragen worden doorgestuurd naar de dichtstbijzijnde ondersteunde regio op basis van uw Salesforce-organisatie. Dit verbetert de latentie en ondersteunt de vereisten voor dataresidentie. Aanvragen in Verkennen worden uitgevoerd via uw Salesforce-organisatie-ID. Zo behoudt u controle over maskering en routering wanneer de benodigde rechten worden gebruikt. Samenvattingen met inzichten in Tableau Pulse waarbij organisatie-ID's worden toegepast die door Tableau worden beheerd, ondersteunen nu ook geo-bewuste LLM-query's.

Er is geen handmatige installatie of regioselectie vereist, afgezien van de vereiste rechten. Maskering kan worden beheerd als dit gekoppeld is aan een betaald recht.

Als de dichtstbijzijnde regio niet beschikbaar of overbelast is, wordt het verkeer automatisch teruggestuurd naar de Azure OpenAI-locatie in de VS. Een terugvaloptie vanuit een Azure OpenAI-regio leidt altijd naar de Amerikaanse Azure OpenAI-regio, nooit rechtstreeks naar OpenAI. Zie [Geo-bewuste LLM-aanvraagroutering op het generatieve AI-platform van Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm) voor meer informatie.

De terugvalinstelling kan niet worden uitgeschakeld. Alleen klanten met Tableau+ hebben toegang tot auditlogboeken om te zien wanneer dit optreedt en alleen deze klanten kunnen de data over terugvalgebeurtenissen uit auditlogboeken ophalen.

### Toegevoegd op 14 augustus 2025

#### Bekijk hoe gerelateerde statistieken vergelijkbaar of verschillend zijn met het inzicht in gecorreleerde statistieken

Gecorreleerde statistieken bieden een nieuw type inzicht dat antwoord kan geven op vragen als: 'Wat is het verband tussen klanttevredenheid en wachttijd?' Tableau Pulse kan nu laten zien in hoeverre een statistiek vergelijkbaar of verschillend is van een andere statistiek die is gemarkeerd als kandidaat om te worden opgenomen in een analyse.

![Statistisch diagram dat de correlatie weergeeft](/tableau/current/nl-nl/online/nl-nl/Img/pulse_insight_correlated_metric.png)

Wanneer u een statistiekdefinitie bewerkt, kunt u maximaal vijf kandidaten selecteren die Tableau Pulse in overweging moet nemen voor correlatie met de statistische data. Deze kandidaten zijn statistiekdefinities die u beschouwt als gerelateerd aan de statistiek en waarvan u verwacht dat ze op vergelijkbare of sterk verschillende manieren zullen veranderen.

![Opties voor het selecteren van correlatiekandidaten](/tableau/current/nl-nl/online/nl-nl/Img/pulse_insight_correlated_metric_candidates.png)

Zie [Inzichten configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#configure-insights) voor meer informatie over het instellen van gecorreleerde statistieken.

#### Blijf op de hoogte van Tableau Pulse-inzichten en -waarschuwingen in de Tableau-app voor Microsoft Teams

Er zijn nu meer Tableau Pulse-functies beschikbaar in de Tableau-app.

- Samenvatting van inzichten: Bekijk de samenvatting van inzichten op de startpagina van Tableau Pulse voor een overzicht van belangrijke wijzigingen in uw data.
- Meldingen: Bekijk meldingen voor ongunstige wijzigingen in de statistieken die u volgt.
- Statistische inzichten in uw voorkeurstaal: de inzichten die voor afzonderlijke statistieken worden weergegeven, weerspiegelen automatisch de taal die is ingesteld voor Microsoft Teams. Houd er rekening mee dat voor de samenvatting van inzichten de taal wordt gebruikt die is ingesteld voor de Tableau-app. Dit is een andere instelling dan de taalinstelling voor Microsoft Teams.

![Tableau Pulse in de Microsoft Teams-app](/tableau/current/nl-nl/online/nl-nl/Img/pulse_teams_app.png)

Zie [Installatiehandleiding: Tableau-app voor Microsoft Teams](https://github.com/tableau/tableau-app-msft-teams) voor informatie over de Tableau-app voor Microsoft Teams.

### Toegevoegd op 7 augustus 2025

#### Doelen of drempelwaarden tonen op het uitsplitsingsdiagram voor statistieken

Op het tabblad Uitsplitsing voor een statistiek kunt u de diagramgegevens wijzigen om doel- of drempeldata weer te geven. Deze optie wordt alleen weergegeven als er een doel of drempelwaarde voor de databron is ingesteld in de statistiekdefinitie. U kunt deze optie uitschakelen door het inzicht voor de uitsplitsing van doelen en drempelwaarden aan te passen in de inzichtinstellingen voor een statistiekdefinitie. Zie [Inzichten configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#configure-insights) voor informatie over het aanpassen van inzichten. Zie [Statistieken in detail verkennen, het tijdsbereik aanpassen of filters toepassen](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#explore-detail) voor informatie over statistiekgegevens.

![Opties voor diagramgegevens](/tableau/current/nl-nl/online/nl-nl/Img/pulse_chart_detail.png)

#### Slack-meldingen buiten de cyclus ontvangen

Als u volgens de planning geen Slack-samenvatting ontvangt op dagen waarop Tableau Pulse een melding identificeert, ontvangt u vanaf nu een Slack-bericht met die melding. Tableau Pulse controleert elke 24 uur de statistieken die u volgt, om na te gaan of deze een ongunstig drempelbereik hebben overschreden en of er sprake is van een nieuwe ongunstige trend voor de data. Op dagen dat u wel een Slack-samenvatting ontvangt, verschijnt de melding bovenaan het samenvatting in plaats van als apart bericht. Zie [Tableau Pulse-meldingen ontvangen](https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm) voor informatie over meldingen.

![Tableau Pulse-melding in Slack](/tableau/current/nl-nl/online/nl-nl/Img/pulse_slack_alert.png)

### Toegevoegd op 24 juli 2025

#### Meldingen over drempelwaarden ontvangen

Wanneer een statistiek die u volgt een ongunstig drempelbereik overschrijdt, ontvangt u hiervan een melding via e-mail, Slack en Tableau Mobile. De melding wordt ook getoond op de Tableau Pulse-site. Zie [Tableau Pulse-meldingen ontvangen](https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm) voor meer informatie.

![Melding voor overschreden drempelwaarde](/tableau/current/nl-nl/online/nl-nl/Img/pulse_threshold_crossed_alert.png)

#### Een ongunstig drempelbereik instellen

Definieer of een statistiek boven of onder een drempelwaarde moet blijven. U kunt een ongunstig bereik instellen voor zowel de drempelwaarden voor databronnen als voor handmatige drempelwaarden. Wanneer de totale waarde voor een statistiek het ongunstige bereik overschrijdt, genereert Tableau Pulse een melding voor de drempelwaarde. Zie [Doelen en drempelwaarden voor databronnen configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#ds-goal) en [Een handmatig doel of handmatige drempel maken](https://help.tableau.com/current/online/nl-nl/pulse_goals.htm#create-goal) voor meer informatie.

![Instelling voor ongunstige drempelwaarde](/tableau/current/nl-nl/online/nl-nl/Img/pulse_threshold_unfavorable_range.png)

#### Statistiekdefinities zoeken en sorteren

Selecteer het zoekpictogram op het tabblad Door statistieken bladeren om de lijst met statistiekdefinities te doorzoeken. Selecteer de kolomkoppen Gecertificeerd, Statistiekdefinitie of Statistieken op die kolommen te sorteren.

![Zoek naar statistiekdefinities](/tableau/current/nl-nl/online/nl-nl/Img/pulse_search_definitions.png)

### Toegevoegd op 10 juli 2025

#### Inzichten opdoen aan de hand van meerdere statistieken dankzij analyse van meerdere statistieken

De Verbeterde vraag-en-antwoordfunctie (Verkennen) ondersteunt nu analyse van meerdere statistieken, zodat u statistieken naast elkaar kunt vergelijken en zinvolle patronen kunt ontdekken. Met de functie worden gedeelde bijdragers uitgelicht, wordt gedetecteerd wanneer trends gelijk opgaan of juist in tegengestelde richtingen bewegen, worden entiteiten gemarkeerd die afwijken van meerdere statistieken en worden statistieken geïdentificeerd die gezamenlijk boven of onder de verwachte bereiken liggen. En dit alles wordt geleverd in één antwoord in natuurlijke taal. Zie [Vragen stellen en inzichten ontdekken in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm) voor meer informatie.

### Toegevoegd op 5 juni 2025

#### Blijf op de hoogte met meldings-e-mails buiten de cyclus

Tableau Pulse verstuurt nu een e-mail als het meldingen vindt op een dag waarop u volgens planning geen samenvatting ontvangt. Voorheen werden meldingen alleen verzonden als onderdeel van samenvattingen. Als de frequentie van uw samenvatting was ingesteld op wekelijks of maandelijks, ontving u geen e-mails over meldingen die werden gevonden op dagen zonder samenvatting. Zie [Tableau Pulse-meldingen ontvangen](https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm) voor meer informatie over meldingen.

![Meldings-e-mail Tableau Pulse](/tableau/current/nl-nl/online/nl-nl/Img/pulse_alert_email.png)

### Toegevoegd op 22 mei 2025

#### Drempels instellen voor statistieken

Meet hoe een statistiek presteert ten opzichte van een drempelwaarde door een databron of handmatige drempel in te stellen. Drempelwaarden voor databronnen zijn dynamische waarden die u instelt voor een statistiekdefinitie. Handmatige drempels zijn een enkele statische waarde die u instelt voor een afzonderlijke statistiek. Iedereen die een statistiek bekijkt, ziet de drempelwaarde. Zie [Doelen en drempelwaarden voor databronnen configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#ds-goal) en [Handmatig doelen en drempels instellen met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_goals.htm) voor meer informatie.

![Drempel ingesteld voor een statistiek](/tableau/current/nl-nl/online/nl-nl/Img/pulse_threshold.png)

### Toegevoegd op 7 mei 2025

#### Een aangepaste kalender instellen

Als de standaard Gregoriaanse kalender niet bij de data van uw organisatie past, kunt u een aangepaste kalender instellen. U hebt nu de flexibiliteit om kalenders te configureren, bijvoorbeeld een 4-5-4-retailkalender. Tableau Pulse aggregeert statistiekdata voor verschillende tijdsperioden en vergelijkingsperioden op basis van de aangepaste kalender. Zie [Een aangepaste kalender instellen](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#custom-calendar) voor meer informatie.

![Instellingen voor aangepaste kalenders](/tableau/current/nl-nl/online/nl-nl/Img/pulse_custom_calendar.png)

#### Vragen stellen op basis van dimensieleden in de verbeterde vraag-en-antwoordfunctie (Verkennen)

Geef uw gebruikers de vrijheid om hun nieuwsgierigheid te uiten en verschillende regio's, segmenten of tijdsperioden te verkennen via natuurlijke taal in de verbeterde vraag-en-antwoordfunctie (Verkennen). Verkennen kan nu vragen beantwoorden waarmee u statistieken kunt filteren op basis van dimensiewaarden (regio, product, segment) of dimensieleden kunt vergelijken (West versus Oost) om betekenisvolle patronen aan het licht te brengen.

U kunt bijvoorbeeld vragen "Laat de verkoop voor Californië zien" of "Vergelijk APAC met EMEA" om het verkennen automatisch uit te breiden zodat dit de volledige set compatibele statistieken omvat. Zie [Vragen stellen en inzichten ontdekken in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm#top) voor meer informatie.

![De pagina Verkennen met een vraag over dimensieleden voor scoping van de context](/tableau/current/nl-nl/online/nl-nl/Img/pulse_discover_dimension_question.png)

#### Vragen stellen en antwoorden krijgen in uw voorkeurstaal met de verbeterde vraag-en-antwoordfunctie (Verkennen)

De verbeterde vraag-en-antwoordfunctie (Verkennen) biedt nu ondersteuning voor meertalige vragen en antwoorden, afgestemd op de door Tableau Cloud ondersteunde talen. Voorgestelde vragen, vervolgvragen en beknopte samenvattingen van inzichten worden aangepast aan de taalinstelling van de site. Verkennen detecteert de invoertaal terwijl u vragen stelt en geeft LLM-antwoorden in die taal, zelfs als deze verschilt van de taal van de site of de data. Statistieknamen en -filters blijven altijd in de oorspronkelijke taal staan met het oog op duidelijkheid en consistentie. Zie [Meertalige ondersteuning voor vragen en antwoorden in Tableau Agent in Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm#Multilin) voor meer informatie.

![De pagina Verbeterde vraag-en-antwoordfunctie (Verkennen) met een kort inzicht en vragen in het Spaans](/tableau/current/nl-nl/online/nl-nl/Img/pulse_discover_multilingual.png)

### Toegevoegd op 24 april 2025

#### Statistiekdefinities certificeren

Laat anderen weten dat een statistiekdefinitie betrouwbaar en aanbevolen is door deze te certificeren. Een Gecertificeerd-badge verschijnt bij statistieken die zijn gebaseerd op gecertificeerde definities. Dankzij deze badge weten gebruikers dat ze bij het nemen van zakelijke beslissingen op deze statistieken kunnen vertrouwen.

U certificeert een statistiekdefinitie in de nieuwe stap voor governance die onderdeel is van het bewerken of maken van definities. De bestaande machtigingsinstellingen voor statistiekdefinities zijn ook verplaatst naar de governance-stap. Zie [Governance configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#configure-governance) voor meer informatie.

![Schakeloptie voor gecertificeerde definitie](/tableau/current/nl-nl/online/nl-nl/Img/pulse_certified_definition.png)

### Toegevoegd op 10 april 2025

#### De statistieken in uw samenvatting van inzichten aanpassen

Wanneer u een statistiek volgt, kunnen opvallende wijzigingen in die statistiek worden weergegeven in de samenvatting van inzichten bovenaan de startpagina van Tableau Pulse en in uw Slack- en e-mailsamenvattingen. U kunt deze samenvattingen nu verder aanpassen door statistieken te dempen. Wanneer u een statistiek dempt, worden inzichten over die specifieke statistiek uit uw samenvatting verwijderd zonder dat u het volgen van de statistiek moet opheffen. Zie [Uw startpagina en samenvattingen aanpassen](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#Grouping) voor meer informatie.

### Toegevoegd op 27 maart 2025

#### Een aangepaste vergelijkingsdatum instellen voor statistieken

Voor statistieken die zijn gefilterd op Vandaag of Gisteren, overschrijft een aangepaste vergelijking de vergelijking met de vorige dag of dezelfde dag van een jaar geleden. Met deze vergelijkingsoptie kunt u data vergelijken van gebeurtenissen die niet elk jaar op dezelfde datum vallen. Zie [Een aangepaste dagelijkse vergelijking instellen](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#custom-daily) voor meer informatie.

![Instellingen voor een aangepaste dagelijkse vergelijking en een referentiedatum](/tableau/current/nl-nl/online/nl-nl/Img/pulse_custom_comparison.png)

#### Het aantal decimalen voor statistiekwaarden kiezen

Als u uw data wilt opmaken met een consistent aantal decimalen, kunt u het precieze aantal tussen 0 en 5 kiezen. Tableau Pulse bepaalt standaard automatisch het aantal decimalen dat wordt weergegeven, met minder decimalen voor hogere waarden. Zie [Statistiekopties definiëren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#options) voor meer informatie.

![Opties voor aantal decimalen tussen 0 en 5](/tableau/current/nl-nl/online/nl-nl/Img/pulse_decimal_places.png)

Toegevoegd op 13 maart 2025

#### Meer inzichten verkennen met de verbeterde vraag-en-antwoordfunctie (Tableau+)

Met de verbeterde vraag-en-antwoordfunctie (Verkennen) kunt u snel een eenvoudig inzichten verkennen in groepen bedrijfskritische statistieken, en vervolgens op de pagina Verkennen dieper ingaan op de details. Wanneer u de statistieken in Tableau Pulse groepeert op databron, definitie of tijdsbestek, gebruikt de functie Verkennen statistische algoritmen om de gegroepeerde statistieken te onderzoeken en inzichten te verkrijgen die relevant, interessant en de moeite van het onderzoeken waard zijn.

![De pagina Verkennen in Tableau Pulse met een kort overzicht van een inzicht, statistische bronnen en een nieuwe vraag die door een gebruiker is ingevoerd](/tableau/current/nl-nl/online/nl-nl/Img/pulse_discover_intro.png)

De verbeterde vraag-en-antwoordfunctie biedt belangrijke inzichten, relevante visualisaties, bronvermeldingen en suggesties voor vervolgvragen waarmee u diepgaander kunt analyseren. Omdat deze optie wordt aangestuurd door AI in Tableau, kunt u vragen stellen in uw eigen woorden en krijgt u relevante, natuurlijke antwoorden over uw data.

De verbeterde vraag-en-antwoordfunctie (Verkennen) is beschikbaar als Tableau+ Premium-functie in Tableau Pulse op zowel web als mobiel. De verbeterde vraag-en-antwoordfunctie (Verkennen) moet worden ingeschakeld in de site-instellingen van Tableau Cloud en vereist een verbinding met een Salesforce-organisatie die Einstein generatieve AI heeft ingesteld voor de geselecteerde Salesforce-organisatie. Zie [Vragen stellen en inzichten ontdekken in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm) en [Tableau Agent in Pulse inschakelen](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#tableau-enhancedQA-discover) voor meer informatie.

#### Betere semantische overeenkomsten in elke taal voor de vraag-en-antwoordfunctie

Als u deze instelling inschakelt, wordt de functie voor semantische overeenkomsten voor elke taal verbeterd wanneer u de vraag-en-antwoordfunctie gebruikt. Wanneer deze instelling is ingeschakeld, worden vragen en inzichtteksten naar OpenAI verzonden als onderdeel van de functie voor semantische overeenkomsten. Alle aanroepen naar OpenAI verlopen via de [Einstein Vertrouwenslaag](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5). Zie [Betere semantische overeenkomsten inschakelen voor vragen en antwoorden in Tableau](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#tableau-better-semantic-match-ask) voor meer informatie

#### Waarschuwingen ontvangen voor nieuwe ongunstige trends

Als Tableau Pulse een nieuwe ongunstige trend detecteert in de data voor een statistiek die u volgt, ontvangt u een melding over die trend in uw e-mail en Slack-samenvattingen. Als u Tableau Mobile gebruikt, ontvangt u ook een melding op uw mobiele apparaat. Zie [Tableau Pulse-meldingen ontvangen](https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm) voor meer informatie.

![Tableau Mobile Pulse-melding voor nieuwe ongunstige trend](/tableau/current/nl-nl/online/nl-nl/Img/pulse_mobile_alert.png)

#### Bepalen wie statistiekdefinities kan maken vanuit een databron

Databronnen beschikken nu over een nieuwe machtiging: Statistiekdefinities maken. Hiermee kunt u voortaan afzonderlijk bepalen wie statistiekdefinities kan maken op basis van een databron en wie statistieken kan bekijken die gebruikmaken van die databron. Zie [Machtigingen voor het maken van statistiekdefinities](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#permissions-create-definition) voor meer informatie.

![Databronmachtiging voor het maken van statistiekdefinities](/tableau/current/nl-nl/online/nl-nl/Img/pulse_data_source_permission.png)

#### Aanpassen wanneer Tableau Pulse begint met het genereren van samenvattingen

Beheerders van Tableau-sites kunnen het tijdstip instellen waarop Tableau Pulse e-mails en Slack-samenvattingen gaat genereren. Als uw data op een specifiek tijdstip worden vernieuwd, worden zo de meest recente data in de samenvattingen weergegeven. Zie [Samenvattingen configureren](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#digest-time) voor meer informatie.

![Site-instelling voor starttijd van data-opname](/tableau/current/nl-nl/online/nl-nl/Img/pulse_digest_site_setting.png)

#### Het aggregatietype instellen voor databrondoelen

U kunt nu zelf aangeven hoe Tableau Pulse de data voor een databrondoel samenvoegt. Meetwaarden kunnen worden geaggregeerd als som, gemiddelde, mediaan, maximum of minimum, en dimensies kunnen worden geaggregeerd als aantal of aantal uniek om een meetwaarde te produceren. Voorheen werden alle databrondoelen geaggregeerd als een som. Bovendien kunt u nu databrondoelen instellen voor statistiekdefinities die gebruikmaken van elke aggregatie. Voorheen kon u databrondoelen alleen maken voor statistiekdefinities waarbij de meetwaarde samengevoegd als een som of aantal. Zie [Doelen en drempelwaarden voor databronnen configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#ds-goal) voor meer informatie.

![Selectieoptie voor aggregatie van databrondoelen](/tableau/current/nl-nl/online/nl-nl/Img/pulse_ds_goal_aggregation.png)

#### Een geavanceerde databrondoel maken

Met de geavanceerde editor kunt u databrondoelen maken met behulp van de vertrouwde Tableau ontwerpomgeving voor visualisaties. U kunt de geavanceerde ook gebruiken om doelen te maken op basis van berekende velden. Zie [Doelen en drempelwaarden voor databronnen configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#ds-goal) voor meer informatie.

![Geavanceerde doeloptie voor databrondoel](/tableau/current/nl-nl/online/nl-nl/Img/pulse_ds_goal_advanced.png)

Toegevoegd in januari 2025

#### Doelen voor de Tableau Pulse-databron

Bij het maken of bewerken van een statistiekdefinitie kunt u a doelen instellen die velden uit de databron gebruiken om de doelwaarden op te geven. Dit doel verschijnt in de statistieken op basis van de definitie en wordt opgeteld op basis van het tijdsbereik van een statistiek. Zie [Doelen en drempelwaarden voor databronnen configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#ds-goal) en [Databronvereisten voor statistiekdefinities](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#ds-requirement-goals) voor meer informatie.

#### Tableau Pulse beschikbaar in 14 talen

Tableau Pulse weerspiegelt nu de taal en landinstellingen die de gebruiker heeft ingesteld op Tableau Cloud en de taal die voor het apparaat is ingesteld op Tableau Mobile. Tableau biedt nu ondersteuning voor de volgende taalinstellingen: Engels (VS), Engels (VK), Frans (Frankrijk), Frans (Canada), Duits, Italiaans, Spaans, Braziliaans Portugees, Zweeds, Japans, Koreaans, Traditioneel Chinees, Vereenvoudigd Chinees en Thais. Zie [Technische specificaties voor Tableau Cloud](https://www.tableau.com/nl-nl/products/techspecs) voor meer informatie.

#### Tableau Pulse-links naar gerelateerde inhoud

Wanneer u een statistiekdefinitie maakt of bewerkt, kunt u koppelingen naar gerelateerde inhoud toevoegen. Deze links worden weergegeven op de Insights Exploration-pagina van elk statistiek. Overweeg om links naar gerelateerde dashboards, Slack-kanalen of workflows toe te voegen, zodat anderen de data kunnen volgen. Zie [De kerndefinitie configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#create) voor meer informatie.

#### Nieuwe randstijl voor dashboardobject in Tableau Pulse

Wanneer u een statistiek in een dashboard insluit, kunt u de stijloptie Tableau Pulse selecteren, zodat het dashboardobject lijkt op de statistiekkaarten met afgeronde hoeken in Tableau Pulse. Zonder deze stijloptie lijken de statistieken op het dashboard op andere dashboardobjecten zonder rand. Zie [Statistieken toevoegen aan dashboards en statistieken maken van dashboards](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#dashboard-object) voor meer informatie.

Toegevoegd in december 2024

#### Het inzicht 'Onverwachte waarden' uitschakelen in Tableau Pulse

In de instellingen voor statistiekdefinities (tabblad Inzichten) kunt u het inzicht 'Onverwachte waarden' uitschakelen om de tekstuele beschrijving en het verwachte bereik (blauwe band in de grafiek) te verbergen. Zie [Inzichttypen in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_insights_platform_insight_types.htm#InsightTypesList) voor meer informatie.

Toegevoegd in november 2024

#### Gepersonaliseerde rangschikking van inzichten in Tableau Pulse

Beheerders kunnen een gepersonaliseerde rangschikking van inzicht in Tableau Pulse in- of uitschakelen via de site-instellingen. Dit is onafhankelijk van de instelling voor de implementatie van Tableau Pulse. Zie [Gepersonaliseerde rangschikking van inzichten uitschakelen](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#PersonalizedInsightRankingSet) voor meer informatie.

Toegevoegd in september 2024

#### Valuta-instelling in Tableau Pulse

Wanneer u uw definitie instelt op het gebruik van de getalopmaak voor valuta, kunt u nu instellen van welk land u de valuta wilt gebruiken. Tableau Pulse geeft vervolgens dat valutasymbool en die getalopmaak weer.

### Toegevoegd in augustus 2024

#### Dashboardobject in Tableau Pulse

U kunt nu een Pulse-statistiekobject toevoegen aan uw dashboards. Wanneer u zo'n object toevoegt, kunt u kiezen uit statistieken die zijn verbonden aan de gepubliceerde databronnen die ook door de werkmap worden gebruikt. Zie [Statistieken toevoegen aan dashboards en statistieken maken van dashboards](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#dashboard-object) voor meer informatie.

#### Groeperen en sorteren in Tableau Pulse

Pas de startpagina en samenvattingen van Tableau Pulse aan door statistieken te groeperen en sorteren. U kunt statistieken nu sorteren op basis van hoe recent u de statistiek hebt gevolgd. U kunt ook statistieken met een gemeenschappelijke statistiekdefinitie of databron groeperen. Zie [Uw startpagina en samenvattingen aanpassen](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#Grouping) voor meer informatie.

#### Doelen in Tableau Pulse

Maak een doel in Tableau Pulse om de vorderingen van een statistiek richting dat doel bij te houden. Als u een doel hebt gemaakt, ziet u uw vorderingen richting dat doel in uw Tableau Pulse-samenvattingen en op uw Tableau Pulse-startpagina. Zie [Handmatig doelen en drempels instellen met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_goals.htm) voor meer informatie.

#### Tableau Pulse heeft de Vragen-ervaring voor het verkennen van inzichten verbeterd

Stel meer vragen over een statistiek om suggesties te krijgen voor inzichten op basis van dezelfde statistiekdefinitie. U kunt nu vragen invoeren waarmee u de granulariteit van tijd aanpast en u kunt dimensionale filters toepassen op de huidige statistiekweergave. Bijvoorbeeld: 'Verkoopcijfers in Utrecht vorige week', 'Zoom in op technologie' of 'En hoe zat het gisteren?' Zie [Hoe Tableau Pulse NLP benadert met vragen en antwoorden om iedereen slagvaardiger te maken](https://www.tableau.nl/blog/how-tableau-pulse-approaches-nlp-with-qa) voor meer informatie.

#### Tableau Pulse voor Salesforce-app

Met de Pulse voor Salesforce-app verbindt u uw Salesforce-organisatie met Tableau, maakt u statistieken op basis van uw Salesforce-data en geeft u deze statistieken weer in Salesforce. Zie [De Pulse for Salesforce-app instellen](https://help.tableau.com/current/online/nl-nl/pulse_salesforce.htm) voor meer informatie.

Toegevoegd in juli 2024

#### Minimale granulariteit van tijd in Tableau Pulse

U kunt nu een minimale granulariteit van tijd instellen voor een statistiekdefinitie. Hiermee beperkt u de tijdsbereiken die gebruikers kunnen selecteren bij het instellen van filters om statistieken te maken. Zo voorkomt u dat gebruikers tijdsbereiken selecteren die zouden resulteren in een lege grafiek omdat er geen data voor die granulariteit bestaan. Zie [De statistiekwaarde definiëren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#Define) voor meer informatie.

#### Tableau Pulse: begin van week op basis van databron

Als de databron waarmee een statistiek verbonden is een ander begin van de week heeft dan de standaardinstelling (zondag), gaat de statistiek uit van die eerste dag. Die dag wordt weergegeven als de eerste dag van de week voor statistiekgrafieken en inzichten die betrekking hebben op wekelijkse waarden.

#### Beperkingen op het bewerken van statistiekdefinities in Tableau Pulse

U kunt beperken wie een statistiekdefinitie kan bewerken of verwijderen, zodat alleen specifieke gebruikers en groepen toegang hebben. Zie [Het bewerken van definities en handmatige doelen en drempelwaarden beperken](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#edit-permissions) voor meer informatie.

#### Inzichttype voor uitschieters op recordniveau in Tableau Pulse

Er is nu een nieuw type inzicht beschikbaar: uitschieters op recordniveau. Hiermee kunt u eenvoudig uitschieters in uw data ontdekken die de statistiekwaarden beïnvloeden. Met dit type inzicht geeft u opvallend hoge of lage waarden voor een statistiek weer, in de context van waarden op rijniveau van de statistiek gedurende een bepaalde periode. Zie [Inzichttypen in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_insights_platform_insight_types.htm#InsightTypesList) voor meer informatie.

#### Tableau Pulse-instelling voor inzichten in uitschieters

Schakel het inzichtstype Uitschieters op recordniveau in of uit om te bepalen of Tableau Pulse naar extreem hoge of lage waarden in uw data moet zoeken. Zie [Inzichten configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#configure-insights) voor meer informatie.

Toegevoegd in juni 2024

#### Tableau Pulse-datumafwijkingen

U kunt nu een datumafwijking toevoegen aan uw statistiekdefinitie om het laatste punt in de tijdreeks te wijzigen van 'Vandaag' in een bepaald aantal dagen in het verleden. Zie [De statistiekwaarde definiëren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#Define) voor meer informatie.

#### Verbeteringen aan het aanpasbare statistiekfilter in Tableau Pulse

De opties voor statistiekfilters die u kunt selecteren, geven nu alleen relevante waarden weer wanneer er definitiefilters zijn toegepast op een statistiekdefinitie. Als voor een statistiekdefinitie dus een definitiefilter is ingesteld om de data te beperken tot bijvoorbeeld een bepaalde regio, worden bijvoorbeeld alleen steden in die regio weergegeven als opties voor aanpasbare statistiekfilters.

#### Gepersonaliseerde rangschikking van inzichten in Tableau Pulse

Verbeter uw ervaring met inzichten door Tableau Pulse te laten weten welke inzichten voor u het meest waardevol zijn. Uw feedback (duim omhoog of omlaag) over inzichten beïnvloedt welke inzichten u als eerste ziet.

#### Tableau Pulse-grafieken in Slack

Wanneer u uw Tableau Pulse-samenvatting bekijkt in Slack, ziet u nu een sparklinegrafiek met de data van die periode.

Toegevoegd in maart 2024

#### Verbeterde statistiekaanbevelingen voor dashboards in Tableau Pulse

Wanneer u aanbevolen statistieken voor dashboards bekijkt, toont Tableau nu meer relevante en informatieve aanbevelingen. Bovendien worden berekende velden uit de databron nu weergegeven in aanbevelingen.

#### Vooraf geaggregeerde velden in statistiekdefinities in Tableau Pulse

Bij het maken van een definitie kunt u nu een veld selecteren dat vooraf is geaggregeerd in de databron en dit gebruiken als de meetwaarde.

#### Toegepaste filters voor statistieken weergegeven in Tableau Pulse

Wanneer u de pagina Inzichtenanalyse voor een statistiek bekijkt, worden de specifieke filters die op die statistiek zijn toegepast nu boven de grafiek weergegeven.

#### Verbeterde navigatieopties in Tableau Pulse

De Tableau Pulse-sparkle (linkerbovenhoek van de pagina Inzichtenanalyse) bevat nu een vervolgkeuzemenu met opties waarmee u naar de startpagina van Tableau Cloud en uw gevolgde statistieken kunt navigeren.

#### Ad-hocvragen voor inzichten in Tableau Pulse

Klik in de ervaring voor begeleide inzichten op de knop Vragen en stel uw eigen vragen over de inzichten die voor een statistiek naar voren zijn gekomen. Ontvang semantisch gematchte suggesties voor meer inzichten. Zie [Hoe Tableau Pulse NLP benadert met vragen en antwoorden om iedereen slagvaardiger te maken](https://www.tableau.nl/blog/how-tableau-pulse-approaches-nlp-with-qa) voor meer informatie.

Toegevoegd in februari 2024

#### Statistieken volgen in Tableau Pulse

Pas filterwaarden aan en volg verschillende statistieken op basis van dezelfde definitie. Wanneer u een statistiek volgt, blijven de tijdsperiode en filterselecties behouden op uw Tableau Pulse-startpagina en in samenvattingen. Zie [Statistieken volgen](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#follow) voor meer informatie.

#### Begeleide inzichten in Tableau Pulse

Met Tableau Pulse kunt u uw data verkennen door vragen te stellen over elk inzicht dat voor een statistiek wordt gedetecteerd. Wanneer u door de voorgestelde vragen over uw data klikt, worden de antwoorden weergegeven in overzichtelijke grafieken met inzichten in de onderliggende data. Zie [Statistieken in detail verkennen, het tijdsbereik aanpassen of filters toepassen](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm#explore-detail) voor meer informatie.

#### Platform met inzichten in Tableau Pulse

Het inzichtenplatform detecteert automatisch drijvende krachten, trends, bijdragende factoren en uitschieters voor statistieken. Het markeert en beschrijft proactief inzichten die van belang zijn met behulp van natuurlijke taal en visuele uitleg. Zie [Het inzichtenplatform en inzichttypen in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_insights_platform_insight_types.htm) voor meer informatie.

#### Samenvattingen van inzichten in Tableau Pulse

Tableau Pulse kijkt naar de statistieken die u volgt en maakt gebruik van AI in Tableau om de belangrijkste inzichten samen te vatten. Samenvattingen van inzichten maken gebruik van een LLM (groot taalmodel) om een gepersonaliseerd overzicht in begrijpelijke taal te bieden. AI in Tableau is gebaseerd op de Einstein Vertrouwenslaag. Dit betekent dat het betrouwbare, ethische en open AI-gestuurde ervaringen mogelijk maakt zonder dat dit ten koste gaat van de databeveiliging en privacy. Zie [Inzichtsamenvattingen belichten interessante statistieken](https://help.tableau.com/current/online/nl-nl/pulse_insights_platform_insight_types.htm#insight-summaries) voor meer informatie.

#### Statistieklaag in Tableau Pulse

De statistieklaag biedt één bron van waarheid voor uw data. Stel statistiekdefinities op om de belangrijkste metadata te specificeren waarop de statistieken worden gebaseerd. Pas vervolgens filters en tijdopties aan om statistieken te maken voor verschillende groepen volgers. Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor meer informatie.

#### Door Tableau Pulse aanbevolen statistieken voor dashboards

Krijg een voorsprong bij het maken van statistieken door de aanbevolen statistieken te selecteren die worden weergegeven voor Tableau-dashboards. Zie [Statistieken toevoegen aan dashboards en statistieken maken van dashboards](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#recommended-metrics) voor meer informatie.

#### Implementatie-instelling in Tableau Pulse

U kunt Tableau Pulse implementeren voor één groep gebruikers of voor alle gebruikers op uw Tableau-site. Zie [Tableau Pulse implementeren voor uw site](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#site-setting) voor meer informatie.

#### Instelling voor samenvattingen van inzichten in Tableau Pulse

U kunt samenvattingen van inzichten in- of uitschakelen, onafhankelijk van de site-instelling die wordt gebruikt om Tableau Pulse te implementeren. Zie [AI in Tableau voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm#tableau-ai) voor meer informatie.

#### Ondersteuning voor fiscale kalender in Tableau Pulse

Tableau Pulse geeft nu fiscale kalenders weer die zijn ingesteld op een databron of op specifieke velden in een databron. Zie [Hoe fiscale kalenders werken met statistieken](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#fiscal) voor meer informatie.

#### Beheerdersinzichten in Tableau Pulse

Tableau Pulse-metadata zijn toegevoegd aan de databronnen Site-inhoud, Gebruikers en Abonnementen voor Beheerdersinzichten. Beheerders kunnen deze databronnen gebruiken om meer informatie te krijgen over de definities en statistieken op een site. Zie [Beheerdersinzichten gebruiken om aangepaste weergaven te maken](https://help.tableau.com/current/online/nl-nl/adminview_insights.htm) voor meer informatie.

#### Primaire tijdvergelijking in Tableau Pulse

U kunt nu een primaire tijdvergelijking instellen als onderdeel van een statistiekdefinitie. Alle statistieken op basis van de definitie gebruiken dan die vergelijking in samenvattingen en inzichten. Zie [De statistiekwaarde definiëren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#Define) voor meer informatie.