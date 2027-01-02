---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e93b8f02edf623a1f43018caee55e57bce1045a866b8ad75809edc18d88e7b6
title: Verwenden von Entitäts-Snapshots
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/activity_log_entity_snapshots.md
canonical_url: https://help.tableau.com/current/online/de-de/activity_log_entity_snapshots.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23b618a21b38782a270c23bd1ac9c76c3fb9284dacd700fffaac26319cef0e03
description: Entitäts-Snapshots stellen Cloud-Administratoren einen tabellarischen Datensatz der Inhalte, Benutzer und Beziehungen bereit, aus denen Ihre Site besteht
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Entitäts-Snapshots

Entitäts-Snapshots stellen Cloud-Administratoren einen tabellarischen Datensatz der Inhalte, Benutzer und Beziehungen bereit, aus denen Ihre Site besteht. Während gewöhnliche Ereignisprotokolle aufzeichnen, was zu einem bestimmten Zeitpunkt aufgetreten ist, erfassen Entitäts-Snapshots den vollständigen Zustand von allem, was zu diesem Zeitpunkt vorhanden war. Entitäts-Snapshots sind nur über die TCM-REST API (Tableau Cloud Manager) verfügbar, nicht über die Aktivitätsprotokoll-S3-Integration.

Mit Entitäts-Snapshots können Sie Ihre Bereitstellung überwachen und optimieren, die Inhaltsverwaltung automatisieren und sicherstellen, dass Ihre Site die Sicherheits- und Compliance-Anforderungen erfüllt.

## Voraussetzungen

- Sie benötigen eine Tableau Enterprise- oder Tableau+-Lizenz.
- Sie müssen über die Cloud-Administratorrolle in TCM verfügen.
- Sie müssen ein persönliches Zugriffstoken (Personal Access Token, PAT) oder ein vereinheitlichtes Zugriffstoken (Unified Access Token, UAT) konfigurieren, um Ihre TCM-REST API-Sitzungen zu authentifizieren.

## Unterschied zwischen Entitäts-Snapshots und Ereignisprotokollen

Entitäts-Snapshots und Ereignisprotokolle sind wichtige Verwaltungstools, die jedoch unterschiedlichen Zwecken dienen. Um festzustellen, welcher Datentyp für Ihren Anwendungsfall geeignet ist, müssen Sie die folgenden Punkte berücksichtigen:

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Entitäts-Snapshots</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Ereignisprotokolle</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Zweck</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Erfassen den vollständigen Status von Site-Inhalten, Benutzern und Beziehungen zu einem bestimmten Zeitpunkt.</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Erfassen Aktionen und Aktivitäten Mandanten- und Site-übergreifend hinweg, wenn diese auftreten.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Aktualisierungshäufigkeit</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Alle 60&nbsp;Minuten</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (Standard): 1&nbsp;Tag</p><p>Advanced Management, Tableau Enterprise und Tableau+: Weniger als 15&nbsp;Minuten</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Datenaufbewahrung</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">14&nbsp;Tage</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau (Standard): 14&nbsp;Tage</p><p>Advanced Management, Tableau Enterprise und Tableau+: Bis zu 365&nbsp;Tage</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Format</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tabellarische Datensätze, die als Parquet-Dateien bereitgestellt werden</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Halbstrukturierte Ereignisdatensätze, die als JSON-Textdateien bereitgestellt werden</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><b>Zugriff</b></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Tableau Cloud Manager-REST&nbsp;API</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Tableau Cloud Manager-REST&nbsp;API oder Amazon&nbsp;S3</td></tr></tbody></table>

## Abrufen von Entitäts-Snapshots

Verwenden Sie zum Abrufen von Entitäts-Snapshots die Plattformdatenmethoden `List entity snapshots for site` und `Get entity snapshots for site` in der Tableau Cloud Manager-REST API. Weitere Informationen finden Sie unter [Plattformdaten](https://help.tableau.com/current/api/cloud-manager/de-de/docs/platform_data.html).

Der Abrufvorgang umfasst die folgenden Schritte:

1. Authentifizieren Sie Ihre Sitzung mit einem PAT oder UAT.
2. Identifizieren Sie Ihre Site-LUID (Locally Unique Identifier, lokal eindeutiger Bezeichner).
3. Generieren Sie Download-URLs für Ihre Snapshot-Dateien.

## Grundlegendes zum Snapshot-Schema

Jeder Snapshot-Download enthält einen Satz von Tabellen, wobei jede Tabelle einen bestimmten Typ von Entität auf Ihrer Site darstellt (z. B. Arbeitsmappen, Benutzer oder Projekte). Um mehr über die in den einzelnen Tabellen verfügbaren Attribute zu erfahren, überprüfen Sie die Schemadefinitionen, bevor Sie Integrationen oder Dashboards erstellen. Eine vollständige Liste der Tabellen in Entitäts-Snapshots finden Sie unter [Referenz zu Entitäts-Snapshots](https://help.tableau.com/current/online/de-de/activity_log_entity_snapshots_reference.htm).

## Integrieren von Snapshot-Daten

Führen Sie nach dem Herunterladen der Snapshot-Dateien die folgenden Schritte aus, um die Daten zu speichern und in Ihre Workflows zu integrieren. Sie können diesen Vorgang auch mit dem [Tableau Cloud Platform Data Loader](https://github.com/tableau/tabcloud_platform_data_loader) automatisieren, einem Open-Source-Tool, das auf GitHub verfügbar ist.

1. **Kopieren in zentralisierten Speicher**: Laden Sie Ihre Dateien in ein Cloud-Repository hoch (z. B. Amazon S3, Azure oder Google Cloud Storage). Falls gewünscht, können Sie auch den lokalen Dateispeicher verwenden.
2. **Importieren in Data Warehouses**: Importieren Sie die Daten in Data Warehouses (z. B. Snowflake, Amazon Redshift oder Google BigQuery).
3. **Erstellen von Überwachungs-Dashboards**: Kombinieren Sie Ihre historischen Snapshot-Daten mit Aktivitätsprotokollereignissen in Tableau oder anderen Analysetools, um Compliance- und Site-Leistungs-Dashboards zu erstellen. Diese Dashboards können durch Sicherheit auf Zeilenebene auch für Nicht-Administratoren freigegeben werden.

Entitäts-Snapshots werden alle 60 Minuten aktualisiert und 14 Tage lang aufbewahrt. Informationen zur Aktualisierungshäufigkeit und Datenaufbewahrung für Aktivitätsprotokollereignisse finden Sie unter [Häufigkeit der Ereignisaktualisierung und Dauer der Datenaufbewahrung](https://help.tableau.com/current/online/de-de/activity_log_overview.htm#update-frequency-and-data-retention).