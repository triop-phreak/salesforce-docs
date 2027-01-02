---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64cfb2d36054c6902cabc24589019d31359636ab4591903e51869e047a72bbdd
title: Erste Schritte mit Tableau Content Migration Tool
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/de-de/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15ee386a83bb99266068fde6f73dae52d63c7686338a2347f3832a36490f5574
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Erste Schritte mit Content Migration Tool von Tableau

Dieser Artikel soll Ihnen den Einstieg in das Content Migration Tool von Tableau erleichtern. Er enthält Links zu anderen Artikeln mit Informationen, die Sie vor der Installation des Content Migration Tool bereithalten müssen, sowie Schritte zum Entwerfen eines Migrationsplans und zum Aktualisieren vorhandener Installationen.

## Vorinstallation

### Installationsanforderungen

Das Content Migration Tool kann nur auf Windows-Betriebssystemen installiert werden. Vor der Installation müssen Sie auf dem Computer, auf dem Content Migration Tool installiert ist, eine Verbindung zwischen der Tableau-Quell-Site (der Site, von der Sie migrieren) und der Ziel-Site (also der Site, zu der Sie migrieren) herstellen können. Sowohl die Quell- als auch die Ziel-Sites müssen über eine gültige [Advanced Management](https://help.tableau.com/current/online/de-de/itm_intro.htm)\-Lizenz verfügen. Weitere Informationen zum Installieren und Aktualisieren von Content Migration Tool finden Sie unter [Installieren von Content Migration Tool von Tableau](https://help.tableau.com/current/online/de-de/cmt-install.htm).

### Kompatibilität mit Tableau Cloud

Content Migration Tool ab der Version 2022.2.1 unterstützt die Migration von Inhalten für alle Tableau Cloud\-Bereitstellungen. Es wird empfohlen, die aktuelle Version von der Downloadseite für [Tableau Advanced Management](https://www.tableau.com/de-de/support/releases/advanced-management) zu installieren, damit Sie über die neuesten Features und Fixes verfügen.

### Kompatibilität mit Tableau Server

Content Migration Tool unterstützt die Migration von Inhalten für Tableau Server\-Versionen 2019.3 und höher.

In der Tabelle werden kompatible Versionen von Tableau Server basierend auf der installierten Version von Content Migration Tool aufgeführt.

| CMT-Version | Tableau Server\-Version |
| --- | --- |
| 2025.2x | 2023.3x – 2025.1.x |
| 2025.1x | 2023.3x – 2025.1.x |
| 2024.3x | 2022.3x – 2024.2.x |
| 2024.2x | 2022.3x – 2024.2.x |
| 2024.1x | 2022.1x – 2024.1.x |
| 2023.3.x | 2021.4.x – 2023.3.x |
| 2023.2.x | 2021.3.x – 2023.2.x |
| 2023.1.x | 2021.2.x – 2023.1.x |
| 2022.4.x | 2021.1.x – 2022.4.x |
| 2022.3.x | 2020.4.x – 2022.3.x |
| 2022.2.x | 2020.3.x – 2022.2.x |
| 2022.1.x | 2020.2.x – 2022.1.x |
| 2021.4.x | 2020.1.x–2021.4.x |
| 2021.3.x | 2019.4.x–2021.3.x |
| 2021.2.x | 2019.3.x–2021.2.x |
| 2021.1.x | 2019.3.x–2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x–2020.3.x |

**Hinweis:** Wenn Sie eine Tableau Server\-Bereitstellung haben, können Sie Inhalte zwischen Projekten auf einer Tableau Server\-Installation und einer Tableau Cloud\-Site migrieren. Beides Sites müssen über eine gültige Advanced Management\-Lizenz verfügen.

### Kompatibilität mit Tableau-Inhalten

Das Content Migration Tool unterstützt die Migration von Arbeitsmappen und veröffentlichten Datenquellen, die in den acht neuesten Versionen von Tableau gespeichert sind. Während Sie vorhandene Datenquellen migrieren können, lassen sich während der Migration nur Datenquellen ändern, die die Verbindungstypen in der folgenden Tabelle verwenden. Weitere Informationen finden Sie im Beitrag zum Thema Datenquellentransformationen in [Migrationspläne: Arbeitsmappen](https://help.tableau.com/current/online/de-de/cmt-plan_workbooks.htm) und [Migrationspläne: Veröffentlichte Datenquellen](https://help.tableau.com/current/online/de-de/cmt-plan_datasources.htm).

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>Aster Database</p><p>Box</p><p>Cloudera Hadoop</p><p>Durch Trennzeichen getrennte Textdatei</p><p>EXASOL</p><p>Firebird</p><p>Google Analytics</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google&nbsp;Drive</p><p>Hortonworks&nbsp;Hadoop&nbsp;Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Pivotal Greenplum Database</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>Statistische Datei</p><p>Tableau-Extrakt</p><p>Veröffentlichte Tableau-Datenquelle</p><p>Teradata</p><p>Textdatei</p><p>Webdaten-Connector</p><p>Weitere Datenbanken (ODBC)</p></td></tr></tbody></table>

## Nach der Installation

### Einschränkungen beim Migrieren von Inhalten

Bevor Sie beginnen, machen Sie sich mit den Einschränkungen beim Migrieren von Inhalten mit Content Migration Tool vertraut. Weitere Informationen finden Sie unter [Migrationseinschränkungen](https://help.tableau.com/current/online/de-de/cmt-migration_limitations.htm).

### Erstellen eines Migrationsplans

Das Content Migration Tool führt Sie durch die Migration von Inhalten über Projekte hinweg von einer Site zu einer anderen Site in derselben Tableau Server\-Instanz sowie zu Sites, die in anderen Tableau Server\-Instanzen vorhanden sind. Der von Ihnen erstellte Plan kann gespeichert und für zukünftige Migrationen wieder verwendet werden. Weitere Informationen finden Sie unter [Übersicht über den Migrationsplan](https://help.tableau.com/current/online/de-de/cmt-depl_plan_overview.htm).