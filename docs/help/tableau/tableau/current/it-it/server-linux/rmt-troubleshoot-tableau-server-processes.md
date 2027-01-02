---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9114dd3215ed3dc9381d92364bbe4446b6635deede26d1503a6f12b5f1e53b03
title: Risolvere i problemi relativi allo stato sconosciuto dei processi di Tableau Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-troubleshoot-tableau-server-processes.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-troubleshoot-tableau-server-processes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 590a9ac72e84f8f8aa686e2db99ea579dba422c4b89605b02e75565fefdaaf66
description: Troubleshoot unknown status of Tableau Server processes in RMT.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Risolvere i problemi relativi allo stato sconosciuto dei processi di Tableau Server

In determinate condizioni è possibile che lo stato di un processo di Tableau Server venga segnalato come **Unknown**. Questo è spesso dovuto a una modifica nella configurazione del processo in Tableau Server che non è ancora stata aggiornata in Tableau Resource Monitoring Tool.

**Nota:** dopo l’aggiornamento di una configurazione, potrebbero essere necessari alcuni minuti per l’aggiornamento dello stato segnalato da Resource Monitoring Tool. In base all’impostazione predefinita, Resource Monitoring Tool verifica lo stato di Tableau Server ogni 15 secondi, ma potrebbe richiedere più tempo se è stato configurato per eseguire la verifica meno frequentemente.

Per risolvere questo problema, segui i passaggi proposti di seguito:

## Fase 1. Verificare le impostazioni dell’ambiente di Tableau Server

Resource Monitoring Tool si connette a Tableau Server per il monitoraggio e la raccolta dati. Se Tableau Server viene aggiornato o le credenziali scadono, Resource Monitoring Tool non sarà in grado di monitorarlo come previsto.

Per verificare che Resource Monitoring Tool sia in grado di connettersi a Tableau Server:

1. Go to **Admin** > **Environments list** page.
2. Modifica l’ambiente in cui stai riscontrando il problema.
3. Verifica che la versione selezionata di Tableau Server sia corretta. Quando aggiorni Tableau Server potrebbe essere necessario aggiornare la versione in Resource Monitoring Tool.
4. Verifica la connessione API REST di Tableau Server usando il pulsante "Test connessione".
    
    Facoltativamente, verifica la connessione del repository di Tableau usando il pulsante "Test connessione".

## Fase 2. Aggiornare computer e processi di Tableau Server

Per monitorare correttamente Tableau Server, Resource Monitoring Tool deve essere configurato con un registro completo di nomi dei computer e porte dei processi di Tableau Server. Queste informazioni vengono raccolte automaticamente durante la creazione di un nuovo ambiente, ma potrebbe essere necessario aggiornarle manualmente se si modifica la configurazione di Tableau Server.

1. Accedi alla pagina **Amministratore** > **Ambienti**.
2. Modifica l’ambiente in cui stai riscontrando il problema.
3. Verifica che l’elenco dei **server** contenga il computer del nodo/gateway iniziale di Tableau Server e tutti i computer nodo aggiuntivi.
4. Segui i passaggi indicati di seguito per verificare che ogni server sia configurato correttamente.

## Fase 3. Aggiornare il nome del computer

1. Apri questo URL di Tableau Server: _http://<your TableauServer URL>/admin/systeminfo.xml_.
2. Confronta e aggiorna la configurazione di Resource Monitoring Tool con questa pagina per accertarti che sia aggiornata:
    - Aggiorna il nome host del server in modo che corrisponda esattamente al nome dell’attributo <machine name="{NOME HOST}" />.

## Fase 4. Contattare l’assistenza

Se dopo aver seguito i passaggi indicati sopra non hai ancora risolto il problema, [contatta l’assistenza di Tableau](https://www.tableau.com/it-it/support).

## La pagina dei dettagli della sessione VizQL indica che il processo VizQL è sconosciuto

Le richieste HTTP per una vista di Tableau sono collegate al processo VizQL (l’effettivo PID VizQL) che per ultimo ha bloccato l’ID di sessione VizQL della richiesta.

In alcuni casi la ricerca di un processo VizQL (PID) corrispondente potrebbe non andare a buon fine. In tal caso, visualizzerai un messaggio nella pagina dei dettagli della sessione della vista indicante che il processo VizQL è sconosciuto.

Questo può accadere in alcuni rari casi:

- Il cluster di Tableau è stato modificato con l’aggiunta di una nuova istanza di lavoro di VizQL.
- Il numero di porta del processo VizQL è stato modificato da Tableau per evitare conflitti con un altro processo.

Se questo si verifica, accedi a Resource Monitoring Tool e passa alla schermata di amministrazione dell’ambiente. È importante controllare le definizioni dei processi dei server in uso. Assicurati che i processi VizQL siano definiti sui server previsti e che presentino i numeri di porta corretti.

## Chi può farlo

Per risolvere i problemi relativi ai processi di Tableau Server, è necessario essere sia un amministratore di Tableau Server che un amministratore di Resource Monitoring Tool.