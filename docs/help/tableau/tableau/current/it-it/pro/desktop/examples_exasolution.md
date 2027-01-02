---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17a0e2052ebd4902d4c6a7cfd0421c43c19765235ab0e2c0b952795901928dd7
title: Exasol
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_exasolution.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_exasolution.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a502faac97533eb18ba043e9cb108ea395f19d229081898a6380b2c79ed4970
description: Connect Tableau to data in the Exasol platform and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Exasol

Questo articolo descrive come connettere Tableau ai dati archiviati nella piattaforma Exasol e impostare l’origine dati. Tableau può connettersi a Exasol versione 4.2 e successive.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server a cui desideri connetterti
- Nome utente e password
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti, seleziona Exasol. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server a cui desideri connetterti.
    2. Immetti il nome utente e la password.
    3. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    4. Seleziona Accedi.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Nell’elenco a discesa Schema, seleziona uno schema o utilizza la casella di testo per cercare uno schema per nome.
    3. In Tabella, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
    4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.