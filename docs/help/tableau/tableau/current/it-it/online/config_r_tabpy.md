---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fe8efdb321c8f33040c99ba62fc6fb82ef9e62e6e102eeb287d8d9d4ca8f9a4
title: Configurare le connessioni con le estensioni di analisi
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/online/it-it/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1867014a8723d4b7aeb2ae5a62aa18959cc86650f37b4b20ed448521b0d82ed3
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[Passa al contenuto principale](#main-content)

# Configurare le connessioni con le estensioni di analisi

Le estensioni di analisi consentono di estendere i calcoli dinamici di Tableau in una cartella di lavoro con linguaggi come R e Python, con Einstein Discovery, e con altri strumenti e piattaforme. Questi endpoint di impostazioni consentono di configurare le estensioni di analisi nel sito in Tableau Cloud. Per maggiori informazioni, consulta [Analytics Extensions API](https://tableau.github.io/analytics-extensions-api/).

Per maggiori informazioni sugli scenari utente e la configurazione delle estensioni di analisi in Tableau Desktop o per il Web authoring, consulta [Passare le espressioni con estensioni di analisi](https://help.tableau.com/current/pro/desktop/it-it/r_connection_manage.htm) nella _Guida di Tableau Desktop e Web authoring._

**Nota:** a partire da giugno 2021, puoi creare più connessioni a estensioni di analisi per un sito, incluse più connessioni per lo stesso tipo di estensione (attualmente è previsto un limite di una singola estensione di analisi di Einstein Discovery per ogni sito). Per maggiori dettagli, consulta [Note sulla versione di Tableau Cloud](https://help.tableau.com/current/online/it-it/whatsnew_online.htm#2021-2-multiple-analytics-ext-per-TOLsite).

In questo argomento viene descritto come configurare i siti in Tableau Cloud con le estensioni di analisi.

## Requisiti di sicurezza e configurazione

Per una maggiore sicurezza, Tableau Cloud richiede un canale crittografato e l’accesso autenticato ai servizi esterni utilizzati per le estensioni di analisi.

### Certificato

Il server che esegue il servizio esterno per le estensioni di analisi deve essere configurato con un certificato TLS/SSL valido da un’autorità di certificazione (CA) di terze parti attendibile. Tableau Cloud non stabilirà una connessione con server esterni configurati con un certificato autofirmato, un certificato da un’infrastruttura a chiave pubblica privata o un certificato non ritenuto attendibile da un’autorità di certificazione di terze parti autorevole.

### Configurazione dell’elenco consentiti del firewall

Molte organizzazioni distribuiscono un firewall che richiede l’aggiunta di eccezioni all’elenco consentiti per host noti all’esterno della rete. In questo scenario, sarà necessario specificare due indirizzi IP di Tableau Cloud come eccezioni. Gli indirizzi IP di Tableau Cloud utilizzati per le connessioni ai server delle estensioni di analisi sono `44.224.205.196` e `44.230.200.109`.

## Configurare le impostazioni delle estensioni di analisi

1. Accedi a Tableau Cloud come amministratore del sito.
2. Fai clic su Impostazioni.
3. Nella pagina Impostazioni, fai clic sulla scheda Estensioni e quindi scorri fino a Estensioni di analisi.
4. Seleziona Abilita estensioni di analisi per il sito.
5. Fai clic su Crea nuova connessione.
6. Nella finestra di dialogo Nuova connessione fai clic sul tipo di connessione da aggiungere, quindi inserisci le impostazioni di configurazione per il servizio di analisi:
    
    ![Finestra di dialogo Nuova connessione con quattro opzioni per la selezione del tipo di connessione: TabPy, Einstein Discovery, RServe e API estensioni di analisi.](/tableau/current/it-it/online/it-it/Img/analytics-extension-site-cx-type.png)
7. Le opzioni da configurare dipendono dal tipo di connessione scelto:
    
    - Per una connessione Einstein Discovery, fai clic su Abilita.
    - Per le connessioni API delle estensioni di analisi, TabPy e Rserve, immetti le informazioni seguenti:
        - Nome connessione: specifica il tipo di server a cui eseguire la connessione. RSERVE supporta le connessioni a R tramite il pacchetto Rserve. TABPY supporta le connessioni a Python tramite TabPy o ad altre estensioni di analisi.
        - Richiedi SSL: seleziona questa opzione per crittografare la connessione al servizio di analisi. Se specifichi un URL `HTTPS` nel campo Nome host, devi selezionare questa opzione.
        - Nome host: specifica il nome del computer o l’URL in cui è in esecuzione il servizio di analisi. Per questo campo viene applicata la distinzione tra maiuscole e minuscole.
        - Porta: specifica la porta per il servizio.
        - Accedi con un nome utente e una password: seleziona questa opzione per specificare il nome utente e la password utilizzati per l’autenticazione al servizio di analisi.
    
    **Importante:** a partire dalla versione 2026.3.0, le nuove connessioni Rserve utilizzano per impostazione predefinita HTTP anziché TCP.Puoi comunque configurare connessioni Rserve su TCP e, sebbene al momento non sia prevista alcuna data di deprecazione per le connessioni TCP, queste _verranno_ prima o poi deprecate.
    
    Una volta deprecate, tutte le connessioni a Rserve richiederanno HTTP.Ti consigliamo di eseguire la migrazione delle connessioni Rserve su TCP esistenti a HTTP prima della deprecazione.Se esegui questa operazione ora, non dovrai apportare ulteriori modifiche una volta che Rserve su TCP sarà completamente deprecato.Per informazioni dettagliate su come eseguire il passaggio di una connessione Rserve esistente da TCP a HTTP, consulta
8. Fai clic su Salva.

### Modificare o eliminare una connessione a un’estensione di analisi

Per modificare o eliminare una configurazione, passa a Estensioni di analisi nella scheda Estensioni del sito.

![Icone Modifica ed Elimina evidenziate nelle opzioni Estensioni di analisi.](/tableau/current/it-it/online/it-it/Img/analytics-extension-edit-delete.png)

Fai clic sull’icona Modifica o Elimina e segui le istruzioni per modificare la configurazione.

## Errori degli script

Tableau non può verificare che il rendering delle cartelle di lavoro che utilizzano un’estensione di analisi venga eseguito correttamente su Tableau Cloud. Possono verificarsi scenari in cui una libreria statistica necessaria è disponibile nel computer dell’utente, ma non nell’istanza dell’estensione di analisi in uso da Tableau Cloud.

Quando si pubblica una cartella di lavoro, verrà visualizzato un avviso se contiene viste che utilizzano un’estensione di analisi.

Questo foglio di lavoro contiene script di servizio esterni che non possono essere visualizzati sulla piattaforma di destinazione fino a quando l’amministratore non configura la connessione a un servizio esterno.

## Altri articoli in questa sezione