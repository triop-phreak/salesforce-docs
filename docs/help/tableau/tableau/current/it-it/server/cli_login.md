---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96ee492492c1279e1e58ed84b91d07d43b5645ea9c52f1ba7fd48a7190f7abda
title: tsm login
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/cli_login.md
canonical_url: https://help.tableau.com/current/server/it-it/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b15a97a7d716e75e2a951a216c2ae7424228637542d6ed174218d051577851e
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Passa al contenuto principale](#main-content)

# tsm login

Utilizza il comando `tsm login` per accedere a Tableau Services Manager da un nodo remoto.

Se l’account utilizzato è membro del gruppo TSM-authorized, non devi fornire le credenziali per eseguire i comandi quando esegui tsm CLI localmente. Per maggiori informazioni, consulta [Eseguire l’autenticazione con la CLI di tsm](https://help.tableau.com/current/server/it-it/tsm.htm#Authenti).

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