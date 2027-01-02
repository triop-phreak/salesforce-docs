---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 160a7f5a43614e14c3c0c7c8053aba5c9d2c30d3747e0f3e5faed36956b00f52
title: Inzicht in licentiemodellen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/nl-nl/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5730804c2eaee0f6b001c848432b7fe3286106a70a52f61343122a4285f9f0ce
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Inzicht in licentiemodellen

In dit onderwerp worden de verschillende licentiemodellen en de productcodes of abonnementen die daaraan gekoppeld kunnen zijn, beschreven. In het [Tableau-klantenportaal](http://customer.tableausoftware.com/) vindt u een handige visualisatie van de manier waarop productcodes en abonnementen worden weergegeven in Tableau Cloud.

Let op de productspecifieke voorvoegsels wanneer u productcodes bekijkt met behulp van het Tableau-klantenportaal (Tableau Desktop en Tableau Prep Builder).

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Voorvoegsel voor productcode</td><td>Beschrijving</td></tr><tr><td>TC</td><td>Tableau Creator-productcode, kan worden gebruikt om <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> en <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> te activeren of deactiveren.</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-productcode, kan alleen worden gebruikt om <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> te activeren of deactiveren. Dit is een verouderde productcode die niet meer wordt verkocht of verstrekt.</td></tr></tbody></table>

## Termijnlicentiemodellen

Het termijnlicentiemodel van Tableau wordt gedefinieerd door de statistiek die het gebruik van Tableau Cloud mogelijk maakt. Termijnlicenties worden ook wel abonnementslicenties genoemd. Tableau verkoopt momenteel toegang tot Tableau Cloud met abonnementslicenties. Bij het abonnementslicentiemodel betalen klanten een jaarlijks abonnementsbedrag. Wanneer het abonnement verloopt, werkt de software niet langer.

Tableau Cloud\-abonnementslicenties zijn op rollen, op kernen of op capaciteit gebaseerd. Er kan één productcode worden aangeschaft met alle rollen en functies. Deze licentie wordt een bijwerkbare abonnementslicentie (USL) genoemd. Er hoeft maar één code geactiveerd te worden op Tableau Cloud om de volledige aankoop te vertegenwoordigen.

- Met een _rolgebaseerde licentie_ kunt u gebruikers toevoegen op basis van de beschikbare licenties van elk roltype.
- Een _gebruikgebaseerde licentie_ legt geen beperkingen op aan het aantal Viewer-gebruikersaccounts in Tableau Clouds. In plaats daarvan geldt de licentie per gebruik, meer specifiek voor analytische impressies. Een _gebruiksgebaseerde licentie voor ingesloten analyses_ is een van de gebruiksgebaseerde licenties.
- Een _op capaciteit gebaseerde licentie_ biedt een onbeperkt aantal Viewer-gebruikers voor Tableau Cloud, ter vervanging van Viewer-licenties per gebruiker per maand. In plaats van per Viewer te betalen, koopt u capaciteitseenheden die bepalen hoeveel gelijktijdig gebruik uw implementatie kan ondersteunen. Er is minimaal één implementatie van een Creator-licentie vereist. Creators en Explorers krijgen nog steeds een licentie per gebruiker per maand.

### Rolgebaseerd licentiemodel

Tableau biedt rolgebaseerde termijnlicenties die een reeks mogelijkheden bieden tegen verschillende prijspunten. Er zijn vier typen rolgebaseerde termijnlicenties beschikbaar: Display, Viewer, Explorer en Creator.

- Met _Display-licenties_ kunnen gebruikers Tableau-inhoud delen en weergeven met een breed, intern publiek van gebruikers die dashboards bekijken via gedeelde weergaven zonder enige interactie. Er is geen aparte siterol voor Display-licenties. Bij gebruik van een Display-licentie maken beheerders een toegewezen aanmeldingsaccount voor elke gelicentieerde Display-locatie, wat niet hetzelfde is als de aanmeldingsaccount van een individuele gebruiker. Vervolgens wijzen ze de maximale siterol Viewer toe.
- Met _Viewer-licenties_ kunnen gebruikers werkmappen bekijken en ermee werken in Tableau Cloud. Met Viewer-licenties krijgen gebruikers bovendien toegang tot Tableau Mobile, kunnen ze opmerkingen toevoegen aan werkmappen, visualisaties in verschillende formaten exporteren, samenvattingsgegevens van werkmappen downloaden, abonnementen voor zichzelf maken en datagestuurde meldingen ontvangen.
- _Explorer-licenties_ zijn vergelijkbaar met de rolgebaseerde licenties die beschikbaar waren in eerdere versies van Tableau Cloud releases en omvatten alle mogelijkheden van de Viewer-licenties, plus aanvullende mogelijkheden. Met een Explorer-licentie krijgt u toegang tot de mogelijkheden om werkmappen te maken via een webbrowser, en tot een volledige set samenwerkingsfuncties.
- _Creator-licenties_ bieden een breed scala aan mogelijkheden bij het gebruik van Tableau Cloud, en staan ook het gebruik van Tableau Desktop en Tableau Prep Builder toe. Met een Creator-licentie krijgt u toegang tot alle mogelijkheden die beschikbaar zijn onder de Explorer-licentie, plus de volgende mogelijkheden bij gebruik van Tableau Cloud:
    - nieuwe werkmappen maken en publiceren vanuit een nieuwe databron;
    - ingesloten databronnen bewerken in het deelvenster Data;
    - nieuwe dataverbindingen maken en publiceren;
    - licentiebeheer op basis van inloggen\-activering gebruiken op Tableau Desktop en Tableau Prep Builder.

### Gebruiksgebaseerd licentiemodel

In een UBL-model (Usage-Based Licensing, gebruiksgebaseerde licentieverlening) worden Usage Viewers gelicentieerd per gebruik, gemeten in analytische impressies, terwijl Creators en Explorers per gebruiker worden gedefinieerd.

Er wordt een analytische impressie gegenereerd wanneer een Usage Viewer (die een viewer buiten uw organisatie moet zijn) toegang krijgt tot een of meer ingesloten analyses binnen (of gerelateerd aan) uw extern gerichte applicatie of een Pulse-statistiek. Bijvoorbeeld wanneer een Viewer de volgende acties uitvoert:

- een dashboard laden;
- een werkblad laden;
- een visualisatie (dashboard of werkblad), zoals een afbeelding, pdf, PowerPoint of Tableau-werkmap, downloaden of exporteren via API of de gebruikersinterface;
- een abonnement ontvangen;
- succesvolle verzoeken voor gedetailleerde Pulse-inzichten. Een succesvol detailverzoek kan plaatsvinden via gebruikers die met de Pulse-interface in Tableau communiceren of via ingesloten scenario's waarbij een externe toepassing verzoeken doet aan de Pulse Insights API.
- een reactie ontvangt op een VizQL Data Service-verzoek.

**Opmerking:** Tableau Pulse is bij de release beschikbaar voor op gebruik gebaseerde sites en begint in juni 2024 met het meten van analytische impressies.

Sitebeheerders ontvangen [maandelijkse overzichtsmails](https://help.salesforce.com/s/articleView?id=000390885&type=1) (in het Engels) om hen op de hoogte te houden van het gebruik van analytische impressies, zodat ze het kunnen bijhouden en hun budget kunnen beheren. U kunt ook op elk gewenst moment gebruiksstatistieken opvragen bij uw accountmanagers om het gebruik te controleren.

### Op capaciteit gebaseerd licentiemodel

Vanaf juli 2026 kunnen klanten die hun toegang tot analyses willen uitbreiden en schalen het op capaciteit gebaseerde licentiemodel gebruiken om op capaciteit gebaseerde eenheden aan te schaffen.

In een op capaciteit gebaseerd licentiemodel krijgen Viewer-gebruikers geen licentie per gebruikersaccount. In plaats daarvan kunt u op capaciteit gebaseerde Viewer-blokken aanschaffen die bepalen hoeveel gelijktijdig gebruik uw implementatie moet ondersteunen. Bij dit model geldt er geen limiet voor het aantal Viewer-gebruikersaccounts dat u aan Tableau Cloud kunt toevoegen.

Creators en Explorers krijgen nog steeds een licentie per gebruiker per maand. Per implementatie is minimaal één Creator-licentie vereist om op capaciteit gebaseerde Viewer-blokken te kunnen kopen. Een implementatie kan gebruikmaken van Viewer-licenties op basis van capaciteit of op basis van rollen, maar niet op basis van allebei.

In elk op capaciteit gebaseerd Viewer-blok zijn limieten gedefinieerd voor de volgende soorten acties. Deze typen zijn aan verandering onderhevig naarmate we onze infrastructuur verder ontwikkelen.

**Visualisatieacties:**

- Dashboards en weergaven openen en vernieuwen
- VDS (VizQL Data Service) API-aanroepen
- Pulse-statistieken verkennen
- API-aanroepen voor Pulse-inzichten

**Achtergrondacties:** 

- Gelijktijdige extractvernieuwingen
- Extract-API-aanroepen
- Publicatie-API-aanroepen
- Gelijktijdige abonnementen
- Geplande Pulse-samenvattingen

Op capaciteit gebaseerde licenties zijn beschikbaar in de Standard-, Enterprise-, Cloud+- en Tableau+ Bundle-versies. Capaciteit wordt op tenantniveau toegewezen en kan door Tableau Cloud-beheerders in Tableau Cloud Manager (TCM) aan afzonderlijke sites worden toegewezen. Zie [Tableau Cloud-capaciteit](https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm) voor meer informatie over specifieke capaciteitstypen en limieten.

## Geïntegreerde analyses als

Geïntegreerde analyses van Tableau is een licentie voor beperkt gebruik van Tableau Cloud die beschikbaar is voor klanten die Tableau Cloud\-analyses willen integreren in een extern gerichte oplossing om Tableau-inhoud en -inzichten beschikbaar te maken voor klanten buiten hun organisatie.

**Opmerking:** Geïntegreerde analyses-licenties kunnen niet in dezelfde omgeving worden gebruikt als licenties voor volledig gebruik. Als u wilt overstappen naar een Geïntegreerde analyses-licentie, deactiveert u eerst uw bestaande licenties voor volledig gebruik en activeert u vervolgens de Geïntegreerde analyses-licentie.

Denk bijvoorbeeld aan een organisatie die een dienst aanbiedt waarbij consumentendata worden geanalyseerd en rapporten worden gegenereerd over gedragspatronen met betrekking tot verschillende demografische consumentengroepen. In dit scenario fungeert Tableau Cloud ter ondersteuning van een specifieke, bedrijfseigen applicatie met de naam Demographics Analyzer en wordt er verbinding gemaakt met geëxporteerde TXT-bestanden en een SQL-database. De organisatie stelt visualisaties beschikbaar aan haar klanten via een beveiligd portaal. Klanten kunnen hier inloggen om hun account te beheren en de resultaten te bekijken. Eindgebruikers worden op unieke wijze geïdentificeerd via het account dat zij gebruiken om toegang te krijgen tot de portal.

Neem contact op met [Klantsucces](https://www.tableau.com/nl-nl/support/customer-success) om de licentie te verifiëren.

## Licentie-edities

Licentie-edities bevatten een reeks functies en functionaliteiten waar gebruikers recht op hebben. Licentie-edities kunnen niet worden gecombineerd binnen een implementatie. Dit betekent dat alle gebruikers in een implementatie dezelfde licentie-editie moeten gebruiken. Houd bij het selecteren van uw licentie-editie rekening met de behoeften van uw volledige implementatie.

### Licentie-edities voor Tableau Cloud

- #### Licentie voor Tableau Standard Edition
    
    Tableau Standard Edition is de standaardeditie voor Tableau Cloud. Deze geeft elke gelicentieerde gebruiker toegang tot Tableau Cloud en functionaliteit voor governance, samenwerking, datavoorbereiding en visuele analyse.
- #### Licentie voor Tableau Enterprise Edition
    
    Enterprise Edition is ontworpen voor geavanceerde zakelijke omgevingen op Tableau Cloud. Deze versie is ideaal voor organisaties die geavanceerde functionaliteit voor beheer, beveiliging en databeheer nodig hebben om te kunnen opschalen naar meer gebruikers in complexere dataomgevingen en te voldoen aan Enterprise-normen.
    
    Zie [Over Tableau Enterprise](https://help.tableau.com/current/online/nl-nl/to_tab_enterprise_features.htm) voor meer informatie en een lijst met functies die bij Tableau Enterprise zijn inbegrepen.
- #### Licentie voor de Tableau Cloud+ Edition
    
    De Tableau Cloud+-editie is uitsluitend beschikbaar voor Tableau Cloud. Deze editie is speciaal ontworpen voor de algehele invoering van AI-gestuurde selfservice-analyses. De editie omvat premiumfuncties die zijn afgestemd op grotere of complexere implementaties, zoals premium AI-functionaliteit met Tableau Agent, een limiet van 50 sites, releasepreviews en Premier Success voor Tableau Cloud.
    
    Zie [Over Tableau Cloud+-editie](https://help.tableau.com/current/online/nl-nl/to_tab_cloud_plus_features.htm) voor meer informatie en een lijst met functies die bij Tableau Cloud+ zijn inbegrepen.
- #### Licentie voor Tableau+ Bundle
    
    Tableau Cloud+ Bundle is beschikbaar voor Tableau Cloud. Het omvat agentic analyses met Tableau Next en een licentie voor de Tableau Cloud+ Edition.
    
    Zie [Over Tableau+ Bundle](https://help.tableau.com/current/online/nl-nl/to_tab_plus_features.htm) voor meer informatie en een lijst met functies die bij Tableau+ Bundle zijn inbegrepen.

### Licentie-edities voor Tableau Server

- #### Licentie voor Tableau Standard Edition
    
    Tableau Standard Edition is de standaardeditie voor Tableau Server. Deze geeft elke gelicentieerde gebruiker toegang tot Tableau Server en functionaliteit voor governance, samenwerking, datavoorbereiding en visuele analyse.
- #### Licentie voor Tableau Enterprise Edition
    
    Enterprise Edition is ontworpen voor geavanceerde zakelijke omgevingen op Tableau Server. Deze versie is ideaal voor organisaties die geavanceerde functionaliteit voor beheer, beveiliging en databeheer nodig hebben om te kunnen opschalen naar meer gebruikers in complexere dataomgevingen en te voldoen aan Enterprise-normen.
    
    Zie [Over Tableau Enterprise](https://help.tableau.com/current/online/nl-nl/to_tab_enterprise_features.htm) voor meer informatie en een lijst met functies die bij Tableau Enterprise zijn inbegrepen.
- #### Licentie voor de Tableau Server+ Edition
    
    De Server+ Edition is ontworpen voor organisaties die de volledige kracht van Tableau Server willen benutten met de flexibiliteit en intelligentie om verder te schalen. Het is ideaal voor ondernemingen die uitgebreide implementatieomgevingen nodig hebben (1 productie- en maximaal 6 extra niet-productieomgevingen voor testdoeleinden), een versnelde installatie met vooraf ontwikkeldde containers, en Premium Success om de adoptie te stimuleren en de waarde in de hele organisatie te maximaliseren.
    
    Zie [Over Tableau Server+ Edition](https://help.tableau.com/current/online/nl-nl/tab_server_plus_features.htm "Link naar onderwerp met informatie over de functies van Tableau Server+") in de Help bij Tableau Server.

## Licenties voor Privéverbinding

Als u Tableau Cloud met een Tableau Enterprise- of Tableau Cloud+-editie of Tableau+ Bundle hebt, kunt u Privéverbinding aanschaffen als add-onlicentie. Voor elke privéverbinding hebt u een aanvullende licentie nodig.

U moet ook datablokken aanschaffen om data via de privéverbinding te kunnen verzenden en ontvangen. Het dataverbruik bij een privéverbinding wordt per terabyte gefactureerd.

Maandelijkse gebruiksoverzichten worden verzonden zoals beschreven in [Veelgestelde vragen over het maandelijkse rekeningoverzicht](https://help.salesforce.com/s/articleView?id=000390885&type=1). Cloudbeheerders die frequentere en gedetailleerdere statistieken willen, kunnen de gebruiksdata inzien in het [Activiteitenlogboek](https://help.tableau.com/current/online/nl-nl/activity_log_overview.htm). De privéverbinding Eindpunt-ID die in de lijst met privéverbindingen in Tableau Cloud Manager wordt weergegeven, wordt toegewezen aan `endpointID` in gebeurtenissen van het activiteitenlogboek.

## Functielicenties

**Belangrijk:** vanaf 16 september 2024 zijn Advanced Management en Databeheer niet langer beschikbaar als onafhankelijke add-on. Advanced Management- en Databeheer-mogelijkheden zijn alleen beschikbaar als u deze eerder hebt aangeschaft of als u bepaalde licentie-edities aanschaft: Tableau Enterprise, Tableau Cloud+ of Tableau+ Bundle (beschikbaar voor Tableau Cloud), of Tableau Enterprise of Tableau Server+ (beschikbaar voor Tableau Server).

Functielicenties worden anders verkocht dan andere licenties. Functies met onafhankelijke licenties moeten voor elke gebruiker worden gelicentieerd bij de implementatie.

Voor deze functies wordt een licentie op jaarbasis verleend, en in de context van licentieverlening is de beschikbaarheid van deze functies voor de gebruikersbasis 'alles of niets':

- Databeheer
- Advanced Management
- Licentiebeheer op basis van inloggen

**Opmerking:** Bijwerkbare abonnementslicenties bevatten zowel functies als rollen in één licentie. U hoeft niet langer meerdere licenties en productcode(s) te activeren voor verschillende functies en de bijbehorende rollen.

### Databeheer

De Databeheer\-licentie omvat Tableau Catalog en Tableau Prep Conductor. Zie [Over Databeheer](https://help.tableau.com/current/online/nl-nl/dm_overview.htm) voor meer informatie.

### Advanced Management

Tableau Cloud Advanced Management wordt per implementatie gelicentieerd. Zie [Over Tableau Advanced Management in Tableau Cloud](https://help.tableau.com/current/online/nl-nl/itm_intro.htm) voor meer informatie over Advanced Management en de mogelijkheden die zijn inbegrepen.

### Licentiebeheer op basis van inloggen

Met op licentiebeheer op basis van inloggen (LBLM) wordt de licentieverlening voor Tableau Desktop en Tableau Prep Builder vereenvoudigd. In plaats van dat eindgebruikers productcodes moeten activeren, kunnen Cloud Creators Tableau Desktop en Tableau Prep Builder activeren en gebruiken door in te loggen op de Cloud-site (LBLM).

Zie [Activeer Tableau met behulp van Licentiebeheer op basis van inloggen](https://help.tableau.com/current/online/nl-nl/license_lblm.htm) voor meer informatie.