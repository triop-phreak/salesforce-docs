---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1d167aabd63e5d1e19a66a090b69503e3399e41c1b5237e872245b641a923e6
title: Considerazioni sulle prestazioni per l’archivio file esterno
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/server_external_filestore_performance.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/server_external_filestore_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0a552d5c71d3325976810545538f47d761fe79d4e1217361a19d2d57ab46066
description: Understand performance considerations for External File Store on Tableau Server.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Considerazioni sulle prestazioni per l’archivio file esterno

Questo argomento elenca i fattori da considerare quando si dispone dell’archivio file esterno per assicurarsi di ottenere prestazioni ottimali.

In questo scenario in cui l’archivio file è configurato esternamente a Tableau Server, le estrazioni vengono memorizzate su una condivisione di rete. Ciò significa che Tableau Server accederà a questi dati attraverso la rete. Per garantire prestazioni ottimali, sono consigliabili i seguenti elementi:

- Utilizza un sistema di archiviazione di livello enterprise per garantire l’affidabilità e prestazioni elevate di accesso ai dati.
- Il sistema di archiviazione deve supportare un numero sufficiente di operazioni IOPS di lettura:
    - Utilizza unità SSD (Solid State Drive). Se l’uso di dischi rotanti è l’unica opzione, utilizza i più veloci e il maggior numero di dischi possibile.
- L’infrastruttura di rete supporta quanto segue:
    
    - Connessione Ethernet da almeno 10 GB per supportare trasferimenti di dati ad alta velocità tra Tableau Server e il sistema di archiviazione.
    - Non più di 10 millisecondi di latenza di archiviazione tra Tableau Server e il sistema di archiviazione.
    
    Le raccomandazioni precedenti sono basate sui test effettuati dal team di Tableau. Gli specifici requisiti e le prestazioni possono variare. È consigliabile creare benchmark per valutare le prestazioni e determinare i requisiti delle risorse.
    
    Al momento della creazione dei benchmark, considera le prestazioni complessive di Tableau Server, tenendo presenti i tempi di caricamento delle cartelle di lavoro come una delle metriche chiave. Ciò è particolarmente rilevante per questa configurazione, poiché l’archivio file esterno influisce soprattutto sulle cartelle di lavoro basate su estrazioni.
    
    Puoi usare [Tabjolt](https://github.com/tableau/tabjolt) per eseguire i tuoi benchmark.

## Chi può farlo

Gli amministratori di Tableau Server monitorano le prestazioni di Tableau Server. Esistono tuttavia considerazioni relative alla rete, all’hardware e all’archiviazione che potrebbero richiedere l’accesso per apportare modifiche alla configurazione di queste risorse. Puoi anche scegliere di collaborare con l’amministratore della rete per apportare modifiche se non hai accesso a queste risorse.