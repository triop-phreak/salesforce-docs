---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f839457d73eae98edae848cb4643b9297aa451f82aa9252b293f6b66a6a770bc
title: Apache Impala
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/examples_apache_impala.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/examples_apache_impala.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a71730cb93aac57e1e5580ffb3d045d6a83ab4a4bd5c5ac2fe039d16fb31474f
description: Connect Tableau to open-source Apache Impala and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Apache Impala

Questo articolo descrive come connettere Tableau al prodotto open source Apache Impala e come impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui vuoi connetterti e numero di porta
- Autenticazione:
    
    - Nessuna
    - LDAP
    - Integrata (Kerberos)
- Nome utente e password dipendono dal metodo di autenticazione scelto
- Modalità di trasporto
- Database
- Versione del protocollo Thrift
- Ti stai connettendo a un server SSL?

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti seleziona Apache Impala. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome **Server** e la **Porta**.
    2. Seleziona un metodo di **autenticazione** e, se richiesto, immetti nome utente e password.
    3. Seleziona una **modalità di trasporto**
    4. (Facoltativo) Immetti un **database** a cui connetterti.
    5. Imposta **Usa SSL** su **True** se SSL è necessario.
    6. (Facoltativo) Specifica il certificato del server SSL in formato PEM completo o fornisci il percorso locale del file del certificato. Se non è specificato, viene accettato qualsiasi certificato considerato attendibile dal computer.
    7. Seleziona una **versione del protocollo** Thrift.
    8. Seleziona **Accedi**.
        
        **Nota**: se Tableau non riesce a effettuare la connessione, verifica che le credenziali siano corrette. Se non riesci comunque a connetterti, contatta l’amministratore del database o della rete.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati.
    2. Dall’elenco a discesa Database seleziona un database.
    3. In Tabella, seleziona una tabella o utilizza il campo di ricerca per cercare una tabella per nome.
    4. Trascina una tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/v0.0/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/v0.0/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.