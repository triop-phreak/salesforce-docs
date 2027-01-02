---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5190a8a1a968ad99fe6c3bdddca1dc86ada98e2f9b9036eb6ffccca62e0a574c
title: Microsoft SQL Server
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_sqlserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_sqlserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fea491aa5d4f69675e65cc5ccb6fadf734304f3aed143eeea0264f7877fb88df
description: Connect Tableau to a Microsoft SQL Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# Microsoft SQL Server

Questo articolo illustra come connettere Tableau a un database di Microsoft SQL Server e impostare l’origine dati.

Nota: utilizza il connettore di Microsoft SQL Server per connetterti a Microsoft SQL Server Parallel Data Warehouse (PDW), Microsoft Azure Synapse Analytics (precedentemente denominato Azure SQL Data Warehouse) o Microsoft Azure SQL Database.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server a cui desideri connetterti
- Numero porta se desideri connetterti a una porta diversa dalla predefinita (facoltativo)
- Nome di un database se desideri connetterti a un database indipendente (facoltativo)
- Metodo di autenticazione: autenticazione Windows o nome utente e password
- Ti stai connettendo a un server SSL?
- Desideri impostare il livello di isolamento del database per la lettura dei dati su cui non è stato eseguito il commit?
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Microsoft SQL Server.Per un elenco completo delle connessioni dati, seleziona Altro in A un server.Quindi procedi come segue:
    
    1. Immetti il nome del server a cui desideri connetterti.
        
        Per connetterti a una porta non predefinita, utilizza il formato `<server name>, <port number>` quando immetti il nome del server.Ad esempio, `ExampleServer, 8055`.
    2. (Facoltativo) Immetti il nome di un database se desideri connetterti a un database indipendente.
    3. Seleziona come desideri accedere al server.Specifica se utilizzare l’autenticazione Windows o un nome utente e una password specifici.Se il server è protetto da password e non sei in un ambiente Kerberos, dovrai immettere il nome utente e la password.
        
        Quando ti connetti a un server SSL, seleziona la casella di controllo Richiedi SSL.
    4. Scegli se selezionare l’opzione Leggi i dati non-commit.Questa opzione consente l’esecuzione di Tableau al livello di isolamento per la lettura dei dati di cui non è stato eseguito il commit.Query lunghe da altre transazioni, compresi gli aggiornamenti delle estrazioni, possono bloccare il database e ritardare le transazioni di Tableau.Seleziona questa opzione per consentire alle query di leggere righe modificate da altre transazioni anche quando sono ancora non-commit. Quando questa opzione è deselezionata, Tableau utilizza il livello di isolamento predefinito specificato dal database.
    5. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    6. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
        
        **Nota per gli utenti di Ubuntu**: se riscontri problemi nell’effettuare connessioni SSL su una distribuzione Ubuntu, potrebbe essere necessario configurare i percorsi di certificazione CA.Per maggiori informazioni, consulta [Configurare SSL per le connessioni JDBC](https://help.tableau.com/current/pro/desktop/it-it/jdbc_ssl_config.htm).
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Nell’elenco a discesa Database, seleziona un database o utilizza la casella di testo per cercare un database per nome.
    3. In Tabella, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
        
        È inoltre possibile specificare una procedura archiviata nel database.Per maggiori informazioni sulle stored procedure, compreso un elenco di vincoli specifici per i database SQL Server, consulta [Usare una procedura archiviata](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_stored_procedures.htm).
    4. Trascina la tabella o la procedura archiviata sulla finestra di progetto, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).Puoi anche utilizzare codice SQL personalizzato per eseguire analisi spaziali avanzate su colonne spaziali in Microsoft SQL Server.Per maggiori informazioni, consulta [Utilizzo di SQL personalizzato e RAWSQL per l’esecuzione di analisi spaziali avanzate](https://help.tableau.com/current/pro/desktop/it-it/maps_spatial_sql.htm#Use).

**Nota:** Tableau Desktop non supporta il tipo di dati TIME di Microsoft SQL Server.I campi di questo tipo di dati non vengono importati e non appaiono in Tableau Desktop.Se inclusi nelle stored procedure, i campi del tipo di dati TIME non appariranno in Tableau Desktop.Per maggiori informazioni, consulta [Usare una procedura archiviata](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_stored_procedures.htm).

## Accedere su Mac

Se usi Tableau Desktop su un Mac, quando immetti il nome del server per connetterti, utilizza un nome di dominio completo, come mydb.test.ourdomain.lan, invece di un nome di dominio relativo, come mydb o mydb.test.

In alternativa, aggiungi il dominio all’elenco dei domini di ricerca per il computer Mac. In questo modo, quando ti connetterai, dovrai specificare solo il nome del server. Per aggiornare l’elenco dei domini di ricerca, vai su Preferenze di sistema > Rete > Avanzate, quindi apri la scheda DNS.

## Connessione a cluster ad alta disponibilità

Quando si effettua una connessione a un server SQL che fa parte di un cluster ad alta disponibilità, potrebbe essere utile personalizzare la connessione mediante il parametro `MultiSubnetFailover`.Se si perde una connessione, questo parametro consente di ripristinarla più rapidamente mediante tentativi di connessione a tutti gli indirizzi IP specificati per il server in parallelo finché non viene stabilita una connessione.

A tale scopo, crea un file TDC (o aggiorna il file TDC esistente) per personalizzare la stringa di connessione e le personalizzazioni dei parametri ODBC extras utilizzate.Sarà necessario includere la personalizzazione riportata di seguito:

<customization name='odbc-connect-string-extras' value='MultiSubnetFailover=yes;' />

Per ulteriori informazioni sulla configurazione di questa opzione per la connessione a SQL Server, consulta [Personalizzare la stringa di connessione per i connettori nativi](Https://help.tableau.com/current/pro/desktop/it-it/connect_string_custom.htm) e [Personalizzare e ottimizzare una connessione](https://help.tableau.com/current/pro/desktop/it-it/connect_customize.htm).

Per maggiori informazioni sull’ottimizzazione della connessione ai cluster ad alta disponibilità, consulta [Supporto di SQL Server per l’alta disponibilità - Ripristino di emeregenza](https://learn.microsoft.com/en-us/sql/relational-databases/native-client/features/sql-server-native-client-support-for-high-availability-disaster-recovery?view=sql-server-ver15) (in inglese).

**Nota**: quando si utilizzano le personalizzazioni dei parametri ODBC extras su Tableau Server, i parametri (in questo caso `MultiSubnetFailover`) devono essere aggiunti all’elenco di parametri ODBC extras.Per istruzioni, consulta [Personalizzare la stringa di connessione per i connettori nativi](Https://help.tableau.com/current/pro/desktop/it-it/connect_string_custom.htm).Tableau Cloud supporta già questa proprietà del driver in caso di pubblicazione di una cartella di lavoro contenente un file TDC da Tableau Desktop.

## Risolvere il messaggio di errore "Foglio di lavoro non disponibile"

Quando apri una cartella di lavoro, potresti visualizzare un messaggio di errore "Foglio di lavoro non disponibile" e, quando selezioni Modifica connessione, potrebbero essere richieste le credenziali di accesso.Questo errore in genere appare in una delle due circostanze seguenti:

- Non disponi dell’accesso a una connessione dati utilizzata nella cartella di lavoro.
- Le credenziali non sono valide, ad esempio la password è scaduta.

Per risolvere il problema, verifica che le tue credenziali di accesso siano corrette.Se lo sono, rivolgiti all’amministratore di Tableau per richiedere l’accesso alla connessione dati.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

[Connettersi ai dati spaziali in un database](https://help.tableau.com/current/pro/desktop/it-it/maps_spatial_sql.htm)