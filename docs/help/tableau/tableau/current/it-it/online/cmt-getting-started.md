---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f5f4bc338295efb833e357e2e17db2029dee36e1701480f5ebc1180b8fffc76
title: Introduzione a Tableau Content Migration Tool
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/it-it/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0eb2e077a2f30d6a1fd38bae8882442b7f58f7949d68c9b80e6e1837bc07a0e
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[Passa al contenuto principale](#main-content)

# Introduzione a Tableau Content Migration Tool

In questo articolo troverai un’introduzione allo Tableau Content Migration Tool. Contiene collegamenti ad altri articoli sulle informazioni da preparare prima di installare lo Content Migration Tool, nonché i passaggi per definire un piano di migrazione ed eseguire l’upgrade delle installazioni esistenti.

## Prima di installare

### Requisiti per l’installazione

Lo Content Migration Tool può essere installato solo nei sistemi operativi Windows. Prima di eseguire l’installazione, devi poterti connettere al sito Tableau di origine (il sito dal quale stai eseguendo la migrazione) e al sito di destinazione (il sito verso il quale stai eseguendo la migrazione) con il computer in cui è installato Content Migration Tool. Sia il sito di origine che quello di destinazione devono disporre di una licenza valida per [Advanced Management](https://help.tableau.com/current/online/it-it/itm_intro.htm). Per ulteriori informazioni sull’installazione e l’aggiornamento Content Migration Tool, consulta [Installare Tableau Content Migration Tool](https://help.tableau.com/current/online/it-it/cmt-install.htm).

### Compatibilità con Tableau Cloud

Content Migration Tool versione 2022.2.1 e successive supportano la migrazione del contenuto per tutte le distribuzioni di Tableau Cloud. Ti consigliamo di installare la versione più recente dalla pagina dei download di [Tableau Advanced Management](https://www.tableau.com/it-it/support/releases/advanced-management) per sfruttare le ultime funzionalità e correzioni.

### Compatibilità con Tableau Server

Content Migration Tool supporta la migrazione del contenuto per Tableau Server versioni 2019.3 e successive.

Nella tabella sono elencate le versioni compatibili di Tableau Server in base alla versione installata dello Content Migration Tool.

| Versione di CMT | Versione di Tableau Server |
| --- | --- |
| 2025.2x | 2023.3x - 2025.1.x |
| 2025.1x | 2023.3x - 2025.1.x |
| 2024.3x | 2022.3x - 2024.2.x |
| 2024.2x | 2022.3x - 2024.2.x |
| 2024.1x | 2022.1x - 2024.1.x |
| 2023.3.x | 2021.4.x - 2023.3.x |
| 2023.2.x | 2021.3.x - 2023.2.x |
| 2023.1.x | 2021.2.x - 2023.1.x |
| 2022.4.x | 2021.1.x - 2022.4.x |
| 2022.3.x | 2020.4.x - 2022.3.x |
| 2022.2.x | 2020.3.x - 2022.2.x |
| 2022.1.x | 2020.2.x - 2022.1.x |
| 2021.4.x | 2020.1.x - 2021.4.x |
| 2021.3.x | 2019.4.x - 2021.3.x |
| 2021.2.x | 2019.3.x - 2021.2.x |
| 2021.1.x | 2019.3.x - 2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x - 2020.3.x |

**Nota:** se hai una distribuzione di Tableau Server puoi migrare i contenuti fra i progetti in una installazione di Tableau Server e un sito Tableau Cloud. Entrambi i siti devono disporre di una licenza di Advanced Management valida.

### Compatibilità con il contenuto Tableau

Lo Content Migration Tool supporta la migrazione delle cartelle di lavoro e delle origini dati pubblicate salvate nelle otto versioni più recenti di Tableau. Sebbene sia possibile eseguire la migrazione di origini dati esistenti, solo le origini dati che utilizzano i tipi di connessione riportati nella tabella seguente possono essere modificate durante la migrazione. Per maggiori informazioni, consulta "Trasformazioni delle origini dati" in [Piani di migrazione: cartelle di lavoro](https://help.tableau.com/current/online/it-it/cmt-plan_workbooks.htm) e [Piani di migrazione: origini dati pubblicate](https://help.tableau.com/current/online/it-it/cmt-plan_datasources.htm).

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>Aster Database</p><p>Box</p><p>Cloudera Hadoop</p><p>File di testo delimitato</p><p>EXASOL</p><p>Firebird</p><p>Google Analytics</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google Drive</p><p>HortonWorks Hadoop Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Database Pivotal Greenplum</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>File statistico</p><p>Estrazione Tableau</p><p>Origine dati pubblicata Tableau</p><p>Teradata</p><p>File di testo</p><p>Connettore dati Web</p><p>Altri database (ODBC)</p></td></tr></tbody></table>

## Dopo l’installazione

### Limitazioni durante la migrazione dei contenuti

Prima di iniziare, assicurati di comprendere le limitazioni relative alla migrazione dei contenuti tramite lo Content Migration Tool. Per maggiori informazioni, consulta [Limitazioni per la migrazione](https://help.tableau.com/current/online/it-it/cmt-migration_limitations.htm).

### Creare un piano di migrazione

Lo Content Migration Tool assiste l’utente durante la migrazione dei contenuti tra progetti in un singolo sito, verso un nuovo sito nella stessa istanza di Tableau Server e verso siti presenti in istanze diverse di Tableau Server. Il piano creato può essere salvato e riutilizzato per le migrazioni future. Per maggiori informazioni, consulta [Panoramica del piano di migrazione](https://help.tableau.com/current/online/it-it/cmt-depl_plan_overview.htm).