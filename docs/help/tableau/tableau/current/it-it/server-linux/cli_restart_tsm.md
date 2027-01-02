---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a92959b9cb490d45b4ecef24a202394b878a2a5ec0a1ef482e85f8e7e9cea993
title: tsm restart
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cli_restart_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6869fceb4851c1004cc7383c139cda4bb1ade3f1d45d63117f1c3e8f3e7da48c
description: Reference for the tsm restart command to stop and restart Tableau Server.
---
[Passa al contenuto principale](#main-content)

# tsm restart

Puoi utilizzare il comando `tsm restart` per riavviare Tableau Server. Il comando arresta il server, se necessario, e quindi lo avvia.

### Riepilogo

`tsm restart [global options]`

### Opzione

\--request-timeout <timeout in secondi>

Facoltativo.

Attende il tempo specificato per il completamento del comando. Il valore predefinito è 1.800 (30 minuti).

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