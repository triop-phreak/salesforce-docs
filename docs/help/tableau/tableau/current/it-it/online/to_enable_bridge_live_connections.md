---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2826762a56717e75f95cfa557349a683fa03277df374edbc3614a9cbda2476ad
title: Configurare i pool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/to_enable_bridge_live_connections.md
canonical_url: https://help.tableau.com/current/online/it-it/to_enable_bridge_live_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24050b3f4c98d8d8d1e634bd1f9a32ccf0510363a03ba59efcaeb470b98e9d17
description: Configure pools for load balancing Tableau Bridge clients.
products:
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Configurare i pool

In questo argomento viene descritto come gli amministratori del sito possono configurare e gestire il pooling per i client Bridge.Il pooling consente ai client del sito di eseguire il bilanciamento del carico delle attività di aggiornamento dei dati per le origini dati o le connessioni virtuali che si connettono a dati di una rete privata.

Lo scopo di un pool è distribuire o bilanciare il carico delle attività di aggiornamento dei dati tra i client disponibili in un pool, il cui accesso è limitato a un dominio all’interno della rete privata.I pool vengono mappati ai domini, offrendoti la possibilità di dedicare i pool per mantenere aggiornati dati specifici e garantire la sicurezza limitando l’accesso ai domini protetti nella tua rete privata.I pool vengono mappati ai domini tramite regole di routing. Puoi quindi impiegarli per mantenere aggiornati dati specifici e garantire la sicurezza limitando l’accesso ai domini protetti nella tua rete privata.

Tableau Cloud distribuisce le attività tra i client disponibili in un pool in modo casuale.Se la connessione di un client si interrompe durante l’operazione, le attività in corso hanno esito negativo.Tuttavia, le query live vengono ritentate immediatamente su un altro client nel pool senza richiedere alcun intervento manuale.

Anche se il client nel pool che esegue l’attività di aggiornamento dei dati viene scelto in modo casuale, se per qualsiasi motivo un client non può più eseguire l’attività, l’attività viene reindirizzata automaticamente a un altro client disponibile nel pool per gestire l’attività.Non è necessario alcun intervento aggiuntivo da parte tua o degli utenti per supportare o gestire il pool di client.

Il pooling è ottimizzato per mantenere aggiornate le origini dati o le connessioni virtuali che si connettono ai dati in una o più reti private.Il supporto del pooling non si estende alle origini dati che utilizzano pianificazioni Bridge (legacy).

In generale, il pooling è ottimizzato per le seguenti situazioni:

- **Bridge viene utilizzato come servizio critico.**Se l’organizzazione richiede che il supporto per le query live e gli aggiornamenti pianificati sia disponibile anche se un client non è più disponibile.
- **Il client è disponibile in base a capacità.**Se il traffico del sito esistente supera la capacità corrente del client.
- **Pianificazioni gestite da Tableau Cloud per le origini dati basate su file.**A partire dalla versione 2021.4.3 del client Bridge, i pool Bridge consentono le pianificazioni di aggiornamento di Bridge per le origini dati basate su file.
- **Aggiornamento dei dati in più reti private.**
- **Connessioni virtuali.**(Richiede Data Management) Bridge è necessario per aggiornare i dati nelle connessioni virtuali connesse ai dati della rete privata.Per maggiori informazioni sulle connessioni virtuali, consulta [Informazioni su connessioni virtuali e criteri dati](https://help.tableau.com/current/online/it-it/dm_vconn_overview.htm).

### Prima di configurare il pool

Prima di configurare un pool di client per il sito, verifica quanto segue:

- I client devono essere installati e in esecuzione.Per maggiori informazioni su software e hardware, consulta [Pianificare la distribuzione di Bridge](https://help.tableau.com/current/online/it-it/to_bridge_scale.htm#system).
- I client sono configurati per l’esecuzione come servizio.Per maggiori informazioni, consulta [Modalità Applicazione o Servizio](https://help.tableau.com/current/online/it-it/to_bridge_client.htm#mode).
- L’utente autenticato in un client è un amministratore del sito Tableau Cloud.Per maggiori informazioni sulla distribuzione di Bridge, consulta [Pianificare la distribuzione di Bridge](https://help.tableau.com/current/online/it-it/to_bridge_scale.htm).
- Per mantenere aggiornate le connessioni virtuali, assicurati che tutti i client nel pool eseguano Bridge 2021.4 (o versione successiva).
- Per bilanciare il carico delle origini dati basate su file, accertati di quanto segue:
    - tutti i client nel pool devono eseguire Bridge 2021.4.3 (o versione successiva).
    - I riferimenti ai dati dei file devono utilizzare il percorso UNC completo che include il nome del server o il nome host.Per maggiori informazioni, consulta [Informazioni sul client Bridge](https://help.tableau.com/current/online/it-it/to_bridge_client.htm).
    - Le origini dati basate su file sono solo estratte.

#### Nota sui ruoli utente

Solo gli amministratori del sito o gli utenti con il ruolo Amministratore del sito o Creator amministratore sito possono configurare e gestire i client in pool.Indipendentemente dal tipo di utente autenticato nel client, solo gli amministratori del sito possono aggiungere nuovi pool, aggiungere client a un pool, rimuovere client da un pool e monitorare i into un pool.

#### Nota sui processi di aggiornamento

La pagina Processi può mostrare tutti i processi di aggiornamento di Bridge completati, in corso, in attesa, annullati e sospesi che utilizzano le pianificazioni di aggiornamento di Bridge.Ciò include gli aggiornamenti per le origini dati basate e non basate su file.Per maggiori informazioni, consulta [Informazioni sui processi di aggiornamento di Bridge](https://help.tableau.com/current/online/it-it/server_backgrounder_job_management.htm#bridge).Per maggiori informazioni sui vari modi di monitorare l’attività Bridge, consulta [Monitorare le attività di aggiornamento dei dati](https://help.tableau.com/current/online/it-it/to_bridge_manage.htm#monitor).

### Fase 1. Verificare che i client possano connettersi al sito

Per consentire il funzionamento di Bridge con il sito, devi consentire ai client di eseguire l’autenticazione nel sito.

1. Accedi a Tableau Cloud utilizzando le credenziali di amministratore del sito e passa alla pagina Impostazioni.
2. Fai clic sulla scheda **Autenticazione** e verifica che la casella di controllo **Consenti ai client di connettersi automaticamente a questo sito Tableau Cloud** nell’intestazione Client connessi sia selezionata.Per maggiori informazioni su questa casella di controllo, consulta [Accesso ai siti dai client collegati](https://help.tableau.com/current/online/it-it/to_connected_clients.htm).
    
    **Nota:** se questa opzione è abilitata, l’opzione Client connessi deve essere abilitata per supportare l’autenticazione a più fattori con l’autenticazione di Tableau.Se i client connessi sono disabilitati per il sito, Bridge può supportare solo l’autenticazione con nome utente e password di Tableau.

### Fase 2. Configurare un pool

I pool, che richiedono client Bridge 2021.4 (o versione successiva), consentono di instradare le query live e i processi di aggiornamento delle estrazioni alla rete privata appropriata.Utilizza i pool per accedere ai dati distribuiti in più reti private, abilitare gli aggiornamenti delle estrazioni per le origini dati basate su file e supportare le attività di aggiornamento dei dati per le connessioni virtuali.

1. Nella scheda Bridge, in Pooling, fai clic sul pulsante Aggiungi nuovo pool.
2. Nella finestra di dialogo immetti un nuovo nome per il pool nella casella di testo Pool e fai clic su Salva.

Dopo aver configurato almeno un pool, come parte del processo di pubblicazione, Tableau Cloud associa automaticamente determinate origini dati o connessioni virtuali a Bridge e ai pool di client.

### Fase 3. Configurare le regole di routing per i pool

Le regole di routing indicano a Tableau Cloud quale pool deve servire query live e aggiornamenti delle estrazioni per un dominio di rete privata (o indirizzo IP) e, facoltativamente, uno o più progetti.Puoi gestire queste regole in Tableau Cloud in **Impostazioni > Regole di routing** del sito.Per una descrizione dettagliata delle fasi di configurazione, consulta [Gestire le regole di routing](https://help.tableau.com/current/online/it-it/routing_rules.htm).

Il numero totale di combinazioni di pool e regole di routing nella tua organizzazione non può essere superiore a 100.

#### Dati di base per il routing

Le decisioni relative al routing vengono prese esclusivamente in base al nome host o all’indirizzo IP e, se vengono utilizzate regole di routing, in base al progetto che contiene l’origine dati o la connessione virtuale.Le stringhe di connessione e i singoli parametri di connessione non vengono valutati né utilizzati per il routing.

#### Tipi di regole

- **Consenti**: mappa il traffico di rete privata corrispondente a un pool denominato designato.
- **Blocca**: blocca la connettività Bridge al dominio specificato in tutto il sito.Le regole Blocca non prevedono l’assegnazione di pool e vengono applicate a tutto il sito. Non puoi bloccare un dominio solo per progetti specifici.

#### Domini condivisi tra pool

In mancanza di una definizione dell’ambito di progetto, un dominio viene mappato a un solo pool.Con le regole di routing, più pool possono condividere lo stesso dominio, purché ogni regola associ il dominio a un insieme univoco di progetti.

Esempio: routing dello stesso dominio a pool diversi

Se più progetti devono accedere allo stesso host sottostante utilizzando risorse client dedicate:

- Regola 1: host `database.myco.lan` + progetto A → routing al pool A
- Regola 2: host `database.myco.lan` + progetto B → routing al pool B

Ogni regola associa il dominio host a un progetto distinto.Pertanto entrambi i pool possono condividere il dominio senza alcun conflitto.

#### Gestione delle specifiche di dominio e IP

Quando configuri le regole di routing, specifica i nomi dei server o gli indirizzi IP utilizzati per la connessione all’origine dati o per la connessione virtuale:

- **Nome di dominio esatto**: può essere un nome di dominio completo (FQDN) o parziale (PQDN), ad esempio, mssql.myco.lan, fitness-challenge.I numeri di porta non sono consentiti.
- **Caratteri jolly**: puoi utilizzare un carattere jolly iniziale seguito direttamente da un punto per coprire i sottodomini, ad esempio, \*.myco.lan.
- **Indirizzo IPv4 esatto**: puoi utilizzare indirizzi IPv4 letterali, ad esempio, 192.168.0.50.Gli indirizzi IPv6 non sono supportati.
- **Intervalli di subnet**: utilizza la notazione CIDR per definire intervalli di IP (ad esempio, 10.0.0.0/16).

Nota: non usare `*.tableau.com` nelle regole di routing.Il dominio `*.online.tableau.com` viene utilizzato per il filtro del proxy per le connessioni in uscita.

#### Sintassi e linee guida delle regole di routing

Per specificare i domini e i progetti per instradare o limitare il traffico Bridge, utilizza le regole seguenti:

- Il numero totale delle combinazioni di pool e regole di routing non può essere superiore a 100.
- Ogni combinazione di dominio e progetto deve essere univoca. Non è possibile salvare combinazioni duplicate.
- Il dominio o l’IP specificato deve essere accessibile per tutti i client Bridge all’interno del pool assegnato.
- Il routing basato su progetti valuta il progetto che contiene l’origine dati pubblicata o la connessione virtuale, non la cartella di lavoro o il flusso che la utilizza.I contenuti di Web authoring vengono associati solo in base al dominio.
- Prima di creare una regola Consenti, assicurati che sia presente almeno un pool denominato.Il pool predefinito rimane disponibile per garantire la compatibilità con le versioni precedenti, ma è consigliabile utilizzare pool denominati.
- Un carattere jolly iniziale facoltativo (\*) include tutti i sottodomini e deve essere seguito direttamente da un punto (`*.myco.com`).
- Non includere numeri di porta.I nomi di dominio esatti possono essere nomi di dominio completi (FQDN) o parziali (PQDN).
- Per i nomi di dominio è possibile immettere caratteri alfanumerici (`A–Z, a–z, 0–9`) e simboli comuni (`- . * / @ # % & ( ) + = [ ] { } ; : " , < > ? | \`).

**Nota:** non usare `*.tableau.com` nelle regole di routing.Il dominio `*.online.tableau.com` viene utilizzato per il filtro del proxy per le connessioni in uscita.

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 338px;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Scenario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Descrizione</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Esempio</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Nome esatto del dominio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Può essere un nome di dominio completo (FQDN) o parziale (PQDN).I numeri di porta non sono consentiti.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><code>myco.com</code></p><p><code>

marketing.myco.com</code></p><p><code>oracle.myco.com</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Intervallo di nomi di dominio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilizza un carattere jolly iniziale facoltativo (*) per includere tutti i sottodomini.Il carattere * deve essere seguito direttamente da un punto.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>*.myco.com</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Indirizzo IPv4 esatto</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Utilizza un valore letterale IPv4 (le abbreviazioni non sono consentite).Gli indirizzi IPv6 non sono consentiti.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><p><code>255.255.0.1</code></p><p><code>


192.168.0.0</code></p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Intervallo di indirizzi IPv4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Per includere un intervallo di indirizzi IPv4, utilizza la notazione CIDR per le subnet mask.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: normal;"><code>255.255.0.1/16</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Regola Blocca</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Negazione a livello di sito.Blocca la connettività Bridge agli host corrispondenti nell’intero sito, indipendentemente dal pool.Non accetta assegnazioni di pool.</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-weight: normal;"><code>oracle.myco.com</code> (Bloccato)</td></tr></tbody></table>

#### Esempi di regole di routing

**Esempio 1. Dati di database**

Supponi di desiderare che Bridge:

- Esegua attività di aggiornamento per i dati che si trovano in `data.lan` e `sqlserver.myco.lan.`.
- Impedisca le attività di aggiornamento per i dati che si trovano in `oracle.myco.lan`.

Per consentire a Bridge di supportare questo scenario, configura le seguenti regole in **Impostazioni > Regole di routing** del sito:

<table style="width: 90%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 143px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Dominio</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Tipo di regola</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Pool</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">Progetto</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-weight: bold;">Risultato</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>*.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Consenti</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Pool A</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tutti</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aggiorna i dati in <code>data.lan</code>.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><code>sqlserver.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Consenti</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: normal;">Pool B</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tutti</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Aggiorna i dati in<code> sqlserver.myco.lan</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><code>*.myco.lan</code></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Blocca</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">(Nessuno. A livello di sito)</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tutti</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Blocca le attività di aggiornamento dei dati a livello di sito per <code>*.myco.lan</code> (incluso<code> oracle.myco.lan</code>), mentre <code>sqlserver.myco.lan</code> rimane sbloccato grazie alla relativa regola Consenti esplicita.</td></tr></tbody></table>

**Esempio 2. Dati di file**

Supponi di disporre di dati di file (`\\fileserv.myco.lan\Shared\employees.csv`).Per abilitare l’accesso Bridge a questa condivisione file, crea una regola Consenti assegnata al pool di destinazione utilizzando uno dei seguenti modelli di dominio:

- Opzione 1: `*.lan`
- Opzione 2: `*.myco.lan`
- Opzione 3: `fileserv.myco.lan`

Nota: il computer host deve consentire l’accesso di rete alla cartella condivisa, i riferimenti devono utilizzare il percorso UNC completo e le origini dati basate su file devono supportare solo gli aggiornamenti delle estrazioni.

### Fase 4. Aggiungere i client a un pool

Esegui questa procedura per assegnare i client non ancora assegnati a un pool.

**Nota:** per supportare le attività di aggiornamento dei dati per tutti i dati, assicurati che i client nel pool eseguano Bridge 2021.4 (o versione successiva).

1. Nella scheda Bridge, nella tabella **Client non assegnati**, passa al client che desideri assegnare a un pool e fai clic su Assegna.
2. Nel menu a discesa Pool seleziona il pool da associare al client.
3. Ripeti la fase 2 per ogni client non assegnato da assegnare a un pool.

## Risolvere i problemi relativi al pooling

**I processi di aggiornamento di Bridge hanno esito negativo con uno degli errori elencati di seguito.**

Gli errori seguenti possono essere visualizzati nella pagina Processi e nella vista amministratore Attività in background per non estrazioni.

- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED"
    
    Questo problema è specifico dei pool predefiniti e può verificarsi per due motivi: 
    
    - Quando l’indirizzo del server o l’indirizzo IP di un’origine dati non corrisponde a una regola di routing attiva.In questo caso i processi di aggiornamento vengono instradati al pool predefinito, dove potrebbero non essere presenti client assegnati.Assicurati che esista una regola di routing Consenti per il dominio e il progetto dell’origine dati e che la regola faccia riferimento a un pool attivo.
    - Quando non sono presenti client nel pool predefinito.Per risolvere questo problema, aggiungi al pool predefinito almeno un client Bridge 2020.2 (o versione successiva).Per maggiori informazioni, consulta [Fase 4. Aggiungere i client a un pool](#step4).
- "errorID=NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL"
    
    Questo problema può verificarsi se non sono presenti client nel pool denominato.Per risolvere questo problema, aggiungi al pool denominato almeno un client Bridge 2021.4 (o versione successiva).Per maggiori informazioni, consulta [Fase 4. Aggiungere i client a un pool](#step4).
- "errorID=NO\_AGENT\_IN\_POOL\_SUPPORTS\_REMOTE\_EXTRACT\_REFRESH"
    
    Questo problema può verificarsi quando si tenta di eseguire un processo di aggiornamento senza almeno un client Bridge 2020.2 (o versione successiva) nel pool.Per risolvere questo problema, aggiungi al pool almeno un client Bridge 2020.2 (o versione successiva).Per maggiori informazioni, consulta [Fase 3. Configurare le regole di routing per i pool](#step3).
- "errorID=NO\_POOLED\_AGENTS\_CONNECTED"
    
    Questo problema può verificarsi quando nessuno dei client nel pool è disponibile per eseguire le attività di aggiornamento dei dati.Per maggiori informazioni, consulta la sezione [Configurare i pool](#status) più indietro.
- "errorID=REMOTE\_EXTRACT\_REFRESH\_ALL\_AGENTS\_BUSY" o "errorMessage: Maximum concurrency reached" nel client
    
    Questi problemi possono verificarsi se il numero di processi di aggiornamento in esecuzione in un determinato momento supera la capacità del pool di client.Per risolvere il problema, puoi eseguire le operazioni seguenti: 
    
    - Aggiungi altri client al pool.Per maggiori informazioni, consulta [Fase 4. Aggiungere i client a un pool](#step4).
    - Aumenta le dimensioni dell’impostazione **connectionPool** in ogni client.Per maggiori informazioni, consulta [Modificare le impostazioni del client Bridge](https://help.tableau.com/current/online/it-it/to_sync_change_computer_site.htm#poolcapacity).
- **"errorID= AGENTS\_IN\_POOL\_REQUIRE\_UPGRADE"**
    
    A partire da Tableau 2021.4, questo problema può verificarsi quando è necessario eseguire l’upgrade dei client nel pool a Bridge 2021.4 (o versione successiva) per eseguire attività di aggiornamento dei dati.Per maggiori informazioni sull’upgrade dei clienti, consulta [Installare Bridge](https://help.tableau.com/current/online/it-it/to_bridge_install.htm#upgrade-bridge).
- **Regole di routing duplicate o errori relativi a progetti non corrispondenti**
    
    Se le query non vengono instradate o generano un errore:
    
    - **Regole duplicate**: verifica che non siano presenti regole duplicate con un’identica combinazione di dominio e progetto.
    - **Corrispondenza del progetto**: verifica che l’origine dati o la connessione virtuale si trovi nel progetto specificato dalla regola.Se il contenuto viene spostato in un altro progetto, aggiorna la regola di conseguenza.
    
    Per ulteriori indicazioni per la risoluzione dei problemi, consulta [Gestire le regole di routing](https://help.tableau.com/current/online/it-it/routing_rules.htm)

**I client Bridge vengono disconnessi**

Questo problema può verificarsi se distribuisci un numero elevato di client con lo stesso account di servizio Windows.Quando sono presenti più di 10 client in esecuzione con un account di servizio di Windows, le misure di sicurezza dell’account possono causare la disconnessione dei client.Per maggiori informazioni, consulta [Account di servizio Windows](https://help.tableau.com/current/online/it-it/to_bridge_scale.htm#windows).

**Altri potenziali problemi dei pool**

Quando tenti di diagnosticare problemi relativi al pool, prendi in considerazione l’analisi dei seguenti file di log per un client sul computer client Bridge: _tabbridgeclijob\_<id\_processo>_, _jprotocolserver\_<id\_processo>, _stdout\_jprotocolserver\_<id\_processo>_._Per maggiori informazioni, consulta [Modificare le impostazioni del client Bridge](https://help.tableau.com/current/online/it-it/to_sync_change_computer_site.htm#log-config).

**L'aggiunta di un nuovo pool genera un errore. Si è verificato un errore di sistema interno.**

Si verifica se il numero totale delle combinazioni di pool e regole di routing supera il limite di 100.