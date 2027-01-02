---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14998191dab0429d39d8bef223a98265a941e2a8e16654345d803d2a22ad88af
title: Eseguire la migrazione da licenza basata sui ruoli a licenza basata su core
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/licensing_migrate_from_core.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/licensing_migrate_from_core.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff529ae5a9e96d522d9c00a8a74d315b9bf01ee24c8ade069bf25c6933136ebc
description: Migrate Tableau Server from core-based to role-based licensing.
---
[Passa al contenuto principale](#main-content)

# Eseguire la migrazione da licenza basata sui ruoli a licenza basata su core

Puoi eseguire la migrazione di Tableau Server da una metrica di licenza basata su core (in cui sono conteggiati i core di processori in cui è installato Tableau Server) a una metrica di licenza basata sui ruoli (in cui sono conteggiati gli utenti denominati). Per maggiori informazioni sulle metriche di licenza, consulta [Panoramica della gestione licenze](https://help.tableau.com/current/server-linux/it-it/license_server_overview.htm#Licensing%20Overview).

## Preparare la migrazione a una licenza basata sui ruoli

Le licenze basate su core consentono un numero illimitato di utenti, compresi gli account ospite di sola visualizzazione. Ogni utente dispone di un ruolo del sito quando viene aggiunto a Tableau Server e questi utenti e ruoli del sito rimangono al momento della modifica della licenza. Poiché le licenze basate sui ruoli limitano il numero di utenti, è consigliabile verificare che le nuove licenze basate sui ruoli siano in grado di gestire il numero di utenti attualmente connessi a Tableau Server, inclusi gli utenti che utilizzano gli account ospite.

> [!IMPORTANT]
> 
> **Importante:** se le nuove licenze basate sui ruoli sono inferiori al numero totale di utenti, alcuni utenti verranno spostati nel ruolo del sito **Senza licenza**, che può comportare un utilizzo intensivo della CPU. Se si dispone di un numero elevato di utenti, i processi del server applicazioni potrebbero non essere disponibili finché non vengono elaborati tutti gli utenti. Il completamento di questa operazione potrebbe richiedere ore, pertanto è necessario pianificare di conseguenza.

Prima di eseguire la migrazione, verifica di disporre delle licenze utente e dei codici prodotto corrispondenti per consentire a tutti gli utenti di accedere a Tableau Server al termine della migrazione:

- Accedi al [Portale clienti di Tableau](http://customer.tableausoftware.com/) per verificare le licenze e copiare i codici prodotto corrispondenti.
- Per maggiori informazioni sui ruoli del sito, consulta [Impostare i ruoli sul sito degli utenti](https://help.tableau.com/current/server-linux/it-it/users_site_roles.htm).
- Per contare il numero di utenti nell’installazione di Tableau Server, esporta un elenco di utenti per contarli con uno strumento come Microsoft Excel. Per informazioni sull’esportazione di un elenco di utenti, consulta [Esportare un elenco di utenti](http://kb.tableau.com/articles/howto/exporting-user-list?lang=it-it).
- Per ridurre il carico della CPU, rimuovi gli utenti che non esistono più o che richiedono l’accesso dal tuo ambiente prima della migrazione.
- Se utilizzi Active Directory e gli utenti senza licenza rimangono sul server, la disattivazione della sincronizzazione per la migrazione potrebbe impedire la concessione automatica delle licenze ai gruppi sincronizzati.

## Eseguire la migrazione a una licenza basata sui ruoli

Per eseguire la migrazione a una licenza basata sui ruoli, è necessario arrestare Tableau Server, disattivare il codice prodotto basato su core, attivare uno o più codici prodotto basati sui ruoli e quindi avviare Tableau Server. Poiché questo processo causerà un riavvio di Tableau Server e tempo di inattività per gli utenti di Tableau Server, è consigliabile eseguire la migrazione delle licenze durante un periodo di scarso utilizzo.

1. Arresta Tableau Server:
    
    Utilizza il comando [`tsm stop`](https://help.tableau.com/current/server-linux/it-it/cli_stop_tsm.htm).
2. Disattiva i codici prodotto basati su core:
    
    Utilizza il comando [`tsm licenses deactivate`](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMDeactivate) con i codici prodotto basati su core.
3. Attiva i codici prodotto basati sui ruoli:
    
    Utilizza il comando [`tsm licenses activate`](https://help.tableau.com/current/server-linux/it-it/cli_licenses_tsm.htm#TSMActivate) con i codici prodotto basati sui ruoli.
4. Avvia Tableau Server:
    
    Utilizza il comando [`tsm start`](https://help.tableau.com/current/server-linux/it-it/cli_start_tsm.htm).

## Utilizzare licenze basate sui ruoli su un server con licenze basate su core

La versione 2018.1 di Tableau Server consente di aggiungere licenze basate sui ruoli Creator alle installazioni esistenti di Tableau Server con licenze basate su core.

**Nota:** se esegui l’upgrade di un’installazione di Tableau Server a 2018.1 senza attivare licenze basate sui ruoli, Tableau Server continuerà a funzionare come in precedenza, senza apportare modifiche all’interfaccia utente di Tableau Server o alle autorizzazioni, ad eccezione del fatto che il ruolo sul sito legacy **Viewer** viene rinominato in **Sola lettura**. Nella versione 2018.2, il ruolo del sito **Sola lettura** è stato deprecato ed è diventato nuovamente il ruolo del sito **Viewer**.

Quando le licenze **Creator** vengono introdotte in Tableau Server, tutti gli utenti Amministratore server devono avere ruoli di licenza **Creator**, che possono richiedere licenze aggiuntive. Gli amministratori possono attivare licenze **Creator** aggiuntive utilizzando il comando `tsm licenses activate` in Tableau Server per aumentare la capacità di utenti con licenza. L’attivazione di queste licenze basate sui ruoli offre una combinazione delle funzionalità concesse da licenze Creator basate sui ruoli e delle funzionalità concesse dalla licenza basata su core. Per maggiori informazioni sui diversi tipi di licenze basate sui ruoli, consulta [Licenze basate sui ruoli](https://help.tableau.com/current/server-linux/it-it/license_server_overview.htm#user-based).

**Nota:** il numero illimitato di utenti che dispongono di accesso a Tableau Server con licenze basate su core ha funzionalità equivalenti agli utenti con licenza **Explorer** con licenza basata sui ruoli. La funzionalità **Creator** è limitata ai modelli di licenza utente definiti.

Se ad esempio un’installazione Tableau Server dispone di una licenza basata su 16 core che include l’accesso ospite e aggiungi codici prodotto di licenze in abbonamento aggiornabili con 10 licenze Creator, tale server disporrà delle funzionalità seguenti:

- Un limite di 16 core di processore su hardware che eseguono Tableau Server
- Accesso guest
- Licenze Explorer/Viewer illimitate (dal numero illimitato di licenze utente fornite con una licenza core)
- 10 licenze Creator

### Esempio di completamento di una migrazione da una licenza basata su core

Per estendere l’esempio precedente: se la licenza basata su core è stata disattivata, saranno disponibili le funzionalità seguenti:

- Nessun limite per l’hardware del server
- Nessun accesso guest
- 10 licenze Creator

Se vengono aggiunte 50 licenze Explorer e 200 licenze Viewer, dopo la disattivazione della licenza basata su core, saranno disponibili le funzionalità seguenti:

- Nessun limite per l’hardware del server
- Nessun accesso guest
- 10 licenze Creator
- 50 licenze Explorer
- 200 licenze Viewer