---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 446151ea7715246eb017dd25af54f47d81036dfeefcd8016e74b8aaff097a303
title: Utilità della riga di comando rmtadmin
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/rmt-admin-cmdline.md
canonical_url: https://help.tableau.com/current/server/it-it/rmt-admin-cmdline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1976ac89cbce6c99d1420282b8d27951c29641a2ee4730c88157f2800019edd1
description: Reference for the rmtadmin command line utility in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Utilità della riga di comando rmtadmin

Resource Monitoring Tool include un’interfaccia della riga di comando, `rmtadmin.cmd`, che si trova nella cartella di installazione. La cartella di installazione predefinita è:

- RMT Server `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\Master`
- Agente: `%PROGRAMFILES%\Tableau\Tableau Resource Monitoring Tool\agent`

**Nota:** è necessario eseguire il prompt dei comandi come amministratore per la corretta esecuzione di questi comandi.

> `rmtadmin` è incluso sia nell’installazione **RMT Server** che in quella **Agente**. Alcuni comandi possono variare a seconda che si utilizzi l’utilità a riga di comando `rmtadmin` di RMT Server o dell’agente. Ad esempio, il comando `users` funziona solo da _RMT Server_. Il comando `ziplogs` è disponibile ovunque, ma include solo i file di log dell’applicazione su cui viene eseguito.

Ecco i comandi che possono essere utilizzati con la riga di comando `rmtadmin`:

**Nota:** i comandi `rmtadmin` utilizzano sia parametri posizionali che opzioni.  
I parametri posizionali devono essere specificati utilizzando solo i valori. Non è necessario specificare la parola chiave effettiva. La parola chiave dell’opzione e il valore devono essere specificati utilizzando un segno di uguale.  
Esempio:  
`rmtadmin <command> <positional parameter value> --<option keyword>**=**<value>`

- [rmtadmin add-user](#rmtadmin_add-user)
- [rmtadmin agents](#rmtadmin_agents)
- [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file)
- [rmtadmin cleanup](#rmtadmin-cleanup)
- [rmtadmin create-admin-user](#rmtadmin-create-admin-user)
- [rmtadmin create-env](#rmtadmin-create-env)
- [rmtadmin delete-env](#rmtadmin-delete-env)
- [](#rmtadmin-data-access)[rmtadmin data-access](#rmtadmin-data-access)
- [rmtadmin delete-env-data](#rmtadmin_delete_env_data)
- [rmtadmin delete-server](#rmtadmin-delete-server)
- [rmtadmin delete-server-data](#rmtadmin-delete-server-data)
- [rmtadmin delete-user](#rmtadmin_delete-user)
- [rmtadmin deregister-agent](#rmtadmin-deregister-agent)
- [rmtadmin environments](#rmtadmin-environments)
- [rmtadmin get](#rmtadmin_get)
- [rmtadmin get-user](#rmtadmin_get-user)
- [rmtadmin help](#rmtadmin_help)
- [](#rmtadmin_master_setup)[rmtadmin master-setup](#rmtadmin_master_setup)
- [rmtadmin passwd](#rmtadmin_passwd)
- [rmtadmin query](#rmtadmin_query)
- [rmtadmin register](#rmtadmin_register)
- [rmtadmin restart](#rmt_restart)
- [rmtadmin rotate-mq-certificate](#rmtadmin_rotate_mq_cert-agent)
- [rmtadmin rotate-mq-certificates](#rmtadmin_rotate_mq_certs)
- [rmtadmin servers](#rmtadmin-servers)
- [rmtadmin service-setup](#rmtadmin-service-setup)
- [rmtadmin set](#rmtadmin_set)
- [rmtadmin start](#rmtadmin_start)
- [rmtadmin stop](#rmtadmin_stop)
- [rmtadmin status](#rmtadmin_status)
- [rmtadmin test-env](#rmtadmin_test_env)
- [rmtadmin update-baseline](#rmtadmin-update-baseline)
- [rmtadmin update-env](#rmtadmin-update-env)
- [rmtadmin users](#rmtadmin_users)
- [rmtadmin version](#rmtadmin_version)
- [rmtadmin ziplogs](#rmtadmin_ziplogs)

Nel tentativo di allinearci con i nostri valori aziendali di uguaglianza, abbiamo modificato la terminologia non inclusiva, quando possibile. Poiché la modifica dei termini in determinati punti può causare problemi per il funzionamento del prodotto, verrà mantenuta la terminologia esistente. Potrai quindi continuare a vedere i termini nei comandi e nelle opzioni dell’interfaccia a riga di comando, nelle cartelle di installazione, nei file di configurazione e in altri casi. Per maggiori informazioni, consulta [Informazioni sulla Guida di Tableau](https://help.tableau.com/current/tableau/it-it/about-tableau-help.htm).

## rmtadmin add-user

**Nota:** aggiunto nella versione 2024.2.

Se non esiste, crea un account utente con il nome utente specificato.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin add-user [options][global option]`

### Opzioni

\--username

Nome utente per l’account nuovo utente.

\--auth-mode

Modalità di autenticazione per l’account nuovo utente. Il valore può essere `Local` o `Delegated`.

\--password

Password per l’account utente. Richiesto solo se auth-mode è `Local`.

\--password-file

Percorso del file contenente la password dell’account utente. Puoi usarlo se, anziché digitare direttamente la password, vuoi che la password sia memorizzata in un file a cui è possibile accedere. Richiesto solo se auth-mode è Local.

Ruoli

\--download-log-bundles

Facoltativo. Concede all'utente il privilegio per scaricare i bundle di log.

\--download-tds-files

Facoltativo. Concede all'utente il privilegio per scaricare i file TDS.

\--generate-chargeback-report

Facoltativo. Concede all'utente il privilegio per generare un report di addebito in conto.

\--environment-management

Facoltativo. Concede all'utente il privilegio per gestire l’ambiente.

\--user-management

Facoltativo. Concede all'utente il privilegio per gestire gli utenti.

\--webhook-management

Facoltativo. Concede all'utente il privilegio per gestire i webhook.

**Esempio:**

rmtadmin add-user --username=<username> --password=<password> --auth-mode=<Local|Delegated> --download-log-bundles=\[T|F\] --download-tds-files=\[T|F\] --generate-chargeback-report=\[T|F\] --environment-management=\[T|F\] --user-management=\[T|F\] --webhook-management=\[T|F\]

**Nota**: la modalità di autenticazione locale è disabilitata se la chiave di configurazione `DisableLocalAuthentication` è impostata su true.

## rmtadmin agents

**Nota:** aggiunto nella versione 2021.2

Elenca tutti gli agenti registrati nei nodi di Tableau Server per tutti gli ambienti.

È utile per determinare dove è installato l’agente di Resource Monitoring Tool in Tableau Server.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin agents [options][global option]`

### Opzioni

\--env

Facoltativo: utilizza questa opzione per visualizzare l’elenco degli agenti per lo specifico ambiente. Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a **Admin** > **Environments** **\>** **Edit Environment**. In questa pagina, nella sezione **Environment Details**, verrà visualizzato l’identificatore per l’ambiente.

\--keys

Facoltativo: include la chiave dell’agente nell’output.

**Esempio:**`rmtadmin agents --env=<myenvironmentidentifier> --keys`

## rmtadmin bootstrap-file

**Nota:** aggiunto nella versione 2021.2

Crea e salva il file di bootstrap utilizzato per registrare gli agenti nei nodi di Tableau Server.

Il file di bootstrap verrà creato e salvato nel percorso assoluto o relativo specificato. I percorsi relativi vengono risolti nella directory di lavoro corrente.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin bootstrap-file [options][global option]`

### Opzioni

\--env

Obbligatorio. Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a **Admin** > **Environments** **\>** **Edit Environment**. In questa pagina, nella sezione **Environment Details**, verrà visualizzato l’identificatore per l’ambiente.  
L’agente in un nodo Tableau Server può essere registrato in un solo ambiente alla volta.

\--filename

Facoltativo. Percorso assoluto o relativo, incluso il nome del file. I percorsi relativi vengono risolti nella directory di lavoro corrente. Se non specificato, viene utilizzato il nome del file di output predefinito.

\--force

Facoltativo. Sovrascrive il file esistente con lo stesso nome.

**Esempio:**`rmtadmin bootstrap-file --env=<myenvironmentidentifier>`

## rmtadmin cleanup

**Nota:** aggiunto nella versione 2021.2

Elimina i file di log più vecchi di un determinato numero di giorni. Per impostazione predefinita, elimina i file di log più vecchi di 31 giorni.

**Questo comando funziona sia su RMT Server che sull’agente.**

**Nota:** se i processi di Resource Monitoring Tool sono in esecuzione, il comando non eseguirà la pulizia dei file di log attivi. Per avere la certezza che tutti i file vengano eliminati, devi arrestare RMT utilizzando il comando [rmtadmin\_stop](#rmtadmin_stop), eseguire la pulizia tramite il comando `rmtadmin cleanup --log-files-retention=0`, quindi riavviare i processi con il comando [rmtadmin\_start](#rmtadmin_start).

### Riepilogo

`rmtadmin cleanup [option][global option]`

### Opzione

\--log-files-retention

Facoltativo. Elimina i file di log più vecchi del numero di giorni specificato.

**Esempio:**`rmtadmin cleanup --log-files-retention=<number of days>`

## rmtadmin create-admin-user

**Versione:** aggiunto nella versione 2022.1

Crea un utente amministratore iniziale se non esistono altri utenti.

**Nota:** a partire dalla versione 2023.1 puoi creare più utenti amministratori.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin create-admin-user [options][global option]`

### Opzioni

\--username

Facoltativo. Nome utente per l’account utente amministratore. Se non specificato, corrisponde ad "admin".

\--password

Obbligatorio. Password per l’account utente amministratore.

\--password-file

Facoltativo. Percorso del file contenente la password dell’account utente amministratore. Puoi usarlo se, anziché digitare direttamente la password, vuoi che la password sia memorizzata in un file a cui è possibile accedere.

**Esempio:**`rmtadmin create-admin-user --username<admin user name> --password <password for the admin user account>`

## rmtadmin create-env

**Nota:** aggiunto nella versione 2021.2

Crea un nuovo ambiente.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin create-env [options][global option]`

### Opzioni

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Opzione</th><th>Obbligatorio?</th><th>Predefinito</th><th>Descrizione</th></tr></thead><tbody><tr><td>--name</td><td>Sì</td><td>n/d</td><td>Nome dell’ambiente.</td></tr><tr><td>--gateway-url</td><td><p>Sì</p><p>&nbsp;</p></td><td>n/d</td><td><p>URL utilizzato per accedere al gateway di Tableau Server.</p></td></tr><tr><td>--version</td><td>Sì</td><td>n/d</td><td>Versione di Tableau Server che verrà monitorata da questo ambiente.</td></tr><tr><td>--non-interactive</td><td><p>No</p><p></p></td><td>I prompt interattivi sono abilitati per impostazione predefinita.</td><td>Disabilita tutti i prompt interattivi.</td></tr><tr><td>--no-test</td><td><p>No</p><p></p></td><td>Il test delle connessioni API e del repository è abilitato per impostazione predefinita.</td><td>Disabilita il test delle connessioni API e del repository.</td></tr><tr><td>--api-username</td><td>No</td><td>NULL</td><td>Nome utente dell’account utilizzato per connettersi alle API di Tableau Server. L’account utente deve essere un amministratore di Tableau Server con accesso a tutti i siti di Tableau Server.</td></tr><tr><td>--api-password</td><td><p>No</p><p>Se specifichi il nome utente dell’API di Tableau, fornisci la password o specifica il percorso e il file con la password</p></td><td><p>NULL</p></td><td><p>Password dell’account utente dell’API di Tableau Server utilizzato per la connessione alle API di Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>No</td><td>NULL</td><td>Percorso e nome del file contenente la password dell’account utente dell’API di Tableau Server.</td></tr><tr><td>--repository-server</td><td>Sì</td><td><p>NULL</p></td><td>È il nome del server per il database PostgreSQL installato con Tableau Server.</td></tr><tr><td>--repository-database</td><td>Sì</td><td>NULL</td><td>È il nome del database PostgreSQL installato con Tableau Server.</td></tr><tr><td>--repository-port</td><td>Sì</td><td>NULL</td><td>Numero di porta del repository di Tableau Server.</td></tr><tr><td>--repository-username</td><td>Sì</td><td>NULL</td><td><p>Nome utente utilizzato per la connessione al database PostgreSQL installato con il repository di Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede direttamente al database del repository di Tableau Server per motivi di prestazioni. Per il corretto funzionamento di questa funzionalità, è necessario abilitare l’accesso al repository impostando una password per l’utente del database <b>readonly</b>. Per i dettagli, vedi <a href="https://help.tableau.com/current/server/it-it/perf_collect_server_repo.htm#Get" class="xref">Consentire l’accesso al repository di Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Sì</td><td>NULL</td><td><p>Password per l’account utente utilizzato per la connessione al database PostgreSQL installato con Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede direttamente al database del repository di Tableau Server per motivi di prestazioni. Per il corretto funzionamento di questa funzionalità, è necessario abilitare l’accesso al repository impostando una password per l’utente del database <b>readonly</b>. Per i dettagli, vedi <a href="https://help.tableau.com/current/server/it-it/perf_collect_server_repo.htm#Get" class="xref">Consentire l’accesso al repository di Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>No, ma richiesto se non fornisci la password nel prompt dei comandi o direttamente in uno script.</td><td>NULL</td><td>Percorso, incluso il nome del file, della password dell’account utente utilizzato per la connessione al database PostgreSQL installato con Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>No</p></td><td>Prefer</td><td><p>Modalità SSL del repository di Tableau Server:</p><p><b>Prefer</b> SSL o <b>Require</b> SSL per configurare le connessioni SSL al repository di Tableau.</p><p><b>Disable</b> per non utilizzare mai SSL per effettuare connessioni al repository di Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>No</p></td><td>NULL</td><td>Quando si configura PostgreSQL di Tableau Server per consentire le connessioni dirette, Tableau Server crea un certificato e le chiavi. Puoi scegliere di fornire l’identificazione personale per il certificato generata da Tableau Server oppure copiare il file <b>server.crt</b> nel computer del server Resource Monitoring Tool. Se scegli di copiare il file del certificato, non è necessario fornire l’identificazione personale. Per ulteriori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/ssl_config_direct_cx.htm" class="xref">Configurare SSL Postgres per consentire le connessioni dirette da client</a>.</td></tr></tbody></table>

**Esempio:**`rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account> --gateway-url <Tableau Server Gateway URL> --version <Tableau Server version>`

## rmtadmin data-access

**Nota:** aggiunto nella versione 2022.3

Abilita o disabilita l’accesso al database PostgreSQL. Nota: l’accesso al database PostgreSQL è obbligatorio a partire dalla versione 2022.3 perché Resource Monitoring Tool possa raccogliere correttamente tutti i dati di monitoraggio da Tableau Server.

**Questo comando funziona solo su RMT Server.**

**Nota:** il database PostgreSQL deve essere riavviato affinché questa configurazione abbia effetto.

### Riepilogo

`rmtadmin data-access [positional parameter][options] [global option]`

### Parametro posizionale

modalità

Obbligatorio. La modalità che deve essere utilizzata per l’accesso remoto ai dati al database PostgreSQL. I valori devono essere uno di: _None_, _ReadOnly_, _Admin_. Se impostato su _None_, l’accesso ai dati è disabilitato. Readonly e Admin specificano quale account utente utilizzare per accedere al database.

### Opzioni

\--

**Esempio:**

`rmtadmin data-access ReadOnly`

`rmtadmin restart --db`

## rmtadmin delete-env

**Nota:** aggiunto nella versione 2021.2

Elimina un ambiente specifico e tutti i dati che sono stati raccolti per tale ambiente. Rimuove anche le informazioni di connessione e topologia sul sistema Tableau Server che l’ambiente sta monitorando e annulla la registrazione di tutti gli agenti di Resource Monitoring Tool.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin delete-env [positional parameter][options] [global option]`

### Parametro posizionale

env

Obbligatorio. Questo è l’identificatore generato dal sistema. Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a **Admin** > **Environments** **\>** **Edit Environment**. In questa pagina, nella sezione **Environment Details**, verrà visualizzato l’identificatore per l’ambiente.

### Opzioni

\--confirm

Facoltativo. Conferma l’eliminazione dell’ambiente. Se non specifichi questa opzione, verrà richiesta una conferma.

\--skip-agent-disconnect

Facoltativo. Salta la disconnessione dell’agente e continua con l’annullamento della registrazione dell’agente. Utilizza questa opzione se ritieni che l’agente sia inaccessibile, ad esempio se il nodo di Tableau Server è stato rimosso o se l’agente è stato disinstallato su tale nodo.

**Esempio:**`rmtadmin delete-env <myenvironmentidentifier>`

## rmtadmin delete-env-data

Elimina definitivamente tutti i dati relativi a Tableau Server raccolti per un ambiente specifico. La configurazione dell’ambiente, le informazioni su Tableau Server e la registrazione degli agenti non verranno rimosse.

È utile per cancellare tutti i dati esistenti in un ambiente senza rimuovere l’ambiente stesso. Dopo aver eliminato i dati esistenti, i nuovi dati inviati dagli agenti continueranno a essere elaborati.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin delete-env-data [positional parameter][option][global option]`

### Parametro posizionale

env

Identificatore dell’ambiente per cui devono essere eliminati i dati. Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a **Admin** > **Environments** **\>** **Edit Environment**. In questa pagina, nella sezione **Environment Details**, verrà visualizzato l’identificatore per l’ambiente.

### Opzione

\--confirm

Facoltativo. Conferma l’eliminazione dei dati dell’ambiente. Se non specifichi questa opzione, verrà richiesta una conferma.

**Esempio:**`rmtadmin delete-env-data <myenvironmentidentifier>`

## rmtadmin delete-server

**Nota:** aggiunto nella versione 2021.2

Elimina dall’ambiente le informazioni di configurazione del nodo Tableau Server, annulla la registrazione degli agenti su tale nodo ed elimina tutti i dati di monitoraggio raccolti per lo specifico nodo.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin delete-server [options][global option]`

### Opzioni

\--env

Obbligatorio. Identificatore dell’ambiente a cui è connesso il nodo di Tableau Server. Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a **Admin** > **Environments** **\>** **Edit Environment**. In questa pagina, nella sezione **Environment Details**, verrà visualizzato l’identificatore per l’ambiente.

\--hostname

Necessario per eliminare le informazioni su uno o più sistemi connessi all’ambiente e se **\--all** non è specificato.

È il nome del computer del nodo di Tableau Server. Utilizza le virgole per separare i valori se desideri specificare più di un nome host.

\--all

Facoltativo, ma obbligatorio se **\--hostname** non è specificato.

Elimina le informazioni per tutti i nodi di Tableau Server connessi all’ambiente.

\--skip-agent-disconnect

Facoltativo. Salta la disconnessione dell’agente e continua con l’annullamento della registrazione dell’agente. Utilizza questa opzione se l’agente è inaccessibile, ad esempio se il nodo è stato rimosso da Tableau Server o se l’agente è stato disinstallato su tale nodo.

\--confirm

Conferma l’eliminazione di tutte le informazioni sul nodo di Tableau Server. Se non specifichi questa opzione, verrà richiesta una conferma.

**Esempio:**`rmtadmin delete-server --hostname=<machine name of the Tableau Server node>`

## rmtadmin delete-server-data

**Nota:** aggiunto nella versione 2021.2

Elimina i dati raccolti da uno o più nodi di Tableau Server. I dati rimossi riguardano solo i nodi specificati. Se specifichi _all_, verranno eliminati tutti i dati raccolti da tutti i nodi. La configurazione dell’ambiente, le informazioni su Tableau Server e le registrazioni degli agenti non verranno eliminate.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin delete-server-data [options][global option]`

### Opzioni

\--env

Obbligatorio. Identificatore dell’ambiente a cui è connesso il nodo di Tableau Server. Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a **Admin** > **Environments** **\>** **Edit Environment**. In questa pagina, nella sezione **Environment Details**, verrà visualizzato l’identificatore per l’ambiente.

\--hostname

Necessario per eliminare le informazioni su uno o più sistemi connessi all’ambiente e se **\--all** non è specificato.

È il nome del computer del nodo di Tableau Server. Utilizza le virgole per separare i valori se desideri specificare più di un nome host.

\--all

Facoltativo, ma obbligatorio se **\--hostname** non è specificato.

Elimina i dati di monitoraggio per tutti i nodi di Tableau Server connessi all’ambiente.

\--confirm

Conferma l’eliminazione di tutti i dati di monitoraggio dai nodi di Tableau Server. Se non specifichi questa opzione, verrà richiesta una conferma.

**Esempio:**`rmtadmin delete-server-data --env=<myenvironmentidentifier> --all`

## rmtadmin delete-user

**Nota:** aggiunto nella versione 2024.2.

Se esiste, elimina l’account utente con il nome utente specificato.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin delete-user [options][global option]`

### Opzioni

\--username

Il nome utente per l’account utente da eliminare

**Esempio:**

rmtadmin delete-user --username=<username> 

## rmtadmin deregister

**Nota:** aggiunto nella versione 2021.2

Annulla la registrazione dell’agente dall’ambiente. I dati di monitoraggio di questo nodo non verranno più raccolti. I dati esistenti verranno mantenuti e non saranno eliminati.

**Questo comando funziona solo quando viene eseguito nell’agente RMT. Eseguilo nell’agente di cui desideri annullare la registrazione.**

### Riepilogo

`rmtadmin deregister [options]`

### Opzioni

\--confirm

Facoltativo. Conferma l’annullamento della registrazione dell’agente. La richiesta di conferma viene ignorata.

\--ignore-master-errors

Facoltativo. Ignora eventuali errori che si verificano durante la comunicazione con il server RMT durante questo processo.

**Esempio:**`rmtadmin deregister --confirm`

## rmtadmin deregister-agent

**Nota:** aggiunto nella versione 2021.2

Annulla la registrazione dell’agente specificato dall’ambiente. I dati di monitoraggio di questo nodo non verranno più raccolti. I dati esistenti verranno mantenuti e non saranno eliminati.

**Questo comando funziona solo quando viene eseguito in RMT Server.**

### Riepilogo

`rmtadmin deregister-agent [options][global option]`

### Opzioni

\--env

Richiesto se **\--key** non è specificato.

Identificatore dell’ambiente in cui è attualmente registrato l’agente. Questo è l’identificatore generato dal sistema. Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a **Admin** > **Environments** **\>** **Edit Environment**. In questa pagina, nella sezione **Environment Details**, verrà visualizzato l’identificatore per l’ambiente.

\--key

Facoltativo se è specificato **\--env**.

Chiave dell’agente. Utilizza virgole per separare i valori. Puoi ottenere i valori delle chiavi eseguendo il comando [rmtadmin agents](#rmtadmin_agents).

\--hostname

Facoltativo. Nome computer del nodo di Tableau Server in cui è installato l’agente. Utilizza virgole per separare i valori.

\--all

Facoltativo. Utilizza questa opzione per annullare la registrazione degli agenti su tutti i nodi.

\--ignore-agent-errors

Facoltativo. Ignora eventuali errori che si verificano se non è possibile connettersi agli agenti durante il processo.

\--skip-agent-disconnect

Facoltativo. Salta la disconnessione dell’agente e continua con l’annullamento della registrazione dell’agente. Utilizza questa opzione se ritieni che l’agente sia inaccessibile, ad esempio se il nodo è stato rimosso da Tableau Server o se l’agente è stato disinstallato su tale nodo.

\--confirm

Facoltativo. Conferma l’annullamento della registrazione degli agenti. Se non specifichi questa opzione, verrà richiesta una conferma.

**Esempio:**`rmtadmin deregister-agent --env=<myenvironmentidentifier> --all`

## rmtadmin environments

**Nota:** aggiunto nella versione 2021.2

Elenca tutti gli ambienti del server Resource Monitoring Tool.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin environments [global option]`

## rmtadmin get

Il comando consente di ottenere il valore della chiave di configurazione specificata.

Questo comando può essere utilizzato sia su RMT Server che sull’agente.

### Riepilogo

`rmtadmin get <config.key> [global option]`

### Parametro posizionale

chiave

Nome della chiave di configurazione.

**Esempio:** `rmtadmin get db:database`

### Chiavi di configurazione supportate

<table><colgroup><col><col><col><col><col></colgroup><thead><tr class="header"><th>Chiave</th><th>Tipo di dati</th><th>Si applica a</th><th>PREDEFINITO</th><th>Descrizione</th></tr></thead><tbody><tr class="even"><td><code>auth:disableLocalAuthentication</code></td><td>Booleano</td><td>RMT Server</td><td>FALSE</td><td>Se TRUE, non è consentita la creazione di un utente con modalità di autenticazione locale. Aggiunte nella versione 2024.2</td></tr><tr class="even"><td><code>auth:disableUserManagementUI</code></td><td>Booleano</td><td>RMT Server</td><td>FALSE</td><td>Se impostato su TRUE, non è consentita la gestione degli utenti dall’interfaccia utente. Aggiunte nella versione 2024.2</td></tr><tr class="even"><td><code>db:cleanup:batchSize</code><p>&nbsp;</p></td><td>Integer</td><td>RMT Server</td><td>100000</td><td>Numero massimo di righe eliminate per batch durante le operazioni di pulizia di PostgreSQL. Aggiunto nella versione 2025.3.4</td></tr><tr class="even"><td><code>db:database</code></td><td>Stringa</td><td>RMT Server</td><td>tabrmtdb</td><td>Nome del database PostgreSQL utilizzato da RMT.</td></tr><tr class="even"><td><code>db:readOnlyUsername</code></td><td>Stringa</td><td>RMT Server</td><td>readonly</td><td>Nome utente di un account utente PostgreSQL che dispone solo dell’accesso in sola lettura ai dati di RMT.</td></tr><tr class="even"><td><code>db:readOnlyPassword</code></td><td>Stringa</td><td>RMT Server</td><td>Generato dal programma di installazione.</td><td>Password dell’utente PostgreSQL di sola lettura.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutEnabled</code></td><td>Booleano</td><td>RMT Server</td><td>TRUE</td><td>Se impostato su TRUE (impostazione predefinita), la funzionalità anti blocco dominio è abilitata. Aggiunto nella versione 2025.1.1. Questa funzionalità consente di configurare RMT in modo che interrompa i tentativi di accesso prima che il dominio venga bloccato.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutTimeSeconds</code></td><td>Intero</td><td>RMT Server</td><td>600</td><td>Periodo di tempo durante il quale verranno bloccati tutti i tentativi di accesso a Tableau Server prima di tentare nuovamente la connessione. Aggiunto nella versione 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainMaxFailedLoginAttempts</code></td><td>Intero</td><td>RMT Server</td><td>3</td><td>Soglia di tentativi di accesso consecutivi non riusciti a Tableau Server per l’attivazione del blocco antidominio. Aggiunto nella versione 2025.1.1.</td></tr><tr class="even"><td><code>mq:tls:certificateHostName</code></td><td>Stringa</td><td>RMT Server e agente</td><td>n/d</td><td>Nome host nel certificato da utilizzare per la connessione a RabbitMQ tramite TLS.</td></tr><tr class="even"><td><code>mq:tls:enabled</code></td><td>Booleano</td><td>RMT Server e agente</td><td>FALSE</td><td>Abilita/disabilita la connessione TLS a RabbitMQ.</td></tr><tr class="even"><td><code>mq:port</code></td><td>Intero</td><td>RMT Server e agente</td><td>5672</td><td>Numero di porta dell’host RabbitMQ.</td></tr><tr class="even"><td><code>mq:virtualHost</code></td><td>Stringa</td><td>RMT Server e agente</td><td>tabrmt</td><td>Connessione a RMT Server o all’agente. Per l’agente, puoi modificare questa impostazione registrando l’agente con un file di bootstrap. Per il server RMT, il valore è gestito dal programma di installazione.</td></tr><tr class="even"><td><code>server:web:responseheader</code></td><td>Stringa</td><td>RMT Server</td><td>&nbsp;</td><td>Visualizza un’intestazione di risposta personalizzata specifica.<p>Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/rmt-response-headers.htm" class="xref">Intestazioni di risposta in Tableau Resource Monitoring Tool (RMT)</a></p></td></tr><tr class="even"><td><code>server:web:responseheaders</code></td><td>Stringa</td><td>RMT Server</td><td>&nbsp;</td><td>Visualizza tutte le intestazioni di risposta personalizzate.<p>Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/rmt-response-headers.htm" class="xref">Intestazioni di risposta in Tableau Resource Monitoring Tool (RMT)</a></p></td></tr><tr class="even"><td><code>server.web.run</code></td><td>Booleano</td><td>Agente</td><td>TRUE</td><td>Abilita o disabilita l’interfaccia Web dell’agente</td></tr></tbody></table>

Utilizza il comando [set](#heading--set) per modificare il valore di configurazione corrente.

## rmtadmin get-user

**Nota:** aggiunto nella versione 2024.2.

Se l’account utente esiste, elenca i dettagli dell’account utente per il nome utente specificato. I dettagli includono nome utente, modalità di autenticazione e privilegi di ruolo.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin get-user [options][global option]`

### Opzioni

\--username

Nome utente per l’account utente.

**Esempio:**

rmtadmin get-user --username=<username> 

## rmtadmin help

Il comando mostra la guida generale relativa all’interfaccia della riga di comando e i comandi disponibili.

**Questo comando può essere utilizzato sia su RMT Server che sull’agente.**

### Riepilogo

`rmtadmin help`

Mostra la guida e le informazioni di utilizzo per un comando specifico.

**Questo comando può essere utilizzato sia su RMT Server che sull’agente.**

`rmtadmin help [command]`

## rmtadmin master-setup

Configura RMT Server con le opzioni specificate. Utilizzato sia durante le configurazioni di installazione che post-installazione.

### Riepilogo

`rmtadmin master-setup [options][global option]`

Di seguito sono elencate le opzioni di configurazione:

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Opzione</th><th>Obbligatorio?</th><th>Predefinito</th><th>Descrizione</th></tr></thead><tbody><tr><td>--admin-password</td><td><p>Sì (obbligatorio solo per l’installazione iniziale)</p><p>È possibile specificare la password nella riga di comando o specificare un file con la password da utilizzare. Se non viene specificato alcun elemento, ti verrà chiesto di inserire la password.</p></td><td>n/d</td><td>Password per l’utente amministratore.</td></tr><tr><td>--admin-password-file</td><td><p>Sì (obbligatorio solo per l’installazione iniziale)</p><p>È possibile specificare la password nella riga di comando o specificare un file con la password da utilizzare. Se non viene specificato alcun elemento, ti verrà chiesto di inserire la password.</p></td><td>n/d</td><td>Password per l’utente amministratore.</td></tr><tr><td>--admin-username</td><td>No</td><td>admin</td><td>Nome utente per l’utente amministratore.</td></tr><tr><td>--skip-admin-creation<p><strong>Aggiunto:</strong> versione 2020.4.0</p><p><strong>Ritirato:</strong> versione 2022.3.0</p></td><td><p>No</p><p>Questa opzione deve essere utilizzata solo quando effettui aggiornamenti della configurazione dopo l’installazione.</p><p>Nelle versioni in cui questa opzione è valida (2020.4.0 - 2022.2.x), se non viene utilizzata durante gli aggiornamenti della configurazione post-installazione, il comando avrà esito negativo e non verranno effettuati aggiornamenti.</p><p>Nelle versioni 2022.3.0 e successive, il comando creerà l’amministratore quando necessario.</p></td><td>False</td><td><p>Ignora la creazione dell’utente amministratore e della relativa password.</p></td></tr><tr><td>--http-port</td><td>No</td><td>80</td><td>&nbsp;</td></tr><tr><td>--require-https</td><td>No</td><td>False</td><td>Reindirizza il traffico http a HTTPS.</td></tr><tr><td>--https-certificate-mode</td><td>No</td><td><p>"Default"</p><p>Opzioni disponibili:</p><ul><li>Default</li><li>Store (solo Windows)</li><li>Local</li></ul></td><td><p>Tipo di ricerca del certificato da eseguire per il certificato HTTPS.</p><p><b>Default:</b> questa modalità utilizza il certificato autofirmato predefinito fornito dal programma di installazione.</p><p><b>Store: </b>consente di immettere l’identificazione personale di un certificato nell’archivio certificati di Windows.</p><p><b>Local: </b>consente di specificare un certificato basato su file nella cartella <b>config</b>.</p></td></tr><tr><td>--https-certificate-store-thumbprint</td><td>No</td><td>NULL</td><td>Hash/identificazione personale del certificato HTTPS da cercare nella modalità certificato "store".</td></tr><tr><td>--https-certificate-local-name</td><td>No</td><td><p>NULL</p><p>Nota: se non è specificato, <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> viene installato con un certificato autofirmato e utilizzerà tale certificato per le comunicazioni HTTPS.</p></td><td>Nome del file del certificato HTTPS.</td></tr><tr><td>--https-certificate-local-password</td><td>No</td><td>NULL</td><td>Password da utilizzare per il certificato HTTPS.</td></tr><tr><td>--https-certificate-local-password-file</td><td>No</td><td>NULL</td><td>Percorso del file contenente la password da utilizzare per il certificato HTTPS.</td></tr><tr><td>--confirm</td><td>No</td><td>Richiesta di conferma.</td><td>Conferma il riavvio del server RMT.</td></tr><tr><td>--host</td><td><p>No</p><p class="note"><b>Nota: </b>non è consigliabile modificare questo valore.</p></td><td>Valore di configurazione corrente o nome del computer.</td><td>URL preferito per l’accesso al server di Resource Monitoring Tool. Il server resterà in ascolto di tutti gli IP indipendentemente dal nome host.</td></tr><tr><td>--db-config=external</td><td>No</td><td>Nessuno.<br>Viene utilizzato solo quando il repository è configurato come esterno al server RMT.</td><td>Utilizzarlo per configurare il server RMT per l’utilizzo di un repository esterno. Non è necessario specificarlo se desideri che il database PostgreSQL sia installato localmente.</td></tr><tr><td>--db-server</td><td>No</td><td>Valore di configurazione corrente o predefinito del programma di installazione.</td><td><p>È il nome del server per il database PostgreSQL installato con <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Se stai utilizzando un repository esterno ospitato su AWS RDS, questo deve essere il nome dell’istanza RDS.</p></td></tr><tr><td><p>--db-ssl-mode</p><p>Versione: aggiunto nella versione 2023.1.0</p></td><td>No</td><td><code>Prefer</code></td><td><p>Determina la crittografia SSL/TLS per la connessione al database PostgreSQL installato con <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Le opzioni sono <code>Prefer </code>(predefinita), <code>VerifyCA</code> e <code>VerifyFull</code>. Per maggiori informazioni, consulta la <a href="https://www.npgsql.org/doc/security.html?tabs=tabid-1#encryption-ssltls" target="_blank">documentazione di Npgsql</a>.</p></td></tr><tr><td>--db-port</td><td>No</td><td>Valore di configurazione corrente o predefinito del programma di installazione.</td><td>Numero di porta per il server di database.</td></tr><tr><td>--db-username</td><td>No</td><td>Valore di configurazione corrente o predefinito del programma di installazione.</td><td><p>Nome utente utilizzato per la connessione al database PostgreSQL installato con <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Se stai utilizzando un repository esterno ospitato su AWS RDS, questo deve essere "postgres".</p></td></tr><tr><td>--db-password</td><td>No</td><td>Valore di configurazione corrente o predefinito del programma di installazione.</td><td><p>Password per l’account utente utilizzato per la connessione al database PostgreSQL installato con <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p><p>Se stai utilizzando un repository esterno ospitato su AWS RDS, questa è la password utente che hai creato durante la creazione dell’istanza RDS.</p></td></tr><tr><td>--mq-config=external</td><td>No</td><td>Nessuno <br>Questa opzione viene specificata solo quando il servizio di messaggistica è ospitato esternamente a RMT Server.</td><td>Questa opzione configura RMT Server per l’utilizzo di un servizio di messaggistica Rabbit MQ esterno.</td></tr><tr><td>--mq-server</td><td>No</td><td>Valore di configurazione corrente o predefinito del programma di installazione.</td><td>Nome del server della coda di messaggi.</td></tr><tr><td>--mq-port</td><td>No</td><td>Valore di configurazione corrente o predefinito del programma di installazione.</td><td>Porta per la coda di messaggi.</td></tr><tr><td>--mq-vhost</td><td>No</td><td>Valore di configurazione corrente o predefinito del programma di installazione.</td><td>Host virtuale della coda di messaggi.</td></tr><tr><td>--mq-username</td><td>No</td><td>Valore di configurazione corrente o predefinito del programma di installazione.</td><td>Nome utente utilizzato per la connessione alla coda di messaggi.</td></tr><tr><td>--mq-password</td><td>No</td><td>Valore di configurazione corrente o predefinito del programma di installazione.</td><td>Password per l’account utente utilizzato per la connessione alla coda di messaggi.</td></tr><tr><td>--mq-enable-tls</td><td>No</td><td>Valore di configurazione corrente o <b>false</b>.</td><td>Richiede una connessione TLS per la connessione alla coda di messaggi.</td></tr><tr><td>--mq-tls-certificate-host</td><td>No</td><td>Valore di configurazione corrente o <b>null</b>.</td><td>Nome canonico del server della coda di messaggi. Deve corrispondere al nome nel certificato.</td></tr><tr><td>--password-salt</td><td>No</td><td>Casuale</td><td><p>Valore salt globale utilizzato per l’hash della password.</p><p>Si applica agli account utente locali creati in <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-length</td><td>No</td><td>Valore di configurazione corrente o <b>10</b>.</td><td><p>Lunghezza minima della password.</p><p>Si applica agli account utente locali creati in <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-numeric</td><td>No</td><td>Valore di configurazione corrente o <b>1</b>.</td><td><p>Numero minimo di caratteri numerici richiesti nella password.</p><p>Si applica agli account utente locali creati in <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-special</td><td>No</td><td>Valore di configurazione corrente o <b>1</b>.</td><td><p>Numero minimo di caratteri speciali richiesti nella password.</p><p>Si applica agli account utente locali creati in <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-min-latin</td><td>No</td><td>Valore di configurazione corrente o <b>5</b>.</td><td><p>Numero minimo di caratteri dell’alfabeto latino richiesti nella password.</p><p>Si applica agli account utente locali creati in <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--password-require-mixed-case</td><td>No</td><td>Valore di configurazione corrente o <b>true</b>.</td><td><p>Richiede una combinazione di caratteri maiuscoli e minuscoli nelle password.</p><p>Si applica agli account utente locali creati in <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</p></td></tr><tr><td>--auth-timeout-minutes</td><td>No</td><td>Valore di configurazione corrente o <b>240</b>.</td><td>Numero di minuti prima della scadenza dell’autenticazione utente per la sessione.</td></tr><tr><td>--auth-sliding-expiration</td><td>No</td><td>Configurazione corrente o <b>true</b>.</td><td>Indica se reimpostare o meno il periodo di timeout dell’autenticazione con l’attività dell’utente.</td></tr></tbody></table>

**Esempi:**

**Per specificare la password di amministratore:** `rmtadmin master-setup --admin-password=<password> --skip-admin-creation`

**Per aggiornare la porta dopo l’installazione:** `rmtadmin master-setup --http-port=8000 --skip-admin-creation`

## rmtadmin passwd

Il comando consente di reimpostare la password per uno specifico account utente di Resource Monitoring Tool.

Questo comando funziona solo su RMT Server.

### Riepilogo

`rmtadmin passwd [positional parameter][global option]`

### Parametro posizionale

username

Nome dell’utente per cui si desidera modificare la password.

**Esempio:** `rmtadmin passwd <username>`

## rmtadmin query

Il comando esegue una query SQL non elaborata nel database di Resource Monitoring Tool database e salva i risultati in un file di output.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin query [positional parameter][options] [global option]`

### Parametro posizionale

sql

Testo del comando SQL da eseguire. Puoi specificare più comandi SQL. Per utilizzare un file con i comandi SQL, utilizza il simbolo **@** come prefisso del nome del file.

### Opzioni

\--outfile=VALORE

Nome del file zip in cui inviare in output i risultati della query. Il valore predefinito è _queryresults.zip_

\--force

Sovrascrive il file esistente.

\--timeout=VALORE

Timeout per la query. Specificalo in secondi

\--commit

Esegue il commit di tutte le modifiche apportate dal comando SQL nel database. Per impostazione predefinita, il comando SQL viene eseguito come una transazione, ma viene eseguito il rollback al completamento.

**Esempio:** `rmtadmin query <SQLCommand> --outfile=<path and the output file name>`

## rmtadmin register

**Nota:** aggiunto nella versione 2020.2

Registra l’agente utilizzando un file di bootstrap. Il file di bootstrap può essere scaricato utilizzando il comando [rmtadmin bootstrap-file](#rmtadmin_bootstrap_file).

Questo comando può essere utilizzato solo sull’agente e deve essere eseguito nel computer in cui desideri installare l’agente.

### Riepilogo

`rmtadmin register [options][positional parameter] [global option]`

### Parametro posizionale

bootstrap

Percorso del file, incluso il nome, del file di bootstrap.

### Opzioni

\--username

Obbligatorio. Nome dell’utente amministratore creato durante l’installazione del server RMT.

\--password

Obbligatorio. Password per l’account utente.

\--password-file

Percorso (incluso il nome del file) che contiene le informazioni sulla password. È possibile specificare la password nella riga di comando o tramite un file che contiene la password. Se non viene specificato alcun elemento, ti verrà chiesto di inserire la password.

\--server-name

Nome del nodo in cui viene installato l’agente. Se non viene specificato alcun nome, il valore predefinito è il nome del computer.

\--server-description

Descrizione personalizzata per il server.

**Esempio:** `rmtadmin register <bootstrap file name and path> --server-name=<server name>`

## rmtadmin restart

Riavvia le applicazioni di Resource Monitoring Tool. Quando viene eseguito dal computer in cui è installato RMT Server, riavvia l’applicazione RMT Server. Quando viene eseguito su un nodo in cui è installato l’agente, riavvia solo l’applicazione dell’agente su quel particolare nodo.

Questo comando può essere eseguito sia da RMT Server che dall’agente.

**Nota:** il server RMT non supporta il riavvio remoto dell’agente. L’opzione `--agent` funziona solo in locale su un nodo dell’agente. Se disponi di più agenti, devi eseguire `rmtadmin restart --agent` (o `rmtadmin restart`) direttamente sul computer host di ciascun agente.

### Riepilogo

`rmtadmin restart [options] [global option]`

### Opzioni

Se non viene specificata alcuna opzione, il comando si comporta come se fosse utilizzato `-all`:

**RMT Server:**

\--all

Riavvia tutti i servizi.

Riavvia RMT Server.

\--mq

Riavvia il servizio per la coda di messaggi.

\--db

Riavvia il servizio database.

**Agente:**

\--agent

Riavvia il servizio agente in esecuzione nel computer.

**Esempio:** `rmtadmin restart --db`

## rmtadmin rotate-mq-certificate

Ruota il certificato client della coda di messaggi dell’agente sul computer dell’agente. Esegui questo comando dopo l’esecuzione di `rmtadmin rotate-mq-certificate` sul computer server.

Questo comando deve essere eseguito dall’agente RMT.

### Riepilogo

`rmtadmin rotate-mq-certificate [options] [positional parameter]`

### Parametro posizionale

bootstrap

Percorso del file, incluso il nome, del file di bootstrap.

### Opzioni

\--username

Obbligatorio. Nome utente per il server master.

\--password

Obbligatorio. Password per l’account utente del server master.

\--password-file

Percorso (incluso il nome del file) che contiene le informazioni sulla password del server master. È possibile specificare la password nella riga di comando o tramite un file che contiene la password. Se non viene specificato alcun elemento, ti verrà chiesto di inserire la password.

\--confirm-restart

Conferma il riavvio del servizio e ignora la richiesta di conferma.

## rmtadmin rotate-mq-certificates

Ruota i certificati client e server della coda di messaggi sul computer server.

Questo comando deve essere eseguito da RMT Server.

### Riepilogo

`rmtadmin rotate-mq-certificates [options]`

### Opzioni

\--confirm-restart

Conferma il riavvio del servizio e ignora la richiesta di conferma.

## rmtadmin servers

**Nota:** aggiunto nella versione 2021.2

Elenca tutti i nodi di Tableau Server in tutti gli ambienti o in un ambiente specifico.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin servers [positional parameter][global option]`

### Parametro posizionale

env

Facoltativo. Specifica l’identificatore dell’ambiente per ottenere un elenco dei nodi di Tableau Server registrati in tale ambiente. Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a **Admin** > **Environments** **\>** **Edit Environment**. In questa pagina, nella sezione **Environment Details**, verrà visualizzato l’identificatore per l’ambiente.

## rmtadmin service-setup

**Nota:** aggiunto nella versione 2021.4. Viene utilizzato per installare o aggiornare le credenziali utente per i servizi di Resource Monitoring Tool, inclusi RMT Server, l’agente, Rabbit MQ e il database PostgreSQL. È utile per aggiornare le informazioni sul servizio dopo l’installazione.

**Questo comando funziona sia su RMT Server che sull’agente installati su Windows.**

### Riepilogo

`rmtadmin service-setup [positional parameter][options][global option]`

### Parametro posizionale

È necessario specificare almeno uno dei seguenti valori:

all

Aggiorna tutti i servizi disponibili. Può essere eseguito sia su RMT che sull’agente. Quando viene eseguito su un nodo di Tableau Server, aggiorna l’agente sul nodo.

master

Aggiorna RMT Server.

agent

Aggiorna l’agente. Può essere eseguito solo sull’agente (nodo di Tableau Server).

db

Aggiorna il servizio database. Può essere eseguito solo su RMT Server.

mq

Aggiorna il servizio per la coda di messaggi. Può essere eseguito solo su RMT Server.

### Opzioni

\--confirm

Facoltativo. Conferma di voler effettuare gli aggiornamenti. Può essere eseguito sia su RMT che sull’agente. Quando viene eseguito su un nodo di Tableau Server, aggiorna l’agente sul nodo.

\--user-type

Necessario per RMT Server e l’agente. Il tipo di account utilizzato per eseguire il server RMT o l’agente. I valori consentiti sono:

- Account virtuale (solo server RMT)
- network-service
- local-system
- local-service
- username (nome utente dell’account utente locale o di dominio)

\--username

Specifica il nome utente dell’account. Obbligatorio se si utilizza un account utente locale o di dominio.

\--password

Specifica la password per l’account. Obbligatorio se si utilizza un account utente locale o di dominio.

\--password-file

Facoltativo. Il percorso del file, incluso il nome del file, in cui sono archiviate le informazioni sulla password.

\--append-permissions

Facoltativo. Aggiunge nuove autorizzazioni. Utilizzalo se non vuoi sovrascrivere le autorizzazioni esistenti.

## rmtadmin set

Il comando consente di impostare il valore della chiave di configurazione specificata.

**Questo comando funziona sia su RMT Server che sull’agente.**

### Riepilogo

`rmtadmin set [positional parameter] [global option]`

### Parametri posizionali

chiave

Chiave di configurazione per cui si desidera modificare il valore.

valore

\--master

Nuovo valore da utilizzare.

**Esempio:** `rmtadmin set mq:port <port number>` dove mq:port è la chiave e <port number> è il valore.

### Chiavi di configurazione supportate

<table><colgroup><col><col><col><col><col></colgroup><thead><tr class="header"><th>Chiave</th><th>Tipo di dati</th><th>Si applica a</th><th>PREDEFINITO</th><th>Descrizione</th></tr></thead><tbody><tr class="even"><td><code>auth:disableLocalAuthentication</code></td><td>Booleano</td><td>RMT Server</td><td>FALSE</td><td>Impostando questo valore su true, non è consentita la creazione di un utente con modalità di autenticazione locale. Aggiunte nella versione 2024.2</td></tr><tr class="even"><td><code>auth:disableUserManagementUI</code></td><td>Booleano</td><td>RMT Server</td><td>FALSE</td><td>Impostando questo valore su true, non è consentita la gestione degli utenti dall’interfaccia utente. Aggiunte nella versione 2024.2</td></tr><tr class="even"><td><code>db:cleanup:batchSize</code><p>&nbsp;</p></td><td>Integer</td><td>RMT Server</td><td>100000</td><td>Il numero massimo di righe eliminate per batch durante le operazioni di pulizia dell’eliminazione PostgreSQL. Aumenta questo valore per velocizzare la pulizia del database se disponi di un’installazione molto grande con centinaia di migliaia o milioni di righe inutilizzate nel database. Aggiunto nella versione 2025.3.4.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutEnabled</code></td><td>Booleano</td><td>RMT Server</td><td>TRUE</td><td>Se impostato su TRUE (impostazione predefinita), la funzionalità anti blocco dominio è abilitata. Aggiunto nella versione 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainLockoutTimeSeconds</code></td><td>Intero</td><td>RMT Server</td><td>600</td><td>Periodo di tempo durante il quale verranno bloccati tutti i tentativi di accesso a Tableau Server prima di tentare nuovamente la connessione. Aggiunto nella versione 2025.1.1.</td></tr><tr class="even"><td><code>monitoring:antiDomainMaxFailedLoginAttempts</code></td><td>Intero</td><td>RMT Server</td><td>3</td><td>Soglia di tentativi di accesso consecutivi non riusciti a Tableau Server per l’attivazione del blocco antidominio. Aggiunto nella versione 2025.1.1.</td></tr><tr class="even"><td><code>mq:tls:certificateHostName</code></td><td>Stringa</td><td>RMT Server e agente</td><td>n/d</td><td>Nome host nel certificato da utilizzare per la connessione a RabbitMQ tramite TLS</td></tr><tr class="even"><td><code>mq:tls:enabled</code></td><td>Booleano</td><td>RMT Server e agente</td><td>FALSE</td><td>Abilita/disabilita la connessione TLS a RabbitMQ</td></tr><tr class="even"><td><code>mq:port</code></td><td>Intero</td><td>RMT Server e agente</td><td>5672</td><td>Numero di porta dell’host RabbitMQ.</td></tr><tr class="even"><td><code>server:web:responseheader</code></td><td>Stringa</td><td>RMT Server</td><td>&nbsp;</td><td>Imposta il valore di un’intestazione di risposta personalizzata specifica.<p>Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/rmt-response-headers.htm" class="xref">Intestazioni di risposta in Tableau Resource Monitoring Tool (RMT)</a></p></td></tr><tr class="even"><td><code>server:web:responseheaders</code></td><td>Stringa</td><td>RMT Server</td><td>&nbsp;</td><td>Imposta i valori di più intestazioni di risposta personalizzate.<p>Per maggiori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/rmt-response-headers.htm" class="xref">Intestazioni di risposta in Tableau Resource Monitoring Tool (RMT)</a></p></td></tr><tr class="even"><td><code>server.web.run</code></td><td>Booleano</td><td>Agente</td><td>TRUE</td><td>Abilita o disabilita l’interfaccia Web dell’agente.</td></tr></tbody></table>

### Opzioni

\--backup

Crea un backup del file di configurazione prima di apportare modifiche.

Utilizza il comando [get](#heading--get) per visualizzare il valore di configurazione corrente.

## rmtadmin start

Il comando avvia i servizi di Resource Monitoring Tool. Quando viene eseguito su RMT Server, avvia solo RMT Server. Quando viene eseguito su un agente, avvia l’agente nel computer da cui si esegue il comando.

Questo comando funziona sia su RMT Server che sull’agente

### Riepilogo

`rmtadmin start [options] [global option]`

### Opzioni

È necessario specificare almeno un’opzione:

**RMT Server:**

\--all

Avvia tutti i servizi.

\--master

Avvia RMT Server.

\--mq

Avvia il servizio per la coda di messaggi.

\--db

Avvia il servizio database.

**Agente:**

\--agent

Avvia il servizio agente in esecuzione nel computer.

**Esempio:** `rmtadmin start --all`

## rmtadmin status

Controlla lo stato dell’applicazione e dei servizi in esecuzione nel computer in cui viene eseguito comando. Per RMT Server, il rapporto sullo stato conferma che RMT Server è connesso al database e alla coda dei messaggi. Per gli agenti, il rapporto sullo stato conferma che l’agente è connesso a RMT Server.

**Questo comando può essere eseguito sia su RMT Server che sull’agente.**

Questo comando restituisce quanto segue:

- Stato dell’applicazione (in esecuzione o meno)
- Stato della licenza
- Connessione MQ
- Dettagli sulla coda
- Memoria utilizzata
- Spazio su disco utilizzato
- Versione di Tableau Server nel computer
- Topologia di processo di Tableau Server archiviata nel file di configurazione dell’agente.

A partire dalla versione 2024.2.0, quando viene eseguito nel server RMT, il comando restituisce:

- Avviso sull’utilizzo dello spazio su disco se le tabelle di messaggistica nel database locale utilizzano più spazio rispetto alla soglia di avviso (4 GB). Per maggiori informazioni, consulta [Risolvere i problemi relativi agli avvisi sull’utilizzo dello spazio su disco nelle tabelle di messaggistica](https://help.tableau.com/current/server/it-it/rmt-troubleshoot-messaging-table-disk-usage-warning.htm).

### Riepilogo

`rmtadmin status [global option]`

## rmtadmin stop

Il comando arresta i servizi di Resource Monitoring Tool. Quando questo comando viene eseguito su RMT Server, arresta solo RMT Server. Quando viene eseguito su un computer in cui è installato l’agente, arresta l’agente solo in tale computer.

**Questo comando può essere eseguito sia su RMT Server che sull’agente.**

### Riepilogo

`rmtadmin stop [options] [global option]`

### Opzioni

È necessario specificare almeno un’opzione:

**RMT Server:**

\--all

Arresta tutti i servizi.

\--master

Arresta il server RMT.

\--mq

Arresta il servizio per la coda di messaggi.

\--db

Arresta il servizio database.

**Agente:**

\--agent

Arresta il servizio agente in esecuzione nel computer.

**Esempio:** `rmtadmin stop --db`

## rmtadmin test-env

**Nota:** aggiunto nella versione 2021.2

Testa i vari punti di connessione tra Resource Monitoring Tool e Tableau Server. Sono inclusi i test della connessione al repository di Tableau Server, delle connessioni all’API di Tableau Server e delle funzionalità Advanced Management.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin test-env [positional parameter][global option]`

### Parametro posizionale

\--env

Facoltativo. Identificatore dell’ambiente in cui Resource Monitoring Tool sta eseguendo il monitoraggio. Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a **Admin** > **Environments** **\>** **Edit Environment**. In questa pagina, nella sezione **Environment Details**, verrà visualizzato l’identificatore per l’ambiente.

\--force

Facoltativo. Utilizza questa opzione per aggiornare immediatamente il riferimento anche se non sono disponibili dati sufficienti. Per impostazione predefinita, il comando attenderà 50 caricamenti riusciti per calcolare il riferimento.

## rmtadmin update-baseline

**Nota:** aggiunto nella versione 2021.4

Aggiorna il riferimento per tutti i caricamenti delle viste. Il riferimento è costituito dal 95° percentile dei 50 tempi di caricamento iniziali riusciti per una vista.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin update-baseline [options][global option]`

### Opzioni

env

Obbligatorio. Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a **Admin** > **Environments** **\>** **Edit Environment**. In questa pagina, nella sezione **Environment Details**, verrà visualizzato l’identificatore per l’ambiente.

## rmtadmin update-env

**Nota:** aggiunto nella versione 2021.2

Aggiorna le impostazioni dell’ambiente.

**Questo comando funziona solo su RMT Server.**

### Riepilogo

`rmtadmin update-env [options][global option]`

### Opzioni

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col style="width: 234px;"></colgroup><thead><tr><th>Opzione</th><th>Obbligatorio?</th><th>Descrizione</th></tr></thead><tbody><tr><td>--non-interactive</td><td><p>No</p><p></p></td><td>Disabilita tutti i prompt interattivi.</td></tr><tr><td>--no-test</td><td><p>No</p><p></p></td><td>Disabilita il test delle connessioni API e del repository.</td></tr><tr><td>--name</td><td>Sì</td><td>Nome dell’ambiente.</td></tr><tr><td>--id</td><td>No</td><td>Identificatore dell’ambiente utilizzato negli URL dell’interfaccia Web. <p>Questo è l’identificatore generato dal sistema. Puoi trovarlo passando a <b>Admin</b> &gt; <b>Environments</b> <b>&gt; </b><b>Edit Environment</b>. In questa pagina, nella sezione <b>Environment Details</b>, verrà visualizzato l’identificatore per l’ambiente.</p></td></tr><tr><td>--gateway-url</td><td><p>No</p><p>&nbsp;</p></td><td><p>URL utilizzato per accedere al gateway di Tableau Server.</p></td></tr><tr><td>--version</td><td>No</td><td>Versione di Tableau Server che verrà monitorata da questo ambiente.</td></tr><tr><td>--api-username</td><td>No</td><td>Nome utente dell’account utilizzato per connettersi alle API di Tableau Server. L’account utente deve essere un amministratore di Tableau Server con accesso a tutti i siti di Tableau Server.</td></tr><tr><td>--api-password</td><td>No</td><td><p>Password dell’account utente dell’API di Tableau Server utilizzato per la connessione alle API di Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>No</td><td>Percorso del file contenente la password dell’account utente dell’API di Tableau Server.</td></tr><tr><td>--repository-server</td><td>No</td><td>È il nome del server per il database PostgreSQL installato con <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td></tr><tr><td>--repository-port</td><td>No</td><td>Numero di porta del repository di Tableau Server.</td></tr><tr><td>--repository-username</td><td>No</td><td><p>Nome utente utilizzato per la connessione al database PostgreSQL installato con il repository di Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede direttamente al database del repository di Tableau Server per motivi di prestazioni. Per il corretto funzionamento di questa funzionalità, è necessario abilitare l’accesso al repository impostando una password per l’utente del database <b>readonly</b>. Per i dettagli, vedi <a href="https://help.tableau.com/current/server/it-it/perf_collect_server_repo.htm#Get" class="xref">Consentire l’accesso al repository di Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>No</td><td><p>Password per l’account utente utilizzato per la connessione al database PostgreSQL installato con Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede direttamente al database del repository di Tableau Server per motivi di prestazioni. Per il corretto funzionamento di questa funzionalità, è necessario abilitare l’accesso al repository impostando una password per l’utente del database <b>readonly</b>. Per i dettagli, vedi <a href="https://help.tableau.com/current/server/it-it/perf_collect_server_repo.htm#Get" class="xref">Consentire l’accesso al repository di Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>No</td><td>Percorso, incluso il nome del file, della password dell’account utente utilizzato per la connessione al database PostgreSQL installato con Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>No</p></td><td><p>Modalità SSL del repository di Tableau Server:</p><p><b>Prefer</b> SSL o <b>Require</b> SSL per configurare le connessioni SSL al repository di Tableau.</p><p><b>Disable</b> per non utilizzare mai SSL per effettuare connessioni al repository di Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>No</p></td><td>Quando si configura PostgreSQL di Tableau Server per consentire le connessioni dirette, Tableau Server crea un certificato e le chiavi. Puoi scegliere di fornire l’identificazione personale per il certificato generata da Tableau Server oppure copiare il file <b>server.crt</b> nel computer del server Resource Monitoring Tool. Se scegli di copiare il file del certificato, non è necessario fornire l’identificazione personale. Per ulteriori informazioni, consulta <a href="https://help.tableau.com/current/server/it-it/ssl_config_direct_cx.htm" class="xref">Configurare SSL Postgres per consentire le connessioni dirette da client</a>.</td></tr></tbody></table>

**Esempio:**`rmtadmin update-env --name=<new name>`

## rmtadmin users

Il comando mostra un elenco degli account utente di Resource Monitoring Tool.

Questo comando funziona solo su RMT Server.

### Riepilogo

`rmtadmin users`

## rmtadmin version

Quando viene eseguito sul computer di RMT Server, visualizza le informazioni sulla versione corrente per RMT Server. Mostra le informazioni sulla versione corrente dell’agente installato nel computer da cui viene eseguito il comando.

**Questo comando può essere eseguito sia su RMT Server che sull’agente.**

### Riepilogo

`rmtadmin version`

## rmtadmin ziplogs

Il comando crea un file di archivio ZIP contenente i file di log di Resource Monitoring Tool.

**Questo comando funziona sia su RMT Server che sull’agente, ma include solo i file di log dell’applicazione su cui viene eseguito il comando.**

### Riepilogo

`rmtadmin ziplogs [positional parameter] [option] [global option]`

### Parametro posizionale

filename

Nome del file zip di output. Se non viene specificato alcun nome, il valore predefinito è log.zip.

### Opzione

\--force

Sovrascrive il file esistente.

**Esempio:** `rmtadmin ziplogs <zip file name> --force`

## Opzione globale

\--help

Mostra la guida con le informazioni sul comando.