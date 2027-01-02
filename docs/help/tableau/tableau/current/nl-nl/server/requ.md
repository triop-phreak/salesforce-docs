---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32869f42540ed054ab6bc85b59a7a4acba9af5b52d160cbee31374effca549b8
title: Voor de installatie...
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/requ.md
canonical_url: https://help.tableau.com/current/server/nl-nl/requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 248c44229caeb844a2adfbd2689b13dadaa6a49fc6113a021e9ec61259dfaa17
description: Understand requirements and recommendations before installing Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Voor de installatie...

**Opmerking:** Aanvullende informatie over de technische specificaties voor Tableau Server vindt u op de [website](https://www.tableau.com/nl-nl/products/techspecs#server "Technische specificaties van Tableau Server") van Tableau.

In dit onderwerp worden de vereisten en aanbevelingen besproken waarmee u rekening moet houden voordat u Tableau Server in een productieomgeving installeert.

- Als u Tableau Server in uw organisatie wilt implementeren maar hier nog niet bekend mee bent, raden wij u aan Tableau Server eerst als één server in een testomgeving te implementeren. De eenvoudigste manier om een installatie op één server uit te voeren, is door de stappen in [Snelstartinstallatie](https://help.tableau.com/current/server/nl-nl/jumpstart.htm) te volgen.
- Als u Tableau Server in een gedistribueerd cluster implementeert, raadpleeg dan de [Gedistribueerde vereisten](https://help.tableau.com/current/server/nl-nl/distrib_requ.htm) naast de eisen en aanbevelingen die in dit onderwerp worden beschreven.

## Uw serverimplementatieplan valideren

Voordat u besluit een nieuwe Tableau Server-implementatie in uw organisatie te installeren, moet u uw opties zorgvuldig evalueren. Voor de meeste organisaties, biedt Tableau Cloud een betrouwbaardere, beter presterende en kosteneffectievere analyseoplossing vergeleken met zelf gehoste Tableau Server. Raadpleeg de blogpost [Moet ik mijn Analytics naar de cloud verplaatsen?](https://www.tableau.com/nl-nl/blog/should-i-move-my-analytics-cloud) voor informatie over hoe haalbaar Tableau Cloud voor uw organisatie is.

Gebruikt u Tableau Server al en wilt u migreren naar Tableau Cloud? Raadpleeg [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm).

## Hardware-aanbevelingen voor productie-installaties

De volgende lijst beschrijft de _minimale_ hardware-aanbevelingen voor een productieve installatie met één knooppunt van Tableau Server:

**Belangrijk:** Bij deze aanbevelingen gaat om minimumwaarden. Mogelijk weerspiegelen ze niet de vereisten voor uw installatie en organisatie. Er zijn bijvoorbeeld een aantal factoren die van invloed kunnen zijn op de vereisten voor schijfruimte, waaronder of u wel of niet extracten, flows en het aantal werkmappen naar Tableau Server publiceert. Zie [Vereisten voor schijfruimte](https://help.tableau.com/current/server/nl-nl/requ_diskspace.htm) voor meer informatie over wat van invloed kan zijn op de vereisten voor vrije schijfruimte.

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Installatietype</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processor</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Vrije schijfruimte</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Enkel knooppunt</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64-bits (x86_64-chipsets)</li><li>Moet SSE4.2- en POPCNT-instructiesets ondersteunen</li><li>ARM-gebaseerde processors worden niet ondersteund</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 kernen (16 vCPU's), 2,0 GHz of hoger</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Versie 2022.3 en hoger:</p><ul><li>128 GB</li></ul><p>Versie 2021.4.0 tot versie 2022.1.x:</p><ul><li>64 GB</li></ul><p>Versie 2021.3.x en eerder:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Als u Tableau Prep Conductor toevoegt aan uw Tableau Server-installatie, raden wij u aan een tweede knooppunt toe te voegen en deze te gebruiken voor het uitvoeren van Tableau Server Prep Conductor. Dit knooppunt moet minimaal 4 kernen (8 vCPU's) en 16 GB RAM hebben.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Aanbevolen wisselgeheugen: standaard Windows-instelling voor paginabestanden. </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Implementaties met meerdere knooppunten en bedrijfsimplementaties</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Neem contact op met Tableau voor technische begeleiding.</p><p>Knooppunten moeten voldoen aan de minimale hardwareaanbevelingen of deze overtreffen, behalve:</p><ul><li><p>Specifieke Backgrounder-knooppunten die maximaal twee Backgrounder-instanties uitvoeren, waarbij 4 kernen acceptabel kunnen zijn.</p></li><li><p>Specifiek knooppunt voor Tableau Prep Conductor: minimaal 4 kernen (8 vCPU's) en 16 GB RAM.</p></li><li><p>Specifiek knooppunt voor onafhankelijke gateway: minimaal 2 kernen (4 vCPU's), 8 GB RAM en 100 GB vrije schijfruimte.</p></li></ul></td></tr></tbody></table>

**Belangrijk:** De schijfruimtevereiste kan pas worden gecontroleerd nadat u TSM hebt geïnitialiseerd.

- De vrije schijfruimte wordt berekend nadat het Tableau Server-installatieprogramma is uitgepakt. Het installatieprogramma gebruikt ongeveer 1 GB aan ruimte. Mogelijk moet u extra schijfruimte toewijzen, afhankelijk van verschillende factoren, bijvoorbeeld of u extracten wilt gebruiken.
- **Vereisten voor netwerkopslagruimte voor extern bestandsarchief:** Als u van plan bent om [Tableau Server met extern bestandsarchief](https://help.tableau.com/current/server/nl-nl/server_external_filestore_storage.htm) te configureren, moet u een schatting maken van de hoeveelheid opslagruimte die u aan uw netwerkopslag moet toewijzen.
    
    De opslagruimte schatten: U moet rekening houden met de hoeveelheid opslagruimte die nodig is voor het publiceren en vernieuwen van extracten. Bovendien moet u ook rekening houden met de grootte van de back-up van de opslagplaats, tenzij u specifiek kiest voor de optie om de back-up van uw opslagplaats afzonderlijk uit te voeren, zoals beschreven in het onderwerp [Optie 2: Een afzonderlijke back-up van de opslagplaats maken](https://help.tableau.com/current/server/nl-nl/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extracten:
        - Bedenk hoeveel extracten naar Tableau Server worden gepubliceerd en hoe groot de extracten zullen zijn. Test uw behoeften door verschillende extracten naar Tableau Server te publiceren en vervolgens de gebruikte schijfruimte te controleren. Met deze hoeveelheid schijfruimte kunt u berekenen hoeveel extracten er in de loop van de tijd naar Tableau Server worden gepubliceerd en hoe groot elk bestaand extract wordt.
        - Houd rekening met de ruimte die de temp-directory nodig heeft tijdens een extractvernieuwing. De temp-directory, waarin een extract wordt opgeslagen tijdens een vernieuwing, kan tot drie keer de uiteindelijke bestandsgrootte van het extract in beslag nemen.
    - Back-up maken van de opslagplaats:
        - Om een schatting te krijgen van de data in de opslagplaats, controleert u de grootte van de directory `<data directory>/pgsql/data/base`.
        - Om het exacte formaat van de data in de opslagplaats te verkrijgen, opent u het back-upbestand en gebruikt u het formaat van het bestand `workgroup.pg_dump`.
- Het aantal kernen is gebaseerd op 'fysieke' kernen. Fysieke kernen kunnen daadwerkelijke serverhardware of kernen op een virtuele machine (VM) vertegenwoordigen. Bij het tellen van kernen wordt hyperthreading genegeerd.
- Het getoonde RAM-geheugen is het aanbevolen minimum voor een installatie met één knooppunt. Uw installatie functioneert mogelijk beter met meer RAM, afhankelijk van bijvoorbeeld de activiteit, het aantal gebruikers en de achtergrondtaken.

Zie [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server/nl-nl/server_hardware_min.htm) voor de volledige lijst met aanbevelingen en de minimumvereisten. Zie [Hardware-aanbevelingen voor productie-installaties](https://help.tableau.com/current/server/nl-nl/server_baseline_config.htm#Hardware) voor hardwarespecificaties die Tableau intern gebruikt voor het testen van schaalbaarheid.

De vCPU van openbare cloudimplementaties op Amazon Web Services en Google Cloud Platform is feitelijk een CPU-hyperthread en geen volledige CPU-kern. Bij het bepalen van de omvang van cloudinstanties hebt u twee keer zoveel vCPU's nodig als de opgegeven CPU-kernvereisten voor Tableau Server (8 vCPU's vereist voor een minimale proefinstallatie, 16 vCPU's wordt aanbevolen voor een installatie met één knooppunt).

## Vereisten voor besturingssysteem

De volgende Microsoft Windows Server-besturingssystemen (64-bit) worden ondersteund

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Opmerking:</strong>&nbsp;Windows Server 2022 wordt <em>niet </em>ondersteund in versies vóór 2023.3.1. Vanaf april 2023 blokkeren installatieprogramma's voor alle versies van Tableau Server in Windows vóór 2023.3.1 de installatie op Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr></tbody></table>

Alle knooppunten in een cluster met meerdere knooppunten moeten hetzelfde type besturingssysteem en dezelfde hoofdversie van dat besturingssysteem hebben. Bijvoorbeeld: Windows Server 2022 op alle knooppunten.

U kunt geen Tableau Server-instantie met meerdere knooppunten installeren op een combinatie van Linux- en Windows-knooppunten.

## Installatiedirectory

Tableau Server wordt standaard op de systeemdrive geïnstalleerd. Windows is ook op de systeemdrive geïnstalleerd. In de meeste gevallen is de systeemdrive de C-drive. In dit geval wordt Tableau Server in de volgende directory's geïnstalleerd:

- `C:\Program Files\Tableau\Tableau Server\packages`
- `C:\ProgramData\Tableau\Tableau Server`

Geef geen symbolische link of de locatie van de datadirectory op een NFS-volume (Network File System) op.

### Afwijkende installatielocaties

In plaats van het programma op de systeemdrive te installeren, installeren sommige organisaties het op een aparte drive. Tijdens het installeren (of bij automatische installatie) kunt u een andere installatielocatie opgeven. Als u tijdens de installatie een ander installatiestation of een andere maplocatie selecteert, wordt de datadirectory voor Tableau Server in hetzelfde pad geïnstalleerd. Dit betekent dat het standaardpad `` `C:\ProgramData\Tableau\Tableau Server` `` niet wordt aangemaakt, als u op Tableau afwijkende locatie installeert.

Wanneer u het programma op een afwijkende locatie installeert, moet u rekening houden met het volgende:

- Mogelijk moet u de machtigingen voor het Uitvoeren als-serviceaccount handmatig configureren. Als u het vooraf gedefinieerde lokale account, NetworkServices, niet als Uitvoeren als-serviceaccount gebruikt, moet u machtigingen instellen voor het account dat u wel gaat gebruiken. U moet deze machtigingen instellen nadat u Tableau Server hebt geïnstalleerd. Zie [Mapmachtigingen verifiëren](https://help.tableau.com/current/server/nl-nl/runas_confirm_read_ex.htm).
- Logboekbestanden worden in `<installation path or drive>\data\tabsvc\logs` opgeslagen. Het pad `` `C:\ProgramData\Tableau\Tableau Server`\data\tabsvc\logs `` wordt bij een standaardinstallatie geconverteerd naar `<installation path or drive>\data\tabsvc\logs`.
- Mogelijk moet u dezelfde locatie opgeven wanneer u een naar een nieuwere versie van Tableau Server upgradet. Zie [Overzicht Tableau Server-upgrade](https://help.tableau.com/current/server/nl-nl/upgrade.htm) voor meer informatie over upgrades.
    
    **Opmerking:** Als u Tableau Server op een virtuele machine uitvoert, lokaal of in de cloud, moet u rekening houden met mogelijke complicaties met betrekking tot licenties. Het maakt hierbij niet uit of u Tableau Server als standalone of in een cluster uitvoert. Als u Tableau Server alleen op de VM wilt upgraden, hoeft u geen extra actie te ondernemen met betrekking tot licenties. Als u van plan bent de VM te klonen om een nieuwe productie- of testomgeving te maken om te upgraden, moet u alle Tableau Server-licenties deactiveren voordat u gaat klonen. Als u dit niet doet, zit de nieuwe VM-omgeving uiteindelijk met een niet-vertrouwde licentie en mislukken alle pogingen om te upgraden.
    
    Om een VM te klonen, moet u ervoor zorgen dat de Tableau Server geen licentie heeft (alle licenties zijn gedeactiveerd). Nadat u de virtuele machine hebt gekloond, activeert u de Tableau-licentie op de gekloonde virtuele machine en gaat u verder met de upgrade.
- Bij het installeren van een instantie met meerdere knooppunten van Tableau Server moet de installatielocatie (pad) op elk knooppunt hetzelfde zijn.

## Tableau Prep Conductor

Tableau Prep Conductor is een van de processen op Tableau Server. Er wordt een flow uitgevoerd, de verbindingsreferenties worden gecontroleerd en er worden meldingen verzonden als een flow mislukt. Tableau Prep Conductor maakt gebruik van de plannings- en trackingfunctionaliteit van Tableau Server, zodat u actieve flows kunt automatiseren om de flowuitvoer bij te werken in plaats van dat u zich bij Tableau Prep Builder moet aanmelden om handmatig afzonderlijke flows uit te voeren terwijl uw gegevens veranderen.

Tableau Prep Conductor wordt apart gelicentieerd en is verkrijgbaar via de licentie Databeheer. Zie [Licentie voor Databeheer](https://help.tableau.com/current/server/nl-nl/dm_license.htm) voor meer informatie over Tableau Prep Conductor-licentieverlening.

Wij raden u aan Tableau Prep Conductor op een toegewijd knooppunt in te schakelen. Voor meer informatie:

- Zie [Stap 1 (nieuwe installatie): Tableau Server installeren met Tableau Prep Conductor](https://help.tableau.com/current/server/nl-nl/prep_conductor_new_install.htm) als u een nieuwe Tableau Server installeert.
- Zie [Stap 1 (bestaande installatie): Tableau Prep Conductor inschakelen](https://help.tableau.com/current/server/nl-nl/prep_conductor_add_to_existing_install.htm) als u Tableau Prep Conductor toevoegt aan een bestaande installatie van Tableau Server.

## Aanvullende vereisten

Zorg ervoor dat uw omgeving ook aan de volgende aanvullende vereisten voldoet:

**Hostnaam**

- Tableau Server moet de hostnaam kunnen omzetten in een IP-adres, hetzij via de domeinnaamserver (DNS) of via een lokaal hostbestand op de computer waarop Tableau Server draait. Standaard worden hostbestanden op `\Windows\System32\Drivers\etc\hosts` opgeslagen.
- De hostnaam van de server mag niet worden gewijzigd nadat u Tableau Services Manager tijdens het installatieproces hebt gestart. Dit kan bijvoorbeeld gebeuren als u het cloud-init-pakket gebruikt om een virtuele machine te initialiseren en u Tableau Server op die virtuele machine installeert.
- Hostnamen die underscores (\_) bevatten, worden niet ondersteund door Tableau Server.

**DNS-responsiviteit**

Domeinnaamservers die zijn geconfigureerd voor Tableau Server-knooppunten moeten snel en betrouwbaar reageren op zoekopdrachten voor zowel A- als AAAA-records voor hostnamen die worden gebruikt tijdens runtimeresolutie. Dit betekent ook het tijdig retourneren van negatieve reacties (bijvoorbeeld NXDOMAIN) wanneer een hostnaam niet is geregistreerd. Trage DNS-reacties of time-outs kunnen tot verbindings- en queryvertraging leiden.

**Statisch IP-adres**

De computer waarop u Tableau Server installeert, moet een statisch IPv4- of IPv6-adres hebben.

Als zowel IPv4 als IPv6 zijn ingeschakeld of als er meerdere netwerkkaarten (NIC's) worden gebruikt, kan er onverwacht gedrag optreden. Zie het volgende voor meer informatie:

- **Voor Tableau Server-implementaties die op Windows Server 2019 worden uitgevoerd:** wijzigingen in het IPv6-configuratiegedrag van Windows Server 2019 kunnen ertoe leiden dat IPv6 voorrang krijgt boven IPv4. Zie het artikel [Tableau Server IP's gewijzigd en niet alle TSM-services worden correct uitgevoerd](https://help.salesforce.com/s/articleView?id=001474911&type=1) (in het Engels) in de Tableau-knowledge base om de IPv6-voorrang te verifiëren en werk uw computerinstellingen bij.
- **Wanneer er meerdere NIC's worden gebruikt:** zie [Problemen met inconsistente processtatus oplossen](https://help.tableau.com/current/server/nl-nl/trouble_inconsistent_process_status.htm) voor de beste practices bij implementaties waarbij meerdere NIC's worden gebruikt.

**Databasestuurprogramma's**

Om verbinding te maken met specifieke databronnen, moet op de computer waarop u Tableau Server installeert de juiste databasestuurprogramma's geïnstalleerd zijn. Zie [Databasestuurprogramma's](https://help.tableau.com/current/server/nl-nl/dbdriver.htm) voor meer informatie.

**Beschikbare poorten**

TSM en Tableau Server hebben allebei een beschikbare TCP-poort nodig, zodat u ze kunt openen. TSM gebruikt standaard poort 8850 en de Tableau Server Gateway-service gebruikt standaard poort 80. Wij raden u ten zeerste aan om ervoor te zorgen dat zowel poort 8850 als poort 80 niet in gebruik zijn op uw systeem voordat u Tableau Server installeert. Als deze poorten niet beschikbaar zijn, worden de TSM- en gatewaypoorten mogelijk dynamisch opnieuw toegewezen aan andere poortnummers. Er is momenteel geen interface om te zien welke poorten dat zijn.

Als u Tableau Server installeert op een computer waarop ook IIS draait (geen aanbevolen implementatie), moet u het gatewaypoortnummer van Tableau wijzigen om conflicten met IIS te voorkomen. U kunt tijdens het installatieproces een ander gatewaypoortnummer opgeven.

Zie [Tableau Services Manager-poorten](https://help.tableau.com/current/server/nl-nl/ports.htm).

**Lokale firewall configureren**

Als u een firewall gebruikt op de computer waarop u Tableau Server installeert, moet u de volgende standaardpoorten openen voor Tableau Server-verkeer. Alle poortnummers, behalve 443, kunnen worden gewijzigd.

<table class="simple-table" style=""><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 50%;"><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Poort</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">TCP/UDP</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Gebruikt door&nbsp;...</th><th colspan="2" class="TableStyle-Basic-Border-HeadD-Column1-Header1">TYPE INSTALLATIE</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">Alle</th><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadD-Column1-Header1"><p>Gedistribueerd/hoge beschikbaarheid</p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">80</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Gateway</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">443</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SSL Wanneer Tableau Server is geconfigureerd voor SSL, stuurt de toepassingsserver verzoeken door naar deze poort. Wijzig deze poort niet.</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8850</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Services Manager</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8060</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PostgreSQL-database</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8061</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">PostgreSQL-back-upverificatiepoort</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><strong>X</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8000-9000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bereik van poorten die standaard zijn gereserveerd voor dynamische toewijzing van Tableau-processen</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><b>X</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27000-27009</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bereik van poorten die door Tableau Server worden gebruikt voor licentieservice. Dit bereik moet open zijn op het knooppunt waarop de licentieservice wordt uitgevoerd en toegankelijk zijn vanaf andere knooppunten. Standaard wordt op het eerste knooppunt de licentieservice uitgevoerd.</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;">&nbsp;</td></tr></tbody></table>

Zie [Tableau Services Manager-poorten](https://help.tableau.com/current/server/nl-nl/ports.htm)

Raadpleeg de productdocumentatie van Microsoft voor informatie over het configureren van de lokale Windows-firewall.

**Lokale beheerder**

Het account dat u gebruikt om de configuratie uit te voeren, moet lid zijn van de lokale beheerdersgroep op de Windows-computer waarop Tableau Server is geïnstalleerd.

Standaard moet u ook een account met lokale beheerdersrechten gebruiken om de web-UI en CLI-tools van Tableau Services Manager (TSM) uit te voeren. Nadat u Tableau Server hebt geïnstalleerd, kunt u echter een Windows-groep opgeven voor TSM-beheer. Zie [Een aangepaste TSM-beheergroep configureren](https://help.tableau.com/current/server/nl-nl/security_tsm_admin_group.htm).

Gebruik TSM om de Tableau Server-componenten te configureren die afhankelijk zijn van toegang op besturingssysteemniveau, zoals processen, authenticatie, logbestanden, licenties en meldingen. Zie [TSM Authentication](https://help.tableau.com/current/server/nl-nl/tsm_overview.htm#Authenti).

Tableau-specifiek beheer, zoals het importeren van gebruikers, het maken van sites, webauthoring etc. wordt uitgevoerd door Tableau Server-beheerders. U kunt deze beheerdersaccounts configureren door rollen toe te wijzen aan gebruikers nadat u het programma hebt geïnstalleerd. Het eerste Tableau Server-beheerdersaccount wordt gemaakt als onderdeel van het installatieproces. Zie [Een beheerdersaccount toevoegen](https://help.tableau.com/current/server/nl-nl/startup.htm).

**Uitvoeren als-serviceaccount**

Een Uitvoeren als-serviceaccount voor de Tableau Server-service die moet worden uitgevoerd, is handig als u NT-verificatie met databronnen gebruikt of als u van plan bent om een SQL Server-nabootsing uit te voeren. Zie [Uitvoeren als service-account](https://help.tableau.com/current/server/nl-nl/runas.htm) en [SQL Server-imitatie](https://help.tableau.com/current/server/nl-nl/impers.htm) voor meer informatie.

In sommige organisaties worden Groepsbeleid of andere oplossingen voor systeembeheer gebruikt om machtigingen en accounts op toepassingsservers te standaardiseren. Als uw organisatie een dergelijke oplossing gebruikt, moet u het systeem zodanig configureren dat het de mapmachtigingen ondersteunt die vereist zijn voor het ‘Uitvoeren als service’-account. Zie [Mapmachtigingen verifiëren](https://help.tableau.com/current/server/nl-nl/runas_confirm_read_ex.htm).

**Antivirussoftware**

Antivirussoftware die directory's scant die door Tableau Server worden gebruikt, kan de installatie en het gebruik van Tableau Server verstoren. In sommige gevallen kan dit leiden tot installatiefouten, problemen bij het opstarten van Tableau Server of gevolgen voor de prestaties. Als u van plan bent om antivirussoftware te gebruiken op de computer waarop Tableau Server draait, volg dan de aanbevelingen in de [Knowledgebase](http://kb.tableau.com/articles/howto/improving-performance-by-using-antivirus-exclusions?lang=nl-nl).

_Ga door naar de volgende stap: [Tableau Server installeren en configureren](https://help.tableau.com/current/server/nl-nl/install_config_top.htm)._