---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d645659588c046fc243caaa2858ab4de4407075b700301766bbac12e70234d05
title: Installieren von Tableau Server in Microsoft Azure
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31f089b419fc43608bc5a2245f8066a15f7092f722ba659224d82396952ef55d
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Installieren von Tableau Server in Microsoft Azure

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Beim Installieren von Tableau Server auf einem virtuellen Computer (VM) für Microsoft Azure verfügen Sie weiterhin über die erweiterten Funktionen von Tableau Server in einer lokalen Umgebung. Die Ausführung von Tableau Server auf einem VM für Microsoft Azure ist eine ausgezeichnete Wahl, wenn Sie die Flexibilität einer Auf- und Abwärtsskalierung nutzen möchten, ohne eine teure Serverflotte kaufen und unterhalten zu müssen. Sie können beispielsweise Tableau Server für die Hochverfügbarkeit und Integration in alle häufig verwendeten Unternehmensanwendungen konfigurieren (beispielsweise Active Directory), auf die Organisationen möglicherweise vertrauen.

Suchen Sie nach Tableau Server für Windows? Siehe [Installieren von Tableau Server in Microsoft Azure](https://help.tableau.com/current/server/de-de/ts_azure_welcome.htm "Öffnet die Themenseite in einer neuen Browserregisterkarte.").

Tableau Server kann eine Vielzahl von systemeigenen Azure-Funktionen nutzen:

- [Azure SQL-Datenbank](https://docs.microsoft.com/de-de/azure/sql-database/): Relationale Datenbank vom Typ "Database as a Service", für die die Microsoft SQL Server Engine zum Einsatz kommt.
- [Azure Synapse Analytics](https://docs.microsoft.com/de-de/azure/sql-data-warehouse/): (zuvor Azure SQL Data Warehouse): Cloud-basiertes verteiltes MPP-Datenbanksystem (Massively Parallel Processing).
- [Apache Spark auf Azure HDInsight](https://docs.microsoft.com/de-de/azure/hdinsight/hdinsight-apache-spark-overview): Open Source-Framework mit Parallelverarbeitung für Analyseanwendungen mit umfangreichen Daten.
- [Azure Active Directory](https://docs.microsoft.com/de-de/azure/active-directory/): Cloud-basierter Verzeichnis- und Identitätsverwaltungsdienst.

Zudem können Sie die in Tableau Server verwendeten Daten unter Verwendung der folgenden Microsoft-Funktionen speichern. Tableau stellt systemeigene Daten-[Connectors](https://help.tableau.com/current/pro/desktop/de-de/help.htm#exampleconnections_overview.htm) bereit, mit deren Hilfe Sie in den folgenden Microsoft-Datenquellen eine Verbindung zu Daten herstellen können:

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/de-de/examples_azure_sql_dw.htm): Cloud Data Warehouse für Unternehmen.
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/de-de/examples_excel.htm): In Microsoft Office enthaltene Anwendung für Arbeitsblätter.
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/de-de/examples_sqlserver.htm): Relationales Datenbankverwaltungssystem, das SQL verwendet.

## Andere Artikel in diesem Abschnitt