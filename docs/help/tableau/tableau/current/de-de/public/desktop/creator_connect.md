---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0af06ef1bdb9c220faf3f406dc5528ac348fa79acc0299362079c28004f9902
title: "Creators: Herstellen einer Verbindung zu Daten im Internet"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95d37b24e7fa8105e38efa34a3e9a9319d67a3e6caf983cc94e6cd063a223955
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Creators: Herstellen einer Verbindung zu Daten im Internet

Bevor Sie eine Arbeitsmappe und eine Ansicht im Internet erstellen können, um Ihre Daten im Internet zu analysieren, müssen Sie Ihre Daten verbinden.Tableau unterstützt neben dem Herstellen einer Verbindung mit den über Tableau Desktop veröffentlichten Datenquellen im Internet auch das direkte Verbinden mit Daten über Tableau Cloud, Tableau Server oder Tableau Public.

Ab 2019.3 ist Tableau Catalog als Teil des Datenmanagement\-Angebots für Tableau Server und Tableau Cloud erhältlich.Wenn Tableau Catalog in Ihrer Umgebung aktiviert ist, können Sie nicht nur von Explore aus zu Daten navigieren und eine Verbindung zu ihnen herstellen, sondern auch von Tableau Catalog aus zu weiteren Typen von Daten (wie Datenbanken und Tabellen) navigieren und eine Verbindung herstellen. Weitere Informationen zu Tableau Catalog finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.Ab 2021.4 verfügt Datenmanagement über virtuelle Verbindungen, einen zentralen Zugangspunkt zu Daten.Weitere Informationen dazu finden Sie unter "Informationen zu virtuellen Verbindungen und Datenrichtlinien" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_vconn_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_vconn_overview.htm)\-Hilfe.

## Öffnen Sie die Seite "Mit Daten verbinden"

Im Web verwenden Sie die Seite "Mit Daten verbinden", um auf Daten zuzugreifen, mit denen Sie sich verbinden können.Nachdem Sie sich bei Tableau Server oder Tableau Cloud angemeldet haben, können Sie diese Seite auf zwei Arten öffnen:

- Startseite \> Neu > Arbeitsmappe
- Erkunden > Neu > Arbeitsmappe

Wenn Sie Tableau Public besuchen, können Sie diese Seite über Ihr Autorenprofil öffnen:

- Mein Profil \> Erstellen einer Visualisierung

Das Dialogfeld Verbindung zu Daten herstellen zeigt eine scrollbare Liste der verschiedensten beliebten Inhalte an.Wenn Sie eine Datenmanagement\-Lizenz haben, können Sie eine virtuelle Verbindung zu Daten herstellen, und wenn Sie Datenmanagement mit aktiviertem Tableau Catalog haben, können Sie auch Verbindungen zu externen Assets wie Datenbanken, Dateien und Tabellen herstellen.

Das responsive Suchfeld zeigt eine Liste mit Vorschlägen an, die aktualisiert wird, während Sie Text eingeben.Filtern Sie die Ergebnisse nach dem Datentyp, Zertifizierungsstatus oder anderen Filtern, die von dem ausgewählten Datentyp abhängen.So können Sie beispielsweise bei einigen Datentypen nach Tags, Verbindungstyp, Datenqualitätswarnungen oder anderen Kriterien filtern.Ältere Versionen des Dialogfeldes sehen etwas anders aus, aber die grundlegende Funktionalität ist ähnlich.

![Stellen Sie eine Verbindung zu Daten in Tableau Cloud her, indem Sie Optionen zum Herstellen einer Verbindung zu Datenquellen, virtuellen Verbindungen, Datenbanken und Dateien oder Tabellen verwenden.](/tableau/current/de-de/public/desktop/de-de/Img/connect_to_data.png)

Auf der Seite "Mit Daten verbinden" hängen die angezeigten Registerkarten von dem Produkt ab, über das Sie verfügen..

Wählen Sie auf Tableau Server eine der folgenden Registerkarten aus, um eine Verbindung zu Daten herzustellen: Auf dieser Site, Dateien und Connectoren.

### Verbinden mit Daten auf dieser Website

1. Wählen Sie Auf dieser Site aus, um zu veröffentlichten Datenquellen zu navigieren oder danach zu suchen.
2. Wählen Sie die Datenquelle unter Name aus und klicken Sie auf die Schaltfläche Verbinden.

**Hinweis:** Wenn Sie über Datenmanagement verfügen, können Sie nicht nur Verbindungen zu Datenquellen, sondern mittels Auf dieser Site auch virtuelle Verbindungen zu Daten herstellen.Wenn Tableau Catalog aktiviert ist, können Sie auch Verbindungen zu Datenbanken, Dateien und Tabellen herstellen.

### Mit Dateien verbinden

Tableau unterstützt das Hochladen von Excel, textbasierten Datenquellen (.xlsx, .csv, .tsv) und räumlichen Dateiformaten, die nur eine Datei erfordern (.kml, .geojson, .topojson, .json, und Esri Shapefiles sowie Esri File Geodatabases, die in gezippt wurden), direkt in Ihren Browser.Stellen Sie auf der Registerkarte Dateien des Bereichs Mit Daten verbinden eine Verbindung zu einer Datei her, indem Sie sie in das Feld ziehen und dort ablegen oder auf Vom Computer hochladen klicken.Die maximale Dateigröße, die Sie hochladen können, beträgt 1 GB.

### Verwenden von Connectoren

Auf der Registerkarte Connectoren können Sie eine Verbindung zu Daten herstellen, die in einer Cloud-Datenbank oder auf einem Server in Ihrem Unternehmen gespeichert sind.Sie müssen für jede hergestellte Datenverbindung Informationen zu der Verbindung bereitstellen.Für die meisten Datenverbindungen müssen Sie beispielsweise einen Servernamen und Ihre Anmeldeinformationen angeben.

Unter [Unterstützte Connectoren](https://help.tableau.com/current/pro/desktop/de-de/exampleconnections_overview.htm) finden Sie Informationen dazu, wie Sie Tableau mit diesen einzelnen Connector-Typen verbinden können, um Ihre Datenquelle einzurichten.Wenn der benötigte Connector auf der Registerkarte "Connectoren" nicht angezeigt wird, können Sie über Tableau Desktop eine Verbindung zu den Daten herstellen und Ihre Datenquelle für die Webdokumenterstellung in Tableau Cloud oder Tableau Server veröffentlichen.Holen Sie sich weitere Informationen zum [Veröffentlichen einer Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm) in Tableau Desktop.

Wenn Tableau erfolgreich eine Verbindung zu Ihren Daten hergestellt hat, wird die Seite "Datenquelle" geöffnet, sodass Sie die Daten für die Analyse vorbereiten und mit der Erstellung der Ansicht beginnen können.Weitere Informationen finden Sie unter [Creators: Vorbereiten von Daten im Internet](https://help.tableau.com/current/pro/desktop/de-de/creator_data_prep.htm).

#### Tableau Server-Connectoren

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix*</p><p>Alibaba AnalyticDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Alibaba MaxCompute‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Aster Database*</p><p>Azure Data Lake Storage Gen2‡</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama von Salesforce‡</p><p>Denodo‡</p><p>Dremio von Dremio‡</p><p>Dropbox‡</p><p>Esri-Connector‡</p><p>Exasol‡</p></td><td><p>Google BigQuery**‡</p><p>Google BigQuery JDBC**‡</p><p>Google Cloud SQL‡</p><p>Google Drive‡</p><p>Impala‡</p><p>Kognito*</p><p>Kyvos‡</p><p>Hortonworks Hadoop Hive</p><p>IBM BigInsights</p><p>IBM DB2‡</p><p>IBM PDA (Netezza)*</p><p>Kyvos‡</p><p>MariaDB‡</p><p>MarkLogic*</p><p>Microsoft Azure SQL Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MonetDB*</p><p>MongoDB&nbsp;BI-Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Progress OpenEdge*</p><p>Presto‡</p><p>Qubole Presto‡</p><p>SAP HANA (nur für virtuelle Verbindungen)‡</p><p>SAP Sybase ASE*</p><p>SAP Sybase IQ*</p><p>Salesforce‡</p><p>SharePoint-Listen‡</p><p>SingleStore (vormals MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata***‡</p><p>Vertica‡</p></td></tr></tbody></table>

\* Auf Linux-Servern nicht verfügbar.

\*\* Google BigQuery benötigt OAuth, wenn Sie Datenquellen aus dem Web erstellen.Erfahren Sie mehr darüber, wie Serveradministratoren [OAuth für Google einrichten](https://help.tableau.com/current/server/de-de/config_oauth_google.htm) können.

\*\*\* Die Teradata-Webdokumenterstellung unterstützt derzeit keine Abfrage-Banding-Funktionalität.Zu weiteren Einzelheiten siehe [Teradata](https://help.tableau.com/current/pro/desktop/de-de/examples_teradata.htm).

‡ Unterstützt virtuelle Verbindungen, wenn Sie über Datenmanagement verfügen.Einzelheiten finden Sie in der Tableau Server-Hilfe unter [Informationen zu virtuellen Verbindungen und Datenrichtlinien](https://help.tableau.com/current/server/de-de/dm_vconn_overview.htm).

#### Von Tableau Catalog unterstützte Connectoren

Tableau Catalog unterstützt die Herstellung einer Verbindung mit einer Teilmenge der von Tableau Server unterstützten Daten-Connectoren.Wenn eine Datenquelle, Datenbank, Datei oder Tabelle ausgegraut ist, können Sie keine Verbindung von Tableau Server herstellen.Sie können jedoch über den Tableau Desktop\-Bereich Verbinden eine Verbindung herstellen, wenn Sie über die entsprechenden Berechtigungen verfügen.

Wählen Sie in Tableau Cloud zwischen den folgenden Registerkarten, um eine Verbindung zu Daten herzustellen: "Auf dieser Site", "Dateien", "Connectoren" und "Dashboard-Starter".

### Verbinden mit Daten auf dieser Website

1. Wählen Sie Auf dieser Website aus, um nach veröffentlichten Datenquellen zu suchen.
2. Wählen Sie die Datenquelle unter Name aus, und klicken Sie auf die Schaltfläche Verbinden.

**Hinweis:** Wenn Sie über Datenmanagement verfügen, können Sie nicht nur Verbindungen zu Datenquellen, sondern mittels Auf dieser Site auch virtuelle Verbindungen zu Daten herstellen.Wenn Tableau Catalog aktiviert ist, können Sie auch Verbindungen zu Datenbanken, Dateien und Tabellen herstellen.

### Mit Dateien verbinden

Tableau unterstützt das direkte Hochladen von Excel- oder Text-basierten Datenquellen (.xlsx, .csv, .tsv) in Ihrem Browser.Stellen Sie auf der Registerkarte Dateien des Bereichs "Mit Daten verbinden" eine Verbindung zu einer Excel- oder Textdatei her, indem Sie sie in das Feld verschieben oder auf Von Computer hochladen klicken.Die maximale Dateigröße, die Sie hochladen können, beträgt 1 GB.

### Verwenden von Connectoren

Auf der Registerkarte Connectoren können Sie eine Verbindung zu Daten herstellen, die in einer Cloud-Datenbank oder auf einem Server in Ihrem Unternehmen gespeichert sind.Sie müssen für jede hergestellte Datenverbindung Informationen zu der Verbindung bereitstellen.Für die meisten Datenverbindungen müssen Sie beispielsweise einen Servernamen und Ihre Anmeldeinformationen angeben.

[Unterstützte Connectoren](https://help.tableau.com/current/pro/desktop/de-de/exampleconnections_overview.htm) enthält Informationen darüber, wie Sie Tableau über Connectoren mit Ihren Daten verbinden können.Wenn der benötigte Connector auf der Registerkarte "Connectoren" nicht angezeigt wird, können Sie über Tableau Desktop eine Verbindung zu den Daten herstellen und Ihre Datenquelle für die Webdokumenterstellung in Tableau Cloud oder Tableau Server veröffentlichen.Holen Sie sich weitere Informationen zum [Veröffentlichen einer Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm) in Tableau Desktop.

**Hinweis**: Wenn Sie in Tableau Cloud keine Verbindung zu Ihren Daten herstellen können, überprüfen Sie, ob die Datenbank öffentlich zugänglich ist.Tableau Cloud kann nur Verbindungen zu Daten herstellen, die über das öffentliche Internet zugänglich sind.Wenn sich Ihre Daten in einem privaten Netzwerk befinden, können Sie mit Tableau Bridge eine Verbindung herstellen.Weitere Informationen finden Sie unter [Publisher: Verwenden von Tableau Bridge, um Tableau Cloud-Daten auf dem neuesten Stand zu halten](https://help.tableau.com/current/online/de-de/qs_refresh_local_data.htm).

#### Tableau Cloud-Connectoren

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (SQL&nbsp;Server-kompatibel)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama von Salesforce‡</p><p>Denodo‡</p><p>Dremio von Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri-Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (MySQL-kompatibel)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI-Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (nur für virtuelle Verbindungen)‡</p><p>SharePoint-Listen‡</p><p>SingleStore (vormals MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\* Weitere Informationen zur Verwendung des OAuth 2.0-Standards für Google BigQuery-, OneDrive- und Dropbox-Verbindungen in Tableau Cloud finden Sie unter [OAuth-Verbindungen](https://help.tableau.com/current/online/de-de/protected_auth.htm).

\*\* Die Teradata-Webdokumenterstellung unterstützt derzeit keine Abfrage-Banding-Funktionalität. Zu weiteren Einzelheiten siehe [Teradata](https://help.tableau.com/current/pro/desktop/de-de/examples_teradata.htm).

‡ Unterstützt virtuelle Verbindungen, wenn Sie über Datenmanagement verfügen. Einzelheiten dazu finden Sie in der Tableau Cloud-Hilfe unter [Informationen zu virtuellen Verbindungen und Datenrichtlinien](https://help.tableau.com/current/online/de-de/dm_vconn_overview.htm).

§ Tableau Cloud unterstützt SSL mit Google Cloud SQL nicht.

#### Von Tableau Catalog unterstützte Connectoren

Tableau Catalog unterstützt das Herstellen einer Verbindung mit einer Teilmenge der Daten-Connectoren, die von Tableau Cloud unterstützt werden.Wenn eine Datenquelle, Datenbank, Datei oder Tabelle ausgegraut ist, können Sie damit von Tableau Cloud aus keine Verbindung herstellen.Sie können jedoch über den Tableau Desktop\-Bereich Verbinden eine Verbindung herstellen, wenn Sie über die entsprechenden Berechtigungen verfügen.

### Verwenden von Dashboard Starters

In Tableau Cloud können Sie Daten aus LinkedIn Sales Navigator, Oracle Eloqua, Salesforce, ServiceNow ITSM und QuickBooks Online mithilfe von Dashboard-Startern erstellen und analysieren.Wählen Sie auf der Registerkarte Dashboard Starter aus der Liste der vorgefertigten Designs eine Option aus und klicken Sie auf Dashboard verwenden.Einzelheiten finden Sie unter [Dashboard Starter für cloudbasierte Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/starters.htm).

### Webdokumenterstellung mit Tableau Bridge

Wenn Sie Datenansichten erstellen oder direkt im Web in Tableau Cloud arbeiten, bietet Tableau Bridge vollständige Abfrageunterstützung für eine Vielzahl von Datenbanken und Cloud-Datenumgebungen:

- **Native Connectoren**: Sie können direkt während Webdokumenterstellungs-Sitzungen neue Datenverbindungen für alle unterstützten nativen Connectoren herstellen, die im Verbindungsbereich von Tableau Cloud angezeigt werden.
- **Nicht native/generische Connectoren**: Die Webdokumenterstellung ist vollständig kompatibel mit bestimmten nicht nativen Datenbank-Connectoren, wenn Inhalte geändert werden, die bereits auf eine funktionale, vorhandene Bridge-gestützte Architektur verweisen. Dazu gehören:
    
    - Die Option „Datenquelle bearbeiten“ ist möglicherweise nicht für alle nicht benannten Connectoren verfügbar.
    - Bearbeiten einer eingebetteten Datenquelle in einer vorhandenen, funktionierenden Cloud-Arbeitsmappe.

Tableau unterstützt nicht in allen Fällen die Bearbeitung veröffentlichter Datenquellen über die Webdokumenterstellung. Es gibt die folgenden Einschränkungen:

- Die Option **Datenquelle bearbeiten** ist möglicherweise nicht für veröffentlichte Datenquellen verfügbar, die nicht benannte (generische) Connectoren verwenden. Die Schaltfläche ist ausgegraut.
- Das Bearbeiten einer veröffentlichten Live-Datenquelle, die mehrere Verbindungen zu Bridge-Datenquellen enthält, wird derzeit nicht unterstützt und erzeugt einen Fehler.

Weitere Informationen finden Sie unter [Konnektivität mit Bridge](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm).

Wählen Sie eine der folgenden Registerkarten aus, um eine Verbindung zu Daten herzustellen: „In Tableau Public“, „Dateien“ und „Connectoren“.

### Verbinden mit Daten in Tableau Public

1. Wählen Sie In Tableau Public aus, um zu veröffentlichten Datenquellen zu navigieren oder danach zu suchen.
2. Klicken Sie bei einer Datenquelle auf die Schaltfläche Verbinden.

### Mit Dateien verbinden

Tableau unterstützt das direkte Hochladen von Excel- oder Text-basierten Datenquellen (.xlsx, .csv, .tsv) in Ihrem Browser.Stellen Sie auf der Registerkarte Dateien des Bereichs "Mit Daten verbinden" eine Verbindung zu einer Excel- oder Textdatei her, indem Sie sie in das Feld verschieben oder auf Von Computer hochladen klicken.Die maximale Dateigröße, die Sie hochladen können, beträgt 1 GB.

Wenn Sie über keinen Datensatz verfügen, sehen Sie sich die kostenlosen [Beispieldatensätze](https://public.tableau.com/de-de/s/resources?qt-overview_resources=1#qt-overview_resources) auf der Tableau Public-Website an.

### Verwenden von Connectoren

Auf der Registerkarte Connectoren können Sie eine Verbindung zu Daten herstellen, die in einer Cloud-Datenbank gespeichert sind.Sie müssen für jede hergestellte Datenverbindung Informationen zu der Verbindung bereitstellen.Für die meisten Datenverbindungen müssen Sie beispielsweise Ihre Anmeldeinformationen angeben.

[Unterstützte Connectoren](https://help.tableau.com/current/pro/desktop/de-de/exampleconnections_overview.htm) enthält Informationen darüber, wie Sie Tableau über Connectoren mit Ihren Daten verbinden können.Wenn der erforderliche Connector nicht auf der Registerkarte „Connectoren“ angezeigt wird, können Sie über Tableau Desktop eine Verbindung zu Daten herstellen und einen Datenextrakt erstellen.

**Hinweis**: Wenn Sie über Tableau Public keine Verbindung zu Ihren Daten herstellen können, überprüfen Sie, ob die Datenbank öffentlich zugänglich ist.Tableau Public kann nur eine Verbindung zu Daten herstellen, die im öffentlichen Internet zugänglich sind.

#### Tableau Public-Connectoren

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p>Google&nbsp;Drive</p><p>OData</p></td></tr></tbody></table>

## Nach dem Verbinden

Wenn Tableau eine Verbindung zu Ihren Daten herstellt, wird die Datenquellenseite geöffnet, damit Sie die Daten für die Analyse vorbereiten und mit dem Aufbau Ihrer Ansicht beginnen können.Weitere Informationen finden Sie unter [Creators: Vorbereiten von Daten im Internet](https://help.tableau.com/current/pro/desktop/de-de/creator_data_prep.htm).

## Halten Sie die Daten beim Web-Authoring auf dem neuesten Stand.

**Hochgeladene Dateien in Tableau Cloud oder Tableau Server aktualisieren**: Wenn Sie eine Datei (Excel- oder Textdatei) für die Webdokumenterstellung manuell hochladen, kann Tableau die Datei nicht automatisch aktualisieren.Wählen Sie zum Aktualisieren der Daten die Option "Verbindung bearbeiten" aus, um eine neue Version der Datei hochzuladen.

Gehen Sie in Tableau Public zu Ihrer Visualisierung, und klicken Sie auf Aktualisierung anfordern.Sie können Ihre Daten auch automatisch aktualisieren lassen, indem Sie in der Tableau Desktop Public Edition „Diese Daten synchron halten“ auswählen.

**Dateibasierte veröffentlichte Datenquellen in Tableau Cloud aktualisieren**: Wenn Sie über eine veröffentlichte Datenquelle in Tableau Cloud verfügen (die über Tableau Desktop veröffentlicht wurde), welche dateibasierte Daten verwendet, können Sie diese mithilfe von Tableau Bridge auf dem aktuellen Stand halten.Weitere Informationen dazu finden Sie unter [Verwenden von Tableau Bridge zur Erweiterung von Datenaktualisierungsoptionen](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm).

Das Bearbeiten einer veröffentlichten Datenquelle über die Webdokumenterstellung wird nicht in allen Szenarien unterstützt.Es gibt die folgenden Einschränkungen:

- Die Option „Datenquelle bearbeiten“ ist für veröffentlichte Datenquellen, die nicht benannte (generische) Connectoren verwenden, nicht verfügbar.Die Schaltfläche wird möglicherweise ausgegraut angezeigt.
- Das Bearbeiten einer Live-PDS – unabhängig davon, ob diese über die Webdokumenterstellung erstellt oder aus Tableau Desktop veröffentlicht wurde – kann zu einem Verbindungsfehler führen.Tableau Cloud versucht möglicherweise, eine direkte Verbindung zu der Datenbank herzustellen, anstatt die Verbindung über Bridge zu leiten, wodurch die Anforderung fehlschlägt.
- Das Bearbeiten einer Live-PDS, die mehrere Verbindungen zu Bridge-Datenquellen enthält, wird derzeit nicht unterstützt und führt zu einem Fehler.

Grundlegendes zu Fehlern bei der Webdokumenterstellung mit Bridge

Fehlermeldungen, die bei Fehlern während der Webdokumenterstellung angezeigt werden, weisen möglicherweise nicht eindeutig auf ein mit Bridge zusammenhängendes Problem hin.Häufige Szenarien und deren Bedeutung:

- Ein Netzwerk- oder Anmelde-Zeitüberschreitungsfehler (z. B. „Ein netzwerkbezogener oder instanzspezifischer Fehler ist aufgetreten“ oder „Anmelde-Zeitüberschreitung abgelaufen“) kann darauf hinweisen, dass Tableau Cloud auf einen direkten Verbindungsversuch zurückgeschaltet hat, anstatt die Verbindung über Bridge zu leiten.Stellen Sie sicher, dass Ihr Bridge-Client verbunden ist und dem richtigen Pool zugewiesen ist.
- Ein Fehler vom Typ „NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL“ zeigt an, dass dem für Ihre Site konfigurierten benannten Pool keine Bridge-Agenten zugewiesen sind.Weisen Sie einen aktiven Bridge-Client zu, um dieses Problem zu beheben.
- Wenn die Schaltfläche „Datenquelle bearbeiten“ ausgegraut ist, verwendet die Datenquelle einen nicht benannten Connector, für den das Bearbeiten per Webdokumenterstellung derzeit nicht unterstützt wird.