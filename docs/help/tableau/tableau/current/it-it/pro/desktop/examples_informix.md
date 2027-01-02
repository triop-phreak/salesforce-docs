---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5171ff7ad01c45ae3741781392533c64c4fe547bfbc33f541081d64fe6938f69
title: IBM Informix
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/examples_informix.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/examples_informix.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4be391fea177e3a86c922d9a2f118e9caba7b392615a7527aeecd9dfd84eecf2
description: Connect Tableau to an IBM Informix database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[Passa al contenuto principale](#main-content)

# IBM Informix

Questo articolo descrive come connettere Tableau a un database IBM Informix e impostare l’origine dati.

## Prima di iniziare

Prima di iniziare, raccogli queste informazioni di connessione:

- Nome del server che ospita il database a cui vuoi connetterti (nome host) e numero di porta
- Nome del database
- Nome utente (ID utente) e password
- Ti stai connettendo a un server SSL?

### Impostazioni della porta

Il numero di porta dipende dal tipo di server a cui ti stai connettendo e se stai effettuando la connessione a una porta crittografata. In genere, utilizza 50000 per una porta non crittografata e 60000 per una porta crittografata. È possibile che il server sia configurato per l’utilizzo di una porta non standard. Se non conosci la porta a cui devi connetterti, contatta l’amministratore.

### Requisiti SSL

Questo connettore ti consente di connetterti al server tramite l’autenticazione SSL. Se lavori in un ambiente SSL, probabilmente il tuo computer è già configurato per supportare SSL. In caso di problemi di connessione SSL con Tableau, assicurati che sul computer sia installato il seguente software IBM:

- IBM Data Server Runtime Client v10.5fp3 o versione successiva
- Libreria SSL GSK8

**Nota:** IBM Data Server Runtime Client e la libreria GSK8 devono avere lo stesso numero di bit. Ad esempio, devono essere entrambi a 32 bit o 64 bit. Per maggiori informazioni, consulta [Installation of the GSK8 SSL Library](https://www.ibm.com/support/knowledgecenter/SSEPGG_11.1.0/com.ibm.db2.luw.admin.sec.doc/doc/t0053518.html) sul sito Web IBM.

### Driver necessario

Questo connettore richiede un driver per comunicare con il database. Se il driver non è installato sul computer, accedi alla pagina [Scaricare il driver](https://www.tableau.com/it-it/support/drivers) per le istruzioni.

## Effettuare la connessione e impostare l’origine dati

1. Avvia Tableau e, in Connetti, seleziona Informix. Per un elenco completo delle connessioni dati, seleziona Altro in A un server. Quindi procedi come segue:
    
    1. Immetti il nome del server che ospita il database (il nome dell’host), il numero di porta e il nome del database a cui desideri connetterti.
    2. Immetti il tuo nome utente (ID utente) e la password.
        
        Se Tableau non riesce a effettuare la connessione, verifica che le tue credenziali siano corrette. Se ancora non riesci a connetterti, significa che il tuo computer ha problemi a localizzare il server. Per ulteriore assistenza, contatta l’amministratore di rete o l’amministratore del database.
    3. Seleziona Accedi.
2. Nella pagina dell’origine dati, esegui le seguenti operazioni:
    
    1. (Facoltativo) Seleziona il nome dell’origine dati predefinita nella parte superiore della pagina, quindi immetti un nome univoco per l’origine dati da utilizzare in Tableau. Ad esempio, utilizza una convenzione di denominazione dell’origine dati che aiuti gli altri utenti a capire a quale origine dati connettersi.
    2. Nell’elenco a discesa Schema, seleziona uno schema o utilizza la casella di testo per cercare uno schema per nome.
    3. In Tabella, seleziona una tabella o utilizza la casella di testo per cercare una tabella per nome.
    4. Trascina una tabella sul canvas, quindi seleziona la scheda foglio per avviare l’analisi.
        
        Utilizza una query SQL personalizzata per connetterti a una query specifica piuttosto che all’intera origine dati. Per maggiori informazioni, consulta [Connettersi a una query SQL personalizzata](https://help.tableau.com/current/pro/desktop/it-it/customsql.htm).

## Vedi anche

- [Impostare le origini dati](https://help.tableau.com/current/pro/desktop/it-it/datasource_prepare.htm), per aggiungere altri dati a questa origine dati o preparare i dati prima di analizzarli.
- [Creazione di grafici e analisi dei dati](https://help.tableau.com/current/pro/desktop/it-it/design_and_analyze.htm), per iniziare l’analisi dei dati.