---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c4599a1d1a2513d2b7afa1321ff6f00b5c354068e3188c19d477eb39976f7a3
title: Installare Tableau Server su Amazon Web Services
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/it-it/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8084f093cff6fc241711a0b15e8fb4bdb01d7dd0a2734dd0d98b34983092a45
description: Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato
---
[Passa al contenuto principale](#main-content)

# Installare Tableau Server su Amazon Web Services

## Questo è un contenuto archiviato

Le distribuzioni cloud pubbliche continuano a essere supportate, ma il contenuto per le distribuzioni cloud pubbliche di terze parti non viene più aggiornato.

Per i contenuti più recenti sulla distribuzione di Tableau Server, consulta la sezione [Implementare](https://help.tableau.com/current/server-linux/it-it/install.htm) della Guida di Tableau Server.

Per i clienti che vi hanno accesso, è consigliabile Tableau Cloud. Per ulteriori dettagli, consulta:

- [Guida alla migrazione manuale a Tableau Cloud](https://help.tableau.com/current/guides/migration/it-it/emg_intro.htm)
- [Versione di prova di Tableau Cloud per l’amministratore](https://help.tableau.com/current/server-linux/it-it/install.htm)
- [Tableau Cloud: Introduzione per l’amministratore](https://www.tableau.com/it-it/learn/get-started/online-admin)

## Introduzione

Se installi Tableau Server su una macchina virtuale Amazon Web Services (AWS), puoi usufruire delle funzionalità avanzate di Tableau Server in locale. Eseguire Tableau Server in una macchina virtuale AWS è un’ottima scelta se desideri usare la scalabilità senza dover acquistare e mantenere un costoso insieme di server. Ad esempio, puoi configurare Tableau Server per essere altamente disponibile e integrarsi con tutte le comuni applicazioni aziendali (ad esempio, Active Directory) utilizzate da molte organizzazioni.

Stai cercando Tableau Server su Windows? Vedi [Installare Tableau Server su Amazon Web Services](https://help.tableau.com/current/server/it-it/ts_aws_welcome.htm "Apre l’argomento in una nuova scheda del browser").

Tableau Server può utilizzare diversi servizi nativi di AWS:

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch): controlla i componenti della tua soluzione AWS.
- [Amazon Route53](https://aws.amazon.com/route53): servizio Web DNS per la connessione delle richieste degli utenti all’infrastruttura AWS.
- [Gestore di certificati AWS](https://aws.amazon.com/certificate-manager): consente di distribuire certificati SSL e TLS da utilizzare con AWS.
- [AWS CloudFormation](https://aws.amazon.com/cloudformation): consente di creare e gestire risorse relative a AWS in modo controllato utilizzando modelli predefiniti.
- [Elastic Load Balancing](https://aws.amazon.com/it/elasticloadbalancing/): puoi usare Elastic Load Balancing per suddividere le richieste di Tableau tra più gateway di Tableau.

Puoi anche archiviare i dati utilizzati con Tableau Server usando una delle seguenti funzioni di AWS. Tableau fornisce [connettori](https://help.tableau.com/current/pro/desktop/it-it/help.htm#exampleconnections_overview.htm) ai dati nativi che consentono di connettersi ai dati nelle seguenti origini dati di AWS:

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/it-it/examples_amazonathena.htm): servizio di query interattive che puoi usare per analizzare i dati in Amazon S3 tramite SQL.
- [Amazon Aurora per MySQL](https://help.tableau.com/current/pro/desktop/it-it/examples_amazonaurora.htm): database ad alte prestazioni compatibile con MySQL.
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/it-it/examples_amazonemr.htm): struttura Hadoop gestita per elaborare grandi quantità di dati.
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/it-it/examples_amazonredshift.htm): soluzione di data warehouse per l’archiviazione e il popolamento di grandi quantità di dati.
- Amazon RDS (Relational Database Service): soluzione di database relazionali che supporta [Amazon Aurora per MySQL](https://help.tableau.com/current/pro/desktop/it-it/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/it-it/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/it-it/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/it-it/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/it-it/examples_oracle.htm) e [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/it-it/examples_sqlserver.htm).
- Amazon S3 (Amazon Simple Storage Service): soluzione di archiviazione su cloud.

## Altri articoli in questa sezione