---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9236db1d382185bba62e01f3dd8d8e60947f429b3a4c1b12a4e8c060ff3600a
title: Azure SQL Synapse Analytics
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_azure_sql_dw.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_azure_sql_dw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85121c0bdc43ead9c2802fa4dae228b5470dd2464f32014f61b355155c8f1685
description: Connect Tableau to Azure Synapse Analytics (formerly SQL Data Warehouse) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Azure SQL Synapse Analytics

Questo articolo illustra come connettere Tableau ad Azure Synapse Analytics (precedentemente denominato Azure SQL Data Warehouse) e impostare l’origine dati.

**Nota:** assicurati di aver già configurato il server prima di continuare.Per maggiori informazioni sulla configurazione del server, consulta [Configurare Azure AD per OAuth e l’autenticazione moderna](https://help.tableau.com/current/server/it-it/config_oauth_azure_ad.htm).

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome completo del server che ospita il database a cui desideri connetterti, ad esempio myserver-20171113.database.windows.net
- Nome (facoltativo) del database
- Metodo di autenticazione:
    
    - Nome utente e password
    - Password di Active Directory
    - Azure Active Directory tramite OAuth (integrato)
        
        **Nota:** per utilizzare questa opzione, l’amministratore di sistema deve abilitare il "consenso dell’utente" nel tenant di Azure Active Directory dell’organizzazione.Per maggiori informazioni, consulta la documentazione di Microsoft sulla [configurazione del consenso dell’utente](https://docs.microsoft.com/en-us/azure/active-directory/manage-apps/configure-user-consent?tabs=azure-portal).
    - Entità servizio di Active Directory.Per maggiori informazioni su questo metodo di autenticazione, consulta [Entità servizio di Azure](#Azure).
- Le credenziali di accesso dipendono dal metodo di autenticazione scelto e possono includere quanto segue:
    
    - Nome utente e password
    - Nome utente e password di Active Directory
    - URL dell’istanza di Azure Active Directory
    - ClientID e segreto client dell’entità servizio
- Ti stai connettendo a un server SSL?
- Desideri impostare il livello di isolamento del database per la lettura dei dati su cui non è stato eseguito il commit?
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in **Connetti**, seleziona **Azure Synapse Analytics**.Per un elenco completo delle connessioni dati, seleziona **Altro** in **A un server**.Quindi procedi come segue:
    1. Immetti l’URL del server a cui desideri connetterti.
    2. (Facoltativo) Immetti il nome di un database se desideri connetterti a un database indipendente.
    3. Specifica la modalità di accesso al server: con un nome utente e una password, con un nome utente e una password di Active Directory, utilizzando un’entità servizio di Active Directory oppure un accesso integrato con Azure Active Directory tramite OAuth.
    4. Digita il nome utente e la password.Se si utilizza un’entità servizio, utilizza ClientID come nome utente e il segreto client come password.  
        In alternativa, se utilizzi Azure Active Directory tramite OAuth, digita un URL dell’istanza di Azure Active Directory.Per ulteriori dettagli, consulta la documentazione di Microsoft sugli [endpoint](https://docs.microsoft.com/en-us/azure/active-directory/develop/active-directory-v2-protocols#endpoints).
        
        **Nota:** se l’organizzazione utilizza più tenant di Azure Active Directory, l’URL dell’istanza di Azure Active Directory deve corrispondere al tenant in cui è configurato il database.Puoi trovare l’ID del tenant nel portale di Azure o richiederlo all’amministratore di Azure.
    5. Quando ti connetti a un server SSL, seleziona la casella di controllo Richiedi SSL.
    6. Scegli se selezionare l’opzione Leggi i dati non-commit.Questa opzione consente l’esecuzione di Tableau al livello di isolamento per la lettura dei dati di cui non è stato eseguito il commit.Query lunghe da Tableau, compresi gli aggiornamenti di estrazione, possono bloccare il database e ritardare le transazioni.Seleziona questa opzione per consentire alle query di leggere righe modificate da altre transazioni anche quando sono ancora non-commit. Quando questa opzione è deselezionata, Tableau utilizza il livello di isolamento predefinito specificato dal database.
    7. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    8. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Dall’elenco a discesa Database seleziona un database.
    3. In Tabella, seleziona una tabella o utilizza il campo di ricerca per cercare una tabella per nome.
        
        È inoltre possibile specificare una procedura archiviata nel database.Per maggiori informazioni sulle stored procedure, compreso un elenco di vincoli specifici per i database SQL Server, consulta [Usare una procedura archiviata](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_stored_procedures.htm).
    4. Trascina una tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

**Nota:** Tableau Desktop non supporta il tipo di dati TIME di Microsoft SQL Server.I campi di questo tipo di dati non vengono importati e non appaiono in Tableau Desktop.Se inclusi nelle stored procedure, i campi del tipo di dati TIME non appariranno in Tableau Desktop.Per maggiori informazioni, consulta [Usare una procedura archiviata](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_stored_procedures.htm).

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

> [!WARNING]
> 
> **Nota:** anche se l’opzione **Azure Active Directory tramite OAuth** viene visualizzata nella finestra del connettore Azure SQL Synapse Analytics, tale funzionalità non è supportata per MAC.

## Entità servizio di Azure

Tableau supporta l’utilizzo di un’entità servizio con connettori Azure Synapse e Database SQL di Azure.Un’entità servizio di Azure è un’identità di sicurezza che facilita l’accesso degli utenti alle risorse di Azure tramite servizi ospitati, applicazioni come Tableau e strumenti automatizzati.Utilizza restrizioni basate sui ruoli per gestire l’accesso alle risorse, consentendo agli utenti di regolare il livello di accesso e quali risorse possono essere raggiunte.Partendo da Azure Active Directory, le entità servizio utilizzano controlli di accesso basati sui ruoli.Possono essere utilizzate per autenticare le applicazioni Tableau in caso di connessione ad Azure Synapse o a database SQL di Azure.

Per creare un’entità servizio da utilizzare con l’autenticazione in Microsoft Entra (in precedenza noto come Azure Active Directory), [segui queste istruzioni](https://learn.microsoft.com/it-it/entra/identity-platform/howto-create-service-principal-portal) fornite da Microsoft.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.