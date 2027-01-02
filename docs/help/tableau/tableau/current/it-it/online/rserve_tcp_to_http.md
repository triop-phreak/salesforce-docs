---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ccbb248bf6a142cf7ccd7cbcdaf5a9c7b53467a193561a04513ca5cebe2b672f
title: Eseguire la migrazione delle connessioni Rserve da TCP a HTTP
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/it-it/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d13c20531a60f7d4b3c2491ff359dabfa25e7992650e722e1a14e7d4157aed0
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[Passa al contenuto principale](#main-content)

# Eseguire la migrazione delle connessioni Rserve da TCP a HTTP

A partire da ottobre 2026, puoi connetterti a Rserve tramite HTTP.Prima di ottobre 2026, Tableau comunicava con Rserve solo a livello di trasporto (TCP).Una connessione Rserve tramite HTTP utilizza l’[API estensioni di analisi](https://tableau.github.io/analytics-extensions-api/), quindi offre gli stessi vantaggi di TabPy e di altre estensioni di analisi in Tableau:

- Accesso ai [calcoli del modello](https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm#directly-query-external-analytics-models) e a [Esplora funzioni personalizzate](https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm#custom-functions-explorer-for-deployed-models).
- Le richieste semplici alla tua estensione sono fino a 10 volte più veloci.
- Il limite di payload aumenta da 6 MB a 100 MB.
- Il timeout della richiesta aumenta da 30 secondi a 60 minuti.

**Nota**: non è prevista una data di deprecazione per la connessione Rserve tramite TCP, ma in futuro Rserve sarà disponibile solo tramite HTTP.Se esegui ora la migrazione, otterrai subito i vantaggi della connessione Rserve tramite HTTP e non dovrai intervenire in seguito.

La migrazione è un processo una tantum:

1. [Fase 1. Configurare un endpoint HTTP per Rserve](#step1RserveHTTP)
2. [Fase 2. Sostituire o aggiornare la connessione Rserve](#step2RserveHTTP), ovvero puoi:
    - **Creare una nuova connessione Rserve tramite HTTP**.Questo approccio ti consente di lasciare invariata la connessione esistente mentre crei e testi una nuova connessione Rserve.Per completare la migrazione, dovrai modificare le tue cartelle di lavoro una alla volta.
    - **Modificare la connessione Rserve esistente in modo che utilizzi HTTP**.Questo approccio è più rapido, ma aggiorna automaticamente la connessione per tutte le cartelle di lavoro che la utilizzano.
3. (Facoltativo) [Fase 3. Aggiornare le connessioni delle cartelle di lavoro](#step3RserveHTTP). Se scegli di creare una nuova connessione Rserve tramite HTTP, dovrai aggiornare tutte le cartelle di lavoro che utilizzano la vecchia connessione in modo che utilizzino la nuova.

Per informazioni di carattere generale sulla configurazione delle estensioni di analisi, consulta .[Configurare le connessioni con le estensioni di analisi](https://help.tableau.com/current/online/it-it/config_r_tabpy.htm)..Per informazioni sull’utilizzo delle estensioni di analisi nelle cartelle di lavoro, consulta [Passare espressioni con le estensioni di analisi](https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm) nella _Guida di Tableau Desktop e Web authoring_.

## Impatto sugli utenti

Una volta eseguita la migrazione delle connessioni Rserve a HTTP, l’impatto su autori e utenti aziendali dovrebbe essere minimo o nullo.L’esperienza di analisi non cambia, a parte il potenziale miglioramento delle prestazioni e l’accesso a Esplora funzioni.I contenuti esistenti continueranno a funzionare dopo l’aggiornamento della connessione.

## Fase 1. Configurare un endpoint HTTP per Rserve

Per eseguire la migrazione di Rserve da TCP a HTTP, sostituisci la connessione Rserve esistente con una che funzioni tramite l’API estensioni di analisi.Puoi utilizzare qualsiasi metodo, purché implementi l’API estensioni di analisi, in particolare gli endpoint `/info` e `/evaluate`.

Consigliamo [RestRserve](https://restrserve.org/), che è il metodo descritto in questa sezione.In alternativa, puoi utilizzare [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/) (in precedenza RStudio Connect) come integrazione di R, ma questo metodo richiede modifiche alle cartelle di lavoro esistenti.

Per un esempio di utilizzo di RestRserve, consulta [Esempio: RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "Esempio di RestRserve su GitHub") sul sito GitHub dell’API estensioni di analisi di Tableau.

## Fase 2. Sostituire o aggiornare la connessione Rserve

Le nuove connessioni Rserve utilizzano HTTP per impostazione predefinita.Per passare da una connessione HTTP a una TCP, seleziona Usa TCP o Usa HTTP nell’angolo in alto a destra della finestra di dialogo della connessione Rserve.L’opzione cambierà a seconda del tipo di connessione configurato.Per le connessioni HTTP predefinite, l’aspetto della finestra di dialogo è il seguente:

![Finestra di dialogo Connessione Rserve HTTP con il collegamento Usa TCP nell’angolo in alto a destra e i campi per nome della connessione, nome host, porta, nome utente e password.](/tableau/current/it-it/online/it-it/Img/rserve-http-connection-dialog.png)

Per passare a una connessione Rserve tramite HTTP, puoi scegliere uno dei due modi seguenti:

- **Creare una nuova connessione**: crea una nuova connessione indicando Rserve come tipo di connessione (l’impostazione predefinita è HTTP) e lasciando invariata la connessione TCP esistente.
    
    Con questo approccio puoi creare e testare la nuova connessione con una o più cartelle di lavoro per assicurarti che funzioni come previsto.Dovrai quindi eseguire il passaggio dalla vecchia connessione alla nuova per ogni cartella di lavoro.Una volta aggiornate tutte le cartelle di lavoro per l’utilizzo della nuova connessione, puoi eliminare quella vecchia.
    
    Per i dettagli, consulta [Configurare le connessioni con le estensioni di analisi](https://help.tableau.com/current/online/it-it/config_r_tabpy.htm#configure-analytics-extensions-settings).
    
    oppure
- **Modificare la connessione direttamente**: modifica la connessione Rserve esistente, selezionando Usa HTTP per passare da TCP a HTTP.
    
    Con questo approccio puoi aggiornare rapidamente tutte le cartelle di lavoro modificando la connessione Rserve esistente.Dopo la modifica, qualsiasi cartella di lavoro che utilizza la connessione esistente utilizzerà automaticamente la connessione aggiornata con HTTP.
    
    **Importante**: la modifica diretta della connessione implica il passaggio immediato a HTTP di ogni cartella di lavoro che utilizza la connessione.Per questo motivo, ti consigliamo di testare il nuovo endpoint HTTP utilizzando una singola cartella di lavoro prima di modificare la connessione esistente.

## Fase 3. Aggiornare le connessioni delle cartelle di lavoro

Se hai creato una nuova connessione invece di modificare quella esistente, dopo aver verificato il funzionamento della nuova connessione HTTP, aggiorna la connessione in ogni cartella di lavoro che utilizza l’estensione di analisi Rserve.Puoi eseguire questa operazione manualmente seguendo le fasi in nella Guida di Desktop e Web authoring oppure automatizzare il processo utilizzando il metodo API [Aggiornare l’estensione di analisi per la cartella di lavoro](https://help.tableau.com/current/api/rest_api/it-it/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection) (in inglese).