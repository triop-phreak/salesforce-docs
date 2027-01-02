---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67799b18739be4128f2353367294b21c613d0c64622477caba6d0d913538aee1
title: Verwalten von Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_publish.md
canonical_url: https://help.tableau.com/current/online/de-de/to_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85efcc79f2452ceef78b5a3ebf34be0c9363563e84784e800afb50a483dfc4c0
description: Plan and manage publishing content to your Tableau Cloud site.
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Daten

Nachdem Sie Ihre Tableau Cloud-Site mit Ihrem Logo und Ihren Authentifizierungsoptionen konfiguriert haben, können Sie damit beginnen, das _Inhalts_\-Framework so zu organisieren, wie Sie und Ihre Benutzer Tableau-Daten freigeben möchten. Um Ihre Site mit Tableau Cloud\-Inhalten (Daten, Berichten usw.) aufzufüllen, _veröffentlichen_ Sie oder die Datenexperten in Ihrem Unternehmen diese Inhalte. Je nach Art der Lizenz können sich Benutzer mit Inhalten von Tableau Desktop oder der Webbearbeitungsumgebung von Tableau Cloud verbinden und diese Inhalte veröffentlichen.

Zu den Inhalten, die Sie veröffentlichen können, gehören eigenständige Datenquellen, die Benutzer für mehrere Arbeitsmappen freigeben können, sowie Arbeitsmappen, die _eingebettete_ Datenverbindungen mit auf diesen Daten basierenden Visualisierungen enthalten. Jeder dieser Typen hat Vor- und Nachteile, die unten in den [Veröffentlichungsressourcen](#publishing-resources-user-help-links) erläutert werden.

## Ermitteln Sie den Veröffentlichungsbedarf Ihres Unternehmens

Bewerten Sie als Site-Administrator vor dem Öffnen der Site zur Veröffentlichung, wie viel Vorbereitung Sie für Ihren Tableau Cloud\-Nutzungsgrad für angemessen halten:

- Wenn Sie keine strengen Anforderungen an den Datenzugriff haben (wenn es beispielsweise nur wenige Benutzer gibt, die alle die gleichen Daten verwenden), können Sie direkt mit den [Veröffentlichungsressourcen](#publishing-resources-user-help-links) fortfahren und – ausgehend von den Veröffentlichungsschritten – Ihre Veröffentlichungs- und Inhaltsverwaltungspraktiken nach und nach anpassen.
- Wenn Personen Tableau in verschiedenen Bereichen Ihres Unternehmens verwenden oder wenn die Anzahl der Tableau-Benutzer groß ist, empfehlen wir, die [Veröffentlichungsressourcen](#publishing-resources-user-help-links) zu verwenden, um eine Testumgebung zu erstellen und an kleineren Zugriffs- und Auffindbarkeitsproblemen zu arbeiten. Sie können die Praktiken später immer noch anpassen. Dies ist jedoch nicht mehr so einfach umzusetzen, nachdem Sie die Site bereits für eine große Gruppe aktiver Benutzer geöffnet haben.
    
    Beispiele für zusätzliche Faktoren, die Sie berücksichtigen müssen, sind die Autorisierung (Berechtigungen dazu, wer auf was Zugriff hat), Datensicherheits- und Compliance-Anforderungen, die Minimierung des Bedarfs von Benutzern, Sie um Hilfe bitten zu müssen, wenn sie nicht herausfinden können, wo sie ihre Daten veröffentlichen oder finden sollen, usw. Weitere Informationen finden Sie unter [Konfigurieren von Projekten, Gruppen und Berechtigungen für den verwalteten Self-Service](https://help.tableau.com/current/online/de-de/projects_data_gov.htm).

### Zusammenfassung des Veröffentlichungsprozesses

Öffnen Sie in Tableau Desktop die Arbeitsmappe oder Datenverbindung, die Sie nach Tableau Cloud hochladen möchten, und rufen Sie das Menü "Server" auf, um sie zu veröffentlichen.

Während der Veröffentlichungsschritte melden Sie sich bei Tableau Cloud an, indem Sie die Tableau Cloud\-Adresse (https://online.tableau.com) und Ihre Anmeldeinformationen eingeben.

Die Veröffentlichungsschritte erfordern, dass Sie Entscheidungen darüber treffen, wie Sie und andere in Ihrem Unternehmen auf Ihre Datenquelle oder Arbeitsmappe zugreifen. Dabei kann es sich in einigen Fällen um einige Komplexitätsebenen handeln. Es hilft Ihnen, zu verstehen, wie diese Ebenen zusammenpassen. Verwenden Sie die Themen in den folgenden Listen, um den von Ihnen benötigten Grad an Komplexität zu bestimmen und geeignete Veröffentlichungsrichtlinien zu erstellen.

### Veröffentlichungsressourcen

Diese Ressourcen sind Teil der Tableau-Benutzerhilfe und werden in einem neuen Browserfenster geöffnet.

- **Veröffentlichungskonzepte**
    
    [Vorbereiten einer Arbeitsmappenveröffentlichung](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_prepare.htm)
    
    [Veröffentlichen von Datenquellen und Arbeitsmappen](https://help.tableau.com/current/pro/desktop/de-de/publish_overview.htm)
    
    [Bewährte Methoden für veröffentlichte Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources_about.htm)
- **Grundlegende Veröffentlichungsschritte für die informelle Zusammenarbeit**
    
    [Einfache schrittweise Anleitung zum Freigeben einer Arbeitsmappe](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_share.htm)
- Umfassende Planung von Datenquellen und Veröffentlichungsschritte zur Einhaltung von Compliance- und Sicherheitsstandards, zur Schaffung einer verlässlichen Datenquelle und zur Nutzung von Best Practices.
    
    [Planen der Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/datasource_plan.htm "Der verknüpfte Artikel wird auf einer neuen Browserregisterkarte geöffnet.")
    
    [Veröffentlichen einer Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/publish_datasources.htm)
    
    [Veröffentlichen einer Arbeitsmappe](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_howto.htm)

## Tableau Cloud-Speicherlimit

Das Speicherlimit einer Site beträgt für Arbeitsmappen und Extrakte 1 TB. Das Speicherlimit kann nicht konfiguriert werden. Für Unternehmen mit größerem Speicherplatzbedarf kann eine Tableau+- oder Tableau Enterprise-Lizenz eine gute Option sein. Weitere Informationen finden Sie unter [Modelle mit befristeten Lizenzen](https://help.tableau.com/current/online/de-de/license_product_keys.htm).

Zusätzliche technische Spezifikationen für Tableau Cloud finden Sie unter [Technische Spezifikationen](https://www.tableau.com/de-de/products/techspecs#online) auf der Tableau-Website.

## Tableau Cloud-Datenverbindungsunterstützung

Sie können Datenquellen und Arbeitsmappen über Direkt- oder Extraktverbindungen mit Ihrer zugrunde liegenden Datenbank veröffentlichen. Außerdem können Sie Datenquellen mit Mehrfachverbindungen veröffentlichen, die eine oder beide Verbindungsarten verwenden. Die in der Arbeitsmappe oder Datenquelle festgelegten Datenbankverbindungen bestimmen, wie Sie Ihre Daten in Tableau Cloud veröffentlichen und auf dem neuesten Stand halten können.

Wenn Sie mit den Verbindungsarten vertraut sind und eine genauere Liste der Datentypen und deren unterstützten Verbindungen möchten, finden Sie diese unter [Halten Sie Ihre Daten aktuell](https://help.tableau.com/current/online/de-de/to_keep_data_fresh.htm). Lesen Sie andernfalls weiter.

### Connector-Typen, die Direktverbindungen mit Tableau Cloud unterstützen

Wenn Sie Direktverbindungen verwenden, zeigen veröffentlichte Arbeitsmappen und Datenquellen stets die aktuellen Werte in der zugrunde liegenden Datenbank an.

Tableau Cloud unterstützt Live-Verbindungen mit Folgendem:

- Google BigQuery, Amazon Redshift-Daten oder SQL-basierte Daten, die auf einer Cloud-Plattform gehostet wurden; zum Beispiel Amazon RDS, Microsoft SQL Azure oder ähnliche Dienste.
    
    Für direkte Verbindungen mit Clouddaten müssen Sie Tableau Cloud in der Regel der autorisierten Liste Ihres Datenanbieters hinzufügen.
- Lokale relationale Daten wie SQL-Server oder Oracle, wenn Sie Tableau Bridge für die Verbindung verwenden.
    
    Weitere Informationen zu Tableau Bridge finden Sie unter [Verwenden von Tableau Bridge, um Daten auf dem neuesten Stand zu halten](https://help.tableau.com/current/online/de-de/qs_refresh_local_data.htm).

Sie können Datenbankanmeldeinformationen in Direktverbindungen einbetten, sodass alle Benutzer mit Zugriff auf die veröffentlichten Inhalte die zugrunde liegenden Daten sehen können. Alternativ können Sie festlegen, dass Benutzer ihre eigenen Datenbankanmeldeinformationen angeben müssen. In diesem Fall können sie die veröffentlichten Inhalte auf dem Server zwar öffnen, müssen sich aber dennoch in der zugrunde liegenden Datenbank anmelden, um sie anzeigen zu können.

### Connector-Typen, die Extraktverbindungen unterstützen

Für jeden beliebigen Datentyp, mit dem sich Tableau verbinden kann, können Benutzer Extrakte mit eingebetteten Datenbankanmeldeinformationen veröffentlichen und wiederkehrende Aktualisierungszeitpläne einrichten.

Für eine bessere Kontrolle über die Verbindungsdefinition können Sie einen Extrakt in Tableau Desktop erstellen, bevor Sie den Veröffentlichungsvorgang einleiten. Das ist empfehlenswert, wenn Sie eine Probe der Daten veröffentlichen möchten oder die Möglichkeit einrichten möchten, Daten inkrementell zu aktualisieren. Andernfalls erstellt Tableau den Extrakt während der Veröffentlichung, und Sie können nur vollständige Aktualisierungen durchführen.

Nachdem Tableau den Veröffentlichungsschritt abgeschlossen hat, leitet er Sie durch die Schritte zum Einrichten eines Zeitplans für die Aktualisierung Ihrer Daten. Wenn Ihre Tableau-Datenquelle oder -Arbeitsmappe eine Verbindung mit den zugrunde liegenden Daten in der Cloud herstellt, werden die Aktualisierungen direkt von Tableau Cloud aus ausgeführt. Wenn sich die zugrunde liegenden Daten in Ihrem lokalen Netzwerk befinden, verwenden Sie Tableau Bridge.

Weitere Informationen zu Tableau Bridge finden Sie unter [Verwenden von Tableau Bridge, um Daten auf dem neuesten Stand zu halten](https://help.tableau.com/current/online/de-de/qs_refresh_local_data.htm).

## Andere Artikel in diesem Abschnitt