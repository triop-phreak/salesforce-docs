---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dacaa8b3a4342e1fa6b47d4ca80df0f4ea407dc9e5d926f63a9ac1ed563b287e
title: Statistieken insluiten in webpagina's (buiten gebruik gesteld)
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/embed_metrics.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/embed_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c57c667c6293ffcf26a34482b4344bb961199d125f2c57cb0548cf1485c305c7
description: Embed legacy metrics into webpages. This retired feature was replaced by Tableau Pulse.
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Statistieken insluiten in webpagina's (buiten gebruik gesteld)

**Buitengebruikstelling verouderde functie Statistieken**

De verouderde functie Statistieken van Tableau is in februari 2024 buiten gebruik gesteld in Tableau Cloud en in Tableau Server versie 2024.2. In oktober 2023 heeft Tableau de mogelijkheid buiten gebruik gesteld om verouderde statistieken in Tableau Cloud en Tableau Server versie 2023.3 in te sluiten. Met Tableau Pulse hebben we een verbeterde ervaring ontwikkeld waarmee u statistieken kunt bijhouden en vragen kunt stellen over uw data. Zie [Statistieken maken met Tableau Pulse](https://help.tableau.com/current/online/nl-nl/pulse_create_metrics.htm) voor meer informatie over de nieuwe ervaring en [Statistieken maken en problemen met statistieken oplossen (buiten gebruik gesteld)](https://help.tableau.com/current/online/nl-nl/metrics_create.htm) voor de buiten gebruik gestelde functie.

U kunt statistieken insluiten om ze naast andere webinhoud weer te geven, in de context waarin ze het meest relevant zijn voor uw bezoekers. Wanneer u een ingesloten statistiek laadt, krijgt u de meest recente data die beschikbaar is, omdat u rechtstreeks verbinding maakt met uw data in Tableau Server of Tableau Cloud.

Als u statistieken in een webpagina wilt insluiten, kopieert u de HTML-insluitcode in Tableau Server of Tableau Cloud of gebruikt u het onderstaande JavaScript-voorbeeld. U kunt meerdere statistieken op één pagina insluiten, zolang de statistieken afkomstig zijn van dezelfde Tableau-site.

Ingesloten statistieken werken met dezelfde webbrowsers die worden ondersteund door Tableau Cloud en Tableau Server. Zie de [Technische specificaties](https://www.tableau.com/nl-nl/products/techspecs) voor een lijst met ondersteunde browsers. Hoewel insluiten wordt ondersteund door Safari, moeten bezoekers 'Tracking tussen sites voorkomen' uitschakelen om ingesloten inhoud te kunnen zien.

De insluitcode en parameters voor ingesloten statistieken verschillen van die voor ingesloten weergaven. Zie [Weergaven insluiten in webpagina’s](https://help.tableau.com/current/pro/desktop/nl-nl/embed.htm) voor meer informatie over ingesloten weergaven.

**Opmerking:** uw Tableau-beheerder kan de sites waar insluiting is toegestaan, beperken of insluiting volledig uitschakelen. Als uw ingesloten statistiek niet wordt geladen, neem dan contact op met uw beheerder om te controleren of de site waarop u de statistiek hebt ingesloten wel op de toelatingslijst voor insluitingen staat. Zie [Tableau Site-instellingen voor insluiten](https://help.tableau.com/current/api/embedding_api/nl-nl/docs/embedding_api_site.html) voor meer informatie.

## De insluitcode kopiëren

De snelste manier om een statistiek in te sluiten, is door de insluitcode van Tableau te kopiëren.

1. Navigeer in Tableau Cloud of Tableau Server naar de detailpagina voor de statistiek die u wilt insluiten.
2. Klik op de knop Statistiek delen.
3. Klik op Insluitcode kopiëren.  
    ![De knop Insluitcode kopiëren in het dialoogvenster Delen](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/share_embed_code_metrics.png)
4. Plak de insluitcode op de webpagina waar u de statistiek wilt insluiten.

## Uw eigen insluitcode schrijven

Wanneer u de insluitcode kopieert van Tableau Server of Tableau Cloud, kopieert u de HTML-insluitcode, zonder optionele parameters. Als u meer controle wilt over de ingesloten statistiek, kunt u de HTML aanpassen of het JavaScript-voorbeeld gebruiken om uw eigen script te schrijven.

### HTML-voorbeeld

```
<tableau-metric
	src='https://mycompany/#/metrics/1'
	link-target='https://example.com'>
</tableau-metric>
<script type='module' src='https://mycompany/javascripts/api/tableau.metric.1.latest.min.js'></script>
```

### JavaScript-voorbeeld

```
<div id='metricDiv'/>
<script type='module'>
	import { TableauMetric } from 'https://mycompany/javascripts/api/tableau.metric.1.latest.min.js';
				
	let metric = new TableauMetric();

	metric.src = 'https://mycompany/#/metrics/1';
	metric.linkTarget = 'https://example.com';document.getElementById('metricDiv').appendChild(metric);
</script>
```

## Parameters voor insluitcode

Met de parameters voor de insluitcode kunt u zowel de HTML- als JavaScript-insluitopties aanpassen.

<table class="table--plain"><thead><tr><th>Parameter</th><th>Waarden</th><th>Beschrijving</th><th>Voorbeeld</th></tr></thead><tbody><tr><td>src<br>(vereist)</td><td>tekenreeks</td><td>De URL van de statistiek in Tableau Server of Tableau Cloud.</td><td><code>https://mycompany/#/metrics/1</code></td></tr><tr><td><p>link-target (HTML)</p><p>linkTarget (JavaScript)<br></p><p>(optioneel)</p></td><td>tekenreeks</td><td>De URL waar bezoekers naartoe worden geleid als ze op de statistiek klikken. Als er geen doel is opgegeven, wordt de ingesloten statistiek gekoppeld aan de bron-URL.</td><td><code>http://example.com</code></td></tr></tbody></table>

## Verificatie voor ingesloten statistieken

Voor ingesloten statistieken gelden dezelfde licentie- en machtigingsbeperkingen als in Tableau Server en Tableau Cloud. Om een ingesloten statistiek te kunnen bekijken, moet de bezoeker zich aanmelden bij een account op de Tableau-site waarvan de statistiek is ingesloten. In tegenstelling tot ingesloten weergaven, is het bij ingesloten statistieken niet mogelijk om een gastaccount te gebruiken om statistieken weer te geven aan bezoekers die niet zijn aangemeld.

Viewers die zich niet in een ander tabblad hebben aangemeld bij Tableau Server of Tableau Cloud, worden gevraagd zich aan te melden via de ingesloten statistiek zelf. Om zich te kunnen aanmelden via een ingesloten statistiek, moet de browser van de bezoeker zo zijn geconfigureerd dat cookies van derden worden toegestaan.

Ingesloten statistieken ondersteunen alle verificatiemethoden voor Tableau Server en Tableau Cloud, met uitzondering van vertrouwde verificatie. Voor statistieken die zijn ingesloten vanuit Tableau Server, moet de server HTTPS gebruiken om de communicatie te beveiligen.

Om eenmalige aanmelding (SSO) voor ingesloten statistieken mogelijk te maken, moet uw Tableau-beheerder een vertrouwensrelatie configureren tussen Tableau Server en een externe autorisatieserver (alleen voor Tableau Server) of een met Tableau verbonden app en een webpagina. Zie [Een EAS registreren om SSO in te schakelen voor ingesloten inhoud](https://help.tableau.com/current/server-linux/nl-nl/connected_apps_eas.htm) in de hulpsectie van Tableau Server of [Verbonden apps in Tableau configureren om SSO in te schakelen voor ingesloten inhoud](https://help.tableau.com/current/online/nl-nl/connected_apps.htm) in de hulpsectie van Tableau Cloud voor meer informatie.

## Hoe statistiek-URL's worden gestructureerd

Om een statistiek in te sluiten, geeft u de URL van de statistiek op en de URL van het JavaScript dat wordt gebruikt om de statistiek te renderen. Statistiek-URL's volgen enigszins verschillende patronen in Tableau Cloud, Tableau Server-omgevingen met één site en Tableau Server-omgevingen met meerdere sites. Als u niet zeker weet hoe u de URL moet opmaken, kopieert u de insluitcode, aangezien deze zowel de statistiek-URL als de JavaScript-URL bevat.

Statistieken moeten worden gehost op Tableau Server of Tableau Cloud. U kunt een statistiek niet insluiten vanuit een lokaal bestand.

### Structuur statistiek-URL

- Tableau Cloud-site: `https://<pod>.online.tableau.com/#/site/<sitename>/metrics/<metric>`
- Tableau Server met één site (of de standaardsite): `https://<servername>/#/metrics/<metric>`
- Tableau Server met meerdere sites: `https://<servername>/#/site/<sitename>/metrics/<metric>`

### Structuur JavaScript-URL

De statistiek-URL verandert op basis van de site waarvan u de statistiek insluit, maar de JavaScript-URL die de statistiek weergeeft verandert niet, omdat deze de site niet bevat.

- Tableau Cloud-site: `https://<pod>.online.tableau.com/javascripts/api/tableau.metric.1.latest.min.js`
- Tableau Server: `https://<servername>/javascripts/api/tableau.metric.1.latest.min.js`