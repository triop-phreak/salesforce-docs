---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb6c5f086696e38a2bfa2dc85c7b4cae57ceee633185debca464a6956620e88a
title: Überwachen der Site-Aktivität
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_adminview_section.md
canonical_url: https://help.tableau.com/current/online/de-de/to_adminview_section.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b27ce7c489f085d742f897dbbdb1cac0597e925dd1121682bf7e4c21622b7be
description: Monitor site activity with administrative views and Admin Insights.
---
[Zum Hauptinhalt springen](#main-content)

# Überwachen der Site-Aktivität

Überwachen Sie die Site-Nutzung und -Aktivität mit diesen vordefinierten Verwaltungsansichten und Datenquellen.

- **Verwaltungsansichten:** Eine Auswahl eingebetteter Dashboards, auf die Sie über die Seite „Status“ zugreifen können. Sie zeigen nahezu in Echtzeit Informationen darüber an, was auf Ihrer Site passiert. Hiermit können Sie Site-Aktivitäten einsehen, aber nicht ändern oder abonnieren.

- **Erkenntnisse für Admins:** Die Datenquellen und die Starter-Arbeitsmappe, die in dem Projekt „Erkenntnisse für Admins“ für Ihre Site veröffentlicht sind. Die Daten werden täglich aktualisiert und können zum Erstellen benutzerdefinierter Admin-Dashboards für Ihre Organisation verwendet werden.

Um Ihre Daten auf Sicherheit oder benutzerdefinierte Analysen zu überprüfen, rufen Sie mit diesen zusätzlichen Funktionen Mandanten- und Site-Ereignisprotokolle ab.

- **REST API von Tableau Cloud Manager (TCM):** Die Plattformdatenmethoden rufen Mandanten- und Site-Ereignisprotokolle ab. Benutzer mit einer Cloud-Administratorrolle können mit jedem Client, der API-Aufrufe tätigen kann, auf diese Ereignisse zugreifen. Weitere Informationen dazu finden Sie unter [Plattformdaten](https://help.tableau.com/current/api/cloud-manager/de-de/docs/platform_data.html) in der TCM-REST-API-Referenz.
- **Aktivitätsprotokoll:** Das Aktivitätsprotokoll sendet Site-Ereignisprotokolle zur Analyse an einen Amazon Simple Storage Service (S3)-Bucket. Um Aktivitätsprotokoll verwenden zu können, müssen Sie über ein Amazon Web Services (AWS)-Konto, einen Amazon S3-Bucket zum Empfangen von Daten und einen AWS KMS-Schlüssel (Key Management Service) verfügen. Weitere Information dazu finden Sie unter [Aktivitätsprotokoll](https://help.tableau.com/current/online/de-de/activity_log_overview.htm).

## Andere Artikel in diesem Abschnitt