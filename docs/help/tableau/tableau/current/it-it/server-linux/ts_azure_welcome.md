---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f782280374e3a1f5857fade5adb949bec93215938dbf719a651f7386819954f
title: Installare Tableau Server su Microsoft Azure
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43d4ac3b378648590a1819e73ba031cbe36e309c9b6cfdf2262dced0573fc0cf
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Installare Tableau Server su Microsoft Azure

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Quando installi Tableau Server in una macchina virtuale Microsoft Azure, puoi utilizzare le funzionalità avanzate di Tableau Server in un ambiente locale. Eseguire Tableau Server in una macchina virtuale Microsoft Azure è un’ottima scelta se desideri usare la scalabilità senza dover acquistare e mantenere un costoso insieme di server. Ad esempio, puoi configurare Tableau Server per essere altamente disponibile e integrarsi con tutte le comuni applicazioni aziendali (ad esempio, Active Directory) utilizzate da molte organizzazioni.

Stai cercando Tableau Server su Windows? Vedi [Installare Tableau Server su Microsoft Azure](https://help.tableau.com/current/server/it-it/ts_azure_welcome.htm "Apre l’argomento in una nuova scheda del browser").

Tableau Server può sfruttare molte funzioni native di Azure:

- [Database SQL di Azure](https://docs.microsoft.com/it-it/azure/sql-database/): database relazionale distribuito come servizio con il motore di Microsoft SQL Server.
- [Azure Synapse Analytics](https://docs.microsoft.com/it-it/azure/sql-data-warehouse/): (precedentemente denominato Azure SQL Data Warehouse) sistema di database a elaborazione parallela elevata (MPP) distribuito su cloud.
- [Apache Spark in Azure HDInsight](https://docs.microsoft.com/it-it/azure/hdinsight/hdinsight-apache-spark-overview): framework di elaborazione parallela open source per applicazioni analitiche di Big Data.
- [Azure Active Directory](https://docs.microsoft.com/it-it/azure/active-directory/): servizio di gestione di identità e di directory basato su cloud.

Puoi anche archiviare i dati utilizzati in Tableau Server utilizzando una delle seguenti funzionalità Microsoft. Tableau fornisce [connettori](https://help.tableau.com/current/pro/desktop/it-it/help.htm#exampleconnections_overview.htm) ai dati nativi che consentono di connettersi ai dati nelle seguenti origini dati di Microsoft:

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/it-it/examples_azure_sql_dw.htm): soluzione data warehouse cloud per le aziende.
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/it-it/examples_excel.htm): applicazione per fogli di calcolo inclusa in Microsoft Office.
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/it-it/examples_sqlserver.htm): sistema di gestione dei database relazionali che utilizza il linguaggio di query strutturato (SQL).

## Altri articoli in questa sezione