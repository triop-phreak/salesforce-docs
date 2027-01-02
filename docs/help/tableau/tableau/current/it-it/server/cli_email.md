---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 165d863f93806f610d85aece53c741620d3fb67eaed7de333bc85c032f4c2f8d
title: tsm email
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/cli_email.md
canonical_url: https://help.tableau.com/current/server/it-it/cli_email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a1e2a64a705aadf1902c7062c24d8cede503b69561059353134df7190c943a4
description: Reference for the tsm email command to view and test the Tableau Server SMTP configuration.
---
[Passa al contenuto principale](#main-content)

# tsm email

Utilizza il comando `tsm email` per visualizzare e verificare la configurazione SMTP.

Per maggiori informazioni sulla configurazione SMTP, consulta [Configurare l’impostazione SMTP](https://help.tableau.com/current/server/it-it/config_smtp.htm).

## tsm email test-smtp-connection

Esegui questo comando per testare la connessione STMP. Durante l’esecuzione, TSM tenterà di stabilire una connessione con il server SMTP configurato per Tableau Server. TSM restituisce anche lo stato della connessione e i dettagli della configurazione SMTP.

In alcuni casi, il comando restituirà uno stato false-positive. Ad esempio, se il server SMTP Postfix è impostato per richiedere TLS, ma Tableau Server non è configurato per TLS, la connessione verrà stabilita e TSM segnalerà una connessione riuscita. Tuttavia, in questo scenario, Postfix in realtà rifiuta il messaggio e-mail dopo la connessione a TSM.

### Riepilogo

`tsm email test-smtp-connection [global options]`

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