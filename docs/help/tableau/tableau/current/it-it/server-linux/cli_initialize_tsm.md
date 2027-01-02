---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7a6753569759b38075e5c305d29af468f962d8733e33be5080c3d4f82b90a21
title: tsm initialize
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cli_initialize_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cli_initialize_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d1b172a2d9ede371dbcb936080bed8e329b4b69faa335785f86fe5599b132db
description: Reference for the tsm initialize command to initialize Tableau Server after applying changes.
---
[Passa al contenuto principale](#main-content)

# tsm initialize

Puoi utilizzare il comando `tsm initialize` per inizializzare Tableau Server.

**Nota:** devi applicare o eliminare le modifiche in sospeso prima di eseguire `tsm initialize` o l’inizializzazione non riuscirà. Applica le modifiche in sospeso utilizzando il comando `[tsm pending-changes apply](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-apply)`. Elimina eventuali modifiche in sospeso che non desideri applicare utilizzando `[tsm pending-changes discard](https://help.tableau.com/current/server-linux/it-it/cli_pending-changes.htm#pending-changes-discard)`.

### Riepilogo

`tsm initialize [options] [global options]`

### Opzioni

\-r,--start-server

Facoltativo. Lascia il server in esecuzione dopo l’inizializzazione.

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