---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a5b47f8851e7d1932ae53e0b42bd9de6ea72570bdde52d7eaac24b41f7f24cf0
title: MarkLogic
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_marklogic.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_marklogic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d10480cde3c3f5306894f326926a7d56e2b0d6f1174fe3f4ec567d3e6cfbc24
description: Connect Tableau to a MarkLogic database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# MarkLogic

Questo articolo descrive come connettere Tableau a un database MarkLogic e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui ci si vuole connettere
- Numero porta per il processo del server ODBC
- Nome utente e password
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

Utilizza questo connettore con Tableau Desktop su un computer Windows.

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona MarkLogic. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server che ospita il database a cui desideri connetterti.
    2. Immetti il numero porta per il processo del server ODBC che ospita il database a cui desideri connetterti.
    3. Immetti il nome utente e la password.
    4. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    5. Seleziona Accedi.
        
        Se la connessione non riesce, verifica che il nome utente e la password siano corretti e che il numero di porta identifichi correttamente il database MarkLogic configurato dall’amministratore del database. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Nell’elenco a discesa Schema, seleziona uno schema o utilizza la casella di testo per cercare uno schema per nome.
    3. In Tabella, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
    4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

[Tableau e MarkLogic visualizzano dati non strutturati](https://www.tableau.com/it-it/about/blog/tableau-and-marklogic), leggi l’articolo del blog di Tableau.