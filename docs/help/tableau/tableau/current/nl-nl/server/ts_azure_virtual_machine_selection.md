---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b85201144432aefd7ae1f6d08b26aff4c271e7f369e4dfec54558377db250eb
title: Een Microsoft Azure Virtual Machine-type en -formaat selecteren
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 289cf50e71520dc31a15937b2097c93138b3b11c357b23f1231dd71c2dec5711
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een Microsoft Azure Virtual Machine-type en -formaat selecteren

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Microsoft Azure biedt vele typen VM-afbeeldingen in verschillende formaten. Het kiezen van de juiste VM-afbeelding voor uw workload is een belangrijke factor voor een succesvolle Tableau Server-implementatie. U kunt kiezen uit een breed scala aan Microsoft Azure VM-afbeeldingen. Zie [Virtual Machina-serie](https://azure.microsoft.com/nl-nl/pricing/details/virtual-machines/series/) op de website van Microsoft Azure voor een volledige lijst van alle beschikbare VM-afbeeldingtypen en -formaten.

Het is belangrijk om een afbeelding te selecteren die Tableau Server kan uitvoeren. De VM-afbeelding moet voldoen aan de [hardware-richtlijnen](https://www.tableau.com/nl-nl/products/techspecs#server) van Tableau Server (minimaal 8 kernen en 128 GB RAM). Wij raden u aan een instantie te kiezen die [Premium Storage](https://docs.microsoft.com/nl-nl/azure/storage/common/storage-premium-storage) van Azure ondersteunt.

Voor een 64-bits Tableau Server is minimaal een CPU met 4 kernen (het equivalent van 8 Azure vCPU's) en 64 GB RAM vereist. Voor één productie-VM van Microsoft Azure wordt echter sterk aanbevolen om in totaal 8 CPU-kernen (16 Azure vCPU's) en 128 GB RAM te gebruiken.

## Gangbare VM-typen en -grootten voor ontwikkelings-, test- en productieomgevingen

- D-serie: D13, D14, D16
- DS-serie: DS13, DS14

**Opmerking:** Wij raden u aan om de VM's van de DS-serie te gebruiken met Premium Storage. Dit is het meest geschikt voor databases en andere toepassingen met hoge prestaties. Meestal zijn de D16s\_v3- of DS13\_V2-instanties een goede keuze. Voor test- en proof-of-conceptdoeleinden is een virtuele machine met maar vier kernen (zoals de DS13\_V2) mogelijk voldoende.

Gebruik twee of drie schijven in een RAID 0-configuratie om voldoende invoer-/uitvoerbewerkingen per seconde (IOPS) op één volume uit te voeren en zo een hoge schijfdoorvoer te bieden. Twee schijven die als één volume zijn gestript, bieden voldoende prestaties voor een extra knooppunt dat geen repo host. Als u Tableau Server op één computer uitvoert, kunt u het beste drie schijven gebruiken die als één volume zijn verdeeld (RAID 0). Zo worden de schijfprestaties verbeterd, aangezien er op die computer meer schijfbewerkingen plaatsvinden.

## Aanbevolen specificaties voor een enkele productie-instantie

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Component/bron</th><th colspan="10">Microsoft Azure</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16 vCPU-kernen</p></td></tr><tr><td><p>Besturingssysteem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Opmerking:</strong>&nbsp;Windows Server 2022 wordt <em>niet </em>ondersteund in versies vóór 2023.3.1. Vanaf april 2023 blokkeren installatieprogramma's voor alle versies van Tableau Server in Windows vóór 2023.3.1 de installatie op Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Geheugen</p></td><td colspan="10"><p>128+ GB RAM (4 GB RAM per vCPU)</p></td></tr><tr><td><p>Opslag</p></td><td colspan="10"><p>Twee volumes:</p><p>Volume van 30-50 GiB voor het besturingssysteem</p><p>Volume van 100 GiB of groter voor Tableau Server</p></td></tr><tr><td><p>Opslagtype</p></td><td colspan="10"><p>Premium Storage P20 (512 GB)</p><p>Zie <a href="https://docs.microsoft.com/nl-nl/azure/storage/common/storage-premium-storage" target="_blank">Hoogwaardige Premium Storage en beheerde schijven voor VM's</a> op de website van Microsoft Azure voor meer informatie.</p></td></tr><tr><td><p>Schijflatentie</p></td><td colspan="10"><p>Minder dan of gelijk aan 20 ms, gemeten door de prestatieteller <b>Avg. Transfer disk/sec</b> in Windows.</p></td></tr></tbody></table>