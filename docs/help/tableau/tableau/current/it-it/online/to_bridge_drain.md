---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27ae4d8975850b8dbfdc16aa63f020d5c0b98b3a9fbd3b1b55adddc9fbae201e
title: Svuotare un client Bridge per Linux prima dell’arresto
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/it-it/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de4930a5e0c9696a38d0d3558c0b0873304f95815a140dcc2a5427244bf192b0
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Svuotare un client Bridge per Linux prima dell’arresto

Quando esegui Tableau Bridge su Linux in contenitori o cluster, utilizza la funzionalità di svuotamento per completare gli aggiornamenti delle estrazioni attivi prima dell’arresto del client.

Lo svuotamento è facoltativo.Puoi attivarlo nella configurazione del client Bridge.Se lo svuotamento è abilitato e viene avviato un arresto normale del contenitore, il client deve prima completare il lavoro di estrazione dell’origine dati pubblicata in corso entro il limite di tempo che hai impostato.Un arresto forzato (ad esempio con `docker kill` o `SIGKILL`) non avvia lo svuotamentoma arresta immediatamente il processo.

Se lo svuotamento è abilitato ed esegui un comando di arresto normale, il client passa allo stato di svuotamento e cessa immediatamente di accettare, accodare o pianificare qualsiasi nuova attività di aggiornamento dell’estrazione.Il client continua a elaborare tutti gli aggiornamenti dell’estrazione dell’origine dati pubblicata in corso in quel momento o già presenti in coda.Se tutti gli aggiornamenti in esecuzione e in coda vengono completati prima del timeout, il processo di Bridge si arresta immediatamente.Se il timeout viene raggiunto prima, Bridge interrompe l’attesa e si arresta.Gli aggiornamenti ancora in esecuzione in quel momento non vengono completati e Tableau Cloud li mostra come non riusciti in modo che tu possa rieseguirli.Per evitare aggiornamenti incompleti al momento dell’arresto, imposta il timeout in modo che sia superiore alla durata abituale dell’aggiornamento più lungo.

Per informazioni generali sulla gestione dei client e dei pool Bridge, consulta [Gestire i pool](https://help.tableau.com/current/online/it-it/to_bridge_manage.htm).Per i problemi del client, consulta [Risolvere i problemi di rete privata](https://help.tableau.com/current/online/it-it/to_bridge_troubleshoot.htm).

## Prerequisiti

Lo svuotamento di un client Bridge per Linux richiede:

- L’esecuzione del client Bridge per Linux sul computer o sull’immagine del contenitore.
- L’accesso in scrittura al file JSON di configurazione del client (`TabBridgeClientConfiguration.txt`, disponibile nella cartella Configuration del client).
- L’arresto del contenitore o del pod tramite il runtime o l’orchestratore del contenitore (ad esempio, `docker stop`, `podman stop` o l’eliminazione o il ridimensionamento verso il basso del pod Kubernetes).
- L’impostazione di un timeout di arresto del contenitore (periodo di tolleranza) che sia superiore al timeout configurato per lo svuotamento,idealmente di qualche minuto, per evitare l’interruzione degli aggiornamenti.Se il periodo di tolleranza è inferiore a `drainingTimeOutInSeconds`, il runtime effettua un arresto forzato del contenitore prima del completamento dello svuotamento e gli eventuali aggiornamenti in esecuzione vengono annullati.

## Svuotare il client

### Fase 1. Attivare lo svuotamento e impostare un timeout

1. Apri il file di configurazione del client Bridge per Linux (`TabBridgeClientConfiguration.txt`) per la tua distribuzione.
2. Aggiungi un oggetto `drainingSettings` o modifica quello esistente.
    
    - Imposta `enableDraining` su `true`.
    - Imposta `drainingTimeOutInSeconds` sul tempo massimo in secondi che il client può impiegare per lo svuotamento prima di arrestarsi.I valori consentiti sono compresi tra 60 e 14400 (da 1 minuto a 4 ore).I valori inferiori a 60 secondi vengono aumentati automaticamente a 60 secondi.I valori superiori a 14400 secondi (4 ore) vengono diminuiti automaticamente a 14400 secondi.Quando si verifica questa modifica, viene registrato un avviso.
3. Salva il file.
4. Riavvia o ridistribuisci il client Bridge.

Esempio

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

Valore predefinito quando la funzionalità non è configurata:

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">Impostazione</th><th style="font-weight: bold;">Valore predefinito</th></tr><tr><td><code>enableDraining</code></td><td>false (svuotamento disattivato)</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1.800 (30 minuti)</td></tr></tbody></table>

### Fase 2. Arrestare il client per avviare lo svuotamento

Lo svuotamento inizia quando il processo Bridge riceve un segnale `SIGTERM` o `SIGINT`.Comandi come `docker stop`, `podman stop` e l’eliminazione del pod Kubernetes inviano un segnale `SIGTERM` per tuo conto.Se esegui Bridge direttamente su un host anziché in un contenitore, per attivare lo svuotamento invia `SIGTERM` direttamente al processo Bridge.

**Nota:** un comando di arresto forzato (ad esempio `docker kill`, `kill -9` o l’impostazione di un periodo di tolleranza pari a `0`) inviano un segnale `SIGKILL`.`SIGKILL` non può essere gestito dall’applicazione, che ignora lo svuotamento e annulla immediatamente gli aggiornamenti dell’estrazione in esecuzione.

I periodi di tolleranza predefiniti dell’orchestratore sono brevi, pertanto devi aumentarli esplicitamente in modo che siano superiori al valore di `drainingTimeOutInSeconds`.È consigliabile aumentarli di qualche minuto per consentire un arresto pulito al termine dell’ultimo processo:

- **Docker** o **Podman**: passa il flag `--time <seconds>` (valore predefinito: 10 secondi).
- **Kubernetes**: imposta `terminationGracePeriodSeconds` nella specifica del pod (valore predefinito: 30 secondi).

### Fase 3. Verifica dell’esecuzione dello svuotamento

Per verificare che lo svuotamento abbia avuto esito positivo, utilizza uno dei seguenti metodi:

- **Log del client**: controlla l’output del log `TabBridgeClientConfiguration.txt` per le voci seguenti:
    
    - `enableDraining=true; beginning graceful drain`: conferma che lo svuotamento è stato avviato.Se invece vedi `enableDraining=false`, l’impostazione non è stata applicata e Bridge si è arrestato immediatamente senza svuotamento.
    - `BridgeDrainMetrics: outcome=natural`: indica che tutti i processi sono stati completati prima del timeout e che il processo si è concluso correttamente.
    - `BridgeDrainMetrics: outcome=wait_elapsed`: indica che il timeout è stato raggiunto prima del completamento di tutti i processi.Eventuali aggiornamenti ancora in esecuzione in quel momento non sono stati completati.
    
    Se il parametro `drainingTimeOutInSeconds` che hai configurato era esterno all’intervallo consentito, verifica anche l’eventuale presenza di avvisi relativi alle regolazioni automatiche del timeout.
- **Stato di Bridge**: controlla la pagina Processi o Estrazioni Bridge in Tableau Cloud per verificare che i processi in corso siano stati completati prima dell’arresto del client.I processi non completati prima dell’arresto sono visualizzati come non riusciti e possono essere rieseguiti manualmente.

Per risolvere i problemi relativi allo svuotamento, consulta [Risoluzione dei problemi di svuotamento](https://help.tableau.com/current/online/it-it/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues).