---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b4634497de80e868274862f5761a8f983c2708eb3ca59d0b57a8c41dd866e147
title: AI in Tableau en vertrouwen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/nl-nl/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e74dcc0914b0e07203453d4857dc70a12783000d4578fd9f75f06cdaba9d16d
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[Doorgaan naar hoofdinhoud](#main-content)

# AI in Tableau en vertrouwen

> [!WARNING]
> 
> Vanaf 14 oktober 2025 is de naam van Data Cloud gewijzigd naar Data 360. In deze overgangsperiode kunt u verwijzingen naar Data Cloud tegenkomen in onze applicatie en documentatie. De naam is nieuw, maar de functionaliteit en inhoud blijven ongewijzigd.

Het is belangrijk dat uw data veilig blijven terwijl u innoveert met nieuwe technologie.Bij AI in Tableau is vertrouwen onze belangrijkste waarde. We doen er alles aan om te zorgen dat uw data veilig zijn, terwijl we tegelijkertijd nauwkeurige en veilige ervaringen creëren.

Vanaf versie 2025.3 kunt u Tableau Agent gebruiken in Tableau Server.Voor Tableau Agent in Tableau Server moet u verbinding maken met uw eigen LLM-provider, zoals OpenAI of Azure OpenAI (beschikbaar vanaf versie 2025.2).Wanneer u uw eigen LLM-provider gebruikt, lopen uw aanvragen niet via de Einstein Vertrouwenslaag en maken ze geen gebruik van de LLM-providerovereenkomsten van Salesforce.Alle dataverwerking, inclusief PII-bescherming, wordt beheerd door uw eigen provider en eventuele bepalingen die u hebt ingesteld.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.

De inhoud in dit onderwerp richt zich voornamelijk op het gebruik van AI in Tableau-functies in Tableau Cloud.Alle inhoud met betrekking tot het gebruik van AI in Tableau-functies in Tableau Server wordt specifiek vermeld.

## AI in Tableau en uw data

In Tableau Cloud heeft Salesforce overeenkomsten gesloten met LLM-aanbieders om uw data veilig te houden, zoals Azure OpenAI.Organisaties kunnen gebruikmaken van generatieve AI-mogelijkheden zonder dat hun privédata worden gebruikt voor het trainen van de LLM.

In Tableau Server maakt u rechtstreeks verbinding met uw eigen LLM-provider met behulp van uw eigen API-sleutel of via een aangepaste gateway (versie 2026.3 en later).Zorg ervoor dat uw LLM-providerovereenkomst en bijbehorende instellingen voldoen aan het databeveiligingsbeleid van uw organisatie.Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.

## Betrouwbare generatieve AI

_Dit is alleen van toepassing op Tableau Cloud_

De generatieve Einstein AI-oplossingen van Salesforce zijn ontworpen, ontwikkeld en geleverd op basis van vijf principes voor betrouwbare generatieve AI.

- **Nauwkeurigheid**: wij geven prioriteit aan nauwkeurigheid, precisie en herinnering in onze modellen en we ondersteunen onze modelresultaten waar mogelijk met uitleg en bronnen.We adviseren om modeluitvoer door een mens te laten controleren voordat u deze met eindgebruikers deelt.
- **Veiligheid**: we werken aan het detecteren en mitigeren van vooroordelen, toxiciteit en schadelijke uitkomsten van modellen die in onze producten worden gebruikt door middel van toonaangevende detectie- en mitigatietechnieken.
- **Transparantie**: we zorgen dat onze modellen en functies de herkomst van de data respecteren en waar mogelijk gebaseerd zijn op uw data.
- **Zelfbeschikking**: we geloven dat onze producten de mogelijkheden van mensen moeten vergroten zodat deze efficiënter en doelgerichter kunnen werken.
- **Duurzaamheid**: we streven ernaar om modellen te bouwen met de juiste afmetingen, waarbij nauwkeurigheid voorop staat en onze CO2-voetafdruk wordt verkleind.

Zie [Salesforce-onderzoek: betrouwbare AI](https://www.salesforceairesearch.com/trusted-ai) voor meer informatie over vertrouwde AI.

## Door AI in Tableau ondersteunde talen en landinstellingen

AI in Tableau-functies bieden ondersteuning voor Engels (en\_US).Vanaf versie 2025.1 (release van februari) worden enkele extra talen ondersteund voor Tableau Agent en Tableau Pulse in de functiegebieden die worden vermeld in deze sectie.Momenteel ondersteunen generatieve AI in Tableau Catalog en de Vraag-en-antwoordfunctie voor dashboard van Tableau Agent in Dashboards alleen Engels (en\_US).

- Samenvattingen van inzichten in Tableau Pulse en betere semantische overeenkomsten voor de vraag-en-antwoordfunctie
- Tableau Agent in Pulse (2025.2 en later)
- Tableau Agent in Tableau Prep-webauthoring
- Tableau Agent in Tableau Prep Builder (2025.2 en later)
- Tableau Agent voor visualisatieauthoring
- Tableau Agent in Dashboards - Overzicht en inzichten (Tableau Cloud-versie 2026.2.4 en later)
- Tableau Agent in Tableau Desktop

### PII, databeveiliging en ondersteuning voor meerdere talen

PII-ondersteuning kan variëren, afhankelijk van of u Tableau Agent in Tableau Cloud gebruikt, of Tableau Server.

#### Tableau Cloud

De Einstein Vertrouwenslaag is ontworpen met regionale en taalspecifieke PII-patronen in gedachten.Wanneer de AI in Tableau-functies zijn verbonden met Tableau Cloud nemen ze de Einstein Vertrouwenslaag en beveiligingscontroles voor ondersteunde talen over.Sommige talen bieden mogelijk geen volledige ondersteuning voor op patronen gebaseerde datamaskering, toxiciteitsdetectie of audit- en feedbackdata.

Zie [Regio- en taalondersteuning voor Einstein Vertrouwenslaag](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5), [Generatieve AI-audit- en feedbackdata](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) en [Large Language Model-datamaskering](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) in de Help van Salesforce voor meer informatie over de beschikbare ondersteunde datatypen en toxiciteitsdetectie per taal en over de typen auditdata die voor generatieve AI verzameld worden.

#### Tableau Server (versie 2025.3 en hoger)

Wanneer de AI in Tableau-functies zijn verbonden met Tableau Server, gaan ze niet door de Einstein Vertrouwenslaag heen.In plaats daarvan worden uw aanvragen rechtstreeks of via een aangepaste gateway naar uw eigen LLM-provider verzonden.Dit omvat PII-maskering voor verschillende talen.U bent ervoor verantwoordelijk dat PII-data in de talen die Tableau Agent ondersteunt, effectief kunnen worden gedetecteerd en beschermd door hun service en uw overeenkomst.

De beveiliging op rijniveau met filters voor de databron wordt gerespecteerd.

Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.

### Talen en landinstellingen per functiegebied

Bij het gebruik van Tableau Agent in Tableau Cloud of Tableau Server (versie 2025.3 en later) is de taal die wordt gebruikt in de generatieve AI-respons gebaseerd op de Taal in uw Mijn accountinstellingen.Als de instelling in uw Mijn accountinstellingen is ingesteld op Niet gespecificeerd wordt de taalinstelling van de browser gebruikt.

Bij het gebruik van Tableau Agent in Tableau Desktop en Tableau Prep Builder is de taal die wordt gebruikt in de generatieve AI-respons, gebaseerd op de taal die is geselecteerd in het menu Help > Taal kiezen.

De volgende talen worden momenteel ondersteund.

#### Overzicht met inzichten van Tableau Pulse en Tableau Agent in Pulse

**Opmerking**: Einstein Vertrouwenslaag-maskering ondersteunt zes kerntalen; bij andere talen kan de responskwaliteit tegenvallen.Statistieknamen blijven in hun oorspronkelijke taal.Detectie van de invoertaal kan variëren in niet-ondersteunde landinstellingen.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Taal</b></td><td><b>Code</b></td></tr><tr><td>Chinees (vereenvoudigd)</td><td>zh_CN</td></tr><tr><td>Chinees (traditioneel)</td><td>zh_TW</td></tr><tr><td>Nederlands</td><td>nl_NL</td></tr><tr><td>Engels (Verenigd Koninkrijk)</td><td>en_GB</td></tr><tr><td>Engels (Verenigde Staten)</td><td>en_US</td></tr><tr><td>Frans (Canada)</td><td>fr_CA</td></tr><tr><td>Frans (Frankrijk)</td><td>fr_FR</td></tr><tr><td>Duits</td><td>de_DE</td></tr><tr><td>Italiaans</td><td>it_IT</td></tr><tr><td>Japans</td><td>ja_JP</td></tr><tr><td>Koreaans</td><td>ko_KR</td></tr><tr><td>Portugees (Brazilië)</td><td>pt_BR</td></tr><tr><td>Spaans</td><td>es_ES</td></tr><tr><td>Zweeds</td><td>sv_SE</td></tr><tr><td>Thais</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in Tableau Prep-webauthoring

**Opmerking**: op patronen gebaseerde datamaskering en toxiciteitsdetectie worden momenteel niet ondersteund voor Frans (Canada), Koreaans en Portugees.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Taal</b></td><td><b>Code</b></td></tr><tr><td>Chinees (vereenvoudigd), beschikbaar vanaf 2025.3</td><td>zh_CN</td></tr><tr><td>Chinees (traditioneel), beschikbaar vanaf 2025.3</td><td>zh_TW</td></tr><tr><td>Nederlands (beschikbaar vanaf 2025.3)</td><td>nl_NL</td></tr><tr><td>Engels (Verenigd Koninkrijk)</td><td>en_GB</td></tr><tr><td>Engels (Verenigde Staten)</td><td>en_US</td></tr><tr><td>Frans (Canada) Beschikbaar vanaf 2025.2</td><td>fr_CA</td></tr><tr><td>Frans (Frankrijk)</td><td>fr_FR</td></tr><tr><td>Duits</td><td>de_DE</td></tr><tr><td>Italiaans</td><td>it_IT</td></tr><tr><td>Japans</td><td>ja_JP</td></tr><tr><td>Koreaans (beschikbaar vanaf 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugees (Brazilië)</td><td>pt_BR</td></tr><tr><td>Spaans</td><td>es_ES</td></tr><tr><td>Zweeds (beschikbaar vanaf 2025.3)</td><td>sv_SE</td></tr><tr><td>Thais (beschikbaar vanaf 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in Tableau Prep Builder

Tableau Agent in Tableau Prep Builder is beschikbaar vanaf versie 2025.2

**Opmerking**: op patronen gebaseerde datamaskering en toxiciteitsdetectie worden momenteel niet ondersteund voor Frans (Canada), Koreaans en Portugees.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Taal</b></td><td><b>Code</b></td></tr><tr><td>Chinees (vereenvoudigd), beschikbaar vanaf 2025.3</td><td>zh_CN</td></tr><tr><td>Chinees (traditioneel), beschikbaar vanaf 2025.3</td><td>zh_TW</td></tr><tr><td>Nederlands (beschikbaar vanaf 2025.3)</td><td>nl_NL</td></tr><tr><td>Engels (Verenigd Koninkrijk)</td><td>en_GB</td></tr><tr><td>Engels (Verenigde Staten)</td><td>en_US</td></tr><tr><td>Frans (Canada) Beschikbaar vanaf 2025.2</td><td>fr_CA</td></tr><tr><td>Frans (Frankrijk)</td><td>fr_FR</td></tr><tr><td>Duits</td><td>de_DE</td></tr><tr><td>Italiaans</td><td>it_IT</td></tr><tr><td>Japans</td><td>ja_JP</td></tr><tr><td>Koreaans (beschikbaar vanaf 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugees (Brazilië)</td><td>pt_BR</td></tr><tr><td>Spaans</td><td>es_ES</td></tr><tr><td>Zweeds (beschikbaar vanaf 2025.3)</td><td>sv_SE</td></tr><tr><td>Thais (beschikbaar vanaf 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent - Overzicht en inzichten voor webauthoring en dashboards

**Opmerking**: op patronen gebaseerde datamaskering en toxiciteitsdetectie worden momenteel niet ondersteund voor Frans (Canada), Koreaans en Portugees.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Taal</b></td><td><b>Code</b></td></tr><tr><td>Chinees (vereenvoudigd), beschikbaar vanaf 2025.3</td><td>zh_CN</td></tr><tr><td>Chinees (traditioneel), beschikbaar vanaf 2025.3</td><td>zh_TW</td></tr><tr><td>Nederlands (beschikbaar vanaf 2025.3)</td><td>nl_NL</td></tr><tr><td>Engels (Verenigd Koninkrijk)</td><td>en_GB</td></tr><tr><td>Engels (Verenigde Staten)</td><td>en_US</td></tr><tr><td>Frans (Canada) Beschikbaar vanaf 2025.2</td><td>fr_CA</td></tr><tr><td>Frans (Frankrijk)</td><td>fr_FR</td></tr><tr><td>Duits</td><td>de_DE</td></tr><tr><td>Italiaans</td><td>it_IT</td></tr><tr><td>Japans</td><td>ja_JP</td></tr><tr><td>Koreaans (beschikbaar vanaf 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugees (Brazilië)</td><td>pt_BR</td></tr><tr><td>Spaans</td><td>es_ES</td></tr><tr><td>Zweeds (beschikbaar vanaf 2025.3)</td><td>sv_SE</td></tr><tr><td>Thais (beschikbaar vanaf 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent in Tableau Desktop

**Opmerking**: op patronen gebaseerde datamaskering en toxiciteitsdetectie worden momenteel niet ondersteund voor Frans (Canada), Koreaans en Portugees.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Taal</b></td><td><b>Code</b></td></tr><tr><td>Chinees (vereenvoudigd), beschikbaar vanaf 2025.3</td><td>zh_CN</td></tr><tr><td>Chinees (traditioneel), beschikbaar vanaf 2025.3</td><td>zh_TW</td></tr><tr><td>Nederlands (beschikbaar vanaf 2025.3)</td><td>nl_NL</td></tr><tr><td>Engels (Verenigd Koninkrijk)</td><td>en_GB</td></tr><tr><td>Engels (Verenigde Staten)</td><td>en_US</td></tr><tr><td>Frans (Canada) Beschikbaar vanaf 2025.2</td><td>fr_CA</td></tr><tr><td>Frans (Frankrijk)</td><td>fr_FR</td></tr><tr><td>Duits</td><td>de_DE</td></tr><tr><td>Italiaans</td><td>it_IT</td></tr><tr><td>Japans</td><td>ja_JP</td></tr><tr><td>Koreaans (beschikbaar vanaf 2025.2)</td><td>ko_KR</td></tr><tr><td>Portugees (Brazilië)</td><td>pt_BR</td></tr><tr><td>Spaans</td><td>es_ES</td></tr><tr><td>Zweeds (beschikbaar vanaf 2025.3)</td><td>sv_SE</td></tr><tr><td>Thais (beschikbaar vanaf 2025.3)</td><td>th_TH</td></tr></tbody></table>

## LLM-selectie en geobewuste LLM-aanvraagroutering

_Dit is alleen van toepassing op Tableau Cloud_

Tableau Agent biedt geen ondersteuning voor het selecteren van een door Salesforce beheerd LLM (Large Language Model).In plaats daarvan test en selecteert Tableau het beste model op basis van prestaties, nauwkeurigheid en kosten.

De modellen die door Tableau Agent worden gebruikt, ondersteunen geobewuste routering via het generatieve AI-platform van Einstein.De nabijheid van de dichtstbijzijnde Azure OpenAI-instantie wordt bepaald door de Data Cloud-regio voor uw verbonden Salesforce-organisatie.Als een model niet beschikbaar is in uw Data Cloud-regio of als er niet genoeg beschikbare capaciteit is, worden de verzoeken gerouteerd naar de regio VS.

Zie [AI in Tableau en datagebruik](https://help.tableau.com/current/tableau/nl-nl/tableau_gai_data.htm) voor meer informatie over de specifieke LLM-modellen die momenteel in uw versie van Tableau Agent worden gebruikt.Zie [Geo-bewuste LLM-aanvraagroutering op het generatieve Einstein AI-platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5) en [Routering voor Geo-bewuste modellen](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models) in de Help van Salesforce voor meer informatie over geo-bewuste routering van LLM-aanvragen.

## De Einstein Vertrouwenslaag in actie

_Dit is alleen van toepassing op Tableau Cloud_

AI in Tableau in Tableau Cloud wordt mogelijk gemaakt door Einstein AI en benut de Einstein Vertrouwenslaag en beveiligingscontroles.

### Tableau Pulse

Overzichten met inzichten zijn gebaseerd op sjablonen voor inzichten en waarden die zijn berekend met behulp van deterministische statistische modellen.Tableau Pulse is ook gebaseerd op een statistische laag die een begrensde, veilige ruimte biedt voor het detecteren van inzichten.Tableau Pulse maakt gebruik van generatieve AI om de taal van de door Tableau gegenereerde inzichten te verbeteren en te synthetiseren.Dit resulteert in samengevatte inzichten in eenvoudig te begrijpen taal, waarmee de gebruiker snel aan de slag kan.

Door de betere semantische overeenkomsten voor de vraag-en-antwoordfunctie wordt deze functie ook semantisch voor elke taal verbeterd.Vragen en inzichtteksten worden naar OpenAI verzonden als onderdeel van het berekeningsproces voor semantische overeenkomsten.Alle aanroepen naar OpenAI verlopen via de Einstein Vertrouwenslaag.

Tableau Agent in Pulse gebruikt statistische algoritmen om gegroepeerde statistieken te onderzoeken en inzichten te verkrijgen die relevant, interessant en de moeite van het onderzoeken waard zijn.Tableau Agent in Pulse maakt gebruik van generatieve AI om belangrijke intuïtieve inzichten, relevante visualisaties, bronverwijzingen en voorgestelde vervolgvragen te genereren.Omdat deze optie wordt aangestuurd door AI in Tableau, kunt u vragen stellen in uw eigen woorden en krijgt u antwoorden in een natuurlijke taal over uw data.

Tableau Agent in Pulse biedt ondersteuning voor meertalige vragen en antwoorden, afgestemd op de door Tableau Cloud ondersteunde talen.Voorgestelde vragen, vervolgvragen en beknopte samenvattingen van inzichten worden aangepast aan de taalinstelling van de site.Tableau Agent in Pulse detecteert de invoertaal wanneer gebruikers vragen stellen en retourneert LLM-antwoorden naadloos in die taal, zelfs als deze afwijkt van de taal van de site of de data.Statistieknamen en -filters blijven altijd in de oorspronkelijke taal staan met het oog op duidelijkheid en consistentie.

**Opmerking**: Einstein Vertrouwenslaag-maskering ondersteunt zes kerntalen; bij andere talen kan de responskwaliteit tegenvallen.Statistieknamen blijven in de oorspronkelijke taal.Detectie van de invoertaal kan variëren in niet-ondersteunde landinstellingen.

Tableau Agent in Pulse maakt via de Einstein Vertrouwenslaag gebruik van geavanceerde technieken voor patroonherkenning en machine learning om gevoelige data in prompts te kunnen detecteren.Persoonsgegevens (PII), zoals namen en e-mailadressen, worden automatisch gemaskeerd met behulp van machine learning.Voor de beste resultaten kunt u het beste uw data structureren met duidelijke entiteits-ID's en consistente veldlabels. Zo voorkomt u dubbelzinnigheid en krijgt u nauwkeurige resultaten bij het toepassen van maskering.

### Tableau Agent

**Opmerking**: Als het gaat om het verwerken van uw data, zijn er een paar verschillen, afhankelijk van of u Tableau Agent met Tableau Cloud of met Tableau Server gebruikt.Zie [Tableau Agent in actie in Tableau Server (versie 2025.3 en later)](#Tableau) voor meer informatie.Welke verbinding u ook gebruikt, het resultaat van de LLM is een visualisatie, een Prep-flowplan, een berekening of een beschrijving van de asset, klaar voor u om te controleren.

Om te zorgen dat Tableau Agent een visualisatie kan retourneren, een dashboard kan analyseren, een berekening kan maken of uitleggen, een flow kan opschonen en transformeren, suggesties voor het opschonen van een flow kan doen of een beschrijving van een asset kan voorstellen, moet Tableau Agent eerst de context van uw data leren kennen.

Wanneer u Tableau Agent start, wordt er een query uitgevoerd op de databron waarmee u bent verbonden en wordt er een samenvatting gemaakt met veldmetadata zoals veldbijschriften, veldbeschrijvingen uit opmerkingen (de eerste 150 tekens) in Tableau Desktop of uit Tableau Catalog, datarollen en datatypen.Er worden ook monsters uitgevoerd met maximaal 1000 unieke veldwaarden als het datatype tekenreeks (tekst) is.Deze samenvatting wordt naar het LLM (Large Language Model) gestuurd om vectoren in te sluiten, zodat Tableau Agent de context van uw data kan begrijpen.Het maken van de samenvatting gebeurt binnen Tableau en de contextdata van de samenvatting worden door de LLM vergeten zodra de vectoren zijn ingesloten.

Vanaf versie 2026.3.1 voert Tableau Agent bij de start automatisch een steekproef uit op uw data. Zo krijgt u betere antwoorden voor de Vraag-en-antwoordfunctie voor dashboard.Zie [Vraag-en-antwoordfunctie voor dashboard](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard-narratives.htm#dashboard-qa) voor meer informatie.

Wanneer u een vraag of verzoek typt in het gespreksvenster, loopt er een gecombineerde prompt bestaande uit de invoer van de gebruiker, metadata die de huidige status van de visualisatie (webauthoring) of de Tableau Prep-flow beschrijven, en de historische context van het gespreksvenster via de Einstein Vertrouwenslaag naar de LLM.

Als u Tableau Agent in Tableau Cloud gebruikt, gaat de prompt via de Einstein Vertrouwenslaag naar de LLM.

Met de Einstein Vertrouwenslaag kunt u persoonlijk identificeerbare informatie (PII) maskeren met behulp van op patronen gebaseerde datamaskering voordat deze informatie naar de LLM wordt verzonden.Met behulp van machine learning en patroonherkenningstechnieken worden PII in prompts vervangen door generieke tokens en vervolgens ontmaskerd met de oorspronkelijke waarden in het antwoord.Zie [Einstein Vertrouwenslaag-ondersteuning voor regionale talen](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5) in de Help van Salesforce voor meer informatie over PII-maskering.

De reactie stroomt via de Einstein Vertrouwenslaag terug om te controleren op toxiciteit en om eventuele gemaskeerde data te ontmaskeren.Omdat we bij onze externe LLM-aanbieders geen data bewaren, worden de data die naar de LLM worden verzonden niet bewaard, en worden deze verwijderd nadat een reactie is teruggestuurd.

Technieken zoals deze zorgen dat onze producten op een betrouwbare manier generatieve AI toepassen.Tegelijkertijd worden uw klantdata niet gebruikt om een algemeen model te trainen.

Wilt u meer weten over de Einstein Vertrouwenslaag?Zie [Einstein Vertrouwenslaag: ontworpen voor vertrouwen](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) in de Help van Salesforce. Of volg de [Einstein Vertrouwenslaag](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer)\-module op Salesforce Trailhead.

## Tableau Agent in actie in Tableau Server (versie 2025.3 en later)

**Opmerking**: Tableau Agent in Tableau Server is beschikbaar voor functies voor visualisatieauthoring en datavoorbereiding in Tableau Prep.Vanaf versie 2026.3 is Tableau Agent in Dashboards beschikbaar als bètaversie met Tableau Server+.

Als u Tableau Agent in Tableau Server gebruikt, maakt u gebruik van de LLM-provider van uw organisatie, zoals OpenAI of Azure OpenAI (beschikbaar vanaf Tableau Server-versie 2026.2).Vanaf versie 2026.3 kunt u ook verbinding maken met een aangepaste gateway om elk model te gebruiken.

Wanneer u een vraag typt of iets vraagt in het gespreksvenster, maakt de prompt geen gebruik van de Einstein Vertrouwenslaag.Dit betekent dat de ingebouwde functies van Tableau voor het verbergen van persoonlijke informatie en het beheren van data niet werken.In plaats daarvan stuurt Tableau uw gebruikersvraag en een klein, aselect voorbeeld van waarden per veld naar uw LLM-account.

U bent verantwoordelijk voor eventuele databescherming of PII-maskering die plaatsvindt aan de kant van uw provider.Zorg ervoor dat uw eigen LLM-overeenkomst en bijbehorende instellingen voldoen aan het databeveiligingsbeleid van uw organisatie.

Zie [AI inschakelen in uw Tableau Server-site](https://help.tableau.com/current/server/nl-nl/sites_gai_server.htm) voor meer informatie.

## Tableau Agent in actie in Tableau Studio

**Opmerking**: Tableau Agent in Tableau Studio vereist Tableau Desktop-versie 2026.3.1 of hoger, een Creator- of hogere sitemachtiging en dat u bent aangemeld bij een Tableau-site met geschikte licentie.Zie [Tableau Agent gebruiken voor Tableau Studio](https://help.tableau.com/current/pro/desktop/nl-nl/tableau-studio-agent.htm) voor meer informatie.  
Hoe uw data worden verwerkt, hangt ervan af of u zich aanmeldt bij een Tableau Cloud- of Tableau Server-site.Wat u ook gebruikt, het resultaat van het LLM is iets wat u kunt bekijken, zoals een visualisatie, een berekening of een uitbreiding.

### Tableau Agent verankeren in uw data

Wanneer u verbinding maakt met een databron en Tableau Agent opent, voert Tableau Studio een query uit op de databron en maakt het een samenvatting.De samenvatting wordt naar het LLM gestuurd om vectorinsluitingen te maken, zodat Tableau Agent de context van uw data begrijpt.Het LLM vergeet de samenvatting zodra de insluitingen zijn gemaakt.

### Een aanvraag verzenden

Wanneer u een aanvraag invoert in het Tableau Agent-venster, combineert Tableau Studio uw invoer, de metadata over de huidige status van uw werkmap en de eerdere berichten in het gesprek tot één prompt.

- **Tableau Cloud:** de prompt gaat via de Einstein Vertrouwenslaag naar het LLM.Als u verbonden bent met een geconfigureerde Salesforce-organisatie, maskeert de Einstein Vertrouwenslaag PII met behulp van op patronen gebaseerde datamaskering voordat de prompt wordt verzonden, en heft deze de maskering op in het antwoord.Het LLM bewaart uw data niet en uw data worden niet gebruikt om algemene modellen te trainen.
- Tableau Server: de prompt maakt geen gebruik van de Einstein Vertrouwenslaag.Tableau Studio stuurt uw aanvraag en een kleine willekeurige steekproef van waarden per veld rechtstreeks naar de LLM-provider van uw organisatie.PII-bescherming, dataretentie en beveiliging vallen onder uw overeenkomst met die provider.

Als u de standaard Tableau Agent-configuratie gebruikt zonder verbinding te maken met een aangepaste Salesforce-organisatie, bent u verbonden met een gedeelde Salesforce-organisatie waarin de Einstein Vertrouwenslaag vooraf is ingeschakeld.

### Informatie die op uw computer is opgeslagen

Tableau Agent slaat de chatgeschiedenis op en onthoudt details zoals uw voorkeuren.Herinneringen worden opgeslagen in Mijn Tableau-opslagplaats/Tableau Agent/.memories.

### De resultaten controleren

Controleer alles wat Tableau Agent maakt voordat u het gebruikt of deelt.Als u een bericht in de chat bewerkt, worden wijzigingen in uw werkmap niet ongedaan gemaakt.Als u deze wilt terugzetten, gebruikt u Ongedaan maken.

## Het beoordelen van generatieve AI-uitvoer

AI in Tableau is een hulpmiddel waarmee u snel inzichten kunt ontdekken, slimmere zakelijke beslissingen kunt nemen en productiever kunt werken.Deze technologie is geen vervanging voor het menselijk oordeel.U bent uiteindelijk verantwoordelijk voor alle door LLM gegenereerde uitkomsten die u in uw data-analyse opneemt en met uw gebruikers deelt.

Het is belangrijk om altijd te controleren of de LLM-uitvoer nauwkeurig en geschikt is, of het nu gaat om het voorstellen van stappen of het genereren van berekeningen voor gebruik in een Tableau Prep-flow, het samenvatten van inzichten voor statistieken die u volgt, het maken van visualisaties op basis van uw data of het opstellen van beschrijvingen voor uw data-assets.

Let op de nauwkeurigheid en veiligheid van de inhoud voordat u deze in uw flows, visualisaties en analyses opneemt.

- **Nauwkeurigheid**: generatieve AI kan soms 'hallucineren': uitvoer fabriceren die niet gebaseerd is op feiten of bestaande bronnen.Controleer of de belangrijkste details correct zijn voordat u suggesties verwerkt.Wordt de voorgestelde syntaxis voor een berekening bijvoorbeeld ondersteund door Tableau?
- **Vooringenomenheid en toxiciteit**: omdat AI door mensen wordt gecreëerd en wordt getraind met door mensen gecreëerde data, kan het ook vooroordelen bevatten tegen historisch gemarginaliseerde groepen.Soms kan de uitvoer schadelijke taal bevatten.Controleer uw uitvoer om er zeker van te zijn dat deze geschikt is voor uw gebruikers.
- **Uw data voorbereiden**: haal het maximale uit Tableau Agent door uw data te optimaliseren voor AI.Pas deze [best practices](https://help.tableau.com/current/online/nl-nl/web_author_einstein_best_practice.htm) toe, of upload bedrijfsvoorkeuren naar uw werkmappen zodat Tableau Agent in Dashboards inzicht krijgt in uw bedrijf.Als u Tableau Knowledge gebruikt, kan Tableau Agent in Dashboards ook algemene bedrijfsvoorkeuren gebruiken bij het verwerken en beantwoorden van gebruikersverzoeken.Zie [De kwaliteit van de respons voor de Vraag-en-antwoordfunctie voor dashboard verbeteren](https://help.tableau.com/current/pro/desktop/nl-nl/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa) en [Over Tableau Knowledge](https://help.tableau.com/current/online/nl-nl/tableau_knowledge_about.htm) voor meer informatie.

Als de uitvoer niet voldoet aan uw normen of zakelijke behoeften, hoeft u deze niet te gebruiken.Met sommige functies kunt u het antwoord direct bewerken voordat u het op uw data toepast. Ook kunt u proberen opnieuw te beginnen om een andere uitvoer te genereren.U kunt ons helpen de uitvoer te verbeteren door ons te laten weten wat er fout ging door de knoppen 'duim omhoog' en 'duim omlaag' te gebruiken (indien beschikbaar) en door feedback te geven.