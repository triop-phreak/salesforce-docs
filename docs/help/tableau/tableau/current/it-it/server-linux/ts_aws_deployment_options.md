---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a97a9cd56852611d771af12bd35158e815ba79335203dc5a434f5609fc40d3e8
title: Opzioni di distribuzione di Tableau Server su AWS
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd9e5bb2c3422c5d1a11b8b75f3aad86bb52229f70e604655fa9f916835d0ae6
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Opzioni di distribuzione di Tableau Server su AWS

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Puoi distribuire autonomamente Tableau Server in una tua istanza di Amazon EC2, distribuirlo usando i modelli AWS CloudFormation che si trovano in AWS Quick Start su Tableau Server o distribuirlo su AWS usando un modello AWS CloudFormation in AWS Marketplace. Nella tabella seguente sono mostrate le differenze tra le varie opzioni.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Autodistribuzione AWS</th><th style="text-align: center;">Avvio rapido AWS</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>Pronto per la produzione</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td></tr><tr><td>Aggiornabile</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Eseguire l’installazione in Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Eseguire l’installazione in Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Aumentare</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Espandere (aggiungere nodi)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td></tr><tr><td>Supporto per Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td></tr><tr><td>Licenza BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Supporta l’ultima versione di Tableau</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr></tbody></table>

Ciascuna delle opzioni di distribuzione è descritta più dettagliatamente di seguito:

- **Autodistribuzione in un’istanza di Amazon EC2**: è la soluzione più flessibile, con opzioni per adattare Tableau Server al tuo ambiente. Se vuoi avviare rapidamente un sistema, scegli invece Tableau Server su AWS Quick Start o l’offerta Tableau Server (BYOL) in AWS Marketplace.
    
    L’autodistribuzione di Tableau Server in un’istanza di Amazon EC2 è consigliata per ambienti di sviluppo, test e produzione che sono inizialmente semplici, ma potrebbero richiedere in seguito espansioni o aggiunte. Puoi aggiornare Tableau Server senza dover sostituire la tua VM.
    
    Per maggiori informazioni sull’autodistribuzione, consulta [Autodistribuire una singola istanza di Tableau Server su AWS](https://help.tableau.com/current/server-linux/it-it/ts_aws_single_server.htm). Per maggiori informazioni sulla distribuzione in un ambiente distribuito, consulta [Autodistribuire Tableau Server su AWS in un ambiente distribuito](https://help.tableau.com/current/server-linux/it-it/ts_aws_multiple_server.htm).
- **Tableau Server su Avvio rapido AWS**: consente di installare Tableau Server in un’istanza autonoma di Amazon EC2 o in un cluster di istanze autonome di Amazon EC2 che eseguono Microsoft Windows Server, CentOS o Ubuntu Server utilizzando un modello AWS CloudFormation. Questa strategia di distribuzione ti permette di rendere velocemente disponibile il sistema e limitare i costi complessivi.
    
    Tableau Server in Avvio rapido AWS è consigliato per gli ambienti di sviluppo, test e produzione che sono inizialmente semplici, ma potrebbero richiedere in seguito espansioni o aggiunte. È possibile utilizzare la propria licenza (BYOL) o [contattare il reparto vendite](https://www.tableau.com/it-it/about/contact#contact_sales) per ottenere un codice prodotto. Puoi aggiornare Tableau Server senza dover sostituire la tua VM. Per maggiori informazioni sull’installazione di Tableau Server usando Avvio rapido, consulta [Tableau Server su Avvio rapido AWS](https://aws.amazon.com/quickstart/architecture/tableau-server/).
    
    Per altri contenuti specializzati su Tableau Server su AWS Quick Start, consulta:
    
    - [Modernizzazione dell’analisi cloud su AWS Quick Start: Analisi end-to-end del cloud con Tableau Server](https://aws.amazon.com/it/quickstart/architecture/informatica-tableau-analytics/)
    - [Tableau Server per il sistema sanitario su AWS Quick Start: Tableau Server su AWS per carichi di lavoro HIPAA](https://aws.amazon.com/it/quickstart/architecture/tableau-server-healthcare/)
- **Tableau Server (BYOL) in AWS Marketplace**: installa un’istanza a nodo singolo di Tableau Server (BYOL) in AWS in pochi clic. Questa soluzione utilizza gli script AWS CloudFormation, che distribuiscono Tableau Server al momento del lancio per allinearsi al meglio con il funzionamento attuale degli AWS Quick Start e per garantire un’esperienza cliente uniforme.
    
    Puoi [contattare il reparto vendite](https://www.tableau.com/it-it/about/contact#contact_sales) per ottenere un codice prodotto oppure, una volta configurato e avviato Tableau Server sull’istanza Amazon EC2, puoi acquistare una licenza di Tableau Server e attivare il codice prodotto associato. Per maggiori informazioni su AWS Marketplace, consulta [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5). Le offerte Tableau Server in AWS Marketplace presentano le seguenti limitazioni:
    
    - Solo un computer, con espansione (scalabilità verticale).
    - Active Directory non presente. Solo autenticazione locale. Se hai bisogno dell’autenticazione di Active Directory, consulta [Distribuire autonomamente un singolo Tableau Server su AWS](https://help.tableau.com/current/server-linux/it-it/ts_aws_single_server.htm).
    - Possono essere distribuite in un insieme specifico di tipi e dimensioni di istanze Amazon EC2 ottimali.
    - Supporta Windows e Linux.
    - Supporta le ultime versioni di Tableau.
    - Aggiorna Tableau Server senza dover sostituire la tua VM.

Per maggiori informazioni sulle opzioni di licenza di Tableau Server, consulta [Panoramica delle licenze](https://help.tableau.com/current/server-linux/it-it/license_server_overview.htm).