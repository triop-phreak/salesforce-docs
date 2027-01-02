---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30b515877e29d7536f07eacf9446b117383b7616b3325f8636bb314ca2024f08
title: tsm reset
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cli_reset_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cli_reset_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a15c7aacdc54945b034e03d6e0ff041089136987a36f5a494b313087069d0b3
description: Reference for the tsm reset command to clear the initial admin user before creating a new one.
---
[Passa al contenuto principale](#main-content)

# tsm reset

Utilizza il comando `tsm reset` per cancellare l’amministratore iniziale in modo da poterne immetterne uno nuovo. Dopo l’esecuzione di `tsm reset`, devi eseguire nuovamente il comando `tabcmd [initialuser](https://help.tableau.com/current/server-linux/it-it/tabcmd_cmd.htm#initialu)` per creare un nuovo amministratore iniziale. Il nuovo nome non può essere lo stesso nome utente dell’utente amministratore precedente.

Per utilizzare l’utente amministratore iniziale esistente:

1. Esegui `tsm reset` per reimpostare l’utente iniziale esistente.
2. Esegui `tabcmd initialuser` per creare un nuovo amministratore iniziale.
3. Esegui `tsm reset` per reimpostare il nuovo utente amministratore.
4. Esegui `tabcmd initialuser` per ricreare l’amministratore iniziale originale.

Se la tua organizzazione utilizza Active Directory o LDAP per l’archivio identità di Tableau, l’account e la password specificati devono corrispondere a un account nella directory.

### Riepilogo

`tsm reset[option] [global options]`

### Opzione

\-d,--delete-all-sessions

Facoltativo.

Elimina tutte le sessioni utente attive quando viene reimpostato il server.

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