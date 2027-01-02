---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4159434a6897d4ba88509f63639eb03a9d7fd36d0cbbba6acc4f073903511f42
title: Alleen toegang verlenen tot goedgekeurde sites
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/restrict_site_access.md
canonical_url: https://help.tableau.com/current/online/nl-nl/restrict_site_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59c1bde5a697c9807915faa2cf96395051239bdf9e91eafe957f544e6483f676
description: Restrict user access to approved Tableau Cloud sites only using an SSL proxy.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Alleen toegang verlenen tot goedgekeurde sites

Vanaf mei 2026 (Tableau 2026.2) kunt u het netwerk van uw organisatie zo configureren dat gebruikers alleen toegang krijgen tot goedgekeurde Tableau Cloud-sites.Deze beveiligingsfunctie helpt ongeoorloofd delen van data te voorkomen door de toegang tot niet-geautoriseerde sites zoals persoonlijke proefsites of Tableau Cloud-sites van andere organisaties te blokkeren.

**Opmerking:** in dit onderwerp wordt beschreven hoe u kunt bepalen tot welke sites uw gebruikers toegang hebben via uw netwerk.Om te bepalen vanaf welke locaties uw gebruikers toegang hebben tot sites, kunt u [IP-filtering](https://help.tableau.com/current/online/nl-nl/ip_filtering.htm) overwegen.

### Voordelen van het beperken van de toegang tot sites

Sitespecifieke toegang is een netwerkgebaseerde beveiligingscontrole waarmee uw organisatie kan afdwingen tot welke Tableau Cloud sites gebruikers toegang hebben vanaf uw netwerk.Als de mogelijkheid geconfigureerd is, kunnen gebruikers zich alleen aanmelden bij en communiceren met Tableau Cloud-sites die expliciet door uw organisatie zijn goedgekeurd.Deze aanpak is vooral belangrijk in sectoren en regio's met strenge eisen op het gebied van databeveiliging, zoals de financiële dienstverlening, de gezondheidszorg en organisaties in de publieke sector.

Met deze mogelijkheid kunnen organisaties:

- **Dataverlies voorkomen:** voorkom dat gebruikers bedrijfsdata uploaden naar niet-geautoriseerde Tableau Cloud-proefsites of andere sites
- **Naleving handhaven:** voorkom ongeoorloofd gebruik van niet-goedgekeurde Tableau Cloud-sites om aan te tonen dat u controle hebt over waar organisatiedata kunnen worden gepubliceerd en gedeeld
- **Aan wettelijke vereisten voldoen:** voldoe aan strenge vereisten voor databeveiliging in gereguleerde sectoren en regio's

### Hoe het werkt

Sitespecifieke sitetoegang werkt via de netwerkinfrastructuur van uw organisatie:

1. Uw organisatie configureert een SSL-proxyserver om HTTPS-verkeer naar Tableau Cloud (`*.online.tableau.com`) te onderscheppen.
2. De proxy voegt de `X-Tableau-Allowed-Sites` koptekst toe aan aanvragen die aangeven welke Tableau Cloud-sites zijn goedgekeurd voor toegang.
3. Tableau Cloud leest deze kopteksten en verleent of blokkeert toegang op basis van de lijst met goedgekeurde sites.
4. Wanneer een gebruiker toegang probeert te krijgen tot een niet-goedgekeurde site, wordt de toegang geweigerd.

**Belangrijk:** Tableau-ondersteuning kan u niet helpen met het configureren van of het oplossen van problemen met SSL-proxy's.

### De gevolgen van het beperken van de sitetoegang

Wanneer deze mogelijkheid is ingeschakeld voor uw netwerk, heeft dit gevolgen voor de volgende toegang:

- Toegang via een webbrowser
- Tableau Desktop\-verbindingen met Tableau Cloud
- Tableau REST-API-aanroepen
- Ingesloten weergaven

### Voordat u begint

Voor sitespecifieke toegang is coördinatie vereist tussen Tableau Cloud-cloudbeheerders en de IT-beheerder van uw organisatie.Voordat u deze mogelijkheid implementeert, moet u ervoor zorgen dat u het volgende hebt:

- **SSL-proxy-infrastructuur**: een SSL-proxyserver die het onderscheppen van SSL en het invoegen van HTTP-kopteksten ondersteunt
- **IT-ondersteuning**: technische resources voor het configureren van de proxyserver en het onderhouden van koptekstinvoeging
- **Site-inventaris**: een volledige lijst met goedgekeurde Tableau Cloud site-ID's

## Organisatiespecifieke sitetoegang configureren

Het implementeren van site-specifieke toegang omvat zowel IT-configuratie als doorlopend Tableau Cloud beheer.

### Stap 1: identificeer goedgekeurde sites

De beste manier om een uitgebreide lijst met site-ID's voor goedgekeurde sites te genereren, is via Tableau Cloud Manager (TCM) en de ontwikkelaarstools van uw webbrowser.

1. Open een webbrowser en ga naar de ontwikkelaarstools van de browser.
2. Ga naar [Tableau Cloud Manager](https://cloudmanager.tableau.com/) en meld u aan als cloudbeheerder.
3. Ga terug naar de ontwikkelaarstools van de browser en doe het volgende op het tabblad Netwerk:

1. Zoek naar aanvragen naar `https://<your-tenant-name>.cloudmanager.tableau.com/api/v1/tenants/<tenantId>/sites`.
2. Ga naar `sites?maxResults=200`.
3. Inspecteer de respons.De respons bevat een lijst met alle sites binnen uw tenant, inclusief de site-ID's.Site-ID's worden vermeld als `siteUUID`.
4. Leg alle `siteUUID`\-waarden in de respons vast om de lijst met sites samen te stellen die in de `X-Tableau-Allowed-Sites`\-koptekst moeten worden opgenomen.

### Stap 2: configureer samen met IT de SSL-proxy

Geef uw IT-beheerder de lijst met goedgekeurde sites en configureer samen de SSL-proxy.

Configureer de SSL-proxy om de volgende koptekst toe te voegen aan aanvragen voor `*.online.tableau.com`.De HTTP-koptekstwaarde is een door komma's gescheiden lijst met goedgekeurde site-ID's.Er kunnen maximaal ongeveer 400 site-ID's in de koptekst worden vermeld.

- Voor één site: `X-Tableau-Allowed-Sites: siteUUID`
- Voor meerdere sites: `X-Tableau-Allowed-Sites: siteUUID1,siteUUID2,siteUUID3`

**Opmerking:** als uw Tableau Cloud-site is geconfigureerd voor het gebruik van een [aangepast domein](https://help.tableau.com/current/online/nl-nl/custom_domain.htm), moet de IT-beheerder de SSL-proxy configureren om de `X-Tableau-Allowed-Sites` koptekst toe te voegen aan aanvragen voor het aangepaste domein.

### Stap 3: valideer de verkeersroutering via de proxy

Nadat de SSL-proxy is geconfigureerd, moet de IT-beheerder valideren dat al het gebruikersverkeer naar uw sites via de geconfigureerde SSL-proxy wordt gerouteerd. Zo weet u zeker dat de HTTP-koptekst op elke aanvraag wordt toegepast.

### Stap 4: test de configuratie

Test de configuratie om te controleren of goedgekeurde sites toegankelijk zijn en niet-goedgekeurde sites worden geblokkeerd.

U kunt de configuratie als volgt testen:

1. **Controleer de blokkering:** controleer of de blokkering werkt door naar een site te gaan die niet is opgenomen in de lijst met site-ID's die aan de HTTP-koptekst zijn toegevoegd.
    
    De blokkering werkt wanneer een HTTP 403 (Verboden)-respons wordt weergegeven.
2. **Controleer de toegestane toegang:** controleer of de toegang werkt door naar een site te gaan die is opgenomen in de lijst met site-ID's die aan de HTTP-koptekst zijn toegevoegd.
    
    De toegang werkt wanneer de pagina normaal wordt geladen.
3. **Controleer de compatibiliteit met eerdere versies:** controleer de compatibiliteit met eerdere versies door de HTTP-header `X-Tableau-Allowed-Sites` te verwijderen uit uw proxyconfiguratie.Navigeer naar uw site.
    
    De compatibiliteit met eerdere versies werkt wanneer de pagina normaal wordt geladen.

## Problemen oplossen

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Symptoom</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Probleem</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Oplossing</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Gebruikers melden onverwachte HTTP 403 (Verboden)-fouten</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Onverwachte HTTP&nbsp;403 (Verboden)-fouten</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controleer of de site-ID's in de <code>X-Tableau-Allowed-Sites</code> koptekst exact overeenkomen met de sites die gebruikers proberen te bezoeken.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Gebruikers krijgen tot geen enkele site toegang</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Alle sites zijn ontoegankelijk</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Controleer of de koptekst <code>X-Tableau-Allowed-Sites</code> de juiste site-ID's bevat, en er geen typefouten of extra spaties zijn.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: bold;"><code>X-Tableau-Allowed-Sites</code> lijkt niet te werken</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-weight: normal;">De functie lijkt niet te werken</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Controleer of de SSL-proxy de <code>X-Tableau-Allowed-Sites</code>-koptekst correct toevoegt aan aanvragen naar <code>*.online.tableau.com</code>.</td></tr></tbody></table>