---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 71ec28f7e73c2cc13645d940782c4b614e0e61f6ca9e79fdb08ed16df7e3b9fa
title: Databricks
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_databricks.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_databricks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a03166dc8f16409b1c88dbb832ed7efef9614992d5f94a4b9f564e3a4367190a
description: Connect Tableau to a Databricks database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
  - Tableau Cloud
---
[Passa al contenuto principale](#main-content)

# Databricks

Questo articolo descrive come connettere Tableau a un database Databricks e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui ci si vuole connettere
- Percorso HTTP dell’origine dati
- Metodo di autenticazione:
    - Accesso a Databricks (consigliato)
    - Token di accesso personale
    - Entità servizio
- Credenziali di accesso da utilizzare con il metodo di autenticazione scelto:
    - Dettagli di accesso a Databricks (OAuth)
    - Password del token di accesso personale
    - ID client e segreto dell’entità servizio
- Ottieni i dettagli di connessione per una risorsa di elaborazione Databricks.
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Databricks. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome host del server.
    2. Immetti il percorso HTTP all’origine dati.
    3. Seleziona il metodo Autenticazione: Accesso a Databricks(consigliato), Token di accesso personale o Entità servizio.
        
        Nota: l'autenticazione di base tramite nome utente e password Databricks ha raggiunto la fine del suo ciclo di vita a luglio 2024. Per maggiori informazioni, consulta [End of life for Databricks-managed passwords](https://docs.databricks.com/en/security/auth/password-deprecation.html).
    4. Immetti le credenziali di accesso per il metodo di autenticazione scelto:
        
        - per effettuare l'accesso a Databricks, accedi con l'applicazione OAuth configurata. Per maggiori informazioni, consulta [Configure Databricks sign-on from Tableau Server](https://docs.databricks.com/en/integrations/configure-oauth-tableau.html).
        - Per il token di accesso personale, digita la **password** corrispondente. Per informazioni sui token di accesso personali, consulta [Personal Access Tokens](https://docs.databricks.com/aws/en/dev-tools/auth/pat) sul sito Web di Databricks.
        - Per Entità servizio specifica un ID client e un segreto. Per maggiori informazioni sulla gestione delle entità servizio di Databricks, consulta l’argomento [Manage service principals](https://docs.databricks.com/aws/en/admin/users-groups/manage-service-principals) (in lingua inglese) nel sito Web di Databricks.
    5. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    6. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. In Schema, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
    3. In Tabella, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
    4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Procedure consigliate e risoluzione dei problemi su Databricks

Per maggiori informazioni sull'ottimizzazione delle cartelle di lavoro, delle connessioni e delle prestazioni generali di Tableau, sono disponibili numerosi consigli in [Ottimizzare le prestazioni delle cartelle di lavoro](https://help.tableau.com/current/pro/desktop/it-it/performance_tips.htm).

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

- Per informazioni sulle procedure consigliate e la risoluzione dei problemi relativi all’utilizzo di Tableau con i cluster di Databricks, consulta l’argomento [Connect Tableau and Databricks](https://docs.databricks.com/user-guide/bi/tableau.html) (in lingua inglese) sul sito Web di Databricks.