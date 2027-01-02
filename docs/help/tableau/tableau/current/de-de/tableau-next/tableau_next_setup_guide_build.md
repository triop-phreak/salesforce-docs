---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c60c725e3a1d9d12a03e81712b0ea3711b832db6c057536ca2c4d8bbe449a19
title: "Schritt 7: Ausbauen von Tableau Next"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da961a33b388915699a46966ce5a3c6af2f95e90b8bcfe6ff011d7381c745db6
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 7: Ausbauen von Tableau Next

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

**Wer führt diesen Schritt aus?** Alle Benutzer mit dem Berechtigungssatz „Tableau Next\-Admin“, „Tableau Next\-Platform Analyst“ oder „Tableau Next\-Self-Service Analyst“.

**Informationen zu diesem Schritt:** Wenn die Einrichtung abgeschlossen ist und die Features aktiviert sind, können Sie und Ihr Team Ihre Daten in Tableau Next analysieren und entsprechende Maßnahmen ergreifen.

## Arbeitsbereiche erstellen

**Warum:** Alles in Tableau Next wird in einem Arbeitsbereich erstellt. Ein Arbeitsbereich ist ein flexibler Ort für Analysten, um analytische Ressourcen zu erstellen und wiederzuverwenden, um Fragen zu ihren Daten zu beantworten.

So geht‘s

1. Klicken Sie auf der Startseite von Tableau Next auf Neuer Arbeitsbereich.
2. Geben Sie dem Arbeitsbereich einen Namen.
3. Fügen Sie eine Beschreibung für den Arbeitsbereich hinzu.

Weitere Informationen: [Analysieren von Daten in Tableau Next\-Arbeitsbereichen](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## Verbinden von Daten mit Arbeitsbereichen

**Warum:** Tableau Next ist auf Daten aus Data Cloud angewiesen. Dies kann entweder der Zugriff auf vorhandene Assets in Data Cloud oder das Hochladen von Daten (z. B. einer CSV- oder Excel-Datei) aus Tableau Next in die Data Cloud sein.

So geht‘s

1. Fügen Sie ein vorhandenes Datenobjekt hinzu.
    
    1. Klicken Sie auf der Registerkarte „Arbeitsbereich“ auf Hinzufügen und wählen Sie dann Vorhandener Datenbestand aus.
    2. Wählen Sie im Fenster „Hinzuzufügendes Objekt auswählen“ die hochzuladenden Assets aus.
    3. Um Ihre Suche einzugrenzen, filtern Sie die Assets nach Typ oder geben Sie einen Namen in das Suchfeld ein.
    4. Klicken Sie auf Auswählen.
2. Laden Sie eine Datei hoch.
    
    1. In einem neuen Arbeitsbereich: Klicken Sie auf Mit neuen Daten verbinden und dann auf Dateien hochladen.
    2. In einem vorhandenen Arbeitsbereich: Klicken Sie auf Hinzufügen, wählen Sie Neue Daten aus und klicken Sie dann auf Dateien hochladen.

Weitere Informationen: [Hinzufügen von Daten zu einem Tableau Next\-Arbeitsbereich](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## Erstellen semantischer Modelle

**Warum:** Mit semantischen Modellen werden Ihre Daten in einer einzigen zuverlässigen Quelle zusammengefasst, auf die in Salesforce zugegriffen werden kann. Semantische Modelle bieten die Möglichkeit, Ihre Daten in Salesforce konsistent zu interpretieren, indem sie standardisierten Geschäftsbegriffen und -logiken zugeordnet werden.

So geht‘s

1. Klicken Sie in Ihrem Arbeitsbereich auf Hinzufügen und wählen Sie Neues semantisches Modellaus.
2. Wählen Sie das Datenmodellobjekt aus, auf dem Sie Beziehungen aufbauen möchten, und klicken Sie auf Auswählen.
3. Um ein weiteres Datenobjekt hinzuzufügen, klicken Sie unter „Datenobjekte“ auf das Pluszeichen.
4. Wenn Sie die Datenobjekte basierend auf einem gemeinsamen Feld verbinden möchten, können Sie eine Beziehung erstellen. Sie können dies entweder manuell tun oder sich von Einstein [Beziehungen vorschlagen lassen](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm).
5. Klicken Sie auf Vorschläge anzeigen, überprüfen Sie die Vorschläge und wenden Sie sie bei Bedarf an. Sie können Vorschläge jederzeit mit dem Umschalter „Vorgeschlagene Beziehungen“ aktivieren oder deaktivieren.
6. Setzen Sie den Aufbau Ihres Modells fort, indem Sie weitere Datenobjekte, berechnete Felder, Parameter und logische Ansichten hinzufügen. Weitere Informationen finden Sie unter [Structure Data within a Semantic Model](https://help.salesforce.com/de-de/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm) (Strukturieren von Daten innerhalb eines semantischen Modells).

**Hinweis:** Wenn Sie Concierge verwenden möchten, um Metrikdetails und Dashboards in natürlicher Sprache zu erkunden, müssen Sie die Bereitschaft des Analyse-Agents für das semantische Modell aktivieren, auf dem die Metrik oder das Dashboard basiert.

Weitere Informationen: [Informationen zu semantischen Modellen](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)

## Definieren und Hinzufügen von Metriken

**Warum:** Eine Metrik ist ein geschäftlicher KPI, den Sie im Laufe der Zeit verfolgen und zur Bewertung der Leistung oder von Geschäftsprozessen verwenden können. Eine Metrik wird aus einer oder mehreren Kennzahlen abgeleitet. Sie können ein Sentiment auf eine Metrik (z. B. „nach oben“ ist gut oder schlecht), eine Aggregation (z. B. „Summe“, „nicht kumulativ“, „Durchschnitt“, „Minimum“, „Maximum“) und andere Geschäftskontexte anwenden.

So geht‘s

1. Öffnen Sie in Ihrem Arbeitsbereich das Modell, das Sie zum Definieren einer Metrik verwenden möchten.
2. Um eine neue Metrik zu erstellen, wählen Sie in der Dropdown-Liste Neu die Option Kennzahlenaus.
3. Definieren Sie die Metrik. Weitere Informationen finden Sie unter [Create a Metric for a Semantic Model in Data 360](https://help.salesforce.com/de-de/s/articleView?id=analytics.c360_a_sl_metrics_create.htm) (Erstellen einer Metrik für ein semantisches Modell in Data 360).

Weitere Informationen: [Über Metriken](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## Erstellen von Visualisierungen und Dashboards

**Warum:** Tableau Next ist eine Plattform für visuelle Analysen. Visualisierungen und Dashboards sind für die Analyse von Daten in Tableau Next unerlässlich.

So geht‘s

Das Erstellen von Visualisierungen und Dashboards ist zu komplex für einen einzelnen Schritt-für-Schritt-Abschnitt in diesem Handbuch. Lesen Sie diese Hilfedokumente durch, um zu verstehen, wie Sie in Tableau Next vielseitige Visualisierungen und Dashboards noch ausbauen können.

- [Erstellen aufschlussreicher Visualisierungen in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    Visualisierungen sind visuelle Darstellungen Ihrer Daten in Form eines Diagramms oder Graphen. Eine Visualisierung ist eine leistungsstarke Möglichkeit, Daten zu erkunden und zu analysieren. In Tableau Next können Sie Visualisierungen mit vielseitigen Features, Filtern, Berechnungen und Aktionen erstellen.

- [Erstellen effektiver Dashboards mit Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    Das Tableau Einstein-Dashboard optimiert Ihren Arbeitsablauf, indem es einen klaren, intuitiven Überblick über alle wichtigen Informationen bietet, die Sie benötigen. Ob Sie Leistungskennzahlen verfolgen, Aufgaben verwalten oder wichtige Daten überwachen – Dashboards führen alles an einem Ort zusammen.

## Teilen und Einbetten von Assets

**Warum:** Geben Sie Ihre Arbeitsbereiche und Assets für andere Benutzer frei. Betten Sie Tableau Next\-Metriken und -Dashboards in Lightning-Seiten ein.

So geht‘s

1. Freigeben eines Tableau Next\-Assets für einen Benutzer
    
    1. Klicken Sie in einem Arbeitsbereich, einem Dashboard, einer Visualisierung oder einem semantischen Modell auf Freigeben.
    2. Geben Sie auf der Registerkarte „Zugriff verwalten“ den Namen des Benutzers ein, für den Sie eine Freigabe erteilen möchten, und wählen Sie dann den Benutzer aus.
    3. Wählen Sie für Arbeitsbereiche die Viewer\- oder Editor\-Rolle für den Benutzer aus. Für andere Asset-Typen steht nur die Viewer-Rolle zur Verfügung.
    4. Klicken Sie auf Hinzufügen.
    5. Klicken Sie auf Fertig, um die Freigabeoptionen zu schließen.
2. Hinzufügen eines Tableau Next\-Dashboards zu einer Lightning-Seite
    
    1. Klicken Sie auf der Lightning-Seite, in die Sie ein Dashboard einbetten möchten, auf das Setup-Symbol und wählen Sie Seite bearbeiten aus.
    2. Wählen Sie in der Komponentenpalette des Lightning-Anwendungsgenerators die Option Tableau Next\-Dashboard aus, und legen Sie die Komponente auf der Seite ab.
    3. Verwenden Sie im Bereich „Komponenteneigenschaften“ die Dropdown-Liste des Dashboards, um das Dashboard auszuwählen, in dem die restlichen Eigenschaften eingebettet und konfiguriert werden sollen.
    4. Nachdem Sie Ihre Komponente eingebettet haben, speichern und aktivieren Sie Ihre Lightning-Seite.
3. Hinzufügen eines Tableau Next\-Dashboards zu einer Lightning-Seite
    
    1. Klicken Sie auf der Lightning-Seite, in die Sie eine Metrik einbetten möchten, auf das Setup-Symbol und wählen Sie Seite bearbeiten aus.
    2. Wählen Sie in der Komponentenpalette des Lightning-Anwendungsgenerators die Option Tableau Next\-Metrik aus, und legen Sie die Komponente auf der Seite ab.
    3. Konfigurieren Sie im Bereich „Komponenteneigenschaften“ die Eigenschaften.
    4. Nachdem Sie Ihre Komponente eingebettet haben, speichern und aktivieren Sie Ihre Lightning-Seite.

Weitere Informationen: [Freigeben und Einbetten](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## Sie sind fertig!

Herzlichen Glückwunsch! Sie haben analytische Inhalte in Tableau Next erstellt.

## Ressourcen

- [Analysieren von Daten in Tableau Next\-Arbeitsbereichen](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [Hinzufügen von Daten zu einem Tableau Next\-Arbeitsbereich](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [Erstellen einer Beziehung mit vorgeschlagenen Beziehungen](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [Aktivieren der Bereitschaft für Analyse-Agents](https://help.salesforce.com/de-de/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [Strukturieren von Daten inerhalb eines semantischen Modells](https://help.salesforce.com/de-de/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [Informationen zu semantischen Modellen](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [Erstellen einer Metrik für ein semantisches Modell in Data 360](https://help.salesforce.com/de-de/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [Über Metriken](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [Erstellen aufschlussreicher Visualisierungen in Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [Erstellen effektiver Dashboards mit Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [Freigeben und Einbetten](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)