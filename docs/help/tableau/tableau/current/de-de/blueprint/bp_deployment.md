---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 01482b2a943e07e21eb012834294ad702565f8498e231885dd858d7a6cde17e0
title: Tableau-Bereitstellung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/de-de/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9fea2c5ee173642890a1b5fc38d2c56ec1b9706b2adc61ca73e04d241ab7972
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[Zum Hauptinhalt springen](#main-content)

# Tableau-Bereitstellung

> [!TIP]
> 
> Dieser Inhalt ist Teil von Tableau Blueprint – einem Framework, mit dem Sie genauer unter die Lupe nehmen können, wie Ihr Unternehmen Daten nutzt, um mehr Nutzen daraus zu ziehen. Starten Sie zunächst mit unserer [Einschätzung](https://www.tableau.com/de-de/learn/webinars/tableaus-blueprint-self-assessment).

Die Priorisierung von Daten und Analytics könnte zu keinem besseren Zeitpunkt stattfinden. Jedes Unternehmen beliebiger Größe erfasst bereits Daten und analysiert vermutlich einen Teil davon, um geschäftliche Probleme zu lösen, Wettbewerbsvorteile zu schaffen und die Unternehmenstransformation voranzutreiben. Durch das explosionsartige Wachstum von Unternehmensdaten, durch Datenbanktechnologien und den großen Bedarf an analytischen Fertigkeiten liegt der Schwerpunkt der effektivsten IT-Unternehmen von heute auf der Einrichtung von Selfservice-Systemen. Dazu wird Tableau großem Umfang bereitgestellt und angewendet. Gleichzeitig werden unterschiedliche Datenquellen für Geschäftsanwender und Experten zur Erstellung sowie zur Nutzung von Inhalten organisiert, orchestriert und vereinheitlicht.

Für Tableau steht die flexible Einbindung in Ihre Unternehmensarchitektur im Vordergrund und nicht deren Anpassung. Tableau Server und Tableau Cloud nutzen die vorhandene Technologie, in die Sie bereits investiert haben, und werden in Ihre IT-Infrastruktur als moderne Selfservice-Analytics-Plattform für Ihre Benutzer eingebunden. Mit den Optionen für eine lokale, eine Cloud- oder eine gehostete Bereitstellung finden Sie immer genau die Version von Tableau, die Ihren Anforderungen entspricht. Im Folgenden ist ein Vergleich der drei Bereitstellungstypen aufgeführt:

<table style="width: 100%;"><colgroup><col><col><col></colgroup><thead><tr><td>Typ</td><td>Vorteile</td><td>Nachteile</td></tr></thead><tbody><tr><td>Tableau Server&nbsp;– lokal</td><td><p>Komplette Kontrolle von Hardware und Software</p><p>Infrastruktur und Daten befinden sich hinter Ihrer Firewall</p></td><td><p>Zugeordnete Administratoren für die Verwaltung von Hardware und Software erforderlich</p><p>Zusätzliche Infrastruktur für den Zugriff außerhalb des Netzwerks erforderlich (mobil, extern)</p></td></tr><tr><td>Tableau Server&nbsp;– öffentliche Cloud (IaaS)</td><td><p>Komplette Kontrolle der Software auf verwalteter Hardware</p><p>Infrastruktur und Daten werden an einer Stelle zusammengeführt (für Migration zur Cloud)</p><p>Flexible Erweiterung und Reduzierung der Hardware nach Bedarf</p></td><td><p>Zugeordnete Administratoren für die Verwaltung der Software erforderlich</p><p>Zusätzliche Infrastruktur für den Zugriff außerhalb des Netzwerks erforderlich (mobil, extern)</p></td></tr><tr><td>Tableau Cloud (SaaS)</td><td><p>Komplett gehostete Lösung (Hardware- und Software-Upgrades)</p><p>Schnelle Bereitstellung</p><p>Einfacher Zugriff für externe Personen</p></td><td><p>Einzel-Site in mandantenfähiger Umgebung</p><p>Cubes werden nicht unterstützt</p><p>Kein Zugriff über ein Gastkonto</p></td></tr></tbody></table>

In der Erkundungsphase hat die IT-Abteilung die [Tableau-Umfrage zur Unternehmensarchitektur](https://help.tableau.com/current/blueprint/de-de/bp_enterprise_architecture.htm) für den entsprechenden Bereitstellungstyp durchgeführt und Informationen im Rahmen der [Tableau-Daten und -Analytics – Umfrage](https://help.tableau.com/current/blueprint/de-de/bp_data_analytics_survey.htm) aus den Abteilungen und Teams in Ihrem Unternehmen erfasst. Mit der Umfrage zur Unternehmensarchitektur können Sie die Unternehmensstandards und -prozesse für die Technologie und die Plattformen ermitteln, in die Tableau eingebunden werden soll.

Je nach den Rollen und Verantwortlichkeiten Ihres Unternehmens sollte Tableau Server von einem Systemadministrator und von einem dafür vorgesehenen Tableau Server-Administrator in Zusammenarbeit mit den geeigneten IT-Stellen installiert werden. Tableau Cloud binden Sie in Ihre vorhandene Technologie ein und konfigurieren die Site-Einstellungen. Mit der von Abteilungsteams durchgeführten Daten- und Analytics-Umfrage werden Datenanwendungsfälle, die Zielgruppe sowie die Benutzer ermittelt und priorisiert. Die in den beiden Umfragen erfassten Informationen bilden dann die Grundlage für die Planung der Bereitstellungsstrategie. Dazu gehören u. a. die Festlegung des Volumens sowie die Installation und Konfiguration von Tableau Server oder die Einbindung und Konfiguration von Tableau Cloud. Zusätzlich zur Installation von Tableau Server oder zur Konfiguration von Tableau Cloud müssen Administratoren auch die Clientsoftwareinstallation von Tableau Prep Builder, Tableau Desktop, Tableau Mobile und Tableau Bridge für Tableau Cloud planen, wenn erforderlich.

Dieses Dokument behandelt die Best Practices für die Systemintegration und die Bereitstellung. Es bietet eine Unterstützung für die Festlegung Ihrer Bereitstellungsstrategie. Wir empfehlen Ihnen, sich vor der Installation von Tableau Server über die Planung ([Windows](https://help.tableau.com/current/server/de-de/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/plan.htm)) und über die grundlegenden Konfiguration ([Windows](https://help.tableau.com/current/server/de-de/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/server_baseline_config.htm)) zu informieren. Eine komplette Dokumentation finden Sie unter „Erste Schritte mit Tableau Server“ ([Windows](https://help.tableau.com/current/server/de-de/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/de-de/get_started_server.htm)). IT-Administratoren in Unternehmen sollten sich auch den [Bereitstellungshandbuch zu Tableau Server Enterprise](https://help.tableau.com/current/guides/enterprise-deployment/de-de/edg_intro.htm) ansehen, der präskriptive Implementierungsanleitungen für Unternehmensszenarien im Kontext einer Referenzarchitektur enthält. Die Referenzarchitektur spiegelt den Branchenstandard für Unternehmensanwendungen wider. Wir haben die Referenzarchitektur getestet, um die Einhaltung von Sicherheits-, Skalierungs- und Leistungs-Benchmarks zu überprüfen, die den Best Practices der Branche entsprechen.

Informationen zur Site-Konfiguration und -Verwaltung von Tableau Cloud finden Sie unter [Rolle und Aufgaben des Site-Administrators](https://help.tableau.com/current/online/de-de/to_site_startup.htm).

## Andere Artikel in diesem Abschnitt