---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eca762eb9a5d89c2515be6d23f2df5b16529d3296d537eeb7bd8ec28dea8f146
title: Data Virtualization di TIBCO
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7d0d0bec4c777f10465e4eb31af5e5aa5ab94a36dabe819965aded6817525c68
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[Passa al contenuto principale](#main-content)

# Data Virtualization di TIBCO

In questo articolo viene descritto come connettere Tableau a un database virtuale Data Virtualization di TIBCO (precedentemente denominato Cisco Information Server) e configurare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita i dati a cui ti vuoi connettere
- (Facoltativo) Nome dominio
- Nome origine dati
- Metodo di autenticazione: autenticazione Windows, Kerberos o nome utente e password
- Ti stai connettendo a un server SSL?
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

Utilizza questo connettore con Tableau Desktop su un computer Windows.

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti, seleziona Data Virtualization di TIBCO. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server che ospita i dati a cui desideri connetterti.
    2. (Facoltativo) Immetti il nome del dominio.
    3. Inserisci il nome dell’origine dati a cui vuoi collegarti.
    4. Seleziona come desideri accedere al server. Specifica se utilizzare l’autenticazione Windows, Kerberos oppure un nome utente e una password.
        
        Quando ti connetti a un server SSL, seleziona la casella di controllo Richiedi SSL.
    5. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    6. Seleziona Accedi.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Dall’elenco a discesa Catalogo , immetti il nome catalogo nella casella di testo oppure seleziona il catalogo dall’elenco.
    3. Dall’elenco a discesa Schema, inserisci il nome dello schema nella casella di testo oppure seleziona lo schema dall’elenco.
    4. In Tabella immetti il nome della tabella nella casella di testo oppure seleziona la tabella dall’elenco.
    5. Trascina la tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.