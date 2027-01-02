---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fef98ca63a5427e8bf4d58f25185d8d0b9ea95ac5fc47c7d400a1897632e7389
title: Configurare le connessioni con le estensioni di analisi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 067d5f29359e7ca6326d302fddf8ba8ed8ac17b6556c974711af48d28346d451
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Configurare le connessioni con le estensioni di analisi

Tableau supporta un insieme di funzioni che gli utenti possono utilizzare per passare le espressioni a estensioni di analisi per l’integrazione con R, Python e Einstein Discovery.

**Nota**: puoi utilizzare gli script R e Python per eseguire operazioni di pulizia complesse nei flussi di Tableau Prep, ma la configurazione e le funzionalità supportate possono essere diverse. Per informazioni, consulta [Usare gli script R e Python nel flusso](https://help.tableau.com/current/prep/it-it/prep_scripts.htm) nella Guida di Tableau Prep.

In questo argomento viene descritto come configurare i siti in Tableau Server con le estensioni di analisi.

Poiché Tableau Server offre un meccanismo di autenticazione, può essere più sicuro esporre agli utenti la funzionalità dell’estensione di analisi attraverso Tableau Server, anziché Tableau Desktop.

Per maggiori informazioni sugli scenari utente e la configurazione di Tableau Desktop o Tableau Cloud, consulta [Passare espressioni con le estensioni di analisi](https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm) nella _Guida di Tableau Desktop e Web authoring._

I passaggi di configurazione in questo articolo sono specifici per le cartelle di lavoro. Per informazioni su come utilizzare gli script R e Python per incorporare i dati di modellazione predittiva nel flusso, consulta [Usare gli script R e Python nel flusso](https://help.tableau.com/current/prep/it-it/prep_scripts.htm) nella _Guida di Tableau Prep_.

## SSL server

Per configurare SSL per le estensioni di analisi, è necessario installare un certificato valido nel computer in cui è in esecuzione Tableau Server. Il certificato deve essere considerato attendibile da tale computer. Il campo Soggetto del certificato o una delle voci SAN deve corrispondere esattamente all’URI della configurazione del servizio delle estensioni di analisi.

## Abilitare le estensioni di analisi

Prima di configurare le estensioni, è necessario abilitare le estensioni di analisi a livello di server.

1. [Accedere all’area di amministrazione di Tableau Server](https://help.tableau.com/current/server-linux/it-it/sign_in_server_admin.htm).
    - Se nel server è presente un solo sito (predefinito), fai clic su Impostazioni e quindi procedi al passaggio 2.
    - Se nel server sono presenti più siti:
        1. In Tutti i siti, fai clic su Gestisci tutti i siti.
        2. Fai clic sulla scheda Estensioni.
2. Scorri fino a Estensioni di analisi, seleziona Abilita estensioni di analisi e quindi fai clic su Salva.
    
    ![Opzioni Estensioni di analisi con la casella di controllo Abilita estensioni di analisi.](/tableau/current/it-it/server-linux/it-it/Img/analytics-extension-server.png)

## Configurare le impostazioni delle estensioni di analisi

1. [Accedere all’area di amministrazione di Tableau Server](https://help.tableau.com/current/server-linux/it-it/sign_in_server_admin.htm).
2. Nella pagina Impostazioni, fai clic sulla scheda Estensioni e quindi scorri fino a Estensioni di analisi. Nelle distribuzioni multi-sito di Tableau Server passa al sito in cui desideri configurare le estensioni di analisi e quindi fai clic su Impostazioni > Estensioni.
3. **Solo distribuzioni multi-sito:** è necessario abilitare le estensioni di analisi in ogni sito. In Estensioni di analisi seleziona Abilita estensioni di analisi per il sito.
4. In Estensioni di analisi fai clic su Crea nuova connessione.
5. Nella finestra di dialogo Nuova connessione fai clic sul tipo di connessione da aggiungere, quindi inserisci le impostazioni di configurazione per il servizio di analisi:
    
    ![Finestra di dialogo Nuova connessione con quattro opzioni per la selezione del tipo di connessione: TabPy, Einstein Discovery, RServe e API estensioni di analisi.](/tableau/current/it-it/server-linux/it-it/Img/analytics-extension-site-cx-type.png)
6. Le opzioni da configurare dipendono dal tipo di connessione scelto:
    
    - Per una connessione Einstein Discovery, fai clic su Abilita.
    - Per le connessioni API delle estensioni di analisi, TabPy e Rserve, immetti le informazioni seguenti:
        - Nome connessione (obbligatorio): specifica il tipo di server a cui eseguire la connessione. RSERVE supporta le connessioni a R tramite il pacchetto Rserve. TABPY supporta le connessioni a Python tramite TabPy o ad altre estensioni di analisi.
        - Richiedi SSL (consigliato): seleziona questa opzione per crittografare la connessione al servizio di analisi. Se specifichi un URL `HTTPS` nel campo Nome host, devi selezionare questa opzione.
        - Nome host (obbligatorio): specifica il nome del computer o l’URL in cui è in esecuzione il servizio di analisi. Per questo campo viene applicata la distinzione tra maiuscole e minuscole.
        - Porta (obbligatorio): specifica la porta per il servizio.
        - Accedi con un nome utente e una password (consigliato): seleziona questa opzione per specificare il nome utente e la password utilizzati per l’autenticazione al servizio di analisi.
    
    **Importante:** a partire dalla versione 2026.3.0, le nuove connessioni Rserve utilizzano per impostazione predefinita HTTP anziché TCP.Puoi comunque configurare connessioni Rserve su TCP e, sebbene al momento non sia prevista alcuna data di deprecazione per le connessioni TCP, queste _verranno_ prima o poi deprecate.
    
    Una volta deprecate, tutte le connessioni a Rserve richiederanno HTTP.Ti consigliamo di eseguire la migrazione delle connessioni Rserve su TCP esistenti a HTTP prima della deprecazione.Se esegui questa operazione ora, non dovrai apportare ulteriori modifiche una volta che Rserve su TCP sarà completamente deprecato.Per informazioni dettagliate su come eseguire il passaggio di una connessione Rserve esistente da TCP a HTTP, consulta
7. Fai clic su Crea.

### Modificare o eliminare una connessione a un’estensione di analisi

Per modificare o eliminare una configurazione, passa a Estensioni di analisi nella scheda Estensioni del sito.

![Icone Modifica ed Elimina evidenziate nelle opzioni Estensioni di analisi.](/tableau/current/it-it/server-linux/it-it/Img/analytics-extension-edit-delete.png)

Fai clic sull’icona Modifica o Elimina e segui le istruzioni per modificare la configurazione.

## Requisito client: catena di certificati intermedi per il servizio esterno Rserve

È necessario installare una catena di certificati completa sui computer Tableau Desktop (Windows e Mac) che si connettono a una connessione esterna Rserve tramite Tableau Server. Questo requisito è dovuto al modo in cui Rserve gestisce l’handshake sulle connessioni sicure.

L’importazione di un certificato radice in Tableau Desktop non è sufficiente: è necessario importare l’intera catena di certificati nel computer client.

## Errori degli script

Tableau non può verificare che il rendering delle cartelle di lavoro che utilizzano un’estensione di analisi venga eseguito correttamente su Tableau Server. Possono verificarsi scenari in cui una libreria statistica necessaria è disponibile nel computer dell’utente, ma non nell’istanza dell’estensione di analisi in uso da Tableau Server.

Quando si pubblica una cartella di lavoro, verrà visualizzato un avviso se contiene viste che utilizzano un’estensione di analisi.

Questo foglio di lavoro contiene script di servizio esterni che non possono essere visualizzati sulla piattaforma di destinazione fino a quando l’amministratore non configura la connessione a un servizio esterno.

## Determinazione dell’utilizzo delle estensioni di analisi

A partire dalla versione 2021.2, le configurazioni delle estensioni di analisi vengono mappate a livello di cartella di lavoro. Ciò consente agli amministratori di utilizzare viste personalizzate per eseguire query sul repository di Tableau e determinare quali cartelle di lavoro utilizzano le varie estensioni e con quale frequenza.

A tale scopo, è necessario eseguire il join della tabella delle connessioni delle cartelle di lavoro con le tabelle che mostrano l’utilizzo delle cartelle di lavoro. Per informazioni dettagliate sulla creazione e l’utilizzo di viste amministrative personalizzate, consulta [Raccogliere i dati con il repository di Tableau Server](https://help.tableau.com/current/server-linux/it-it/perf_collect_server_repo.htm) e [Creare viste amministrative personalizzate](https://help.tableau.com/current/server-linux/it-it/adminview_postgres.htm).

## Altri articoli in questa sezione