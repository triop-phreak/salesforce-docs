---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aee00a0a2d3ce657605490219cf1fdad9002b03fd84604914decfaa99c5cd2a5
title: tsm login
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/server-linux/cli_login.md
canonical_url: https://help.tableau.com/v0.0/server-linux/it-it/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce7b7e2fad0f6a37d67b6ff7af1669e77cebb5e0e061e1b9ea9c75fb0f97ed8e
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Passa al contenuto principale](#main-content)

# tsm login

Utilizza il comando `tsm login` per accedere a Tableau Services Manager da un nodo remoto.

Se l’account utilizzato è membro del gruppo TSM-authorized, non devi fornire le credenziali per eseguire i comandi quando esegui tsm CLI localmente. Per maggiori informazioni, consulta [Eseguire l’autenticazione con la CLI di tsm](https://help.tableau.com/v0.0/server-linux/it-it/tsm.htm#Authenti).

### Riepilogo

`tsm login [global options]`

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