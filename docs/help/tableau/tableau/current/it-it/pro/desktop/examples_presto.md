---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ee096be86cfb894281506f91d4de61053cec1a80799e367828baa7c18d408b9
title: Presto
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_presto.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_presto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba41ee9833bcd70b287d3487f70775e452da03755575458c81b0e418c4def9b7
description: Connect Tableau to a Presto database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Presto

Questo articolo descrive come connettere Tableau a un database Presto impostare l’origine dati.

Tableau si collega a Presto 141t da Teradata e alle istanze Presto locali e di Amazon EMR per la versione 0.148 di Presto.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui ci si vuole connettere
- Catalogo
- Metodo di autenticazione:
    
    - Nome utente
    - LDAP
        
        Nota: l’autenticazione LDAP è disponibile a partire dalla versione 10.3.2 di Tableau Desktop.
- Credenziali di accesso. Le tue scelte dipendono dal metodo di autenticazione scelto e possono includere quanto segue:
    
    - Nome utente
    - Password
- Ti stai connettendo a un server SSL?
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

**Nota:** se stai eseguendo la connessione a PrestoDB, scarica il driver appropriato dalla pagina di PrestoDB. Se stai eseguendo la connessione a Trino (precedentemente denominato PrestoSQL), scarica il driver appropriato dalla pagina di Trino. Il driver Trino funziona solo nelle versioni di Tableau 2021.3, 2021.2.2, 2021.1.5, 2020.4.8, 2020.3.12 e successive.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Presto. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server a cui desideri connetterti.
    2. Immetti il nome del catalogo.
    3. Seleziona il metodo di Autenticazione, ovvero Nome utente o LDAP, quindi immetti le credenziali richieste.
        
        Quando ti connetti a un server SSL, seleziona la casella di controllo Richiedi SSL.
    4. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    5. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Dall’elenco a discesa Schema, seleziona l’icona di ricerca o immetti il nome dello schema nella casella di testo e seleziona l’icona di ricerca, quindi seleziona lo schema.
    3. Dall’elenco a discesa Tabella, seleziona l’icona di ricerca o immetti il nome della tabella e seleziona l’icona di ricerca, quindi seleziona la tabella.
    4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

- [SSL unidirezionale per le connessioni JDBC](https://help.tableau.com/current/pro/desktop/it-it/jdbc_ssl_config.htm): configura l’attendibilità per un certificato autofirmato o CA in caso di utilizzo di SSL unidirezionale con un connettore JDBC.