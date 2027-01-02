---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 178c4699cb76152ca4f6236ca749edd6eca2c2622c13b13fb6b24ccf136b2730
title: Projecten, groepen, groepensets en machtigingen configureren voor beheerde selfservice
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/projects_data_gov.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/projects_data_gov.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d1bc9aa8d575c7bc43792cac284af84cd0b380a51d75946215f640531376cc1
description: Set up permissions to limit the users and groups that can publish to specific projects.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Projecten, groepen, groepensets en machtigingen configureren voor beheerde selfservice

Publiceren naar Tableau Cloud en Tableau Server is eenvoudig. Voor sommige organisaties kan het een beetje _te_ eenvoudig zijn. Het is waardevol om een gecontroleerd kader te creëren voordat makers hun eigen inhoud kunnen publiceren.

Om alles overzichtelijk te houden en ervoor te zorgen dat mensen de juiste inhoud kunnen vinden en openen, kan het handig zijn om uw site te configureren voor beheerde selfservice. Dit betekent dat er richtlijnen en instellingen zijn die ervoor zorgen dat de inhoud georganiseerd, vindbaar en veilig is, zonder dat er knelpunten ontstaan in het publicatieproces.

In dit artikel wordt een mogelijk pad beschreven waarmee u als sitebeheerder uw site kunt instellen voor beheerde selfservice:

1. De soorten groepen en projecten identificeren die u nodig hebt
2. Groepen en groepensets maken
3. Machtigingen die voor onduidelijkheden zorgen verwijderen en standaardmachtigingspatronen instellen
4. Projecten maken
5. Projectmachtigingen vergrendelen

**Opmerking:** De hier verstrekte informatie is aangepast en vereenvoudigd op basis van de werkwijze van Tableau Visionaries en klanten die hun ervaringen hebben gedeeld.

## Uw strategie plannen

Machtigingen in Tableau bestaan uit regels die worden toegepast op inhoud (projecten, werkmappen, enzovoort) voor een groep of gebruiker. Deze machtigingsregels worden opgesteld door specifieke mogelijkheden toe te staan of te weigeren.

![De interface voor machtigingsregels toont verschillende toegestane en geweigerde mogelijkheden](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_permissionrules.png)

Het is handig om een uitgebreid plan te hebben voor uw projecten, groepen en machtigingsregels, ongeacht of u iets nieuws begint of wijzigingen aanbrengt. De details kunt u zelf bepalen, maar er zijn twee belangrijke werkwijzen die wij voor alle omgevingen aanbevelen:

- Beheer machtigingen voor projecten, niet voor afzonderlijke stukken inhoud.
- Wijs machtigingen toe aan groepen, niet aan individuele gebruikers.

Het instellen van machtigingen op individueel gebruikersniveau en voor afzonderlijke inhoudsassets wordt al snel moeilijk te beheren.

### Een gesloten machtigingsmodel gebruiken

Algemene modellen voor het instellen van machtigingen zijn open of gesloten. In een open model krijgen gebruikers een hoge mate van toegang en ontzegt u hen expliciet bepaalde mogelijkheden. In een gesloten model krijgen gebruikers alleen de toegang die ze nodig hebben om hun werk te doen. Dit is het model dat beveiligingsprofessionals aanbevelen. De voorbeelden in dit onderwerp volgen een gesloten model.

Zie [Effectieve machtigingen](https://help.tableau.com/current/server/nl-nl/permission_effective.htm) voor meer informatie over de evaluatie van machtigingen door Tableau.

## De soorten projecten en groepen identificeren die u nodig hebt

Het ontwerpen van een structuur die ruimte biedt aan inhoud (in projecten) en categorieën gebruikers (als groepen) of categorieën groepen (in groepensets) kan het lastigste onderdeel zijn van het opzetten van een site, maar het maakt het beheer ervan wel een stuk eenvoudiger.

**Projecten**: Projecten fungeren als eenheid voor het beheer van machtigingen en als kader voor organisatie en navigatie. Probeer een projectstructuur te maken die rekening houdt met de manier waarop mensen verwachten inhoud te vinden en die logische machtigingen toestaat.

**Groepen of groepensets**: Voordat u groepen maakt, kan het nuttig zijn om gemeenschappelijke thema's te vinden in de manier waarop mensen met inhoud omgaan. Probeer patronen te identificeren die u kunt gebruiken om groepen of groepensets te maken en vermijd eenmalige machtigingen voor individuele gebruikers.

Voorbeeld 1: Project- en groepsstructuur

Stel u bijvoorbeeld een omgeving voor waarin er bedrijfsbrede inhoud is waar iedereen toegang toe zou moeten hebben, maar ook HR-inhoud die beperkt moet worden.

Projecten omvatten:

- **Acme Corp-conferentie**. Hieronder vallen onder meer databronnen en werkmappen voor de kaartverkoop, dashboards voor de inhoudsstrategie en projectplannen voor de bedrijfsconferentie.
- **Succes van werknemers**. Dit omvat geanonimiseerde databronnen en werkmappen voor de interne werknemersenquête
- **Human Resources**. Dit omvat HR-databronnen en werkmappen die alleen toegankelijk zijn voor leden van het HR-team.

Vervolgens moeten groepen worden samengesteld die aansluiten bij wat mensen moeten doen:

- **Makers van kerninhoud**. Deze groep is bedoeld voor gebruikers die kunnen publiceren naar projecten op het hoogste niveau en brede toegang hebben tot databronnen, maar die geen inhoud hoeven te kunnen verplaatsen of op een andere manier hoeven te beheren.
- **Makers van HR-inhoud.** Deze groep is bedoeld voor gebruikers die toegang hebben tot HR-databronnen en deze kunnen publiceren in het HR-project.
- **Zakelijke gebruikers.** Deze groep is bedoeld voor gebruikers die toegang moeten hebben tot de inhoud die is gemaakt door de makers van kerninhoud, maar die niet eens zouden moeten weten dat de HR-inhoud bestaat.
- **HR-gebruikers.** Deze groep is bedoeld voor gebruikers die toegang moeten hebben tot de inhoud van het HR-project, maar geen rechten hebben om inhoud te maken of te publiceren.
- **Kernprojectleiders.** Deze groep is bedoeld voor gebruikers die de status van projectleider moeten krijgen voor projecten die geen HR-projecten zijn.

Voorbeeld 2: Groep- en groepensetstructuur

Vanaf Tableau Server 2024.2 kunt u met behulp van groepensets de mogelijkheden die aan gebruikers worden verleend (of geweigerd) verder beheren door machtigingen op groepensetniveau in te schakelen. Wanneer machtigingen op groepensetniveau worden ingesteld, moeten gebruikers tot alle groepen in de groepensets behoren om te worden geëvalueerd.

**Opmerking:** Machtigingsregels voor groepensets worden geëvalueerd na gebruikers- en groepsregels.

Stel bijvoorbeeld dat u groepen hebt gemaakt die aansluiten bij de behoeften van mensen uit voorbeeld 1 hierboven. U kunt de volgende groepenset maken om de HR-toegang verder te vergrendelen:

- **HR-leiders.** Deze groep bestaat uit Makers van HR-inhoud en Kernprojectleiders. Alleen als de gebruikers in deze groepenset tot beide groepen behoren, krijgen ze de status van projectleider, hebben ze toegang tot gevoelige HR-databronnen en kunnen ze data publiceren in het HR-project.

### Siterollen overwegen

Houd er rekening mee dat machtigingen gekoppeld zijn aan de inhoud, niet aan groepen of gebruikers. Dit betekent dat u geen groepsmachtigingen voor **Verkennen** zonder enige zin of betekenis kunt geven. In plaats daarvan kan de groep machtigingen voor **Verkennen** krijgen voor een project en de inhoud ervan. Siterollen worden echter aan specifieke gebruikers toegekend en kunnen de machtigingen die zij kunnen hebben, definiëren of beperken. Zie [Machtigingen, siterollen en licenties](https://help.tableau.com/current/server/nl-nl/permission_license_siterole.htm) voor meer informatie over hoe licenties, siterollen en machtigingen samenhangen.

## De groepen en groepensets maken

Hoewel het verleidelijk kan zijn om groepen en projecten aan te maken zodra u hebt vastgesteld wat u nodig hebt, is het belangrijk om dingen in een bepaalde volgorde te doen.

**Projecten**: Projecten mogen pas worden aangemaakt nadat het standaardproject correct is geconfigureerd (zie de volgende sectie). Dit komt doordat projecten op het hoogste niveau het standaardproject gebruiken als sjabloon voor hun machtigingsregels.

**Groepen**: Groepen moeten worden gemaakt voordat ze kunnen worden gebruikt om machtigingsregels te maken. Gebruikers hoeven nog niet aan de groepen te worden toegevoegd, maar dat kan wel. Zie [Groepen](https://help.tableau.com/current/server-linux/nl-nl/groups.htm) en [Gebruikers toevoegen aan een groep](https://help.tableau.com/current/server-linux/nl-nl/users_add_group.htm) voor meer informatie over het maken van groepen en het toevoegen van gebruikers aan groepen.

**Groepensets:** Groepen moeten worden gemaakt voordat ze kunnen worden gebruikt om machtigingsregels te maken. Gebruikers hoeven nog niet aan de groepen te worden toegevoegd, maar dat kan wel. Zie [Werken met groepensets](https://help.tableau.com/current/server-linux/nl-nl/group_sets.htm) voor meer informatie.

> [!TIP]
> 
> Het kan een tijdrovende klus zijn om meerdere groepen en projecten te maken en handmatig machtigingen in te stellen. Om deze processen te automatiseren en herhaalbaar te maken voor toekomstige updates, kunt u deze taken uitvoeren met [REST-API](https://help.tableau.com/current/api/rest_api/nl-nl/help.htm#REST/rest_api.htm)\-opdrachten. U kunt [tabcmd](https://help.tableau.com/current/server-linux/nl-nl/tabcmd.htm)\-opdrachten gebruiken voor taken zoals het toevoegen of verwijderen van een enkel project of een enkele groep en het toevoegen van gebruikers, maar niet voor het instellen van machtigingen.

### Lidmaatschap van meerdere groepen

Het is mogelijk om de gebruikers in de groepen Makers van HR-inhoud en HR-gebruikers op te nemen in de groep Zakelijke gebruikers. Hierdoor wordt het eenvoudiger om machtigingen toe te wijzen aan Gebruikers van kerninhoud in plaats van aan Zakelijke gebruikers voor het merendeel van de inhoud. In dat scenario konden de Zakelijke gebruikers echter geen mogelijkheden in de map Human Resources worden ontzegd zonder dat ook de HR-gebruikers mogelijkheden werden ontzegd. In plaats daarvan zou de groep Zakelijke gebruikers niet-gespecificeerd moeten zijn en zouden de specifieke groepen Makers van HR-inhoud en HR-gebruikers de toepasselijke mogelijkheden moeten krijgen.

Dit komt doordat de machtigingen in Tableau beperkend zijn. Als bepaalde machtigingen aan de groep Zakelijke gebruikers worden ontzegd, overschrijft die weigering het toestaan van een andere machtigingsregel voor gebruikers in beide groepen.

#### Impact van groepensets

Als toegewezen machtigingen op groepensetniveau zijn ingeschakeld, mogen machtigingen voor elke groep in de groepenset niet worden opgegeven of geweigerd om de mogelijkheid toe te staan.

![Flowdiagram van machtigingen op groepsniveau.](/tableau/current/nl-nl/server-linux/nl-nl/Img/perms_evalflow_basic.png "stroomdiagram met de evaluatieflow voor effectieve machtigingen")

Bij het bepalen hoe groepslidmaatschap moet worden toegewezen, is het belangrijk om te begrijpen hoe machtigingsregels worden geëvalueerd. Zie [Effectieve machtigingen](https://help.tableau.com/current/server/nl-nl/permission_effective.htm) voor meer informatie.

## Machtigingen die voor onduidelijkheden zorgen verwijderen en standaardmachtigingspatronen instellen

Elke site heeft een groep Alle gebruikers en een Standaard project.

**Groep Alle gebruikers**: Elke gebruiker die aan de site wordt toegevoegd, wordt automatisch lid van de groep Alle gebruikers. Om verwarring te voorkomen met machtigingsregels die voor meerdere groepen zijn ingesteld, is het het beste om de machtigingen van de groep Alle gebruikers te verwijderen.

**Standaardproject**: Het standaardproject fungeert als sjabloon voor nieuwe projecten op de site. Alle nieuwe projecten op het hoogste niveau krijgen hun machtigingsregels van het standaardproject. Door basismachtigingspatronen in te stellen voor het standaardproject, hebt u een voorspelbaar startpunt voor nieuwe projecten. (Houd er rekening mee dat geneste projecten de machtigingsregels overnemen van hun bovenliggende project, niet van het standaardproject. )

De machtigingsregel voor de groep Alle gebruikers in het Standaardproject verwijderen

1. Selecteer Verkennen om de projecten op het hoogste niveau op de site te bekijken.
2. Selecteer in het menu Actie(…) van het Standaard project de optie Machtigingen.
3. Naast de groepsnaam Alle gebruikers selecteert u **…** en vervolgens selecteert u Regel verwijderen….

Hiermee kunt u machtigingsregels instellen voor de groepen waarover u volledige controle hebt, zonder dat er conflicterende machtigingen worden toegewezen aan Alle gebruikers. Zie [Effectieve machtigingen](https://help.tableau.com/current/server/nl-nl/permission_effective.htm) voor meer informatie over de evaluatie van meerdere regels voor het bepalen van effectieve machtigingen.

### Machtigingsregels maken

Nu kunt u de basismachtigingspatronen voor het standaardproject instellen die alle nieuwe projecten op het hoogste niveau zullen overnemen. U kunt ervoor kiezen om de machtigingsregels van het standaardproject leeg te laten en machtigingen voor elk nieuw project op het hoogste niveau afzonderlijk te bouwen. Als er echter machtigingsregels zijn die voor de meeste projecten gelden, kan het handig zijn om deze in te stellen voor het standaardproject.

Houd er rekening mee dat het dialoogvenster met machtigingen voor een project tabbladen bevat voor elk type inhoud. **U moet machtigingen instellen voor elk type inhoud op projectniveau,** anders wordt gebruikers de toegang tot dat type inhoud geweigerd. (Een mogelijkheid wordt alleen aan een gebruiker verleend als deze daar uitdrukkelijk toestemming voor heeft gekregen. Als u een mogelijkheid op Niet-gespecificeerd laat staan, wordt deze geweigerd. Zie [Effectieve machtigingen](https://help.tableau.com/current/server/nl-nl/permission_effective.htm) voor meer informatie.)

Tip: telkens wanneer u een machtigingsregel op projectniveau maakt, moet u alle tabbladen met inhoudstypen doornemen.

Maak de gewenste machtigingsregels:

1. Klik op \+ Regel voor groep/gebruiker toevoegen en begin met typen om naar een groepsnaam te zoeken.
2. Kies voor elk tabblad een bestaande sjabloon in de vervolgkeuzelijst of maak een aangepaste regel door op de mogelijkheden te klikken.
3. Wanneer u klaar bent, klikt u op Opslaan.

Zie [Machtigingen instellen](https://help.tableau.com/current/server/nl-nl/permissions.htm#set-permissions) voor meer informatie over het instellen van machtigingen.

Voorbeeld: Machtigingen op projectniveau voor elk inhoudstype

In ons voorbeeld zouden de meeste projecten voor de meeste mensen beschikbaar moeten zijn. Voor het standaardproject gebruiken we de [sjablonen voor machtigingsregels](https://help.tableau.com/current/server/nl-nl/permissions_capabilities.htm#capabilities) om de makers van de kerninhoud publicatierechten te geven en alle anderen de mogelijkheid te geven om met werkmappen te werken en niet veel anders.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Groep</td><td style="font-weight: bold;">Projecten</td><td style="font-weight: bold;">Werkmappen</td><td style="font-weight: bold;">Databronnen</td><td style="font-weight: bold;">(Overige inhoud)</td></tr><tr><td style="font-weight: bold;">Makers van kerninhoud</td><td style="text-align: center;">Publiceren</td><td style="text-align: center;">Publiceren</td><td style="text-align: center;">Publiceren</td><td style="text-align: center;">Weergeven</td></tr><tr><td style="font-weight: bold;">Makers van HR-inhoud</td><td style="text-align: center;">Weergeven</td><td style="text-align: center;">Verkennen</td><td style="text-align: center;">Weergeven</td><td style="text-align: center;">Geen</td></tr><tr><td style="font-weight: bold;">Zakelijke gebruikers</td><td style="text-align: center;">Weergeven</td><td style="text-align: center;">Verkennen</td><td style="text-align: center;">Weergeven</td><td style="text-align: center;">Geen</td></tr><tr><td style="font-weight: bold;">HR-gebruikers</td><td style="text-align: center;">Weergeven</td><td style="text-align: center;">Verkennen</td><td style="text-align: center;">Weergeven</td><td style="text-align: center;">Geen</td></tr><tr><td style="font-weight: bold;">Kernprojectleiders</td><td style="text-align: center;"><a href="https://help.tableau.com/current/server/nl-nl/permissions_projects.htm#set-a-project-leader">Als projectleider instellen</a></td><td style="text-align: center;">N.v.t.</td><td style="text-align: center;">N.v.t.</td><td style="text-align: center;">N.v.t.</td></tr></tbody></table>

Dit patroon volgt een gesloten model en beperkt de machtigingen tot basisgebruik voor de meeste inhoud voor de meeste gebruikers. Wanneer er nieuwe projecten op het hoogste niveau worden gemaakt, worden deze regels standaard overgenomen. De machtigingsregels kunnen echter per project worden gewijzigd indien nodig. Onthoud dat deze machtigingen voor het project **Human Resources** verwijderd zouden moeten worden en dat dit een eigen patroon moet krijgen.

## Projecten maken en machtigingen aanpassen

Nadat het standaardproject is ingesteld met uw aangepaste machtigingssjablonen, kunt u de rest van uw projecten maken. Voor elk project kunt u de standaardmachtigingen naar wens aanpassen.

Een project maken

1. Selecteer Verkennen om de projecten op het hoogste niveau op de site te bekijken.
2. Selecteer in de vervolgkeuzelijst Nieuw de optie Project.
3. Geef het project een naam en geef het desgewenst een beschrijving.

Het kan nuttig zijn om een naamgevingsconventie vast te leggen. Een basisstructuur zou bijvoorbeeld kunnen zijn: <DepartmentPrefix><Team> - <ContentUse>; bijvoorbeeld DevOps - Monitoring.

De beschrijving verschijnt wanneer u de muisaanwijzer op een projectminiatuur plaatst en op de pagina Projectdetails. Een goede beschrijving kan gebruikers helpen weten dat ze op de juiste plek zijn.

1. [Pas machtigingen aan](https://help.tableau.com/current/server/nl-nl/permissions.htm#set-permissions) indien nodig.
    1. Open het nieuwe project.
    2. Selecteer Machtigingen in het menu Actie (...).
    3. Wijzig desgewenst de machtigingsregels. _Vergeet niet om alle inhoudstabbladen te controleren_.

## Inhoudsmachtigingen vergrendelen

Naast machtigingsregels hebben projecten ook een instelling voor inhoudsmachtigingen. Deze instelling kan op twee manieren worden geconfigureerd: **Vergrendeld** (aanbevolen) of **Aanpasbaar**.

Door een project te vergrendelen, behoudt u de consistentie en zorgt u ervoor dat alle inhoud in het project uniforme machtigingen heeft (per inhoudstype). Met een aanpasbaar project kunnen geautoriseerde gebruikers individuele machtigingsregels instellen voor bepaalde inhoud. Zie [Inhoudsmachtigingen vergrendelen](https://help.tableau.com/current/server/nl-nl/permissions_projects.htm#lock-content-permissions) voor meer informatie.

Ongeacht de instelling voor de inhoudsmachtigingen, worden machtigingen altijd afgedwongen voor de inhoud.

## Mogelijke projectstructuren

Sommige organisaties vinden het nuttig om projecten te hebben die specifieke doelen dienen. Hier vindt u enkele voorbeeldprojecten en hun beoogde toepassingen. Houd er rekening mee dat dit voorbeeldsjablonen zijn en dat u de configuratie altijd in uw eigen omgeving moet testen.

Zie [Machtigingsmogelijkheden](https://help.tableau.com/current/server/nl-nl/permissions_capabilities.htm) voor informatie over welke mogelijkheden zijn opgenomen in de sjablonen voor machtigingsregels van elk inhoudstype.

Voorbeelden: machtigingsinstellingen voor specifieke doeleinden

#### Werkmappen gedeeld voor open samenwerking op de server

Iedereen binnen de afdeling kan inhoud publiceren via het project voor open samenwerking terwijl de inhoud in ontwikkeling is. Collega's kunnen samenwerken via webbewerking op de server. Sommige mensen noemen dit een sandbox, anderen noemen het staging, enzovoort. Met dit project kunt u webbewerking, opslaan, downloaden, enzovoort toestaan.

Hierbij wilt u niet alleen samenwerking mogelijk maken, maar ook mensen die Tableau Desktop niet hebben de mogelijkheid bieden om bij te dragen en feedback te geven.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Groep</td><td style="font-weight: bold;">Projecten</td><td style="font-weight: bold;">Werkmappen</td><td style="font-weight: bold;">Databronnen</td><td style="font-weight: bold;">(Overige inhoud)</td></tr><tr><td style="font-weight: bold;">Data-stewards</td><td>Publiceren</td><td>Publiceren</td><td>Publiceren</td><td><i>Nog te bepalen</i></td></tr><tr><td style="font-weight: bold;">Analisten</td><td>Publiceren</td><td>Publiceren</td><td>Verkennen</td><td><i>Nog te bepalen</i></td></tr><tr><td style="font-weight: bold;">Zakelijke gebruikers</td><td>Publiceren</td><td>Publiceren</td><td>Verkennen</td><td><i>Nog te bepalen</i></td></tr></tbody></table>

Houd er rekening mee dat sommige mogelijkheden in de sjabloon Publiceren (zoals Overschrijven) mogelijk worden [verhinderd door de siterol van een gebruiker](https://help.tableau.com/current/online/nl-nl/permission_license_siterole.htm), zelfs als die mogelijkheid wel is toegestaan.

**Opmerking**: "_Nog te bepalen_" geeft aan dat deze machtigingsregels niet eenvoudig kunnen worden bepaald door het scenario maar dat ze kunnen worden ingesteld op een manier die zinvol is voor een bepaalde omgeving.

#### Gedeelde rapporten die niet bewerkt kunnen worden

Dit zou een project kunnen zijn waar mensen die werkmappen en databronnen maken (analisten en data-stewards) naar kunnen publiceren wanneer ze inhoud beschikbaar willen stellen aan zakelijke gebruikers om te bekijken, met het vertrouwen dat hun werk niet kan worden 'geleend' of gewijzigd.

Voor dit type project zou u alle mogelijkheden moeten uitschakelen waarmee u de data kunt bewerken of van de server kunt halen voor hergebruik. U zou weergavemogelijkheden wel moeten toestaan.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Groep</td><td style="font-weight: bold;">Projecten</td><td style="font-weight: bold;">Werkmappen</td><td style="font-weight: bold;">Databronnen</td><td style="font-weight: bold;">(Overige inhoud)</td></tr><tr><td style="font-weight: bold;">Data-stewards</td><td>Publiceren</td><td><i>Nog te bepalen</i></td><td>Publiceren</td><td><i>Nog te bepalen</i></td></tr><tr><td style="font-weight: bold;">Analisten</td><td>Publiceren</td><td>Publiceren</td><td>Weergeven</td><td><i>Nog te bepalen</i></td></tr><tr><td style="font-weight: bold;">Zakelijke gebruikers</td><td>Weergeven</td><td>Weergeven</td><td>Geen</td><td>Geen</td></tr></tbody></table>

#### Gecontroleerde databronnen waarmee analisten verbinding kunnen maken

Dit is waar data-stewards de databronnen zouden publiceren die aan al uw datavereisten voldoen en de 'bron van waarheid' voor uw organisatie worden. Projectleiders van dit project kunnen deze databronnen certificeren, zodat ze hoger in de zoekresultaten verschijnen en worden opgenomen in aanbevolen databronnen.

U geeft geautoriseerde analisten toestemming om hun werkmappen te verbinden met databronnen in dit project, maar ze niet te downloaden of te bewerken. U ontzegt de groep Zakelijke gebruikers de mogelijkheid om dit project te bekijken, waardoor deze gebruikers dit project niet eens kunnen zien.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Groep</td><td style="font-weight: bold;">Projecten</td><td style="font-weight: bold;">Werkmappen</td><td style="font-weight: bold;">Databronnen</td><td style="font-weight: bold;">(Overige inhoud)</td></tr><tr><td style="font-weight: bold;">Data-stewards</td><td>Publiceren</td><td><i>Nog te bepalen</i></td><td>Publiceren</td><td><i>Nog te bepalen</i></td></tr><tr><td style="font-weight: bold;">Analisten</td><td>Weergeven</td><td>Geen</td><td>Weergeven</td><td>Geen</td></tr><tr><td style="font-weight: bold;">Zakelijke gebruikers</td><td>Geen</td><td>Geen</td><td>Geen</td><td>Geen</td></tr></tbody></table>

#### Inactieve inhoud

Een andere mogelijkheid is om werkmappen en databronnen te scheiden waarvan de beheerweergaven van de site aangeven dat ze gedurende een bepaalde periode niet zijn gebruikt. U kunt inhoudseigenaren een tijdslimiet geven voordat hun inhoud van de server wordt verwijderd.

Of u dit doet of de inhoud direct uit de werkende projecten verwijdert, is aan uw organisatie. Wees in een actieve omgeving niet bang om opzettelijk inhoud te verwijderen die niet wordt gebruikt.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Groep</td><td style="font-weight: bold;">Projecten</td><td style="font-weight: bold;">Werkmappen</td><td style="font-weight: bold;">Databronnen</td><td style="font-weight: bold;">(Overige inhoud)</td></tr><tr><td style="font-weight: bold;">Data-stewards</td><td>Geen</td><td>Geen</td><td>Geen</td><td>Geen</td></tr><tr><td style="font-weight: bold;">Analisten</td><td>Weergeven</td><td>Weergeven</td><td><i>Nog te bepalen</i></td><td><i>Nog te bepalen</i></td></tr><tr><td style="font-weight: bold;">Zakelijke gebruikers</td><td>Geen</td><td>Geen</td><td>Geen</td><td>Geen</td></tr></tbody></table>

#### Bron voor werkmapsjablonen

Dit is een project waarvan mensen kunnen downloaden, maar niet kunnen publiceren of opslaan en waarbij geautoriseerde uitgevers of projectleiders sjablonen voor werkmappen beschikbaar stellen. Sjablonen met door de organisatie goedgekeurde lettertypen, kleuren, afbeeldingen en zelfs dataverbindingen kunnen auteurs veel tijd besparen en ervoor zorgen dat uw rapporten er consistent uitzien.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Groep</td><td style="font-weight: bold;">Projecten</td><td style="font-weight: bold;">Werkmappen</td><td style="font-weight: bold;">Databronnen</td><td style="font-weight: bold;">(Overige inhoud)</td></tr><tr><td style="font-weight: bold;">Geautoriseerde auteur</td><td>Publiceren</td><td>Publiceren</td><td>Publiceren</td><td><i>Nog te bepalen</i></td></tr><tr><td style="font-weight: bold;">Data-stewards</td><td>Geen</td><td>Geen</td><td>Geen</td><td>Geen</td></tr><tr><td style="font-weight: bold;">Analisten</td><td>Weergeven</td><td><p><i>Sjabloon</i>: Verkennen</p><p>+&nbsp;</p><p><i>Mogelijkheid:</i> Werkmap downloaden/een kopie opslaan</p></td><td>Weergeven</td><td>Geen</td></tr><tr><td style="font-weight: bold;">Zakelijke gebruikers</td><td>Geen</td><td>Geen</td><td>Geen</td><td>Geen</td></tr></tbody></table>

## Volgende stappen

Naast projecten, groepen en machtigingen omvatten andere thema's op het gebied van datagovernance:

**Training van gebruikers** 

Help _al_ uw Tableau-gebruikers goede data-stewards worden. De succesvolste Tableau-organisaties creëren Tableau-gebruikersgroepen, organiseren regelmatig trainingssessies, enzovoort.

Zie [Aangepaste portals op het dashboard](https://help.tableau.com/current/server-linux/nl-nl/portal_dashboard.htm) voor een algemene aanpak om gebruikers naar de site te leiden.

Zie de volgende onderwerpen voor tips over publiceren en datacertificering:

- [Certificering gebruiken om gebruikers te helpen vertrouwde data te vinden](https://help.tableau.com/current/server-linux/nl-nl/datasource_certified.htm)
- [Het publiceren van een werkmap voorbereiden](https://help.tableau.com/current/pro/desktop/nl-nl/publish_workbooks_prepare.htm "Krijg tips voor het publiceren van werkmappen") (links naar Tableau Help)
- [Best practices voor gepubliceerde databronnen](https://help.tableau.com/current/pro/desktop/nl-nl/publish_datasources_about.htm) (links naar Tableau Help)

**Activiteiten voor extractvernieuwingen en abonnementen optimaliseren**

Als u Tableau Server gebruikt, moet u beleidsregels maken voor planningen voor het vernieuwen van extracten en abonnementen, om te voorkomen dat deze de resources van de site domineren. De TC-klantpresentaties van Wells Fargo en Sprint gaan uitgebreid op dit onderwerp in. Zie daarnaast ook de onderwerpen onder [Prestaties verbeteren](https://help.tableau.com/current/server/nl-nl/perf_tuning.htm).

Als u Tableau Cloud gebruikt, raadpleeg dan de volgende onderwerpen om vertrouwd te raken met de manieren waarop u extracten kunt vernieuwen:

- [Data actueel houden](https://help.tableau.com/current/online/nl-nl/to_keep_data_fresh.htm)
- [Tableau Bridge gebruiken om de opties voor de nieuwheid van data uit te breiden](https://help.tableau.com/current/online/nl-nl/to_sync_local_data.htm)

**Monitoring**

Gebruik beheerweergaven om de prestaties van de site en het gebruik van de inhoud in de gaten te houden.

[Beheerweergaven](https://help.tableau.com/current/server/nl-nl/adminview.htm)