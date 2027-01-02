---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb1dcc26da9cc9012fc989013ad9f76197585fba7d93ced65b6fe61d0b936af4
title: Installare il server RMT tramite la riga di comando
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/rmt-admin-master-install-cli.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/rmt-admin-master-install-cli.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f103925316844a7bd79a4bed928e40f233509ce8278a9feb0b4224c4d45c742f
description: Install the RMT Server using the command line on Windows or Linux.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Installare il server RMT tramite la riga di comando

Il server Resource Monitoring Tool (server RMT) ospita l’applicazione Web con cui interagiscono gli utenti. Svolge anche gran parte dell’elaborazione in background per raccogliere e monitorare i dati provenienti dagli agenti. Il server RMT deve essere installato su un hardware dedicato.

In questo argomento viene descritta la procedura che è possibile utilizzare per installare il server RMT tramite la riga di comando. L’installazione dalla riga di comando è supportata sia nei sistemi operativi Windows che Linux.

Nel tentativo di allinearci con i nostri valori aziendali di uguaglianza, abbiamo modificato la terminologia non inclusiva, quando possibile. Poiché la modifica dei termini in determinati punti può causare problemi per il funzionamento del prodotto, verrà mantenuta la terminologia esistente. Potrai quindi continuare a vedere i termini nei comandi e nelle opzioni dell’interfaccia a riga di comando, nelle cartelle di installazione, nei file di configurazione e in altri casi. Per maggiori informazioni, consulta [Informazioni sulla Guida di Tableau](https://help.tableau.com/current/tableau/it-it/about-tableau-help.htm).

**Per installare il server RMT:**

1. **Installa il server RMT:**
    
    1. Scarica il programma di installazione rpm o deb del server RMT e salvalo in un percorso accessibile dal computer in cui prevedi di installare il server RMT.
    2. Accedi al computer in cui desideri installare il server RMT come utente con accesso sudo.
    3. Esegui il comando seguente per installare il server RMT, dove <version> è nel formato principale-secondaria-manutenzione:
        
        Per una distribuzione di tipo RHEL, tra cui CentOS:
        
        `sudo yum install <pathtormtserverinstaller>/Tabrmt-Master-x86_64-<version>.rpm`
        
        Per le distribuzioni Ubuntu:
        
        `sudo apt install ./<pathtormtserverinstaller>/Tabrmt-Master-amd_64-<version>.deb`
    
    Verranno installati il pacchetto e i prerequisiti, inclusi RabbitMQ, Erlang e un database PostgreSQL. Il database PostgreSQL viene utilizzato per archiviare i dati di utilizzo raccolti da Tableau Server. Il programma procederà quindi all’installazione del server RMT.
2. **Inizializzare il server RMT:**
    
    Quando inizializzi il server RMT, devi accettare esplicitamente il Contratto di licenza con l’utente finale (EULA). Hai anche la possibilità di specificare configurazioni non predefinite. Per inizializzare il server RMT con una configurazione predefinita, esegui questo comando:
    
    sudo /opt/tableau/tabrmt/master/install-scripts/initialize-rmt-master --accepteula
    
    Il Contratto di licenza con l’utente finale è disponibile nella cartella `/opt/tableau/tabrmt/master/docs`.
    
    A partire dalla versione 2023.1 è possibile specificare un account RunAs personalizzato che verrà usato da RMT, nonché altre opzioni di configurazione. Per impostazione predefinita, RMT crea e utilizza un account denominato `rmt-master` per l’esecuzione. Per specificare un account RunAs personalizzato utilizzabile dal server RMT, includi l’opzione `--unprivileged-user` quando esegui lo script di inizializzazione. Per informazioni su tutte le opzioni disponibili per lo script `initialize-rmt-master`, consulta [Opzioni dello script di inizializzazione del server RMT](https://help.tableau.com/current/server-linux/it-it/rmt-install-init-server-opts.htm#RMTServerInitOpts).
3. **Configurazione del server RMT:**
    1. Esegui questo comando come utente `tabrmt-master`:
        
        `sudo su --login tabrmt-master`
        
        `rmtadmin master-setup [options]`
        
        Le opzioni di configurazione possono essere specificate tramite il prompt dei comandi o in un file di configurazione. Se non si specificano le opzioni, verranno applicati i valori predefiniti, ad eccezione della password di amministratore. Il nome utente dell’amministratore verrà impostato su admin e ti verrà richiesto di specificare la password.
        
        Comando di esempio che include il parametro password richiesto:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        Nella tabella seguente sono elencate le opzioni necessarie e alcune utilizzate comunemente per configurare il server RMT. Per un elenco completo delle opzioni di configurazione, consulta [Utilità della riga di comando rmtadmin](https://help.tableau.com/current/server-linux/it-it/rmt-admin-cmdline.htm).
        
        **Nota:** l’opzione Richiedi HTTPS garantisce comunicazioni sicure tra il server RMT e gli utenti. Quando richiedi HTTPS per le comunicazioni, devi anche selezionare una modalità per il certificato che deve essere utilizzata per queste comunicazioni. La tabella seguente include le varie opzioni. Per maggiori informazioni su queste modalità e i certificati, consulta [Modalità e requisiti per i certificati SSL](https://help.tableau.com/current/server-linux/it-it/rmt-admin-installation.htm#SSL-Linux).
        
        <table class="simple-table"><colgroup><col><col><col><col></colgroup><thead><tr><th>Opzione</th><th>Obbligatorio?</th><th><p>Default</p></th><th>Descrizione</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Sì</p><p>È possibile specificare la password nella riga di comando o specificare un file con la password da utilizzare. Se non viene specificato alcun elemento, ti verrà chiesto di inserire la password.</p></td><td>n/d</td><td>Password per l’utente amministratore.</td></tr><tr><td>admin-password-file</td><td><p>No</p><p>È possibile specificare la password nella riga di comando o specificare un file con la password da utilizzare. Se non viene specificato alcun elemento, ti verrà chiesto di inserire la password.</p></td><td>n/d</td><td><p>File in cui è archiviata la password per l’utente amministratore.</p><p class="note"><b>Nota:</b> l’utente <code>tabrmt-master</code> deve avere accesso a questo file.</p></td></tr><tr><td>admin-username</td><td>No</td><td>admin</td><td>Nome utente per l’utente amministratore.</td></tr><tr><td>http-port</td><td>No</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>No</td><td>True</td><td>Reindirizza il traffico http a HTTPS.</td></tr><tr><td>https-certificate-mode</td><td>No</td><td><p><b>"Default"</b></p><p>Opzioni disponibili:</p><p>Default</p><p>Local</p></td><td><p>Tipo di ricerca del certificato da eseguire per il certificato HTTPS.</p><p><b>Default:</b> questa modalità utilizza il certificato autofirmato predefinito fornito dal programma di installazione.</p><p><b>Local:</b> consente di specificare un certificato basato su file nella cartella <i>/var/opt/tableau/tabrmt/master/config</i>.</p></td></tr><tr><td>https-certificate-local-name</td><td><p>No</p><p>Nota: se non è specificato, <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> viene installato con un certificato autofirmato e utilizzerà tale certificato per le comunicazioni HTTPS.</p></td><td>NULL</td><td>Nome del file del certificato HTTPS senza l’estensione del file.</td></tr><tr><td>https-certificate-local-password</td><td>No</td><td>NULL</td><td>Password da utilizzare per il certificato HTTPS.</td></tr><tr><td>https-certificate-local-password-file</td><td>No</td><td>NULL</td><td>Percorso del file contenente la password da utilizzare per il certificato HTTPS.</td></tr></tbody></table>
4. **Crea un ambiente:**
    
    1. Esegui questo comando per creare un ambiente:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Configura l’ambiente utilizzando le opzioni disponibili per questo comando. Ecco alcune opzioni di configurazione principali da valutare:
        
        - L’API REST di Tableau Server e le configurazioni del repository di Tableau Server vengono utilizzate per comunicare con Tableau Server. La configurazione del repository di Tableau Server è facoltativa, ma rappresenta un metodo preferenziale per l’accesso a Tableau Server.
        - Puoi configurare la connessione crittografata protetta quando RMT si connette al repository di Tableau Server. Per utilizzare connessioni SSL tra RMT e il database del repository di Tableau Server, Tableau Server deve essere configurato per l’utilizzo di SSL. Per maggiori informazioni, consulta [Configurare SSL per le comunicazioni interne a Postgres](https://help.tableau.com/current/server-linux/it-it/ssl_config_postgres.htm).
        
        Nella tabella seguente sono elencate alcune opzioni comuni. Per un elenco completo delle opzioni, consulta [Utilità della riga di comando rmtadmin](https://help.tableau.com/current/server-linux/it-it/rmt-admin-cmdline.htm).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Opzione</th><th>Obbligatorio?</th><th>Default</th><th>Descrizione</th></tr></thead><tbody><tr><td>--name</td><td>Sì</td><td>n/d</td><td>Nome dell’ambiente.</td></tr><tr><td>--gateway-url</td><td><p>Sì</p><p>&nbsp;</p></td><td>n/d</td><td><p>URL utilizzato per accedere al gateway di Tableau Server.</p></td></tr><tr><td>--version</td><td>Sì</td><td>n/d</td><td>Versione di Tableau Server che verrà monitorata da questo ambiente.</td></tr><tr><td>--api-username</td><td>No</td><td>NULL</td><td>Nome utente dell’account utilizzato per connettersi alle API di Tableau Server. L’account utente deve essere un amministratore di Tableau Server con accesso a tutti i siti di Tableau Server.</td></tr><tr><td>--api-password</td><td><p>No</p><p>Se specifichi il nome utente dell’API di Tableau, fornisci la password o specifica il percorso e il file con la password</p></td><td><p>NULL</p></td><td><p>Password dell’account utente dell’API di Tableau Server utilizzato per la connessione alle API di Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>No</td><td>NULL</td><td>Percorso e nome del file contenente la password dell’account utente dell’API di Tableau Server.</td></tr><tr><td>--repository-server</td><td>Sì</td><td><p>NULL</p></td><td>È il nome del server per il database PostgreSQL installato con Tableau Server</td></tr><tr><td>--repository-port</td><td>Sì</td><td>NULL</td><td>Numero di porta del repository di Tableau Server.</td></tr><tr><td>--repository-username</td><td>Sì</td><td>NULL</td><td><p>Nome utente utilizzato per la connessione al database PostgreSQL installato con il repository di Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede direttamente al database del repository di Tableau Server per motivi di prestazioni. Per il corretto funzionamento di questa funzionalità, è necessario abilitare l’accesso al repository impostando una password per l’utente del database <b>readonly</b>. Per i dettagli, vedi <a href="https://help.tableau.com/current/server-linux/it-it/perf_collect_server_repo.htm#Get" class="xref">Consentire l’accesso al repository di Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Sì</td><td>NULL</td><td><p>Password per l’account utente utilizzato per la connessione al database PostgreSQL installato con Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede direttamente al database del repository di Tableau Server per motivi di prestazioni. Per il corretto funzionamento di questa funzionalità, è necessario abilitare l’accesso al repository impostando una password per l’utente del database <b>readonly</b>. Per i dettagli, vedi <a href="https://help.tableau.com/current/server-linux/it-it/perf_collect_server_repo.htm#Get" class="xref">Consentire l’accesso al repository di Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>No</td><td>NULL</td><td>Percorso, incluso il nome del file, della password dell’account utente utilizzato per la connessione al database PostgreSQL installato con Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>No</p></td><td>Prefer</td><td><p>Modalità SSL del repository di Tableau Server:</p><p><b>Prefer</b> SSL o <b>Require</b> SSL per configurare le connessioni SSL al repository di Tableau.</p><p><b>Disable</b> per non utilizzare mai SSL per effettuare connessioni al repository di Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>No</p></td><td>NULL</td><td>Puoi scegliere di fornire l’identificazione personale generata da Tableau Server oppure copiare il file <b>server.crt</b> nel computer del server Resource Monitoring Tool (server RMT). Se scegli di copiare il file del certificato, non è necessario fornire l’identificazione personale. Per ulteriori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/ssl_config_direct_cx.htm" class="xref">Configurare SSL Postgres per consentire le connessioni dirette da client</a>.</td></tr></tbody></table>
    2. Scarica il file di bootstrap in un percorso accessibile dai nodi di Tableau Server.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`
5. **Passaggio facoltativo - solo se non si utilizza SSD:** Resource Monitoring Tool è ottimizzato per SSD per impostazione predefinita. Se non utilizzi hardware SSD, esegui il comando:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize --no-ssd`

**Per installare il server RMT:**

1. **Esegui il programma di installazione del server RMT:**
    
    1. Scarica il programma di installazione del server RMT e salvalo in un percorso accessibile dal computer in cui prevedi di installare il server RMT.
    2. Apri il prompt dei comandi come amministratore.
    3. Passa al percorso del programma di installazione del server RMT ed esegui il file exe utilizzando il seguente comando
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1`
        
        > [!TIP]
        > 
        > **Nota:** utilizza l’opzione /silent o /quiet per eseguire l’installazione automaticamente, senza visualizzare alcuna interfaccia utente o richiesta.
        
        La cartella di installazione predefinita in genere è: _C:\\Program Files\\Tableau\\Tableau Resource Monitoring Tool\\master_. Per specificare un percorso di installazione diverso, esegui questo comando:
        
        `Tabrmt-Master-64bit-<version>.exe /silent ACCEPTEULA=1 InstallFolder="D:\Tableau Resource Monitoring Tool\master"`
        
        L’elenco completo di tutte le proprietà e gli switch del comando di installazione è disponibile di seguito in [questa sezione](#Windows-install-switches).
    
    Verranno installati il pacchetto e i prerequisiti, inclusi RabbitMQ, Erlang e un database PostgreSQL. Il database PostgreSQL viene utilizzato per archiviare i dati di utilizzo raccolti da Tableau Server. Il programma procederà quindi all’installazione del server RMT.
2. **Configurazione del server RMT:**
    1. Esegui questo comando e specifica le opzioni:
        
        `rmtadmin master-setup [options]`
        
        Le opzioni di configurazione possono essere specificate tramite il prompt dei comandi o in un file di configurazione. Se non si specificano le opzioni, verranno applicati i valori predefiniti, ad eccezione della password di amministratore. Il nome utente dell’amministratore verrà impostato su admin e ti verrà richiesto di specificare la password.
        
        Comando di esempio che include il parametro password richiesto:
        
        `rmtadmin master-setup --admin-username=<name of the administrator user> --admin-password=<administrator user password>`
        
        Nella tabella seguente sono elencate le opzioni necessarie e alcune utilizzate comunemente per configurare il server RMT. Per un elenco completo delle opzioni di configurazione, consulta [Utilità della riga di comando rmtadmin](https://help.tableau.com/current/server-linux/it-it/rmt-admin-cmdline.htm).
        
        **Nota:** l’opzione Richiedi HTTPS garantisce comunicazioni sicure tra il server RMT e gli utenti. Quando richiedi HTTPS per le comunicazioni, devi anche selezionare una modalità per il certificato che deve essere utilizzata per queste comunicazioni. La tabella seguente include le varie opzioni. Per maggiori informazioni su queste modalità e i certificati, consulta [Installare lo Tableau Resource Monitoring Tool](https://help.tableau.com/current/server-linux/it-it/rmt-admin-installation.htm#ssl-win).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col></colgroup><thead><tr><th>Opzione</th><th>Obbligatorio?</th><th>Default</th><th>Descrizione</th></tr></thead><tbody><tr><td>admin-password</td><td><p>Sì</p><p>È possibile specificare la password nella riga di comando o specificare un file con la password da utilizzare. Se non viene specificato alcun elemento, ti verrà chiesto di inserire la password.</p></td><td>n/d</td><td>Password per l’utente amministratore.</td></tr><tr><td>admin-password-file</td><td><p>No</p><p>È possibile specificare la password nella riga di comando o specificare un file con la password da utilizzare. Se non viene specificato alcun elemento, ti verrà chiesto di inserire la password.</p></td><td>n/d</td><td>File in cui è archiviata la password per l’utente amministratore.</td></tr><tr><td>admin-username</td><td>No</td><td>admin</td><td>Nome utente per l’utente amministratore.</td></tr><tr><td>http-port</td><td>No</td><td>80</td><td>&nbsp;</td></tr><tr><td>require-https</td><td>No</td><td>True</td><td>Reindirizza il traffico http a HTTPS.</td></tr><tr><td>https-certificate-mode</td><td>No</td><td><p><b>Default </b></p><p>Opzioni disponibili:</p><ul><li>Default</li><li>Store</li><li>Local</li></ul></td><td><p>Tipo di ricerca del certificato da eseguire per il certificato HTTPS.</p><p><b>Default:</b> questa modalità utilizza il certificato autofirmato predefinito fornito dal programma di installazione.</p><p><b>Store: </b>consente di immettere l’identificazione personale di un certificato nell’archivio certificati di Windows.</p><p><b>Local:</b> consente di specificare un certificato basato su file nella cartella <i>&lt;directory di installazione&gt;\config</i>. Per impostazione predefinita, il percorso è <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master\config</i>.</p></td></tr><tr><td>https-certificate-store-thumbprint</td><td>No</td><td>NULL</td><td>Hash/identificazione personale del certificato HTTPS da cercare nella modalità certificato "store".</td></tr><tr><td>https-certificate-local-name</td><td>No</td><td><p>NULL</p><p>Nota: se non è specificato, <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> viene installato con un certificato autofirmato e utilizzerà tale certificato per le comunicazioni HTTPS.</p></td><td>Nome del file del certificato HTTPS senza l’estensione del file.</td></tr><tr><td>https-certificate-local-password</td><td>No</td><td>NULL</td><td>Password da utilizzare per il certificato HTTPS.</td></tr><tr><td>https-certificate-local-password-file</td><td>No</td><td>NULL</td><td>Percorso del file contenente la password da utilizzare per il certificato HTTPS.</td></tr></tbody></table>
3. **Crea un ambiente:**
    
    1. Esegui questo comando per creare un ambiente:
        
        `rmtadmin create-env --name=<myenvironment> --api-username=<TableauServer API user name> --api-password=<password for the Tableau Server API user account>`
        
        Configura l’ambiente utilizzando le opzioni disponibili per questo comando. Ecco alcune opzioni di configurazione principali da valutare:
        
        - L’API REST di Tableau Server e le configurazioni del repository di Tableau Server vengono utilizzate per comunicare con Tableau Server. La configurazione del repository di Tableau Server è facoltativa, ma rappresenta un metodo preferenziale per l’accesso a Tableau Server.
        - Puoi configurare la connessione crittografata protetta quando RMT si connette al repository di Tableau Server. Per utilizzare connessioni SSL tra RMT e il database del repository di Tableau Server, Tableau Server deve essere configurato per l’utilizzo di SSL. Per maggiori informazioni, consulta [Configurare SSL per le comunicazioni interne a Postgres](https://help.tableau.com/current/server-linux/it-it/ssl_config_postgres.htm).
        
        Nella tabella seguente sono elencate alcune opzioni comuni. Per un elenco completo delle opzioni, consulta [Utilità della riga di comando rmtadmin](https://help.tableau.com/current/server-linux/it-it/rmt-admin-cmdline.htm).
        
        <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 115px;"><col><col><col style="width: 234px;"></colgroup><thead><tr><th>Opzione</th><th>Obbligatorio?</th><th>Default</th><th>Descrizione</th></tr></thead><tbody><tr><td>--name</td><td>Sì</td><td>n/d</td><td>Nome dell’ambiente.</td></tr><tr><td>--gateway-url</td><td><p>Sì</p><p>&nbsp;</p></td><td>n/d</td><td><p>URL utilizzato per accedere al gateway di Tableau Server.</p></td></tr><tr><td>--version</td><td>Sì</td><td>n/d</td><td>Versione di Tableau Server che verrà monitorata da questo ambiente.</td></tr><tr><td>--api-username</td><td>No</td><td>NULL</td><td>Nome utente dell’account utilizzato per connettersi alle API di Tableau Server. L’account utente deve essere un amministratore di Tableau Server con accesso a tutti i siti di Tableau Server.</td></tr><tr><td>--api-password</td><td><p>No</p><p>Se specifichi il nome utente dell’API di Tableau, fornisci la password o specifica il percorso e il file con la password</p></td><td><p>NULL</p></td><td><p>Password dell’account utente dell’API di Tableau Server utilizzato per la connessione alle API di Tableau Server.</p></td></tr><tr><td>--api-password-file</td><td>No</td><td>NULL</td><td>Percorso e nome del file contenente la password dell’account utente dell’API di Tableau Server.</td></tr><tr><td>--repository-server</td><td>Sì</td><td><p>NULL</p></td><td>È il nome del server per il database PostgreSQL installato con Tableau Server</td></tr><tr><td>--repository-port</td><td>Sì</td><td>NULL</td><td>Numero di porta del repository di Tableau Server.</td></tr><tr><td>--repository-username</td><td>Sì</td><td>NULL</td><td><p>Nome utente utilizzato per la connessione al database PostgreSQL installato con il repository di Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede direttamente al database del repository di Tableau Server per motivi di prestazioni. Per il corretto funzionamento di questa funzionalità, è necessario abilitare l’accesso al repository impostando una password per l’utente del database <b>readonly</b>. Per i dettagli, vedi <a href="https://help.tableau.com/current/server-linux/it-it/perf_collect_server_repo.htm#Get" class="xref">Consentire l’accesso al repository di Tableau Server</a>.</p></td></tr><tr><td>--repository-password</td><td>Sì</td><td>NULL</td><td><p>Password per l’account utente utilizzato per la connessione al database PostgreSQL installato con Tableau Server.</p><p><span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> accede direttamente al database del repository di Tableau Server per motivi di prestazioni. Per il corretto funzionamento di questa funzionalità, è necessario abilitare l’accesso al repository impostando una password per l’utente del database <b>readonly</b>. Per i dettagli, vedi <a href="https://help.tableau.com/current/server-linux/it-it/perf_collect_server_repo.htm#Get" class="xref">Consentire l’accesso al repository di Tableau Server</a>.</p></td></tr><tr><td>--repository-password-file</td><td>No</td><td>NULL</td><td>Percorso, incluso il nome del file, della password dell’account utente utilizzato per la connessione al database PostgreSQL installato con Tableau Server.</td></tr><tr><td>--repository-ssl-mode</td><td><p>No</p></td><td>Prefer</td><td><p>Modalità SSL del repository di Tableau Server:</p><p><b>Prefer</b> SSL o <b>Require</b> SSL per configurare le connessioni SSL al repository di Tableau.</p><p><b>Disable</b> per non utilizzare mai SSL per effettuare connessioni al repository di Tableau Server.</p></td></tr><tr><td>--repository-ssl-thumbprint</td><td><p>No</p></td><td>NULL</td><td>Puoi scegliere di fornire l’identificazione personale generata da Tableau Server oppure copiare il file <b>server.crt</b> nel computer del server Resource Monitoring Tool (server RMT). Se scegli di copiare il file del certificato, non è necessario fornire l’identificazione personale. Per ulteriori informazioni, consulta <a href="https://help.tableau.com/current/server-linux/it-it/ssl_config_direct_cx.htm" class="xref">Configurare SSL Postgres per consentire le connessioni dirette da client</a>.</td></tr></tbody></table>
    2. Scarica il file di bootstrap in un percorso accessibile dai nodi di Tableau Server.
        
        `rmtadmin bootstrap-file --env=<myenvironment> --filename=<The absolute or relative path including the file name>`

### Proprietà e switch di installazione per Windows

Switch:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Switch</th><th>Descrizione</th><th>Commenti</th></tr></thead><tbody><tr><td><code>/install | /uninstall</code></td><td>Esegui il programma di installazione per installare o disinstallare <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span>.</td><td><p>L’impostazione predefinita prevede l’installazione, la visualizzazione dell’interfaccia utente e tutti i prompt. Se non viene specificata alcuna directory utilizzando la proprietà InstallFolder durante una nuova installazione, verrà utilizzato il percorso C<i>:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>. Se <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> è già installato, il programma di installazione utilizzerà lo stesso percorso dell’installazione corrente.</p><p>Per rimuovere completamente <span class="mc-variable Variables.PT_server variable">Resource Monitoring Tool</span> inclusa la directory dei dati, utilizza <code>/uninstall DELTEDATADIR=1</code></p></td></tr><tr><td><code>/passive</code></td><td>Esegui il programma di installazione con l’interfaccia utente minima e nessun prompt.</td><td>&nbsp;</td></tr><tr><td><code>/quiet | /silent</code></td><td>Esegui l’installazione in modalità completamente silenziosa e automatica. Non viene visualizzata alcuna interfaccia Web o richiesta.</td><td>Utilizza /quiet o /silent, non entrambi.</td></tr><tr><td><code>/norestart</code></td><td>Esegui il programma di installazione senza riavviare Windows, anche se è necessario un riavvio.</td><td>In alcuni rari casi, non è possibile evitare il riavvio, anche quando si utilizza questa opzione. Questo in genere avviene quando è stato saltato un riavvio del sistema precedente. Ad esempio, se è stato saltato il riavvio durante l’installazione di un altro software.</td></tr><tr><td><code>/log &lt;log-file&gt;</code></td><td>Registra le informazioni nel percorso e nel file specificato. Per impostazione predefinita, i file di log vengono creati in %TEMP% con una convenzione di denominazione simile a Tableau_Resource_Monitoring_Tool_&lt;codice_versione&gt;.</td><td><p>Se non viene specificata alcuna posizione del file, il file di log viene scritto nella cartella TEMP dell’utente: <i>C:\Users\&lt;nomeutente&gt;\AppData\Local\Temp</i>. Controlla che questo file di log non presenti errori dopo l’installazione.</p><p>Ad esempio: <code>&lt;Setup file&gt; /quiet /log="C:\Tableau\Logs\RmtInstall</code></p></td></tr></tbody></table>

Proprietà:

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col></colgroup><thead><tr><th>Proprietà</th><th>Descrizione</th><th>Commenti</th></tr></thead><tbody><tr><td><code>InstallFolder=&lt;path\to\installation\directory&gt;</code></td><td>Procedi all’installazione nella posizione di installazione non predefinita specificata.</td><td><p>Specifica il percorso di installazione di RMT. Se non viene utilizzato, RMT è installato in <i>C:\Program Files\Tableau\Tableau Resource Monitoring Tool\master</i>.</p><p>Esempio: <code>&lt;Setup file&gt; /silent InstallFolder="D:\Tableau\Tableau Resource Monitoring Tool\master"</code></p></td></tr><tr><td><code>ACCEPTEULA=1|0</code></td><td>Accetta il Contratto di licenza con l’utente finale (EULA). È necessario per l’installazione in modalità quiet, silent e passive su nodi iniziali e aggiuntivi. 1 = true, dai il consenso per l’EULA, 0 = false, nega il consenso per l’EULA.</td><td>Se non viene incluso quando si usa /passive, /silent o /quiet, l’installazione non va a buon fine in modo silenzioso. Se incluso ma impostato su 0, il programma di installazione avrà esito negativo.</td></tr></tbody></table>

## Chi può farlo

Per installare Resource Monitoring Tool, devi disporre di tutti gli elementi seguenti:

**Windows**

- Autorizzazioni di amministratore sul computer in cui desideri installare Resource Monitoring Tool.
- Ruolo del sito Amministratore di Tableau Server.
- Account di amministratore per Resource Monitoring Tool.

Linux

- Accesso sudo completo per l’account utente utilizzato per installare l’agente.
- Account di amministratore per Resource Monitoring Tool

## Fase successiva

[Installare l’agente tramite la riga di comando](https://help.tableau.com/current/server-linux/it-it/rmt-admin-agent-install-cli.htm)