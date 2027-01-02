---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1fc372fd665b362df9200f9f6cc5ce8cb72e892b33217dcd9b7282d12845c65
title: Opzioni di distribuzione di Tableau Server in Google Cloud Platform
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/ts_gcp_deployment_options.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/ts_gcp_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2e81567b5d8f982ed9ccfb6462abb9ef047c38f853817809154fcc1c488d2acc
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Opzioni di distribuzione di Tableau Server in Google Cloud Platform

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Puoi distribuire Tableau Server in una macchina virtuale Google Compute Engine (GCE). Una distribuzione di Tableau Server in GCE supporta i seguenti elementi:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Distribuzione autonoma su macchine virtuali Google Compute Engine</th></tr><tr><td>Pronto per la produzione</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Aggiornare Tableau senza sostituire la macchina virtuale</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Eseguire l’installazione in Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Eseguire l’installazione in Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Aumentare</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Espandere (aggiungere nodi)</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Supporto per Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Licenza BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/v0.0/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr></tbody></table>

L’opzione di distribuzione autonoma è descritta più dettagliatamente di seguito:

- **Distribuisci autonomamente in una macchina virtuale Google Compute Engine**: è l’opzione più flessibile che permette di personalizzare Tableau Server in base all’ambiente.
    
    La distribuzione autonoma di Tableau Server in una macchina virtuale Google Compute Engine è consigliata per ambienti di sviluppo, test e produzione che sono inizialmente semplici, ma potrebbero richiedere in seguito espansioni.
    
    Per maggiori informazioni sulla distruzione autonoma, consulta [Self-Deploy a Single Tableau Server on the Google Cloud Platform](https://help.tableau.com/v0.0/server-linux/it-it/ts_gcp_single_server.htm). Per maggiori informazioni sulla distribuzione in un ambiente distribuito, consulta [Self-Deploy Tableau Server on the Google Cloud Platform in a Distributed Environment](https://help.tableau.com/v0.0/server-linux/it-it/ts_gcp_multiple_server.htm).

Per maggiori informazioni sulle opzioni di licenza di Tableau Server, consulta [Panoramica delle licenze](https://help.tableau.com/v0.0/server-linux/it-it/license_server_overview.htm).