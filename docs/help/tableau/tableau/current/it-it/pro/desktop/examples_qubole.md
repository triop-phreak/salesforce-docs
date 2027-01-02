---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6b1c2803cc5f4b6df59cd4bc996a877e4d512f1d38af11d38f74914040592dd
title: Qubole Presto (deprecato)
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_qubole.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_qubole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b138a4cdfb94325fef49d9925c1fd31d2a674db9ea0c3155f4899604e4082bb
description: Connect Tableau to Qubole Presto and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Qubole Presto (deprecato)

In questo articolo viene descritto come connettere Tableau a Qubole Presto e impostare l’origine dati.

**Importante:** a partire dalla versione 2026.2, il connettore Qubole Presto è stato deprecato e verrà ritirato in una versione futura.Puoi utilizzare il connettore finché non viene ritirato.Una volta ritirato, il connettore viene rimosso dall’interfaccia utente di Tableau e qualsiasi origine dati che lo utilizza non funzionerà più come previsto.In genere, un connettore deprecato verrà ritirato 1-2 versioni dopo essere stato deprecato.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- End point: individua l’URL dell’end point basato sulla regione in cui è presente l’account Qubole
- Nome catalogo ("hive" è l’impostazione predefinita)
- Etichetta del cluster
- Password (token API)
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Qubole Presto.Per un elenco completo delle connessioni dati, seleziona Altro in A un server.Quindi procedi come segue:
    
    1. Immetti l’endpoint.
        
        **Nota:** gli utenti avanzati possono utilizzare proprietà aggiuntive nel campo **Endpoint**, ad esempio: `https:/api.qubole.com; LogLevel=6;LogPath=C:\\Users\\User\\Desktop`  
        Per maggiori informazioni, consulta la sezione "Additional Properties (Optional)" dell’argomento [Setting the JDBC Connection String](https://docs.qubole.com/en/latest/connectivity-options/use-qubole-drivers/JDBC-driver/additional-properties.html) sul sito Web di Qubole.
    2. Immetti il nome del catalogo.
    3. Immetti l’etichetta del cluster.
    4. Immetti la password, ovvero un token API.
    5. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    6. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. In Schema, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
    3. In Tabella, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
    4. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.