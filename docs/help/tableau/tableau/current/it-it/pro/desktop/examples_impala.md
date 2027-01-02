---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e5de3c927b80efa73dc69de210489d128c8b53f1137b50009f4500dc03cd50ea
title: Impala
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_impala.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7530aba5a1afe46f6012048f2fb4fed0e52f8101f79f17bc808c92cab54a5d40
description: Connect Tableau to an Impala database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Impala

Questo articolo illustra come connettere Tableau a un database Impala e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome e porta del server che ospita il database a cui desideri connetterti
- Metodo di autenticazione:
    
    - Nessuna autenticazione
    - Kerberos
    - Nome utente
    - Nome utente e password
    - OAuth 2.0/OIDC
- Tipo di trasporto (solo autenticazione con nome utente e password): 
    
    - Binario
    - SASL
- Le credenziali di accesso dipendono dal metodo di autenticazione scelto e possono includere quanto segue:
    
    - Nome utente
    - Password
    - Reame
    - Host FQDN
    - Nome del servizio
- Ti stai connettendo a un server SSL?
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

Nota: assicurati di utilizzare i driver più recenti. Per ottenere i driver più recenti, consulta [Impala](http://www.tableau.com/it-it/support/drivers) nella pagina di download dei driver Tableau.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Impala. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server che ospita il database e il numero di porta da utilizzare. La porta 21050 è l’impostazione predefinita.
    2. Nell’elenco a discesa **Autenticazione**, seleziona il metodo di autenticazione da utilizzare:
        
        - Seleziona **Nessuna autenticazione** se il server non richiede credenziali per l’accesso
        - Seleziona **Kerberos** se l’ambiente richiede Kerberos
        - Seleziona **Nome utente** se il server richiede solo un nome utente
        - Seleziona **Nome utente e password** se il server è protetto da password
        - Seleziona **Accesso con OAuth** per utilizzare OAuth 2.0/OIDC per federare l’identità da un IdP esterno a Impala e seleziona il **provider OAuth** che hai configurato. Per maggiori informazioni su come configurarlo, consulta [Configurare OAuth esterno per Impala](https://help.tableau.com/current/pro/desktop/it-it/config_oauth_impala.htm).
    3. Immetti le informazioni richieste. Le informazioni richieste dipendono dal metodo di autenticazione scelto.
    4. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    5. Seleziona Accedi.
        
        Quando ti connetti a un server SSL, seleziona l’opzione Richiedi SSL.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni: 
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Dall’elenco a discesa Schema, seleziona l’icona di ricerca o immetti il nome dello schema nella casella di testo e seleziona l’icona di ricerca, quindi seleziona lo schema.
    3. Dall’elenco a discesa Tabella, seleziona l’icona di ricerca o immetti il nome della tabella e seleziona l’icona di ricerca, quindi seleziona la tabella.
    4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).
        
        **Nota:** questo tipo di database supporta solo operazioni di join uguali (=).

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

## Altri articoli in questa sezione