---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6cff205b92951c734427d7d60bd936be10bef4393d8015ad79a8e36376ac3887
title: tsm stop
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/cli_stop_tsm.md
canonical_url: https://help.tableau.com/current/server/it-it/cli_stop_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b09fb116862fec16a8f3417da8f3c24deb4863bd9664ab33b339d6dfe83fc81c
description: Reference for the tsm stop command to stop Tableau Server.
---
[Passa al contenuto principale](#main-content)

# tsm stop

Puoi utilizzare il comando `tsm stop` per arrestare Tableau Server. Se Tableau Server è già arrestato, questo comando non ha alcun effetto.

### Riepilogo

`tsm stop [option] [global options]`

### Opzioni

\--ignore-node-status <IDnodo>

Facoltativo.

Ignora lo stato del nodo o dei nodi specificati per determinare se il server è stato arrestato. Utile per rimuovere un nodo non funzionante. Separa più nodi con le virgole.

Ad esempio, se i nodi 2, 3 e 5 non rispondono correttamente: `tsm stop --ignore-node-status node2,node3,node5`

**Nota:** opzione aggiunta nella versione 2020.1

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