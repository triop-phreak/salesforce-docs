---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 810738deb2e1c8250afac41d3460c90c4846cf360ab309c13801f4ef51b88c3e
title: "Schritt 5: Einrichten und Verwalten von Slack und Zusammenfassungen der Metrik-Erkenntnisse"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau-next/tableau_next_setup_guide_slack_insights.md
canonical_url: https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_slack_insights.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a707bd7d327a118189fd566e63efa2480bcc6d6a5976a3c524de21f57929b8f
description: "Step 5 of Tableau Next setup: set up Slack and metric insight summaries."
products:
  - Tableau Next
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 5: Einrichten und Verwalten von Slack und Zusammenfassungen der Metrik-Erkenntnisse

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

**Wer führt diesen Schritt aus?** Tableau Next\-Admin, Salesforce-Admin, Slack-Admin oder Eigentümer der Slack-Organisation

**Informationen zu diesem Schritt:** Obwohl optional, ermöglicht die Verbindung von Slack und Zusammenfassungen von Metrik-Erkenntnissen es Benutzern, Links mit Vorschauansichten von Tableau Next\-Metriken in Slack zu teilen.

## Aktivieren von Slack-Integration für Tableau Next

**Warum:** Zum Teilen von Dashboards und Metriken über Slack.

**Hinweis:** Um Slack mit Salesforce zu verbinden, muss sich der Eigentümer oder Administrator der Slack-Organisation mit dem Salesforce-Administrator abstimmen.

So geht‘s

1. [Herstellen einer Verbindung von Slack zu Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce).
    
    1. In Slack: Anfordern einer Salesforce-Verbindung in Slack
    2. In Salesforce: Genehmigen der Anfrage in Salesforce
    3. In Slack: Aktivieren der Verbindung in Slack
2. Klicken Sie in Tableau Next auf Verwaltung und dann auf Einstellungen.
3. Vergewissern Sie sich, dass auf der Seite „Allgemein“ die Option Mit Slack und Tableau Next zusammenarbeiten aktiviert ist.

Weitere Informationen: [Aktivieren der Slack-Integration für Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)

## Aktivieren der Zusammenfassungen von Metrik-Erkenntnissen

**Warum:** Zusammenfassungen von Metrik-Erkenntnissen geben Benutzern Einblicke in Tableau Next\-Metriken, denen sie folgen.

So geht‘s

1. Aktivieren der Zusammenfassungen von Metrik-Erkenntnissen
    
    1. Klicken Sie in Tableau Next auf Verwaltung und dann auf Einstellungen.
    2. Aktivieren Sie auf der Seite „Allgemein“ die Option „Zusammenfassungen der Metrik-Erkenntnisse“.
2. Weisen Sie die Benutzerberechtigung „Tableau Next\-Metriken folgen“ zu.
    
    1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ den Suchbegriff „Benutzer“ ein, und wählen Sie dann Benutzer aus.
    2. Wählen Sie einen Benutzer aus.
    3. Klicken Sie auf Bearbeiten.
    4. Aktivieren Sie die Benutzerberechtigung Tableau Next\-Metriken folgen.
    5. Klicken Sie auf Speichern.

Weitere Informationen: [Aktivieren der Zusammenfassungen von Metrik-Erkenntnissen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)

## Sie sind fertig!

Herzlichen Glückwunsch! Sie haben Tableau Next und Slack verbunden, damit Benutzer Metriken und Metrikzusammenfassungen im Arbeitsablauf sehen und teilen können.

_Fahren Sie fort mit_ [Schritt 6: Verbinden, Transformieren und Harmonisieren von Daten in Data Cloud](https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_data_cloud.htm)

## Ressourcen

- [Aktivieren der Zusammenfassungen von Metrik-Erkenntnissen](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_metric_insight.htm)
- [Aktivieren von Slack-Integration für Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_slack_collab.htm)
- [Herstellen einer Verbindung von Slack zu Salesforce](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack#connect-slack-to-salesforce)