---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: cd7bad61bab8ec689c5f9df9bde1abee55a631f6fab0c5c7fe29e36a37018b91
title: Interaktionsprozess-Flow
collection: architect
version: current
locale: de-de
portal_url: https://docs.salesforce.com/architect/current/de-de/reference-diagrams/guides/section-interaction-process-flow.md
canonical_url: https://architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/section-interaction-process-flow.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: 8cba24b40f359d97844d312bff1aba937e7d5a5bbc3388936dd9dfa7e2bbae15
products:
  - Referenzdiagramme
  - Architect Site Content Repo
---
# Interaktionsprozess-Flow

Flussdiagramme für Interaktionsprozesse veranschaulichen die Abfolge von Interaktionen, Datenflüssen und Prozessschritten zwischen Systemkomponenten, Services und Benutzern. Anhand dieser Diagramme können Architekten und Entwickler nachvollziehen, wie verschiedene Teile eines Systems kommunizieren, wie sich Ereignisse durch die Architektur ausbreiten und wie asynchrone und synchrone Prozesse orchestriert werden. Sie bieten eine wichtige Dokumentation zum Verständnis des Systemverhaltens, zum Identifizieren von Engpässen und zum Optimieren von Prozess-Flows.

Dieser Abschnitt enthält 6 Referenzdiagramme zum Interaktionsprozess-Flow:

| Diagrammname                                                                                                                        | Beschreibung                                                                                                                                                              |
| ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| [Asynchrone Verarbeitung über Plattformereignisse](https://architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/asynchronous-processing-via-platform-events) | Zeigt, wie die asynchrone Verarbeitung mit Plattformereignissen funktioniert. Die im Bus veröffentlichten Ereignisse werden von Abonnenten zur Verarbeitung verwendet.                              |
| [Anspruchsprüfung](https://architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/claim-check)                                                                 | Zeigt ein Ereignis an, das veröffentlicht wird, wenn ein Datensatz geändert wird. Der Nachrichtentext des Ereignisses wird in einer Datenbank gespeichert und nur ein Verweis wird über den Nachrichten-Bus weitergeleitet. |
| [Kundenpersonalisierungs-Flow](https://architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/customer-personalization-flow)                             | Zeigt zeitbasierte Interaktionen an, die am durchgängigen Informationsfluss von Kundeninteraktionen über Personalisierungsmodule bis hin zu Bereitstellungssystemen beteiligt sind.             |
| [Externe Integrationen über Http](https://architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/external-integrations-via-http)                           | Ein Beispieldiagramm der Lösungsarchitektur aus dem Decision Guide für die Erstellung von Formularen, das externe Integrationen mithilfe von HTTP-Protokollen anzeigt.                                   |
| [Treueverwaltungsprozess für die Hospitality](https://architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/hospitality-loyalty-management-process)           | Zeigt zeitbasierte Interaktionen von Systemen in einem Treueverwaltungsprozess für das Gastgewerbe an.                                                                                    |
| [Queuing](https://architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/queuing)                                                                         | Zeigt ein Beispiel für das Warteschlangenmuster an, das zeigt, dass ein Ereignis veröffentlicht und in eine Warteschlange geschrieben wird, wobei Abonnenten Ereignisse in der Reihenfolge verarbeiten.                       |
