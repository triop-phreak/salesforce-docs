---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c3a9a62a1380299fea8853cf601c48911c6b3b36119dd070062e548ab8a0f8d
title: SAP SuccessFactors
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 642b064b28964b7e43c5fc388b5aed944626374c48d76c12f4e058507f6ebdc5
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# SAP SuccessFactors

Questo articolo illustra come connettere Tableau all’applicazione SAP SuccessFactors e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli le seguenti informazioni di connessione:

- ID account ambiente
- Informazioni di autenticazione

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona SuccessFactors. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti l’ID dell’applicazione.
    2. Immetti le informazioni di autenticazione.
    3. Seleziona **Accedi**.
    
    **Nota**: se Tableau non riesce a effettuare la connessione, verifica che le credenziali siano corrette. Se non riesci comunque a connetterti, contatta l’amministratore della rete o del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Dall’elenco a discesa **Database** seleziona un database.
    3. In **Tabella**, seleziona una tabella o utilizza il campo di ricerca per cercare una tabella per nome.
    
    ## Vedi anche
    
    - [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
    - [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.