---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c28cfabfff40dae2f0e501708c533109ad18631bbf02d3f6677cca9c83120ed
title: Installare Tableau Server su Alibaba Cloud
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server/it-it/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 942720a32a7875079e6ecab4756b7237f04ea27aa0a226fdd37b1ae97ae865f1
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Installare Tableau Server su Alibaba Cloud

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Quando installi Tableau Server in un’istanza di Alibaba Cloud Elastic Compute Service (ECS), puoi comunque utilizzare le funzionalità avanzate di Tableau Server in un ambiente locale. Eseguire Tableau Server in un’istanza di ECS è un’ottima scelta se desideri usare la scalabilità senza dover acquistare e mantenere un costoso insieme di server. Ad esempio, puoi configurare Tableau Server per essere altamente disponibile e integrarsi con tutte le comuni applicazioni aziendali (ad esempio, Active Directory) utilizzate da molte organizzazioni.

Stai cercando Tableau Server su Linux? Consulta [Installare Tableau Server su Alibaba Cloud](https://help.tableau.com/current/server-linux/it-it/ts_alibaba_welcome.htm "Apre l’argomento in una nuova scheda del browser").

Puoi anche archiviare i dati utilizzati con Tableau Server nei seguenti database di Alibaba:

- [Apsara DB RDS per Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server): un servizio di hosting di database su richiesta per Microsoft SQL Server.
- [ApsaraDB RDS for MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql): un servizio di hosting di database su richiesta per MySQL.
- [Apsara DB RDS per PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql): un servizio di hosting di database su richiesta per PostgreSQL.

Puoi utilizzare i seguenti [connettori](https://help.tableau.com/current/pro/desktop/it-it/help.htm#exampleconnections_overview.htm) di dati nativi per connetterti ai tuoi dati di Alibaba Cloud:

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/it-it/examples_sqlserver.htm): connessione a un database Microsoft SQL Server.
- [MySQL](https://help.tableau.com/current/pro/desktop/it-it/examples_mysql.htm): connessione a un database MySQL.
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/it-it/examples_postgresql.htm): connessione a un database PostgreSQL.
- [Altri database (JDBC)](https://help.tableau.com/current/pro/desktop/it-it/examples_otherdatabases_jdbc.htm): connessione a un database con lo standard Java Database Connectivity (JDBC).
- [Altri database (ODBC)](https://help.tableau.com/current/pro/desktop/it-it/examples_otherdatabases.htm): connessione a un database con lo standard Open Database Connectivity (ODBC).

## Altri articoli in questa sezione