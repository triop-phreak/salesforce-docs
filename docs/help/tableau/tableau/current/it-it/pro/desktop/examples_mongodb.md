---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2ea7e83071faaa0f2c06aa70c57b0134a5017a05cace6e71600c3ebe83ec57e
title: Connettore MongoDB per BI (deprecato)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_mongodb.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_mongodb.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8aa95713565ba6e8d122ebc7a496d4446766a9420f01f74cc0c26c377afb3ad7
description: Connect Tableau to MongoDB BI data and set up the data source (connector deprecated).
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Connettore MongoDB per BI (deprecato)

Questo articolo descrive come connettere Tableau ai dati di business intelligence (BI) di MongoDB e impostare l’origine dati.

> [!WARNING]
> 
> **Avviso**: il connettore MongoDB per BI è stato deprecato a partire dalla versione 2025.3. Puoi utilizzare il connettore finché non viene ritirato. Una volta ritirato, il connettore viene rimosso dall’interfaccia utente di Tableau e qualsiasi origine dati che lo utilizza non funzionerà più come previsto. In genere, un connettore deprecato verrà ritirato 1-2 versioni dopo essere stato deprecato.

**Nota:** al posto di questo connettore, utilizza il nuovo [connettore per l’interfaccia SQL di MongoDB su Tableau Exchange](https://exchange.tableau.com/products/1080 "Collegamento alle informazioni sul connettore MongoDB su Tableau Exchange").

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui ci si vuole connettere
- Nome utente e password, se è abilitata l’autenticazione con MongoDB
- Nome del database associato alle credenziali dell’utente, se è abilitata l’autenticazione con MongoDB
- Ti stai connettendo a un server SSL?
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

Installa ed esegui il connettore BI MongoDB, versione 2.1 o successiva, prima di poter connettere Tableau ai dati di BI di MongoDB.

Per ottenere il connettore BI MongoDB, accedi al sito Web MongoDB e [scarica il connettore](https://www.mongodb.com/try/download/bi-connector). Segui le istruzioni di [installazione](https://www.mongodb.com/docs/bi-connector/current/installation) nel sito Web MongoDB.

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Connettore BI MongoDB. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server.
    2. Se è abilitata l’autenticazione con MongoDB, immetti il nome utente con il nome del database associato e la password. Per informazioni sul formato corretto da utilizzare, consulta [Opzioni di accesso](#Sign-in). Se l’autenticazione con MongoDB non è abilitata, procedi al passaggio c.
        
        Quando ti connetti a un server SSL, seleziona la casella di controllo Richiedi SSL. Per maggiori informazioni sulla connessione a MongoDB con SSL, consulta [Connecting Tableau to MongoDB](https://www.mongodb.com/it/tableau?jmp=tbl) sul sito Web MongoDB.
    3. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    4. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Seleziona la scheda foglio per avviare l’analisi.

## Opzioni di accesso

Gli account utente in MongoDB sono associati a database logici specifici in MongoDB. Quando gli utenti accedono a MongoDB, devono specificare il nome del database associato alle loro credenziali. Questa operazione si esegue passando opzioni speciali nella stringa del nome utente. Se l’utente `henrywilson`, ad esempio, è associato al database `example` , inserirà quanto segue nel campo Nome utente.

`henrywilson?source=example`

Puoi utilizzare l’opzione `mechanism` per definire il meccanismo di autenticazione se desideri utilizzare un meccanismo diverso da quello predefinito, SCRAM-SHA-1. Se l’utente `henrywilson` , ad esempio, desidera connettersi al database `example` utilizzando il challenge-response come meccanismo di autenticazione, inserirà quanto segue nel campo Nome utente:

`henrywilson?source=example,mechanism=MONGODB-CR`

Per maggiori informazioni sulle opzioni di autenticazione, consulta il sito Web [MongoDB](https://docs.mongodb.com/manual/reference/connection-string#authentication-options).

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.