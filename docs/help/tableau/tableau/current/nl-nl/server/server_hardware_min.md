---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 175ffa76f21a01a444481d3189bcb78f12b37b479d80b17a6dea86b43fa0ce20
title: Minimale hardwarevereisten en aanbevelingen voor Tableau Server
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/server_hardware_min.md
canonical_url: https://help.tableau.com/current/server/nl-nl/server_hardware_min.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b16945cfcd15b11909f6c2e909c2ef8ce88d5f74bdad08a8a81ff2ebb690918f
description: Minimum hardware requirements and recommendations for Tableau Server.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Minimale hardwarevereisten en aanbevelingen voor Tableau Server

De volgende minimale hardwarevereisten en aanbevelingen zijn van toepassing op alle computers waarop Tableau Server wordt uitgevoerd, inclusief fysieke hardware en virtuele machines (VM's):

- **Minimale vereisten voor installatie** geven de minimale hardware weer die uw computer moet hebben om Tableau Server te kunnen installeren. Wij raden u af om Tableau Server uit te voeren op servers met deze waarden, zelfs als u alleen maar aan het testen bent. Afhankelijk van de functies waarvoor u een licentie hebt en die u gebruikt, kunt u slechte prestaties en een onrealistische ervaring ervaren. In bepaalde gevallen start Tableau Server mogelijk niet zonder minimaal 20 GB geheugen.
    
    Voor prototyping en Proof of Concept (PoC)-tests raden wij u aan Tableau Cloud te gebruiken. Zo krijgt u de kans om Tableau Server op hardware van het juiste formaat te ervaren.
- **Minimale aanbevelingen voor productie** gaan verder dan de minimale installatievereisten en vertegenwoordigen de minimale hardwareconfiguratie die u zou moeten gebruiken voor installatie op de meeste productieknooppunten. Als uw computer wel aan de minimale installatievereisten voldoet, maar niet aan deze aanbevelingen, dan waarschuwt het installatieprogramma u. U kunt de installatie echter wel voortzetten. Voor bepaalde knooppunten die zijn toegewezen aan specifieke taken en processen, zoals Backgrounder of Prep, kunt u mogelijk servers gebruiken die niet aan deze minimale aanbeveling voldoen.
    
    De hier vermelde minimale aanbevelingen zijn bedoeld als algemene leidraad. De aanbevelingen voor uw omgeving kunnen echter variëren. Zie de [sectie met hardwareaanbevelingen](https://help.tableau.com/current/server/nl-nl/server_baseline_config.htm#hardware-recommendations) van het onderwerp [Aanbevolen baselineconfiguraties](https://help.tableau.com/current/server/nl-nl/server_baseline_config.htm).

Daarnaast mag Tableau Server niet worden geïnstalleerd op een fysieke computer of op een VM-instantie waarop ook resource-intensieve toepassingen worden uitgevoerd, zoals databases of toepassingsservers, of op een VM-instantie die gedeelde resources gebruikt.

**Opmerking**: Als u Tableau Server installeert op een computer die aan de minimumvereisten voldoet, maar niet over minimaal 8 kernen en 16 GB systeemgeheugen beschikt, wordt het standaardaantal geïnstalleerde processen standaard teruggebracht tot één per proces. Zie [Limieten voor serverprocessen](https://help.tableau.com/current/server/nl-nl/distrib_process.htm) voor meer informatie over processen

Zoekt u naar Tableau Server op Linux? Zie [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server_hardware_min.htm "Opent een onderwerp in een nieuw browsertabblad").

## Minimale installatiehardwarevereisten

Wij raden ten zeerste aan om Proof of Concept (PoC)-tests of prototyping uit te voeren met Tableau Cloud. Hiermee bent u ervan verzekerd dat u op systemen met geschikte resources draait.

De computer waarop u Tableau Server installeert of upgradet, moet voldoen aan de minimale hardware-installatievereisten. Als het installatieprogramma vaststelt dat uw computer niet aan de volgende vereisten voldoet, kunt u Tableau Server niet installeren. Het voldoen aan deze vereisten garandeert u geen goede ervaring bij het testen van Tableau Server.

Zie [Computerhardware bepalen](#Determin) voor meer informatie over hoe het installatieprogramma de hardware bepaalt.

**Minimale hardwarevereisten**

Deze minimale vereisten gelden voor de installatie van Tableau Server. Ze garanderen niet dat het testen of gebruiken succesvol zal zijn. Zie [Aanbevelingen voor minimale productiehardware](#MinRecs) voor minimale aanbevelingen voor productie.

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 8%;"><col style="width: 10%;"><col style="width: 6%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><em>Processor</em></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Vrije schijfruimte</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><ul><li>64-bits (x64-chipsets)</li><li>Moet SSE4.2- en POPCNT-instructiesets ondersteunen</li><li>ARM-gebaseerde processors worden niet ondersteund</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>4 kernen (8 vCPU's)</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Versie 2022.3 en hoger:</p><ul><li>64 GB - initieel knooppunt</li><li>16 GB - extra knooppunten</li></ul><p>Versie 2022.1 en eerder:</p><ul><li>16 GB - alle knooppunten</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>15 GB</p></td></tr></tbody></table>

- De vrije schijfruimte wordt berekend nadat het Tableau Server-installatieprogramma is uitgepakt. Het installatieprogramma gebruikt ongeveer 1 GB aan ruimte. Mogelijk moet u extra schijfruimte toewijzen, afhankelijk van verschillende factoren, bijvoorbeeld of u extracten wilt gebruiken.
- Het aantal kernen is gebaseerd op 'fysieke' kernen. Fysieke kernen kunnen daadwerkelijke serverhardware of kernen op een virtuele machine (VM) vertegenwoordigen. Bij het tellen van kernen wordt hyperthreading genegeerd.

## Aanbevelingen voor minimale productiehardware

Voor productiedoeleinden moeten de computers waarop u Tableau Server installeert of upgradet in de meeste gevallen voldoen aan de minimale hardwareaanbevelingen of deze overtreffen. Deze aanbevelingen zijn algemeen. De daadwerkelijke systeembehoeften voor Tableau Server-installaties kunnen variëren op basis van veel factoren, waaronder het aantal gebruikers, het aantal en de grootte van extracten en de functies waarvoor u een licentie hebt. Als het installatieprogramma vaststelt dat uw computer niet aan de volgende aanbevelingen voldoet, krijgt u een waarschuwing. U kunt echter doorgaan met het installatieproces. Zie de [Hardware-aanbevelingen voor productie-installaties](https://help.tableau.com/current/server/nl-nl/server_baseline_config.htm#Hardware) voor meer informatie.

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

Zie [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](#) voor de volledige lijst met aanbevelingen en de minimumvereisten. Zie [Hardware-aanbevelingen voor productie-installaties](https://help.tableau.com/current/server/nl-nl/server_baseline_config.htm#Hardware) voor hardwarespecificaties die Tableau intern gebruikt voor het testen van schaalbaarheid.

Zie het volgende voor hardwareaanbevelingen voor Tableau Server in de cloud:

- [Een AWS-instantietype en -formaat selecteren](https://help.tableau.com/current/server/nl-nl/ts_aws_virtual_machine_selection.htm)
- [Een virtuele machine voor Google Compute Engine selecteren: type en grootte](https://help.tableau.com/current/server/nl-nl/ts_gcp_virtual_machine_selection.htm)
- [Een Microsoft Azure Virtual Machine-type en -formaat selecteren](https://help.tableau.com/current/server/nl-nl/ts_azure_virtual_machine_selection.htm)

## Computerhardware bepalen

Om te bepalen hoeveel fysieke kernen een computer heeft, voert het installatieprogramma van Tableau Server query's uit op het besturingssysteem. Om hardware-informatie te bekijken die het installatieprogramma op uw computer heeft gedetecteerd, opent u het `app-install.log`\-bestand in de volgende map op de computer waarop u Tableau Server installeert:

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\app-install.log

Zoek in het `app-install.log`\-bestand naar regels die lijken op de volgende. Deze regels bevatten informatie over de fysieke kernen die het installatieprogramma heeft gedetecteerd en die het heeft gebruikt om het aantal kernen te bepalen dat wordt gebruikt voor licentieverlening, evenals de hoeveelheid systeemgeheugen die is gedetecteerd.

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System processor count = 8

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System memory = 64383MB

### Het aantal kernen op uw computer handmatig bepalen

**Opmerking:** Deze procedure vervangt een ouder proces voor het bepalen van het aantal kernen met behulp van WMIC dat door Microsoft buiten gebruik is gesteld.

U kunt PowerShell gebruiken om handmatig te bepalen hoeveel fysieke kernen uw server heeft. Dit is handig als u niet weet of uw computer voldoet aan de minimale hardwarevereisten voor de installatie van Tableau Server.

1. Open PowerShell.
2. Voer de volgende opdracht in, waarin zowel de logische processors als de fysieke kernen worden vermeld:
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![In een opdrachtpromptvenster worden de apparaat-ID en het aantal kernen van de CPU van een computer weergegeven.](/tableau/current/nl-nl/server/nl-nl/Img/server_hardware_cores-powershell.jpg)
    
    In het bovenstaande voorbeeld heeft de server in totaal 18 fysieke kernen, wat resulteert in 36 logische kernen.