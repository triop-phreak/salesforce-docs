---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee961a0beedcc76d20bf61947279abe1386ea225ca34deef5157776b519f32c8
title: Connettore PostgreSQL - Tableau
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_postgresql.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_postgresql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 170bbf272df856399468fa39c7568b4fcc1e4709d4db8b6133c77fe2c488a41b
description: Connect Tableau to a PostgreSQL database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# PostgreSQL

Questo articolo descrive come connettere Tableau a un database PostgreSQL e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Il nome del server che ospita il database a cui desideri connetterti
- Nome del database
- Metodo di autenticazione: Autenticazione integrata o con nome utente e password
- Ti stai connettendo a un server SSL?
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona PostgreSQL. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server che ospita il database a cui desideri connetterti.
    2. Immetti il nome del database.
    3. Seleziona come desideri accedere al server. Specifica se utilizzare l’Autenticazione integrata o nome utente e password. Se il server è protetto da password e non sei in un ambiente Kerberos, devi immettere il nome utente e la password.
        
        **Nota:** se utilizzi un Mac non collegato correttamente al dominio, questo non potrà rilevare che Kerberos viene utilizzato all’interno del dominio stesso. Di conseguenza, l’elenco a discesa Autenticazione non sarà disponibile.
        
        Quando ti connetti a un server SSL, seleziona la casella di controllo Richiedi SSL.
    4. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    5. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. In Tabella, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
        
        A partire dalla versione 2019.2 di Tableau, puoi connetterti a colonne spaziali. Per maggiori informazioni, consulta [Connettersi ai dati spaziali in un database](https://help.tableau.com/current/pro/desktop/it-it/maps_spatial_sql.htm).
    3. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

**Nota:** non è consigliabile utilizzare [pgBouncer](https://www.pgbouncer.org/config.html) poiché Tableau si basa su connessioni stateful. Se devi usare pgBouncer con Tableau, configuralo nel modo seguente.

server\_reset\_query=DISCARD ALL (impostazione predefinita)

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.