---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce621e8e489b878e95f13b5c0f1acaeca928149b70bab6e328af27df9b4c45e2
title: Erste Schritte mit Tableau+ Bundle
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/de-de/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1f373cf278e257479043e97078f905528d489e321d1a65d0cd0e8c2aad49efb
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Erste Schritte mit Tableau+ Bundle

Tableau+ Bundle ist ein umfangreiches Paket für die unternehmensweite Einführung von Self-Service- und agentenbasierter Analytik in Tableau Cloud und Tableau Next. Es umfasst Premiumfunktionen für größere oder komplexere Bereitstellungen, wie z. B. eine Versionsvorschau, sowie ein Limit von 50 Sites, Premium-KI-Funktionen wie Tableau Agent und Premier Success für Tableau Cloud. Mit Tableau+ Bundle erhalten Kunden außerdem Zugriff auf die weltweit erste Plattform für agentische Analysen, Tableau Next

Tableau+ Bundle enthält einige Funktionen, die konfiguriert werden müssen. In diesem Artikel wird beschrieben, welche Schritte Sie dafür ausführen müssen. Einige Funktionen sind nur in Tableau+ Bundle verfügbar, während andere auch in anderen Editionen von Tableau Cloud enthalten sind. Für einige ist eine Konfiguration in Salesforce erforderlich.

Die ersten Schritte hängen davon ab, welcher Typ von Kunde Sie sind:

- Tableau-Neukunden
    
    Als Tableau Cloud-Neukunde sollten Sie sich zunächst mit Tableau Cloud vertraut machen, bevor Sie die speziellen Funktionen von Tableau+ Bundle erkunden. Lesen Sie als Einstieg [Erste Schritte](https://help.tableau.com/current/online/de-de/to_get_started.htm) und [Über Tableau+ Bundle](https://help.tableau.com/current/online/de-de/to_tab_plus_features.htm), und folgen Sie dann den weiter unten aufgeführten Konfigurationsanweisungen.
- Tableau Cloud-Bestandskunden
    
    Für Tableau Cloud-Bestandskunden, die ein Upgrade auf Tableau+ Bundle durchführen, gibt es in Bezug auf „Migration“ nicht viel zu tun. Ihre vorhandenen Sites bleiben erhalten (sie müssen nicht „migriert“ werden), aber für einige spezielle Tableau+ Bundle-Funktionen sind bestimmte Konfigurationsmaßnahmen erforderlich.

## Konfigurieren von Tableau Cloud und Salesforce für Tableau+ Bundle-Funktionen

Die folgenden Tableau+ Bundle-Funktionen müssen konfiguriert werden, bevor Sie sie verwenden können:

- **Tableau Pulse**: [Einrichten Ihrer Site für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm) (**Hinweis:** Vergessen Sie nicht, die Tableau Pulse-Zusammenfassungen von kritischen Kennzahlen zu aktivieren. Dies wird in diesem Artikel beschrieben: [KI in Tableau für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-ai).)
- **Tableau Agent** in Prep, Catalog und Webdokumenterstellung: [Aktivieren von KI für Ihre Tableau Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm), um Tableau Agent zu aktivieren.
    
    Dies erfordert die Konfiguration auf jeder Tableau Cloud-Site _und_ in einer Salesforce-Organisation, in der die generative Einstein-KI konfiguriert ist. Außerdem ist eine Data 360-Instanz erforderlich.
    
    - Tableau+ Bundle-Kunden, die noch keine Data 360-Instanz haben, wird eine solche zur Verfügung gestellt.
    - Kunden, die nicht über eine Salesforce-Organisation auf Enterprise Edition-Ebene oder höher verfügen, wird eine im Rahmen von Tableau+ Bundle bereitgestellt.
- **Data 360** Konfigurieren Sie Data 360, indem Sie einen Administratorbenutzer einrichten und Data 360 aktivieren: [Schritt 2: Einrichten eines Data Cloud-Architekt-Benutzers](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#setup_dc_permissions).

Die folgenden Funktionen sind nicht nur Tableau+ Bundle vorbehalten, sondern stellen zusätzliche wichtige Funktionen in Ihrer Tableau Cloud-Instanz bereit:

- **Datenmanagement**: [Über Datenmanagement](https://help.tableau.com/current/online/de-de/dm_overview.htm) (wird mit einem Ressourcenblock geliefert. Weitere Informationen finden Sie unter [Ressourcenblöcke](https://help.tableau.com/current/online/de-de/to_resource_blocks.htm).
- **Advanced Management**: [Über Tableau Advanced Management in Tableau Cloud](https://help.tableau.com/current/online/de-de/itm_intro.htm)
- **Tableau Cloud Manager (TCM)**: Verwalten Sie mehrere Tableau Cloud-Sites mit TCM. Tableau+ Bundle-Kunden erhalten bis zu 50 Sites. Einzelheiten zur Verwendung von TCM finden Sie unter [Verwenden von Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_intro.htm).
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): Ziehen Sie mit fachkundiger Beratung und beschleunigtem Support einen maximalen Nutzen aus Tableau.
- [eLearning](https://www.tableau.com/de-de/learn/training/elearning): Lernen Sie Tableau mithilfe von Online-Kursen in Ihrem eigenen Tempo kennen.