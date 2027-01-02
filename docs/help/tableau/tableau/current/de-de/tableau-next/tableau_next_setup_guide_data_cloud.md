---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c3d98e1160f298bb795de82394cbdad976f411942b7a8bb6e98d7fc82c515f1b
title: "Schritt 6: Verbinden, Transformieren und Harmonisieren von Daten in Data Cloud"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 32d08f3e7c0748cc6cb9000217c486a786517d4d205c58bb3100ae1363fa0e87
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 6: Verbinden, Transformieren und Harmonisieren von Daten in Data Cloud

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

**Wer führt diesen Schritt aus?** Jeder Benutzer mit einem Berechtigungssatz als Data Cloud-Architekt.

**Informationen zu diesem Schritt:** Tableau Next basiert auf Daten in Data Cloud. Bevor Sie alle Funktionen in Tableau Next nutzen können, benötigen Sie Daten, mit denen Sie arbeiten können. Diese Schritte brauchen jedoch nicht im Rahmen der Einrichtung ausgeführt zu werden.

**Hinweis:** Data Cloud ist ein komplexes, leistungsstarkes Produkt für sich. Da Data Cloud und Tableau Next ohne Daten in Data Cloud nicht funktionieren können, sind die allgemeinen Schritte zum Hinzufügen von Daten zur Data Cloud aufgeführt. Die Informationen auf dieser Seite werden allgemein bereitgestellt und sind für die Implementierung nicht unbedingt ausreichend. Vollständige Details und Schritte finden Sie in der ausführlicheren Dokumentation.

### Einbringen von Daten in Data Cloud

**Warum:** Um mit Data Cloud zu beginnen, stellen Sie eine Verbindung zu einer Datenquelle her. Während der Datenaufnahme werden Daten in ihrer ursprünglichen Form in Data Cloud eingebracht und in einem Data Lake-Objekt (DLO) gespeichert.

So geht‘s

1. [Planen Sie Ihre Data Cloud-Strategie](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm).
2. [Herstellen einer Verbindung zu Daten](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm):

Weitere Informationen: [Grundlegendes zu Salesforce-Datenbegriffen](https://help.tableau.com/current/online/de-de/tableau_next_sf_datacloud_terms.htm)

### Einrichten von Datenmodellobjekten (DMOs)

**Warum:** Erstellen, Anzeigen und Verwalten von Datenmodellobjekten (DMOs). DMOs sind für Data Cloud von grundlegender Bedeutung. Machen Sie sich mit den Definitionen, Konzepten und Ressourcen im Zusammenhang mit DMOs vertraut, bevor Sie sie erstellen oder damit arbeiten.

So geht‘s

1. [Vorbereiten und Modellieren von Daten](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm).
2. [Erstellen, Anzeigen und Verwalten von DMOs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm).

## Erstellen eines semantischen Modells

**Warum:** Tableau Semantics ist eine neue Data Cloud-Ebene, auf der Sie alle Ihre Geschäftsmetriken definieren, steuern und abfragen können. Tableau Semantics basiert auf den Datenquellen von Data Cloud und unterstützt alle Nutzungserlebnisse, die Daten aus Data Cloud beziehen. Es wird auf alle Datenquellen angewendet, die Sie mit Data Cloud verbinden oder in die Datenquelle aufnehmen, und dient als zentrale und verlässliche Datenquelle für alle Ihre Verbrauchsebenen.

So geht‘s

1. Klicken Sie in Data Cloud auf der Registerkarte „Semantikebene“ auf **Neues Modell**.
2. Wählen Sie **Mit einem neuen Modell beginnen** aus und klicken Sie dann auf **Weiter**.
3. Wählen Sie die Datenobjekte für Ihr semantisches Modell aus.
4. Deaktivieren Sie alle Felder, die Sie nicht in das semantische Modell aufnehmen möchten.
5. Klicken Sie auf **Weiter** und geben Sie dann die Modellinformationen ein.
6. Geben Sie dem Modell einen beschreibenden Namen und einen API-Namen, und geben Sie optional eine Beschreibung ein. Sie können den API-Namen nicht mehr ändern, nachdem das Modell erstellt wurde.
7. Klicken Sie auf **Erstellen**.
8. Nachdem Ihr Modell erstellt wurde, können Sie Datenobjekte hinzufügen und die Definitionen ändern.

Weitere Informationen: [Create a Semantic Model in Tableau Next](https://help.salesforce.com/de-des/articleView?id=analytics.tua_data_sdm_create.htm&type=5) (Erstellen eines semantischen Modells in Tableau Next)

## Aktivieren der Bereitschaft für Analyse-Agents

**Warum:** Optional, aber für Concierge erforderlich. Führen Sie diese Aufgabe aus, um die Bereitschaft Ihres Modells zu überprüfen und es als ausgereift und für die Verwendung durch den Analyse-Agent zu markieren.

So geht‘s

1. Wählen Sie in Data Cloud auf der Registerkarte „Semantikebene“ das entsprechende semantische Modell aus, indem Sie auf dessen Namen klicken.
2. Klicken Sie im Semantic Model Builder auf das Symbol ![Ein Symbol für die Zwischenablage.](/tableau/current/de-de/tableau-next/de-de/Img/TabNext_Analytics_Agent_Readiness.png) für die Zwischenablage. Der Bildschirm „Bereitschaft für Analytics-Agent“ wird geöffnet.
3. Lesen Sie jeden Punkt auf der Checkliste. Aktivieren Sie nach eigenem Ermessen das Kontrollkästchen für jedes Element, um zu bestätigen, dass das semantische Modell die empfohlenen Kriterien erfüllt.
4. Erst nachdem alle Kontrollkästchen aktiviert wurden, wird die Schaltfläche Aktivieren klickbar.
5. Der Semantic Model Builder zeigt eine QuickInfo an, die angibt, dass ein Analytics-Agent Fragen beantworten darf, die auf diesem semantischen Modell basieren.

Weitere Informationen: [Enable Analytics Agent Readiness](https://help.salesforce.com/de-de/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm) (Aktivieren der Bereitschaft für Analytics-Agent)

## Sie sind fertig!

Herzlichen Glückwunsch! Sie haben Daten in Data Cloud eingebracht, ein Datenmodellobjekt eingerichtet und ein semantisches Modell erstellt, um Ihren Daten Geschäftskontext hinzuzufügen.

_Fahren Sie fort mit_ [Schritt 7: Ausbauen von Tableau Next](https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_build.htm)

## Ressourcen

- [Verbinden von Daten](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm) in Data Cloud
- Video: [Data Cloud – Kurzanleitung](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- Trailhead: [Data Cloud-Setup für Systemadministratoren](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [Erste Schritte mit Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Grenzen und Richtlinien für Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead: [Navigieren zu Setup](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- Arbeitsblatt: [Data Cloud-Checkliste und Überlegungen](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf) (pdf)

- [Data Cloud: Connectoren und Integrationen](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm) (vollständige Liste der nativ verfügbaren Connectoren, Connector-Dienste, Integrationen und Unternehmensdaten)
- [Einrichten und Warten von Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)