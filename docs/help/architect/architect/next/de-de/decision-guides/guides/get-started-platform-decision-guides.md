---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: aa0677e769bf8feff40be22f92e601e0d9204dd6b945d95035b650b74b3d48bf
title: Erste Schritte mit Plattformentscheidungsleitfäden
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/decision-guides/guides/get-started-platform-decision-guides.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/decision-guides/guide/get-started-platform-decision-guides.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: bcced4ede4e7f0a7ddc546f77ce4a2e55cd0b2be918fcdf988e88e60fb5ebbdb
products:
  - Entscheidungsleitfäden
  - Architect Site Content Repo
---
# Erste Schritte mit Plattformentscheidungsleitfäden

In diesem Abschnitt finden Sie praktische Anleitungen für wichtige architektonische Entscheidungen zu Salesforce Platform-Funktionen. Sie umfasst asynchrone Verarbeitung, durch Datensätze ausgelöste Ereignisse, Formularerstellung, Automatisierung von Agenten und traditionellen Workflows, ereignisgesteuerte Architektur und schrittbasierte asynchrone Frameworks, die Architekten beim Entwerfen skalierbarer, wartungsfreundlicher und leistungsstarker Plattformlösungen unterstützen.

---

## Asynchrone Verarbeitung

Die [asynchrone Verarbeitung](https://staging.architect.salesforce.com/docs/architect/de-de/decision-guides/guide/async-processing) bietet Anleitungen zu Tools und Ansätzen für asynchrone Vorgänge in Salesforce:

- **Tools für die asynchrone Verarbeitung**: Vergleich von warteschlangenfähigem Apex, geplantem Apex, Plattformereignisauslösern, Datenerfassung ändern, geplanter Pfad (nach Commit-Flows) und asynchroner Pfad (durch Datensätze ausgelöste Flows) mit Anleitungen zu geeigneten Anwendungsfällen.
- **Serverseitige asynchrone Verarbeitung**: Muster für langfristige Datenbankvorgänge, externe Callouts und die Verarbeitung von Datensätzen mit großem Volumen.
- **Clientseitige asynchrone Verarbeitung**: Techniken wie Apex Continuation Callouts und clientseitige asynchrone Verarbeitung, die in Browsern oder mobilen Anwendungen ausgeführt werden können.
- **Beschlussrahmen**: Ziehen Sie die Validierung von Anwendungsfällen, die Skalierbarkeit, das Verständnis, wann Transaktionen wirklich asynchron sind, die Überwachung und die Verarbeitung von Ereignissen mit extremer Belastung in Betracht.
- **Bewährte Vorgehensweisen und Anti-Patterns**: Anleitung für die ordnungsgemäße Verwendung, einschließlich ausgehender Integrationen, Überwachung und Vermeidung häufiger Fallstricke.

Ermöglicht es Architekten, skalierbare, zuverlässige und wartbare asynchrone Muster zu implementieren und so Fallstricke zu vermeiden, die die Leistung beeinträchtigen.

---

## Erstellen von Formularen

[In "Formulare erstellen](https://staging.architect.salesforce.com/docs/architect/de-de/decision-guides/guide/build-forms)" erhalten Architekten Anleitungen zu Salesforce-Formularerstellungsoptionen:

- **Formularerstellungstools**: Vergleich von dynamischen Formularen, Bildschirm-Flow, OmniStudio, Bildschirm-Flow mit Lightning Web Components (LWC) und LWC, einschließlich Fertigkeiten und Lizenzüberlegungen.
- **Beschlussrahmen**: Berücksichtigen Sie Objektauswirkung, Formularumfang, Navigation, Standort (Anwendung, Mobilgerät, Web), Benutzeroberfläche und Testautomatisierung.
- **Anleitung zur Werkzeugauswahl**: Empfehlungen von einfachen Datensatzlayouts bis hin zu mehrseitigen Assistenten und Formularen mit Branding für Kunden.
- **Kombinationsmuster**: Anleitung zum Kombinieren von Tools, z.B. Bildschirm-Flow-Navigation mit LWC-Stil.
- **Erweiterte Funktionen**: Im Detail werden Funktionen und Einschränkungen beschrieben, um die Auswahl des Tools zu unterstützen.

Hilft Architekten, den richtigen Ansatz für die Formularerstellung für ihre spezifischen Anforderungen an Benutzeroberfläche, Funktionen und Integration auszuwählen.

---

## Bestimmen der Automatisierung von Agenten und traditionellen Workflows

Die [Bestimmung der Agenten-](https://staging.architect.salesforce.com/docs/architect/de-de/decision-guides/guide/determining-agentic-vs-traditional-workflow-automation.html) und traditionellen Workflow-Automatisierung bietet ein Framework für die Auswahl zwischen der traditionellen Automatisierung und Agentforce mit dem Framework für die Orchestrierungsdichte:

- **Orchestrierungsdichte-Framework**: Wertet die Automatisierungskomplexität anhand des Ausführungspfads (vollständig vorgebbar vs. nicht vorgebbar), der Zielkomplexität (Einzelaufgabe vs. konkurrierende Ziele) und des Modalitätsmix (strukturierte vs. multimodale Eingaben) aus.
- **Produktlandschaft**: Vergleich von Flows, Apex, Agentforce, Agentenskript, Agentforce Grid, Agentforce Operations und MuleSoft für verschiedene Automatisierungsszenarien.
- **Dichteauswahlmatrix**: Orchestrierungsdichtestufen (niedrig, mittel, hoch) werden Architekturstandards zugeordnet, von durch Datensätze ausgelöster Automatisierung über hybride Orchestrierung bis hin zu geführtem Determinismus mit Agentenskript.
- **Beschlussrahmen**: Sequenzieller Evaluierungsprozess: Untersuchen Sie zuerst den Ausführungspfad, dann die Zielkomplexität und dann den Modalitätsmix, um das richtige Tool zu bestimmen.
- **Hilfestellung für Anwendungsfälle**: Spezifische Empfehlungen für die traditionelle Automatisierung (regelbasiert, deterministisch), Agentforce Grid (Aufgaben mit Massen-AI), hybride Orchestrierung (komplexe durchgängige Prozesse) und Agentenskript (unstrukturierte Einstiegspunkte mit Argumentationsbedarf).

Ermöglicht es Architekten, fundierte Entscheidungen im gesamten Automatisierungsspektrum zu treffen, und gleicht Argumentationsfunktionen mit deterministischer Steuerung für skalierbare, überprüfbare und wartbare Lösungen aus.

---

## Ereignisgesteuerte Architektur

Die [ereignisgesteuerte Architektur](https://staging.architect.salesforce.com/docs/architect/de-de/decision-guides/guide/event-driven) bietet eine umfassende Anleitung zu Salesforce-Tools und -Mustern für Eventing:

- **Eventing-Tools**: Übersicht über Plattformereignisse, Datenerfassung ändern, Pub/Sub-API, MuleSoft Anypoint, Streaming-API und Integrationsüberlegungen.
- **Ereignisgesteuerte Muster**: Enthält Veröffentlichungs-/Abonnement-, Fanout-, übergebene Nachrichten, Streaming- und Warteschlangenmuster für verschiedene ereignisgesteuerte Anwendungsfälle.
- **Integration in MuleSoft**: Verwenden von Anypoint-Konnektoren (Pub/Sub, JMS, Kafka, Solace, MQ, MQTT, AMQP) für Unternehmensarchitekturen.
- **Plattformereignisse und Datenerfassung ändern**: Anleitung zu bevorzugten Mechanismen für die Veröffentlichung von Datensatz- und Feldänderungen mit Migration von PushTopic/Generic Events.
- **Implementierungsmuster**: Bewährte Vorgehensweisen für Skalierbarkeit, Konsistenz, Fehlerbehandlung und Überwachung.

Ermöglicht es Architekten, skalierbare, nahezu echtzeitgesteuerte Systeme zu entwerfen, die mehrere Systeme effizient verbinden.

---

## Schrittbasiertes asynchrones Framework

Das [schrittbasierte asynchrone Framework](https://staging.architect.salesforce.com/docs/architect/de-de/decision-guides/guide/step-based-async-framework) bietet ein Framework für die modulare, skalierbare asynchrone Auftragsverarbeitung:

- **Framework-Architektur**: Zu den Komponenten zählen warteschlangenfähiges Apex, Finalizer, geplanter Flow, Apex Cursors, aufrufbare Aktionen und Slack-Integrationen.
- **Schrittbasierte Verarbeitung**: Breaks arbeiten in unabhängige Schritte, die ausgeführt, wiederholt und neu gestartet werden können, mit gemeinsamer Governance und operativer Sichtbarkeit.
- **Implementierungsanleitung**: Muster für die Oberfläche "Schritt", "Schrittprozessor", "Aufrufbare Apex-Ebene", "Verzögerungsverarbeitung" und "Benachrichtigungen".
- **Bewährte Vorgehensweisen**: Empfohlen, wenn die meisten Informationen in CRM vorhanden sind, für Arbeitslasten mit hohem Volumen und für die hierarchische oder baumbasierte Datensatzverarbeitung; Hinweise, wann sie nicht verwendet werden sollten.
- **Funktionen auf Unternehmensebene**: Governance, Compliance, Statusverteilung, Fortschrittsverfolgung, SLA-Überwachung, Fehlerdiagnose und Protokollierung auf Auditebene.

Bietet Architekten eine skalierbare Alternative zu monolithischen Batchaufträgen und verketteten asynchronen Aufrufen und unterstützt Salesforce-Arbeitslasten mit hohem Volumen bei voller betrieblicher Transparenz.

---

## Durch Datensätze ausgelöste Automatisierung

Die [durch Datensätze ausgelöste Automatisierung](https://staging.architect.salesforce.com/docs/architect/de-de/decision-guides/guide/record-triggered) bietet das Framework zum Entwerfen der durch Datensätze ausgelösten Automatisierung auf Salesforce Platform:

- **Werkzeugauswahl**: Verwenden von durch einen Datensatz ausgelösten Flows im Vergleich zu Apex-Auslösern, gestützt auf die Automatisierungsdichte (niedrig, mittel, hoch) und die Auswahlmatrix für die Dichte.
- **Automatisierungsdichte**: Wie Sie die Automatisierungsmenge, das Datensatzvolumen und die Streuung der Abhängigkeiten bewerten, um Flow-, Hybrid- (Flow mit aufrufbarem Apex) oder Apex-Auslöser auszuwählen.
- **Eintrittspunkte und Governance**: Ein Einstiegspunkt pro Salesforce-Objekt; Anleitung zu Eintrittsbedingungen, Rekursionssteuerung und geordneter Ausführung.
- **Asynchroner Aufruf**: Wann und wie asynchrone Prozesse aus durch einen Datensatz ausgelösten Flows oder Apex aufgerufen werden können, mit Vorsicht bei der Fehlerbehandlung und Obergrenzen.
- **Bewährte Vorgehensweisen**: Muster für die Massenverarbeitung, hybrides Flow-Apex-Design und Vermeidung häufiger Fallstricke bei der Auslöserautomatisierung.

Ermöglicht Architekten das Entwerfen einer skalierbaren, wartungsfreundlichen und leistungsfähigen durch Datensätze ausgelösten Automatisierung, die an Plattformstandards ausgerichtet ist.
