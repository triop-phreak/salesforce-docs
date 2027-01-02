---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cab203e2ce9394e07f4143d142c2b6c7262a7d79bae4199f2c3623e6bbcaf3db
title: "Een virtuele machine voor Google Compute Engine selecteren: type en grootte"
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server/ts_gcp_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/nl-nl/ts_gcp_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7514c0feef2399e81a00ecd62458fd0b90bc7f7cfc075202033bf16da2ff7ebc
description: Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een virtuele machine voor Google Compute Engine selecteren: type en grootte

## Dit is gearchiveerde inhoud

Implementaties op openbare clouds worden nog steeds ondersteund, maar de inhoud voor implementaties in openbare clouds van externe partijen wordt niet langer bijgewerkt.

Zie het gedeelte [Implementeren](https://help.tableau.com/current/server/nl-nl/install.htm) in de Help van Tableau Server voor de nieuwste informatie over de Tableau Server-implementatie.

Voor de klanten die toegang hebben, raden wij Tableau Cloud aan. Zie voor meer details:

- [Gids voor handmatige migratie naar Tableau Cloud](https://help.tableau.com/current/guides/migration/nl-nl/emg_intro.htm)
- [Tableau Cloud-proefversie voor beheerders](https://help.tableau.com/current/server-linux/nl-nl/install.htm)
- [Tableau Cloud: aan de slag voor beheerders](https://www.tableau.com/nl-nl/learn/get-started/online-admin)

## Inleiding

Google Cloud Platform biedt vele typen VM's (virtuele machines) voor GCE (Google Compute Engine) in verschillende grootten. Het kiezen van de juiste VM voor uw workload is een belangrijke factor voor een succesvolle Tableau Server-implementatie. U kunt kiezen uit een breed scala aan VM's. Zie de pagina [Machinetypen](https://cloud.google.com/compute/docs/machine-types) (in het Engels) op de website van Google voor een volledige lijst van alle beschikbare VM-typen en -grootten.

Het is belangrijk om een VM te selecteren waarop Tableau Server kan worden uitgevoerd. De VM moet voldoen aan de hardwarerichtlijnen voor Tableau Server (minimaal 8 kernen en 128 GB RAM).

Een 64-bits Tableau Server vereist minimaal een CPU met 4 kernen (het equivalent van 8 Google Compute Engine-vCPU's) en 64 GB RAM. Voor één Google Compute Engine-VM worden echter in totaal 8 CPU-kernen (16 Google Compute Engine-vCPU's) en 128 GB RAM sterk aanbevolen.

Het Windows-besturingssysteem herkent deze 16 vCPU's als 8 kernen, dus er zijn geen negatieve gevolgen voor de licentieverlening.

## Gangbare VM-typen en -grootten voor ontwikkelings-, test- en productieomgevingen

- n2-standard-16

## Aanbevolen specificaties voor een enkele productie-instantie

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Component/bron</th><th colspan="10">Google Cloud Platform</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Besturingssysteem</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Opmerking:</strong>&nbsp;Windows Server 2022 wordt <em>niet </em>ondersteund in versies vóór 2023.3.1. Vanaf april 2023 blokkeren installatieprogramma's voor alle versies van Tableau Server in Windows vóór 2023.3.1 de installatie op Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/nl-nl/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Geheugen</p></td><td colspan="10"><p>128+ GB RAM (4 GB RAM per vCPU)</p></td></tr><tr><td><p>Opslag</p></td><td colspan="10"><p>Twee volumes:</p><p>Volume van 30-50 GiB voor het besturingssysteem</p><p>Volume van 100 GiB of groter voor Tableau Server</p></td></tr><tr><td><p>Opslagtype</p></td><td colspan="10"><p>Permanente SSD-schijf, 200 GB++</p><p>Zie <a href="https://cloud.google.com/compute/docs/disks/">Opslagopties</a> (in het Engels) op de website van Google Cloud Platform voor meer informatie over permanente SSD-schijven.</p></td></tr><tr><td><p>Schijflatentie</p></td><td colspan="10"><p>Minder dan of gelijk aan 20 ms, gemeten door de prestatieteller <b>Avg. Transfer disk/sec</b> in Windows.</p></td></tr></tbody></table>