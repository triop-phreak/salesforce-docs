---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46003fc25d5aa0a932ec8085a3df5403e573f40fac328af8bf94fc611f4187f0
title: Opzioni di distribuzione di Tableau Server su Microsoft Azure
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 434d39196f6818c0619a6ac681b88f9f502e12783e1457c97335dcf704038b09
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Opzioni di distribuzione di Tableau Server su Microsoft Azure

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

È possibile implementare Tableau Server su Microsoft Azure con la distribuzione autonoma, utilizzando Avvio rapido di Azure per la distribuzione su una singola macchina virtuale con Linux o tramite una distribuzione preconfigurata su una macchina virtuale di Azure Marketplace. Nella tabella seguente sono mostrate le differenze tra le varie opzioni.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">Distribuzione autonoma in una macchina virtuale Azure</th><th style="text-align: center;">Avvio rapido di Azure</th><th style="text-align: center;">Macchina virtuale Azure Marketplace</th></tr><tr><td>Pronto per la produzione</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td></tr><tr><td>Aggiornare Tableau senza sostituire la macchina virtuale</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td></tr><tr><td>Eseguire l’installazione in Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td></tr><tr><td>Eseguire l’installazione in Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Aumentare</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Espandere (aggiungere nodi)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td></tr><tr><td>Supporto per Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/redx.png" alt="Icona X rossa."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr><tr><td>Licenza BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/it-it/Img/greencheckmark.png" alt="Icona del segno di spunta che indica la riuscita dell’operazione."></td></tr></tbody></table>

Ciascuna delle opzioni di distribuzione è descritta più dettagliatamente di seguito:

- **Distribuisci autonomamente in una macchina virtuale Azure**: è l’opzione più flessibile che permette di personalizzare Tableau Server in base all’ambiente. Se invece vuoi avviare un sistema da eseguire solo per un breve periodo di tempo (ad esempio, a scopo di test o valutazione), utilizza Tableau Server su una macchina virtuale di Azure Marketplace.
    
    La distribuzione autonoma di Tableau Server in una macchina virtuale Azure è consigliata per ambienti di sviluppo, test e produzione che sono inizialmente semplici, ma potrebbero richiedere in seguito espansioni.
    
    Per maggiori informazioni sulla distribuzione autonoma, consulta [Self-Deploy a Single Tableau Server on Microsoft Azure](https://help.tableau.com/current/server-linux/it-it/ts_azure_single_server.htm). Per maggiori informazioni sulla distribuzione in un ambiente distribuito, consulta [Self-Deploy Tableau Server on Microsoft Azure in a Distributed Environment](https://help.tableau.com/current/server-linux/it-it/ts_azure_multiple_server.htm).
- **Tableau Server in Avvio rapido di Azure** - Installa Tableau Server utilizzando un modello di Azure Resource Manager su una macchina virtuale di Azure indipendente che esegue CentOS, Redhat Enterprise Linux (RHEL) o Ubuntu Server, con tutti gli elementi di infrastruttura richiesti. Questa strategia di distribuzione ti permette di rendere velocemente disponibile il sistema e limitare i costi complessivi.
    
    Tableau Server in Avvio rapido di Azure è consigliato per gli ambienti di sviluppo, test e produzione che sono inizialmente semplici, ma potrebbero richiedere in seguito espansioni o aggiunte. È possibile utilizzare la propria licenza (BYOL) o [contattare il reparto vendite](https://www.tableau.com/it-it/about/contact#contact_sales) per ottenere un codice prodotto. Puoi aggiornare Tableau Server senza dover sostituire la tua VM. Per maggiori informazioni sull’installazione di Tableau Server usando Avvio rapido, consulta [Tableau Server Linux Single Node](https://azure.microsoft.com/en-us/resources/templates/tableau-server-single-node/) sul sito Web di Microsoft.
- **Macchina virtuale di Azure Marketplace**: uno dei modi più veloci per utilizzare Tableau Server su Microsoft Azure, in base a un’immagine server preconfigurata, è attraverso Azure Marketplace. Questa opzione consente di installare Tableau Server su una macchina virtuale di Azure con Windows. Tableau Server in Azure Marketplace è disponibile solo usando la propria licenza (BYOL). Una volta configurato Tableau Server nella macchina virtuale Azure, puoi acquistare una licenza di Tableau Server e attivare il codice prodotto associato. Le macchine virtuali Tableau Server di Azure Marketplace sono consigliate solo per ambienti di test rapidi e proof-of-concept.
    
    Per installare una macchina virtuale di Azure Marketplace
    
    1. Vai al sito Web del portale Azure Marketplace e cerca "Tableau Server".
    2. Seleziona Tableau Server e "Crea" l’immagine.
    3. Immetti le informazioni sull’abbonamento e scegli un gruppo di risorse e un percorso di distribuzione.
    4. Seleziona le dimensioni della macchina virtuale.
    5. Configura funzionalità facoltative come il tipo di disco, l’account di archiviazione, la sottorete, ecc.
    6. Verifica la configurazione del server.
    7. Distribuisci la tua istanza di Tableau Server.

Per maggiori informazioni sulle opzioni di licenza di Tableau Server, consulta [Panoramica delle licenze](https://help.tableau.com/current/server-linux/it-it/license_server_overview.htm).