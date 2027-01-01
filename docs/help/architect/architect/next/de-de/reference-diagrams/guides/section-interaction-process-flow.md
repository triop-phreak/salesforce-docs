---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: bd6a6b68fb4da5d46db8c885c6f6b3970a4f1a109a42eccbe0c8d236caaf216b
title: Interaktionsprozess-Flow
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/section-interaction-process-flow.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 98e52e352775cb0c667832e7c18ecaf742ee398d7da986bfe1a32fb631130f14
products:
  - Referenzdiagramme
  - Architect Site Content Repo
---
# Interaktionsprozess-Flow

Flussdiagramme für Interaktionsprozesse veranschaulichen die Abfolge von Interaktionen, Datenflüssen und Prozessschritten zwischen Systemkomponenten, Services und Benutzern. Anhand dieser Diagramme können Architekten und Entwickler nachvollziehen, wie verschiedene Teile eines Systems kommunizieren, wie sich Ereignisse durch die Architektur ausbreiten und wie asynchrone und synchrone Prozesse orchestriert werden. Sie bieten eine wichtige Dokumentation zum Verständnis des Systemverhaltens, zum Identifizieren von Engpässen und zum Optimieren von Prozess-Flows.

Dieser Abschnitt enthält 6 Referenzdiagramme zum Interaktionsprozess-Flow:

| Diagrammname                                                                                                                        | Beschreibung                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Asynchrone Verarbeitung über Plattformereignisse](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/asynchronous-processing-via-platform-events) | Zeigt, wie die asynchrone Verarbeitung mit Plattformereignissen funktioniert. Die im Bus veröffentlichten Ereignisse werden von Abonnenten zur Verarbeitung verwendet.                              |
| [Anspruchsprüfung](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/claim-check)                                                                 | Zeigt ein Ereignis an, das veröffentlicht wird, wenn ein Datensatz geändert wird. Der Nachrichtentext des Ereignisses wird in einer Datenbank gespeichert und nur ein Verweis wird über den Nachrichten-Bus weitergeleitet. |
| [Kundenpersonalisierungs-Flow](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/customer-personalization-flow)                             | Zeigt zeitbasierte Interaktionen an, die am durchgängigen Informationsfluss von Kundeninteraktionen über Personalisierungsmodule bis hin zu Bereitstellungssystemen beteiligt sind.             |
| [Externe Integrationen über Http](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/external-integrations-via-http)                           | Ein Beispieldiagramm der Lösungsarchitektur aus dem Decision Guide für die Erstellung von Formularen, das externe Integrationen mithilfe von HTTP-Protokollen anzeigt.                                   |
| [Treueverwaltungsprozess für die Hospitality](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/hospitality-loyalty-management-process)           | Zeigt zeitbasierte Interaktionen von Systemen in einem Treueverwaltungsprozess für das Gastgewerbe an.                                                                                    |
| [Queuing](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/queuing)                                                                         | Zeigt ein Beispiel für das Warteschlangenmuster an, das zeigt, dass ein Ereignis veröffentlicht und in eine Warteschlange geschrieben wird, wobei Abonnenten Ereignisse in der Reihenfolge verarbeiten.                       |
