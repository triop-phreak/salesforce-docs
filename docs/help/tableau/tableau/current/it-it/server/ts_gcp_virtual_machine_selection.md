---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b26edb09e7c1a359accbd3080e8ee0e0e9c620e93fabff23097a20bbe39a2585
title: Selezionare tipo e dimensione della macchina virtuale di Google Compute Engine
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_gcp_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_gcp_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 46a5f313b9acad663e5100434c16c45f8a88ee82afc350dbd78c0ee7e3da3261
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Selezionare tipo e dimensione della macchina virtuale di Google Compute Engine

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Google Cloud Platform mette a disposizioni macchine virtuali Google Compute Engine (GCE) di diversi tipi e dimensioni. La scelta della macchina virtuale appropriata per il carico di lavoro è un fattore importante per la distribuzione corretta di Tableau Server. Puoi scegliere tra un’ampia gamma di macchine virtuali. Per un elenco completo di tutti i tipi e dimensioni di macchine virtuali disponibili, consulta [Tipi di macchine virtuali](https://cloud.google.com/compute/docs/machine-types) nel sito Web di Google.

È importante selezionare una macchina virtuale che possa eseguire Tableau Server. La macchina virtuale deve soddisfare le linee guida relative all’hardware di Tableau Server (un minimo di 8 core e 128 GB di RAM).

Come minimo, Tableau Server a 64 bit richiede una CPU a 4 core (l’equivalente di 8 vCPU di Google Compute Engine) e 64 GB di RAM. Tuttavia, un totale di 8 core CPU (16 vCPU di Google Compute Engine) e 128 GB di RAM sono fortemente consigliati per una singola VM di Google Compute Engine di produzione.

Il sistema operativo Windows riconoscerà questi 16 vCPU come 8 core, quindi non vi è alcun impatto negativo per le licenze.

## Tipi e dimensioni tipici di macchine virtuali per ambienti di sviluppo, test e produzione

- n2-standard-16

## Specifiche raccomandate per una singola istanza di produzione

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/risorsa</th><th colspan="10">Piattaforma Google Cloud</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Sistema operativo</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Nota:</strong>&nbsp;Windows Server 2022 <em>non</em> è supportato nelle versioni precedenti alla 2023.3.1. A partire da aprile 2023, i programmi di installazione di tutte le versioni di Tableau Server in Windows precedenti alla 2023.3.1 bloccano l’installazione in Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memoria</p></td><td colspan="10"><p>128+ GB RAM (RAM di 4 GB per vCPU)</p></td></tr><tr><td><p>Archiviazione</p></td><td colspan="10"><p>Due volumi:</p><p>Volume da 30-50 GiB per il sistema operativo</p><p>Volume da almeno 100 GiB per Tableau Server</p></td></tr><tr><td><p>Tipo di archiviazione</p></td><td colspan="10"><p>Disco permanente SSD, almeno 200 GB</p><p>Per maggiori informazioni sui dischi permanenti SSD, consulta <a href="https://cloud.google.com/compute/docs/disks/">Opzioni di archiviazione</a> nel sito Web di Google Cloud Platform.</p></td></tr><tr><td><p>Latenza del disco</p></td><td colspan="10"><p>Massimo 20 ms misurato dal <b>valore medio</b>.<b> </b>Contatore delle prestazioni <b>Trasferisci disco/sec</b> in Windows.</p></td></tr></tbody></table>