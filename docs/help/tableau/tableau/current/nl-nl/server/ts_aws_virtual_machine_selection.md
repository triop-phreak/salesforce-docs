---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: be739d39d7d241b0bb39a6e22b6b4b67f1f79e871f8a04ad7dfbcb4062ffd238
title: Een AWS-instantietype en -formaat selecteren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d5a94cadb28b9c40166bb5cf0f5bd4a541f5445afc01f1f174c24f9804af90e6
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een AWS-instantietype en -formaat selecteren

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Het kiezen van de juiste instantie voor uw werklast is een belangrijke factor voor een succesvolle Tableau Server-implementatie. U kunt kiezen uit een breed scala aan Amazon EC2-instantietypen. Zie [Amazon EC2-instantietypen](https://aws.amazon.com/ec2/instance-types/) (in het Engels) op de AWS-website voor een volledige lijst van alle beschikbare instantietypen en -groottes.

Voor een 64-bits Tableau Server is minimaal een CPU met 4 kernen (het equivalent van 8 AWS vCPU's) en 64 GB RAM vereist. Voor één productie-instantie van Amazon EC2 wordt echter sterk aanbevolen om in totaal 8 CPU-kernen (16 AWS vCPU's) en 128 GB RAM te gebruiken.

Een AWS vCPU is een enkele hyperthread van een dual-thread Intel Xeon-kern voor M5-, M4-, C5-, C4-, R4- en R4-instanties. Een eenvoudige manier om hierover na te denken is dat een AWS vCPU gelijk is aan een halve fysieke kern. Wanneer u een Amazon EC2-instantiegrootte kiest, moet u daarom het aantal kernen dat u hebt gekocht of waarmee u wilt implementeren, verdubbelen. Voorbeeld: u hebt een licentie voor 8 kernen voor Tableau Server aangeschaft (of u moet voldoende actieve gebruikers ondersteunen, waarbij 8 kernen worden gegarandeerd). U moet een Amazon EC2-instantietype met 16 vCPU's kiezen. Zie [Fysieke kernen per Amazon EC2 en RDS DB-instantietype](https://aws.amazon.com/ec2/physicalcores/) (in het Engels) op de AWS-website voor meer informatie over hoeveel vCPU's gelijk zijn aan een fysieke kern.

Het Windows-besturingssysteem herkent deze 16 vCPU's als 8 kernen, dus er zijn geen negatieve gevolgen voor de licentieverlening.

## Typische instantietypen en -groottes voor ontwikkelings-, test- en productieomgevingen

- C5.4xlarge (alleen geschikt voor ontwikkelomgevingen)
- m5.4xlarge (alleen geschikt voor ontwikkel- of testomgevingen)
- r5.4xlarge (geschikt voor ontwikkel, test- of productieomgevingen)

**Opmerking:** Tableau Server installeren op Amazon EC2 T2-instanties wordt niet ondersteund.

Zie [Tableau op EC2-snelheid](https://www.tableau.com/nl-nl/learn/whitepapers/tableau-speed-of-aws-ec2) (in het Engels) voor een prestatievergelijking van verschillende Amazon EC2-instantietypen die zijn getest met Tableau Server.

### Aanbevolen specificaties voor een enkele productie-instantie

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Component/bron</th><th colspan="10">Amazon Web Services</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Besturingssysteem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Opmerking:</strong>&nbsp;Windows Server 2022 wordt <em>niet </em>ondersteund in versies vóór 2023.3.1. Vanaf april 2023 blokkeren installatieprogramma's voor alle versies van Tableau Server in Windows vóór 2023.3.1 de installatie op Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Geheugen</p></td><td colspan="10"><p>128+ GB RAM (4 GB RAM per vCPU)</p></td></tr><tr><td><p>Opslag</p></td><td colspan="10"><p>Twee volumes:</p><p>Volume van 30-50 GiB voor het besturingssysteem</p><p>Volume van 100 GiB of groter voor Tableau Server</p></td></tr><tr><td><p>Opslagtype</p></td><td colspan="10"><p>EBS aanbevolen (SSD (gp2) of Provisioned IOPS)</p></td></tr><tr><td><p>Schijflatentie</p></td><td colspan="10"><p>Minder dan of gelijk aan 20 ms, gemeten door de prestatieteller <b>Avg. Transfer disk/sec</b> in Windows.</p></td></tr></tbody></table>