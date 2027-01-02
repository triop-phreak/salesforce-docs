---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 753a3a457eca48998daa3fd7d82adc3d657638c0fe38b1961dc2ef6e2e1aa723
title: Installieren von Tableau Server in der Alibaba-Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server/de-de/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91bd99171597865d33dc8141511213951ad986ec18cd0cbf65e63655c3e5b65e
description: Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert
---
[Zum Hauptinhalt springen](#main-content)

# Installieren von Tableau Server in der Alibaba-Cloud

## Das ist archivierter Inhalt

Bereitstellungen in öffentlichen Clouds werden weiterhin unterstützt, der Inhalt für Bereitstellungen in öffentlichen Clouds von Drittanbietern wird jedoch nicht mehr aktualisiert.

Den neuesten Inhalt zur Tableau Server-Bereitstellung finden Sie im Abschnitt [Bereitstellen](https://help.tableau.com/current/server/de-de/install.htm) der Tableau Server-Hilfe.

Für Kunden, die über Zugriff verfügen, empfehlen wir Tableau Cloud. Weitere Informationen dazu finden Sie hier:

- [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm)
- [Testversion von Tableau Cloud für Administratoren](https://help.tableau.com/current/server-linux/de-de/install.htm)
- [Tableau Cloud: Erste Schritte für Administratoren](https://www.tableau.com/de-de/learn/get-started/online-admin)

## Einführung

Wenn Sie Tableau Server auf einer Alibaba Cloud Elastic Compute Service (ECS)-Instanz installieren, haben Sie immer noch die erweiterten Funktionen von Tableau Server in einer lokalen Umgebung. Der Einsatz von Tableau Server auf einer ECS-Instanz ist eine ausgezeichnete Wahl, wenn Sie die Flexibilität der Hoch- und Ausbauskalierung wünschen, ohne eine teure Serverflotte kaufen und warten zu müssen. Sie können beispielsweise Tableau Server für die Hochverfügbarkeit und Integration in alle häufig verwendeten Unternehmensanwendungen konfigurieren (beispielsweise Active Directory), auf die Organisationen möglicherweise vertrauen.

Suchen Sie nach Tableau Server für Linux? Siehe [Installieren von Tableau Server in der Alibaba-Cloud](https://help.tableau.com/current/server-linux/de-de/ts_alibaba_welcome.htm "Öffnet die Themenseite in einer neuen Browserregisterkarte.")

Sie können die Daten, die Sie mit Tableau Server verwenden, in den folgenden Alibaba-Datenbanken speichern:

- [Aspara DB RDS für Microsoft SQL-Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server): Ein On-Demand-Datenbank-Hosting-Dienst für Microsoft SQL-Server.
- [Apsara DB RDS für MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql): Ein On-Demand-Datenbank-Hosting-Dienst für MySQL.
- [Aspara DB RDS für PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql): Ein On-Demand-Datenbank-Hosting-Dienst für PostgreSQL.

Sie können die folgenden nativen Daten-[Connectors](https://help.tableau.com/current/pro/desktop/de-de/help.htm#exampleconnections_overview.htm) verwenden, um eine Verbindung zu Ihren Daten in der Alibaba Cloud herzustellen:

- [Microsoft SQL-Server](https://help.tableau.com/current/pro/desktop/de-de/examples_sqlserver.htm): Verbinden Sie sich mit einer Microsoft SQL-Serverdatenbank.
- [MySQL](https://help.tableau.com/current/pro/desktop/de-de/examples_mysql.htm): Verbindung zu einer MySQL-Datenbank herstellen.
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/de-de/examples_postgresql.htm): Verbinden Sie sich mit einer PostgreSQL-Datenbank.
- [Andere Datenbanken (JDBC)](https://help.tableau.com/current/pro/desktop/de-de/examples_otherdatabases_jdbc.htm): Verbindung zu einer Datenbank mit dem Java Database Connectivity (JDBC)-Standard.
- [Andere Datenbanken (ODBC)](https://help.tableau.com/current/pro/desktop/de-de/examples_otherdatabases.htm): Verbinden Sie sich mit einer Datenbank über den ODBC-Standard (Open Database Connectivity).

## Andere Artikel in diesem Abschnitt