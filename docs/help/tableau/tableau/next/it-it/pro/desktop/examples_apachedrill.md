---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c05bf3c0e51edb01de6901753d7f07ba276d92cb7a470ff606c8e50d96afee7e
title: Apache Drill
collection: tableau
version: next
locale: it-it
portal_url: https://docs.salesforce.com/tableau/next/it-it/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/it-it/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 221fa9e17818f2ce764e6135cf83bee52f99260e99a9e417e5fdda98c08ac932
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Apache Drill

Questo articolo descrive come connettere Tableau ai dati di Apache Drill e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Tipo di connessione:
    
    - Diretta: nome del server
    - Zookeeper: quorum e ID cluster
- Autenticazione:
    
    - Nessuna autenticazione
    - Nome utente e password

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti, seleziona Apache Drill . Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Seleziona il metodo di Connessione:
        
        - Diretta: inserisci il nome del server.
        - Zookeeper: immetti il Quorum e l’ID cluster.
    2. Seleziona il metodo di Autenticazione:
        
        - Nessuna autenticazione
        - Nome utente e password: inserisci il nome utente e la password.
    3. Seleziona Accedi.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. In Schema, seleziona uno schema dall’elenco a discesa.
    3. In Tabella, seleziona una tabella e trascinala nell’canvas.
        
        Per informazioni sulla connessione a più tabelle, consulta [Creare un join dei dati](https://help.tableau.com/v0.0/pro/desktop/it-it/joining_tables.htm).
    4. Seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/v0.0/pro/desktop/it-it/customsql.htm).

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/v0.0/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/v0.0/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.