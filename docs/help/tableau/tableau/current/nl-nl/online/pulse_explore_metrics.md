---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a19b3d0f6506567a0232f28f0df21d96b570134e86480478aed33832fe74fb41
title: Statistieken verkennen met Tableau Pulse
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/nl-nl/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3d6e91d0bbdfcbd21898ded4d523add8e268ac41c477a1aa3b87b1c7637336cd
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Statistieken verkennen met Tableau Pulse

Met Tableau Pulse kunt u direct in uw werkproces datagestuurde besluiten nemen. U krijgt inzichten in de statistieken die u volgt.Als u bijvoorbeeld regelmatig over een bepaalde statistiek rapporteert, kan Tableau Pulse u inzicht geven in belangrijke wijzigingen in uw data.Met Tableau Pulse kunnen gebruikers met de siterollen Creator, Sitebeheerder Explorer of Explorer (kan publiceren) een statistiekdefinitie maken die de metadata voor alle gerelateerde statistieken bevat.Alle gebruikers kunnen statistieken volgen en ermee werken. Deze statistieken maken gebruik van de kerndefinitie plus optionele filters om de data af te stemmen op verschillende doelgroepen en doeleinden.Wanneer u een statistiek volgt, worden inzichten in uw data rechtstreeks geleverd op de plek waar u werkt: via e-mail of Slack.

Elke samenvatting bevat contextuele inzichten over de statistieken die u volgt. U kunt ook afzonderlijke statistieken bekijken voor meer inzichten.Zie [Einstein Generatieve AI voor Tableau](https://help.tableau.com/current/tableau/nl-nl/about_tableau_gai.htm) voor meer informatie over AI in Tableau.

## Aan de slag met Tableau Pulse

1. Vouw op de startpagina van Tableau Cloud het linkerdeelvenster uit en kies Pulse.
2. Vanuit Tableau Pulse kiest u [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm), als er nog geen statistieken zijn gemaakt.
3. Gebruik de balk Zoeken of het tabblad Door statistieken bladeren om bestaande statistieken te vinden en kies Volgen om inzicht te krijgen in specifieke statistieken.
4. Vanuit het menu Meer acties (...) van een statistiekkaart kunt u volgers beheren, details bekijken of gerelateerde statistieken bekijken (statistieken die dezelfde kernstatistiekdefinitie hebben, maar verschillende filters of tijdscontexten).

Zie [Statistiekdefinities en statistieken](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#Metric) voor een gedetailleerde uitleg en voorbeeld van hoe statistiekdefinities en statistieken werken.

## Statistieken in detail verkennen, het tijdsbereik aanpassen of filters toepassen

Op de pagina Inzichtenanalyse kunt u de statistiek in één oogopslag bekijken, waaronder:

- de huidige statistiekwaarde;
- de procentuele verandering ten opzichte van de voorgaande periode die wordt vergeleken;
- filters toegepast op de statistiekdefinitie;
- en inzichten over die statistiek.

Kies op de statistiekpagina Filter om de geanalyseerde tijdsperiode te wijzigen.U kunt ook de gefilterde waarden aanpassen die op de statistiek worden toegepast.

Alle gebruikers kunnen filterwaarden aanpassen en verschillende statistieken volgen op basis van dezelfde definitie.Wanneer een gebruiker een statistiek volgt, worden de tijdsperiode en filterselecties bewaard op de startpagina en in de samenvattingen.

Op het tabblad Overzicht ziet u een lijndiagram van de prestaties van uw statistiek, inclusief de richting waarin de statistiek zich beweegt.Beweeg de muis over verschillende punten van het lijndiagram om de waarde van de statistiek op verschillende tijdspunten te bekijken.

![Op de pagina Inzichtenanalyse staat een lijndiagram van de Super Store-verkoop.](/tableau/current/nl-nl/online/nl-nl/Img/pulse_explore_insights.png)

Op het tabblad Uitsplitsen ziet u hoe de verschillende waarden in uw statistiek bijdragen aan de totale waarde.En u kunt de dimensie kiezen waarin u uw statistiek wilt laten uitsplitsen.Standaard wordt bij deze statistiek bijvoorbeeld Regio weergegeven, maar u kunt de statistiek ook uitsplitsen per Regiomanager of Segment.

![Het tabblad Uitsplitsing toont een staafdiagram van de Super Store-verkoop per regio.](/tableau/current/nl-nl/online/nl-nl/Img/pulse_breakdown.png)

Als er een doel of drempelwaarde voor een databron is ingesteld in de statistiekdefinitie, kunt u de diagramgegevens aanpassen om de doel- of drempeldata voor elke bijdrager weer te geven.Standaard wordt in het overzichtsdiagram een vergelijking gemaakt met data uit de voorgaande periode.De optie Grafiekgegevens wordt niet weergegeven voor statistieken waarvoor handmatige doelen of drempels zijn ingesteld.

![Opties voor diagramgegevens](/tableau/current/nl-nl/online/nl-nl/Img/pulse_chart_detail.png)

Met Tableau Pulse kunt u uw data verkennen door vragen te stellen over elk inzicht dat voor een statistiek wordt gedetecteerd.Wanneer u door de voorgestelde vragen over uw data klikt, worden de antwoorden weergegeven in overzichtelijke grafieken met inzichten in de onderliggende data.

![Een begeleide vraag-en-antwoordervaring met een staafdiagram dat de topverkoop per regiomanager weergeeft.](/tableau/current/nl-nl/online/nl-nl/Img/pulse_q_and_a.png)

Als u het inzicht dat u zoekt niet ziet, klikt u op de knop Vragen links van de beschikbare vragen en voer vervolgens een nieuwe vraag over de statistiek in.Op basis van uw vraag zoekt Tableau Pulse naar semantische overeenkomsten voor inzichten die worden gedetecteerd voor de statistiek die u onderzoekt. Deze overeenkomsten worden ook gerangschikt.Vervolgens wordt er voor elk gedetecteerd inzicht een vraag gesteld.De filterinstellingen en de data die beschikbaar zijn voor de statistiek, beïnvloeden de inzichten die Tableau Pulse kan detecteren.

Wanneer Tableau Agent in Pulse is ingeschakeld in Tableau Pulse, ziet u voorgestelde vragen op de startpagina van Tableau Pulse op basis van statistieken die zijn gegroepeerd op databron, definitie of tijdsbereik.Als u een vraag selecteert, wordt u doorgestuurd naar een pagina met belangrijke inzichten, relevante visualisaties, bronvermeldingen en suggesties voor vervolgvragen waarmee u diepgaander kunt analyseren.Tableau Agent in Pulse wordt aangestuurd door AI in Tableau. Zo kunt u vragen stellen in uw eigen woorden en krijgt u relevante, natuurlijke antwoorden over uw data.Zie [Vragen stellen en inzichten ontdekken in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_ask_discover_qa.htm) voor meer informatie.

## Statistieken volgen

Volg een statistiek om deze bij te houden op uw Tableau Pulse-startpagina en in samenvattingen.Zie [Statistieken volgen en volgers beheren in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_manage_followers.htm) voor informatie over de volgende statistieken.

## Statistieken delen in Slack

Plak de link voor een statistiek in een direct Slack-bericht, -kanaal of -canvas. De statistiek wordt uitgevouwen en u ziet een momentopname van de statistiek, de statistiekwaarde en -vergelijking, de belangrijkste inzichten en eventuele meldingen.Klik op de momentopname van de statistiek om meer details over de statistiek te bekijken.In hetzelfde deelvenster als de details vindt u op het tabblad Gesprekken elke openbare thread waarin de statistiek is gedeeld in Slack.Klik op de link om de statistiek in Tableau te openen en meer inzicht te krijgen in de statistiek.U kunt ook het menu Meer acties (⋮) selecteren voor directe links om een doel of drempelwaarde in te stellen of om volgers voor de statistiek te beheren.

**Opmerking:** u kunt een statistiek alleen uitvouwen als de Slack-werkruimte waarin u de statistiek deelt, verbonden is met uw Tableau-site.

### Hoe gebruikersfilters gedeelde statistieken beïnvloeden

De afbeelding van de momentopname van de statistiek in het bericht dat u deelt, weerspiegelt de statistiek zoals u deze ziet.Als u gebruikersfilters op de data hebt toegepast, zien andere Slack-gebruikers uw gefilterde weergave van de data.Wanneer iemand anders het deelvenster Details voor een statistiek opent, wordt de momentopname van de statistiek gegenereerd op basis van de machtigingen van die persoon.Als deze persoon andere gebruikersfilters dan u heeft toegepast, kan de momentopname van de statistiek anders zijn.

## Uw startpagina en samenvattingen aanpassen

Pas de startpagina van Tableau Pulse aan door statistieken te sorteren, groeperen of filteren.Sorteer statistieken op Tijdsbereik of Onlangs gevolgd.Groepeer statistieken die een statistiekdefinitie of een databron delen.Filter statistieken om alleen uw favorieten weer te geven.

1. Selecteer op uw Tableau Pulse-startpagina de optie Sorteren op of Filteren op.
2. Geef aan hoe u de statistieken wilt filteren of sorteren, bijvoorbeeld gegroepeerd op statistiekdefinitie.
3. Kies voor de sorteervolgorde Instellen als standaardvolgorde om deze toe te passen op uw Tableau Pulse-startpagina, het Tableau Mobile Pulse-tabblad, de Slack-samenvatting en e-mailoverzicht.Zie [Uw Tableau Pulse-samenvatting beheren](#manage-digest) voor instructies voor het filteren van statistieken die u in samenvattingen ontvangt.

U kunt statistieken in uw samenvatting van inzichten ook dempen zonder dat u het volgen van de statistiek hoeft op te heffen.Uw samenvatting van inzichten wordt boven aan uw startpagina en in uw samenvattingen weergegeven.De kaarten voor gedempte statistieken worden nog steeds weergegeven op uw Tableau Pulse-startpagina en in uw samenvattingen.

1. Open uw Tableau Pulse-startpagina.
2. Selecteer de optie Meer acties (drie puntjes boven elkaar) vanuit de statistiek die u wilt dempen.
3. Selecteer Dempen in Samenvatting van inzichten.

Als u het dempen van een statistiek wilt opheffen, zoekt u de statistiek op de startpagina van Tableau Pulse en selecteert u de optie Meer acties (drie puntjes boven elkaar).Selecteer vervolgens Opnemen in samenvatting van inzichten.

**Opmerking:** Uw samenvatting van inzichten wordt gegenereerd wanneer u twee of meer statistieken volgt.Als uw samenvatting van inzichten niet wordt gegenereerd, volg dan meer statistieken of schakel het dempen van gevolgde statistieken uit.

## Uw Tableau Pulse-samenvatting beheren

U kunt kiezen via welke kanalen u Tableau Pulse-samenvattingen ontvangt en hoe vaak u samenvattingen ontvangt.Standaard worden samenvattingen wekelijks verzonden.Samenvattingen bevatten inzicht in belangrijke wijzigingen in uw data, zodat u op de hoogte blijft.

1. Selecteer in Tableau Pulse uw gebruikerspictogram in de rechterbovenhoek en selecteer vervolgens Voorkeuren.
2. Kies hoe u samenvattingen wilt ontvangen (e-mail, Slack en Microsoft Teams).Als uw beheerder samenvattingen voor een bepaald kanaal heeft uitgeschakeld, kunt u dat kanaal niet inschakelen.
3. Kies hoe vaak u samenvattingen wilt ontvangen (dagelijks, wekelijks of maandelijks).
4. Kies of u alle statistieken die u volgt wilt ontvangen, of alleen favorieten.Deze instelling heeft alleen invloed op de statistiekkaarten die in samenvattingen worden weergegeven.U blijft meldingen ontvangen voor alle statistieken die u volgt.
5. Selecteer Opslaan.

E-mail- en Slack-overzichten worden verzonden naar het e-mailadres dat is gekoppeld aan uw Tableau-site.Teams-samenvattingen worden verzonden naar het Teams-account dat is toegewezen aan uw Tableau-account.Deze toewijzing wordt uitgevoerd door uw Teams-beheerder wanneer deze de Tableau-app voor Microsoft 365 instelt.

Om Tableau Pulse-samenvattingen in Slack te ontvangen, moet uw beheerder eerst [Tableau integreren met een Slack-werkruimte](https://help.tableau.com/current/online/nl-nl/slack_admin.htm).U ontvangt Tableau Pulse-samenvattingen automatisch in de Tableau-app voor Slack.Deze samenvattingen worden weergegeven op het tabblad Berichten van de Tableau-app voor Slack.Als u alles wilt ervaren wat de Tableau-app voor Slack te bieden heeft (zoals het zoeken naar visualisaties, het delen van visualisaties en het ontvangen van meldingen), moet u de Tableau-app voor Slack verbinden met uw Tableau-site.Zie [Meldingen ontvangen, en zoeken en delen met de Tableau-app voor Slack](https://help.tableau.com/current/online/nl-nl/slack_tableau.htm) voor meer informatie over de Tableau-app voor Slack.

Als u Tableau Pulse-samenvattingen wilt ontvangen in Microsoft Teams, moet uw beheerder eerst de Tableau-app voor Microsoft 365 instellen.Bovendien moet u de Tableau-app minimaal één keer openen en minimaal één statistiek volgen om samenvattingen te ontvangen.Deze samenvattingen worden weergegeven op het tabblad Activiteiten van de Tableau-app voor Microsoft Teams.Zie [De Teams-app gebruiken](https://help.tableau.com/current/online/nl-nl/teams_explore.htm#explore) voor informatie over toegang tot de Tableau-app in Teams.Zie [De Tableau-app instellen voor Microsoft 365](https://help.tableau.com/current/online/nl-nl/teams_set_up.htm) voor informatie over het instellen van de app als beheerder.

## Problemen oplossen voor Tableau Pulse

Tableau Pulse is alleen beschikbaar op Tableau Cloud.Als u geen door AI gegenereerde inzichten in uw Tableau Pulse-samenvattingen hebt, heeft uw beheerder deze functies mogelijk niet ingeschakeld voor uw site.Zie [Uw site instellen voor Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_set_up.htm) voor meer informatie.

Controleer of uw voorkeurskanalen (e-mail, Slack en Microsoft Teams) zijn ingeschakeld voor het ontvangen van uw Tableau Pulse-samenvatting.E-mail- en Slack-samenvattingen worden verzonden naar het e-mailadres dat is gekoppeld aan uw Tableau-account.Als u uw samenvatting niet ontvangt, controleer dan het e-mailadres dat aan uw account is gekoppeld.E-mailsamenvattingen van Tableau Pulse worden mogelijk niet correct opgemaakt als u bepaalde e-mailclients gebruikt, zoals Thunderbird of oudere versies van Outlook.

U kunt ook uw Tableau Pulse-voorkeuren controleren om te bevestigen dat uw samenvatting met de gewenste frequentie (dagelijks, wekelijks of maandelijks) via e-mail, Slack en Microsoft Teams wordt verzonden.Als uw Tableau Pulse-samenvatting niet op tijd klaar was, kunt u uw statistieken bekijken op de Tableau Pulse-startpagina.

Als een statistiek die u hebt gevolgd, niet meer in uw samenvatting of op uw Tableau Pulse-startpagina staat, is de statistiek verwijderd.