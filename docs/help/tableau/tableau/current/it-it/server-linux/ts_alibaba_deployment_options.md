---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee06461079db6ba8c2ffd9ef4b48c887652ad482888944114f3cefe67d4d6e02
title: Opzioni di distribuzione di Tableau Server in Alibaba Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_alibaba_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_alibaba_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0fcdbe98359267b537ac48a506f989e997286e2389d9e92cf481b64e7e3e575
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Opzioni di distribuzione di Tableau Server in Alibaba Cloud

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Puoi distribuire Tableau Server su un’istanza di Alibaba Cloud Elastic Compute Service (ECS). Una distribuzione di Tableau Server in Alibaba Cloud supporta i seguenti elementi:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Distribuzione autonoma di Alibaba Cloud ECS</th></tr><tr><td>Pronto per la produzione</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Aggiornare Tableau senza sostituire l’istanza</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Eseguire l’installazione in Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Eseguire l’installazione in Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Aumentare</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Espandere (aggiungere nodi)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Supporto per Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Licenza BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr></tbody></table>

L’opzione di distribuzione autonoma è descritta più dettagliatamente di seguito:

- **Distribuzione autonoma in un’istanza di Alibaba Cloud Elastic Compute Service (ECS)**: è l’opzione più flessibile che permette di personalizzare Tableau Server in base all’ambiente in uso.
    
    La distribuzione autonoma di Tableau Server in un’istanza di ECS è consigliata per ambienti di sviluppo, test e produzione che sono inizialmente semplici, ma in seguito potrebbero diventare più grandi.
    
    Per ulteriori informazioni sulla distruzione autonoma, consulta [Distribuzione autonoma di una singola istanza di Tableau Server su Alibaba Cloud](https://help.tableau.com/current/server-linux/it-it/ts_alibaba_single_server.htm). Per ulteriori informazioni sulla distribuzione in un ambiente distribuito, consulta [Distribuzione autonoma di Tableau Server su Alibaba Cloud in un ambiente distribuito](https://help.tableau.com/current/server-linux/it-it/ts_alibaba_multiple_server.htm).

Per maggiori informazioni sulle opzioni di licenza di Tableau Server, consulta [Panoramica delle licenze](https://help.tableau.com/current/server-linux/it-it/license_server_overview.htm).