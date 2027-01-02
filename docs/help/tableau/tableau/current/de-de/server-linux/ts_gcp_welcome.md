---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f6c17454c58498491c11eaf8afeb109618edc51c120857ce8465b4628d42122
title: Installieren von Tableau Server auf der Google Cloud-Plattform
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a0e83d9cc4feb0e8639846884e5c6a558165b6888bf5b82b523d2606a0b011fb
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Installieren von Tableau Server auf der Google Cloud-Plattform

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Beim Installieren von Tableau Server auf einem virtuellen Computer (VM) für die Google Compute Engine (GCE) verfügen Sie weiterhin über die erweiterten Funktionen von Tableau Server in einer lokalen Umgebung. Die Ausführung von Tableau Server auf einem virtuellen GCE-Computer ist eine ausgezeichnete Wahl, wenn Sie die Flexibilität einer Auf- und Abwärtsskalierung nutzen möchten, ohne eine teure Serverflotte kaufen und unterhalten zu müssen. Sie können beispielsweise Tableau Server für die Hochverfügbarkeit und Integration in alle häufig verwendeten Unternehmensanwendungen konfigurieren (beispielsweise Active Directory), auf die Organisationen möglicherweise vertrauen.

Suchen Sie nach Tableau Server für Windows? Siehe [Installieren von Tableau Server in der Google Cloud-Plattform](https://help.tableau.com/current/server/de-de/ts_gcp_welcome.htm "Das Thema wird auf einer neuen Browserregisterkarte geöffnet.").

Tableau Server kann eine Vielzahl von systemeigenen Google Cloud-Diensten nutzen:

- [Permanenter Google-Datenträger](https://cloud.google.com/persistent-disk/): Cloud-basierter Blockspeicher für virtuelle Computer (VMs).
- [Google Cloud Storage](https://cloud.google.com/storage/): Cloud-basierter, einheitlicher Objektspeicher für die Datenarchivierung.
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/): Cloud-basierter Dienst für die Stream- und Batchdaten-Verarbeitung.
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/): Cloud-basierter Dienst zum Ausführen von Spark- und Hadoop-Clustern.

Zudem können Sie die in Tableau Server verwendeten Daten unter Verwendung der folgenden Google Cloud-Dienste speichern. Tableau stellt systemeigene [Daten-Connectoren](https://help.tableau.com/current/pro/desktop/de-de/help.htm#exampleconnections_overview.htm) bereit, mit deren Hilfe Sie in den folgenden Google-Datenquellen eine Verbindung zu Daten herstellen können:

- [Google Analytics](https://help.tableau.com/current/pro/desktop/de-de/examples_googleanalytics.htm): Webanalyse-Tool für die Verfolgung des Website-Datenverkehrs und entsprechende Berichte.
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/de-de/examples_googlebigquery.htm): Verwaltetes Data Warehouse für Unternehmen zu Analysezwecken.
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/de-de/examples_googlecloudsql.htm): Verwalteter SQL-Datenbankdienst.
- [Google Sheets](https://help.tableau.com/current/pro/desktop/de-de/examples_googlesheets.htm): In Google Docs enthaltene Anwendung für Arbeitsblätter.

## Andere Artikel in diesem Abschnitt