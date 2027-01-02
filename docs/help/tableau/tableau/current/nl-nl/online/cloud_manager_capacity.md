---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d411cb905af4e050aa1095ebb514be4d363c23b91be765ba7e081f363dec64b1
title: Capaciteit beheerd in Tableau Cloud Manager
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/cloud_manager_capacity.md
canonical_url: https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e24a7ea8e31bcf90c20edab450f69a94824a9f46d7549d5282e7864a69ed233
description: Manage site capacity on the tenant, like extract and flow concurrency, in Tableau Cloud Manager.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Capaciteit beheerd in Tableau Cloud Manager

Capaciteitsbeheer is een verzameling mogelijkheden die te vinden zijn op de pagina Capaciteiten in Tableau Cloud Manager (TCM).Capaciteitsbeheer in TCM geeft cloudbeheerders meer zichtbaarheid en controle over de manier waarop resources worden verdeeld over de sites op een tenant.

![Afbeelding van de pagina Capaciteiten van TCM.](/tableau/current/nl-nl/online/nl-nl/Img/tcm_ccm_homepage.png)

Vanaf mei 2026 (Tableau 2026.1) is capaciteit een combinatie van vaste sitelimieten en sitelimieten die op tenantniveau kunnen worden geconfigureerd.Bepaalde mogelijkheden worden geconsolideerd in limieten op tenantniveau, ook wel cloudlimieten genoemd, die een gedeelde capaciteitspool vormen.Als Cloud-beheerder kunt u uit deze pool putten om capaciteit toe te wijzen aan sites die deze het meest nodig hebben.

De volgende capaciteitstypen kunnen in TCM worden beheerd:

- [Gelijktijdigheid van extracten](#extracts)
- [Extract-API's](#extract_apis)
- [Gelijktijdigheid van abonnementen](#subscriptions)
- [Publicatie-API's](#publish_apis)
- [Gelijktijdigheid van de flow](#flows)
- [VizQL Data Service-API's](#vds_apis)
- [Visualisaties](#visualizations) (indien gelicentieerd met een op capaciteit gebaseerd model)
- [Pulse-samenvattingen](#pulse_digests) (indien gelicentieerd met een op capaciteit gebaseerd model)

**Opmerkingen:**

- Het type capaciteit dat u in TCM kunt beheren, is onderhevig aan verandering naarmate we onze infrastructuur verder ontwikkelen.
- De capaciteit kan worden vergroot met de Tableau Cloud-editie, het aantal Creator-licenties of door het op capaciteit gebaseerde licentiemodel voor viewers in te schakelen.

In dit onderwerp worden de capaciteiten op tenantniveau besproken die met behulp van TCM kunnen worden geconfigureerd en toegewezen aan de sites op de tenant.Zie [Capaciteit die op de site wordt ingesteld](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity_site.htm) voor capaciteiten met vaste limieten, het optimaliseren van die limieten en suggesties voor het oplossen van problemen.

### Voordelen van capaciteitsbeheer in TCM

Capaciteitsbeheer in TCM biedt de volgende voordelen:

- **Proactieve zichtbaarheid.**Zie capaciteitslimieten op tenantniveau en site.Gebruik verbruiksdata en highlights om tijdig actie te ondernemen wanneer sites limieten naderen of bereiken. Zo kunt u de impact op uw gebruikers beperken.
- **Flexibiliteit om middelen te herverdelen.**Verplaats capaciteit op tenantniveau tussen sites op basis van gebruik en bedrijfsbehoefte.
- **Gecentraliseerd beheer.**Beheer de toewijzing op tenantniveau in TCM.U hoeft geen sitebeheerder op een specifieke site te zijn om de capaciteit te bekijken of aan te passen.
- **Ondersteun groei.**Reserveer capaciteit voor nieuwe locaties, seizoenspieken of andere perioden met grote vraag.

## Capaciteit in TCM

Op de pagina Capaciteiten worden drie categorieën informatie weergegeven:

- **Cloudlimieten:** Cloudlimieten is de capaciteitspool voor de sites op een tenant.De capaciteitswaarden staan voor de maximaal beschikbare capaciteit.
- **Standaardlimieten voor de site:** Standaardlimieten voor de site vormen de capaciteit die wordt toegewezen aan alle nieuwe sites en sites waarvoor de limieten niet zijn aangepast.
- **Toewijzing en gebruik van middelen:** Dashboard om de toewijzing en het verbruik van resources op de tenant te bewaken.Het verbruik wordt weergegeven door het gebruik van gelijktijdigheid of frequentielimieten, afhankelijk van het capaciteitstype, en wordt gemarkeerd door visuele indicatoren wanneer limieten bepaalde drempelwaarden bereiken.Zie [Capaciteitsstatistieken in Tableau Cloud Manager](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity_metrics.htm) voor meer informatie.

**Opmerking:** de gebruikscapaciteit met frequentielimieten wordt in TCM gemeten op uurbasis, met uitzondering van Pulse-samenvattingen (indien beschikbaar), die op dagelijkse basis worden gemeten.

### Gelijktijdigheid van extracten

Een tenant beschikt over een aangewezen capaciteit voor extractvernieuwingsjobs.De extractcapaciteit is het aantal gelijktijdige extractvernieuwingsjobs dat een site op de tenant tegelijk kan uitvoeren.

Afhankelijk van de beschikbare systeembronnen wordt de wachttijd (d.w.z. de tijd voordat een job start) aangepast, zodat een job binnen 15 minuten vanaf de geplande starttijd wordt gestart.

De volgende jobs tellen onder andere mee voor de extractcapaciteit:

- Geplande vernieuwingen
- Handmatige vernieuwingen
- Het maken van een extract
- Bepaalde opdrachtregel- of API-aanroepen die vernieuwingen activeren, waaronder het incrementeel toevoegen van data

Zie [Extracten - dagelijks, looptijd en geheugengebruik](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity_site.htm#extracts) voor de looptijd van extractvernieuwingsjobs en limieten voor de geheugengrootte.

**Opmerking:** Tableau Bridge-vernieuwingen van ingesloten extracten en virtuele verbindingen hebben invloed op de gelijktijdigheidscapaciteit van een site.Zie [Capaciteit van een Bridge-site](https://help.tableau.com/current/online/nl-nl/to_bridge_site_capacity.htm) voor meer informatie over welke capaciteitstypen worden beïnvloed door Tableau Bridge

### Extract-API's

Een tenant beschikt over een aangewezen capaciteit voor API-aanroepen voor extractvernieuwing.Extract-API-capaciteit is het aantal aanroepen dat gedurende een periode van één uur op een site kan worden gedaan.

Aanroepen die meetellen voor de extract-API-capaciteit zijn onder andere:

- **Tableau REST API:**[Extractvernieuwingstaak uitvoeren](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#run_extract_refresh_task), [Databron nu bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#update_data_source_now) en [Werkmap nu bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#update_workbook_now)
- **tabcmd:**[refreshextracts](https://help.tableau.com/current/online/nl-nl/tabcmd_cmd.htm#refreshextracts-workbookname-or-datasourcename)
- [Tableau Client (Python)-bibliotheek](https://tableau.github.io/server-client-python/docs/)**:** aanroepen om extractvernieuwingsjobs te starten

**Opmerking:** als het aantal aanroepen de hierboven beschreven capaciteit voor opdrachtregel- of API-aanroepen overschrijdt, ziet u een van de volgende fouten: _Onbekende 429_ of _ApiCallError: 429000: Te veel verzoeken – Te veel verzoeken voor <type job> 'api.rest.refresh\_extracts'.Probeer het over 146 seconde(n) opnieuw_.

### Gelijktijdigheid van abonnementen

Een tenant beschikt over een aangewezen capaciteit voor abonnementsjobs.Abonnementscapaciteit is het aantal gelijktijdige abonnementsjobs dat een site tegelijk kan uitvoeren.

Afhankelijk van de beschikbare systeembronnen wordt de wachttijd (d.w.z. de tijd voordat een job start) aangepast, zodat een job binnen 15 minuten vanaf de geplande starttijd wordt gestart.

De volgende jobs tellen onder andere mee voor de abonnementscapaciteit: het genereren van e-mails op basis van abonnementen die rechtstreeks via Tableau Cloud zijn gemaakt of API-aanroepen die de e-mailabonnementen genereren.

Zie [Abonnementen - looptijd en e-mailgrootte](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity_site.htm#subscriptions) voor limieten voor de looptijd van abonnementen, jobs en e-mailgrootte.

### Publicatie-API's

Een tenant beschikt over een aangewezen capaciteit voor publicatie-API-aanroepen om publicatie- en bijwerkjobs te starten.

Aanroepen die meetellen voor de publicatie-API-capaciteit zijn onder andere:

- **Tableau REST API:**[Werkmap publiceren](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#publish_workbook), [Databron publiceren](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#publish_data_source), [Werkmap bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#update_workbook), [Databron bijwerken](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref.htm#update_data_source)[Tableau Prep-flowuitvoeringen](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_flow.htm)
- **tabcmd:**[publish](https://help.tableau.com/current/online/nl-nl/tabcmd_cmd.htm#publish-filenametwbx-filenametdsx-or-filenamehyper)
- [Tableau Client (Python)-bibliotheek](https://tableau.github.io/server-client-python/docs/): oproepen die publicatie- of bijwerkjobs voor werkmappen en databronnen initiëren

### Gelijktijdigheid van de flow

De flowcapaciteit wordt gemeten in resourceblokken.Elk resourceblok vertegenwoordigt het aantal gelijktijdige flowjobs dat tegelijkertijd kan worden uitgevoerd.

Een site heeft een standaardcapaciteit van 1 gelijktijdige flowjob, wat gelijk staat aan één resourceblok.

Afhankelijk van de beschikbare systeembronnen wordt de wachttijd (d.w.z. de tijd voordat een job start) aangepast, zodat een job binnen 15 minuten vanaf de geplande starttijd wordt gestart.

**Opmerkingen:**

- Capaciteitsbeheer in TCM geeft zowel gelijktijdigheidsgebruik als configureerbare limieten weer.De capaciteit voor gelijktijdigheidsgebruik van flows omvat _alle_ flowjobs op een site (zowel standaard resourceblokken voor sites als gekochte resourceblokken voor de tenant).De aanvullende gelijktijdigheidslimiet voor flows omvat echter alleen gekochte resourceblokken en capaciteit die tussen sites kan worden verplaatst.
- Het standaard resourceblok voor een site kan niet worden weergegeven of verplaatst tussen sites in TCM.

Zie [Flows - gebruikersaanvragen, dagelijkse jobs, looptijd en geheugengebruik](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity_site.htm#flows) voor het aantal gebruikersaanvragen, de looptijd van de flowjob en de limieten voor geheugengebruik.

### VizQL Data Service-API's

Een tenant beschikt over een aangewezen capaciteit voor aanroepen naar de [VizQL Data Service (VDS) API](https://help.tableau.com/current/api/vizql-data-service/nl-nl/index.html).VDS API-capaciteit is het aantal VDS API-aanroepen dat gedurende een periode van een uur kan worden gedaan voor een site.

**Opmerkingen:**

- Als uw organisatie op gebruik gebaseerde licenties (UBL) gebruikt, wordt deze capaciteit niet weergegeven in TCM.Dit komt omdat uw account wordt beheerd op basis van gebruik, niet op basis van een configureerbare capaciteitslimiet.
- Als uw organisatie op capaciteit gebaseerde licenties gebruikt, wordt de VDS API-capaciteit bepaald door de visualisatiecapaciteit.

### Visualisaties

Visualisatiecapaciteit in TCM, beschikbaar via het op capaciteit gebaseerd licentiemodel, is het tenantbrede aantal aanvragen dat gedurende een periode van een uur op een site kan worden uitgevoerd om dashboards en weergaven te laden, weergavedata te vernieuwen, aanroepen naar de [VizQL Data Service (VDS) API's](https://help.tableau.com/current/api/vizql-data-service/nl-nl/index.html) te doen, Pulse-statistieken te verkennen en aanroepen naar de [Pulse-API's](https://help.tableau.com/current/api/rest_api/nl-nl/REST/rest_api_ref_pulse.htm) te doen.

**Opmerkingen:**

- Hoewel een op capaciteit gebaseerd licentiemodel een flexibele tenantbrede aanvraagpool op uw sites biedt, geldt voor elke gebruiker nog steeds een maximum van 600 aanvragen per uur.Het aantal gebruikersaanvragen ligt vast op siteniveau en kan niet worden geconfigureerd in TCM.
- Als een op capaciteit gebaseerd licentiemodel niet is ingeschakeld, ligt de visualisatiecapaciteit vast op siteniveau en kan deze niet worden geconfigureerd in TCM.Zie [Visualisaties - time-out, aantal aanvragen, geheugengebruik](https://help.tableau.com/current/online/nl-nl/cloud_manager_capacity_site.htm#visualizations) voor meer informatie.
- Als een op capaciteit gebaseerd licentiemodel niet is ingeschakeld, wordt de VDS API-capaciteit bijgehouden als een zelfstandig capaciteitstype.Zie [VizQL Data Service-API's](#vds_apis) voor meer informatie.

### Pulse-samenvattingen

De capaciteit van Pulse-samenvattingen in TCM, beschikbaar via een op capaciteit gebaseerd licentiemodel, is het aantal geplande samenvattingen dat gedurende een periode van 24 uur op een site kan worden gegenereerd en verzonden.

**Opmerking:** er gelden geen capaciteitslimieten voor Pulse-samenvattingen in gebruiksmodellen op basis van rollen.

## Capaciteit beheren

Klik op de vervolgkeuzepijl hieronder om elke sectie uit te vouwen.

### Veranderingen als gevolg van capaciteitsbeheer

Klik op de vervolgkeuzepijl om de sectie uit te vouwen en de wijzigingen te bekijken die door capaciteitsbeheer in TCM zijn geïntroduceerd.

#### Wijzigingen in sitetoewijzing

Vóór capaciteitsbeheer hadden sites een vaste set capaciteitslimieten.

Vanaf mei 2026 (Tableau 2026.1) worden bepaalde capaciteitslimieten geconsolideerd in limieten op tenantniveau (ook wel cloudlimieten genoemd). Hierdoor hebben cloudbeheerders de flexibiliteit om capaciteit toe te wijzen tussen sites op de tenant of om capaciteit vast te houden totdat deze nodig is voor bestaande of nieuwe sites.

#### Wijzigingen in de gelijktijdigheid van extracten

Vóór capaciteitsbeheer werden sites met de add-on Advanced Management of met een licentie met Tableau+ of Enterprise-editie gemaakt met 25 gelijktijdige extractvernieuwingen.

Vanaf mei 2026 (Tableau 2026.1) worden alle nieuwe sites ingericht met een standaardlimiet van 10 gelijktijdige extractvernieuwingen.Cloudbeheerders kunnen deze standaardinstelling wijzigen.

#### Wijzigingen in de gelijktijdigheid van flows

Vóór capaciteitsbeheer werden flowresourceblokken automatisch toegewezen aan sites.

Vanaf mei 2026 (Tableau 2026.1) worden flowresourceblokken toegewezen op tenantniveau.Cloudbeheerders kunnen aangeschafte resourceblokken toewijzen aan de site waar ze nodig zijn.

**Opmerkingen:**

- Op de pagina Capaciteiten kunnen alleen limieten voor aangekochte resourceblokken worden geconfigureerd.
- Elke site ontvangt één resourceblok dat niet naar andere sites op de tenant kan worden verplaatst.

#### Toevoegen van licentiemodellen

Om de capaciteit voor Tableau Cloud te vergroten, kunt u het op capaciteit gebaseerde licentiemodel inschakelen dat in juli 2026 (Tableau 2026.2) is geïntroduceerd.Het op capaciteit gebaseerde licentiemodel (op capaciteit gebaseerde Viewer-blokken) vervangt de standaardcapaciteit van de editie voor de volgende capaciteitstypen: extracten, extract-API's, publicatie-API's en abonnementen.Met het nieuwe model krijgt u ook capaciteit voor geplande Pulse-samenvattingen en extra capaciteit voor visualisaties.

<table style="width: 100%;margin-left: 0;margin-right: auto;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Capaciteitstype</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Op gebruik gebaseerd</td><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Op capaciteit gebaseerd</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extracten</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standaard:</b> tot 15 gelijktijdige jobs per tenant</p><p><b>Enterprise:</b> tot gelijktijdige 25 jobs met 1 extra job voor elke 10 Creator-licenties per tenant</p><p><b>Cloud+, Tableau+:</b> tot 50 jobs met 1 extra job voor elke 5 Creator-licenties per tenant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">15 gelijktijdige jobs per tenant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extract-API's</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standaard:</b> 120 aanroepen per uur</p><p><b>Enterprise:</b> 240 aanroepen met 1 extra aanroep voor elke Creator-licentie per uur per tenant</p><p><b>Cloud+, Tableau+:</b> 480 aanroepen met 2 extra aanroepen voor elke Creator-licentie per uur per tenant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1000 aanroepen per uur per tenant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Flows</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standaard:</b> 1 resourceblok per site</p><p><b>Enterprise, Cloud+, Tableau+:</b> afhankelijk van aangeschafte resourceblokken per tenant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">N.v.t.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Publicatie-API's</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standaard:</b> 800 aanroepen per uur per tenant</p><p><b>Enterprise:</b> 1200 aanroepen met 1 extra aanroep voor elke 2 Creator-licenties per uur per tenant</p><p><b>Cloud+, Tableau+:</b> 2400 aanroepen met 1 extra aanroep voor elke Creator-licentie per uur per tenant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1000 aanroepen per uur per tenant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pulse-samenvattingen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">N.v.t.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1000 aanroepen per dag per tenant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Abonnementen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p><b>Standaard:</b> tot 20 gelijktijdige jobs per tenant</p><p><b>Enterprise:</b> tot 25 gelijktijdige jobs met 1 extra job voor elke 10 Creator-licenties per tenant</p><p><b>Cloud+, Tableau+:</b> tot 50 gelijktijdige jobs met 1 extra job voor elke 5 Creator-licenties per tenant</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">25 gelijktijdige jobs per tenant</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisaties</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Tot 600 aanroepen per uur per gebruiker</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tot 600 aanroepen per gebruiker per site</p><p>300 aanroepen per uur per tenant</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td style="font-weight: bold;" class="TableStyle-Basic-Border-BodyB-Column1-Body1">VizQL Data Service-API's</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">100 aanroepen voor elke Creator-licentie per uur per tenant</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">N.v.t.</td></tr></tbody></table>

### Veelgestelde vragen

Klik op de vervolgkeuzepijl om de sectie uit te vouwen en de veelgestelde vragen over capaciteitsbeheer te bekijken.

#### Bestaan er nog steeds sitelimieten?

Ja, de capaciteiten die op de pagina Capaciteiten worden weergegeven, worden beheerd op tenantniveau.Dit betekent dat de sitelimieten nooit de capaciteit kunnen overschrijden die beschikbaar is voor de tenant.De capaciteiten die niet op de pagina Capaciteiten worden weergegeven, blijven sitespecifieke capaciteiten en kunnen niet opnieuw worden toegewezen aan andere sites op de tenant.

#### Welke capaciteiten kan ik beheren?

U kunt de volgende capaciteiten beheren in TCM:

- Gelijktijdigheid van extracten
- Gelijktijdigheid van abonnementen
- Extract-API-aanroepen
- Gelijktijdigheid van de flow
- Publicatie-API-aanroepen
- VizQL Data Service-aanroepen
- Visualisaties (indien gelicentieerd met een op capaciteit gebaseerd model)
- Pulse-samenvattingen (indien gelicentieerd met een op capaciteit gebaseerd model)

#### Wat kan ik doen op de pagina Capaciteiten?

- De toegestane capaciteit voor de tenant bekijken
- De capaciteit bekijken die aan de sites op de tenant is toegewezen
- De limieten tussen sites op de tenant beheren en opnieuw toewijzen
- Toegang krijgen tot inzichten en aanbevelingen krijgen over het capaciteitsgebruik op al uw sites op de tenant

#### Kan ik capaciteit toewijzen aan sites waar ik geen sitebeheerder ben?

Ja, capaciteitstoewijzing wordt op tenantniveau afgehandeld in Tableau Cloud Manager (TCM).U moet een cloudbeheerder zijn om capaciteit op elke site van de tenant te bekijken en toe te wijzen, ongeacht of u een sitebeheerder op de specifieke site bent.

#### Hoe worden limieten bepaald?

De toegestane capaciteit wordt berekend op basis van uw Tableau editie en het aantal Creator-licenties.Vanaf juli 2026 kan de toegestane capaciteit ook worden berekend op basis van het op capaciteit gebaseerde licentiemodel.

#### Wat gebeurt er als ik niet genoeg capaciteit heb om een nieuwe site te maken?

Als er niet genoeg capaciteit is om een nieuwe site te maken met de door u gedefinieerde standaardlimieten voor de site, wordt de site gemaakt met minimale capaciteitslimieten, die worden bepaald door Tableau.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Capaciteitstype</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Minimale capaciteitslimiet</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gelijktijdigheid van extracten</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extract-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gelijktijdigheid van abonnementen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Publicatie-API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gelijktijdigheid van de flow</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL Dataservice-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisaties (indien een licentie is verleend voor een op capaciteit gebaseerd model)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse-samenvattingen (indien een licentie is verleend voor een op capaciteit gebaseerd model)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Als een tenant niet genoeg minimale capaciteit heeft, wordt een foutmelding weergegeven bij het maken van de site.Zie de sectie [Problemen met capaciteitsbeheer oplossen](#troubleshoot) hieronder voor meer informatie.

#### Wat gebeurt er als de visualisatiecapaciteit wordt overschreden?

Wanneer een site de visualisatiecapaciteit overschrijdt, worden er indicatoren in TCM weergegeven die u waarschuwen wanneer het gebruik waarschuwings- en kritieke drempelwaarden overschrijdt.

Daarnaast ontvangen alle cloudbeheerders bij specifieke drempelwaarden e-mailmeldingen waarin hun limieten worden aangegeven.U kunt voor elke site maximaal één e-mail per uur per bereikte drempelwaarde verwachten.

De indicatoren en de e-mailmeldingen zijn beide zo ontworpen dat ze proactief inzicht bieden in de omvang van de capaciteitsoverschrijding.Deze meldingen helpen cloudbeheerders bij het monitoren van trends in intensief gebruik, terwijl sites tegelijkertijd de continuïteit en gebruikerstoegang kunnen onderhouden.

### Aangepaste limieten voor een site

Aan elke site op de tenant worden capaciteitslimieten toegewezen.U kunt de capaciteitslimieten opnieuw toewijzen of wijzigen op basis van de capaciteitsbehoeften van elke site.

1. Meld u als cloudbeheerder aan bij [Tableau Cloud Manager](https://cloudmanager.tableau.com/).
2. Ga in het navigatievenster aan de linkerkant naar de pagina Capaciteiten.
3. Klik op de pagina Capaciteiten op de knop Sitelimieten aanpassen.
4. Voer onder het capaciteitstype voor een specifieke site een nieuwe capaciteitslimiet in, of klik op de pijl omhoog of omlaag om de capaciteitslimiet aan te passen.
    
    **Opmerking:** de waarde die u invoert, mag de beschikbare limieten voor dat specifieke capaciteitstype niet overschrijden.

![Afbeelding van de configuratiepagina 'Sitelimieten aanpassen' op de pagina Capaciteiten van TCM.](/tableau/current/nl-nl/online/nl-nl/Img/tcm_ccm_customize_limits.png)

### Standaardcapaciteitslimieten wijzigen

Aan elke nieuwe site die op de tenant wordt gemaakt, worden standaard capaciteitslimieten toegewezen.U kunt deze limieten wijzigen.

**Opmerking:** nieuwe sites worden gemaakt met een minimale capaciteit als er niet voldoende standaardcapaciteit beschikbaar is voor de site.Zonder minimale capaciteit kan er geen site worden gemaakt en wordt een foutmelding getoond. Er kan pas weer een site worden gemaakt nadat de cloudbeheerder capaciteit beschikbaar heeft gesteld door deze van bestaande sites te verplaatsen.Zie [Sites toevoegen, hernoemen, verwijderen of activeren](https://help.tableau.com/current/online/nl-nl/cloud_manager_sites.htm) voor meer informatie.

1. Meld u als cloudbeheerder aan bij [Tableau Cloud Manager](https://cloudmanager.tableau.com/).
2. Ga in het navigatievenster aan de linkerkant naar de pagina Capaciteiten.
3. Klik op de pagina Capaciteiten op de knop Standaardsitelimieten bewerken.
4. Voer onder het capaciteitstype een nieuwe capaciteitslimiet in.

![Afbeelding van de configuratiepagina 'Standaardsitelimieten bewerken' op de pagina Capaciteiten van TCM.](/tableau/current/nl-nl/online/nl-nl/Img/tcm_ccm_default_limits.png)

## Capaciteitsbeheer monitoren

Met de vastgelegde gebeurtenissen in het [Activiteitenlogboek](https://help.tableau.com/current/online/nl-nl/activity_log_overview.htm) kunt u de wijzigingen in de capaciteitstoewijzing monitoren.Zo kunt u een query uitvoeren op de volgende gebeurtenistypen:

- `[site_capacity_change](https://help.tableau.com/current/online/nl-nl/activity_log_tenant_schema.htm#site-capacity-change)`
- `[site_capaciteit_default_change](https://help.tableau.com/current/online/nl-nl/activity_log_tenant_schema.htm#site-capacity-default-change)`

## Problemen met capaciteitsbeheer oplossen

Gebruik deze sectie om mogelijke problemen met capaciteitsbeheer in TCM op te lossen.

### Kan geen nieuwe site toevoegen

Wanneer u een site aan uw tenant toevoegt, ziet u de volgende foutmelding:

_De site kan niet worden gemaakt omdat er geen beschikbare capaciteit is. Bewerk de standaardsitelimieten of pas de cloudlimieten aan en probeer het opnieuw._

Dit probleem kan optreden wanneer er onvoldoende minimale capaciteit beschikbaar is om de nieuwe site te maken. Voor elke site op de tenant is een minimale capaciteitstoewijzing vereist om de site te kunnen uitvoeren. U kunt dit probleem oplossen door de tabel met minimale capaciteitslimieten (die worden gedefinieerd door Tableau) te bekijken en meer capaciteit beschikbaar te stellen voor de nieuwe site.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Capaciteitstype</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Minimale capaciteitslimiet</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gelijktijdigheid van extracten</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Extract-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gelijktijdigheid van abonnementen</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Publicatie-API&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gelijktijdigheid van de flow</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">VizQL Dataservice-API</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualisaties (indien een licentie is verleend voor een op capaciteit gebaseerd model)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Pulse-samenvattingen (indien een licentie is verleend voor een op capaciteit gebaseerd model)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Om meer capaciteit beschikbaar te stellen, kunt u overwegen om capaciteit van andere sites te verplaatsen en zo meer niet-toegewezen capaciteit beschikbaar te maken.

1. Meld u als cloudbeheerder aan bij [Tableau Cloud Manager](https://cloudmanager.tableau.com/).
2. Ga in het navigatievenster aan de linkerkant naar de pagina Capaciteiten.
3. Klik op de pagina Capaciteiten op de knop Sitelimieten aanpassen.
4. Identificeer de site- en capaciteitstypen die capaciteit hebben die u beschikbaar kunt stellen.
5. Voer een waarde in of selecteer de knop met de pijl-omlaag naast het capaciteitstype om de capaciteitslimiet te verlagen.
6. Wanneer u klaar bent, klikt u op Opslaan.

Nadat u capaciteit beschikbaar hebt gesteld door de capaciteitslimieten aan te passen, voegt u de nieuwe site nogmaals toe. Zie [Sites toevoegen, hernoemen, verwijderen of activeren](https://help.tableau.com/current/online/nl-nl/cloud_manager_sites.htm) voor meer informatie over het beheren van sites.

### Het bericht 'Sitelimieten verlagen'

Wanneer het dashboard voor capaciteitsbeheer op de pagina Capaciteiten een rode (fout)indicator weergeeft en in de kolom Aanbeveling het bericht 'Sitelimieten verlagen' wordt weergegeven, overschrijden de sitelimieten in totaal de limieten voor de tenant, ook wel cloudlimieten genoemd.

![](/tableau/current/nl-nl/online/nl-nl/Img/tcm_ccm_troubleshoot_reduce_site_limits_message.png)

De meest voorkomende reden voor dit probleem is wanneer de hoeveelheid voor de Creator-licentie wordt gewijzigd. Dit moet onmiddellijk worden opgelost om nalevingsproblemen te voorkomen.U kunt dit probleem oplossen door de capaciteit te verplaatsen voor sites die boven de limiet zitten. Hiertoe wijst u de capaciteit opnieuw toe door de stappen te volgen die worden beschreven in [Capaciteit beheerd in Tableau Cloud Manager](#customize).

![Afbeelding van de pagina Sitelimieten aanpassen, waarop meerdere sites te zien zijn waarvan de capaciteit niet aan de vereisten voldoet.](/tableau/current/nl-nl/online/nl-nl/Img/tcm_ccm_troubleshoot_reduce_limits.png)

**Opmerking:** als de totale sitetoewijzingen na de aanpassing nog steeds de limieten van uw tenant blijven overschrijden, wordt u gevraagd de capaciteit tot de minimumlimieten te verlagen.Nadat u de minimumlimieten hebt geaccepteerd, kunt u de capaciteit op uw sites aanpassen binnen de beschikbare limieten op tenantniveau. Hiervoor gaat u terug naar de pagina Sitelimieten aanpassen.

![Afbeelding van het dialoogvenster Minimale sitelimieten herstellen.](/tableau/current/nl-nl/online/nl-nl/Img/tcm_ccm_troubleshoot_reset_limits.png)

### API-fouten voor het bijwerken van capaciteit

Wanneer u de REST API-methode [Capaciteiten bijwerken](https://help.tableau.com/current/api/cloud-manager/nl-nl/reference/index.html#tag/Capacity-Methods/operation/updateCapacities) gebruikt om limieten programmatisch opnieuw toe te wijzen, kunnen er updatefouten optreden als de aanvraag probeert meer dan de beschikbare capaciteit of minder dan de door Tableau gedefinieerde minimumlimiet toe te wijzen.

De API kan de volgende foutcodes en berichten retourneren:

- **207**
    - `errorCode: "POLICY_STORE_INVALID_SITE_LIMIT"`, `message: "Site limit for <siteId> <x> is below minimum <y>"`
    - `errorCode: "POLICY_STORE_SITES_LIMIT_OVERFLOW"`, `message: "Total site limits (<x>) exceeds cloud limit (<y>) for capacity: <capacity_name>"`
- **400**
    - `errorCode: "VALIDATION_ERROR"`, `message: "The following site IDs are suspended and cannot be updated: <siteId1>, <siteId2>, ...`

**Oplossing voor de 207-updatefout:**

1. Bekijk de foutrespons om vast te stellen welke capaciteitstypen de limieten hebben overschreden.
2. Verifieer de beschikbare limieten op tenantniveau op de pagina Capaciteiten van TCM voordat u API-aanroepen doet.
3. Zorg ervoor dat de sitetoewijzingen de limieten van de tenant niet overschrijden.

**Oplossing voor de 400-updatefout:**

- Zorg dat u de capaciteit voor een actieve site bijwerkt.Capaciteitsupdates voor een site met de status Opgeschort worden niet ondersteund.

### Te veel e-mailmeldingen

U ontvangt veel e-mails met de melding 'Actie vereist: visualisatiecapaciteit van 150% overschrijdt de limiet voor <naam van site>.

Als een site de visualisatiecapaciteit overschrijdt, worden er e-mailmeldingen verzonden wanneer het gebruik specifieke drempelwaarden overschrijdt.Deze meldingen zijn beperkt tot één e-mail per uur, per bereikte drempelwaarde, per site.Als u deze meldingen te vaak ontvangt, kunt u overwegen de capaciteit opnieuw toe te wijzen tussen sites of extra op capaciteit gebaseerde Viewer-blokken aan te schaffen voor verbeterde ondersteuning van uw gebruik van visualisaties.

Zie [Aangepaste limieten voor een site](#custom) voor informatie over het opnieuw toewijzen van capaciteit.Neem contact op met uw Tableau-accountbeheerder om op capaciteit gebaseerde Viewer-blokken te kopen (indien beschikbaar).