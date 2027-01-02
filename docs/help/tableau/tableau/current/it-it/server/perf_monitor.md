---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c15532e078925de127d533183c3f6891d6e8ffb528f464c468f7e13fa64fcadf
title: Panoramica di Monitoraggio delle prestazioni
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/perf_monitor.md
canonical_url: https://help.tableau.com/current/server/it-it/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1abcbc5b680a277ecfb032b7ab0262f21528c0a9211b96aeedda0be70f615f9b
description: Overview of monitoring Tableau Server performance and resource usage.
---
[Passa al contenuto principale](#main-content)

# Panoramica di Monitoraggio delle prestazioni

Quando esegui il monitoraggio di un server, raccogli e analizzi i dati che indicano se il server non funziona correttamente o sta riscontrando problemi. Se, ad esempio, noti che il server utilizza il 100% della capacità di elaborazione per periodi prolungati di tempo, questo è indice di un problema.

I dati da raccogliere e analizzare possono essere suddivisi nelle seguenti ampie categorie:

- Dati di utilizzo delle risorse: in che modo Tableau Server usa risorse hardware quali spazio su disco, memoria e processori.
- Dati relativi alla sessione e al tempo di caricamento: il modo in cui gli utenti interagiscono con Tableau Server, compreso il tempo necessario a caricare le viste e il numero di utenti simultanei presenti.
- Dati di attività in background: Tableau Server esegue attività che sono direttamente legate a un’azione utente. Le attività in background, ad esempio, includono attività di aggiornamento estrazioni, attività di sottoscrizione e altro ancora.

Alcuni di questi dati, compresi i dati relativi al tempo di caricamento e di estrazione dei dati di aggiornamento, sono già accessibili dalle viste amministrative integrate in Tableau Server. Tuttavia, per raccogliere i dati relativi all’utilizzo delle risorse occorre utilizzare uno strumento di monitoraggio delle prestazioni esterno. Ai fini di questa sezione, verrà utilizzato Windows Performance Monitor come esempio, in quanto è incluso in Windows Server. Per raccogliere ulteriori dati sul tempo di caricamento e dati di attività in background, è possibile connettersi al repository di Tableau Server.

Dopo aver raccolto i dati sulle prestazioni che desideri analizzare, puoi utilizzare la cartella di lavoro di esempio inclusa in questa sezione come punto di partenza per l’analisi dei dati delle prestazioni. Per semplificare l’analisi dei dati delle prestazioni da un’unica posizione, puoi quindi pubblicare le viste create in Tableau Server come viste amministrative personalizzate.

Per maggiori informazioni sulle viste amministrative incorporate, consulta [Viste amministrative](https://help.tableau.com/current/server/it-it/adminview.htm) .

Per maggiori informazioni sulle viste amministrative personalizzate, consulta [Creare viste amministrative personalizzate](https://help.tableau.com/current/server/it-it/adminview_postgres.htm).

Per ulteriori informazioni sugli strumenti di monitoraggio avanzati, vedi [Informazioni su Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/it-it/rmt-intro.htm).

**Nota:** per utilizzare la cartella di lavoro di esempio e pubblicare le viste in Tableau Server, è necessario disporre di Tableau Desktop.

## Altri articoli in questa sezione