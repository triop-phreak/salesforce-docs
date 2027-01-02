---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1c34dfd9d5413e02db87fb07d844fcdd7ae46934c8f4e72423caf1d980074217
title: Panoramica della gestione licenze
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/license_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/license_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26b898a760fed04ce98341ad0c93374d046efa526c6ed92dcd36b20e2b5e5c64
description: Overview of Tableau Server licensing, activation, and deactivation.
---
[Passa al contenuto principale](#main-content)

# Panoramica della gestione licenze

Un ruolo amministrativo importante in una distribuzione di Tableau Server è l’amministratore del portale Tableau. L’amministratore del portale gestisce le licenze e i codici associati per la distribuzione di Tableau. In qualità di amministratore del portale, il primo passaggio consiste nell’acquisto delle licenze nel [Portale clienti Tableau](http://customer.tableausoftware.com/). Quando si acquistano le licenze, il portale restituirà i codici prodotto corrispondenti. Per rinnovare la licenza, visita la pagina Web per il [rinnovo di Tableau](https://www.tableau.com/it-it/support/renew).

Tableau dispone di numerosi prodotti (Desktop, Server, Prep Builder e altri). Ognuno dei prodotti Tableau richiede l’attivazione delle licenze aggiornando il software Tableau con i codici prodotto acquistati e archiviati nel portale clienti Tableau. Come amministratore che ha il compito di attivare le licenze Tableau, è importante comprendere la relazione tra licenze e codici. Vedi [Informazioni sui modelli di licenza e i codici prodotto](https://help.tableau.com/current/server-linux/it-it/license_product_keys.htm).

## Attivazione

L’attivazione è il processo di caricamento e salvataggio dei codici prodotto di Tableau in Tableau Server. Questa operazione viene eseguita tramite Tableau Services Manager (TSM). TSM è uno strumento che apporta modifiche al sistema operativo e al file system locale, pertanto richiede l’accesso amministrativo al computer locale. Un amministratore di TSM richiede autorizzazioni e un accesso diversi rispetto a un amministratore di Tableau Server, ovvero il ruolo amministrativo per il funzionamento quotidiano delle attività di Tableau Server, ad esempio l’aggiunta di utenti e siti, la gestione di progetti e autorizzazioni e così via. Per maggiori informazioni sui vari ruoli amministrativi di Tableau Server, consulta [Ruoli amministrativi](https://help.tableau.com/current/server-linux/it-it/admin.htm#Admin).

Negli argomenti seguenti viene descritto come connettersi a TSM:

- [Accedere all’interfaccia utente Web di Tableau Services Manager](https://help.tableau.com/current/server-linux/it-it/sign_in_tsm.htm)
- [Riferimento della riga di comando tsm](https://help.tableau.com/current/server-linux/it-it/tsm.htm)

### Attivazione online

Se l’installazione di Tableau Server è in grado di comunicare con Internet, è consigliabile utilizzare il metodo di attivazione online predefinito.

- Per informazioni su come eseguire l’attivazione durante il processo di installazione, consulta [Attivare e registrare Tableau Server](https://help.tableau.com/current/server-linux/it-it/activate.htm).
- Per informazioni su come attivare i codici prodotto dopo l’aggiornamento dell’abbonamento, consulta [Aggiornare la data di scadenza e gli attributi del codice prodotto](https://help.tableau.com/current/server-linux/it-it/license_refresh.htm).
- Per informazioni su come attivare i codici prodotto dopo l’aggiunta di nuove funzionalità o licenze utente acquistate, consulta [Aggiungi capacità a Tableau Server](https://help.tableau.com/current/server-linux/it-it/capacity_add.htm).

### Attivazione offline

Se Tableau Server è in esecuzione in un ambiente offline, in cui non è possibile accedere ai server licenze di Tableau su Internet, devi attivare le licenze in base al processo di attivazione offline di Tableau:

- Per informazioni su come eseguire l’attivazione offline, consulta [Attivare Tableau Server offline](https://help.tableau.com/current/server-linux/it-it/activate_off.htm).
- Per informazioni su come disattivare un codice prodotto che hai attivato utilizzando l’attivazione offline, consulta [Disattivazione offline di Tableau Server](https://help.tableau.com/current/server-linux/it-it/deactivate_off.htm).

### Attivazione persa

In alcuni casi, le attivazioni delle licenze possono avere esito negativo dopo l’attivazione della licenza. Questi errori possono verificarsi a causa di errori di connessione con i processi locali o in seguito a una modifica della configurazione della macchina virtuale o dell’hardware. Ad esempio, le modifiche del proxy, il blocco delle porte, le modifiche della rete o la modifica dell’hardware di un computer possono causare errori durante l’attivazione della licenza. Se Tableau Server non è in grado di verificare la licenza, l’operazione potrebbe essere interrotta e il server sarà in uno stato "senza licenza".

Per visualizzare i codici prodotto e lo stato della licenza di Tableau Server, esegui `tsm licenses list` e `tsm status -v`.

A seconda del codice prodotto non verificato, Tableau Server potrebbe operare in uno stato danneggiato finché il codice prodotto non è in uno stato valido. Vedi [Risoluzione dei problemi di licenza](https://help.tableau.com/current/server-linux/it-it/unlicensed.htm).

### Disattivare

Puoi attivare lo stesso codice prodotto di Tableau Server in un massimo di tre ambienti. In questo modo puoi testare Tableau Server (in ambienti sandbox o QA, ad esempio), nonché utilizzare Tableau in produzione. Per ottimizzare le attivazioni, devi disattivare il codice prodotto quando rimuovi Tableau Server da un computer o disattivi una macchina virtuale, a meno che non intendi reinstallare Tableau sullo stesso computer. In questo modo puoi utilizzare l’attivazione in un computer diverso. Se, ad esempio, sposti Tableau Server da un computer a un altro, disattiva il codice prodotto, quindi rimuovi Tableau dal computer originale. Quando installi Tableau nel nuovo computer, puoi attivare la chiave senza conflitti. Se rimuovi Tableau Server per reinstallarlo nello stesso computer, non è necessario disattivare la chiave. Tableau utilizzerà il codice quando viene reinstallato, a meno che non sia stato eseguito un comando di cancellazione con l’opzione "-l".

Vedi [Disattivare un codice prodotto](https://help.tableau.com/current/server-linux/it-it/license_deactivate.htm).

### Licenze di Tableau Server e macchine virtuali (VM)

Se stai eseguendo Tableau Server su macchine virtuali, sia in locale o nel cloud, sii consapevole delle potenziali complicazioni relative alla gestione licenze. Se stai semplicemente eseguendo l’upgrade di Tableau Server sulla macchina virtuale, non è necessario intraprendere alcuna azione aggiuntiva relativa alla gestione delle licenze. Se pianifichi di clonare la macchina virtuale per creare un nuovo ambiente di produzione o di test per l’upgrade, dovrai disattivare qualsiasi licenza di Tableau Server prima della clonazione. Se non esegui questa operazione, il nuovo ambiente della macchina virtuale si ritroverà con licenze non attendibili, causando l’esito negativo di qualsiasi tentativo di upgrade o di avvio di Tableau Server. Potresti anche raggiungere il numero massimo di attivazioni concesso per le licenze quando tenti di attivare i codici prodotto nella nuova macchina virtuale.

Per evitare problemi con la gestione licenze sulle macchine virtuali, disattiva tutte le licenze di Tableau prima di clonare una macchina virtuale o di consentirne lo spegnimento definitivo.

## Gestione delle licenze basata sull’accesso

La gestione delle licenze basata sull’accesso consente di gestire le licenze per gli utenti con ruoli Creator su Tableau Server e Tableau Cloud. Gli utenti con ruoli Explorer o Viewer non possono utilizzare questa funzionalità. Se utilizzi abbonamenti basati sui ruoli con Tableau Server o Tableau Cloud, puoi semplificare la gestione delle licenze utilizzando la gestione delle licenze basata sull’accesso per evitare di utilizzare codici prodotto distinti per Tableau Desktop e Tableau Prep Builder. Devi solo gestire uno o più codici prodotto per Tableau Server locale oppure, nel caso di Tableau Cloud, non devi gestire alcun codice prodotto.

Vedi [Gestione delle licenze basata sull’accesso](https://help.tableau.com/current/server-linux/it-it/license_lblm.htm).

## Aggiunta di utenti

Ogni utente che accede alle risorse in Tableau Server deve disporre di una licenza.

- Per informazioni sui ruoli utente e le licenze, consulta [Informazioni sui modelli di licenza e i codici prodotto](https://help.tableau.com/current/server-linux/it-it/license_product_keys.htm).
- Per informazioni su come aggiungere utenti, consulta [Aggiungere utenti a Tableau Server](https://help.tableau.com/current/server-linux/it-it/users_add.htm).
- Per informazioni su come attivare i codici prodotto dopo l’aggiunta di nuove licenze utente acquistate, consulta [Aggiungi capacità a Tableau Server](https://help.tableau.com/current/server-linux/it-it/capacity_add.htm).