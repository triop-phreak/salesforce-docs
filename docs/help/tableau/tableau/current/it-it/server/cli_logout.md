---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad8b6a4248e1a26246706b311eae43bab3946b5009ea79c05aef951accd8f918
title: tsm logout
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/cli_logout.md
canonical_url: https://help.tableau.com/current/server/it-it/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63998cd73e249451d42579a50bfbeb881a75ff59ffb3ce082485f6f3af11aafb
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