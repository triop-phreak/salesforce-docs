---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ffac81c8fbeff4c7d6e2c80f560dd2849e19218fb2fb6432fcd3a961adfc5aa
title: Server-upgrade - Minimale hardware-aanbevelingen
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a7640b4108d9c32f6d596664444055cd290955d30fc5cd1a6da03fd2e0e7b12
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[Doorgaan naar hoofdinhoud](#main-content)

# Server-upgrade - Minimale hardware-aanbevelingen

Voor productiegebruik moet de computer waarop u de upgrade van Tableau Server uitvoert, voldoen aan de minimale hardware-aanbevelingen of deze overtreffen. Deze aanbevelingen zijn algemeen. De werkelijke systeembehoeften voor Tableau Server-installaties kunnen variëren op basis van veel factoren, waaronder het aantal gebruikers en het aantal en de grootte van de extracten. Als het installatieprogramma vaststelt dat uw computer niet aan de volgende aanbevelingen voldoet, krijgt u een waarschuwing. U kunt echter doorgaan met het installatieproces. De hier vermelde minimale aanbevelingen zijn bedoeld als algemene leidraad. De aanbevelingen voor uw omgeving kunnen echter variëren. Zie de [sectie met hardwareaanbevelingen](https://help.tableau.com/current/server/nl-nl/server_baseline_config.htm#hardware-recommendations) van het onderwerp [Aanbevolen baselineconfiguraties](https://help.tableau.com/current/server/nl-nl/server_baseline_config.htm).

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Installatietype</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Processor</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>Vrije schijfruimte</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>Enkel knooppunt</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64-bits (x86_64-chipsets)</li><li>Moet SSE4.2- en POPCNT-instructiesets ondersteunen</li><li>ARM-gebaseerde processors worden niet ondersteund</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 kernen (16 vCPU's), 2,0 GHz of hoger</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Versie 2022.3 en hoger:</p><ul><li>128 GB</li></ul><p>Versie 2021.4.0 tot versie 2022.1.x:</p><ul><li>64 GB</li></ul><p>Versie 2021.3.x en eerder:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Als u Tableau Prep Conductor toevoegt aan uw Tableau Server-installatie, raden wij u aan een tweede knooppunt toe te voegen en deze te gebruiken voor het uitvoeren van Tableau Server Prep Conductor. Dit knooppunt moet minimaal 4 kernen (8 vCPU's) en 16 GB RAM hebben.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">Aanbevolen wisselgeheugen:  Wat maar groter is: de vierkantswortel van het systeem-RAM of 8 GB.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>Implementaties met meerdere knooppunten en bedrijfsimplementaties</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">Neem contact op met Tableau voor technische begeleiding.</p><p>Knooppunten moeten voldoen aan de minimale hardwareaanbevelingen of deze overtreffen, behalve:</p><ul><li><p>Specifieke Backgrounder-knooppunten die maximaal twee Backgrounder-instanties uitvoeren, waarbij 4 kernen acceptabel kunnen zijn.</p></li><li><p>Specifiek knooppunt voor Tableau Prep Conductor: minimaal 4 kernen (8 vCPU's) en 16 GB RAM.</p></li><li><p>Specifiek knooppunt voor onafhankelijke gateway: minimaal 2 kernen (4 vCPU's), 8 GB RAM en 100 GB vrije schijfruimte.</p></li></ul></td></tr></tbody></table>

**Belangrijk:** De schijfruimtevereiste kan pas worden gecontroleerd nadat u TSM hebt geïnitialiseerd. Als u niet over voldoende ruimte beschikt, krijgt u dit pas te horen nadat u het Tableau Server-pakket hebt geïnstalleerd.

50 GB schijfruimte beschikbaar, met een minimum van 15 GB toegewezen aan de `/opt`\-directory, en de rest toegewezen aan de `/var`\-directory voor dataopslag.

- De vrije schijfruimte wordt berekend nadat het Tableau Server-installatieprogramma is uitgepakt. Het installatieprogramma gebruikt ongeveer 1 GB aan ruimte. Mogelijk moet u extra schijfruimte toewijzen, afhankelijk van verschillende factoren, bijvoorbeeld of u extracten wilt gebruiken.
    
    De kernonderdelen van Tableau Server moeten worden geïnstalleerd in een directory met minimaal 15 GB vrije schijfruimte. Als u Tableau Server probeert te installeren op een computer met onvoldoende schijfruimte, wordt het Tableau Server-pakket wel geïnstalleerd, maar kunt u niet doorgaan met de configuratie. Standaard is de installatielocatie de `/opt`\-directory. U kunt het installatiepad voor Tableau Server op RHEL-distributies wijzigen.
    
    Als u van plan bent om veelvuldig gebruik te maken van extracten, moet u mogelijk extra schijfruimte toewijzen. U kunt tijdens de installatie een andere directory opgeven voor de opslag van data(-extracten).
- **Vereisten voor netwerkopslagruimte voor extern bestandsarchief:** Als u van plan bent om [Tableau Server met extern bestandsarchief](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage.htm) te configureren, moet u een schatting maken van de hoeveelheid opslagruimte die u aan uw netwerkopslag moet toewijzen.
    
    De opslagruimte schatten: U moet rekening houden met de hoeveelheid opslagruimte die nodig is voor het publiceren en vernieuwen van extracten. Bovendien moet u ook rekening houden met de grootte van de back-up van de opslagplaats, tenzij u specifiek kiest voor de optie om de back-up van uw opslagplaats afzonderlijk uit te voeren, zoals beschreven in het onderwerp [Optie 2: Een afzonderlijke back-up van de opslagplaats maken](https://help.tableau.com/current/server-linux/nl-nl/server_external_filestore_storage_backup_restore.htm#backup-repository-separately).
    
    - Extracten:
        - Bedenk hoeveel extracten naar Tableau Server worden gepubliceerd en hoe groot de extracten zullen zijn. Test uw behoeften door verschillende extracten naar Tableau Server te publiceren en vervolgens de gebruikte schijfruimte te controleren. Met deze hoeveelheid schijfruimte kunt u berekenen hoeveel extracten er in de loop van de tijd naar Tableau Server worden gepubliceerd en hoe groot elk bestaand extract wordt.
        - Houd rekening met de ruimte die de temp-directory nodig heeft tijdens een extractvernieuwing. De temp-directory, waarin een extract wordt opgeslagen tijdens een vernieuwing, kan tot drie keer de uiteindelijke bestandsgrootte van het extract in beslag nemen.
    - Back-up maken van de opslagplaats:
        - Om een schatting te krijgen van de data in de opslagplaats, controleert u de grootte van de directory `<data directory>/pgsql/data/base`.
        - Om het exacte formaat van de data in de opslagplaats te verkrijgen, opent u het back-upbestand en gebruikt u het formaat van het bestand `workgroup.pg_dump`.
- Het aantal kernen is gebaseerd op 'fysieke' kernen. Fysieke kernen kunnen daadwerkelijke serverhardware of kernen op een virtuele machine (VM) vertegenwoordigen. Bij het tellen van kernen wordt hyperthreading genegeerd.
- Het getoonde RAM-geheugen is het aanbevolen minimum voor een installatie met één knooppunt. Uw installatie functioneert mogelijk beter met meer RAM, afhankelijk van bijvoorbeeld de activiteit, het aantal gebruikers en de achtergrondtaken.

Zie [Minimale hardwarevereisten en aanbevelingen voor Tableau Server](https://help.tableau.com/current/server-linux/nl-nl/server_hardware_min.htm) voor de volledige lijst met aanbevelingen en de minimumvereisten. Zie [Hardware-aanbevelingen voor productie-installaties](https://help.tableau.com/current/server-linux/nl-nl/server_baseline_config.htm#Hardware) voor hardwarespecificaties die Tableau intern gebruikt voor het testen van schaalbaarheid.

Zie het volgende voor hardwareaanbevelingen voor Tableau Server in de cloud:

- [Een AWS-instantietype en -formaat selecteren](https://help.tableau.com/current/server-linux/nl-nl/ts_aws_virtual_machine_selection.htm)
- [Een virtuele machine voor Google Compute Engine selecteren: type en grootte](https://help.tableau.com/current/server-linux/nl-nl/ts_gcp_virtual_machine_selection.htm)
- [Een Microsoft Azure Virtual Machine-type en -formaat selecteren](https://help.tableau.com/current/server-linux/nl-nl/ts_azure_virtual_machine_selection.htm)

Ga door naar [Server-upgrade - Bekijk wat er is veranderd](https://help.tableau.com/current/server-linux/nl-nl/server-upgrade-prepare-whats-changed.htm).