---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d2fdea0e8f00a19bdfd4148b92ecdd6a7bf3b0758ed83b6129eb5c21555c3af
title: Technische Aspekte beim Migrieren von Tableau Server zu Tableau Cloud
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/migrate_server_to_cloud_overview.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/migrate_server_to_cloud_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7526c8536f4db8018576b86b19549b902d5a17d104a0103cdca86684e9989acd
description: Understand technical considerations for migrating from Tableau Server to Tableau Cloud.
---
[Zum Hauptinhalt springen](#main-content)

# Technische Aspekte beim Migrieren von Tableau Server zu Tableau Cloud

In diesem Thema werden die meisten technischen Aspekte behandelt, die bei einer Migration von Tableau Server zu Tableau Cloud zu beachten sind. Das Thema richtet sich an Administratoren, die derzeit Tableau Server verwalten und eine Migration zu Tableau Cloud in Betracht ziehen. Wir empfehlen Ihnen, dieses Thema als ersten Schritt in Ihrem Migrationsplan zu lesen. Stellen Sie außerdem gemeinsam mit Ihrem Account-Team fest, ob eine Migration für Ihr Unternehmen überhaupt sinnvoll ist.

Das Thema spiegelt die Produktfunktionen in Tableau Server 2023.3 wider.

Weitere Informationen und Informationen darüber, wie Sie eine Migration zu Tableau Cloud angehen, finden Sie unter [Tableau Cloud-Migration](https://www.tableau.com/de-de/solutions/tableau-migration) Website auf Tableau.com.

## Kurze Zusammenfassung

Dieses Thema ist in vier Hauptbereiche unterteilt, die Tableau-Administratoren vertraut sind. Die folgenden Tabellen zeigen einen zusammenfassenden Vergleich der Funktionen von Tableau Cloud und Tableau Server in den einzelnen Hauptbereichen. Weitere Informationen zu einem bestimmten Feature finden Sie weiter unter in diesem Thema in dem entsprechenden Abschnitt.

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Sicherheit, Verwaltung und Governance</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Compliance</td><td>Informationen dazu finden Sie im <a href="https://compliance.salesforce.com/en" target="_blank">Salesforce Compliance</a>-Portal. Für den Zugriff auf diese Website ist möglicherweise die Genehmigung Ihres Account Managers erforderlich.</td><td>Vom Kunden verwaltet</td></tr><tr><td>Hosting und Upgrades</td><td>Von Tableau verwaltet</td><td>Vom Kunden verwaltet</td></tr><tr><td>Verwaltung auf Site-Ebene</td><td>Einzelne Site standardmäßig</td><td>Vom Kunden verwaltet</td></tr><tr><td>Telemetriedaten</td><td>Eingeschränkt</td><td>Vom Kunden verwaltet</td></tr><tr><td>Beobachtbarkeitsdaten</td><td><a href="https://help.tableau.com/current/online/de-de/adminview_insights.htm" target="_blank">Erkenntnisse für Admins</a> mit <a href="https://help.tableau.com/current/online/de-de/activity_log_overview.htm" target="_blank">Aktivitätsprotokoll</a></td><td>Vom Kunden verwaltet mit Repository-Zugriff und <a href="https://help.tableau.com/current/server/de-de/activity_log_overview.htm" target="_blank">Aktivitätsprotokoll</a></td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Datenkonnektivität</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Dateien</td><td>Unterstützt</td><td>Unterstützt</td></tr><tr><td>Anwendungen und Datenbanken</td><td>Unterstützt, mit datenbankspezifischen Einschränkungen</td><td>Unterstützt</td></tr><tr><td>Benutzerdefinierte Konnektivität</td><td>Eingeschränkte Unterstützung</td><td>Unterstützt</td></tr><tr><td>Cube-Datenquellen</td><td>Nicht unterstützt</td><td>Unterstützt</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Benutzerverwaltung und Lizenzierung</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Lizenzierung</td><td><p>Intern: Rollenbasiert</p><p>Extern: Rollen- und nutzungsbasiert</p></td><td><p>Intern: Rollen- und Core-basiert</p><p>Extern: Rollen- und Core-basiert</p></td></tr><tr><td>SSO</td><td>Unterstützt</td><td>Unterstützt</td></tr><tr><td>Active Directory, Kerberos, LDAP-Verzeichnis</td><td>Nicht unterstützt</td><td>Unterstützt</td></tr><tr><td>Automatisierte Benutzer- und Gruppenverwaltung</td><td>Okta, OneLogin, Azure&nbsp;AD und <a href="https://github.com/tableau/TabProvision" target="_blank">benutzerdefinierte Tools</a></td><td>Active Directory, LDAP</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">Erweiterbarkeit und externe Integrationen</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>Automatisierte Tools über APIs</td><td>Unterstützt</td><td>Unterstützt</td></tr><tr><td>R- und Python-Integration</td><td>Unterstützt</td><td>Unterstützt</td></tr><tr><td>Einbetten</td><td>Unterstützt</td><td>Unterstützt</td></tr><tr><td>Anpassung</td><td>Eingeschränkte Unterstützung</td><td>Unterstützt</td></tr></tbody></table>

## Sicherheit, Verwaltung und Governance

### Sicherheit und Compliance

Stellen Sie sicher, dass die Sicherheitszertifizierungen von Tableau Cloud den Anforderungen Ihres Unternehmens entsprechen. Tableau Cloud ist konform mit ISO 27001/27017/27018 und SOC 2/3 und hält an Datenschutzanforderungen ein, wie beispielsweise in der DSGVO dargelegt. Eine vollständige und aktuelle Liste der Zertifizierungen finden Sie im [Salesforce-Compliance](https://compliance.salesforce.com/en)\-Portal. Für den Zugriff auf diese Website ist möglicherweise die Genehmigung Ihres Account Managers erforderlich.

Darüber hinaus halten Tableau Cloud und Salesforce die strengsten Standards für regionale Datensicherheit und Datenschutz ein. Kundendaten verlassen niemals die Region, in der sie gehostet werden. Salesforce führt ein Modell der geteilten Verantwortung ein. Bei diesem Modell arbeiten wir mit Ihnen zusammen, um sicherzustellen, dass alle entsprechenden Sicherheits- und Compliance-Kontrollen von Salesforce und Ihrem Unternehmen aktiviert werden.

### Hosting und Upgrades

Tableau hostet und verwaltet Tableau Cloud für Kunden. Tableau Cloud führt immer die aktuelle Version von Tableau aus. Größere Upgrades werden ohne Ausfallzeiten durchgeführt. Routinemäßige Wartungsarbeiten (wie Upgrades, Sicherungen, Leistungsoptimierung usw.) werden durchgeführt, um Ausfallzeiten zu minimieren. Wenn Ausfallzeiten erforderlich sind, erfolgt die Wartung während vorab mitgeteilter Zeitfenster. Weitere Informationen zum Tableau-Wartungsplan und darüber, wie Sie sich für den Erhalt von Wartungsbenachrichtigungen von Tableau Trust registrieren, finden Sie unter [Tableau Cloud-Systemwartung](https://help.tableau.com/current/online/de-de/to_maintenance_schedule.htm).

Tableau Cloud wird in Amazon Web Services (AWS) ausgeführt. Sie können Ihre Site in einer der [hier](https://help.tableau.com/current/pro/desktop/de-de/publish_tableau_online_ip_authorization.htm) aufgeführten AWS-Regionen bereitstellen.

Tableau fertigt täglich Sicherungen der Umgebung für eine Notfallwiederherstellung an. Allerdings sind diese Sicherungen dafür gedacht, das gesamte System wiederherzustellen. Kunden sind dafür verantwortlich, Sicherungen aller Dateien zu erstellen, die sie wiederherstellen möchten, wenn diese in Tableau Cloud entfernt oder gelöscht werden.

### Verwaltung auf Site-Ebene

Standardmäßig stellen Tableau Cloud-Bereitstellungen eine einzige Site zum Bereitstellen von Tableau für Ihre Benutzer dar. Ein Einzel-Site-Modell vereinfacht die Verwaltung der Umgebung und ermöglicht gleichzeitig umfangreiche Governance-Szenarien, wie im [Blueprint](https://help.tableau.com/current/blueprint/de-de/bp_governance_in_tableau.htm#content-governance-in-tableau) empfohlen.

Um eine konsistente Leistung auf der gesamten Plattform sicherzustellen, schränkt Tableau Cloud Sites mit Site-Kapazitätsbeschränkungen ein. Unter [Tableau Cloud-Site-Kapazität](https://help.tableau.com/current/online/de-de/to_site_capacity.htm) finden Sie eine Liste mit Kapazitätstypen und zugehörigen Zuteilungen. Zu den Kapazitätsbeschränkungen gehören Grenzwerte für den Gesamtspeicher und für Aufgaben, die Sie auf der Site ausführen können. Ob einer Ihrer Anwendungsfälle von diesen Einschränkungen betroffen wäre, können Sie feststellen, indem Sie eine Verbindung zu dem Tableau Server-Repository herstellen und die Nutzung mit den Kapazitätslimits der Site vergleichen. Weitere Informationen über das Herstellen einer Verbindung zum Tableau Server-Repository finden Sie im Abschnitt [Erfassen von Daten mit dem Tableau Server-Repository](https://help.tableau.com/current/server-linux/de-de/perf_collect_server_repo.htm).

### Beobachtbarkeitsdaten

In Tableau Cloud können Sie keine direkte Verbindung zu der Tableau Server-Repository-Datenbank herstellen. Stattdessen haben Site-Administratoren Zugriff auf ein Projekt namens "Erkenntnisse für Admins", das vorgefertigte Dashboards und Datenquellen für Beobachtbarkeitszwecke enthält. Weitere Informationen dazu finden Sie unter [Verwenden von „Erkenntnisse für Admins“ zum Erstellen benutzerdefinierter Ansichten](https://help.tableau.com/current/online/de-de/adminview_insights.htm). Das Feature "Erkenntnisse für Admins" gibt Ihnen Einblick in Nutzung, Leistung, Lizenzierung, Benutzerverwaltung und mehr. Sie können auch die bereitgestellten Datenquellen verwenden, um benutzerdefinierte Berichte zu erstellen oder um Beschleuniger zu nutzen, die auf diesen Daten basieren. Ein Beispiel dazu finden Sie unter [Beschleuniger für Dashboard-Ladezeiten](https://exchange.tableau.com/de-de/products/834). Die Standardfrist für die Aufbewahrung von Daten in "Erkenntnisse für Admins" beträgt 90 Tage. Mit Advanced Management wird die Aufbewahrungsfrist auf 365 Tage verlängert, und Sie erhalten Zugriff auf [Aktivitätsprotokoll](https://help.tableau.com/current/online/de-de/activity_log_overview.htm) für detailliertere Beobachtbarkeitsdaten.

### Ladeleistung von Ansichten

Die Ladeleistung von Ansichten kann zwischen Tableau Cloud und Tableau Server aufgrund von Unterschieden in der Konfiguration der Serverumgebung und der Ressourcenverfügbarkeit variieren. Diese Leistung wird von einer Reihe von Faktoren beeinflusst, darunter:

- **Mandantenfähigkeit:** Tableau Cloud ist eine mandantenfähige Umgebung, in der Ressourcen von allen Sites im Pod gemeinsam genutzt werden.
- **Optimierte Serverkonfigurationen:** Die Tableau Server-Infrastruktur und -Konfigurationen können an die Inhaltsleistung angepasst werden, während die Tableau Cloud-Einstellungen weitgehend voreingestellt sind.
- **Ressourcenkapazität:** Die verfügbaren Lese-/Schreibgeschwindigkeiten für CPU, RAM und Speicher beeinflussen die Analyse-, Abfrage- und Renderzeiten.
- **Zugriffsvolumen auf Ansichten:** Das Volumen der Anfragen wirkt sich direkt auf die Ressourcennutzung und die Auslastung der Prozesse aus, die am Laden von Ansichten beteiligt sind.
- **Aktivitäten anderer Benutzer:** Ressourcenintensive Aufgaben, die von anderen Benutzern auf demselben Pod ausgeführt werden, können sich auf die Leistung auswirken.

## Datenkonnektivität

Welche der beiden Konnektivitätsoptionen Sie mit Tableau Cloud verwenden, richtet sich danach, wo sich Ihre Daten befinden:

- Zu den unten aufgeführten Cloud-Datenquellen kann Tableau Cloud direkt eine Verbindung herstellen. Bei Direktverbindungen zu einigen Datenbanken muss Tableau Cloud für den Zugriff auf diese Datenquellen autorisiert werden, bevor Sie eine Verbindung herstellen können. Siehe [Autorisieren des Zugriffs auf Cloud-Daten, die in Tableau Cloud veröffentlicht sind](https://help.tableau.com/current/pro/desktop/de-de/publish_tableau_online_ip_authorization.htm).
    
    Unterstützte Tableau Cloud-Connectoren
    
    <table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (SQL&nbsp;Server-kompatibel)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama von Salesforce‡</p><p>Denodo‡</p><p>Dremio von Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri-Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (MySQL-kompatibel)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI-Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA (nur für virtuelle Verbindungen)‡</p><p>SharePoint-Listen‡</p><p>SingleStore (vormals MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>
    
    \* Weitere Informationen zur Verwendung des OAuth 2.0-Standards für Google BigQuery-, OneDrive- und Dropbox-Verbindungen in Tableau Cloud finden Sie unter [OAuth-Verbindungen](https://help.tableau.com/current/online/de-de/protected_auth.htm).
    
    \*\* Die Teradata-Webdokumenterstellung unterstützt derzeit keine Abfrage-Banding-Funktionalität. Zu weiteren Einzelheiten siehe [Teradata](https://help.tableau.com/current/pro/desktop/de-de/examples_teradata.htm).
    
    ‡ Unterstützt virtuelle Verbindungen, wenn Sie über Datenmanagement verfügen. Einzelheiten dazu finden Sie in der Tableau Cloud-Hilfe unter [Informationen zu virtuellen Verbindungen und Datenrichtlinien](https://help.tableau.com/current/online/de-de/dm_vconn_overview.htm).
    
    § Tableau Cloud unterstützt SSL mit Google Cloud SQL nicht.
- Für Daten, die vor Ort oder in einem Private-Cloud-Netzwerk gespeichert sind, können Sie Tableau Bridge bereitstellen. Eine Liste aller von Tableau Bridge unterstützten und nicht unterstützten Connectoren finden Sie unter [Konnektivität mit Bridge](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm).

Wenn Ihre Arbeitsmappen eingebettete Datenquellenextrakte enthalten, deren Aktualisierung mehr als zehn Minuten dauert, empfehlen wir, jede Datenquelle separat über die Arbeitsmappe zu veröffentlichen und dann einzeln zu aktualisieren. Dadurch werden Zeitüberschreitungen bei langlaufenden Abfragen vermieden. Weitere Informationen finden Sie unter [Optimieren der Bridge-Aktualisierungsleistung](https://help.tableau.com/current/online/de-de/to_bridge_eds_performance.htm) und [Veröffentlichen einer Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm).

### Dateien

Tableau Cloud unterstützt verschiedene Dateitypen. Dateien, die auf Cloud-Plattformen wie Google Drive, Dropbox, Box und S3 gehostet werden, können Tableau Cloud-Direct-Connectoren verwenden, um sowohl Direkt- als auch Extraktverbindungen zu unterstützen. Tableau Bridge unterstützt dateibasierte Datenverbindungen für Extrakte, jedoch keine Direktkonnektivität zu dateibasierten Daten.

### Anwendungen und Datenbanken

Tableau Cloud unterstützt die meisten Connectoren wie Tableau Server, allerdings mit einigen Unterschieden. Einige Datenbanken erfordern eine spezielle Konfiguration, um eine direkte Tableau Cloud-Konnektivität zu ermöglichen. Weitere Informationen finden Sie unter [Zulassen von Direktverbindungen zu Daten, die auf einer Cloud-Plattform gehostet werden](https://help.tableau.com/current/online/de-de/to_connect_live_sql.htm).

Die Authentifizierung bei einer Datenbank mithilfe von Kerberos wird von Tableau Cloud und Tableau Bridge nicht unterstützt.

### Benutzerdefinierte Konnektivität

Da Tableau Cloud darauf ausgelegt ist, für alle Tableau Cloud-Kunden den gleichen Datenbank-Connector zu verwenden, werden kundenspezifische Konnektivitätslösungen nicht unterstützt. Die beiden nennenswerten Ausnahmen sind die Hyper-API und Tableau Bridge, mit denen Sie Ihre Konnektivität ausbauen oder anpassen können. Die Hyper-API kann Extrakte erstellen, die in Tableau Cloud veröffentlicht werden können. Tableau Bridge kann verwendet werden, um einige Konnektivitätsoptionen (z. B. ODBC, JDBC und Web Data Connectors) zu erweitern. Siehe [Konnektivität mit Bridge](https://help.tableau.com/current/online/de-de/to_sync_local_data.htm)

Mit dem Connector-SDK (.taco) in Tableau Cloud oder mit Tableau Bridge können Sie die Konnektivität nicht anpassen.

Wenn Sie virtuelle Verbindungen im Rahmen des Datenmanagement-Angebots verwenden, kann es Unterschiede speziell bei Ihrem gewünschten Connector geben. Stellen Sie sicher, dass Tableau Cloud oder Tableau Bridge Ihr Szenario unterstützt.

### Cube-Datenquellen

Cube-Datenquellen werden in Tableau Cloud nicht unterstützt. Stattdessen empfehlen wir Ihnen, eine direkte Verbindung zu der zugrunde liegenden Datenbank herzustellen, auf der der Cube aufbaut, um eine größere Flexibilität bei Ihren Analysen zu erzielen.

### Datenvorbereitung

Das Ausführen von Tableau Prep-Schemata mit Prep Conductor wird von Tableau Bridge nicht unterstützt. Folgen Sie stattdessen der Vorgehensweise aus dem KB-Artikel [Ausführen von Tableau Prep Conductor-Schemata mit Daten vor Ort in Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=de-de), um die Datenvorbereitung zu automatisieren.

## Lizenzierung und Benutzerverwaltung

### Lizenzierung

Tableau Cloud unterstützt die Lizenzierung mit rollenbasierten Abonnementplänen. Mehr dazu erfahren Sie auf der Seite zu den [Tableau-Preisen](https://www.tableau.com/de-de/pricing/teams-orgs). Um umfangreiche Verwaltungsarbeiten zu vermeiden, lizenziert Tableau Cloud Benutzer standardmäßig mit Login-basierter Lizenzverwaltung ([LBLM](https://help.tableau.com/current/online/de-de/license_lblm.htm)). Ältere Dauerlizenzen und Server-Core-basierte Lizenzierung werden nicht unterstützt.

Tableau Cloud bietet keinen "Gast"-Benutzer an. Allerdings können verbundene Anwendungen verwendet werden, um Inhalte einem breiteren Publikum in Ihrem Unternehmen zugänglich zu machen. Mehr dazu erfahren Sie unter [Verwenden von mit Tableau verbundenen Apps für die Anwendungsintegration](https://help.tableau.com/current/online/de-de/connected_apps.htm).

Wenn Sie Tableau Cloud für Benutzer außerhalb Ihres Unternehmens lizenzieren möchten, steht für solche externen Anwendungsfälle eine nutzungsbasierte Lizenzierung zur Verfügung. Sehen [Raise Revenue and Lower Costs with Usage-Based Licensing for Tableau Embedded Analytics](https://www.tableau.com/de-de/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility) (Einnahmen steigern und Kosten senken mit nutzungsbasierter Lizenzierung für Tableau Embedded Analytics).

### SSO

Tableau Cloud unterstützt Single Sign-On (SSO) sowohl über SAML als auch über OIDC. Direkte Integrationen mit Okta, Azure AD, One Login, Salesforce, PingOne und mehr werden unterstützt.

Alle Benutzer, die auf Tableau Cloud zugreifen, müssen zur Authentifizierung bei Tableau Cloud MFA (Multi-Faktor-Authentifizierung) einsetzen.

Wenn Sie keinen SSO-Anbieter nutzen, können Sie den in Tableau Cloud integrierten Authentifizierungstyp, TableauID mit MFA, verwenden. Sie können auch benutzerdefinierte Lösungen mit SAML erstellen oder [verbundene Anwendungen](https://help.tableau.com/current/online/de-de/connected_apps.htm) für eingebettete Lösungen verwenden.

Weitere Informationen finden Sie im Abschnitt [Authentifizierung](https://help.tableau.com/current/online/de-de/security_auth.htm) in der Tableau Cloud-Hilfe.

### Active Directory, Kerberos und LDAP

Tableau Cloud unterstützt keine direkte Integration mit Active Directory. Sie können jedoch [SAML mit Azure AD konfigurieren](https://help.tableau.com/current/online/de-de/saml_config_azure_ad.htm), zwecks Integration mit Tableau Cloud.

Darüber hinaus verfügen die meisten Identitätsanbieter (IdPs) über eine Active Directory-Integration, die zur Authentifizierung mit Tableau Cloud ausreichen sollte. Ein Beispiel dazu finden Sie unter [Active Directory-Integration (Okta)](https://help.okta.com/de-de/Content/Topics/Directory/ad-agent-main.htm).

Kerberos-Authentifizierung oder die Verwendung von LDAP als Identitätsspeicher wird von Tableau Cloud nicht unterstützt.

### Automatisierte Benutzer- und Gruppenverwaltung

Zur Automatisierung des Austauschs von Informationen zur Benutzeridentität verwendet Tableau Cloud SCIM (System for Cross-domain Identity Management, System für domänenübergreifende Identitätsverwaltung). In Tableau Cloud sind mehrere IdP-spezifische Konfigurationen verfügbar. Siehe [Automatisieren der Benutzerbereitstellung und Gruppensynchronisierung über einen externen Identitätsanbieter](https://help.tableau.com/current/online/de-de/scim_config_online.htm).

Die [Tableau-REST API](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api.htm) und [tabcmd 2.0](https://help.tableau.com/current/online/de-de/tabcmd.htm) unterstützen viele Benutzer- und Gruppenautomatisierungsaufgaben.

Eine direkte Integration mit Active Directory zur Benutzer- oder Gruppenbereitstellung wird von Tableau Cloud nicht unterstützt.

## Erweiterbarkeit und externe Integrationen

### Automatisierte Tools

Tableau Cloud unterstützt REST APIs, Javascript-APIs, Metadaten-APIs, Dashboard-APIs, Webhooks und das Einbetten in HTML-Seiten für authentifizierte Benutzer. Weitere Informationen dazu finden Sie unter [Tableau-Entwicklertools](https://www.tableau.com/de-de/developer/tools).

Wir empfehlen Ihnen, Ihre Anwendungsfälle vor einer Migration zu überprüfen.

Bei der Planung Ihrer Tool-Automatisierungsstrategie für Tableau Cloud sind einige Unterschiede zu beachten:

- Tableau Server unterstützt REST APIs für die Verwaltung auf Serverebene. Tableau Cloud unterstützt die Verwaltung auf Site-Ebene.
- Tableau Server unterstützt eine globale Liste von WDCs (Web Data Connectors). Tableau Cloud erfordert die Verwendung von Bridge, um Extraktaktualisierungen für WDCs auszuführen.
- Die Connectoren im Tableau Exchange werden nur von Tableau Server unterstützt.

Von Tableau Cloud unterstützte APIs sind für die Authentifizierung mit persönlichen Zugriffstoken (PATs) von Tableau optimiert. Planen Sie eine Neuzusammenstellung Ihrer Tools ein, um im Rahmen Ihrer Migration zu Tableau Cloud PAT-Authentifizierung verwenden zu können. Siehe [Persönliche Zugriffstoken](https://help.tableau.com/current/online/de-de/security_personal_access_tokens.htm).

### Erweiterbarkeit

Tableau Cloud unterstützt Analyse-Erweiterungen sowohl mit R als auch mit Python. Siehe [Konfigurieren von Verbindungen mit Analyse-Erweiterungen](https://help.tableau.com/current/online/de-de/config_r_tabpy.htm). Allerdings werden Analyse-Erweiterungen von Tableau Bridge nicht unterstützt – daher sind diese Erweiterungen nur mit Datenquellen kompatibel, die Tableau Bridge nicht erfordern.

Tableau Cloud unterstützt keine [R- oder Python-Skriptschritte in einem Prep-Schema](https://help.tableau.com/current/prep/de-de/prep_scripts.htm), die in Tableau Cloud erstellt oder veröffentlicht wurden.

### Einbetten

Tableau Cloud unterstützt das Einbetten von Tableau in andere Anwendungen. Es unterstützt die Embedding API, verschiedene SSO-Optionen und die Tableau-REST API für die Benutzer- und Inhaltsverwaltung.

Beim Einbetten mit Tableau Cloud oder mit Tableau Server gibt es zwei wichtige Unterschiede:

- Tableau Cloud unterstützt sowohl ein rollenbasiertes Abonnement-Lizenzmodell als auch ein nutzungsbasiertes Lizenzmodell für Einbettungsszenarien.
- Tableau Cloud verwendet ein Single-Tenant-Modell (einzelner Mandant). Um sicherzustellen, dass Ihre Daten voneinander getrennt werden, können Sie verschiedene Methoden verwenden. Für welche Datentrennungsstrategie Sie sich entscheiden, hängt von Ihren geschäftlichen Anforderungen und der Einbettungslösung ab. Die folgenden Tableau Cloud-Hilfethemen bieten weitere Informationen:
    - [Verwenden von Projekten zum Verwalten des Zugriffs auf Inhalte](https://help.tableau.com/current/online/de-de/projects.htm)
    - [Verwenden von mit Tableau verbundenen Apps für die Anwendungsintegration](https://help.tableau.com/current/online/de-de/connected_apps.htm)
    - [Verwalten der Site-Benutzersichtbarkeit](https://help.tableau.com/current/online/de-de/user_visibility.htm)
    - [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm)

### Anpassungen

Tableau Cloud erlaubt Ihnen, einige Aspekte der Benutzererfahrung anzupassen, wie zum Beispiel Sprache, Gebietsschema, benutzerdefinierte Logos und benutzerdefinierte Projektbilder. Siehe Anpassen der Site- und Inhaltseinstellungen.

Tableau Cloud unterstützt keine benutzerdefinierten URLs, benutzerdefinierten Schriftarten oder benutzerdefinierten Willkommensbanner.