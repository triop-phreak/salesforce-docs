---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20f4c506e06e12698d7a979a3bfd6d7a11432b272e981d6bf68c7a66edaebc3f
title: tsm logout
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/cli_logout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9586ff6d49cc9023c3b5276b91a5211b6c9ebd72d45d8d3a69cfee8b34817385
description: Reference for the tsm logout command to log out of Tableau Services Manager.
---
[Passa al contenuto principale](#main-content)

# tsm logout

Puoi utilizzare il comando `tsm logout` per disconnetterti da Tableau Services Manager (TSM).

### Riepilogo

`tsm logout [global options]`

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

Utilizza questo flag per considerare attendibile il certificato autofirmato nel controller TSM. Per ulteriori informazioni sull’attendibilità del certificato e le connessioni dell’interfaccia della riga di comando, consulta [Connettere i client TSM](https://help.tableau.com/v0.0/server-linux/it-it/tsm_overview.htm#Connecti).

\-u, --username <utente>

Obbligatorio se non è attiva nessuna sessione, insieme a `-p` o `--password`.

Specifica un account utente. Se non includi questa opzione, il comando viene eseguito utilizzando le credenziali con cui hai effettuato l’accesso.