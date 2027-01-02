---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3be4f93fab6cc7bd4bff5a22e71018f523dde4f02f5177c10e7a2ddef890067
title: IBM DB2
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_db2.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_db2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: addd673923cd0c8d8c15f8dd0b627d80271c753c5b0b1d6527aea2eb4ee234b1
description: Questo articolo descrive come connettere Tableau a un database IBM DB2 e impostare l’origine dati
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# IBM DB2

Questo articolo descrive come connettere Tableau a un database IBM DB2 e impostare l’origine dati. È inoltre possibile utilizzare questo connettore per collegarsi a un database IBM DB2 per il database z/OS. Vedi le [Specifiche tecniche](http://www.tableau.com/it-it/products/techspecs) per verificare quali database DB2 sono supportati.

**Nota:** Tableau supporta tutte le versioni delle piattaforme del sistema operativo IBM ad eccezione della serie “i”.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui vuoi connetterti (nome host) e numero di porta
- Nome del database
- Nome utente (ID utente) e password
- Ti stai connettendo a un server SSL?
- (Facoltativo) Istruzione SQL iniziale da eseguire ogni volta che Tableau si collega

Utilizza questo connettore con Tableau Desktop su un computer Windows.

### Impostazioni della porta

Il numero di porta dipende dal tipo di server a cui ti stai connettendo e se stai effettuando la connessione a una porta crittografata. In genere, utilizza 50000 per una porta non crittografata e 60000 per una porta crittografata. È possibile che il server sia configurato per l’utilizzo di una porta non standard. Se non conosci la porta a cui devi connetterti, contatta l’amministratore.

### Requisiti SSL

Questo connettore ti consente di connetterti al server tramite l’autenticazione SSL. Se lavori in un ambiente SSL, probabilmente il tuo computer è già configurato per supportare SSL. In caso di problemi di connessione SSL con Tableau, assicurati che sul computer sia installato il seguente software IBM:

- IBM Data Server Runtime Client v10.5fp3 o versione successiva

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, Tableau visualizza un messaggio nella finestra di dialogo di connessione con un link alla pagina di [download dei driver](https://www.tableau.com/it-it/support/drivers) dove si trovano i link del driver e le istruzioni di installazione.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e in Connetti, seleziona IBM DB2. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server che ospita il database (il nome dell’host), il numero di porta e il nome del database a cui desideri connetterti.
    2. Immetti il tuo nome utente (ID utente) e la password.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
    3. (Facoltativo) Seleziona SQL iniziale per specificare un comando SQL da eseguire all’inizio di ogni connessione, ad esempio quando apri la cartella di lavoro, aggiorni un estrazione, accedi o pubblichi su Tableau Server. Per ulteriori informazioni, consulta [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm).
    4. Seleziona Accedi.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Nell’elenco a discesa Schema, seleziona uno schema o utilizza la casella di testo per cercare uno schema per nome.
    3. In Tabella, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
    4. Trascina una tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

**Nota:** Tableau non supporta il tipo di dati DECFLOAT.

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.

[Connecting Tableau to a Db2 database](https://www.ibm.com/support/knowledgecenter/SS6NHC/com.ibm.swg.im.dashdb.doc/connecting/connect_connecting_tableau.html) - rivedi le istruzioni di connessione sul sito Web di IBM.