---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9c5be29e5b10986c6452116e6921a23062fafaeb5bcfe0df62310bb4401061a
title: Selezionare tipo e dimensione di un’istanza AWS
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2daa4b2a92403b3ade80644b6f4155361991b56fcb0e29c19cc7441c0d0b258
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Selezionare tipo e dimensione di un’istanza AWS

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

La scelta dell’istanza appropriata per il carico di lavoro è un fattore importante per la distribuzione corretta di Tableau Server. Puoi scegliere tra un’ampia gamma di tipi di istanze Amazon EC2. Per un elenco completo di tutti i tipi e dimensioni di istanze disponibili, consulta [Tipi di istanza Amazon EC2](https://aws.amazon.com/ec2/instance-types/) nel sito Web di AWS.

Come minimo, Tableau Server a 64 bit richiede una CPU a 4 core (l’equivalente di 8 vCPU di AWS) e 64 GB di RAM. Tuttavia, un totale di 8 core CPU (16 vCPU di AWS) e 128 GB di RAM sono fortemente consigliati per una singola istanza Amazon EC2 di produzione.

Una vCPU di AWS è un singolo hyperthread di un core Intel Xeon a due thread per istanze M5, M4, C5, C4, R4 e R4. Per capire meglio, considera che una vCPU di AWS corrisponde a mezzo core fisico. Pertanto, quando scegli la dimensione dell’istanza Amazon EC2, raddoppia il numero di core che hai acquistato o che vuoi usare per la distribuzione. Esempio: supponiamo che tu abbia acquistato una licenza di Tableau Server a 8 core (o debba supportare un numero sufficiente di utenti attivi con 8 core garantiti). È consigliabile scegliere un tipo di istanza Amazon EC2 con 16 vCPU. Per ulteriori informazioni su quante vCPU eguagliano un nucleo fisico, vedi [Physical Cores by Amazon EC2 and RDS DB Instance Type](https://aws.amazon.com/ec2/physicalcores/) sul sito Web AWS.

Il sistema operativo Windows riconoscerà questi 16 vCPU come 8 core, quindi non vi è alcun impatto negativo per le licenze.

## Tipi e dimensioni tipici di istanze per ambienti di sviluppo, test e produzione

- C5.4xlarge (adatto solo per ambienti di sviluppo)
- m5.4xlarge (adatto solo per ambienti di sviluppo o test)
- r5.4xlarge (adatto per ambienti di sviluppo, test o produzione)

**Nota:** l’installazione di Tableau Server sulle istanze Amazon EC2 T2 non è supportata.

Per un confronto delle prestazioni tra vari tipi di istanze Amazon EC2 testate con Tableau Server, consulta [Tableau con la velocità di EC2](https://www.tableau.com/it-it/learn/whitepapers/tableau-speed-of-aws-ec2).

### Specifiche raccomandate per una singola istanza di produzione

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>Componente/risorsa</th><th colspan="10">Amazon Web Services</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>Sistema operativo</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>Nota:</strong>&nbsp;Windows Server 2022 <em>non</em> è supportato nelle versioni precedenti alla 2023.3.1. A partire da aprile 2023, i programmi di installazione di tutte le versioni di Tableau Server in Windows precedenti alla 2023.3.1 bloccano l’installazione in Windows 2022.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/it-it/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>Memoria</p></td><td colspan="10"><p>128+ GB RAM (RAM di 4 GB per vCPU)</p></td></tr><tr><td><p>Archiviazione</p></td><td colspan="10"><p>Due volumi:</p><p>Volume da 30-50 GiB per il sistema operativo</p><p>Volume da almeno 100 GiB per Tableau Server</p></td></tr><tr><td><p>Tipo di archiviazione</p></td><td colspan="10"><p>EBS consigliati (SSD (gp2) o Provisioned IOPS)</p></td></tr><tr><td><p>Latenza del disco</p></td><td colspan="10"><p>Massimo 20 ms misurato dal <b>valore medio</b>.<b> </b>Contatore delle prestazioni <b>Trasferisci disco/sec</b> in Windows.</p></td></tr></tbody></table>