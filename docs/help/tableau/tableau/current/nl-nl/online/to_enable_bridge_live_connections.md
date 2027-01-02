---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b63f60bb01ce0cb6c33b3b6ff45f07ea746ed5bdb6e524d112851e1ab636763
title: Pooling-activiteiten configureren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 920f1c83d9a098b2166f7d17440d78036fb302716d971ddd98e13771ffb74e7a
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Pooling-activiteiten configureren

In dit onderwerp wordt beschreven hoe sitebeheerders zogenaamde pooling-activiteiten voor Bridge-clients kunnen configureren en beheren. Met behulp van 'pooling' kunnen clients op de hele site de loadbalance voor het vernieuwen van data, verdelen voor databronnen of virtuele verbindingen die verbinding maken met data in een privénetwerk.

Het doel van een pool is om vernieuwingstaken (of de betreffende loadbalance) voor taken te verdelen over de beschikbare clients in een pool waarvan de toegang is beperkt tot een domein binnen uw privénetwerk. Pools worden gekoppeld aan domeinen, zodat u pools kunt toewijzen om specifieke data actueel te houden en de beveiliging te handhaven door de toegang tot beveiligde domeinen in uw privénetwerk te beperken. Pools worden via routeringsregels gekoppeld aan domeinen, zodat u pools kunt toewijzen om specifieke data actueel te houden en de beveiliging te handhaven door de toegang tot beveiligde domeinen in uw privénetwerk te beperken.

Tableau Cloud verdeelt taken willekeurig over beschikbare clients in een pool. Als de verbinding van een client halverwege een bewerking wegvalt, mislukken lopende taken. Livequery's worden echter onmiddellijk opnieuw geprobeerd op een andere client in de pool zonder dat handmatige tussenkomst nodig is.

Hoewel de client in de pool die de vernieuwingstaak voor data uitvoert, willekeurig wordt gekozen, wordt de taak automatisch omgeleid naar een andere beschikbare client in de pool als deze om welke reden dan ook de taak niet meer kan uitvoeren. Er is geen extra tussenkomst van u of uw gebruikers nodig om de clientpool te ondersteunen of beheren.

De pooling is geoptimaliseerd om databronnen of virtuele verbindingen die verbinding maken met data op een of meer privénetwerken actueel te houden. Pooling wordt niet ondersteund voor databronnen die gebruikmaken van Bridge-schema's (verouderd).

Over het algemeen is pooling geoptimaliseerd voor de volgende situaties:

- **Bridge wordt gebruikt als een essentiële service.** Als uw organisatie vereist dat live query's en ondersteuning voor geplande vernieuwing beschikbaar moeten zijn, zelfs als een client niet beschikbaar is.
- **De client heeft de maximale capaciteit bereikt.** Als het huidige verkeer op uw site de huidige capaciteit van de client overschrijdt.
- **Bij door Tableau Cloud beheerde schema's voor databronnen op bestandsbasis.** Vanaf Bridge-clientversie 2021.4.3 maken Bridge-pools Bridge-vernieuwingsplanningen mogelijk voor databronnen die zijn gebaseerd op bestanden.
- **Om data te vernieuwen op meerdere privénetwerken.**
- **Bij virtuele verbindingen.** (Vereist Databeheer) Bridge is vereist om data te vernieuwen in virtuele verbindingen die verbinding maken met data op een privénetwerk. Zie [Over virtuele verbindingen en databeleid](https://help.tableau.com/current/online/nl-nl/dm_vconn_overview.htm) voor meer informatie over virtuele verbindingen.

### Voordat u de pool configureert

Voordat u een clientpool voor uw site kunt configureren, moet u het volgende controleren:

- Clients moeten geïnstalleerd en actief zijn. Zie [Uw Bridge-implementatie plannen](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm#system) voor meer informatie over software en hardware.
- Clients zijn geconfigureerd om als een service te worden uitgevoerd. Zie [Toepassingsmodus versus servicemodus](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm#mode) voor meer informatie.
- De gebruiker die is geverifieerd in een client is een Tableau Cloud\-sitebeheerder. Zie [Uw Bridge-implementatie plannen](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm) voor meer informatie over het implementeren van Bridge.
- Om virtuele verbindingen actueel te houden, moet u ervoor zorgen dat alle clients in de pool Bridge 2021.4 (of hoger) gebruiken.
- Om de loadbalance van op bestanden gebaseerde databronnen optimaal toe te passen, moet u het volgende doen:
    - Alle clients in de pool moeten Bridge 2021.4.3 (of later) uitvoeren.
    - Verwijzingen naar bestandsdata moeten het volledige UNC-pad gebruiken, inclusief de servernaam of hostnaam. Zie [Over de Bridge-client](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm) voor meer informatie.
    - Databronnen op basis van bestanden kunnen alleen worden geëxtraheerd.

#### Opmerking over gebruikersrollen

Alleen sitebeheerders of gebruikers met de rol 'Sitebeheerder' of 'Sitebeheerder Creator' kunnen gepoolde clients configureren en onderhouden. Ongeacht het type gebruiker dat is geverifieerd bij de client, kunnen alleen sitebeheerders nieuwe pools toevoegen, clients aan een pool toevoegen, clients uit een pool verwijderen en clients in een pool bewaken.

#### Opmerking over vernieuwingstaken

Op de pagina Taken kunt u alle voltooide, lopende, in behandeling zijnde, geannuleerde en opgeschorte Bridge-vernieuwingstaken zien die gebruikmaken van Bridge-vernieuwingsplanningen. Dit omvat vernieuwingen voor zowel databronnen die op bestanden zijn gebaseerd, als voor databronnen die niet op bestanden zijn gebaseerd. Zie [Bridge-vernieuwingsjobs](https://help.tableau.com/current/online/nl-nl/server_backgrounder_job_management.htm#bridge) voor meer informatie. Zie [Taken voor het monitoren van de nieuwheid van data](https://help.tableau.com/current/online/nl-nl/to_bridge_manage.htm#monitor) voor meer informatie over verschillende manieren waarop u de Bridge-activiteit kunt bewaken.

### Stap 1: Zorg dat clients verbinding kunnen maken met de site

Om Bridge met uw site te laten werken, moet u clients toestaan zich bij de site te verifiëren.

1. Meld u aan bij Tableau Cloud met uw sitebeheerdersreferenties en ga naar de pagina Instellingen.
2. Klik op het tabblad **Verificatie** en controleer of het selectievakje **Clients mogen automatisch verbinding maken met deze Tableau Cloud-site** onder de kop Verbonden clients is geselecteerd. Zie [Toegang tot sites vanaf verbonden clients](https://help.tableau.com/current/online/nl-nl/to_connected_clients.htm) voor meer informatie over dit selectievakje.
    
    **Opmerking:** Als deze optie is ingeschakeld, moet de optie voor verbonden clients worden ingeschakeld om meervoudige verificatie (MFA) met Tableau-verificatie te ondersteunen. Als verbonden clients voor uw site zijn uitgeschakeld, ondersteunt Bridge alleen verificatie op basis van Tableau-gebruikersnaam en -wachtwoord.

### Stap 2: Een pool configureren

Pools, waarvoor Bridge 2021.4-clients (of later) nodig zijn, helpen om live query's te routeren en bij het extraheren van vernieuwingstaken naar het juiste privénetwerk. Gebruik pools om toegang te krijgen tot data die verspreid zijn over meerdere privénetwerken, om extractvernieuwingen in te schakelen voor databronnen die op bestanden zijn gebaseerd, en om vernieuwingstaken van data voor virtuele verbindingen te ondersteunen.

1. Klik op het tabblad Bridge onder Pooling op de knop Nieuwe pool toevoegen.
2. Voer in het dialoogvenster een nieuwe poolnaam in het tekstvak Pool in en klik op Opslaan.

Nadat u minimaal één pool hebt geconfigureerd, koppelt Tableau Cloud als onderdeel van het publicatieproces automatisch bepaalde databronnen of virtuele verbindingen aan Bridge- en clientpools.

### Stap 3: Routeringsregels configureren voor uw pools

Aan de hand van routeringsregels weet Tableau Cloud welke pool livequery's en extractvernieuwingen moet verwerken voor een privénetwerkdomein (of IP-adres) en, optioneel, voor een of meer projecten. U kunt deze regels op Tableau Cloud beheren via **Instellingen > Routeringsregels** voor de site. Zie [Routeringsregels beheren](https://help.tableau.com/current/online/nl-nl/routing_rules.htm) voor gedetailleerde configuratiestappen.

Het totale aantal gecombineerde pools en routeringsregels in uw organisatie mag niet groter zijn dan 100.

#### Routeringsbasis

Routeringsbeslissingen worden strikt genomen op basis van de hostnaam of het IP-adres en, bij gebruik van routeringsregels, op basis van het project dat de databron of virtuele verbinding bevat. Verbindingstekenreeksen en afzonderlijke verbindingsparameters worden niet geëvalueerd of gebruikt om te routeren.

#### Regeltypen

- **Toestaan**: wijst overeenkomend privénetwerkverkeer toe aan een aangewezen benoemde pool.
- **Blokkeren**: blokkeert Bridge-connectiviteit met het opgegeven domein op de hele site. Blokkeringsregels hebben geen pooltoewijzing en zijn van toepassing op de hele site (u kunt een domein niet alleen voor specifieke projecten blokkeren).

#### Gedeelde domeinen over verschillende pools

Zonder projectscoping wordt een domein aan slechts één pool toegewezen. Met routeringsregels kunnen meerdere pools hetzelfde domein delen, zolang elke regel het domein koppelt aan een unieke set projecten.

Voorbeeld: hetzelfde domein naar verschillende pools routeren

Wanneer meerdere projecten toegang moeten hebben tot dezelfde onderliggende host met behulp van speciale clientresources:

- Regel 1: Host `database.myco.lan` + Project A → routeert naar Pool A
- Regel 2: Host `database.myco.lan` + Project B → routeert naar Pool B

Elke regel koppelt het hostdomein aan een afzonderlijk project. Daarom kunnen beide pools het domein delen zonder dat er conflicten ontstaan.

#### Domein- en IP-specificaties beheren

Bij het configureren van routeringsregels geeft u de servernamen of IP-adressen op die worden gebruikt in de databronverbinding of de virtuele verbinding:

- **Exacte domeinnaam**: kan een FQDN of PQDN zijn (bijv. mssql.myco.lan, fitness-challenge). Poortnummers zijn niet toegestaan.
- **Jokers**: gebruik een voorafgaande joker direct gevolgd door een punt om subdomeinen te omvatten (bijv. \*.myco.lan).
- **Exact IPv4-adres**: letterlijke IPv4-adressen (bijv. 192.168.0.50). IPv6-adressen worden niet ondersteund.
- **Subnetbereiken**: gebruik CIDR-notatie om IP-bereiken te definiëren (bijvoorbeeld 10.0.0.0/16).

Opmerking: gebruik `*.tableau.com` niet in routeringsregels. Het domein `*.online.tableau.com` wordt gebruikt voor proxyfiltering voor uitgaande verbindingen.

#### Syntaxis en richtlijnen voor routeringsregels

Gebruik de volgende regels wanneer u de domeinen en projecten opgeeft om Bridge-verkeer te routeren of te beperken:

- Het totale gecombineerde aantal pools en routeringsregels mag niet groter zijn dan 100.
- Elke combinatie van domein en project moet uniek zijn; dubbele combinaties kunnen niet worden opgeslagen.
- Het opgegeven domein of IP-adres moet toegankelijk zijn voor alle Bridge-clients binnen de toegewezen pool.
- Bij projectgebaseerde routering wordt het project geëvalueerd dat de gepubliceerde databron of virtuele verbinding bevat, niet de werkmap of flow die deze gebruikt. Op het web gemaakte inhoud komt alleen overeen op basis van domein.
- Zorg ervoor dat er minimaal één benoemde pool bestaat voordat u een Toestaan-regel maakt. De standaardpool blijft beschikbaar voor compatibiliteit met eerdere versies, maar benoemde pools worden aanbevolen.
- Een optionele voorafgaande joker (\*) omvat alle subdomeinen en moet direct worden gevolgd door een punt (`*.myco.com`).
- Geef geen poortnummers op. Exacte domeinnamen kunnen een FQDN of PQDN zijn.
- Domeinvermeldingen ondersteunen alfanumerieke tekens (`A–Z, a–z, 0–9`) en veelgebruikte symbolen (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`).

**Opmerking:** gebruik `*.tableau.com` niet in routeringsregels. Het domein `*.online.tableau.com` wordt gebruikt voor proxyfiltering voor uitgaande verbindingen.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Scenario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Beschrijving</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Voorbeeld</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Exacte domeinnaam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kan een FQDN of PQDN zijn. Poortnummers zijn niet toegestaan.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bereik van domeinnamen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gebruik eventueel een voorafgaand jokerteken (*) om alle subdomeinen op te nemen. De * moet direct gevolgd worden door een punt.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Exact IPv4-adres</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gebruik een IPv4-letterlijke waarde (afkortingen zijn niet toegestaan). IPv6-adressen zijn niet toegestaan.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bereik van IPv4-adressen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gebruik CIDR-subnetmaskernotatie om een bereik van IPv4-adressen op te nemen.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Blokkeren-regel</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Weigeren voor de hele site. Blokkeert Bridge-connectiviteit met overeenkomende hosts op de hele site, ongeacht de pool. Neemt geen pooltoewijzing aan.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code> (geblokkeerd)</td></tr></tbody></table>

#### Voorbeelden van routeringsregels

**Voorbeeld 1: data van een database**

Stel dat u wilt dat Bridge de volgende acties uitvoert:

- Voer vernieuwingstaken uit voor data in `data.lan` en `sqlserver.myco.lan.`
- Voer geen vernieuwingstaken uit voor data in `oracle.myco.lan`.

Om Bridge dit scenario te laten ondersteunen, stelt u de volgende regels in onder **Instellingen > Routeringsregels** van de site:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Domein</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Regeltype</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Pool</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Project</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Resultaat</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toestaan</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pool A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vernieuwt de data in <code>data.lan</code>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Toestaan</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Pool B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Vernieuwt de data in<code> sqlserver.myco.lan</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Blokkeren</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Geen - voor de hele site)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Alle</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Blokkeert taken voor datavernieuwing op de hele site voor <code>*.myco.lan</code> (inclusief<code> oracle.myco.lan</code>), terwijl <code>sqlserver.myco.lan</code> niet-geblokkeerd blijft via zijn expliciete Toestaan-regel.</td></tr></tbody></table>

**Voorbeeld 2: bestandsdata**

Stel dat u bestandsdata hebt (`\\fileserv.myco.lan\Shared\employees.csv`). Om Bridge-toegang tot deze bestandsshare in te schakelen, maakt u een Toestaan-regel die aan uw doelpool is toegewezen met behulp van een van de volgende domeinpatronen:

- Optie 1: `*.lan`
- Optie 2: `*.myco.lan`
- Optie 3: `fileserv.myco.lan`

Opmerking: de hostmachine moet netwerktoegang tot de gedeelde map toestaan, verwijzingen moeten het volledige UNC-pad gebruiken en op bestanden gebaseerde databronnen ondersteunen alleen extractvernieuwingen.

### Stap 4: Clients toevoegen aan een pool

Volg de onderstaande procedure om clients toe te wijzen die nog niet aan een pool zijn toegewezen.

**Opmerking:** Als u de vernieuwingstaken voor alle data wilt ondersteunen, moet u ervoor zorgen dat de clients in de pool Bridge 2021.4 (of hoger) gebruiken.

1. Ga op het tabblad Bridge in de tabel **Niet-toegewezen clients** naar de client die u aan een pool wilt toewijzen, en klik op Toewijzen.
2. Selecteer de pool die u aan de client wilt koppelen in het vervolgkeuzemenu Pool.
3. Herhaal stap 2 voor elke niet-toegewezen client die u aan een pool wilt toewijzen.

## Problemen met pooling oplossen

**Bridge vernieuwingstaken mislukken vanwege een van de hieronder vermelde fouten.**

De volgende fouten worden weergegeven op de pagina Taken en in de beheerdersweergave 'Achtergrondtaken voor niet-extracten'.

- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED"
    
    Dit probleem is specifiek voor standaardpools en kan om twee redenen optreden: 
    
    - Wanneer het serveradres of IP-adres van een databron niet overeenkomt met een actieve routeringsregel. Hierdoor worden vernieuwingstaken gerouteerd naar de standaardpool, waar mogelijk geen clients aan zijn toegewezen. Zorg dat er een routeringsregel voor Toestaan bestaat voor het domein en het project van de databron en dat de regel naar een actieve pool verwijst.
    - Wanneer er geen clients in de standaardpool zijn. Om dit probleem op te lossen, voegt u minimaal één Bridge 2020.2-client (of later) toe aan de standaardpool. Zie [Stap 4: Clients toevoegen aan een pool](#step4) voor meer informatie.
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    Dit probleem kan optreden wanneer er zich geen clients in de benoemde pool bevinden. Om dit probleem op te lossen, voegt u minimaal één Bridge 2021.4-client (of later) toe aan de benoemde pool. Zie [Stap 4: Clients toevoegen aan een pool](#step4) voor meer informatie.
- "errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH"
    
    Dit probleem kan optreden wanneer een vernieuwingstaak wordt uitgevoerd zonder dat er ten minste één Bridge 2020.2-client (of later) in de pool zit. Om dit probleem op te lossen, voegt u minimaal één Bridge 2020.2-client (of later) toe aan de pool. Zie [Stap 3: Routeringsregels configureren voor uw pools](#step3) voor meer informatie.
- "errorID=NO\_POOLED\_AGENTS\_CONNECTED"
    
    Dit probleem kan optreden wanneer geen van de clients in de pool beschikbaar is om vernieuwingstaken van data uit te voeren. Zie de sectie [Pooling-activiteiten configureren](#status) hierboven voor meer informatie.
- "errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY" of "errorMessage: Maximale gelijktijdigheid bereikt" in de client
    
    Deze problemen kunnen optreden als het aantal vernieuwingstaken dat op een bepaald moment wordt uitgevoerd, de capaciteit van uw clientpool overschrijdt. Probeer het volgende om dit probleem op te lossen: 
    
    - Voeg extra clients toe aan de pool. Zie [Stap 4: Clients toevoegen aan een pool](#step4) voor meer informatie.
    - Verhoog de instelling voor **connectionPool** op elke client. Zie [De Bridge client-instellingen wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm#poolcapacity) voor meer informatie.
- **"errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE"**
    
    Vanaf Tableau 2021.4 kan dit probleem optreden wanneer de clients in de pool moeten worden geüpgraded naar Bridge 2021.4 (of hoger) om vernieuwingstaken van data uit te voeren. Zie [Bridge installeren](https://help.tableau.com/current/online/nl-nl/to_bridge_install.htm#upgrade-bridge) voor meer informatie over het upgraden van clients.
- **Dubbele routeringsregels of fouten met niet-overeenkomende projecten**
    
    Als query's niet kunnen worden gerouteerd of als er een fout optreedt:
    
    - **Dubbele regels**: controleer of er geen dubbele regels bestaan die exact hetzelfde domein en project combineren.
    - **Projectovereenkomst**: controleer of de databron of virtuele verbinding zich in het project bevindt dat door de regel is opgegeven. Als inhoud naar een ander project wordt verplaatst, moet u de regel dienovereenkomstig bijwerken.
    
    Zie [Routeringsregels beheren](https://help.tableau.com/current/online/nl-nl/routing_rules.htm) voor meer richtlijnen voor het oplossen van problemen

**Bridge-clients worden afgemeld**

Dit probleem kan optreden als u een groot aantal clients implementeert onder hetzelfde Windows-servicesaccount. Wanneer er meer dan 10 clients onder één Windows-servicesaccount worden uitgevoerd, kunnen de beveiligingsmaatregelen voor de accounts ervoor zorgen dat clients worden afgemeld. Zie [Windows-serviceaccount](https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm#windows) voor meer informatie.

**Andere mogelijke problemen met pooling**

Wanneer u problemen met pooling probeert te diagnosticeren, kunt u de volgende logbestanden voor een client op de Bridge-clientcomputer raadplegen _tabbridgeclijob\_<process\_id>_, _jprotocolserver\_<process\_id_\>, _stdout\_jprotocolserver\_<process\_id>_. Zie [De Bridge client-instellingen wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm#log-config) voor meer informatie.

**Het toevoegen van een nieuwe pool resulteert in een fout: Er is een interne systeemfout opgetreden.**

Treedt op als het totale gecombineerde aantal pools en routeringsregels de limiet van 100 overschrijdt.