---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61414459d462c827e8c6427d2620ab9aca4e45124da1dd69f514627899bbeef5
title: "Schritt 3: Generative KI aktivieren"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5293b5aed559b880340ceed77d49ece3d5e35fd257c07d3f2348283bd657de9d
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 3: Generative KI aktivieren

> [!WARNING]
> 
> Ab 14. Oktober 2025 wird Data Cloud unter der neuen Marke „Data 360“ geführt. Während dieser Umstellung kann es vorkommen, dass Sie in unserer Anwendung und Dokumentation noch Verweise auf Data Cloud finden. Auch wenn der Name neu ist, bleiben die Funktionalität und Inhalte unverändert.

**Wer führt diesen Schritt aus?** Salesforce-Admin

**Informationen zu diesem Schritt:** Obwohl dies nicht erforderlich ist, verwenden viele integrale Tableau Next\-Features KI. Dieser Schritt sollte durchgeführt werden, wenn Sie Analytics Agent, Data Pro, Concierge und KI-gestützte Modellierung verwenden möchten oder wenn Sie planen, Feedback- und Überwachungsdaten zu erfassen.

**Hinweis:** Dieser Schritt ist optional, wird aber für die volle Funktionalität von Tableau Next dringend empfohlen.

## Einrichten der generativen Einstein-KI

**Warum:** Aktivieren Sie Einstein, um generative KI-Funktionen in Salesforce zu verwenden.

So geht‘s

1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ die Zeichenfolge Einstein Setup ein und wählen Sie Einstein Setup aus.
2. Aktivieren Sie Einstein aktivieren.

**Hinweis:** Wenn Sie das Einstein-Setup nicht finden können, stellen Sie sicher, dass Ihre Organisation die Voraussetzungen für alle generativen KI-Funktionen erfüllt, die Sie verwenden möchten. Wenden Sie sich für weitere Unterstützung an Ihren Salesforce-Kundenbetreuer (AE).

Weitere Informationen: [Generative KI von Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)

## Einrichten der Einstein-Vertrauensebene

**Warum:** Die Einstein-Vertrauensebene erzwingt Datenschutz und Sicherheit für KI-Funktionen.

So geht‘s

1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ die Zeichenfolge `Einstein` ein und wählen Sie dann Einstein-Vertrauensebene aus. Die Einrichtungsseite für die Vertrauensebene enthält zwei Registerkarten, eine für die LLM-Datenmaskierung und eine für die Inhaltssicherheit.
2. Die Datenmaskierung ist standardmäßig aktiviert. Aktivieren Sie die Datenmaskierung auf der Registerkarte „Datenmaskierung“, wenn sie deaktiviert ist, damit die Einstein-Vertrauensebene vertrauliche Daten erkennen und maskieren kann. Lesen Sie den Inhalt oben auf der Seite, um mehr über die verschiedenen Optionen zur Datenmaskierung zu erfahren. Einzelne Entitäten oder Kategorien können ein- oder ausgeschaltet werden. Es kann einige Minuten dauern, bis die Änderungen wirksam werden. Die Datenmaskierung ist für Agents deaktiviert.

## Aktivieren der Datenerfassung und -speicherung durch die generative Einstein-KI

**Warum:** Erforderlich, um Feedback- und Auditing-Daten zu speichern.

So geht‘s

1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ die Zeichenfolge `Einstein Audit` ein und wählen Sie dann Einrichtung von Einstein Audit, Analyse und Überwachung aus.
2. Aktivieren Sie auf der Seite „Einrichtung von Einstein Audit, Analyse und Überwachung“ die Option Audit und Feedback.
3. Wählen Sie einen [Zieldatenspeicherplatz](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm) aus, in dem die Audit- und Feedback-Daten gespeichert werden sollen.
4. Wenn Sie die Data Cloud One Companion-Verbindung verwenden, um Ihre Organisationen mit Data Cloud zu verbinden, werden Ihnen nur die Datenbereiche angezeigt, die mit Ihrer Begleitorganisation geteilt sind.
5. Stellen Sie sicher, dass die [vorab erstellten Berichte und Dashboards installiert und verfügbar sind](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm). Es kann einige Minuten dauern, bis die Änderungen wirksam werden.
6. Informationen zum Schutz des Zugriffs auf gesammelte vertrauliche Daten finden Sie unter [Implementieren von Daten-Governance-Berechtigungen für Überwachungs- und Feedbackobjekte](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5).

Sie können die Datenerfassung und -speicherung jederzeit deaktivieren. Wenn Sie die Datenerfassung und -speicherung deaktivieren, wird der Datenstrom, der die Daten sammelt, angehalten.

Weitere Informationen über die generative KI von Einstein finden Sie unter [Aktivieren der Datenerfassung und -speicherung durch generative KI von Einstein](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm).

## Aktivieren von Agentforce

**Warum:** Um mit dem Erstellen, Anpassen, Testen und Starten von KI-Agenten zu beginnen.

So geht‘s

1. Geben Sie unter „Setup“ im Feld „Schnellsuche“ die Zeichenfolge „Agent“ ein und wählen Sie Agentforce-Agents aus. Wenn Agents in Setup nicht angezeigt werden, überprüfen Sie, ob die generative Einstein-KI für Ihre Organisation aktiviert ist.

1. Um Agentforce zu aktivieren, schalten Sie Agentforce ein.

## Sie sind fertig!

Herzlichen Glückwunsch! Sie haben die Voraussetzungen für die Konfiguration von KI-Funktionen in Tableau Next geschaffen.

_Fahren Sie fort mit_ [Schritt 4: Aktivieren von Tableau Next KI-Features](https://help.tableau.com/current/tableau-next/de-de/tableau_next_setup_guide_enable_tua_ai.htm)

## Ressourcen

- [Aktivieren der generativen Einstein-KI für Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [Einrichten der generativen Einstein-KI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [Einrichten der Einstein-Vertrauensebene](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [Einrichten von Audit und Feedback durch die generative Einstein-KI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [Aktivieren von Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)