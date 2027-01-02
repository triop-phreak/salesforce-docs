---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3dc40662757b58c563c6a8cfdc6c996bb64f127b65a3b8adc8cd0035485d20d5
title: Uw site instellen voor Tableau Pulse
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/pulse_set_up.md
canonical_url: https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b79fc6173b4eabd22f4aefd9ab61a3067ea25ef6fc6f2604f7dee31975fb464
description: Set up your Tableau Cloud site for Tableau Pulse and learn how to control governance for metrics.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw site instellen voor Tableau Pulse

Met Tableau Pulse krijgen gebruikers direct in hun werkproces gepersonaliseerde inzichten in de statistieken die voor hen van belang zijn.Gebruikers met de siterol Creator, Sitebeheerder, Explorer of Explorer (kan publiceren) kunnen statistiekdefinities toevoegen. Alle gebruikers kunnen statistieken volgen om inzichten te verkrijgen en op de hoogte te blijven van wijzigingen in de data.Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor informatie over definities, statistieken en hoe u deze kunt maken.Zie [Statistieken verkennen met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm) voor informatie over hoe kijkers omgaan met statistieken.

![Startpagina van Pulse](/tableau/current/nl-nl/online/nl-nl/Img/pulse_home.png)

Gebruikers die statistieken volgen, ontvangen regelmatig samenvattingen met inzichten in hun data via e-mail of Slack.Met Tableau Pulse kunnen gebruikers die Tableau niet regelmatig gebruiken, toch inzicht krijgen in hun data zonder dat ze de plekken waar ze meestal werken te hoeven verlaten.Als deze gebruikers meer willen weten, kunnen ze naar een statistische waarde op Tableau Cloud gaan om begeleide, selfservice-data-analyse uit te voeren en te zien hoe verschillende factoren hun data beïnvloeden.

## Tableau Pulse implementeren voor uw site

De site-instelling voor de implementatie van Tableau Pulse is standaard uitgeschakeld.Wanneer u Tableau Pulse implementeert, kunt u ervoor kiezen om het in te schakelen voor een enkele groep gebruikers of voor alle gebruikers op uw site.Mogelijk wilt u Tableau Pulse op een gecontroleerde manier uitrollen en voor één groep inschakelen, zodat een subgroep van gebruikers de tool kan verkennen en evalueren voordat u de tool voor de hele organisatie beschikbaar stelt.Zie [Een groep maken en er gebruikers aan toevoegen](https://help.tableau.com/current/online/nl-nl/to_add_users_groups.htm) voor meer informatie over het maken van een gebruikersgroep voor Tableau Pulse.

Ga naar de instellingenpagina voor uw site om Tableau Pulse te implementeren.

1. Selecteer Instellingen in het hoofdnavigatiemenu van Tableau Cloud.
2. Selecteer Tableau Pulse inschakelen onder Tableau Pulse > Implementatie.
3. Kies of u Tableau Pulse voor alle gebruikers wilt inschakelen of voor een bepaalde groep.
4. Als u Tableau Pulse wilt beperken tot een groep, selecteert u de groep.
5. Selecteer Opslaan.

Gebruikers zonder toegang krijgen een bericht als ze een Tableau Pulse-URL bezoeken.Als u Tableau Pulse beperkt tot een groep, is die groep de enige beschikbare groep wanneer u zoekt naar volgers, zelfs als diezelfde gebruikers deel uitmaken van een andere groep.

### API-beschikbaarheid van Tableau Pulse

Het beperken van Tableau Pulse tot een bepaalde groep wordt niet ondersteund op extern API-niveau.Als de site-instelling volledig is uitgeschakeld, geeft de API gebruikers geen toegang tot Tableau Pulse.Als de site-instelling voor Tableau Pulse is ingeschakeld, hebben alle gebruikers er toegang toe in situaties waarin deze via de API wordt aangeroepen, zoals in ingesloten scenario's, ongeacht of de instelling deze beperkt tot een bepaalde groep.Zie [Tableau Pulse insluiten](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_pulse.html) en [Tableau Pulse REST API-methoden](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_pulse.htm) voor meer informatie over het gebruik van de API voor Tableau Pulse.

### Samenvattingen stopzetten die blijven bestaan voor gebruikers zonder toegang

Nadat u Tableau Pulse voor het eerst hebt geïmplementeerd, blijven de services die databronnen opvragen en statistische overzichten verzenden, actief, ongeacht of de site-instelling is in- of uitgeschakeld.De site-instelling bepaalt of Tableau Pulse in het navigatiemenu wordt weergegeven en of gebruikers toegang hebben tot de Tableau Pulse-startpagina en de afzonderlijke statistische pagina's.

Omdat de services voor Tableau Pulse blijven draaien, ontvangen alle gebruikers die eerder toegang hadden tot de statistieken en deze volgden, samenvattingen voor die statistieken, zelfs als u de toegang beperkt tot een groep waartoe ze niet behoren of die gebruikers verwijdert uit de groep met toegang tot Tableau Pulse.Als deze gebruikers proberen de links naar statistieken te openen die in samenvattingen worden verzonden, krijgen ze een melding dat ze geen toegang hebben tot Tableau Pulse en kunnen ze niet aangeven dat ze deze statistieken niet meer willen volgen.

Om te voorkomen dat gebruikers die geen toegang hebben tot Tableau Pulse, samenvattingen ontvangen, verwijdert u die gebruikers uit de statistieken die zij volgen.Doe dit voordat u Tableau Pulse uitschakelt of beperkt tot een kleinere groep gebruikers, zodat deze gebruikers geen samenvattingen ontvangen met links naar statistieken waartoe ze geen toegang hebben.

## Uw site instellen

Als Tableau-beheerder kunt u uw gebruikers helpen het maximale uit Tableau Pulse te halen.Controleer voordat uw gebruikers aan de slag gaan of de vereiste data voor statistieken beschikbaar zijn en schakel optionele functies in.

- Controleer of er gepubliceerde databronnen op uw site beschikbaar zijn waarmee gebruikers statistieken kunnen maken.Zie [Uw Data instellen voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_data_source_requirements.htm) voor informatie over de specifieke datavereisten voor statistieken.Zie [Inzicht in governance voor Tableau Pulse](#permissons) om er zeker van te zijn dat gebruikers toegang hebben tot de data.
- Verbind uw Tableau-site met Slack als u wilt dat uw gebruikers Tableau Pulse-samenvattingen in Slack ontvangen.Zie [Tableau integreren met een Slack-werkruimte](https://help.tableau.com/current/online/nl-nl/slack_admin.htm) voor meer informatie.
- Schakel AI in Tableau in als u wilt dat uw gebruikers gepersonaliseerde inzichtensamenvattingen zien.Zie [AI in Tableau voor Tableau Pulse](#tableau-ai) voor meer informatie.

De oude statistiekenfunctie is sinds februari 2024 buiten gebruik gesteld op Tableau Cloud.Oude statistieken op uw site worden niet overgedragen naar Tableau Pulse.Als u oude statistieken hebt, noteert u de databron, de meetwaarde en de tijdsdimensie en maakt u deze opnieuw aan in Tableau Pulse.Zie [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor meer informatie over de oude statistieken.

## Inzicht in governance voor Tableau Pulse

De toegang tot Tableau Pulse en bijbehorende functies wordt bepaald door een combinatie van instellingen en machtigingen.

- Via site-instellingen wordt bepaald wie toegang heeft tot Tableau Pulse en welke functies voor generatieve AI kunnen worden bekeken.Zie [Tableau Pulse implementeren voor uw site](#site-setting) en [AI in Tableau voor Tableau Pulse](#tableau-ai).
- Via machtigingen voor databronnen en verificatie voor de data zelf wordt bepaald welk statistieken kunnen worden bekeken en welke statistiekdefinities kunnen worden gemaakt.Zie [Machtigingen voor het bekijken van statistieken](#permissions-viewing).
- Met de instellingen voor statistiekdefinities bepaalt u wie deze definities en doelen kan bewerken of verwijderen.Zie [Machtigingen voor het bewerken van statistieken en doelen](#permissions-editing).

### De invloed van siterollen op de toegang tot Tableau Pulse

Gebruikers moeten een siterol Creator, Sitebeheerder Explorer of Explorer (kan publiceren) hebben om statistiekdefinities te kunnen maken, bewerken of verwijderen in Tableau Pulse.Er zijn geen beperkingen qua siterol voor het maken en bekijken van statistieken, het volgen en toevoegen van volgers aan statistieken, of voor het instellen en bewerken van doelen voor statistieken.Als een gebruikers een siterol heeft waarmee een bepaalde actie niet is toestaan, kan de gebruiker die actie niet uitvoeren, ongeacht de machtigingen die aan de gebruiker zijn verleend.

### Machtigingen voor het bekijken van statistieken

Statistieken in Tableau Pulse maken geen deel uit van de projectinhoudshiërarchie in Tableau Cloud en worden niet beheerd door op inhoud gebaseerde machtigingen. Dit betekent dat u een gebruiker niet de mogelijkheid kunt ontzeggen om een individuele statistiek te zien.Door de machtigingen voor een gepubliceerde databron aan te passen, kunt u echter wel bepalen of gebruikers statistieken op basis van die databron kunnen bekijken.Bovendien geldt dat de data die gebruikers zien wanneer ze een statistiek bekijken, voldoen aan de beveiliging op rijniveau die op de databron is toegepast.

Om een statistiek te kunnen bekijken, moeten gebruikers beschikken over:

- De machtigingen Verbinden en Weergeven voor de gepubliceerde databron waarmee de statistiek is verbonden.Zie [Machtigingsmogelijkheden en sjablonen](https://help.tableau.com/current/online/nl-nl/permissions_capabilities.htm) voor meer informatie over machtigingen.
- Toegang tot de data in de databron waaraan de statistiek is gekoppeld.

Tableau Pulse vraagt gebruikers niet om zich aan te melden bij de database of dataverbinding voor de databron.In plaats daarvan moet een van de volgende zaken waar zijn voor gebruikers om toegang te krijgen tot de statistieken:

- De referenties voor de databron zijn ingesloten.Zie [Referenties instellen voor toegang tot uw gepubliceerde data](https://help.tableau.com/current/online/nl-nl/publishing_sharing_authentication.htm) voor informatie over ingesloten referenties.
- De referenties van de gebruiker worden via eenmalige aanmelding doorgegeven aan de databron.
- De referenties van de gebruiker worden opgeslagen voor de databron.Zie [Opgeslagen referenties voor dataverbindingen beheren](https://help.tableau.com/current/online/nl-nl/manage_stored_credentials.htm) voor meer informatie.
- De databron vereist geen verificatie van de gebruiker om toegang te krijgen tot de data.

Als gebruikers een statistiek proberen te bekijken waarvoor ze niet de juiste machtigingen hebben, wordt het bericht getoond dat de statistiek niet bestaat of dat ze geen machtiging hebben om deze te openen.

### Machtigingen voor het maken van statistiekdefinities

Elke gebruiker met de siterol Creator, Sitebeheerder, Explorer of Explorer (kan publiceren) kan statistiekdefinities maken.U kunt gebruikers niet de mogelijkheid ontzeggen om definities te maken. U kunt echter wel de databronnen beperken waarmee gebruikers verbinding kunnen maken bij het maken van statistiekdefinities.

Om een statistiekdefinitie te maken op basis van een databron, moeten gebruikers beschikken over de machtiging 'Statistiekdefinities maken' voor de databron.Ze moeten ook dezelfde toegang hebben die nodig is om een statistiek te bekijken die is gekoppeld aan die databron.Zie [Machtigingen voor het bekijken van statistieken](#permissions-viewing) voor meer informatie.

Als u wilt dat gebruikers statistieken kunnen bekijken op basis van een databron, maar niet dat gebruikers statistieken kunnen maken op basis van die databron, staat u de mogelijkheden Weergeven en Verbinden toe, maar zorgt u dat de gebruiker niet beschikt over de optie Statistiekdefinitie maken.

### Machtigingen voor het maken van statistieken

Er is geen instelling voor het beperken van wie statistieken kan maken in Tableau Pulse, en er zijn geen beperkingen qua siterol voor het maken van statistieken.Elke keer dat een gebruiker een bestaande statistiek filtert, en er nog geen statistiek met die combinatie van filters bestaat, wordt een nieuwe statistiek gemaakt.Zolang gebruikers een bestaande statistiek kunnen bekijken, kunnen ze nieuwe statistieken maken door de filters aan te passen.

### Machtigingen voor het bewerken van statistieken en doelen

U kunt de instellingen voor een statistiekdefinitie aanpassen om te bepalen wie de statistiekdefinitie kan bewerken of verwijderen, en wie doelen voor de statistieken op basis van die definitie kan instellen, bewerken of verwijderen.Houd er rekening mee dat gebruikers door deze instellingen niet de mogelijkheid krijgen om een definitie te bewerken als hun siterol dit niet toestaat.Tableau-beheerders hoeven niet als editors te worden toegevoegd, omdat hun siterol ze de mogelijkheid biedt om alle statistiekdefinities en doelen te bewerken.Zie [Het bewerken van definities en handmatige doelen en drempelwaarden beperken](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#edit-permissions) voor meer informatie.

## Samenvattingen configureren

U bepaalt wanneer en waar gebruikers Tableau Pulse-samenvattingen en meldingen buiten de cyclus ontvangen.

### Beperken op welke kanalen gebruikers samenvattingen kunnen ontvangen

Kies of u gebruikers wilt toestaan om samenvattingen en meldingen te ontvangen via e-mail, Slack of Microsoft Teams.Deze instellingen zijn van toepassing op alle gebruikers op een site.Gebruikers kunnen kanalen ook uitschakelen in hun individuele Tableau Pulse-voorkeuren.

1. Selecteer Instellingen in het hoofdnavigatiemenu van Tableau Cloud.
2. Selecteer onder Tableau Pulse > Samenvatting de kanalen waar gebruikers samenvattingen kunnen ontvangen.
3. Selecteer Opslaan.

Als u wilt dat gebruikers samenvattingen in Slack of Microsoft Teams ontvangen, dient u Tableau met deze toepassingen te verbinden.Zie [Tableau integreren met een Slack-werkruimte](https://help.tableau.com/current/online/nl-nl/slack_admin.htm) en [De Tableau-app instellen voor Microsoft 365](https://help.tableau.com/current/online/nl-nl/teams_set_up.htm) voor meer informatie.

### Starttijd en planning instellen voor samenvattingen

U kunt het tijdstip instellen waarop Tableau Pulse begint met het genereren van samenvattingen.U kunt ook de dag van de week en de dag van de maand instellen waarop wekelijkse en maandelijkse overzichten worden gegenereerd.Deze instellingen zijn handig als uw data op een specifiek tijdstip of datum worden vernieuwd, zodat Tableau Pulse-samenvattingen de nieuwste data bevatten.

1. Selecteer Instellingen in het hoofdnavigatiemenu van Tableau Cloud.
2. Selecteer onder Tableau Pulse > Digest-schema de gewenste tijd bij Starttijd van de samenvatting.De starttijd is het moment waarop Tableau Pulse begint met het genereren van samenvattingen, niet het tijdstip waarop de samenvattingen worden verzonden.Het genereren en verzenden van de samenvattingen kan meer dan een uur duren.
3. Voor de wekelijks en maandelijks frequentie selecteert u de dag van de week en de dag van de maand waarop Tableau Pulse deze samenvattingen moet genereren.
4. Selecteer Opslaan.

## AI in Tableau voor Tableau Pulse

AI in Tableau is de generatieve kunstmatige intelligentietechnologie van Tableau.Tableau Pulse gebruikt 'AI in Tableau' om de volgende mogelijkheden te bieden:

- Gepersonaliseerde samenvattingen van inzichten voor de statistieken die u volgt
- Betere semantische overeenkomsten in elke taal voor de vraag-en-antwoordfunctie
- Tableau Agent in Pulse voor een diepgaande verkenning in gespreksstijl van groepen statistieken en inzichten

De instellingen voor deze functies zijn standaard uitgeschakeld. U moet dus elke instelling afzonderlijk in Tableau Cloud inschakelen om ze te kunnen gebruiken.

**Opmerking**: de instellingen voor 'AI in Tableau' voor Tableau Pulse onafhankelijk van de instelling om Tableau Pulse te implementeren. Dit betekent dat als u Tableau Pulse inschakelt, er geen instellingen voor AI in Tableau worden ingeschakeld.

Tableau Pulse gebruikt de data van uw site niet om de eigen generatieve AI te trainen.Wanneer AI in Tableau een prompt verwerkt om een samenvatting van of overzicht met inzichten te genereren, worden de prompt en het antwoord vergeten.Uw data worden niet buiten Tableau opgeslagen en de enige data die 'AI in Tableau' verzamelt, zijn de vrijwillige feedback die gebruikers kunnen indienen over hun inzichtensamenvattingen.Zie [Generatieve Einstein AI voor Tableau](https://help.tableau.com/current/tableau/nl-nl/about_tableau_gai.htm) voor meer informatie.

### Statistische inzichtsamenvattingen inschakelen

Wanneer u twee of meer statistieken volgt, biedt Tableau Pulse een overzicht waarmee u snel de nieuwste inzichten krijgt in de statistieken die u interesseren.Wanneer het overzicht met inzichten beschikbaar is, wordt het weergegeven in samenvattingen en op de startpagina van Tableau Pulse.Zie [Inzichtsamenvattingen belichten interessante statistieken](https://help.tableau.com/current/online/nl-nl/pulse_insights_platform_insight_types.htm#insight-summaries-highlight-metrics-of-interest) voor meer informatie.

'AI in Tableau'-instellingen zijn standaard uitgeschakeld voor uw site.Schakel deze instelling in, zodat uw gebruikers hun gepersonaliseerde inzichtensamenvattingen kunnen bekijken en snel een overzicht krijgen van belangrijke wijzigingen in hun statistieken.

**Opmerking**: voor deze functie hoeft u zich niet aan te melden bij uw Salesforce-organisatie.

1. Selecteer Instellingen in het hoofdnavigatiemenu van Tableau Cloud en selecteer vervolgens het tabblad Algemeen.
2. Ga naar 'AI in Tableau' en selecteer Tableau Pulse: vat inzichten in belangrijke statistieken samen.
3. Selecteer Opslaan.

**Opmerking**: de instellingen voor 'AI in Tableau' voor Tableau Pulse onafhankelijk van de instelling om Tableau Pulse te implementeren. Dit betekent dat als u Tableau Pulse inschakelt, er geen instellingen voor AI in Tableau worden ingeschakeld.

Wanneer u een 'AI in Tableau'-instelling inschakelt voor Tableau Pulse, zien gebruikers een melding waarin staat dat generatieve AI onjuiste of schadelijke antwoorden kan opleveren.Gebruikers kunnen feedback geven over de kwaliteit van het overzicht met inzichten dat ze zien door een duimpje omhoog of een duimpje omlaag te geven.

AI in Tableau voor Tableau Pulse wordt gebruikt om de taal voor het overzicht van inzichten te genereren, maar AI in Tableau is niet betrokken bij de identificatie van data-inzichten. Er zijn controles om ervoor te zorgen dat er geen getallen worden gewijzigd in het overzicht van inzichten.De inzichten die Tableau Pulse oplevert, zijn gebaseerd op dezelfde typen statistische modellen die worden gebruikt om data te analyseren in de traditionele Tableau-visualisatie-ervaring.

### Betere semantische overeenkomsten inschakelen voor vragen en antwoorden in Tableau

De functie voor vragen en antwoorden detecteert inzichten op basis van één enkele statistiek en stelt verdere vragen voor.U kunt nu uw eigen vragen invoeren waarmee u de granulariteit van tijd aanpast en u kunt dimensionale filters toepassen op de huidige statistiekweergave.Bijvoorbeeld: 'Verkoopcijfers in Utrecht vorige week', 'Zoom in op technologie' of 'En hoe zat het gisteren?'Zie [Vragen stellen en inzichten ontdekken in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm) en [Hoe Tableau Pulse NLP benadert met vragen en antwoorden om iedereen slagvaardiger te maken](https://www.tableau.nl/blog/how-tableau-pulse-approaches-nlp-with-qa).

Betere semantische overeenkomsten voor de vraag-en-antwoordfunctie zijn standaard uitgeschakeld voor uw site.Schakel deze instelling in om de beste semantische resultaten te krijgen wanneer u de vraag-en-antwoordfunctie gebruikt en één enkele statistiek wilt onderzoeken, in welke taal dan ook.

Als u deze instelling inschakelt, wordt de functie voor semantische overeenkomsten voor elke taal verbeterd wanneer u de vraag-en-antwoordfunctie gebruikt.Wanneer deze instelling is ingeschakeld, worden vragen en inzichtteksten naar OpenAI verzonden als onderdeel van het berekeningsproces voor semantische overeenkomsten.Alle aanroepen naar OpenAI verlopen via de [Einstein Vertrouwenslaag](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).

**Opmerking**: voor deze functie hoeft u zich niet aan te melden bij uw Salesforce-organisatie.

1. Selecteer Instellingen in het hoofdnavigatiemenu van Tableau Cloud en selecteer vervolgens het tabblad Algemeen.
2. Ga naar 'AI in Tableau' en selecteer Tableau Pulse: Krijgt betere semantische overeenkomsten op inzichten in elke taal bij het stellen van vragen.
3. Selecteer Opslaan.

**Opmerking**: de instellingen voor 'AI in Tableau' voor Tableau Pulse onafhankelijk van de instelling om Tableau Pulse te implementeren. Dit betekent dat als u Tableau Pulse inschakelt, er geen instellingen voor AI in Tableau worden ingeschakeld.

Wanneer u een 'AI in Tableau'-instelling inschakelt voor Tableau Pulse, zien gebruikers een melding waarin staat dat generatieve AI onjuiste of schadelijke antwoorden kan opleveren.Gebruikers kunnen feedback geven over de kwaliteit van de inzichten die ze zien door een duimpje omhoog of een duimpje omlaag te geven.

### Tableau Agent in Pulse inschakelen

Tableau Agent in Pulse maakt gebruik van AI in Tableau om uw analyses verder te laten gaan dan afzonderlijke statistieken en om verbanden tussen groepen statistieken te onthullen.Zie [Vragen stellen en inzichten ontdekken in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm) voor meer informatie.Tableau Agent in Pulse is een functie van Tableau+, maar u kunt Tableau Agent in Pulse voor een beperkte tijd gratis uitproberen.Zie [Tableau Agent in Pulse uitproberen](https://help.tableau.com/current/online/nl-nl/tableau_gai_trial.htm) voor meer informatie.

**Opmerking:** de naam 'Verbeterde vraag-en-antwoordfunctie (Verkennen)' is gewijzigd in Tableau Agent in Pulse.De functionaliteit blijft hetzelfde.Alleen de naam is veranderd.

Tableau Agent in Pulse is standaard uitgeschakeld voor uw site.Schakel deze instelling in om een vraag-en-antwoordsessie in gespreksstijl mogelijk te maken op basis van groepen statistieken in Tableau Pulse.

**Belangrijk**: voor Tableau Agent in Pulse moet er een Salesforce-organisatie verbonden zijn met Tableau Cloud.De verbindingsinstellingen staan aan het begin van de sectie AI in Tableau in de Algemene instellingen in Tableau Cloud.Bovendien moet Einstein generatieve AI in Salesforce zijn ingesteld voor de Salesforce-organisatie die u selecteert.

Teneinde Tableau Agent in Pulse beschikbaar te stellen in Tableau Cloud, dient u configuratiewijzigingen door te voeren in zowel Salesforce als uw Tableau Cloud-site.Volg de instructies voor de uit meerdere stappen bestaande procedure die wordt beschreven in [Tableau Cloud-sites configureren voor AI](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai).

Voor de proefversie van Tableau Agent in Pulse is geen speciale verbinding met een Salesforce-organisatie vereist.Zie [Uw proefversie van Tableau Agent in Pulse starten](https://help.tableau.com/current/online/nl-nl/tableau_gai_trial.htm#start-trial) voor meer informatie over het starten van de proefversie.

1. Volg de instructies in het Help-onderwerp [Tableau Cloud-sites configureren voor AI](https://help.tableau.com/current/online/nl-nl/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai).
2. Selecteer Instellingen in het hoofdnavigatiemenu van Tableau Cloud en selecteer vervolgens het tabblad Algemeen.
3. Zoek onder AI-instellingen per functie naar de rij voor Tableau Agent in Pulse: ontdek diepere inzichten met spraakgestuurde analyse.
4. Selecteer Inschakelen in het menu Acties (...).Als u de functie alleen voor bepaalde groepen gebruikers wilt inschakelen, selecteert u Gebruikerstoegang en vervolgens de groepen die u toegang wilt verlenen.
5. Selecteer Opslaan.

**Opmerking**: de instellingen voor 'AI in Tableau' voor Tableau Pulse onafhankelijk van de instelling om Tableau Pulse te implementeren. Dit betekent dat als u Tableau Pulse inschakelt, er geen instellingen voor AI in Tableau worden ingeschakeld.

Wanneer u een 'AI in Tableau'-instelling inschakelt voor Tableau Pulse, zien gebruikers een melding waarin staat dat generatieve AI onjuiste of schadelijke antwoorden kan opleveren.

## Gepersonaliseerde rangschikking van inzichten uitschakelen

De instelling Gepersonaliseerde rangschikking van inzichten is standaard ingeschakeld voor uw Tableau-site.Wanneer deze instelling is ingeschakeld, kunnen gebruikers feedback geven op inzichten (duimpje omhoog of omlaag).Deze feedback wordt vervolgens door het Tableau Pulse Insights-platform gebruikt om de soorten inzichten die aan een gebruiker worden getoond, verder te personaliseren en te rangschikken.Deze instelling is onafhankelijk van de instelling voor de implementatie van Tableau Pulse.

1. Selecteer Instellingen in het hoofdnavigatiemenu van Tableau Cloud en selecteer vervolgens het tabblad Algemeen.
2. Selecteer Inschakelen (Gebruikers kunnen feedback geven om de inzichten die ze ontvangen te verbeteren) onder de gepersonaliseerde rangschikking van inzichten.
3. Selecteer Opslaan.

Wanneer de optie voor gepersonaliseerde rangschikking van inzichten is uitgeschakeld, kunnen gebruikers geen positieve of negatieve feedback geven op individuele inzichten.

## Problemen met statistieken oplossen

Als gebruikers op uw site geen data zien wanneer ze een statistiekdefinitie maken of wanneer ze een statistische waarde bekijken, is er mogelijk een probleem met uw databron.Houd er rekening mee dat als de datum van vandaag het begin is van de huidige periode voor de tijdreeks, zoals de eerste dag van de maand, de grafiek alleen dat punt zal weergeven.Dit probleem ligt niet aan uw databron.Naarmate de periode vordert, worden er nieuwe punten aan de tijdreeks toegevoegd.

**Als een gebruiker een statistiekdefinitie maakt en er geen data in het voorbeeld staan:** Tableau Pulse presenteert voorbeelddata voor de huidige periode tot nu toe.Als de geselecteerde maatregel geen recente data bevat, ziet de gebruiker geen voorbeeld in de grafiek.Controleer de databron om te verifiëren of de data worden bijgewerkt.

**Als een gebruiker een statistiek bekijkt die eerder data bevatte, maar nu geen data meer bevat:** controleer of een veld dat door de statistiek wordt gebruikt, is verwijderd of gewijzigd in de databron.Bewerk de statistiekdefinitie om rekening te houden met deze wijziging. De wijziging wordt dan doorgevoerd in alle statistieken die op die definitie zijn gebaseerd.Zie [Een statistiekdefinitie bewerken](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#edit) voor meer informatie.