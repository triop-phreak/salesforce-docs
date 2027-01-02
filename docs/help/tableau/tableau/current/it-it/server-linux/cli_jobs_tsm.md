---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2676779489ce3662abe0c8615edb235df01a98da24aea67482977bdd4f1742d
title: tsm jobs
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cli_jobs_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cli_jobs_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 59a79799d3590663847715cf006b4c39f08b0894827a37097a4563ddce5f41f2
description: Reference for tsm jobs commands to list, reconnect to, and cancel Tableau Server jobs.
---
[Passa al contenuto principale](#main-content)

# tsm jobs

Puoi utilizzare i comandi `tsm jobs` per elencare, riconnettere e annullare i processi.

- [cancel](#tsm)
- [list](#tsm2)
- [reconnect](#tsm3)

## tsm jobs cancel

Annulla un processo nel server. Qualsiasi processo può essere annullato prima che inizi l’esecuzione (quando è in coda). Solo alcuni processi possono essere annullati quando sono già in esecuzione: Pulizia, Disattiva archivio file, Genera backup, Riavvia server, Avvia server. Per maggiori informazioni sull’annullamento dei processi, consulta [Annullare i processi TSM](https://help.tableau.com/current/server-linux/it-it/tsm-jobs-cancel.htm).

### Riepilogo

`tsm jobs cancel --id <jobID> [global options]`

### Opzioni

\-i,--id <IDprocesso>

Obbligatorio.

ID del processo da annullare.

## tsm jobs list

Elenca i processi asincroni nel server.

### Riepilogo

`tsm jobs list [--status <status>] [global options]`

### Opzioni

\-t,--status <stato>

Facoltativo.

Filtra i processi corrispondenti allo stato specificato.

## tsm jobs reconnect

Riconnette a un processo asincrono per visualizzarne lo stato. Se non viene specificato alcun ID processo, si riconnette all’ultimo processo.

### Riepilogo

`tsm jobs reconnect[--id <jobID>] [global options]`

### Opzioni

\-i,--id <IDprocesso>

Facoltativo.

Specifica l’ID del processo da ricollegare.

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