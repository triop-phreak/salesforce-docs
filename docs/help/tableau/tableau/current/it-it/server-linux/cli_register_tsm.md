---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 37f79dfc3302af9429de5aceb7f8bcddae70677279e59562b45f4ff380f35035
title: tsm register
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ecc51c0e93015ab9cdf8d9ab872cba637a9e8eec67e24f0a655756626944819
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[Passa al contenuto principale](#main-content)

# tsm register

Puoi utilizzare il comando `tsm register` per registrare Tableau Server. Questo comando consente di visualizzare il modello di file di registrazione (utilizzando l’opzione `--template`) o di fornire il percorso di un file di registrazione completato (utilizzando l’opzione `--file`). Quando chiami il comando `tsm register`, devi utilizzare una di queste due opzioni.

### Riepilogo

`tsm register --template | --file <registration-filename> [global options]`

### Opzioni

\--file <nomefile-registrazione>

Obbligatorio.

Percorso del file contenente i dati di registrazione.

\--template

Obbligatorio.

Visualizza il modello del file di registrazione.

### Campi della registrazione

Il file di registrazione contiene questi campi.

`first_name`

Nome della persona che registra Tableau Server.

`last_name`

Cognome della persona che registra Tableau Server.

`phone`

Numero di telefono della persona da contattare per questa registrazione.

`email`

Indirizzo e-mail della persona da contattare per questa registrazione.

`company`

Nome dell’organizzazione che registra Tableau Server.

`industry`

Settore dell’organizzazione.

`company_employees`

Numero di dipendenti nell’organizzazione.

`department`

Reparto della persona che regista Tableau Server all’interno dell’organizzazione.

`title`

Qualifica della persona che registra Tableau Server.

`city`

Città in cui si trova l’organizzazione o la persona che effettua la registrazione.

`state`

Stato o provincia in cui si trova l’organizzazione o la persona fisica che effettua la registrazione.

`zip`

Codice postale o di avviamento postale in cui si trova l’organizzazione o la persona fisica che effettua la registrazione.

`country`

Paese in cui ha sede l’organizzazione o la persona che effettua la registrazione.

`opt_in`

Ti permette di indicare la tua preferenza in merito alla ricezione delle comunicazioni di marketing da Tableau. Il valore predefinito è `false` per molti paesi. Le leggi specifiche del paese possono influire sull’impostazione predefinita di questo campo. Per maggiori informazioni, consulta [Informazioni sulla privacy](https://www.salesforce.com/it/company/legal/privacy/) sul sito Web di Salesforce.

`eula`

Conferma l’accettazione del Contratto di licenza con l’utente finale (EULA). Il valore predefinito è `accept`. Devi accettare l’EULA per utilizzare Tableau Server. Se non lo accetti, non potrai eseguire Tableau Server.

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