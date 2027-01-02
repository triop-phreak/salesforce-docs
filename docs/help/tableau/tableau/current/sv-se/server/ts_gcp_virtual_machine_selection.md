---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9d451d9dcc1ca7c4d02214286d63f3672d3d3a58add33888585a66e1fa1aa80
title: Välja typ och storlek av Google Compute Engine Virtual Machine
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/server/ts_gcp_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/sv-se/ts_gcp_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c691bd64798746a0e4ef4c5d8f719a59541b5d9d6a2fa349927ed28e4f2919ca
description: Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre
---
[Hoppa till huvudinnehåll](#main-content)

# Välja typ och storlek av Google Compute Engine Virtual Machine

## Detta är arkiverat innehåll

Driftsättningar i offentliga moln stöds även i fortsättningen, men innehållet för andra leverantörers offentliga molninstallationer uppdateras inte längre.

Det senaste innehållet om Tableau Server-driftsättningar finns i avsnittet [Driftsätta](https://help.tableau.com/current/server/sv-se/install.htm) i hjälpen för Tableau Server.

För de kunder som kommer åt det rekommenderar vi Tableau Cloud. Mer information finns i:

- [Guide till manuell migrering för Tableau Cloud](https://help.tableau.com/current/guides/migration/sv-se/emg_intro.htm)
- [Provversion av Tableau Cloud för administratörer](https://help.tableau.com/current/server-linux/sv-se/install.htm)
- [Tableau Cloud: Kom igång för administratörer](https://www.tableau.com/sv-se/learn/get-started/online-admin)

## Introduktion

På Google Cloud-plattformen finns många typer av virtuella Google Compute Engine-datorer (GCE) i olika storlekar. Det är viktigt att du väljer rätt VM för din arbetsbelastning för att få en lyckad Tableau Server-driftsättning. Du kan välja från ett stort utbud av virtuella datorer. En fullständig lista över alla typer och storlekar av virtuella datorer finns på sidan [Datortyper](https://cloud.google.com/compute/docs/machine-types) på Googles webbsida.

Det är viktigt att du väljer en VM som kan köra Tableau Server. Den virtuella datorn måste uppfylla maskinvaruriktlinjerna för Tableau Server (minst 8 kärnor och 128 GB RAM).

En 64-bitars Tableau Server kräver minst en 4-kärnors CPU (motsvarande 8 Google Compute Engine vCPU:er) och 64 GB RAM. Dock rekommenderas totalt 8 processorkärnor (16 Google Compute Engine vCPU:er) och 128 GB RAM för en enda virtuell Google Compute Engine-dator för produktion.

Windows-operativsystemet identifierar dessa 16 vCPU som 8 kärnor så det föreligger ingen negativ licensieringsinverkan.

## Vanliga typer och storlekar på virtuella datorer för utvecklings-, test- och produktionsmiljöer

- n2-standard-16

## Rekommenderade specifikationer för en enskild produktionsinstans

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Komponent/resurs</th><th colspan="10">Google Cloud-plattform</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Operativsystem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 – 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1–2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Obs!</strong>&nbsp;Windows Server 2022 stöds <em>inte </em>i versioner före 2023.3.1. Från och med april&nbsp;2023 blockerar installationsprogram för alla versioner av Tableau Server på Windows före version 2023.3.1 installation på Windows&nbsp;2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/sv-se/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Minne</p></td><td colspan="10"><p>Mer än 128&nbsp;GB RAM (4&nbsp;GB RAM per vCPU)</p></td></tr><tr><td><p>Lagring</p></td><td colspan="10"><p>Två volymer:</p><p>30–50 GiB volym för operativsystemet</p><p>100 GiB eller större volym för Tableau Server</p></td></tr><tr><td><p>Lagringstyp</p></td><td colspan="10"><p>Beständig SSD-disk, 200&nbsp;GB++</p><p>Mer information om beständiga SSD-diskar finns i <a href="https://cloud.google.com/compute/docs/disks/">Lagringsalternativ</a> på Google Cloud-plattformwebbplatsen.</p></td></tr><tr><td><p>Disksvarstid</p></td><td colspan="10"><p>Mindre än eller lika med 20&nbsp;ms såsom det mäts av <b>Genomsnittet </b>Prestandamätaren <b>Disköverföring/s</b> i Windows.</p></td></tr></tbody></table>