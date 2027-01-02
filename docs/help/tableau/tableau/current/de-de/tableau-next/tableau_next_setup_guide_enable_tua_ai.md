---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3828383ee047b9d88497b4f59b7a7dc74b69cbec77dee48315c7729dfb08ed74
title: "Schritt 4: Aktivieren von Tableau Next KI-Features"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f22ec5f9222ad513cd797c30b902f05a73a86b090774d5a0fc93990e08f1edca
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 4: Aktivieren von Tableau Next KI-Features

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

**Wer führt diesen Schritt aus?** Tableau Next Admin, Slack-Admin

**Informationen zu diesem Schritt:** Auch wenn diese Features optional sind, stellen Sie einen integralen Bestandteil von Tableau Next dar.

## Einrichten von Agentforce für Analytics

**Warum:** Agentforce for Analytics enthält viele nützliche Funktionen. Data Pro hilft Ihnen, berechnete Felder in Tableau Next zu erstellen und zu verfeinern. Die Kuratierung semantischer Modelle hilft Ihnen, Beziehungsvorschläge abzurufen und Beziehungen in Tableau Semantics zu erstellen. Concierge: Mit Analytics Q&A (Fragen und Antworten zu Analysen) können Sie Fragen stellen, um Ihre Daten im Agentforce-Bereich (auf einer Metrik-Detailseite oder in einer Dashboard-Ansicht) zu erkunden. Eine ausführlichere Übersicht über Agentforce für Analytics und die Einrichtung finden Sie unter [Agentforce für Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm) in der Tableau Next\-Hilfe.

Dieser Schritt besteht aus vier Teilen.

So geht‘s

### Aktivieren von Agentforce für Analytics

1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ den Suchbegriff `Tableau Next` ein, und wählen Sie Tableau Next Features aus.
2. Aktivieren Sie Agentforce für Analytics.
3. Aktivieren der Agent-Funktionen:
    
    1. Concierge: Fragen und Antworten zu Analysen: Enthält den Subagenten „Datenanalyse“
    2. Data Pro – Semantische Modellerstellung: Enthält den Subagenten „Data Pro – Vorberereitung und Modellierung“
    3. Inspector: Proaktive Warnungen: Enthält den Subagenten „Datenwarnungsmanagement“

### Erstellen eines Agents mit der Analyse- und Visualisierungsvorlage

Der Tableau Next\-Administrator muss diesen Agenten nur einmal erstellen.

1. Fügen Sie den Berechtigungssatz dem Tableau Next\-Administratorbenutzer hinzu.
    
    1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ die Zeichenfolge Benutzer ein und wählen Sie dies aus.
    2. Wählen Sie einen Benutzer aus und klicken Sie auf Berechtigungssatz-Zuweisungen.
    3. Klicken Sie auf Zuweisungen bearbeiten.
    4. Wählen Sie einen Tableau Next\-Berechtigungssatz für diesen Benutzer aus. Informationen zu Tableau Next\-Berechtigungssätzen finden Sie unter [Zuweisen von Data 360- und Tableau Next-Berechtigungssätzen zu Benutzern](https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_configure_data_cloud.htm#Assign).
    5. Wählen Sie den Berechtigungssatz Data Cloud-Architekt aus und klicken Sie auf Hinzufügen.
    6. Wählen Sie den Berechtigungssatz Tableau Next\-Admin aus, und klicken Sie auf Hinzufügen.
    7. Speichern Sie Ihre Arbeit.
2. Erstellen Sie einen Analyse- und Visualisierungs-Agenten und fügen Sie Subagenten für Datenanalyse und Kuratierung semantischer Modelle hinzu.
    
    1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ den Text „Agent“ ein und wählen Sie Agentforce-Agentsaus.
    2. Klicken Sie auf Neuer Agent.
    3. Wählen Sie Aus Vorlage erstellen aus, wählen Sie die Vorlage Analytics und Visualisierung aus und klicken Sie dann auf Weiter.
    4. Überprüfen Sie die Subagenten und Aktionen des Agenten, die in Ihrer Vorlage enthalten sind.
    5. Hinzufügen von Subagenten:
        
        1. Datenanalyse: Enthält die Aktion „Daten analysieren“
        2. Data Pro – Vorbereitung und Modellierung: Enthält die Aktionen „Berechnetes Feld erstellen“ und „Semantisches Datenmodell erstellen“
        3. Verwalten von Datenbenachrichtigung: Enthält die Aktion „Datenbenachrichtigung erstellen“
        
        Die von Ihnen hinzugefügten Subagenten werden Ihrem Agenten zugewiesen und sind im Bereich „Subagenten“ (Subagents) in Agentforce Builder sichtbar.
    6. Klicken Sie auf Weiter.
    7. Definieren Sie die Einstellungen Ihres Agents, z. B. [Systemnachrichten](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm) und [Spracheinstellungen](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm). Diese Einstellungen bestimmen, wie sich Agents in Konversationen verhalten und präsentieren.
    8. Wählen Sie eine Datenquelle aus, um die Antworten Ihres Agents mit der Aktion Fragen mit Wissen beantworten zu verankern, und klicken Sie dann auf Erstellen. Weitere Informationen finden Sie unter [Zuweisen einer Datenbibliothek zu Ihrem Agent](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm).
    9. Testen Sie Ihren Agent in Agentforce Builder, um sicherzustellen, dass Ihr Agent wie erwartet funktioniert und [Ihren Sicherheitsstandards entspricht](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm).
    10. Wenn Sie bereit sind, [aktivieren Sie Ihren Agent](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm).
3. Erstellen Sie einen neuen Berechtigungssatz oder ein neues Profil für den Agent-Zugriff.
    
    Sie können Berechtigungssätze oder Profile erstellen, um zu steuern, welche Benutzer auf Ihren neuen Analyse- und Visualisierungs-Agent zugreifen können. Wenn Sie bereits über einen Berechtigungssatz verfügen, der für den Analyse- und Visualisierungs-Agent funktioniert, müssen Sie keinen neuen erstellen.
    
    Um einen neuen Plan zu erstellen:
    
    1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ den Text Berechtigungssätze ein und wählen Sie ihn aus.
    2. Klicken Sie auf Neu.
    3. Geben Sie Ihre Berechtigungssatzinformationen ein.
    4. Fügen Sie dem Berechtigungssatz die erforderlichen Berechtigungen und Einstellungen hinzu. Weitere Informationen finden Sie unter [Erstellen von Berechtigungssätzen](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm) und [Konfigurieren von Berechtigungen und Zugriff in Berechtigungssätze](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm) in der Salesforce-Hilfe.
4. Erteilen Sie dem Agent Zugriff.
    
    1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ den Text `Agents` ein und wählen Sie dann Agentforce-Agentsaus.
    2. Klicken Sie auf der Seite Agentforce Agents Setup auf den Namen Ihres Agents, um die Detailseite zu öffnen.
    3. Wählen Sie auf der Seite „Agent-Details“ die Registerkarte Agent-Zugriff aus.
    4. Die Registerkarte „Agent-Zugriff“ wird nur für Agentforce-Mitarbeiter-Agents angezeigt.
    5. Klicken Sie in Berechtigungssätze mit Agent-Zugriffauf Hinzufügen.
    6. Suchen Sie nach dem Berechtigungssatz, den Sie im vorherigen Schritt erstellt haben.
    7. Klicken Sie auf Hinzufügen.

Der Agent wird den ausgewählten Berechtigungssätzen zugewiesen. Sie können den aktualisierten Zugriff jetzt auf der Registerkarte „Agent-Zugriff“ anzeigen.

Weitere Informationen finden Sie unter [Verwalten des Zugriffs von Mitarbeiter-Agents](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm). Eine vollständige Liste der Agentenfunktionen, einschließlich optionaler Funktionen auf Semantikebene, finden Sie im Abschnitt „Aktivieren von Agentforce für Analytics“ unter [Einrichten von Agentforce für Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm).

Wenn diese Schritte abgeschlossen sind, können Benutzer einen Agenten auswählen und den neuen Agenten aus Agentforce in Tableau Next auswählen.

![Das Dropdown-Menü „Einstein Copilot“ ist geöffnet und im Menü „Agent auswählen“ sind Analysen und Visualisierungen hervorgehoben.](/tableau/current/de-de/tableau-next/de-de/Img/tabnext_select_agent.png)

Weitere Informationen: [Einrichten von Agentforce für Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)

## Aktivieren von Semantik-KI

Warum: Erforderlich für KI-gestützte Modellierung in Tableau Semantics, einschließlich Erstellen einer berechneten Feldaktion mit Agentforce.

So geht‘s

1. Klicken Sie in Tableau Next auf Verwaltung und dann auf Einstellungen.
2. Aktivieren Sie auf der Seite „Allgemein“ einen oder mehrere der folgenden Punkte:
    
    - „Semantic Built-In AI“ (Semantik, integrierte KI): Beschleunigt und optimiert die Erstellung und Wartung semantischer Modelle.
    - „Semantic Model AI Optimization (Beta)“ (Semantisches Modell, KI Optimierung (Beta)): Ermöglicht automatisierte Überprüfungen von semantischen Datenmodellen, um Optimierungsmöglichkeiten zu erkennen. Dieses Tool deckt Probleme mit geführten Lösungen auf, um die Modellqualität und -zuverlässigkeit für KI-gestützte Agenten und Analysen zu verbessern.
    - „Semantic Description Generator (Beta)“ (Semantischer Beschreibungs-Generator): Entwirft Beschreibungen für Ihre semantischen Modellentitäten mit KI. Genaue Beschreibungen erhöhen die Genauigkeit der Antworten der Agenten. Überprüfen und bearbeiten Sie die Vorschläge vor dem Speichern.
    - „Q&A Calibration (Beta)“ (F&A-Kalibrierung (Beta)): Sie können über das Menü Tableau Next auf dieses Tool zugreifen, um Fragen in Concierge zu testen und die Ergebnisse dann verifizieren und kalibrieren.

## Sie sind fertig!

Herzlichen Glückwunsch! Sie haben Tableau Next mit leistungsstarken Agenten-Features für Analysen im Verlauf Ihrer Arbeit konfiguriert.

_Fahren Sie fort mit_ [Schritt 5: Einrichten und Verwalten von Slack und Zusammenfassungen der Metrik-Erkenntnisse](https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_slack_insights.htm)

## Ressourcen

- [Einrichten von Agentforce für Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [Erstellen eines Agents aus einer Agentforce-Mitarbeiteragentvorlage](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [Erstellen eines berechneten Felds mit Einstein](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [Beziehungsvorschläge](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- Concierge: Fragen und Antworten zu Analysen in Tableau Next, [Einschränkungen](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm) und [Best Practices](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm)
- [Verwalten des Zugriffs von Mitarbeiteragents](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)