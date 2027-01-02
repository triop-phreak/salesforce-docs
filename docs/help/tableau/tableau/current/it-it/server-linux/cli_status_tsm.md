---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b63120c5b985c2aca4f58c91399b5368cd67798900afa37ee7aa8721a961e0ad
title: tsm status
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cli_status_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cli_status_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d784000ee91851cc8cfcc56c528ed998a8c4f4c89c91c47b44f02c822ec465f1
description: Reference for the tsm status command to display the status of Tableau Server services and nodes.
---
[Passa al contenuto principale](#main-content)

# tsm status

Puoi utilizzare il comando `tsm status` per visualizzare lo stato di Tableau Server e dei singoli servizi (processi) eseguiti come parte di Tableau Server.

### Riepilogo

`tsm status [global options]`

### Opzioni

\-v, --verbose

Facoltativo.

Visualizza lo stato di ogni nodo del gruppo di Tableau Server.

`tsm status` restituirà uno dei seguenti stati possibili per un nodo di Tableau Server:

- `RUNNING`: il nodo è in esecuzione senza stati di errore per qualsiasi servizio o processo.
- `DEGRADED`: il nodo è in esecuzione con uno o più servizi primari, ad esempio il repository, in uno stato di errore. Se si dispone di una singola istanza del servizio di messaggistica e questa si guasta, Tableau Server continuerà a funzionare, ma lo stato verrà visualizzato come danneggiato e i messaggi di evento potrebbero andare persi. Per maggiori informazioni, consulta [Servizio di messaggistica di Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_process_messaging_service.htm).
- `ERROR`: tutti i servizi o i processi primari sono in uno stato di errore nel nodo.
- `STOPPED`: il nodo è arrestato, senza stati di errore.

Quando viene eseguito `tsm status` con l’opzione `--verbose`, TSM restituisce uno stato per ogni singolo servizio (processo). I possibili messaggi di stato includono:

- `is running`: il servizio è in esecuzione.
- `status is unavailable`: lo stato non può essere determinato, ad esempio durante l’avvio dei servizi.
- `is in a degraded state`: il servizio è in esecuzione, ma ha restituito errori. Questo stato indica che il servizio non è stato installato correttamente, non è stato configurato o non è riuscito per qualche motivo.
- `is in an error state`: il servizio è in esecuzione, ma ha restituito errori. Questo stato indica che il servizio non è stato installato correttamente oppure non è stato configurato.
- `is synchronizing`: il processo Archivio file è in fase di sincronizzazione con un’altra istanza di Archivio file.
- `is decommissioning`: è in corso la disattivazione del processo Archivio file.
- `is running (Active Repository)`: il repository attivo è in esecuzione. Questo è lo stato previsto.
- `is running (Passive Repository)`: il repository passivo è in esecuzione. Questo è lo stato previsto quando sono configurati due repository.
- `is stopped`: il servizio è arrestato. Ciò non significa che un servizio sia in uno stato di errore o che si sia verificato un problema. Alcuni servizi vengono eseguiti solo quando necessario (ad esempio, il servizio Manutenzione database).

## Opzioni globali

\-h, --help

Facoltativo.

Mostra il comando guida.

\-p, --password <password>

Obbligatorio, insieme a `-u` o `--username` se non è attiva nessuna sessione.

Specifica la password per l’utente specificato in `-u` o `--username`.

Se la password include spazi o caratteri speciali, inseriscila tra virgolette:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Facoltativo.

Utilizza l’indirizzo specificato per Tableau Services Manager. L’URL deve iniziare con `https`, includere la porta 8850 e usare il nome del server, non l’indirizzo IP. Ad esempio, `https://<tsm_hostname>:8850`. Se non viene specificato nessun server, si presume `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Facoltativo.

Utilizza questo flag per considerare attendibile il certificato autofirmato nel controller TSM. Per ulteriori informazioni sull’attendibilità del certificato e le connessioni dell’interfaccia della riga di comando, consulta [Connettere i client TSM](https://help.tableau.com/current/server-linux/it-it/tsm_overview.htm#Connecti).

\-u, --username <utente>

Obbligatorio se non è attiva nessuna sessione, insieme a `-p` o `--password`.

Specifica un account utente. Se non includi questa opzione, il comando viene eseguito utilizzando le credenziali con cui hai effettuato l’accesso.