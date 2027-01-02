---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41a6845c1cf77e793d0a320f91ddffde10b0665bb68ab76f292766240ff38e8e
title: Installieren von Tableau Server in Amazon Web Services
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 310dbb16b0a42f3b744e9e45dee752aa2788cd3ba67b68fdab9b935a4b2fcd67
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Installieren von Tableau Server in Amazon Web Services

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server-linux/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Beim Installieren von Tableau Server auf einem virtuellen Computer (VM) für Amazon Web Services (AWS) verfügen Sie weiterhin über die erweiterten Funktionen von Tableau Server in einer lokalen Umgebung. Die Ausführung von Tableau Server in AWS VM ist eine ausgezeichnete Wahl, wenn Sie die Flexibilität einer Auf- und Abwärtsskalierung nutzen möchten, ohne eine teure Serverflotte kaufen und unterhalten zu müssen. Sie können beispielsweise Tableau Server für die Hochverfügbarkeit und Integration in alle häufig verwendeten Unternehmensanwendungen konfigurieren (beispielsweise Active Directory), auf die Organisationen möglicherweise vertrauen.

Suchen Sie nach Tableau Server für Windows? Siehe [Installieren von Tableau Server in Amazon Web Services](https://help.tableau.com/current/server/de-de/ts_aws_welcome.htm "Öffnet die Themenseite in einer neuen Browserregisterkarte.").

Tableau Server kann eine Vielzahl von systemeigenen AWS-Diensten nutzen:

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch): überwacht die Komponenten Ihrer AWS-basierten Lösung.
- [Amazon Route53](https://aws.amazon.com/route53): DNS-Webdienst zum Verbinden von Benutzeranforderungen mit Ihrer AWS-Infrastruktur.
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager): hilft Ihnen bei der Bereitstellung von SSL- und TLS-Zertifikaten für die Verwendung mit AWS.
- [AWS CloudFormation](https://aws.amazon.com/cloudformation): hilft Ihnen beim kontrollierten Erstellen und Verwalten verwandter AWS-Ressourcen mithilfe vordefinierter Vorlagen.
- [Elastischer Lastenausgleich](https://aws.amazon.com/elasticloadbalancing): mithilfe des elastischen Lastenausgleichs können Sie Tableau-Anfragen auf mehrere Tableau-Gateways verteilen.

Zudem können Sie die in Tableau Server verwendeten Daten unter Verwendung der folgenden AWS-Funktionen speichern. Tableau stellt systemeigene Daten-[Connectoren](https://help.tableau.com/current/pro/desktop/de-de/help.htm#exampleconnections_overview.htm) bereit, mit deren Hilfe Sie in den folgenden AWS-Datenquellen eine Verbindung mit Daten herstellen können:

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/de-de/examples_amazonathena.htm): interaktiver Abfragedienst zum Analysieren von Daten in Amazon S3 mit SQL.
- [Amazon Aurora für MySQL](https://help.tableau.com/current/pro/desktop/de-de/examples_amazonaurora.htm): Leistungsstarke MySQL-kompatible Datenbank.
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/de-de/examples_amazonemr.htm): Verwaltetes Hadoop-Rahmenwerk zum Verarbeiten großer Datenmengen
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/de-de/examples_amazonredshift.htm): Data Warehousing-Lösung für die Speicherung und das Mining großer Datenmengen.
- Amazon Relational Database Service (Amazon RDS): Relationale Datenbanklösung, die [Amazon Aurora für MySQL](https://help.tableau.com/current/pro/desktop/de-de/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/de-de/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/de-de/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/de-de/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/de-de/examples_oracle.htm) und [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/de-de/examples_sqlserver.htm) unterstützt.
- Amazon Simple Storage Service (Amazon S3): Cloud-basierte Speicherlösung.

## Andere Artikel in diesem Abschnitt