---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a3b83f70b54f94df81da5f5b330d3b27c57725e6667cbccd5e0d35e3fc887ff
title: Tableau Pulse-meldingen ontvangen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/pulse_alerts.md
canonical_url: https://help.tableau.com/current/online/nl-nl/pulse_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a3a8593541623942b07577eaf7574cfd1144211242d76f90f3fedf1274d0e72
description: Get Tableau Pulse alerts when important changes happen to metrics that you follow.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Tableau Pulse-meldingen ontvangen

Tableau Pulse waarschuwt u wanneer een statistiek die u volgt, een ongunstig drempelbereik overschrijdt of een nieuwe ongunstige trend vertoont. Deze meldingen verschijnen in uw e-mail- en Slack-samenvattingen en worden verzonden als mobiele meldingen, zodat u geen belangrijke wijzigingen in uw data mist. Als u de frequentie van uw samenvatting hebt ingesteld op wekelijks of maandelijks, stuurt Tableau Pulse een e-mail- en een Slack-bericht met de meldingen die zijn gegenereerd op dagen dat u geen samenvatting ontvangt.

## Hoe Tableau Pulse meldingen identificeert

Tableau Pulse controleert één keer per 24 uur op meldingen. Deze controle wordt uitgevoerd op hetzelfde moment dat Tableau Pulse e-mail- en Slack-samenvattingen genereert. Als een melding voor een drempel of trend wordt gevonden, wordt die melding opgenomen in de samenvatting van die dag. Als u die dag volgens planning geen samenvatting ontvangt, stuurt Tableau Pulse een e-mail en Slack-bericht over de melding. Deze niet-geplande berichten worden op hetzelfde tijdstip verzonden als het tijdstip waarop normaliter samenvattingen worden verzonden. Er wordt de komende 24 uur ook een waarschuwingsbadge weergegeven op de kaart van de getroffen statistiek en op de Inzichtenanalyse-pagina van die statistiek. Deze badge blijft staan tot de volgende keer dat Tableau Pulse controleert op meldingen

### Meldingen voor overschreden drempelwaarden

Voor statistieken waarvoor een ongunstig drempelbereik is gedefinieerd, waarschuwt Tableau Pulse u wanneer de geaggregeerde statistiekwaarde het ongunstige bereik overschrijdt. De totale statistiekwaarde is de waarde voor het volledige tijdsbestek waarop de statistiekwaarde betrekking heeft, bijvoorbeeld de som van een meting voor de maand. Deze geaggregeerde waarde vindt u bovenaan op de kaart van de statistiek en op de pagina Inzichtenanalyse. Sommige statistieken bevatten grafieken met niet-cumulatieve waarden. Als een van de niet-cumulatieve waarden het ongunstige drempelbereik overschrijdt, wordt er geen melding geactiveerd, tenzij die wijziging ertoe leidt dat de geaggregeerde waarde binnen het ongunstige bereik komt.

Tableau Pulse informeert u alleen wanneer de statistiek voor het eerst het ongunstige bereik bereikt. Indien de waarde vervolgens binnen het ongunstige bereik blijft, ontvangt u geen meldingen meer. Als de totale waarde echter weer binnen een gunstig bereik komt en daarna weer binnen een ongunstig drempelbereik, ontvangt u opnieuw een melding.

### Meldingen van trendwijziging

Het Tableau Pulse-inzichtenplatform bewaakt statistieken om belangrijke wijzigingen in de data te detecteren. De melding voor trendwijziging is een van de inzichttypen waarnaar het inzichtenplatform zoekt. Zie [Het inzichtenplatform en inzichttypen in Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_insights_platform_insight_types.htm) voor meer informatie over Tableau-inzichten.

Er wordt een trendwijzigingsmelding weergegeven als er sprake is van een nieuwe ongunstige trend voor een statistiek.

- Een trend moet aanzienlijk afwijken van de actuele trend om te worden aangemerkt als 'nieuw'. De wijziging kan een stijging, afvlakking of omkering van de voorgaande trend inhouden.
- Er moet een sentiment zijn ingesteld op de statistiekdefinitie om te bepalen of de stijgende of dalende waarde ongunstig is.
- De trendwijziging moet zich over ten minste drie perioden voordoen. Een ongunstige verandering van één dag vormt geen trend.

Tableau Pulse waarschuwt u alleen op de dag waarop de trend voor het eerst wordt geïdentificeerd. Zolang de trend zich voortzet, krijgt u geen meldingen meer over de trend. Omdat het inzichtenplatform bij het identificeren van trends rekening houdt met patronen in uw data, ontvangt u geen meldingen voor verwachte seizoensgebonden veranderingen.

Ga naar een statistiekpagina en selecteer de badge Trendwijziging. Selecteer vervolgens Ga naar inzicht om details over de trend te bekijken.

![De badge Trendwijziging](/tableau/current/nl-nl/online/nl-nl/Img/pulse_trend_change_badge.png)

Bekijk de grafiek om de datapunten te zien die de ongunstige trend vormen.

![De grafiek Trendwijziging](/tableau/current/nl-nl/online/nl-nl/Img/pulse_trend_change_chart.png)

## Nieuwe meldingen bekijken

Meldingen worden weergegeven in e-mail- en Slack-samenvattingen, in de statistieken die u volgt en als mobiele meldingen.

<table class="table--plain"><thead><tr><th width="30%">Locatie</th><th>Beschrijving van melding</th></tr></thead><tbody><tr><td>E-mail- en Slack-samenvattingen</td><td>Meldingen worden bovenaan uw samenvatting weergegeven. De meldingen die in een samenvatting worden weergegeven, zijn de meldingen die zijn gevonden op het moment dat de samenvatting is gegenereerd. Meldingen worden niet samengevoegd in wekelijkse of maandelijkse samenvattingen.</td></tr><tr><td>E-mail en Slack</td><td>Als Tableau Pulse meldingen vindt op een dag waarop u volgens planning geen samenvatting ontvangt, ontvangt u een e-mail- en een Slack-bericht met die meldingen.</td></tr><tr><td>Startpagina van Tableau</td><td>Meldingen worden in het Tableau Pulse-meldingencentrum bovenaan de startpagina weergegeven. Meldingen worden 24 uur lang weergegeven tot de volgende keer dat Tableau Pulse controleert op nieuwe ongunstige trends.<p><img src="https://help.tableau.com/current/online/nl-nl/Img/pulse_homepage_alert_center.png" alt="Tableau Pulse-meldingencentrum"></p><p>Meldingsbadges worden ook weergegeven op de statistieken die u volgt. U ziet geen meldingen wanneer u bladert of zoekt naar statistieken die u niet volgt.</p></td></tr><tr><td>Tableau Mobile</td><td>U ontvangt een melding op uw mobiele apparaat als Tableau Mobile op het desbetreffende apparaat wordt uitgevoerd. Als u de Tableau Mobile-app volledig afsluit, ontvangt u geen melding. Pas de meldingsinstellingen van uw mobiele apparaat voor Tableau Mobile aan om de meldingen op dit apparaat uit te schakelen.</td></tr></tbody></table>

## Meldingen voor een statistiek uitschakelen

U ontvangt meldingen voor alle statistieken die u volgt. U kunt meldingen uitschakelen voor afzonderlijke statistieken.

1. Open de statistiek waarvoor u meldingen wilt uitschakelen.
2. Selecteer het menu Acties (...) en selecteer Meldingen uitschakelen.

U kunt meldingen weer inschakelen door het menu Acties te selecteren en vervolgens Meldingen uitschakelen te selecteren.

## Bepalen of Tableau Pulse controleert op wijzigingen in drempelwaarden of trends

Er zijn geen aparte instellingen voor meldingen in Tableau Pulse. Als er een ongunstig drempelbereik is gedefinieerd voor een statistiek, geeft Tableau Pulse een melding wanneer die statistiek binnen het ongunstige bereik komt.

Met de inzichteninstelling Melding van trendwijziging bepaalt u of Tableau Pulse inzichten genereert voor nieuwe trends en of nieuwe ongunstige trends als meldingen aan volgers worden weergegeven. Zie [Inzichten configureren](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm#configure-insights) voor meer informatie over het uitschakelen van inzichttypen.

Als u dit inzichttype uitschakelt voor een statistiekdefinitie, worden de wijzigingen toegepast op alle statistieken die op die definitie zijn gebaseerd. Met deze instelling worden ook trendinzichten op de pagina Inzichtenanalyse van een statistiek uitgeschakeld. Het is niet mogelijk om de melding uit te schakelen zonder het inzicht uit te schakelen.

Als u het inzichttype uitschakelt, wordt de melding voor de getroffen statistieken niet onmiddellijk verwijderd. De meldingen worden verwijderd de volgende keer dat Tableau Pulse controleert op wijzigingen en samenvattingen genereert. Dit kan tot 24 uur duren.