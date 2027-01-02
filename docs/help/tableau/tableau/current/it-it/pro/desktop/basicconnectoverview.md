---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: afc603036d6df2a0326c367397949c0bd4575c8d1649db2ba57493ae4e2f1d80
title: Connettersi ai dati
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/basicconnectoverview.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/basicconnectoverview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5b5afdbb1cbf56ead46b8bbc6cc69cc9ac9a91f5651a67109652734836ec0429
description: Connect Tableau to data stored in files, databases, cubes, or cloud sources before building views.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Connettersi ai dati

Prima di poter creare una vista e analizzare i dati, devi innanzitutto connettere Tableau Desktop ai dati.Tableau Desktop supporta la connessione a un’ampia varietà di dati, archiviati in diverse posizioni.Ad esempio, i tuoi dati potrebbero essere archiviati sul tuo computer in un foglio di calcolo o in un file di testo, oppure in un database di grandi dimensioni, relazionale o cubo (multidimensionale) su un server dell’azienda.In alternativa, puoi connetterti ai dati di dominio pubblico disponibili sul Web, ad esempio Ufficio del censimento degli Stati Uniti d’America, o a un’origine di database cloud, ad esempio Google Analytics, Amazon Redshift o Salesforce.Per una procedura dettagliata visiva di questo processo, guarda il video di formazione [Connessione ai dati con Tableau Desktop](https://www.tableau.com/it-it/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089) (3 minuti, in inglese).

A partire dalla versione 2019.3, Tableau Catalog è disponibile come parte dell’offerta di Data Management per Tableau Server e Tableau Cloud.Quando Tableau Catalog è abilitato nel tuo ambiente, oltre a connetterti alle origini dati pubblicate, puoi connetterti a database e tabelle di Tableau Server nel pannello Connetti in Tableau Desktop.Per maggiori informazioni su Tableau Catalog, consulta "Informazioni su Tableau Catalog" nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_catalog_overview.htm).A partire dalla versione 2021.4, Data Management include le connessioni virtuali, un punto di accesso centrale ai dati.Per maggiori informazioni, consulta "Informazioni su connessioni virtuali e criteri dati" nella Guida di [Tableau Server](https://help.tableau.com/current/server/it-it/dm_vconn_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/it-it/dm_vconn_overview.htm).

Per le risorse e i video correlati, consulta [Connessione ai dati con Tableau Desktop](https://www.tableau.com/it-it/learn/tutorials/on-demand/connecting-data-tableau-desktop?playlist=509089) (in inglese).

## Tableau Desktop e Tableau Studio

In Tableau Studio, puoi connetterti ai dati direttamente dalla barra degli strumenti selezionando Connetti.Dal menu Connetti, scegli tra le seguenti opzioni di connessione:

Origini dati pubblicate: consente di visualizzare o connettersi al sito Tableau Server o Tableau Cloud designato.

File: consente di connettersi a un foglio di calcolo, a un file di testo o a un file di dati locale.Nella finestra di dialogo Connettiti a un file, puoi trascinare un file nell’area di caricamento oppure fare clic su Sfoglia per individuare i file nel tuo computer.

Connettori: consente di connettersi a un server, un database o un’applicazione cloud.Nella finestra di dialogo Connettori, scegli tra i connettori in primo piano, tra cui Microsoft SQL Server, MySQL, Oracle e Amazon Redshift, oppure utilizza la barra di ricerca per trovare un connettore nell’elenco completo di origini cloud e database aziendali.

Origini dati salvate: consente di connettersi a un’origine dati salvata.Nella finestra di dialogo Origini dati salvate, utilizza la barra di ricerca per filtrare le connessioni salvate oppure seleziona una scheda dall’elenco.

All’avvio di Tableau Desktop, i connettori di dati disponibili per l’utente vengono elencati nel riquadro **Connetti**, che è il riquadro sinistro della **pagina iniziale**.In Ricerca dati, seleziona Tableau Server per trovare i dati utilizzando Tableau Server o Tableau Cloud.I tipi di file sono elencati successivamente, seguiti dai tipi di server comuni o server recenti.Fai clic su **Più** per visualizzare l’elenco completo dei connettori di dati che puoi utilizzare.

Per i file e i database supportati, Tableau fornisce connettori nativi sviluppati e ottimizzati per questi tipi di dati.Se il tuo tipo di file o di database è elencato in Connetti, utilizza questo connettore nativo per connetterti ai dati.Se il tipo di file o di database non è elencato, puoi scegliere di creare una connessione personalizzata utilizzando Altri database (JDBC), Altri database (ODBC), Connettore dati Web o un plug-in connettore creato con Tableau Connector SDK.Tableau fornisce supporto limitato per le connessioni create utilizzando una di queste opzioni.

I connettori di dati supportati dalla tua copia di Tableau Desktop dipendono dalla versione acquistata.Per maggiori informazioni, consulta l’elenco dei [connettori di dati](https://help.tableau.com/current/pro/desktop/it-it/exampleconnections_overview.htm) sul sito Web di Tableau.Dopo esserti connesso ai dati, puoi salvare le connessioni per renderle visibili nella sezione **Origini dati salvate** nel riquadro **Connetti**.

Fornisci informazioni diverse per ogni connessione di dati che vuoi creare.Per la maggior parte delle connessioni dati, ad esempio, dovrai specificare un nome server e le informazioni di accesso.Con alcune connessioni di dati puoi [Eseguire le istruzioni SQL iniziali](https://help.tableau.com/current/pro/desktop/it-it/connect_basic_initialsql.htm) e i server abilitati per SSL richiedono la selezione della casella di controllo Richiedi SSL quando esegui la connessione.Nelle sezioni seguenti sono illustrate le informazioni specifiche necessarie per ogni tipo di dati a cui desideri connetterti.

**Suggerimento:** puoi creare rapidamente un’origine dati in Tableau copiando e incollando i dati utilizzando gli appunti.Per maggiori informazioni, consulta [Creare un’origine dati o aggiungere una nuova connessione con i dati degli Appunti](https://help.tableau.com/current/pro/desktop/it-it/clipboard_datasource.htm).

## Web authoring di Tableau Server e Tableau Cloud

Accedi al sito di Tableau e seleziona Nuovo > Crea cartella di lavoro nella home page per aprire la pagina Connetti ai dati.Le schede che visualizzi nelle pagine dipendono dal prodotto in uso.

Su Tableau Server, seleziona una delle seguenti schede per connetterti ai dati:

- **Su questo sito**.Sfoglia o cerca le origini dati pubblicate.Se hai Data Management, puoi anche connetterti ai dati utilizzando una connessione virtuale.Se hai Data Management con Tableau Catalog abilitato, puoi inoltre connetterti a risorse esterne come database, file e tabelle.
- **File**Carica origini dati basate su Excel o in formato testo (con estensione .xlsx, .csv, .tsv) direttamente nel browser.
- **Connettori**.Connettiti ai dati ospitati su un database cloud o su un server aziendale.

Per maggiori informazioni sulla connessione ai dati, consulta [Creator: connettersi ai dati sul Web](https://help.tableau.com/current/pro/desktop/it-it/creator_connect.htm).

In Tableau Cloud, seleziona una delle seguenti schede per connetterti ai dati:

- **Su questo sito**.Sfoglia o cerca le origini dati pubblicate.Se hai Data Management, puoi anche connetterti ai dati utilizzando una connessione virtuale.Se hai Data Management con Tableau Catalog abilitato, puoi inoltre connetterti a risorse esterne come database, file e tabelle.
- **File**Carica origini dati basate su Excel o in formato testo (con estensione .xlsx, .csv, .tsv) direttamente nel browser.
- **Connettori**.Connettiti ai dati ospitati su un database cloud o su un server aziendale.
- **Dashboard Starter**.Da usare per effettuare rapidamente la progettazione e l’analisi dati da Oracle Eloqua, Salesforce, ServiceNow ITSM e QuickBooks Online.

Per maggiori informazioni sulla connessione ai dati, consulta [Creator: connettersi ai dati sul Web](https://help.tableau.com/current/pro/desktop/it-it/creator_connect.htm).

I connettori di dati supportati dal sito Tableau sono determinati dal server del sito dal livello di licenza.Per maggiori dettagli, vedi [Cosa posso fare in un sito Tableau?](https://help.tableau.com/current/pro/desktop/it-it/web_author_overview.htm)

Dopo esserti connesso ai dati, puoi salvare le connessioni per renderle visibili nella sezione **Origini dati** del sito.

## Richiedi un nuovo connettore

Se Tableau non dispone di un connettore nativo (incorporato) per i dati, considera la possibilità di richiederne uno nella Community Tableau.Utilizza le [Idee](https://community.tableau.com/community/ideas) nella Community per cercare il connettore per vedere se è stato richiesto e, se la risposta è affermativa, votalo.Se non è presente nell’elenco, aggiungilo.Tableau esamina regolarmente le Idee sulla Community per determinare quali funzionalità devono essere aggiunte al prodotto.

## Altri articoli in questa sezione