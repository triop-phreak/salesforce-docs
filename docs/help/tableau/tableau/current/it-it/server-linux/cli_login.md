---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bc012ab58c1dc18e5e23d769e80a8c06ca6cb9fc071a7c92b9f17f3623ebd16c
title: tsm login
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cli_login.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b60e8b27bce78457db1ce72e4276a8392ff20d77f141c2d9b78539609134aa6c
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Passa al contenuto principale](#main-content)

# tsm login

Utilizza il comando `tsm login` per accedere a Tableau Services Manager da un nodo remoto.

Se l’account utilizzato è membro del gruppo TSM-authorized, non devi fornire le credenziali per eseguire i comandi quando esegui tsm CLI localmente. Per maggiori informazioni, consulta [Eseguire l’autenticazione con la CLI di tsm](https://help.tableau.com/current/server-linux/it-it/tsm.htm#Authenti).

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

Utilizza questo flag per considerare attendibile il certificato autofirmato nel controller TSM. Per ulteriori informazioni sull’attendibilità del certificato e le connessioni dell’interfaccia della riga di comando, consulta [Connettere i client TSM](https://help.tableau.com/current/server-linux/it-it/tsm_overview.htm#Connecti).

\-u, --username <utente>

Obbligatorio se non è attiva nessuna sessione, insieme a `-p` o `--password`.

Specifica un account utente. Se non includi questa opzione, il comando viene eseguito utilizzando le credenziali con cui hai effettuato l’accesso.