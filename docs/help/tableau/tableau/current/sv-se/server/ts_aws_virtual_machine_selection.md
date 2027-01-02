---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ddf824bfde369fcaab46a243390f5bc0dd1796739d356a5cc6e0f5f73935b9ac
title: Välja typ och storlek för en AWS-instans
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/sv-se/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c76a1de2fe7f244973c4ac2c78b96c93f65bc0e720cec0178523b969df61c800
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Välja typ och storlek för en AWS-instans

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

Det är viktigt att du väljer rätt instans för din arbetsbelastning för att få en lyckad Tableau Server-driftsättning. Du kan välja bland ett brett urval av Amazon EC2-instanstyper. En fullständig lista över alla tillgängliga instanstyper och -storlekar finns i [Amazon EC2 Instance Types](https://aws.amazon.com/ec2/instance-types/) på AWS webbplats.

En 64-bitars Tableau Server kräver minst en processor med fyra kärnor (motsvarande 8 AWS vCPU) och 64 GB RAM. Minst 8 processorkärnor (16 AWS vCPU) och 128 GB RAM rekommenderas dock för en fristående produktionsinstans av Amazon EC2.

En AWS vCPU är en enda hypertråd av en Intel Xeon-kärna med två trådar för M5-, M4-, C5-, C4-, R4- och R4-instanser. Ett enkelt sätt att tänka på detta är att en AWS vCPU motsvarar en halv fysisk kärna. När du väljer instansstorlek för Amazon EC2 bör du därför välja dubbelt så många kärnor som du har köpt eller behöver för distributionen. Exempel: Du har köpt en licens för 8 kärnor för Tableau Server (eller behöver stödja tillräckligt med aktiva användare som behöver 8 kärnor). Du bör välja en Amazon EC2-instanstyp med 16 vCPU. Mer information om hur många vCPU som motsvarar en fysisk kärna finns i [Physical Cores by Amazon EC2 and RDS DB Instance Type](https://aws.amazon.com/ec2/physicalcores/) (Fysiska kärnor efter Amazon EC2- och RDS DB-instans) på AWS webbplats.

Windows-operativsystemet identifierar dessa 16 vCPU som 8 kärnor så det föreligger ingen negativ licensieringsinverkan.

## Typiska instanstyper och -storlekar för utvecklings-, test- och produktionsmiljöer.

- C5.4xlarge (endast lämplig för utvecklingsmiljöer)
- m5.4xlarge (endast lämplig för utvecklings- eller testmiljöer)
- r5.4xlarge (lämplig för utvecklings-, test- eller produktionsmiljöer)

**Obs!** Det går inte att installera Tableau Server på Amazon EC2 T2-instanser.

En prestandajämförelse av olika instanstyper i Amazon EC2 som har testats med Tableau Server finns i [Tableau vid Speed of EC2](https://www.tableau.com/sv-se/learn/whitepapers/tableau-speed-of-aws-ec2) (Tableau med EC2:s hastighet).

### Rekommenderade specifikationer för en enskild produktionsinstans

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Komponent/resurs</th><th colspan="10">Amazons webbtjänst</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Operativsystem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 – 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1–2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Obs!</strong>&nbsp;Windows Server 2022 stöds <em>inte </em>i versioner före 2023.3.1. Från och med april&nbsp;2023 blockerar installationsprogram för alla versioner av Tableau Server på Windows före version 2023.3.1 installation på Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Minne</p></td><td colspan="10"><p>Mer än 128&nbsp;GB RAM (4&nbsp;GB RAM per vCPU)</p></td></tr><tr><td><p>Lagring</p></td><td colspan="10"><p>Två volymer:</p><p>30–50 GiB volym för operativsystemet</p><p>100 GiB eller större volym för Tableau Server</p></td></tr><tr><td><p>Lagringstyp</p></td><td colspan="10"><p>EBS-rekommenderat (SSD (gp2) eller etablerad IOPS)</p></td></tr><tr><td><p>Disksvarstid</p></td><td colspan="10"><p>Mindre än eller lika med 20&nbsp;ms såsom det mäts av <b>Genomsnittet </b>Prestandamätaren <b>Disköverföring/s</b> i Windows.</p></td></tr></tbody></table>