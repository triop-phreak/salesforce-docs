---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0da138b39a9ced2f61aa29532c63a910447a4a2fcee857896390931cb0afe31e
title: tsm settings
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/cli_settings_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/cli_settings_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3cde39b07439caa91ea9edf78ede8b2db18b9330e654c87e67b272fcb805f5bc
description: Reference for tsm settings commands to export and import Tableau Server configuration values.
---
[Passa al contenuto principale](#main-content)

# tsm settings

Puoi utilizzare i comandi `tsm settings` per esportare (ottenere) e importare (impostare) i valori di configurazione.

- [tsm settings clone](#TSMSettingsClone)
- [tsm settings export](#TSMExport)
- [tsm settings import](#TSMSet)

**Importante**: il file di configurazione del server cui si fa riferimento in questo argomento include una copia del file archivio chiavi master utilizzato per crittografare i segreti di configurazione. Consigliamo di adottare misure aggiuntive per proteggere il file di configurazione dei nodi mediante i meccanismi descritti nella sezione [Proteggere i segreti per le operazioni di importazione ed esportazione](https://help.tableau.com/current/server-linux/it-it/security_secret_storage.htm#Securing).

## tsm settings clone

Crea un "payload di clonazione" costituito dalla configurazione e dalla topologia di installazione di Tableau Server, inclusi servizi esterni e porte. È possibile usare questo payload per ricreare una copia esatta dell’installazione di Server. Questo comando è pensato per funzionare al meglio con un’installazione di Server che include un repository esterno e un archivio file esterno. Per informazioni dettagliate sull’utilizzo del playload di clonazione per creare una copia di un’installazione, consulta [Clonare Tableau Server](https://help.tableau.com/current/server-linux/it-it/server_clone.htm).

### Riepilogo

`tsm settings clone --output-directory <output-directory> [global options]`

### Opzioni

\-d, --output-directory <output-directory>

Obbligatorio.

Specifica il percorso in cui verrà scritto il payload di clonazione.

## tsm settings export

Esporta la configurazione e la topologia corrente del server in un file.

I file seguenti non vengono esportati o importati con il comando `tsm settings import` o `tsm settings export`. È necessario gestire questi file manualmente:

- File di certificato SAML
- File di chiave SAML
- File di metadati IdP SAML
- OpenID.static.file
- Kerberos.keytab file
- File keytab Kerberos LDAP
- File di configurazione Kerberos LDAP
- File di certificato di SSL reciproca
- File di revoca di certificato di SSL reciproca
- File di personalizzazione logo intestazione
- File di personalizzazione logo accesso
- File di personalizzazione logo compatto

### Riepilogo

`tsm settings export --output-config-file <path/to/output_file.json> [global options]`

### Opzioni

\-f, --output-config-file <file>

Obbligatorio.

Specifica il percorso e il nome del file creato da questa operazione.

## tsm settings import

Importa la configurazione o la topologia del server.

I file seguenti non vengono esportati o importati con il comando `tsm settings export` o `tsm settings import`. È necessario gestire questi file manualmente:

- File di certificato SAML
- File di chiave SAML
- File di metadati IdP SAML
- OpenID.static.file
- Kerberos.keytab file
- File keytab Kerberos LDAP
- File di configurazione Kerberos LDAP
- File di certificato di SSL reciproca
- File di revoca di certificato di SSL reciproca
- File di personalizzazione logo intestazione
- File di personalizzazione logo accesso
- File di personalizzazione logo compatto

### Riepilogo

`tsm settings import --import-config-file <path/to/import_file.json> [global options]`

### Opzioni

\-f,--import-config-file <FILE>

Obbligatorio.

Percorso del file di input.

\--config-only

Facoltativo.

\--topology-only

Facoltativo.

\-frc, --force-keys

Facoltativo.

Forza una chiave da essere aggiunta alla configurazione anche se non esisteva in precedenza.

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