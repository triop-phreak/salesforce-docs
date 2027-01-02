---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c380b1c62bbc2d51838f45abd717ab27607cb871ea82b12bc31f8bd361ff1a7
title: Selezionare tipo e dimensione di macchina virtuale di Microsoft Azure
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 89f39d7e3a839529123ae099a3e8d29858bbf5a428416377901a649c6e0b2873
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Selezionare tipo e dimensione di macchina virtuale di Microsoft Azure

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Microsoft Azure offre numerosi tipi di immagini VM in diverse dimensioni. La scelta dell’immagine VM appropriata per il carico di lavoro è un fattore importante per la distribuzione corretta di Tableau Server. Puoi scegliere tra un’ampia gamma di immagini VM Microsoft Azure. Per un elenco completo di tutti i tipi e le dimensioni di immagini di macchine virtuali disponibili, consulta [Virtual Machine series](https://azure.microsoft.com/en-us/pricing/details/virtual-machines/series/) nel sito Web di Microsoft Azure.

È importante selezionare un’immagine che possa eseguire Tableau Server. L’immagine VM deve soddisfare le [linee guida relative all’hardware](http://www.tableau.com/it-it/products/techspecs#server) di Tableau Server (un minimo di 8 core e 128 GB di RAM). È consigliabile scegliere un’istanza che supporti l’[archiviazione Premium di Azure](https://docs.microsoft.com/it-it/azure/storage/common/storage-premium-storage).

Come minimo, Tableau Server a 64 bit richiede una CPU a 4 core (l’equivalente di 8 vCPU di Azure) e 64 GB di RAM. Tuttavia, un totale di 8 core CPU (16 vCPU di Azure) e 128 GB di RAM sono fortemente consigliati per una singola VM di Microsoft Azure di produzione.

## Tipi e dimensioni tipici di macchine virtuali per ambienti di sviluppo, test e produzione

- Serie D – D13, D14, D16
- Serie DS – DS13, DS14

**Nota:** di utilizzare le VM della serie DS con archiviazione Premium, che rappresenta la soluzione migliore per database e altre applicazioni ad alte prestazioni. Le istanze D16s\_v3 o DS13\_V2 sono in genere una buona scelta. Per scopi di testing e analisi proof-of-concept, è accettabile una macchina virtuale con solo quattro core (come il DS13\_V2).

Utilizza due o tre dischi nella configurazione RAID 0 per ottenere operazioni di input/output al secondo (IOPS) su un singolo volume per una velocità effettiva del disco elevata. Due dischi con striping come singolo volume forniscono prestazioni sufficienti per un nodo aggiuntivo che non ospita il repository. Se esegui Tableau Server su un singolo computer, utilizza tre unità con striping come volume singolo (RAID 0) per fornire prestazioni del disco ottimizzate, in quanto sul computer verranno eseguite più operazioni su disco.

## Specifiche raccomandate per una singola istanza di produzione

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/risorsa</th><th colspan="10">Microsoft Azure</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16 core vCPU</p></td></tr><tr><td><p>Sistema operativo</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Nota:</strong>&nbsp;Windows Server 2022 <em>non</em> è supportato nelle versioni precedenti alla 2023.3.1. A partire da aprile 2023, i programmi di installazione di tutte le versioni di Tableau Server in Windows precedenti alla 2023.3.1 bloccano l’installazione in Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memoria</p></td><td colspan="10"><p>128+ GB RAM (RAM di 4 GB per vCPU)</p></td></tr><tr><td><p>Archiviazione</p></td><td colspan="10"><p>Due volumi:</p><p>Volume da 30-50 GiB per il sistema operativo</p><p>Volume da almeno 100 GiB per Tableau Server</p></td></tr><tr><td><p>Tipo di archiviazione</p></td><td colspan="10"><p>Premium Storage P20 (512GB)++</p><p>Per maggiori informazioni, consulta <a href="https://docs.microsoft.com/it-it/azure/storage/common/storage-premium-storage" target="_blank">High-performance Premium Storage and Managed Disks for VMs</a> nel sito Web di Microsoft Azure.</p></td></tr><tr><td><p>Latenza del disco</p></td><td colspan="10"><p>Massimo 20 ms misurato dal <b>valore medio</b>.<b> </b>Contatore delle prestazioni <b>Trasferisci disco/sec</b> in Windows.</p></td></tr></tbody></table>