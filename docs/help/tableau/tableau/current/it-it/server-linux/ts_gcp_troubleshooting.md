---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e15afcd0e88119c62e98cb21b02de47ae56088ebd55fc989e4808844a067d91f
title: Risoluzione dei problemi di Tableau Server su Google Cloud Platform
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_gcp_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_gcp_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc23a3a694b80a13dc89eb68ed1e10af4414f5d1630a30ab8063ee9e750aad18
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Risoluzione dei problemi di Tableau Server su Google Cloud Platform

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

In caso di problemi con Tableau Server nella macchina virtuale Google Compute Engine (GCE) o con l’accesso a Tableau Server dopo l’installazione, consulta questi suggerimenti per la risoluzione dei problemi.

- **Impossibile accedere al server da un browser remoto**
    
    Uno o più dei seguenti problemi potrebbero impedirti di accedere al server da un browser remoto:
    
    - Accedi all’istanza e assicurati che il server sia in funzione.
    - Nella console di GCP Compute Engine, verifica di aver configurato un endpoint per consentire il traffico HTTP verso l’istanza.
- **Viene visualizzato il messaggio di errore seguente: Licenza di Tableau Server non trovata**
    
    Questo errore può verificarsi se hai chiuso le istanze senza prima disattivare la licenza. Contatta l’[assistenza di Tableau](http://www.tableau.com/it-it/support/request).
- **Tableau Server non utilizza tutti i core della CPU**
    
    Uno o più dei seguenti sintomi possono manifestarsi quando lavori con licenze basate su core di Tableau Server:
    
    - Durante l’installazione di Tableau Server, il programma di installazione potrebbe mostrare un numero di core inferiore a quello previsto per il computer che esegue Tableau Server.
    - Nella pagina Licenze di Tableau Server, il numero di core elencati in Licenze in uso è inferiore a quello previsto.
    - Quando esegui `tsm licenses list`, Tableau Server potrebbe segnalare un numero di core in uso inferiore a quello previsto.
    
    Per maggiori informazioni, consulta [Tableau Server non riconosce tutti i core](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=it-it).