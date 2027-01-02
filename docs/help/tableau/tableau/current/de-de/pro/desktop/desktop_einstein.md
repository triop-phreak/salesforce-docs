---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c042aa195aee2179a5e881308fbdc9e2c1bf718010619bd3cbde2e903f31516d
title: Erstellen von Ansichten und Erkunden von Daten mit Tableau Agent
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/desktop_einstein.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/desktop_einstein.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2bb70cdabb3f2c7b8d21f31fa4d6a6f984da2596e03f06b785dff3ae73791141
description: Build views and explore data using the generative AI Tableau Agent in Tableau Desktop.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Ansichten und Erkunden von Daten mit Tableau Agent

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

_Wird in Tableau Desktop ab Version 2025.1 unterstützt._

Tableau Agent ist ein generatives KI-Feature, das in Tableau Desktop, Tableau Cloud und Tableau Server (ab Version 2025.3) verfügbar ist und Ihnen helfen kann, mithilfe eines Konversationsassistenten Erkenntnisse zu gewinnen.

Mit Tableau Agent können Sie:

- Ihre Daten erkunden.
- Visualisierungen erstellen.
- Berechnungen erstellen und erklären.
- Einstellungen für Tableau Agent in Dashboards konfigurieren.

Stellen Sie eine Verbindung zu einer Arbeitsmappe oder Datenquelle her, und führen Sie mithilfe natürlicher Sprache eine visuelle Analyse durch.Verwenden Sie Tableau Agent und die Tableau-Benutzeroberfläche zusammen, um schneller Erkenntnisse zu gewinnen.Mit Tableau Agent gehört das Starren auf eine leere Arbeitsfläche der Vergangenheit an.

![Tableau Desktop-Arbeitsblatt mit dem Begrüßungsbildschirm von Tableau Agent.](/tableau/current/de-de/pro/desktop/de-de/Img/tab_gai_desktop_welcome.png "Tab")

Tableau Agent kann bei Aufgaben wie diesen helfen:

- **Starten Ihrer Analyse**: Tableau Agent kann auf Grundlage Ihrer Daten analytische Fragen vorschlagen.
- **Erstellen einer Visualisierung**: „Wie viele Actionfilme hat jeder Regisseur produziert?“
- **Wählen Sie den besten Diagrammtyp für eine Analyse**: „Zeige mir die Verteilung der Noten der Schüler“
- **Durchführen einer Zeitreihenanalyse**: „In welchem Monat gab es im Vergleich zum Vormonat den größten Zuwachs bei der Spenderzahl?“
- **Erstellen berechneter Felder**: „Erstellen Sie ein Feld, das die Differenz zwischen den Daten für die Eröffnung und Schließung eines Falls berechnet und auf Wochen aufrundet.“
- **Berechnungen erklären**: „Erläutern Sie die Berechnung der „Tage bis zur tatsächlichen Lieferung““
- **Filtern und Sortieren von Daten**: „Berücksichtige nur Salzwasser und zeige mir die Fische mit den kleinsten Aquarien“

## Tableau Agent in Dashboards

Tableau Agent in Dashboards ermöglicht es Dashboard-Benutzern, eine Zusammenfassung des Dashboards zu erhalten oder Erkenntnisse schnell aufzufinden.Sie können auch vertiefende Fragen zu ihren Daten in natürlicher Sprache stellen.

**Hinweis**: Ab Version 2026.3 können Sie in Tableau Desktop nur Einstellungen für Tableau Agent in Dashboards konfigurieren.Um auf diese Funktion zuzugreifen, müssen Sie mit einer Tableau Cloud-Site mit Tableau Cloud+ oder Tableau+ (oder einer Tableau Cloud-Test-Site) verbunden sein, und Tableau Agent in Dashboards muss aktiviert sein.Tableau Agent in Dashboards ist nicht verfügbar, wenn eine Verbindung zu einer Tableau Server-Site besteht.Um den vollen Funktionsumfang von Tableau Agent in Dashboards zu nutzen, öffnen Sie Ihr Dashboard im Web.Weitere Informationen erhalten Sie unter [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/de-de/dashboard_narratives_overview.htm).

### Konfigurieren von Tableau Agent in Dashboards

Damit Ihre Dashboard-Benutzer auf die Funktionen „Dashboard-Übersicht“, „Dashboard-Erkenntnisse“ und „Dashboard-F&A“ zugreifen können, können Sie jede Funktion aktivieren oder deaktivieren.

**Hinweis**: Sie müssen ihnen außerdem die Berechtigungen „KI-Zugriff“ und „Vollständige Datenabfrage“ erteilen.Indem Sie Ihren Benutzern diese Berechtigungen erteilen, werden alle Funktionen standardmäßig aktiviert und im Dashboard verfügbar gemacht.Ab Version 2026.3.1 können Benutzer Berechtigungen auch direkt in Tableau Agent anfordern.Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#DashboardAgent).

Tableau Agent in Dashboards unterstützt die folgenden Funktionen:

- **Dashboard-F&A**: Ermöglicht es Benutzern, in natürlicher Sprache Fragen nach Dingen und Gründen („Was?“ und „Warum?“) zu stellen.Beispiel: „Welche medizinischen Einrichtungen in Kalifornien, die als Notdienste eingestuft werden, haben eine durchschnittliche Wartezeit von mehr als 90 Minuten?“.„Warum hat „Kunde A“ einen hohen negativen Gewinn?“Diese Funktion ermöglicht es Benutzern, die Daten in dem Dashboard sowie die zugrunde liegende Datenquelle tiefer zu analysieren, sofern ihnen die Berechtigung „Vollständige Datenabfrage“ erteilt wurde.
- **Dashboard-Übersicht**: Scannt die Visualisierungen in einem Dashboard und gibt eine Zusammenfassung zurück, die dem Betrachter verrät, worum es in dem Dashboard geht.Dies hilft ihnen, schnell Kontext zu dem Dashboard zu erhalten und herauszufinden, ob es für sie geeignet ist.
- **Dashboard-Erkenntnisse**: Erstellt eine Zusammenfassung der Erkenntnisse, die auf den Visualisierungen in dem Dashboard basiert.Mit „Dashboard-Erkenntnisse“ können sich Dashboard-Benutzer schnell auf die Erkenntnisse konzentrieren, die am wichtigsten sind, in jeder einzelnen Visualisierung.
    
    ![Der Bereich „Einstellungen konfigurieren“ von Tableau Agent.](/tableau/current/de-de/pro/desktop/de-de/Img/tab_gai_dashboard_config_desktop_264.png)

Als Dashboard-Autor können Sie die Erkenntniseinstellungen auch so anpassen, dass nur Visualisierungen einbezogen werden, die von der Funktion „Dashboard-Erkenntnisse“ berücksichtigt werden sollen.

![Tableau Agent-Bereich „Konfigurationseinstellungen“, in dem die Optionen zum Ein- oder Ausschließen von Visualisierungen angezeigt werden.](/tableau/current/de-de/pro/desktop/de-de/Img/tab_gai_dashboard_config_desktop_included_viz_264.png)

Weitere Informationen finden Sie unter „Erkunden Ihrer Dashboards mit Tableau Agent (Beta)“.

## Tableau Agent und Vertrauen

Tableau Agent (in Tableau Cloud) basiert auf der [Einstein-Vertrauensebene](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust_layer.htm) und übernimmt von ihr alle Sicherheits-, Governance- und Vertrauensfunktionen.Wenn Sie mit Tableau Agent interagieren, werden die an das LLM (Large Language Model) gesendeten Daten und Unterhaltungen nicht in dem LLM gespeichert.Zum Trainieren des Modells werden niemals Kundendaten verwendet.Weitere Informationen zu KI in Tableau, der Einstein-Vertrauensebene, finden Sie unter [KI in Tableau](https://help.tableau.com/current/tableau/de-de/about_tableau_gai.htm).

Tableau Agent in Tableau Server (Version 2025.3 und höher) verwendet nicht die Einstein-Vertrauensebene.Stattdessen stellen Sie eine direkte Verbindung zu Ihrem LLM-Anbieter (Large Language Model) her.Weitere Informationen finden Sie unter [KI in Tableau und Vertrauen](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust.htm) und [Aktivieren von KI in Tableau für Ihre Server Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

## Aspekte bei der Abrechnung für Tableau Agent

**Hinweis**: Ab Oktober 2025 verbraucht KI in Tableau keine Einstein-Request-Credits mehr für die KI-Nutzung.Andere Dienste (wie beispielsweise Data 360-Dienste) können weiterhin andere Arten von Guthaben verbrauchen.Zu Data 360-Guthaben gehören Datendienst- und Flex-Guthaben.Die Art und Anzahl der verbrauchten Guthaben variiert je nach dem Guthabenmodell, das Sie für Ihre Salesforce-Organisation ausgewählt haben.Weitere Informationen finden Sie unter [Einstein Request & Flex Credit Rate Card Updates FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) (Häufig gestellte Fragen zu Einstein Request und Neuigkeiten bei flexiblen Guthabenkarten) sowie unter [Überlegungen zur Abrechnung für Audit und Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) im Salesforce Help Center.

Wenn Sie bei einer Verbindung mit Tableau Cloud generative KI-Features verwenden, können dadurch Data 360-Guthaben verbraucht werden, falls Sie das Feature für Einstein-Datenerfassung und -speicherung („Audit-Trail“) im Rahmen Ihrer Einrichtung für KI in Tableau verwenden.Weitere Informationen finden Sie unter [Nutzung von KI in Tableau](https://help.tableau.com/current/tableau/de-de/tableau_gai_usage.htm).

Wenn Sie generative KI-Features verwenden, während Sie mit Tableau Server verbunden sind, werden Sie mit dem LLM-Anbieter Ihrer eigenen Organisation verbunden.Anfragen durchlaufen nicht die Einstein-Vertrauensebene, und es fallen keine damit verbundenen Kosten an.Ihre Nutzung wird direkt in Rechnung gestellt, gemäß Ihrer Vereinbarung mit Ihrem jeweiligen LLM-Anbieter.Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

## Erste Schritte mit Tableau Agent

Sie können Tableau Agent öffnen, indem Sie auf das Agent-Symbol ![Tableau Agent-Symbol](/tableau/current/de-de/pro/desktop/de-de/Img/tab_gai_desktop_agent_icon.png) klicken, das in der Symbolleiste neben Zeig es mir! oder in der oberen Leiste im Berechnungs-Editor angezeigt wird.

Das Symbol wird nur angezeigt bzw. ist nur aktiv, wenn die folgenden Bedingungen erfüllt sind:

- **Tableau Cloud**: Sie verfügen über eine aktive Internetverbindung und sind in einer Tableau Cloud-Site mit Tableau Cloud+ oder Tableau+ und aktiviertem Feature „KI in Tableau“ [angemeldet](https://help.tableau.com/current/pro/desktop/de-de/sign_in_server.htm#tableau-cloud).Außerdem müssen Sie auch über Berechtigungen für den Zugriff auf Tableau Agent verfügen.Weitere Informationen finden Sie unter [Aktivieren von KI in Tableau für Ihre Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm).
    
    - Wenn Sie nicht über eine Tableau Cloud-Site mit Tableau Cloud+ oder Tableau+ verfügen, aber Tableau Agent-Features ausprobieren möchten, können Sie sich für eine kostenlose Testversion von Tableau Cloud anmelden, die auch Tableau Agent-Features beinhaltet.Um Ihre Testversion zu starten, füllen Sie dieses [Formular](https://www.tableau.com/de-de/products/trial) aus, oder wenden Sie sich an Ihren Kundenbetreuer.
- **Tableau Server** (Version 2025.3 und höher) Sie sich bei einer Tableau Server-Site angemeldet, KI in Tableau ist konfiguriert und für die Webdokumenterstellung aktiviert.Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).
- Sie befinden sich auf einer Arbeitsblattregisterkarte und sind mit einer Datenquelle verbunden.
- Tableau Agent ist für Storys nicht verfügbar.Ab Version 2026.3 können Sie, wenn Sie eine Verbindung zu Tableau Cloud herstellen, Einstellungen für Tableau Agent in Dashboards konfigurieren, es sind jedoch keine anderen Funktionen verfügbar.Tableau Agent in Dashboards ist nicht verfügbar, wenn eine Verbindung zu einer Tableau Server-Site besteht.Weitere Informationen erhalten Sie unter [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/de-de/dashboard_narratives_overview.htm).

Für den Einsatz mit Datenextrakten oder dateibasierten Daten wird Tableau Agent empfohlen, um die Leistung zu verbessern.Tableau Agent für die Visualisierungserstellung funktioniert auch mit Live-Verbindungen oder hochgeladenen Dateien mit den Dateitypen .hyper, .csv, .txt und .xlsx.Cubes werden derzeit nicht unterstützt.

Mehr darüber, was Tableau Agent kann und wie Sie optimale Ergebnisse erzielen, erfahren Sie in [Untersuchen Ihrer Daten mit Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein.htm) und [Häufig gestellte Fragen zu Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein_faq.htm).