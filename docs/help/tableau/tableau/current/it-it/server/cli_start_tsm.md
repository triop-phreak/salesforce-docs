---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7c9304fb3d2b31175123ed956b66bf81b32f13ef6f717106ad2e38932ef4e675
title: tsm start
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/cli_start_tsm.md
canonical_url: https://help.tableau.com/current/server/it-it/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4473b6cbe4d952ee391b198546fcd902b55c55871d04662be06adb0289e9bc6
description: Reference for the tsm start command to start Tableau Server.
---
[Passa al contenuto principale](#main-content)

# tsm start

Puoi utilizzare il comando `tsm start` per avviare Tableau Server. Se il server è già in esecuzione, questo comando non ha alcun effetto.

### Riepilogo

`tsm start [option][global options]`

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

`--password "my password"`

\-s, --server https://<hostname>:8850

Facoltativo.

Utilizza l’indirizzo specificato per Tableau Services Manager. L’URL deve iniziare con `https`, includere la porta 8850 e usare il nome del server, non l’indirizzo IP. Ad esempio, `https://<tsm_hostname>:8850`. Se non viene specificato nessun server, si presume `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Facoltativo.

Utilizza questo flag per considerare attendibile il certificato autofirmato nel controller TSM. Per ulteriori informazioni sull’attendibilità del certificato e le connessioni dell’interfaccia della riga di comando, consulta [Connettere i client TSM](https://help.tableau.com/current/server/it-it/tsm_overview.htm#Connecti).

\-u, --username <utente>

Obbligatorio se non è attiva nessuna sessione, insieme a `-p` o `--password`.

Specifica un account utente. Se non includi questa opzione, il comando viene eseguito utilizzando le credenziali con cui hai effettuato l’accesso.