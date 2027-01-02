---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9dcce3304ab87e1bdac4df52d6562709da8943721043e6ba5cbb0f8208ccfeb
title: Erste Schritte in Tableau Cloud+
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/de-de/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7cacb6016a36904b6cf7b09402d530d5f73f84376db98a0a6d630eea15b7e76
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Erste Schritte mit Tableau Cloud+ Edition

Tableau Cloud+ Edition ist für Tableau Cloud verfügbar. Sie bietet umfassende KI-Funktionen für die KI-gestützte Self-Service-Analyse. Enthalten sind außerdem Premiumfunktionen, die auf größere oder komplexere Bereitstellungen zugeschnitten sind, wie z. B. Premium-KI-Funktionalität mit Tableau Agent, ein Limit von 50 Websites, Versionsvorschau und Premier Success für Tableau Cloud.

Tableau Cloud+ Edition enthält einige Funktionen, die konfiguriert werden müssen. In diesem Artikel finden Sie eine Beschreibung dazu. Einige Funktionen sind auf Tableau Cloud+ beschränkt, andere werden auch von anderen Editionen von Tableau Cloud genutzt. Für einige ist eine Konfiguration in Salesforce erforderlich.

Die ersten Schritte hängen davon ab, welcher Typ von Kunde Sie sind:

- Tableau-Neukunden
    
    Als Tableau Cloud-Neukunde sollten Sie sich zunächst mit Tableau Cloud vertraut machen, bevor Sie die einzigartigen Funktionen von Tableau Cloud+ Edition erkunden. Lesen Sie als Einstieg [Erste Schritte](https://help.tableau.com/current/online/de-de/to_get_started.htm) und [Über Tableau Cloud+ Edition](https://help.tableau.com/current/online/de-de/to_tab_cloud_plus_features.htm), und folgen Sie dann den weiter unten aufgeführten Konfigurationsanweisungen.
- Tableau Cloud-Bestandskunden
    
    Für Tableau Cloud-Bestandskunden, die ein Upgrade auf Tableau Cloud+ durchführen, gibt es in Bezug auf „Migration“ nicht viel zu tun. Ihre vorhandenen Sites bleiben erhalten (sie müssen nicht „migriert“ werden), aber für einige spezielle Tableau Cloud+-Funktionen sind bestimmte Konfigurationsmaßnahmen erforderlich.

## Konfigurieren von Tableau Cloud und Salesforce für Funktionen von Tableau Cloud+

Die folgenden Tableau Cloud+-Funktionen müssen konfiguriert werden, bevor Sie sie verwenden können:

- **Tableau Pulse**: [Einrichten Ihrer Site für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm) (**Hinweis:** Vergessen Sie nicht, die Tableau Pulse-Zusammenfassungen von kritischen Kennzahlen zu aktivieren. Dies wird in diesem Artikel beschrieben: [KI in Tableau für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm#tableau-ai).)
- **Tableau Agent** in Prep, in Catalog und in der Webdokumenterstellung: [Aktivieren von KI für Ihre Tableau Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm), um Tableau Agent zu aktivieren.
    
    Dies erfordert die Konfiguration auf jeder Tableau Cloud-Site _und_ in einer Salesforce-Organisation, in der die generative Einstein-KI konfiguriert ist. Außerdem ist eine Data 360-Instanz erforderlich.
    
    - Tableau Cloud+-Kunden, die noch keine Data 360-Instanz haben, wird eine solche zur Verfügung gestellt.
    - Kunden, die nicht über eine Salesforce-Organisation auf Enterprise Edition-Ebene oder höher verfügen, wird eine im Rahmen der Tableau Cloud+-Lizenz bereitgestellt.
- **Data 360** Konfigurieren Sie Data 360, indem Sie einen Administratorbenutzer einrichten und Data 360 aktivieren: [Schritt 2: Einrichten eines Data Cloud-Architekt-Benutzers](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#setup_dc_permissions).

Die folgenden Funktionen sind nicht nur in Tableau Cloud+ verfügbar, sondern stellen zusätzliche wichtige Funktionalität in Ihrer Tableau Cloud-Instanz bereit:

- **Datenmanagement**: [Über Datenmanagement](https://help.tableau.com/current/online/de-de/dm_overview.htm) (wird mit einem Ressourcenblock geliefert. Weitere Informationen finden Sie unter [Ressourcenblöcke](https://help.tableau.com/current/online/de-de/to_resource_blocks.htm).
- **Advanced Management**: [Über Tableau Advanced Management in Tableau Cloud](https://help.tableau.com/current/online/de-de/itm_intro.htm)
- **Tableau Cloud Manager**: Verwalten Sie mehrere Tableau Cloud-Sites mit TCM. Tableau Cloud+-Kunden erhalten bis zu 50 Sites. Einzelheiten zur Verwendung von TCM finden Sie unter [Verwenden von Tableau Cloud Manager](https://help.tableau.com/current/online/de-de/cloud_manager_intro.htm).
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): Ziehen Sie mit fachkundiger Beratung und beschleunigtem Support einen maximalen Nutzen aus Tableau.
- [eLearning](https://www.tableau.com/de-de/learn/training/elearning): Lernen Sie Tableau mithilfe von Online-Kursen in Ihrem eigenen Tempo kennen.