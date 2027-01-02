---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c37eb4b840b0b0a0bb265d17439ca2f442f1831d7a7fee2142f7ee79cc3ed976
title: Überwachen der Site-Aktivität
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/to_adminview_section.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 301ca9ac8360cdc02632519255c4ab0684dfdc85cfeb83ee2c4c7bb077996986
description: Monitor site activity with administrative views and Admin Insights.
---
[Zum Hauptinhalt springen](#main-content)

# Überwachen der Site-Aktivität

Überwachen Sie die Site-Nutzung und -Aktivität mit diesen vordefinierten Verwaltungsansichten und Datenquellen.

- **Verwaltungsansichten:** Eine Auswahl eingebetteter Dashboards, auf die Sie über die Seite „Status“ zugreifen können. Sie zeigen nahezu in Echtzeit Informationen darüber an, was auf Ihrer Site passiert. Hiermit können Sie Site-Aktivitäten einsehen, aber nicht ändern oder abonnieren.

- **Erkenntnisse für Admins:** Die Datenquellen und die Starter-Arbeitsmappe, die in dem Projekt „Erkenntnisse für Admins“ für Ihre Site veröffentlicht sind. Die Daten werden täglich aktualisiert und können zum Erstellen benutzerdefinierter Admin-Dashboards für Ihre Organisation verwendet werden.

Um Ihre Daten auf Sicherheit oder benutzerdefinierte Analysen zu überprüfen, rufen Sie mit diesen zusätzlichen Funktionen Mandanten- und Site-Ereignisprotokolle ab.

- **REST API von Tableau Cloud Manager (TCM):** Die Plattformdatenmethoden rufen Mandanten- und Site-Ereignisprotokolle ab. Benutzer mit einer Cloud-Administratorrolle können mit jedem Client, der API-Aufrufe tätigen kann, auf diese Ereignisse zugreifen. Weitere Informationen dazu finden Sie unter [Plattformdaten](https://help.tableau.com/current/api/cloud-manager/de-de/docs/platform_data.html) in der TCM-REST-API-Referenz.
- **Aktivitätsprotokoll:** Das Aktivitätsprotokoll sendet Site-Ereignisprotokolle zur Analyse an einen Amazon Simple Storage Service (S3)-Bucket. Um Aktivitätsprotokoll verwenden zu können, müssen Sie über ein Amazon Web Services (AWS)-Konto, einen Amazon S3-Bucket zum Empfangen von Daten und einen AWS KMS-Schlüssel (Key Management Service) verfügen. Weitere Information dazu finden Sie unter [Aktivitätsprotokoll](https://help.tableau.com/v0.0/online/de-de/activity_log_overview.htm).

## Andere Artikel in diesem Abschnitt