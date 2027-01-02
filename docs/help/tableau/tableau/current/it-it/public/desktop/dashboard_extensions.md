---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d8b689faaaed0642714cb56e8ae744e05df71237e31120fe63397598b7e90803
title: Utilizzare le estensioni di dashboard
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/public/desktop/dashboard_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/it-it/dashboard_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b94e7218bd57de764c2bdf621194816fb3c4e30d0da3dad9f3fac5dc133bebf
description: Add and configure dashboard extensions to expand dashboards with third-party web applications.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Utilizzare le estensioni di dashboard

Le estensioni consentono di aggiungere funzionalità esclusive alle dashboard o di integrarle direttamente con applicazioni esterne a Tableau.L’aggiunta di estensioni è semplice: le integri nei layout della dashboard, proprio come gli altri oggetti della dashboard.

Le estensioni ampliano la funzionalità della dashboard con l’aiuto di applicazioni Web create da sviluppatori terzi.Se sei uno sviluppatore e desideri creare le tue estensioni personalizzate, consulta la [documentazione dell’API Extensions di Tableau](https://tableau.github.io/extensions-api/) su GitHub.

**Nota**: gli amministratori possono disattivare le estensioni di dashboard per [Tableau Desktop](https://help.tableau.com/current/desktopdeploy/it-it/desktop_deploy_setting_changes.htm#dashboard_extensions), [Tableau Server](https://help.tableau.com/current/server/it-it/dashboard_extensions_server.htm) e [Tableau Cloud](https://help.tableau.com/current/online/it-it/dashboard_extensions_server.htm).

## Aggiungere un’estensione a una dashboard

1. In una cartella di lavoro di Tableau, apri un foglio della dashboard.
2. Dalla sezione Oggetti trascina Estensione nella dashboard.
    
    ![Freccia che mostra come aggiungere un’estensione a una dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/dashboard_extension_add.png)
3. Nella finestra di dialogo "Aggiungi un’estensione" procedi come segue:
    
    - Cerca e seleziona un’estensione.
    - Fai clic su Accedi alle estensioni locali, quindi passa a un file .trex che hai scaricato in precedenza.
4. Se richiesto, consenti o nega l’accesso all’estensione di dashboard ai dati della cartella di lavoro.Per ulteriori informazioni, consulta [Estensioni per la sicurezza dei dati, estensioni attendibili di Tableau ed estensioni abilitate alla rete](#Data).
    
    Se consenti l’accesso, segui le istruzioni sullo schermo per la configurazione dell’estensione.
    
    **Nota:** se utilizzi Tableau Server o Tableau Cloud, gli oggetti estensione appariranno vuoti in stampe, PDF e immagini delle dashboard (comprese le immagini nelle e-mail di abbonamento).

### Configurare un’estensione di dashboard

Alcune estensioni di dashboard offrono opzioni di configurazione che consentono di personalizzare le funzionalità.

1. Seleziona l’estensione nella dashboard e, dal menu a discesa, nell’angolo in alto a destra scegli Configura.
2. Segui le istruzioni visualizzate sullo schermo per configurare l’estensione.
    
    ![Menu di scelta rapida per configurare un’estensione per una dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/dashboard_extension_configure.png)

### Ricaricare un’estensione di dashboard

Se un’estensione di dashboard non risponde potrebbe essere necessario ricaricarla, in modo simile all’aggiornamento di una pagina Web in un browser.

1. Seleziona l’estensione nella dashboard e, dal menu a discesa, nell’angolo in alto a destra scegli Ricarica.
    
    L’estensione di dashboard viene aggiornata e impostata allo stato originale.
2. Se, ricaricandola, l’estensione non è utilizzabile, prova a rimuoverla dalla dashboard e aggiungila nuovamente.

## Estensioni per la sicurezza dei dati, estensioni attendibili di Tableau ed estensioni abilitate alla rete

Le estensioni sono applicazioni Web che sono disponibili in due standard:

- Le _estensioni attendibili di Tableau_ sono state specificamente esaminate e distribuite negli host gestiti da Tableau.Includono le estensioni sviluppate e gestite da Tableau, quelle create dai partner di Tableau Exchange e distribuite con il servizio di revisione delle estensioni e il servizio di hosting di Tableau e le estensioni all’interno del nostro host delle estensioni in modalità sandbox legacy.
- Le _estensioni abilitate alla rete_ sono ospitate da un host di terze parti.Queste estensioni consentono agli sviluppatori di gestire la distribuzione delle proprie estensioni senza la mediazione di Tableau.Includono le estensioni gestite dai partner direttamente per fornire un migliore supporto alla produzione, quelle ospitate e distribuite all’interno della rete locale e infine quelle che richiedono la comunicazione con servizi di terze parti esterni a Tableau.

Prima di consentire un’estensione abilitata alla rete, assicurati che lo sviluppatore e il sito Web che la ospita siano attendibili.

Per impostazione predefinita, le estensioni utilizzano il protocollo HTTPS, che garantisce un canale crittografato per l’invio e la ricezione di dati e assicura privacy e sicurezza.Per maggiori informazioni sulla sicurezza dei dati durante l’utilizzo delle estensioni di dashboard, consulta [Sicurezza delle estensioni - Procedure consigliate per la distribuzione](https://help.tableau.com/current/server/it-it/security_extensions.htm).

### Consentire o negare l’esecuzione di un’estensione abilitata alla rete

Per impostazione predefinita, le estensioni abilitate alla rete devono richiedere l’autorizzazione per essere eseguite.Questa finestra di dialogo di autorizzazione fornisce informazioni sul server di terze parti in cui l’estensione è ospitata e sul livello di accesso ai dati che richiede.Ti consigliamo di esaminare queste informazioni prima di consentire l’esecuzione di un’estensione.

Le estensioni accedono in genere ai dati visibili in una vista.Un’estensione può richiedere un accesso più approfondito ai dati della cartella di lavoro quando richiede “Accesso completo ai dati”.Questo può includere l’accesso a tutti i dati sottostanti, a nomi di tabelle e campi dalle origini dati e a informazioni sulle connessioni all’origine dati.Prima di consentire l’esecuzione dell’estensione nella cartella di lavoro, ti consigliamo di esaminare le informazioni dichiarate nella finestra di dialogo delle autorizzazioni dell’estensione e decidere se consentire o negare l’esecuzione dell’estensione e l’accesso a questi dati.

Se stai visualizzando una dashboard con un’estensione che richiede l’accesso completo ai dati e tale accesso è negato, al posto dell’estensione viene visualizzato un messaggio.Se credi che l’estensione sia attendibile e desideri utilizzarla, puoi ripristinare l’autorizzazione e consentire l’esecuzione.

![Menu di scelta rapida per reimpostare le autorizzazioni per un’estensione per una dashboard.](/tableau/current/it-it/public/desktop/it-it/Img/dashboard_extension_reset_perms.png)

1. Seleziona l’estensione nella dashboard e, dal menu a discesa nell’angolo in alto a destra, scegli Reimposta autorizzazioni.
2. Fai clic su Consenti per consentire l’esecuzione dell’estensione e l’accesso ai dati oppure Nega per impedirne l’esecuzione.

### Verificare che JavaScript sia abilitato in Tableau Desktop

Le estensioni di dashboard interagiscono con i dati utilizzando il catalogo multimediale delle estensioni API di Tableau, una raccolta JavaScript.Se desideri utilizzare le estensioni, assicurati che JavaScript sia abilitato nelle impostazioni di sicurezza della dashboard:

Scegli Guida > Impostazioni e prestazioni > Imposta sicurezza visualizzazione Web della dashboard > Abilita JavaScript.

## Accertati che le estensioni siano eseguite su Tableau Cloud o su Tableau Server

Puoi aggiungere estensioni alle cartelle di lavoro pubblicate da Tableau Desktop o direttamente nella modalità di progettazione web di Tableau Cloud e Tableau Server.Un amministratore di Tableau deve consentire l’esecuzione delle estensioni in un sito e aggiungere le estensioni abilitate alla rete a un elenco consentiti.Gli amministratori devono consentire solo estensioni verificate e attendibili.

Se desideri utilizzare un’estensione di dashboard in Tableau Cloud o Tableau Server, invita l’amministratore a consultare [Gestire le estensioni della dashboard in Tableau Cloud](https://help.tableau.com/current/online/it-it/dashboard_extensions_server.htm) o [Gestire le estensioni della dashboard in Tableau Server](https://help.tableau.com/current/server/it-it/dashboard_extensions_server.htm).

### Assicurati che l’estensione disponga delle autorizzazioni per accedere alla cartella di lavoro o alla vista

Se pubblichi una cartella di lavoro contenente un’estensione, assicurati che l’estensione abbia accesso ai dati visibili nella vista.I dati visibili sono noti anche come dati di riepilogo.Per concedere questo accesso in Tableau Server o Tableau Cloud, assicurati che la cartella di lavoro o la vista consenta l’autorizzazione Scarica i dati di riepilogo.L’estensione non scarica i dati,ma richiede l’autorizzazione solo per poter interagire con i dati nella vista.

A seconda del fatto che tu abbia scelto di mostrare i fogli come schede al momento della pubblicazione della cartella di lavoro, puoi impostare l’autorizzazione Scarica i dati di riepilogo a livello di cartella di lavoro o di vista.Se i fogli non vengono mostrati come schede, puoi impostare l’autorizzazione a livello di vista.

Se pubblichi la cartella di lavoro o la vista in Tableau Public, l’estensione richiede anche l’accesso ai dati visibili.Per concedere l’autorizzazione, apri Impostazioni e seleziona Consenti accesso.

### Browser Web supportati per le estensioni in modalità sandbox

Le estensioni in modalità sandbox vengono eseguite in tutti i browser supportati da [Tableau Server](https://www.tableau.com/it-it/products/techspecs#server) e [Tableau Cloud](https://www.tableau.com/it-it/products/techspecs#online) a eccezione di Internet Explorer 11.

### Versioni supportate di Tableau Server per le estensioni in modalità sandbox

È possibile utilizzare le estensioni in modalità sandbox in Tableau Server 2019.4 e versioni successive.

## Ottenere supporto per estensioni di dashboard di terze parti e create dai partner di Tableau

Le estensioni create dai partner di Tableau e di terze parti non sono supportate direttamente da Tableau.Tuttavia, se hai bisogno di aiuto, sono disponibili risorse in cui puoi cercare maggiori informazioni.

- Alcune pagine dei partner su Tableau Exchange forniscono un collegamento diretto al **Supporto** per aiutarti.
- Contatta gli autori dell’estensione tramite il **collegamento al sito Web dello sviluppatore** in Tableau Exchange.

Per domande relative all’API Extensions, invitiamo gli sviluppatori a condividere le domande e richiedere assistenza tramite il [canale DataDev Slack](https://tableau-datadev.slack.com/archives/CHJ9BHKG9) oppure a [segnalare su GitHub un problema](https://github.com/tableau/extensions-api/issues) relativo all’API Extensions.