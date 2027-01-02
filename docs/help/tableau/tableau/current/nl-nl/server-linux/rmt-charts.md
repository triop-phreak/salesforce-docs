---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6f3d49d589e55f60b600b72859a783dc7db83c5a1aceec505e3d6eb17b82103
title: De prestaties van Tableau Server monitoren met de Tableau Resource Monitoring Tool
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/rmt-charts.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/rmt-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 55d8c96063760e069eed06e30dc74952a29119141be86801f1619b927b325cc8
description: Monitor Tableau Server performance using prebuilt and custom RMT charts.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# De prestaties van Tableau Server monitoren met de Tableau Resource Monitoring Tool

Met Resource Monitoring Tool van Tableau kunt u eenvoudig de status- en prestatieproblemen binnen uw Tableau Server-omgevingen detecteren en oplossen. Eén instantie van de Resource Monitoring Tool biedt beheerders één gemeenschappelijke interface om meerdere Tableau-servers te monitoren.

De Resource Monitoring Tool bestaat uit twee componenten:

- De agent, die data verzamelt over resourcegebruik en prestatieregistratie van interacties in Tableau Server.
- RMT Server, die deze prestatiedata aggregeert en weergeeft in de vorm van grafieken op een webinterface.

De Resource Monitoring Tool kan mogelijk geen informatie verstrekken voor externe Tableau Server-processen:

- Externe opslagplaats: de processtatus wordt niet gemonitord en niet opgenomen in de grafieken
- Extern bestandsarchief: de processtatus wordt niet gemonitord en er wordt geen informatie bijgehouden over de grootte van het extractbestand. De informatie over een mislukte extractie en de tijd die nodig is om de extractie te voltooien, zijn nog steeds beschikbaar.
- Externe gateway: de processtatus wordt niet gemonitord en niet opgenomen in de grafieken.

## Vooraf gemaakte grafieken

De webinterface van de RMT-server heeft ingebouwde dashboards en grafieken waarmee u prestatieknelpunten en -problemen kunt vaststellen. Deze ingebouwde grafieken en statistieken kunt u vinden op de pagina's **Prestaties**, **Activiteit** en **Inhoud**. U kunt ook meldingen (zogenaamde **incidenten**) instellen om uitschieters of ongebruikelijk gedrag te melden op basis van drempelwaarden die u configureert.

Hier vindt u een volledige lijst met mogelijkheden die de Resource Monitoring Tool biedt ter ondersteuning van het monitoren van Tableau Server:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Mogelijkheid</th><th>Component</th><th>Waar vindt u het in RMT Server?</th></tr></thead><tbody><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-incidents-index-incidents.htm">Incidenten/meldingen configureren</a></td><td><ul><li>Hardwareresources op Tableau Server-knooppunt- en -procesniveau.</li><li>Laadtijden weergeven.</li><li>Querytijden.</li><li>Gebeurtenissen voor een defect knooppunt in Tableau Server.</li></ul></td><td><p><b>Beheerder</b> -&gt; <b>Omgevingen</b> -&gt;<b>Omgeving bewerken</b> -&gt; de tabbladen <b>Incidenten</b> of <b>Meldingen</b>.</p><ul><li><p>Gebruik het tabblad <b>Incidenten</b> om incidentdrempelwaarden te configureren.</p></li><li>Gebruik het tabblad <b>Meldingen</b> om te configureren wanneer en hoe u meldingen wilt ontvangen.</li></ul></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-performance-charts.htm">Hardwareresources</a></td><td><ul><li>CPU</li><li>Geheugen</li><li>Schijf</li><li>Netwerk</li></ul></td><td><p>Voor een totaaloverzicht gaat u naar <b>Prestaties</b> -&gt; <b>Omgeving selecteren</b> -&gt;<b>Omgeving</b></p><p>Voor een meer gedetailleerd overzicht, gaat u naar <b>Prestaties</b> -&gt; <b>Omgeving selecteren</b> -&gt; <b>Servers</b></p></td></tr><tr><td><a href="https://help.tableau.com/current/server-linux/nl-nl/rmt-performance-charts.htm">Gebruik van Tableau Server</a></td><td><ul><li>Gelijktijdige gebruikers</li><li>Laadtijden voor geaggregeerde weergaven op de server</li><li>Achtergrondtaken<ul><li>Duur, status en gedetailleerde fouten voor mislukte taken.</li><li>Logboekfragmenten voor mislukte taken.</li></ul></li><li>Querygegevens<ul><li>Duur, status en querytekst voor langlopende of dure query's.</li></ul></li><li>Logboekgegevens voor:<ul><li>Laadtijden voor afzonderlijke weergaven.</li><li>VizQL-sessiegegevens.</li><li>Duur van gebeurtenissen tijdens het laden van de weergave.</li><li>Querytekst, laadtijd en aantal geretourneerde rijen</li><li>Achtergrondtaken en uitvoeringstijden.</li></ul></li></ul></td><td><p>De meeste informatie staat op het tabblad <b>Omgeving</b> van het prestatiedashboard.</p><p><b>Prestaties</b> -&gt; <b>Omgeving selecteren</b> -&gt;<b>Omgeving</b></p><p>Als u de details van de query wilt bekijken, gaat u naar <b>Activiteit</b> -&gt; <b>Dataquery's</b> en selecteert u een query voor meer details.</p><p>Als u logboekgegevens wilt bekijken, gaat u naar <b>Activiteit</b> -&gt; en maakt u een keuze uit de lijst om meer details te bekijken.</p></td></tr></tbody></table>

## Aangepaste grafieken

U kunt ook de data downloaden die worden gebruikt om de vooraf gemaakte grafieken te maken en deze verder verkennen in Tableau. Zie [Bewakingsdata verkennen met Tableau-databronbestanden](https://help.tableau.com/current/server-linux/nl-nl/rmt-tds-files.htm) voor meer informatie.

## Wie kan dit doen?

Elke gebruiker van de Resource Monitoring Tool kan de grafieken bekijken.

## Andere artikelen in deze sectie