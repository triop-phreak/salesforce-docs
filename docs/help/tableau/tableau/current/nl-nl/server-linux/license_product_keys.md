---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c34b33ef214ad6f011c1dfc6d59a09a31a509ed2e05f1ef1f3117e9ead85069f
title: Inzicht in licentiemodellen en productcodes
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/license_product_keys.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 18991111f762ac613f06d2a430e63d62a1c6931389982befa45bf11a1031958c
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Inzicht in licentiemodellen en productcodes

In dit onderwerp worden de verschillende licentiemodellen en de productcodes of abonnementen die daaraan gekoppeld kunnen zijn, beschreven. In [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) vindt u een handige visualisatie van de manier waarop productcodes worden weergegeven in Tableau Server. Het [Tableau-klantenportaal](http://customer.tableausoftware.com/) geeft ook productcode-informatie weer, zoals het type en het aantal seats.

Let op de productspecifieke voorvoegsels wanneer u productcodes bekijkt met behulp van [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) (Tableau Server) of in het Tableau-klantenportaal (Tableau Desktop en Tableau Prep Builder).

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Voorvoegsel voor productcode</td><td>Beschrijving</td></tr><tr><td>TC</td><td>Tableau Creator-productcode, kan worden gebruikt om <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> en <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> te activeren of deactiveren.</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-productcode, kan alleen worden gebruikt om <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> te activeren of deactiveren. Dit is een verouderde productcode die niet meer wordt verkocht of verstrekt.</td></tr><tr><td>TS</td><td><span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>-productcode, kan worden gebruikt om <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> te activeren of deactiveren. Tableau Server-productcodes kunnen gebaseerd zijn op rollen, kernen of functies.</td></tr></tbody></table>

## Termijnlicentiemodellen

Het termijnlicentiemodel van Tableau wordt gedefinieerd door de statistiek die het gebruik van Tableau Server mogelijk maakt. Termijnlicenties worden ook wel abonnementslicenties genoemd. Tableau verkoopt momenteel toegang tot Tableau Server met abonnementslicenties. Bij het abonnementslicentiemodel betalen klanten een jaarlijks abonnementsbedrag. Wanneer het abonnement verloopt, werkt de software niet langer.

Tableau Server\-abonnementslicenties zijn abonnementen die op rollen of kernen gebaseerd zijn. Er kan één productcode worden aangeschaft met alle rollen en functies. Deze licentie wordt een bijwerkbare abonnementslicentie (USL) genoemd. Er hoeft maar één code geactiveerd te worden op Tableau Server om de volledige aankoop te vertegenwoordigen.

Eerdere abonnementslicenties (niet-USL) werden geleverd met één roltype per code en de licenties werden 'gestapeld' en samen geactiveerd om de gekochte configuratie op Tableau Server te verkrijgen.

- Met een _rolgebaseerde licentie_ kunt u Tableau Server op één computer of op meerdere computers in een cluster implementeren. Elke gebruiker die toegang heeft tot Tableau Server, moet over een licentie beschikken en een rol toegewezen hebben gekregen. Beheerders kunnen gebruikers toevoegen op basis van de beschikbare licenties van elk type.
- Een _kerngebaseerde licentie_ legt geen beperkingen op aan het aantal gebruikersaccounts in Tableau Server. In plaats daarvan geeft de licentie het maximale aantal computerkernen aan waarop u Tableau Server kunt uitvoeren. U kunt Tableau Server op één computer installeren of op meerdere computers als een cluster met meerdere knooppunten, zolang het totale aantal kernen op alle computers het totale aantal dat is toegestaan in de licentie niet overschrijdt.
    
    Niet alle processen die met Tableau Server zijn geïnstalleerd, hebben invloed op de berekening van het totale aantal gebruikte kernen. Een subset van processen wordt beschouwd als 'gelicentieerde processen'. Kernlicenties worden alleen berekend op computers waarop gelicentieerde processen worden uitgevoerd. Als er op een computer een of meer gelicentieerde processen zijn geïnstalleerd, tellen de kernen op die computer mee voor het totale aantal gebruikte kernen. Zie [Gelicentieerde processen](https://help.tableau.com/current/server-linux/nl-nl/processes.htm#LicensedProcess) voor meer informatie over gelicentieerde processen.
- Met een _bijwerkbare abonnementslicentie_ (USL) kunt u licenties consolideren en uw Tableau Servers bijwerken met één productcode. U kunt nieuwe functies toevoegen, de capaciteit aanpassen en licentieverlengingen toepassen op één bestaande Tableau Server-licentie. U hoeft geen nieuwe licenties meer toe te voegen of bestaande licenties te vervangen. USL:
    
    - vereenvoudigt codebeheer door het aantal productcodes dat u moet beheren te verminderen en zo het onderhoud te vereenvoudigen;
    - minimaliseert serviceonderbrekingen omdat u Tableau Server niet opnieuw hoeft op te starten na het verlengen van een licentie, het aanpassen van de capaciteit of het toevoegen van nieuwe functies.

Voor Updatable Subscription Licensing (USL) verandert uw productcode in het Tableau-klantenportaal niet, zelfs niet wanneer deze wordt bijgewerkt met nieuwe functies of wijzigingen in het aantal rollen. Bij het niet-USL-abonnementslicentiemodel ontvangt u na elke licentieverlenging een nieuwe code in het klantenportaal. Wanneer u een productcode bekijkt die geen USL-abonnementscode is, verschijnt er een nieuwe productcode in de TSM-webinterface nadat de vorige productcode is verlopen. Voor Updatable Subscription Licensing (USL) verandert uw productcode niet in de gebruikersinterface of het Tableau-klantenportaal. In het Tableau-klantenportaal worden USL-licenties weergegeven met het selectievakje Is USL-code aangevinkt op de pagina Licentiedetails of met **waar** in de kolom Is USL-code op het tabblad Licenties.

In de uitvoer die wordt geretourneerd door [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) beschrijft het veld TYPE de gebruikerslicentiestatistiek. Wijs in de webinterface van Tableau Services Manager met de muis het veld (of de kolom) Type aan om te controleren of de code een productcode voor een bijwerkbare abonnementslicentie (USL) is.

### Rolgebaseerd licentiemodel

Tableau biedt rolgebaseerde termijnlicenties die een reeks mogelijkheden bieden tegen verschillende prijspunten. Er zijn vier typen rolgebaseerde termijnlicenties beschikbaar: Display, Viewer, Explorer en Creator.

- Met _Display-licenties_ kunnen gebruikers Tableau-inhoud delen en weergeven met een breed, intern publiek van gebruikers die dashboards bekijken via gedeelde weergaven zonder enige interactie. Er is geen aparte siterol voor Display-licenties. Bij gebruik van een Display-licentie maken beheerders een toegewezen aanmeldingsaccount voor elke gelicentieerde Display-locatie, wat niet hetzelfde is als de aanmeldingsaccount van een individuele gebruiker. Vervolgens wijzen ze de maximale siterol Viewer toe.
- Met _Viewer-licenties_ kunnen gebruikers werkmappen bekijken en ermee werken in Tableau Server. Met Viewer-licenties krijgen gebruikers bovendien toegang tot Tableau Mobile, kunnen ze opmerkingen toevoegen aan werkmappen, visualisaties in verschillende formaten exporteren, samenvattingsgegevens van werkmappen downloaden, abonnementen voor zichzelf maken en datagestuurde meldingen ontvangen.
- _Explorer-licenties_ zijn vergelijkbaar met de rolgebaseerde licenties die beschikbaar waren in eerdere versies van Tableau Server releases en omvatten alle mogelijkheden van de Viewer-licenties, plus aanvullende mogelijkheden. Met een Explorer-licentie krijgt u toegang tot de mogelijkheden om werkmappen te maken via een webbrowser, en tot een volledige set samenwerkingsfuncties.
- _Creator-licenties_ bieden een breed scala aan mogelijkheden bij het gebruik van Tableau Server, en staan ook het gebruik van Tableau Desktop en Tableau Prep Builder toe. Met een Creator-licentie krijgt u toegang tot alle mogelijkheden die beschikbaar zijn onder de Explorer-licentie, plus de volgende mogelijkheden bij gebruik van Tableau Server:
    - nieuwe werkmappen maken en publiceren vanuit een nieuwe databron;
    - ingesloten databronnen bewerken in het deelvenster Data;
    - nieuwe dataverbindingen maken en publiceren;
    - licentiebeheer op basis van inloggen\-activering gebruiken op Tableau Desktop en Tableau Prep Builder.

**Opmerking**: Tableau Server-beheerders gebruiken altijd de hoogst beschikbare rol. Als u een productcode activeert die de rol Creator bevat, krijgt de Tableau Server-beheerder deze rol. Als de hoogste beschikbare rol op Tableau Server Explorer is, krijgt de Server-beheerder de rol Explorer. Als de rol Creator wordt toegevoegd aan een server waarop momenteel geen Creators zijn geactiveerd, worden bestaande Server-beheerdersaccounts met Explorer-licenties automatisch omgezet naar Creator-licenties.  
  
Voor TSM-beheerdersaccounts zijn geen licenties vereist.

Voor niet-USL-licenties worden productcodes gebruikt om licenties te activeren en toe te voegen aan Tableau Server. Wanneer een update van de capaciteit of functionaliteit wordt aangeschaft met een niet-USL-productcode, kan de Tableau Server-beheerder deze extra productcodes activeren. Voor USL-productcode(s) wordt één productcode geactiveerd die alle rollen en functies bevat. Als een USL-licentie is bijgewerkt om de functionaliteit, kenmerken of het aantal rollen te wijzigen, worden er geen extra productcodes uitgegeven en hoeven deze niet te worden geactiveerd.

Voor productcode(s) van Updatable Subscription Licensing (USL) geldt dat wanneer een code is bijgewerkt met een nieuwe abonnementsperiode, functie of wijziging in het aantal rollen, de Server ATR-service deze updates automatisch verkrijgt en dat er geen extra code(s) hoeven te worden geactiveerd. Voor USL-licenties en Server ATR-activeringen is geen vernieuwing vereist om deze wijzigingen te verkrijgen. Alles wordt afgehandeld door de Server ATR-service. Voor een USL-productcode die gebruikmaakt van de andere activeringsmethode dan Server ATR, moet u vernieuwen om de update van de USL-productcode te verkrijgen. Voor niet-USL-productcodes worden er, wanneer een update van de capaciteit of functionaliteit wordt aangeschaft, extra productcodes verstrekt in het Tableau-klantenportaal die u moet activeren op Tableau Server.

Als u niet-USL-productcodes gebruikt, selecteert u een Tableau Server Creator-productcode in het Tableau-klantenportaal om ervoor te zorgen dat u een Tableau Server-beheerder kunt aanmaken. Vervolgens kunt u de productcodes van Explorer en Viewer activeren om extra licenties toe te voegen. Zodra de productcodes zijn geactiveerd, kunnen beheerders gebruikers toevoegen en siterollen aan hen toewijzen. Deze rollen gebruiken automatisch de beschikbare licenties.

In de uitvoer die wordt geretourneerd door [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) wordt in de velden CREATOR, EXPLORER en VIEWER het aantal licenties voor elk rollicentietype weergegeven. Voor niet-USL-productcodes wordt elke rol beheerd door een eigen productcode. Als uw organisatie licenties voor alle drie de rollen heeft aangeschaft, moet u dus drie productcodes activeren. Voor USL-productcodes bevat één code alle rollen en functies, wat wordt weerspiegeld in TSM.

### Kerngebaseerd licentiemodel

Bij een kernlicentiemodel definieert de licentie het totale aantal computerkernen waarop de server kan draaien, in plaats van het aantal gebruikers dat kan worden toegevoegd. Dit betekent dat de server een vrijwel onbeperkt aantal gebruikers kan ondersteunen (zoals Explorers of Viewers; de oude term voor dit soort rollen was interactors). Een kerngebaseerde licentie staat ook een [Gastgebruiker](https://help.tableau.com/current/server-linux/nl-nl/users_guest.htm) toe, wat niet mogelijk is met rolgebaseerde licenties.

De kernlicentie zelf omvat echter geen Creator-seats op de server (deze siterollen worden grijs weergegeven wanneer u gebruikers toevoegt).

Nieuwe databronnen kunnen alleen aan de server worden toegevoegd door te publiceren vanaf Tableau Desktop of via een browser door een gebruiker met de siterol Creator op de server. Daarom moet er (a) een gebruiker met een Creator-siterol op de server zijn, of (b) een gelicentieerde Tableau Desktop en een gebruiker met de Explorer-siterol (die kan publiceren). Voor route (b) zijn er twee manieren om een licentie te verkrijgen voor Tableau Desktop in een kerngebaseerde serverorganisatie:

- minimaal één rolgebaseerde Creator-licentie (waaronder Tableau Desktop en Tableau Prep Builder); of
- minimaal één gelicentieerde Tableau Desktop die een verouderde Tableau Desktop\-productcode gebruikt.

Houd er rekening mee dat als een Creator-licentie is gestapeld op een server met kerngebaseerde licenties, de rolgebaseerde Creator-licentie dan door een beheerder wordt gebruikt. De enige manier om een Creator-siterol aan een niet-beheerder te geven, is door er eerst voor te zorgen dat alle beheerders Creator-licenties hebben. Alleen dan kunnen extra Creator-licenties worden gebruikt om een Creator-siterol toe te wijzen aan niet-beheerdersgebruikers.

In de uitvoer die wordt geretourneerd door [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList), wordt in het veld TYPE het aantal gelicentieerde kernen weergegeven. Bovendien wordt in het veld GASTTOEGANG `true` weergegeven.

## Geïntegreerde analyses als gebruiksgebaseerd model

Geïntegreerde analyses van Tableau is een gebruiksgebaseerde licentie voor Tableau Server die beschikbaar is voor klanten die de Tableau Server\-functionaliteit willen integreren in een extern gerichte oplossing om Tableau-inhoud en -inzichten beschikbaar te maken voor klanten buiten hun organisatie.

**Opmerking:** Geïntegreerde analyses-licenties kunnen niet in dezelfde omgeving worden gebruikt als licenties voor volledig gebruik. Als u wilt overstappen naar een Geïntegreerde analyses-licentie, deactiveert u eerst uw bestaande licenties voor volledig gebruik en activeert u vervolgens de Geïntegreerde analyses-licentie.

Denk bijvoorbeeld aan een organisatie die een dienst aanbiedt waarbij consumentendata worden geanalyseerd en rapporten worden gegenereerd over gedragspatronen met betrekking tot verschillende demografische consumentengroepen. In dit scenario fungeert Tableau Server ter ondersteuning van een specifieke, bedrijfseigen applicatie met de naam Demographics Analyzer en wordt er verbinding gemaakt met geëxporteerde TXT-bestanden en een SQL-database. De organisatie stelt visualisaties beschikbaar aan haar klanten via een beveiligd portaal. Klanten kunnen hier inloggen om hun account te beheren en de resultaten te bekijken. Eindgebruikers worden op unieke wijze geïdentificeerd aan de hand van het account dat ze gebruiken om toegang te krijgen tot de portal. Dit bepaalt het aantal gebruikergebaseerde Server-licenties voor Geïntegreerde analyses.

De Geïntegreerde analyses-licentie wordt niet weergegeven in de uitvoer die wordt geretourneerd door [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList). Neem contact op met [Klantsucces](https://www.tableau.com/nl-nl/support/customer-success) om de licentie te verifiëren.

## Permanent licentiemodel (verouderd)

In het verleden verkocht Tableau toegang tot Tableau Server met permanente licenties. Hoewel deze licenties niet langer beschikbaar zijn, maken sommige klanten nog gebruik van deze licentieregeling.

Bij het model met een permanente licentie betaalden klanten een onderhoudsabonnement dat jaarlijks werd verlengd. Als de onderhoudsperiode verloopt, blijft de software werken, maar verliest de klant toegang tot technische ondersteuning en software-upgrades. Het is niet langer mogelijk om jaarlijks onderhoud aan te schaffen voor permanente licenties.

Permanente licenties werden verkocht voor een specifiek aantal gebruikers, interactors genoemd, of voor een specifiek aantal kernen:

- Interactorlicenties zijn een model op basis van benoemde gebruikers, waarbij klanten licenties per gebruiker kopen. Dit is vergelijkbaar met de huidige rolgebaseerde licenties. In tegenstelling tot rolgebaseerde licenties, waarbij verschillende toegangsrollen overeenkomstig worden geprijsd, waren licenties bij interactorlicenties echter niet gebonden aan rollen. Gelicentieerde gebruikers kunnen serverbeheerders, sitebeheerders, uitgevers, interactors of viewers zijn. Gebruikersrollen werden door de beheerder alleen ingesteld om de toegang tot inhoud en serverconfiguratie te beheren.
    
    Als u een geldige Server Interactor-sleutel activeert in versie 2020.4 of later, wordt het Interactor-aantal gekoppeld aan de Explorer-rol.
    
    Permanente kernlicenties voor interactors kunnen geen licentiebeheer op basis van inloggen gebruiken. U moet een Creator-termijnlicentie aanschaffen, ook wel een Creator-abonnementslicentie genoemd, om licentiebeheer op basis van inloggen met Tableau Desktop of Tableau Prep Builder te kunnen gebruiken.
- Permanente kernlicenties hebben hetzelfde model als kernlicenties op basis van een abonnement. Ze specificeren het aantal computerkernen waarop de software kan worden uitgevoerd en ondersteunen een onbeperkt aantal gebruikers en een gastaccount.

In de uitvoer die wordt geretourneerd door [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) wordt in het TYPE-veld `Perpetual` weergegeven. Let op: de MAINT EXP-datum wordt ook weergegeven.

## Licentie-edities

Licentie-edities bevatten een reeks functies en functionaliteiten waar gebruikers recht op hebben. Licentie-edities kunnen niet worden gecombineerd binnen een implementatie. Dit betekent dat alle gebruikers in een implementatie dezelfde licentie-editie moeten gebruiken. Houd bij het selecteren van uw licentie-editie rekening met de behoeften van uw volledige implementatie.

### Licentie-edities voor Tableau Cloud

- #### Licentie voor Tableau Standard Edition
    
    Tableau Standard Edition is de standaardeditie voor Tableau Cloud. Deze geeft elke gelicentieerde gebruiker toegang tot Tableau Cloud en functionaliteit voor governance, samenwerking, datavoorbereiding en visuele analyse.
- #### Licentie voor Tableau Enterprise Edition
    
    Enterprise Edition is ontworpen voor geavanceerde zakelijke omgevingen op Tableau Cloud. Deze versie is ideaal voor organisaties die geavanceerde functionaliteit voor beheer, beveiliging en databeheer nodig hebben om te kunnen opschalen naar meer gebruikers in complexere dataomgevingen en te voldoen aan Enterprise-normen.
    
    Zie [Over Tableau Enterprise](https://help.tableau.com/current/server-linux/nl-nl/to_tab_enterprise_features.htm) voor meer informatie en een lijst met functies die bij Tableau Enterprise zijn inbegrepen.
- #### Licentie voor de Tableau Cloud+ Edition
    
    De Tableau Cloud+-editie is uitsluitend beschikbaar voor Tableau Cloud. Deze editie is speciaal ontworpen voor de algehele invoering van AI-gestuurde selfservice-analyses. De editie omvat premiumfuncties die zijn afgestemd op grotere of complexere implementaties, zoals premium AI-functionaliteit met Tableau Agent, een limiet van 50 sites, releasepreviews en Premier Success voor Tableau Cloud.
    
    Zie [Over Tableau Cloud+](https://help.tableau.com/current/online/nl-nl/to_tab_plus_features.htm "Link naar onderwerp met informatie over Tableau+-functies") in de Help bij Tableau Cloud.
- #### Licentie voor Tableau+ Bundle
    
    Tableau Cloud+ Bundle is beschikbaar voor Tableau Cloud. Het omvat agentic analyses met Tableau Next en een licentie voor de Tableau Cloud+ Edition.
    
    Zie [Over Tableau+ Bundle](https://help.tableau.com/current/online/nl-nl/to_tab_plus_features.htm "Link naar onderwerp met informatie over Tableau+-functies") in de Help bij Tableau Cloud.

### Licentie-edities voor Tableau Server

- #### Licentie voor Tableau Standard Edition
    
    Tableau Standard Edition is de standaardeditie voor Tableau Server. Deze geeft elke gelicentieerde gebruiker toegang tot Tableau Server en functionaliteit voor governance, samenwerking, datavoorbereiding en visuele analyse.
- #### Licentie voor Tableau Enterprise Edition
    
    Enterprise Edition is ontworpen voor geavanceerde zakelijke omgevingen op Tableau Server. Deze versie is ideaal voor organisaties die geavanceerde functionaliteit voor beheer, beveiliging en databeheer nodig hebben om te kunnen opschalen naar meer gebruikers in complexere dataomgevingen en te voldoen aan Enterprise-normen.
    
    Zie [Over Tableau Enterprise](https://help.tableau.com/current/server-linux/nl-nl/to_tab_enterprise_features.htm) voor meer informatie en een lijst met functies die bij Tableau Enterprise zijn inbegrepen.
- #### Licentie voor de Tableau Server+ Edition
    
    De Server+ Edition is ontworpen voor organisaties die de volledige kracht van Tableau Server willen benutten met de flexibiliteit en intelligentie om verder te schalen. Het is ideaal voor ondernemingen die uitgebreide implementatieomgevingen nodig hebben (1 productie- en maximaal 6 extra niet-productieomgevingen voor testdoeleinden), een versnelde installatie met vooraf ontwikkeldde containers, en Premium Success om de adoptie te stimuleren en de waarde in de hele organisatie te maximaliseren.
    
    Zie [Over Tableau Server+](https://help.tableau.com/current/server-linux/nl-nl/tab_server_plus_features.htm) voor meer informatie en een lijst met functies die bij Tableau Server+ Edition zijn inbegrepen.

## Licenties voor Privéverbinding

Als u Tableau Cloud met een Tableau Enterprise- of Tableau Cloud+-editie of Tableau+ Bundle hebt, kunt u Privéverbinding aanschaffen als add-onlicentie. Voor elke privéverbinding hebt u een aanvullende licentie nodig.

U moet ook datablokken aanschaffen om data via de privéverbinding te kunnen verzenden en ontvangen. Het dataverbruik bij een privéverbinding wordt per terabyte gefactureerd.

Maandelijkse gebruiksoverzichten worden verzonden zoals beschreven in [Veelgestelde vragen over het maandelijkse rekeningoverzicht](https://help.salesforce.com/s/articleView?id=000390885&type=1). Cloudbeheerders die frequentere en gedetailleerdere statistieken willen, kunnen de gebruiksdata inzien in het [Activiteitenlogboek](https://help.tableau.com/current/server-linux/nl-nl/activity_log_overview.htm). De privéverbinding Eindpunt-ID die in de lijst met privéverbindingen in Tableau Cloud Manager wordt weergegeven, wordt toegewezen aan `endpointID` in gebeurtenissen van het activiteitenlogboek.

## Functielicenties

**Belangrijk:** vanaf 16 september 2024 zijn Advanced Management en Databeheer niet langer beschikbaar als onafhankelijke add-on. Advanced Management- en Databeheer-mogelijkheden zijn alleen beschikbaar als u deze eerder hebt aangeschaft of als u bepaalde licentie-edities aanschaft: Tableau Enterprise, Tableau Cloud+ of Tableau+ Bundle (beschikbaar voor Tableau Cloud), of Tableau Enterprise of Tableau Server+ (beschikbaar voor Tableau Server).

Functielicenties worden anders verkocht dan andere licenties. Functies met onafhankelijke licenties moeten voor elke gebruiker (of alle kernen) worden gelicentieerd bij de implementatie. Een implementatie omvat een productie-installatie van Tableau Server met licentie en niet-productie-installaties van Tableau Server met licentie die de productie-installatie ondersteunen.

Voor deze functies wordt een licentie op jaarbasis verleend, en in de context van licentieverlening is de beschikbaarheid van deze functies voor de gebruikersbasis 'alles of niets':

- Databeheer
- Advanced Management
- Licentiebeheer op basis van inloggen

**Opmerking:** Bijwerkbare abonnementslicenties bevatten zowel functies als rollen in één licentie. U hoeft niet langer meerdere licenties en productcode(s) te activeren voor verschillende functies en de bijbehorende rollen.

### Databeheer

De Databeheer\-licentie omvat Tableau Catalog en Tableau Prep Conductor voor één Tableau Server-implementatie, die rolgebaseerd of kerngebaseerd kan zijn. Zie [Over Databeheer](https://help.tableau.com/current/server-linux/nl-nl/dm_overview.htm) voor meer informatie.

Voor Databeheer kunnen resourcekernen vereist zijn, wat de rekenkracht specificeert die wordt gebruikt om flows voor Prep Conductor uit te voeren. Servers met kerngebaseerde licentieverlening moeten minimaal vier resourcekernen aanschaffen (onderdeel van de Enterprise Edition). Zie [Licentie voor Databeheer](https://help.tableau.com/current/server-linux/nl-nl/dm_license.htm).

In de uitvoer die wordt geretourneerd door [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) wordt één enkele productcode voor Databeheer aangegeven in het veld DATABEHEER, waarin `true` staat onder de juiste licentie.

### Advanced Management

Tableau Server Advanced Management wordt per implementatie gelicentieerd, op rol- of kernbasis. Zie [Over Tableau Advanced Management in Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/itm_intro.htm) voor meer informatie over Advanced Management en de mogelijkheden die zijn inbegrepen.

In de uitvoer die wordt geretourneerd door [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) wordt één enkele productcode voor Advanced Management aangegeven in het veld SERVER MANAGEMENT ADD-ON, waarin `true` staat onder de juiste licentie.

### Licentiebeheer op basis van inloggen

Met op licentiebeheer op basis van inloggen (LBLM) wordt de licentieverlening voor Tableau Desktop en Tableau Prep Builder vereenvoudigd. In plaats van productcodes te gebruiken, worden deze producten geactiveerd wanneer een gebruiker met een Creator-licentie zich verifieert met Tableau Server. Als een klant Tableau Desktop of Tableau Prep Builder gebruikt zonder Tableau Server, kan LBLM niet worden gebruikt.

**Opmerking**: vanaf Tableau Server versie 2023.1 wordt LBLM ondersteund in offline implementaties. Als u Tableau Server wilt implementeren met LBLM ingeschakeld, moet u Tableau Server configureren voor gebruik van de Authorization-To-Run-service (ATR-service). Zie [Tableau Server offline activeren](https://help.tableau.com/current/server-linux/nl-nl/activate_off.htm) voor meer informatie.

Zie [Licentiebeheer op basis van inloggen](https://help.tableau.com/current/server-linux/nl-nl/license_lblm.htm) voor meer informatie.

In de uitvoer die wordt geretourneerd door [tsm licenses list](https://help.tableau.com/current/server-linux/nl-nl/cli_licenses_tsm.htm#TSMLicenseList) wordt één enkele productcode voor licentiebeheer op basis van inloggen aangegeven in het veld LBLM, waarin `true` staat onder de juiste licentie.