---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48c2bfd32f5f40fbbc38bba0e678e022bc274fe27f10b8feca48ee6e347ed1b5
title: Risoluzione dei problemi di Tableau Server su Microsoft Azure
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_azure_troubleshooting.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_azure_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea7961d35ab46e56f994e5332bca566ebc6fe65530d9b12454c09576bddd1490
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi di Tableau Server su Microsoft Azure

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

In caso di problemi con Tableau Server nella macchina virtuale Microsoft Azure o con l’accesso a Tableau Server dopo l’installazione, consulta questi suggerimenti per la risoluzione dei problemi.

- **Impossibile connettersi alla macchina virtuale utilizzando RDP**
    
    Uno o più dei seguenti problemi potrebbero impedirti di connetterti alla tua macchina virtuale usando RDP:
    
    - Assicurati di usare le credenziali corrette.
    - Scegli l’opzione **Altro utente** e inserisci le tue credenziali.
    - Assicurati di utilizzare un nome utente valido nella macchina virtuale Microsoft Azure. Ad esempio, se hai creato l’istanza con un account amministratore **mioutente**, inserisci **.\\mioutente** come nome utente nella finestra di dialogo RDP.
- **Impossibile accedere al server da un browser remoto**
    
    Uno o più dei seguenti problemi potrebbero impedirti di accedere al server da un browser remoto:
    
    - Accedi all’istanza e assicurati che il server sia in funzione.
    - Nell’istanza, apri un browser e accedere al server localmente (ad esempio, utilizzando http://localhost o http://localhost:port, dove porta è il numero di porta su cui il server è stato configurato per l’ascolto).
    - Nella dashboard di Microsoft Azure, verifica di aver configurato un endpoint per consentire il traffico HTTP verso l’istanza.
        
        **Nota:** non puoi utilizzare l’utilità di ping di Windows per testare la connettività all’istanza. L’utilità di ping segnalerà sempre un timeout quando viene utilizzata da Internet pubblico.
- **Viene visualizzato il messaggio di errore seguente: Licenza di Tableau Server non trovata**
    
    Questo errore può verificarsi se hai chiuso le istanze senza prima disattivare la licenza. Per maggiori informazioni, consulta [Errore "Tableau Server is unlicensed" dopo il riavvio di una macchina virtuale che ospita Tableau Server](https://kb.tableau.com/articles/issue/error-tableau-server-is-unlicensed-after-rebooting-virtual-aws-machine-hosting-tableau-server?lang=it-it).

- **Tableau Server non utilizza tutti i core della CPU**
    
    Uno o più dei seguenti sintomi possono manifestarsi quando lavori con licenze basate su core di Tableau Server:
    
    - Durante l’installazione di Tableau Server, il programma di installazione potrebbe mostrare un numero di core inferiore a quello previsto per il computer che esegue Tableau Server.
    - Nella pagina Licenze di Tableau Server, il numero di core elencati in Licenze in uso è inferiore a quello previsto.
    - Quando esegui `tsm licenses list`, Tableau Server potrebbe segnalare un numero di core in uso inferiore a quello previsto.
    
    Per maggiori informazioni, consulta [Tableau Server non riconosce tutti i core](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=it-it).
- **Prestazioni lente in Tableau Server installato in una macchina virtuale Microsoft Azure con Windows**
    
    Dopo l’installazione di Tableau Server in una macchina virtuale Azure con Windows, potrebbero verificarsi problemi di prestazioni o instabilità del sistema.
    
    - Verifica che la macchina virtuale che esegue Azure soddisfi i requisiti minimi di sistema per il Tableau Server.
    - Per ottenere prestazioni ottimali, installa Tableau Server su dischi a bassa latenza. Per maggiori informazioni sulla configurazione della macchina virtuale con dischi a bassa latenza, consulta [Archiviazione Premium ad alte prestazioni e dischi gestiti per macchine virtuali](https://docs.microsoft.com/it-it/azure/storage/common/storage-premium-storage) nel sito Web di Microsoft Azure.