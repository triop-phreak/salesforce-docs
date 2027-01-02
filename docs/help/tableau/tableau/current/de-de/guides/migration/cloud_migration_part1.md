---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0acd4d06593bc21d356d34c435028908fb4bc0fa33a06fbf6ac69eb4de2f54ad
title: Planen Ihrer Migration
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2b1e1c1d7f50f3949fb2da2f40e0ceb839842f17c83d41f132602bac69ab6059
description: Dies ist das Handbuch für die manuelle Migration nach Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Planen Ihrer Migration

Dies ist das [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm). In diesem Handbuch wird beschrieben, wie Sie Tableau Server-Bereitstellungen mit weniger als 100 Benutzern manuell zu Tableau Cloud migrieren.

Dieser Abschnitt führt Sie durch zwei wichtige Planungsaufgaben, die Sie vor der Migration durchführen sollten: Ihre Datenkonnektivitätsstrategie und das Einrichten Ihres Authentifizierungsmechanismus. Eine zusammengefasste Liste der Funktionsunterschiede finden Sie im Tableau Server-Hilfethema _Technische Überlegungen für die Migration von Tableau Server zu Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/de-de/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/migrate_server_to_cloud_overview.htm)). Führen Sie die [Bewertung der technischen Bereitschaft für die Tableau-Cloud-Migration](https://exchange.tableau.com/products/921) aus, um zu sehen, ob es Anwendungsfälle gibt, die vor der Migration zu Tableau Cloud möglicherweise angepasst werden müssen.

## Informationen zu Tableau Cloud

Wenn Sie neu bei Tableau Cloud sind, empfehlen wir Ihnen, mehr über die Plattform zu erfahren, indem Sie sich online für einen [Online-Kurs](https://www.tableau.com/de-de/learn/training/elearning) anmelden. Diese Kurse können als Einführung in Tableau Cloud dienen und werden Ihnen bei der Planung Ihrer Migration geeignete Kontextinformationen bereitstellen.

Wenn Sie bereits mit der Verwaltung von Tableau Server vertraut sind, werden Sie feststellen, dass viele Ihrer Aufgaben in Tableau Cloud weitgehend gleich sind. Mit dem Wechsel zu Tableau Cloud werden aber Aufgaben im Zusammenhang mit der Bereitstellung und Verwaltung der Software von Tableau als verwalteten Dienst übernommen. Die Upgrades werden von uns durchgeführt. Weitere Informationen dazu finden Sie im Blogbeitrag [Should I move my analytics to the cloud? (Sollten wir unsere Analytik in die Cloud verlegen?)](https://www.tableau.com/de-de/blog/should-i-move-my-analytics-cloud). Wenn Sie Tableau Cloud nutzen, können Sie sich besser darauf konzentrieren, eine reibungslose Datenkonnektivität sicherzustellen, Benutzer mit Best Practices auszustatten und eine Analytik-Community aufzubauen. Weitere Informationen zur Verwaltung einer Tableau Cloud-Site sowie eine Reihe von Ressourcen für den Einstieg als Administrator finden Sie auf der Seite [Tableau Cloud-Site-Administrator](https://www.tableau.com/de-de/learn/get-started/online-admin).

## Planen Ihrer Datenstrategie für Tableau Cloud

Tableau Cloud kann eine Verbindung zu Dutzenden von Datenquellen herstellen, es ist aber wichtig, dass Sie einen Datenkonnektivitätsplan entwickeln, bevor Sie mit der Migration beginnen. In diesem Abschnitt zeigen wir Ihnen, wie Sie dies am besten durchführen, und beschreiben die beiden Möglichkeiten, wie Tableau Cloud eine Verbindung zu Daten herstellen kann.

Das Ziel dabei ist sicherzustellen, dass Ihre aktuellen Datenanforderungen auch nach Ihrer Migration zu Tableau Cloud erfüllt werden.

### Hausputz: Bereiten Ihnen Ihre Inhalte Freude?

Bevor Sie damit beginnen, die verschiedenen Datentypen zu evaluieren und herauszufinden, wie Sie all Ihre Datenquellen, Arbeitsmappen und Projekte in die Tableau Cloud migrieren, empfehlen wir Ihnen, diese Migration als Gelegenheit zum Hausputz zu nutzen. Bei den meisten Organisationen, die Tableau Server länger als ein oder zwei Jahre verwenden, sammeln sich veraltete Inhalte in Form von Arbeitsmappen, Datenquellen, Projekten und Schemata an. Wir empfehlen, vor der Migration folgende Schritte durchzuführen:

- Sie können in Tableau Server die Admin-Ansicht _Veralteter Inhalt_ ([Windows](https://help.tableau.com/current/server/de-de/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/adminview-stale-content.htm)) verwenden, um Inhalte zu identifizieren, die nicht mehr verwendet werden. Es ist normalerweise nicht sinnvoll, alte, archivierte Inhalte in die Tableau Cloud zu verschieben. Lassen Sie sie los!
- Wie bei den meisten Unternehmen, die Tableau Server schon seit einiger Zeit verwenden, hat sich Ihre Inhaltshierarchie und Berechtigungsstruktur wahrscheinlich organisch und möglicherweise etwas chaotisch "weiterentwickelt". Erstellen Sie bei der Planung der Migration eine Strategie zur Optimierung von Projekt-, Gruppen- und Berechtigungsstrukturen auf Ihrer neuen Tableau Cloud-Site.
- Wenn Sie ein Tableau Data Management-Kunde sind, verwenden Sie für die bevorstehende Migration die Tools zur Datenbereinigung, -kombination und -verarbeitung.

### Optimieren der Dashboardleistung

Was die Leistung betrifft, lautet eine gute Faustregel: Wenn Ihre Dashboards auf Tableau Server langsam sind, sind sie wahrscheinlich auch auf Tableau Cloud langsam. Beheben Sie vor der Migration alle Leistungsprobleme des Dashboards mithilfe der Schritte in [Optimieren der Arbeitsmappenleistung](https://help.tableau.com/current/pro/desktop/de-de/performance_tips.htm). Durch die Anpassungen vor der Migration stellen Sie sicher, dass Sie von der gleichen verbesserten Leistung auf Tableau Cloud profitieren.

### Erstellen einer Liste und einer Datenquellenstrategie

Nachdem Sie die vorhandenen Inhalte bereinigt haben, nehmen Sie eine Bestandsaufnahme Ihrer Datenquellen vor. Das Ziel dieses Vorgangs besteht darin, zu bestimmen, wie Sie Benutzern in Ihrer Organisation weiterhin die Datenquellen bereitstellen können, die sie derzeit verwenden.

Für jede Datenquelle:

- Vergleichen Sie sie mit der Tableau Cloud Connector-Tabelle im folgenden Abschnitt. Wenn sie unterstützt wird, können Sie wie gewohnt fortfahren. Wenn die Datenquelle nicht in der Tabelle ist, ...
- Überprüfen Sie sie in [Konnektivität mit Bridge](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm), um festzustellen, ob Ihr Datentyp von Tableau Bridge unterstützt wird.
- Wenn die Datenquelle eine statische Datei ist, unterstützt Tableau Cloud das Hochladen von Excel- oder textbasierten Datenquellen (.xlsx, .csv, .tsv) direkt über den Browser oder Tableau Desktop. Die maximale Dateigröße, die Sie hochladen können, beträgt 1 GB. Ihre Benutzer greifen auf diese Dateitypen wahrscheinlich über ein freigegebenes, gemeinsam verwendetes Verzeichnis zu. Wenn dies der Fall ist, können Sie diese Dateien in einen öffentlichen Cloud-Speicher wie beispielsweise Google Drive, Dropbox oder OneDrive hochladen. Oder aber Sie verwenden Bridge. Sie (oder Ihre Benutzer) können dann Tableau Cloud so konfigurieren, dass zu diesen Bereichen eine Live-Datenverbindung hergestellt wird.
- Führen Sie die [Bewertung der technischen Bereitschaft für die Tableau-Cloud-Migration](https://exchange.tableau.com/products/921) aus, um zu sehen, ob es Anwendungsfälle gibt, die vor der Migration zu Tableau Cloud möglicherweise angepasst werden müssen.

#### Unterstützte Tableau Cloud-Connectoren

Die folgenden Connectoren werden in Tableau Cloud unterstützt.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (SQL&nbsp;Server-kompatibel)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama von Salesforce‡</p><p>Denodo‡</p><p>Dremio von Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri-Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (MySQL-kompatibel)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI-Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (nur für virtuelle Verbindungen)‡</p><p>SharePoint-Listen‡</p><p>SingleStore (vormals MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\* Weitere Informationen zur Verwendung des OAuth 2.0-Standards für Google BigQuery-, OneDrive- und Dropbox-Verbindungen in Tableau Cloud finden Sie unter [OAuth-Verbindungen](https://help.tableau.com/current/online/de-de/protected_auth.htm).

\*\* Die Teradata-Webdokumenterstellung unterstützt derzeit keine Abfrage-Banding-Funktionalität. Zu weiteren Einzelheiten siehe [Teradata](https://help.tableau.com/current/pro/desktop/de-de/examples_teradata.htm).

‡ Unterstützt virtuelle Verbindungen, wenn Sie über Datenmanagement verfügen. Einzelheiten dazu finden Sie in der Tableau Cloud-Hilfe unter [Informationen zu virtuellen Verbindungen und Datenrichtlinien](https://help.tableau.com/current/online/de-de/dm_vconn_overview.htm).

§ Tableau Cloud unterstützt SSL mit Google Cloud SQL nicht.

## Benutzerkonten und Authentifizierung

Der zweite wichtige Planungsschritt besteht darin, den Authentifizierungsmechanismus festzulegen, den Sie für Tableau Cloud-Benutzer verwenden möchten.

Das Standardbenutzerkonto in Tableau Cloud heißt TableauID. TableauID erfordert eine Multi-Faktor-Authentifizierung (MFA), um einen sicheren Zugriff auf die Tableau Cloud zu gewährleisten. Siehe [Informationen zur Multi-Faktor-Authentifizierung und Tableau Cloud](https://help.tableau.com/current/online/de-de/security_auth.htm#mfa_requirement) in der Tableau Cloud-Dokumentation.

Wenn Ihre Organisation zur Authentifizierung einen Identitätsanbieter (IdP) verwendet, können Sie diesen wahrscheinlich auch für Tableau Cloud nutzen. Wir unterstützen nativ die Salesforce-Authentifizierung und Google OpenID. Sie können auch SAML für Azure, Okta, OneLogin, AD FS, PingOne oder jeden IdP konfigurieren, der standardmäßige SAML 2.0-Authentifizierung unterstützt.

Bevor Sie fortfahren, sehen Sie sich die Möglichkeiten bei der Tableau Cloud-[Authentifizierung](https://help.tableau.com/current/online/de-de/security_auth.htm) an, um einen Plan zu erstellen.

Wenn Ihre Organisation Identitäten mit Azure AD, Okta oder OneLogin verwaltet, kann die Benutzer- und Gruppenbereitstellung auch automatisch über Tableau Cloud erfolgen. Siehe [Automatisieren der Benutzerbereitstellung und Gruppensynchronisierung über einen externen Identitätsanbieter](https://help.tableau.com/current/online/de-de/scim_config_online.htm).

## Migrations-Workflow

Dieses Handbuch ist nach einem schrittweisen Prozess für die Migration zu Tableau Cloud aufgebaut:

1. **Sie sind hier**: Planen Sie Ihre Migration
2. [Erstellen und konfigurieren einer Tableau Cloud-Site](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2.htm)
3. [Virtuelle Verbindungen migrieren](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2-5.htm)
4. [Migrieren von Datenquellen, Arbeitsmappen und Prep-Schemata zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part3.htm)
5. [Neuerstellen von Aktualisierungszeitplänen für Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part4.htm)
6. [Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part5.htm)
7. [Hinzufügen restlicher Benutzer zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part6.htm)
8. [Checkliste für die Endbenutzer-Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part7.htm)