---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 411ead338f2ef2ab9547ec7e5fe99de83893640939e9da6e9a4f20af578184ee
title: Selezione di un tipo di istanza di Alibaba ECS e la relativa dimensione
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_alibaba_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_alibaba_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f30777613e0e6b58050006f6d3c018d61a988bbdf414518c5b3d7fd22c63ac6
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Selezione di un tipo di istanza di Alibaba ECS e la relativa dimensione

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Alibaba Cloud offre molti tipi di istanze in varie dimensioni. La scelta dell’istanza appropriata per il carico di lavoro è un fattore importante per la distribuzione corretta di Tableau Server. Puoi scegliere tra un’ampia gamma di istanze. Per un elenco completo di tutti i tipi e le dimensioni di istanze disponibili, consulta [Instance type families](https://www.alibabacloud.com/help/doc-detail/25378.htm) nel sito Web di Alibaba.

È importante selezionare un’istanza che possa eseguire Tableau Server. L’istanza deve soddisfare le linee guida relative all’hardware di Tableau Server (un minimo di 8 core e 128 GB di RAM).

Come minimo, Tableau Server a 64 bit richiede una CPU a 4 core, ovvero l’equivalente di 8 vCPU su un’istanza ECS (Elastic Computer Service) di Alibaba Cloud, oltre a 64 GB di RAM. Tuttavia, un totale di 8 core CPU (16 vCPU su un’istanza ECS) e 128 GB di RAM sono altamente consigliati per una singola istanza ECS di produzione.

Il sistema operativo Windows riconoscerà queste 16 vCPU come 8 core, quindi non vi è alcun impatto negativo per le licenze.

## Tipi e dimensioni tipici di istanze per ambienti di sviluppo, test e produzione

- ecs.c5.4xlarge
- ecs.g5.4xlarge
- ecs.r5.4xlarge

**Nota:** alcuni tipi di istanza potrebbero non essere disponibili in tutte le aree.

## Specifiche raccomandate per una singola istanza di produzione

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/risorsa</th><th colspan="10">Alibaba Cloud</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Sistema operativo</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Nota:</strong>&nbsp;Windows Server 2022 <em>non</em> è supportato nelle versioni precedenti alla 2023.3.1. A partire da aprile 2023, i programmi di installazione di tutte le versioni di Tableau Server in Windows precedenti alla 2023.3.1 bloccano l’installazione in Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memoria</p></td><td colspan="10"><p>128+ GB RAM (RAM di 4 GB per vCPU)</p></td></tr><tr><td><p>Archiviazione</p></td><td colspan="10"><p>Due volumi:</p><p>Volume da 30-50 GiB per il sistema operativo</p><p>Volume da almeno 100 GiB per Tableau Server</p></td></tr><tr><td><p>Tipo di archiviazione</p></td><td colspan="10"><p>SSD Cloud Disk</p><p>Per maggiori informazioni sugli SSD Cloud Disk, consulta <a href="https://www.alibabacloud.com/help/doc-detail/25383.htm" target="_blank">Cloud disks and Shared Block Storage</a> sul sito Web Alibaba.</p></td></tr><tr><td><p>Latenza del disco</p></td><td colspan="10"><p>Massimo 20 ms misurato dal <b>valore medio</b>.<b> </b>Contatore delle prestazioni <b>Trasferisci disco/sec</b> in Windows.</p><p>Per maggiori informazioni sulla latenza del disco in Alibaba Cloud e la sua relazione con gli IOPS, consulta <a href="https://www.alibabacloud.com/help/doc-detail/25382.htm" target="_blank">Storage parameters and performance test</a> sul sito Web Alibaba.</p></td></tr></tbody></table>