---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8f290c0af4738b1ddd370c20050839661307ea32deffe426ad23d3fbb86e243
title: Uw Bridge-implementatie plannen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/online/to_bridge_scale.md
canonical_url: https://help.tableau.com/current/online/nl-nl/to_bridge_scale.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 36e6715fb9e19d4da3ef14ef1fbf5a07e2f48010dcf5e975e7719e1fb72f1a14
description: Plan and optimize your Tableau Bridge deployment.
products:
  - Tableau Cloud
---
[Doorgaan naar hoofdinhoud](#main-content)

# Uw Bridge-implementatie plannen

Als u als sitebeheerder Tableau Bridge voor het eerst instelt of een upgrade uitvoert, zijn er enkele aanbevelingen, best practices en planningstaken die u kunt volgen om Bridge te optimaliseren voor uw organisatie.

Zie [Bridge gebruiken om data actueel te houden](https://help.tableau.com/current/online/nl-nl/qs_refresh_local_data.htm) voor meer algemene informatie over Bridge.

Voordat u Bridge implementeert, moet u de volgende informatie doornemen. Zo krijgt u als sitebeheerder inzicht in de verschillende onderdelen van Bridge, hoe deze onderdelen samenwerken en welke invloed ze hebben op uw Bridge-implementatie.

### Bridge-software

Bridge is zelfstandige software die zonder extra kosten wordt geleverd en kan worden gebruikt in combinatie met Tableau Cloud. Bridge is een lichte client die u achter een firewall installeert om connectiviteit tussen data in uw privénetwerk en Tableau Cloud mogelijk te maken.

Om te profiteren van de nieuwste beveiligings- en functie-updates, dient u altijd de nieuwste versie van de Bridge-client te installeren vanaf de pagina [Downloads](https://www.tableau.nl/support/releases/bridge). Zie het onderwerp [Bridge installeren](https://help.tableau.com/current/online/nl-nl/to_bridge_install.htm) voor meer informatie.

In de meeste gevallen bent u eigenaar van de installatie en het beheer van meerdere clients, of een pool met clients, in uw organisatie.

- Clients kunnen slechts bij één site tegelijk zijn geregistreerd.
- Er is geen limiet aan het aantal clients dat op een site kan worden geregistreerd.

### Databasestuurprogramma's

Om connectiviteit mogelijk te maken tussen data in uw privénetwerk en Tableau Cloud, heeft Bridge stuurprogramma's nodig om met bepaalde databases te kunnen communiceren. Sommige stuurprogramma's worden samen met de client geïnstalleerd. Andere stuurprogramma's moeten apart worden gedownload en geïnstalleerd. Zie het gedeelte [Bridge installeren](https://help.tableau.com/current/online/nl-nl/to_bridge_install.htm#database-drivers) in het onderwerp Bridge installeren voor meer informatie.

### Poolingcapaciteit

Standaard worden datavernieuwingstaken, live query's en databronnen of virtuele verbindingen die gebruikmaken van extractverbindingen die worden vernieuwd met Bridge-vernieuwingsplanningen, verdeeld en via load balancing over beschikbare clients in een pool gedistribueerd. Tableau Cloud stuurt elke job naar een van de verbonden clients in de pool. U kunt niet kiezen welke client een job uitvoert. Clients die worden weergegeven als **Verbinding verbroken**, ontvangen geen jobs.

| Taak voor de nieuwheid van data | Ondersteuning van pooling | Gelijktijdigheidscapaciteit |
| --- | --- | --- |
| Live query | ja | 16 live query's per client |
| Extractverbinding - Bridge-vernieuwingsplanning (gepubliceerde databronnen) | ja | 10 vernieuwingen per client ([kan worden geconfigureerd](https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm#poolcapacity)) |
| Extractverbinding - verouderde Bridge-planning | Nee |  1 vernieuwing per client |

Opmerking over gelijktijdigheid van livequery's:

- De capaciteit van 16 livequery's per client is een standaard instelling, geen configureerbare klantinstelling.
- Wanneer een client deze limiet bereikt, wachten eventuele aanvullende inkomende aanvragen in een wachtrij op die specifieke client; ze worden niet afgewezen en worden niet opnieuw toegewezen of verplaatst naar een andere client.
- Tableau Cloud selecteert uit de verbonden clients in de pool, ongeacht de huidige clientbelasting.
- Er geldt tegelijkertijd ook een afzonderlijke limiet per site voor uw implementatie.

Bridge is ontworpen om op- en uit te schalen. Houd bij het configureren van uw Bridge-implementatie rekening met het volgende:

- Voor een kleinere groep clients die op computers met hogere specificaties worden uitgevoerd, kan elke client worden opgeschaald om meer geplande vernieuwingstaken parallel uit te voeren.
- Voor een grotere groep clients die op computers met lagere specificaties worden uitgevoerd, kan elke client weliswaar minder vernieuwingstaken parallel uitvoeren, maar biedt elke client nog steeds een hoge doorvoer en capaciteit voor de groep als geheel.

Zie [Gelijktijdigheidscapaciteit](https://help.tableau.com/current/online/nl-nl/to_site_capacity.htm#concurrent-jobs-capacity) voor informatie over de capaciteit van Tableau-sites.

### Datatoegang en verificatie

Voor de onderliggende data waarmee een databron of virtuele verbinding een verbinding tot stand brengt, is in veel gevallen verificatie vereist. Als verificatie vereist is, kan de uitgever of eigenaar configureren hoe de databasereferenties worden verkregen.

Voor databronnen

De configuratieopties voor verificatie van databronnen zijn: Gebruiker vragen of Ingesloten wachtwoord.

Als de databron is ingesteld om gebruikers te vragen om toestemming, worden de databasereferenties niet bij de verbinding opgeslagen. Dit betekent dat een gebruiker die de databron (of werkmap die de databron gebruikt) opent, zijn of haar eigen databasereferenties moet invoeren om toegang te krijgen tot de data. Als een databron is ingesteld met een ingesloten wachtwoord, worden de databasereferenties samen met de verbinding opgeslagen en gebruikt door iedereen die toegang tot de databron heeft (of de werkmap die de databron gebruikt). Zie [Referenties instellen voor toegang tot uw gepubliceerde data](https://help.tableau.com/current/pro/desktop/nl-nl/publishing_sharing_authentication.htm) voor meer informatie.

**Voor virtuele verbindingen**

Databasereferenties worden opgeslagen bij de verbinding van een virtuele verbinding en worden gebruikt door iedereen die toegang tot de virtuele verbinding heeft.

### Inhoudsbeheer

In de meeste gevallen is de beheerder van de site de eigenaar en beheerder van de Bridge-clients. Eigenaren van inhoud beheren zelf de databronnen of virtuele verbindingen voor taken die uiteenlopen van het publiceren tot het bijwerken van databasereferenties en vernieuwingsschema's.

### Time-outs

Tableau Cloud (niet Bridge) hanteert een time-outlimiet van 15 minuten. Deze limiet geldt per verzoek voor livequery's en extractvernieuwingen van ingesloten databronnen (EDS) en omvat alle wachttijd in de wachtrij van de Bridge-client. Een gebruikerssessie kan in totaal langer duren omdat een sessie meerdere individuele aanvragen kan bevatten. Deze limiet van 15 minuten is niet van toepassing op extractvernieuwingen van gepubliceerde databronnen (PDS). Deze hebben een standaard time-out van 24 uur (configureerbaar door de client).

Wanneer de limiet van 15 minuten is bereikt, worden de volgende stappen uitgevoerd:

- U ontvangt een time-outfout in de interface.
- Tableau Cloud stopt met wachten op het antwoord. Hierdoor wordt de actieve query op de onderliggende database echter niet geannuleerd en ook niet gestopt.
- De query blijft worden uitgevoerd op de database en verbruikt capaciteit van de Bridge-client totdat deze is voltooid.
- Wanneer de query uiteindelijk wordt geretourneerd, wordt het late resultaat verworpen.

Zie [De Bridge client-instellingen wijzigen](https://help.tableau.com/current/online/nl-nl/to_sync_change_computer_site.htm#timeout) voor meer informatie.

### Hardwareaanbevelingen

In de volgende tabel staan de hardwarerichtlijnen voor virtuele omgevingen waarin Bridge wordt uitgevoerd. Deze richtlijnen zijn gebaseerd op het aantal gelijktijdige vernieuwingen dat elke client parallel moet kunnen uitvoeren.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" rowspan="2">&nbsp;</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" colspan="2" style="text-align: center;">Vernieuwingen worden parallel per client uitgevoerd</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: left;">&lt;=5</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">&lt;=10</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">vCPU</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">8</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">RAM</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">16 GB</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32 GB</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">NVMe SSD</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">150 GB</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">300 GB</td></tr></tbody></table>

**Overwegingen voor schijfruimte**

De benodigde vrije ruimte wordt bepaald door de gecombineerde grootte van de data-extracties (de .hyper-bestanden) die parallel op de Bridge client worden gemaakt. Dit proces is vergelijkbaar met het maken van een extract in Tableau Desktop, waarbij het extractbestand tijdelijk op de schijf moet worden opgeslagen.

Als u de benodigde schijfruimte wilt plannen, berekent u de maximale grootte van de databronnen die naar verwachting gelijktijdig worden vernieuwd. Zorg ervoor dat het systeemstation minimaal die hoeveelheid vrije ruimte heeft, plus een buffer voor de tijdelijke bestanden.

Voor Tableau Bridge onder Windows is het belangrijk om bij het plannen rekening te houden met het gebruik van tijdelijke schijfruimte. Zie de sectie [Schijfruimte plannen voor Windows](#disk-windows) hieronder.

**Virtuele omgevingen**

Alle producten van Tableau werken in gevirtualiseerde omgevingen wanneer ze zijn geconfigureerd met het juiste onderliggende Windows-besturingssysteem en voldoen aan de minimale hardwarevereisten.

- Amazon EC2
- Citrix-omgevingen (niet-streaming)
- Google Cloud Platform
- Microsoft Azure
- Microsoft Hyper-V
- Parallels
- VMware

## Linux-implementatie

Om Bridge op Linux te gebruiken, moet u een aangepaste Docker-image maken, het RPM-pakket installeren en vervolgens Bridge uitvoeren vanuit de containerimage. Het Bridge op Linux-project wordt ondersteund op Red Hat en Amazon Linux. Zie [Bridge voor Linux voor containers installeren](https://help.tableau.com/current/online/nl-nl/to_bridge_linux_install.htm) voor meer informatie.

## **Windows-implementatie**

Tableau raadt aan om de Bridge-client op een computer achter uw firewall te installeren. Voer slechts één Bridge-client per computer uit en configureer deze in de servicemodus. Voer niet meerdere clients op dezelfde computer uit. Dit omvat het aanmelden via afzonderlijke Windows-gebruikersaccounts of het gebruik van verschillende Tableau Cloud-accounts. Als u dit toch doet, raakt de client instabiel en wordt de service onverwacht beëindigd.

**Opmerking:** als meerdere clients onder verschillende Windows-gebruikersaccounts worden uitgevoerd, vermeldt Tableau Cloud elke client als een afzonderlijke client door een nummer toe te voegen aan de computernaam (zoals MYPC\_1), en kunnen beide worden weergegeven als Verbonden. Als u dit ziet, moet u zich afmelden en Bridge sluiten op alle secundaire gebruikersaccounts om conflicten met uw **Servicemodus**\-implementatie te voorkomen.

- Microsoft Windows 10 of hoger, 64-bits
- Windows Server 2016, Windows Server 2019, Windows Server 2022
    
    **Opmerking**: Windows Server 2025 wordt nog niet ondersteund. Raadpleeg het kennisartikel [Tableau Server is niet compatibel met Windows Server 2025](https://help.salesforce.com/s/articleView?id=004811287&type=1) over het product voor meer informatie.
- CPU's moeten SSE4.2- en POPCNT-instructiesets ondersteunen

Zie [Vereisten voor Windows-clients](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm#reqs) voor meer informatie.[Vereisten voor Windows-clients](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm#reqs)

### Schijfruimte plannen voor Windows

Bij het plannen van schijfruimte voor de implementatie van Tableau Bridge onder Windows is het uiterst belangrijk ervoor te zorgen dat er voldoende vrije ruimte is op het systeemstation (meestal C:), ongeacht waar de Tableau Bridge-toepassing is geïnstalleerd:

- Standaardgedrag: in tegenstelling tot Tableau Server, waarbij alle bestanden naar het gekozen installatiestation worden verplaatst, gebruikt de Tableau Bridge-client de standaard Windows-profielinstellingen van de gebruiker die het programma uitvoert.
- Gebruikslocatie: de aanzienlijke hoeveelheid schijfruimte die nodig is voor het vernieuwen van extracten wordt ingenomen door de tijdelijke bestanden (TEMP/TMP) en de map Mijn Tableau Bridge-opslagplaats.
- Afhankelijkheid van het systeemstation: tenzij de Windows-beheerder de standaardprofielinstellingen van de gebruiker expliciet heeft gewijzigd, bevinden de TEMP-directory's en gebruikersprofielen zich op het systeemstation (bijv. C:), ook al is de Bridge-client op een apart station geïnstalleerd (bijv. D:).

Controleer altijd of het systeemstation (C:) voldoende vrije schijfruimte heeft voor de tijdelijke bestanden die tijdens het maken van extracten worden gegenereerd, aangezien dit de standaardlocatie is voor de TEMP/TMP-mappen.

### Vereiste accounts voor Windows

Er zijn twee typen accounts die voor uw Bridge-implementatie zijn vereist: een Windows-serviceaccount en een Tableau Cloud\-account.

**Windows-serviceaccount**

Bridge-clients kunnen in twee modi worden uitgevoerd: de toepassingsmodus of de servicemodus. Om de client in de servicemodus te kunnen uitvoeren, is een Windows-servicesaccount met het recht 'aanmelden als gebruiker' vereist. In de servicemodus kan de client doorlopend worden uitgevoerd zonder dat er een speciaal aangemelde gebruiker nodig is. De servicemodus wordt aanbevolen ter ondersteuning van 1) databronnen of virtuele verbindingen met actieve verbindingen naar privénetwerkdata en 2) load balancing (pooling) van clients. Zie [Over de Bridge-client](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm) voor meer informatie over elke modus.

**Opmerking:** we raden aan om niet meer dan 10 clients onder één Windows-servicesaccount uit te voeren.

**Tableau Cloud\-account**

Tableau Cloud verifieert de client via de gebruiker die is aangemeld bij de client en die deze beheert. Daarom is er een Tableau Cloud\-sitebeheerdersaccount nodig om bepaalde beheertaken te kunnen uitvoeren, zoals het toevoegen of verwijderen van een client uit een pool, zowel op de client als op de Tableau Cloud\-site.

Voor het beheer van Bridge is een van de volgende siterollen vereist:

- Sitebeheerder Creator
- Sitebeheerder Explorer

De niet-beheerderssiterollen, Creator en Explorer, kunnen databronnen publiceren, data vernieuwen en Bridge gebruiken om de live en extractverbindingen tussen Tableau Cloud en privénetwerkdata mogelijk te maken. De rol Creator of Explorer en Databeheer zijn vereist om virtuele verbindingen te publiceren en data te vernieuwen met Bridge.

#### Capaciteit plannen

Omdat Bridge-clients eenvoudig kunnen worden verbonden en deze verbindingen eenvoudig kunnen worden verbroken, kunt u scripts gebruiken om de Bridge-capaciteit (dat wil zeggen het aantal actieve clientcomputers) te plannen voorafgaand aan verwachte datavernieuwings-workloads.

Als uw Bridge-clients bijvoorbeeld op virtuele computers op AWS worden uitgevoerd, kunnen de volgende AWS-bronnen nuttig zijn bij uw planning: 

- [AWS Instance Scheduler](https://docs.aws.amazon.com/solutions/latest/instance-scheduler/welcome.html)
- [Hoe stop en start ik mijn instanties met behulp van de AWS Instance Scheduler?](https://aws.amazon.com/premiumsupport/knowledge-center/stop-start-instance-scheduler/)
- [Hoe kan ik Amazon EC2-instanties met regelmatige tussenpozen stoppen en starten met behulp van Lambda?](https://aws.amazon.com/premiumsupport/knowledge-center/start-stop-lambda-cloudwatch/)

### Nieuwe Bridge-implementatie op Windows

Doe het volgende om Bridge te implementeren:

1. Meld u op elke computer met uw Windows-servicesaccount aan en installeer de nieuwste client.
2. Meld u na de installatie met uw Tableau Cloud\-sitebeheerdersreferenties bij de client aan om ervoor te zorgen dat de client [in de servicemodus wordt uitgevoerd](https://help.tableau.com/current/online/nl-nl/to_bridge_client.htm) (standaard ingeschakeld).
3. Open een browser, meld u met uw sitebeheerdersreferenties bij Tableau Cloud aan en ga naar de pagina met Bridge-instellingen om het volgende te controleren:
    
    1. [Geïnstalleerde clients zijn juist aan de site gekoppeld.](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#step-1-ensure-clients-can-connect-to-the-site)
    2. [Clients maken deel uit van de clientgroep.](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#step-2-enable-pooling)
4. [Monitor](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#monitor-data-freshness-tasks) de live query's van Bridge in de beheerweergave Verbonden Bridge-databronnen en vernieuw taken op de pagina Taken in Tableau Cloud.

## Een bestaande Bridge-implementatie upgraden

Net als bij eerdere releases zijn de verbeteringen voor ondernemingen in deze release ontworpen als aanvulling op uw bestaande Bridge-implementatie. Net als bij andere implementaties raden wij de onderstaande stappen aan.

**Opmerkingen:** 

- Sites met standaardpools kunnen niet worden geconfigureerd voor toegang tot een specifiek privénetwerk. Om de toegangsmogelijkheden van deze pool te beperken en geavanceerdere planningsmogelijkheden mogelijk te maken, raden wij u aan nieuwe pools te maken en deze toe te wijzen aan specifieke domeinen. Zie [Stap 2: Een pool configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#step2) voor meer informatie.
- Omdat Bridge-pools worden toegewezen aan specifieke domeinen en data van deze domeinen vernieuwen, raden we ten zeerste aan om extractdatabronnen die verbindingen met meerdere domeinen bevatten, op een van de volgende manieren bij te werken:
    
    - Consolideer onderliggende datalocaties, zodat de verbindingen zich in hetzelfde domein bevinden
    - Wijzig het verbindingstype van elke verbinding om livequery's te gebruiken
    - Converteer elke verbinding naar een databron
    - Configureer routeringsregels op projectniveau om verkeer over domeinen te leiden. Zie [Routeringsregels beheren](https://help.tableau.com/current/online/nl-nl/routing_rules.htm) voor meer informatie.
- Bij gebruik van 1) Tableau Desktop op een Mac, 2) het publiceren van een op bestanden gebaseerde databron vanaf een Windows-netwerkbestandsshare en 3) het vervolgens configureren van een Bridge-planning, zullen de vernieuwingen mislukken. Als deze op bestanden gebaseerde databron een bedrijfskritische bron is voor uw organisatie, kunt u overwegen om in plaats daarvan een verouderde Bridge-planning te configureren. Zie [Een verouderde Bridge-planning instellen](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm#Set) voor meer informatie.
- Bestaande databronnen, waaronder alle op bestanden gebaseerde databronnen die al zijn geconfigureerd met verouderde Bridge-planningen en die aan specifieke clients zijn gekoppeld, blijven zoals verwacht werken. **Belangrijk:** ondersteuning voor verouderde Bridge-schema's wordt verwijderd in versie 2025.2. Voor een soepele overgang raden we u aan Bridge-vernieuwingsschema's te gebruiken. Zie [Migreren van oudere Bridge-planningen naar Bridge-vernieuwingsplanningen](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm#migrate) voor meer informatie.

### Upgrade-stappen

1. Voeg nieuwe clients toe.
2. Maak nieuwe pools, wijs domeinen toe aan een pool en wijs versieclients toe aan pools.
    
    Volg de procedures die beschreven staan in [Stap 2: Een pool configureren](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#step2), [Stap 3: Routeringsregels configureren voor uw pools](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#step3) en [Stap 4: Clients toevoegen aan een pool](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#step4).
3. Als u gebruikmaakt van verouderde Bridge-planningen, vraagt de eigenaren van databronnen dan om de (verouderde) planningen te converteren. Zie [Migreren van oudere Bridge naar Bridge-vernieuwingsplanningen](https://help.tableau.com/current/online/nl-nl/to_sync_schedule.htm#migrate-from-bridge-legacy-to-online-schedules).
    
    > [!IMPORTANT]
    > 
    > **Belangrijk:** wij adviseren eigenaren van databronnen om het proces te beginnen met het converteren van vernieuwingsschema's om databronnen te extraheren die het minst kritisch zijn voor de dagelijkse bedrijfsvoering. Dit komt doordat bij het converteren van oudere Bridge- naar Bridge-vernieuwingsplanningen de bestaande vernieuwingsplanningen direct worden verwijderd.
4. Voer een upgrade van bestaande clients uit. Zie [Bridge installeren](https://help.tableau.com/current/online/nl-nl/to_bridge_install.htm#upgrade) voor meer informatie.
5. Voeg bestaande clients toe aan een pool.

Zorg er na de upgrade voor dat de geüpgrade clients als Windows-service worden uitgevoerd. Voeg deze clients vervolgens toe aan de pool. Zie [Stap 4: Clients toevoegen aan een pool](https://help.tableau.com/current/online/nl-nl/to_enable_bridge_live_connections.htm#step4) voor meer informatie.

## Andere artikelen in deze sectie