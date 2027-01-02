---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6303688e0e75480cf1ad5a515cbff8ac2fbb93952b011abbfe26694671a53b19
title: Välja typ och storlek för en Alibaba ECS-instans
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/ts_alibaba_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/sv-se/ts_alibaba_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a90eb5c423efae0ff06b794238cc04848463825b94215fe3693c9a4037ea5d72
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Välja typ och storlek för en Alibaba ECS-instans

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Alibaba-molnet erbjuder många typer av instanser i olika storlekar. Det är viktigt att du väljer rätt instans för din arbetsbelastning för att få en lyckad Tableau Server-driftsättning. Du kan välja mellan många olika instanser. En fullständig lista över alla tillgängliga instanstyper och -storlekar finns på [Instance type families](https://www.alibabacloud.com/help/doc-detail/25378.htm) (engelska) på Alibabas webbplats.

Det är viktigt att välja en instans som kan köra Tableau Server. Instansen måste uppfylla maskinvaruriktlinjerna för Tableau Server (minst 8 kärnor och 128 GB RAM-minne).

En 64-bitars Tableau Server kräver minst en processor med 4 kärnor (motsvarande 8 vCPU på en Alibaba Cloud Elastic Compute Service-instans) och 64 GB RAM. Dock rekommenderas totalt 8 processorkärnor (16 vCPU på en ECS-instans) och 128 GB RAM för en enda produktionsinstans av ECS.

Windows-operativsystemet identifierar dessa 16 vCPU som 8 kärnor så det föreligger ingen negativ licensieringsinverkan.

## Typiska instanstyper och -storlekar för utvecklings-, test- och produktionsmiljöer.

- ecs.c5.4xlarge
- ecs.g5.4xlarge
- ecs.r5.4xlarge

**OBS!** Vissa instanstyper kanske inte finns tillgängliga i alla regioner.

## Rekommenderade specifikationer för en enskild produktionsinstans

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Komponent/resurs</th><th colspan="10">Alibaba-molnet</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Operativsystem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 – 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1–2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Obs!</strong>&nbsp;Windows Server 2022 stöds <em>inte </em>i versioner före 2023.3.1. Från och med april&nbsp;2023 blockerar installationsprogram för alla versioner av Tableau Server på Windows före version 2023.3.1 installation på Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Minne</p></td><td colspan="10"><p>Mer än 128&nbsp;GB RAM (4&nbsp;GB RAM per vCPU)</p></td></tr><tr><td><p>Lagring</p></td><td colspan="10"><p>Två volymer:</p><p>30–50 GiB volym för operativsystemet</p><p>100 GiB eller större volym för Tableau Server</p></td></tr><tr><td><p>Lagringstyp</p></td><td colspan="10"><p>SSD-molndisk</p><p>Mer information om SSD-molndiskar finns på <a href="https://www.alibabacloud.com/help/doc-detail/25383.htm" target="_blank">Cloud disks and Shared Block Storage</a> (engelska) på Alibabas webbplats.</p></td></tr><tr><td><p>Disksvarstid</p></td><td colspan="10"><p>Mindre än eller lika med 20&nbsp;ms såsom det mäts av <b>Genomsnittet </b>Prestandamätaren <b>Disköverföring/s</b> i Windows.</p><p>Mer information om diskfördröjning i Alibaba-molnet och dess relation till IOPS finns i <a href="https://www.alibabacloud.com/help/doc-detail/25382.htm" target="_blank">Storage parameters and performance test</a> (engelska) på Alibabas webbplats.</p></td></tr></tbody></table>