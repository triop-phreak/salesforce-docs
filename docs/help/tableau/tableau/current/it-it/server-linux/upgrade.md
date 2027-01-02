---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d8a1c083ae50624a277b92d50944e6c62b93d13aa78180bdc8bbab99fbd2c7d
title: Panoramica dell’aggiornamento di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdf12f02fe23b1a2296234945c40aefc1e214445cd8d1a7b487d139652980186
description: Overview of upgrading Tableau Server on Windows.
---
[Passa al contenuto principale](#main-content)

# Panoramica dell’aggiornamento di Tableau Server

Negli argomenti di questa sezione sono contenute informazioni utili per l’upgrade di un’installazione esistente di Tableau Server su Linux. Vengono descritte le procedure di pianificazione e verifica consigliate da eseguire prima di completare l’aggiornamento. Gli articoli includono le best practice e, quando sei pronto per l’aggiornamento, i passaggi per aggiornare un’installazione a nodo singolo o a più nodi. Ove possibile, indichiamo potenziali problemi e ti aiutiamo a evitarli.

**Nota:** utilizza [Esplorazione versioni di Tableau](https://public.tableau.com/shared/5KQPJ6NKC?:display_count=n&:origin=viz_share_link) per cercare funzionalità in Tableau Desktop, Server e Prep o per visualizzare un elenco completo delle funzionalità, confrontando la tua versione attuale di Tableau con una successiva.

Stai cercando Tableau Server su Windows? Vedi [Panoramica dell’aggiornamento di Tableau Server](https://help.tableau.com/current/server/it-it/upgrade.htm "Apre l’argomento in una nuova scheda del browser").

### Upgrade dei sistemi operativi dei computer

**Importante:** gli upgrade della versione principale del sistema operativo o del kernel del sistema Linux (ad esempio: da RHEL 7.x a RHEL 8.x) devono essere effettuati utilizzando le linee guida Blue/Green. **Non eseguire un upgrade della versione principale direttamente su un computer su cui è già in esecuzione Tableau Server.** Anche se si seguono le fasi indicate di seguito, Tableau Server sarà in uno stato instabile se si avvia.  
  
**Se esegui l’upgrade della versione principale del sistema operativo direttamente su un computer che esegue Tableau Server, l’installazione di Tableau Server non sarà più supportata.**  
  
Per dettagli sugli upgrade Blue/Green, consulta [Utilizzo di un approccio Blue/Green per l’upgrade di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server-upgrade-blue-green.htm).

Se stai eseguendo l’upgrade del sistema operativo del computer di Tableau Server o dei nodi di un cluster, assicurati di rivedere e seguire le best practice per gli upgrade. **Gli upgrade critici (ad esempio:** **da RHEL 7.x a RHEL 8.x****) devono essere eseguiti seguendo le linee guida Blue/Green.** Per maggiori dettagli, consulta [Migliori pratiche per l’aggiornamento del computer di Tableau Server](https://help.tableau.com/current/server-linux/it-it/upgrade_best_practices_server.htm) e [Utilizzo di un approccio Blue/Green per l’upgrade di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server-upgrade-blue-green.htm).

**Importante:** a partire dalla versione 2026.3, Tableau Server installa servizi che richiedono l’estensione pgvector nel database PostgreSQL (repository).Questa viene già installata a partire da Tableau Server versione 2026.2, ma se utilizzi un repository esterno, potrebbe essere necessario installare e configurare l’estensione pgvector separatamente.Per dettagli, consulta [Informazioni su Tableau Server e l’estensione pgvector in PostgreSQL](https://help.tableau.com/current/server-linux/it-it/server_repository_pgvector.htm).

## Scegliere il percorso di aggiornamento

### Upgrade Blue/Green

Gli upgrade Blue/Green sono un tipo speciale di approccio all’upgrade che fornisce tempi di inattività minimi, ma richiede un team IT esperto e risorse per l’implementazione. Non sono adatte a tutte le organizzazioni, ma possono rappresentare la soluzione di upgrade giusta per chi dispone delle competenze tecniche e del personale adeguati. Per maggiori informazioni, consulta [Utilizzo di un approccio Blue/Green per l’upgrade di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server-upgrade-blue-green.htm).

### Upgrade sul posto

Per le fasi di upgrade di Tableau Server su Linux, consulta [Upgrade di Tableau Server (Linux)](https://help.tableau.com/current/server-linux/it-it/sug_plan.htm).

## Altri articoli in questa sezione