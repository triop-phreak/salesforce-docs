---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65b2f2897d68280ef42b5ff15c868a700cec2cbac336abec0fc62270faea5598
title: Überwachen von Datenexporten mithilfe des Aktivitätsprotokolls
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/activity_log_monitor_data_exports.md
canonical_url: https://help.tableau.com/current/online/de-de/activity_log_monitor_data_exports.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a27aaf31f5dd63033f65364710d949c2be147d9c88eb89d3288b0b12ff1f97f5
description: Identify which users exported data by monitoring Activity Log events.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Überwachen von Datenexporten mithilfe des Aktivitätsprotokolls

Das Überwachen der Verwendung der Daten Ihres Unternehmens ist ein wichtiger Teil Ihrer Tätigkeit als Administrator. Mithilfe des Aktivitätsprotokolls können Sie Datenexporte in Echtzeit verfolgen, um die Datensicherheit und Compliance zu gewährleisten.

In diesem Thema wird beschrieben, wie Administratoren verschiedene Ereignistypen verwenden können, um zu sehen, welche Benutzer Daten exportiert haben, einschließlich:

- **Herunterladen veröffentlichter Inhalte:** Dies bezieht sich auf den Download von Arbeitsmappen, Datenquellen und Schemata, die auf Ihrer Tableau Cloud-Site veröffentlicht wurden.
- **Zugreifen auf oder Exportieren von Daten aus veröffentlichten Inhalten:** Dies bezieht sich auf den Export von Daten aus veröffentlichten Ansichten oder Dashboards. Zum Beispiel das Herunterladen eines Bilds der Ansicht im .png-Format oder das Exportieren von Daten in Form einer Datei mit kommagetrennten Werten (.csv).

## Voraussetzungen

Um Datenexporte zu überwachen, müssen Ihre Aktivitätsprotokolldaten in einem strukturierten und abfragbaren Format vorliegen. Stellen Sie sicher, dass die folgenden Voraussetzungen erfüllt sind, bevor Sie fortfahren:

- **Konfiguration des Aktivitätsprotokolls:** Richten Sie das Aktivitätsprotokoll so ein, dass Protokolldateien in Ihren AWS S3-Bucket geschrieben werden.
- **Datenimport:** Importieren Sie die vom Aktivitätsprotokoll generierten Protokolldateien in ein Überwachungstool wie Splunk oder Amazon EventBridge. Alternativ können Sie sie in ein Cloud Data Warehouse wie Snowflake oder Google BigQuery importieren. Ziel ist es, Ihre Daten in ein Format zu konvertieren, das Sie einfach abfragen und analysieren können.

**Hinweis:** Der Vorgang des Importierens Ihrer Aktivitätsprotokolldaten in einen Datenspeicher wird in diesem Thema nicht behandelt. Ausführliche Anweisungen finden Sie unter [Einrichten des Aktivitätsprotokolls](https://help.tableau.com/current/online/de-de/activity_log_setup.htm) und in der Dokumentation für die von Ihnen gewählte Datenplattform.

## Gründe für das Überwachen von Datenexporten

Sie können das Aktivitätsprotokoll verwenden, um Datenexporte für die folgenden Szenarien zu überwachen:

- **Verbesserte Sicherheit und Compliance:** Identifizieren Sie, ob vertrauliche Informationen ohne Autorisierung exportiert wurden. Auf diese Weise wird sichergestellt, dass interne Sicherheitsrichtlinien und gesetzliche Compliance-Anforderungen wie GxP, DSGVO oder HIPAA eingehalten werden.
- **Daten-Governance:** Wenn Sie wissen, wer welche Daten exportiert, können Sie Ihre Datenbestände besser kontrollieren. Mit mehr Transparenz können Sie Fälle von Datenreplikation, Missbrauch oder unbeabsichtigter Datenausbreitung erkennen. Auf diese Weise können Sie sicherstellen, dass Ihre Richtlinien für die Daten-Governance eingehalten werden.
- **Verstehen des Benutzerverhaltens:** Die Analyse von Datenexportmustern kann Aufschluss darüber geben, wie Benutzer mit Ihren Daten interagieren. Dies kann Ihnen helfen, Richtlinien für den Datenzugriff festzulegen, Bereiche für zusätzliche Schulungen zu ermitteln oder Möglichkeiten zu finden, das Auffinden von Daten zu erleichtern.

## Grundlegendes zu Exportereignissen im Aktivitätsprotokoll

Wir haben erläutert, warum die Überwachung von Datenexporten wichtig ist. Lassen Sie uns jedoch nun besprechen, wie Benutzeraktionen im Aktivitätsprotokoll angezeigt werden. In diesem Abschnitt können Sie die spezifischen Aktionen identifizieren, die Benutzer auf einer Site ausführen, und die entsprechenden Aktivitätsprotokollereignisse.

Je nachdem, wie die Daten exportiert wurden, benötigen Sie möglicherweise einen Endpunktfilter für den Ereignistyp.

### Aus Aktionsmenüs herunterladen

Diese Tabelle zeigt, wie Download-Aktionen in Tableau Cloud-Inhaltsmenüs im Aktivitätsprotokoll angezeigt werden.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Benutzerinteraktion</th><th>Ereignisname im Aktivitätsprotokoll</th><th>Endpunktname (endpointName)</th></tr><tr><td>Arbeitsmappe herunterladen</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>k.&nbsp;A.</td></tr><tr><td>Datenquelle herunterladen</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#hist-download-datasource" class="xref">hist_download_datasource</a></td><td>k.&nbsp;A.</td></tr><tr><td>Schema herunterladen</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#hist-download-flow" class="xref">hist_download_flow</a></td><td>k.&nbsp;A.</td></tr></tbody></table>

**Beispiel**

So sehen Sie, welche Benutzer eine Arbeitsmappe exportiert haben:

1. Öffnen Sie das von Ihnen eingerichtete Überwachungstool, wie etwa Splunk oder Amazon EventBridge.
2. Filtern Sie nach `endpointName = hist_download_workbook`.

![Ein Dropdown-Menü mit Optionen zum Bearbeiten, Freigeben, Herunterladen und Verschieben einer Arbeitsmappe.](/tableau/current/de-de/online/de-de/Img/export_from_action_menu.png)

### Exportieren aus Ansichten

Diese Tabelle zeigt, wie Exportaktionen, die für Ansichten durchgeführt wurden, im Aktivitätsprotokoll angezeigt werden. Weitere Informationen zur Unterstützung finden Sie unter [Ansichten und Arbeitsmappen herunterladen](https://help.tableau.com/current/pro/desktop/de-de/export.htm) in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung.

**Hinweis:** Exporte (z. B. PNG, CSV oder PDF), die über die Tableau REST-API initiiert wurden, werden im Aktivitätsprotokoll nicht aufgezeichnet.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 30%;"><col></colgroup><tbody><tr><th>Benutzerinteraktion</th><th>Ereignisname im Aktivitätsprotokoll</th><th>Endpunktname (endpointName)</th></tr><tr><td>Zusammenfassungsdaten exportieren</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#hist-export-summary-data" class="xref">hist_export_summary_data</a></td><td>k.&nbsp;A.</td></tr><tr><td>Zugrunde liegende Daten exportieren</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#hist-export-underlying-data" class="xref">hist_export_underlying_data</a></td><td>k.&nbsp;A.</td></tr><tr><td>Arbeitsmappe exportieren*</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#hist-download-workbook" class="xref">hist_download_workbook</a></td><td>k.&nbsp;A.</td></tr><tr><td>Als Bild exportieren</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-image-server</td></tr><tr><td>In Kreuztabelle exportieren*</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstabelle-to-excel-server</td></tr><tr><td>Als CSV exportieren*</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-crosstab-to-csvserver</td></tr><tr><td>Als PDF exportieren*</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.export-pdf-server</td></tr><tr><td>Nach PowerPoint exportieren*</td><td><a href="https://help.tableau.com/current/online/de-de/activity_log_schema.htm#vizql-http-request" class="xref">vizql_http_request</a></td><td>executeCommand.tabsrv.power-point-export-server</td></tr></tbody></table>

\*Für dieses Downloadformat wird ein Bestätigungsdialog angezeigt. Wenn die Benutzer fortfahren, wird ein `getSessionTempFile`\-Endpunkt in den Protokollen aufgezeichnet. Es wird kein Wert aufgezeichnet, wenn die Benutzer den Dialog ohne Bestätigung schließen.

**Beispiel**

So finden Sie Benutzer, die als CSV exportiert haben:

1. Öffnen Sie das von Ihnen eingerichtete Überwachungstool, wie etwa Splunk oder Amazon EventBridge.
2. Filtern Sie nach diesen Werten:
    
    1. `eventType = vizql_http_request`.
    2. `endpointName = executeCommand.tabsrv.export-crosstab-to-csvserver`.
    3. `endpointName = getSessionTempFile`.

![Ein Dropdown-Menü enthält Dateiformatoptionen wie Bild, Daten oder PDF.](/tableau/current/de-de/online/de-de/Img/export_from_view.png)