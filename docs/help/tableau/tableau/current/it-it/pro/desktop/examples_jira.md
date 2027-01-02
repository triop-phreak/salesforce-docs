---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1d73f4d3f06c09198f477c722f9b650cc55375d542ef4f5b3618922ddf48d280
title: Jira
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_jira.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_jira.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b3b33658df95345729b328c1141dda94865368d1cbeedc8bf3609c9900ad2c5
description: Connect Tableau to Jira and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Jira

Questo articolo descrive come connettere Tableau a Jira e come impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- URL dell’endpoint Jira
- Nome utente
- Token API o password

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti seleziona Jira. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Inserisci **l’URL** e l’**utente** dell’endpoint Jira.
    2. Seleziona uno **schema di autenticazione** e immetti il token API o la password richiesta.
    3. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni: 
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Dall’elenco a discesa Database, seleziona l’icona di ricerca o immetti il nome dello schema nella casella di testo e seleziona l’icona di ricerca, quindi seleziona lo schema.
    3. Nella casella di testo Tabella, seleziona una tabella o utilizza il campo di ricerca per cercare una tabella.
    4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.