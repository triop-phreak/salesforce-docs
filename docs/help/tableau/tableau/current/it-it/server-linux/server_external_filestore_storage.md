---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b43708b5730f86f0cfe0edea3d339c76a4f0dec800aa5c955d797314d5220d78
title: Archivio file esterno di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_external_filestore_storage.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_external_filestore_storage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b8877a1f891174983bc6701627173863c5fa9874c19978203ec739ae6b77e20
description: Overview of Tableau Server External File Store for storing extracts on a network share.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Archivio file esterno di Tableau Server

In questo argomento viene fornita una panoramica dell’archivio file esterno di Tableau Server.

L’archivio file di Tableau Server memorizza le estrazioni e le revisioni delle cartelle di lavoro. In genere, l’archivio file di Tableau Server è un processo integrato di Tableau Server che viene installato in locale su Tableau Server. A partire da Tableau Server 2020.1, puoi configurare Tableau Server per utilizzare un archivio esterno per memorizzare i dati dell’archivio file. L’archivio esterno deve essere una condivisione di rete, un’archiviazione file dedicata che consente a più utenti e dispositivi client eterogenei di recuperare i dati da una capacità disco centralizzata. Può essere Server Message Block (SMB) per Windows o Network File System (NFS) per le installazioni Linux. Gli utenti di una rete locale (LAN) accedono all’archiviazione condivisa tramite una connessione Ethernet standard.

Grazie a questa funzionalità, ora è possibile configurare Tableau Server in due modi:

- Installare Archivio file in locale, ovvero sui nodi di Tableau Server.
- Utilizzare un archivio file esterno (a partire dalla versione 2020.1).

## Perché utilizzare un archivio file esterno?

L’utilizzo di un archivio esterno presenta i seguenti vantaggi rispetto all’installazione di Archivio file in locale:

- **Posizione centralizzata:** quando Archivio file è installato in locale, i dati devono essere replicati su più nodi di Archivio file, con un consumo della larghezza di banda della rete. Lo spostamento dei dati in una posizione centralizzata elimina la necessità di eseguire Archivio file su più nodi in un cluster Tableau e la replica tra i nodi. Questo consente di ridurre i requisiti di spazio su disco su un singolo nodo e anche l’utilizzo della larghezza di banda della rete, poiché i dati non saranno replicati su più nodi.
- **Miglioramento dei tempi di backup:** le tecnologie snapshot sono efficienti e utilizzando il backup degli snapshot dei dati di Tableau, puoi ridurre significativamente il tempo necessario per la creazione di un backup di Tableau.

## Gestione dell’archivio file esterno

### Gestione licenze

Per configurare l'archivio file esterno, è necessario disporre delle funzionalità di Advanced Management per Tableau Server. Per maggiori informazioni, consulta [Informazioni su Tableau Advanced Management su Tableau Server](https://help.tableau.com/current/server-linux/it-it/itm_intro.htm). Se le funzionalità di Advanced Management non sono disponibili, si verificherà il seguente comportamento:

- Se tenti di configurare Tableau Server con un archivio file esterno durante l’installazione, visualizzerai un messaggio di errore ma potrai continuare con l’installazione. Archivio file di Tableau Server verrà installato localmente.
- Se stai già utilizzando un archivio file esterno e Advanced Management non è più disponibile nell'installazione in uso,, si verificherà il seguente comportamento:
    - Il server non verrà eseguito al riavvio.
    - I backup non verranno eseguiti.
    - Se le funzionalità di Advanced Management non sono più dispnibili, ma hai una licenza valida di Tableau Server, puoi migrare l’archivio file esterno all'archivio file in locale, per rendere nuovamente operativo il server. Per ulteriori informazioni su come eseguire la migrazione da un repository esterno a un repository locale, consulta [Riconfigurare l’archivio file](https://help.tableau.com/current/server-linux/it-it/server_external_filestore_storage_reconfigure.htm).

### Scenari di migrazione supportati

- Spostamento dell’archivio file installato in locale su Tableau Server in un archivio gestito esterno (Network Attached Storage).
- Spostare l’archivio file da un archivio gestito esterno in Tableau Server.

### Backup e ripristino

Il backup su Tableau Server con un archivio file esterno è diverso dal processo di creazione dei backup utilizzato quando Archivio file è installato in locale. Per maggiori informazioni su come eseguire il backup e il ripristino in Tableau Server con un archivio file esterno, consulta [Backup e ripristino con l’archivio file esterno](https://help.tableau.com/current/server-linux/it-it/server_external_filestore_storage_backup_restore.htm).

### Considerazioni sull’aggiornamento

Non è necessario eseguire operazioni speciali durante l’aggiornamento di Tableau Server configurato con un archivio file esterno. Puoi seguire il normale processo di aggiornamento.

### Considerazioni sulla disponibilità elevata

Tableau Server non gestisce o imposta la disponibilità elevata per l’archivio file esterno. Il sistema di archiviazione gestita potrebbe avere soluzioni per supportare la ridondanza e la disponibilità elevata.

## Topologia

Quando configuri Tableau Server con l’archivio file esterno, non potrai più eseguire l’archivio file in locale. La pagina di stato del server indicherà che il processo Archivio file si trova su un nodo esterno.

Quando l’archivio file è configurato esternamente a Tableau Server, il motore dati e l’archivio file non sono più nella stessa posizione. Durante la configurazione, il motore dati continuerà a essere installato automaticamente con gli altri processi, come descritto in [Motore dati di Tableau Server](https://help.tableau.com/current/server-linux/it-it/data_engine2_intro.htm), ad eccezione dell’archivio file. Tuttavia, se disponi di Tableau Server configurato con l’archivio file esterno, potrai installare il motore dati su un nodo distinto senza altri processi.

Quando l’archivio file è configurato esternamente, il motore dati accederà ai dati dell’archivio file (estrazioni) sul sistema di archiviazione in rete. Per garantire un livello di prestazioni complessivo del sistema in grado di soddisfare i requisiti, ci sono alcuni aspetti da considerare in relazione alla rete e al sistema di archiviazione. Per maggiori informazioni, consulta [Considerazioni sulle prestazioni per l’archivio file esterno](https://help.tableau.com/current/server-linux/it-it/server_external_filestore_performance.htm).

**Il diagramma seguente è una versione riepilogativa della topologia di Tableau Server con un archivio file esterno.**

![Diagramma di un cluster di Tableau Server con un bilanciatore di carico esterno, tre nodi con vari processi server e un nodo esterno per l’archiviazione dei file.](/tableau/current/it-it/server-linux/it-it/Img/tableau-server-external-filestore-topology-summary.png)

**Il diagramma seguente è una versione dettagliata della topologia di Tableau Server con un archivio file esterno e mostra tutti i processi installati in ogni nodo.**

![Diagramma che mostra l’architettura di una distribuzione di Tableau Server.](/tableau/current/it-it/server-linux/it-it/Img/tableau-server-external-filestore-topology-detailed.png)

## Successivo

[Installare Tableau Server con l’archivio file esterno](https://help.tableau.com/current/server-linux/it-it/server_external_filestore_storage_new_install.htm)

## Altri articoli in questa sezione