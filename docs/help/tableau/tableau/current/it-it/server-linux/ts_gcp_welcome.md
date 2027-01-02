---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d7837b202a3209e6eb768fc4ebf57f19f18d793d1305f4f6a223dd4b01edd80
title: Installare Tableau Server su Google Cloud Platform
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34c0bf1687155d164af8b10de6a14c9e77848daf5b03a8f7bc8d06a109f28e3c
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Installare Tableau Server su Google Cloud Platform

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Quando installi Tableau Server su una macchina virtuale Google Compute Engine (GCE), puoi utilizzare le funzionalità avanzate di Tableau Server in locale. Eseguire Tableau Server in una macchina virtuale GCE è un’ottima scelta se desideri usare la scalabilità senza dover acquistare e mantenere un costoso insieme di server. Ad esempio, puoi configurare Tableau Server per essere altamente disponibile e integrarsi con tutte le comuni applicazioni aziendali (ad esempio, Active Directory) utilizzate da molte organizzazioni.

Stai cercando Tableau Server su Windows? Vedi [Installare Tableau Server su Google Cloud Platform](https://help.tableau.com/current/server/it-it/ts_gcp_welcome.htm "Apre l’argomento in una nuova scheda del browser").

Tableau Server può utilizzare diversi servizi di Google Cloud nativi:

- [Google Persistent Disk](https://cloud.google.com/persistent-disk/): archiviazione a blocchi su cloud per macchine virtuali.
- [Google Cloud Storage](https://cloud.google.com/storage/): archiviazione unificata di oggetti per l’archiviazione di dati su cloud.
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/): elaborazione semplificata dei dati su cloud in modalità flusso e batch.
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/): servizio su cloud per eseguire cluster Spark e Hadoop.

Puoi anche archiviare i dati utilizzati da Tableau Server con uno dei seguenti servizi di Google Cloud. Tableau fornisce [connettori](https://help.tableau.com/current/pro/desktop/it-it/help.htm#exampleconnections_overview.htm) ai dati nativi che consentono di connettersi ai dati nelle seguenti origini dati Google:

- [Google Analytics](https://help.tableau.com/current/pro/desktop/it-it/examples_googleanalytics.htm): strumento di analisi del Web per monitorare e creare report sul traffico del sito Web.
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/it-it/examples_googlebigquery.htm): data warehouse aziendale gestito per l’analisi.
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/it-it/examples_googlecloudsql.htm): servizio di database SQL gestito.
- [Fogli Google](https://help.tableau.com/current/pro/desktop/it-it/examples_googlesheets.htm): foglio di calcolo incluso in Google Docs.

## Altri articoli in questa sezione