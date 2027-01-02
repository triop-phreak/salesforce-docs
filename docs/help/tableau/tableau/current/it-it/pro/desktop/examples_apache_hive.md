---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 228232c23b81b0b96fd63c00f452aaa60432ca7df306575acec0cc1ca68b7aa1
title: Apache Hive
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_apache_hive.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_apache_hive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d804cb8bd14c703d261073b09c93b039614bc2cba086b90af3460e6faab1d612
description: Connect Tableau to open-source Apache Hive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Apache Hive

Questo articolo descrive come connettere Tableau al prodotto open source Apache Hive e come impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui vuoi connetterti e numero di porta
- Metodo di autenticazione:
    
    - Nessuna
    - Anonima
    - Normale
    - LDAP
    - Integrata (Kerberos)
- Nome utente e password dipendono dal metodo di autenticazione scelto
- Modalità di trasporto
- Database
- Ti stai connettendo a un server SSL?

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti seleziona Apache Hive. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome **Server** e la **Porta**.
    2. Seleziona un metodo di **autenticazione** e, se richiesto, immetti nome utente e password.
    3. Seleziona una **modalità di trasporto.**
    4. (Facoltativo) Immetti un **database** a cui connetterti.
    5. Imposta Usa SSL su True se SSL è necessario.
    6. (Facoltativo) Specifica il certificato del server SSL in formato PEM completo o fornisci il percorso locale del file del certificato. Se non è specificato, viene accettato qualsiasi certificato considerato attendibile dal computer.
    7. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Dall’elenco a discesa Database seleziona un database.
    3. In Tabella, seleziona una tabella o utilizza il campo di ricerca per cercare una tabella per nome.
    4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.