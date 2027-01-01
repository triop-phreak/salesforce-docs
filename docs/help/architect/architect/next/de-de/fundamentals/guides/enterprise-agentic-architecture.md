---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: ad9a75a4dca99f6615f19f2febbcad5c720f292094dbcf857627f1d3ad0fb36a
title: Agentische Architektur und Designmuster für Unternehmen
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/fundamentals/guides/enterprise-agentic-architecture.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/enterprise-agentic-architecture.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 97049dd71c5b7d5627ed0dde53c2847176d682df1f3b1dca7e65b77bb55291d8
products:
  - Fundamentals
  - Architect Site Content Repo
updated_at: 2025-10-01T00:00:00Z
---
# Über dieses Whitepaper

**Enterprise Agentic Architecture and Design Patterns (Enterprise Agentische Architektur und Designmuster)** bringt Struktur in die Möglichkeiten von Architekturen mit mehreren Agenten, indem sie identifiziert und hervorhebt, wie für AI-Agenten neuartige Funktionen kombiniert werden können, um zuverlässige, wiederholbare, skalierbare und verwaltbare agentische Lösungen bereitzustellen. In Anlehnung an "Design Patterns" (Designmuster) für die objektorientierte Programmierung erstellen wir Muster, die kombiniert und erweitert werden können, um die vielen spannenden Herausforderungen zu lösen, die vor der Verwendung von Agententechnologien außerhalb des Bereichs von Geschäftssystemen liegen, die auf traditionellen deterministischen Technologien basieren.

Im Anschluss an die Diskussion der Gründe für Architekturen mit mehreren Agenten werden zahlreiche Agentenmuster vorgestellt. Dazu zählen einfache Muster, die die Verarbeitung natürlicher Sprache nutzen, um den Benutzer-Intent zu bestimmen, Muster mit mehreren Agenten, die eine Trennung von Bedenken zwischen Agenten ermöglichen, sowie UX-Agentenmuster, die die Darstellung und Interaktion mit Systemen, Informationen und Inhalten durch agentische Argumente unterstützen.

## Was erhalten Sie von diesem Dokument?

In erster Linie erhalten Sie eine neue Denkweise über Agenten – Agenten als Komponenten, Agenten als Composer, Agenten als Schauspieler, Agenten als Mitarbeiter und vor allem Agenten innerhalb einer größeren Architektur, die mit Absicht handeln und innerhalb ihres individuellen Geltungsbereichs agieren.

Sie erhalten die Tipps, die Sie benötigen, um umfassende agentische Lösungen zu entwickeln, die sich auf Benutzer-Journeys erstrecken und wichtige Erfahrungen mit Agenten vermitteln, die noch nie zuvor möglich waren.

In den ersten Abschnitten dieses Dokuments finden Sie die Grundlagen für Muti-Agent-Architekturen. Lesen Sie diese, um die Herausforderungen und Opportunities, die Architekturen mit mehreren Agenten bieten, besser zu verstehen.

Im Folgenden finden Sie Definitionen und Beschreibungen von Agentenmustern – von einfachen bis hin zu komplexen Mustern, die Interaktionen unterstützen, Muster für spezialisierte Agenten, Muster für Hintergrundvorgänge und langfristige Muster. Jedes Muster enthält ein Diagramm der wichtigsten Komponenten, die das Muster realisieren, sowie Empfehlungen für die Verwendung und repräsentative Anwendungsfälle.

Schließlich enthält der Anhang Beispiele dafür, wie diese Muster zu ganzheitlichen Agentenlösungen kombiniert werden, die eine größere Agentenerfahrung unterstützen, beispielsweise zur Unterstützung des Kundendiensts oder des vermittelten Vertriebs. In diesem Abschnitt erfahren Sie, wie eine umfassende Agentenerfahrung die Aufschlüsselung und Trennung von Bedenken auf Agenten- und Aktionsebene nutzt, um die Wiederverwendung auf Interaktionsebene voranzutreiben, wobei freigegebene Agenten sowohl interne als auch externe Zugehörige im unterstützenden und autonomen Modus unterstützen.

## 1\. Multi-Agent-Systemarchitektur

Da Unternehmensarchitekten die generative AI in ihre Ökosysteme integrieren, müssen sie sich mit einer Reihe gemeinsamer Designfragen befassen:

- Wie viele Agenten sind erforderlich?
- Wie werden Agenten interagieren?
- Wie sieht die Arbeitsteilung zwischen Agenten und Menschen aus?
- Wie werden diese Komponenten zu einem kohärenten System zusammengestellt?

In diesem Dokument wird eine musterbasierte Methodik zum Entwerfen und Erstellen von Agentenlösungen vorgestellt.

_Monolithische_ Agentien sind der Ausgangspunkt für die meisten Agentenlösungen. Agenten, insbesondere Agentforce-Agenten, sind kompetente Leistungsträger für eine Vielzahl von Themen. Beginnen Sie bei häufigen Anwendungsfällen mit einem einzelnen Agenten.

Wenn Ihre Organisation wächst, sind Architekturen mit mehreren Agenten der bevorzugte Ansatz. Die _Multiagentenarchitektur_ ermöglicht im Vergleich zu monolithischen Einzelagentensystemen mehr Skalierbarkeit, Kontrolle und Flexibilität.

Die Architektur mit mehreren Agenten bietet die folgenden wichtigen Vorteile:

- **Erhöhte Leistung und Komplexitätsaufschlüsselung**: Ein System aus mehreren spezialisierten Agenten bietet erweiterte Funktionen und vereinfacht die Einhaltung von Anweisungen.
- **Modularität und Erweiterbarkeit**: Einzelne Agenten können einfacher hinzugefügt, ersetzt, geändert und getestet werden, was die Agilität fördert.
- **Resilienz und Fehlertoleranz**: Der Ausfall einer einzelnen Komponente beeinträchtigt nicht das gesamte System, was zu einer besseren Gesamtresilienz führt.
- **Dezentrale Unternehmensführung**: Fehlerbehebung und -verwaltung können für bestimmte Agenten und ihre entsprechenden Anwendungen isoliert werden, was die Wartung und Übersicht vereinfacht.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Agentforce-Arch.png" alt="Architektur von Salesforce Agentforce">

## 2\. Kernprinzipien der Architektur

Die Rationalisierung einer Architektur mit mehreren Agenten beginnt mit der Projektion zentraler Architekturprinzipien auf die Fähigkeiten und die Struktur von Agenten. Die daraus resultierenden Multi-Agent-Architekturen sind dann eine Manifestation des zentralen Systemdesigns und der Systemarchitekturprinzipien, die auf das einzigartige „Granulat“ der AI-Technologien abgestimmt sind.

Zu den wichtigsten Prinzipien, die diese Architektur steuern, zählen:

- Verwalten von Komplexität durch Aufschlüsselung
- Verbessern der Elastizität und Reduzieren der Sprödigkeit durch Entkopplung
- Verbessern der Zuverlässigkeit und Effizienz durch Wiederverwendung von Code
- Verbessern der Agentenzuverlässigkeit durch Einschränken der Bedenken eines Agenten
- Verbessern der Systemwartung und -entwicklung durch Modularität und Erweiterbarkeit
- Vereinfachen der Agentenverwaltung und der Rechenschaftspflicht durch Spezialisierung

Im Gegensatz zu primitiveren agentischen Architekturen (beispielsweise solchen, die sich auf LLMs als zentrales Architekturkonstrukt konzentrieren) _war Agentforce von Anfang an für die Orchestrierung von mehreren Agenten konzipiert_. Die Multi-Agenten-Orchestrierung basiert auf dem Atlas Reasoning-Modul und der agentischen Argumentation, um dynamische, effektive Programmierpfade innerhalb einer agentischen Antwort zu erstellen und die Fähigkeit zur Bereitstellung einer umfassenden, tiefgreifenden Erweiterung der Benutzererfahrung (UX) drastisch zu erweitern.

Innerhalb von Agentforce wird diese Art der Koordinierung durch die folgenden offenen, interoperablen Schlüsselprotokolle und Salesforce-Produkte aktiviert:

- **Agentforce** stellt ein Agenten-Untersystem bereit, um alle wichtigen Elemente eines Agenten zu kapseln: Themen, Anweisungen, Aktionen, Leitplanken, Kontext, Aufrufe, Ausgaben, Ausführungsdetails, Protokolle usw.
- **Aktionen**: Stellen Sie Hooks bereit, um auf Daten zuzugreifen, Flows aufzurufen, externe Systeme aufzurufen und andere Agenten anzurufen.
- **Daten 360**: stellt eine Datenvirtualisierungsebene bereit, um dem Agenten einen spezifischen, individuellen Kontext bereitzustellen (mithilfe des vereinheitlichten Profils und der Schlüsselkette von Data 360, um spezifische Informationen aus dem gesamten Unternehmen abzurufen).

Für Agenten im gesamten Unternehmen oder für den Zugriff auf Agenten oder Ressourcen wird Folgendes unterstützt:

- **Modellkontextprotokoll (Model Context Protocol, MCP)**: ist eine sichere Kommunikationsebene, die Agenten mit Unternehmenstools, -daten und Knowledge verbindet, um die Kontextgenauigkeit zu gewährleisten.
- **Protokoll zwischen Agenten (A2A)**: ist ein standardisierter Handshake für die Delegation zwischen Agenten, der eine sichere, gesteuerte Koordination zwischen Systemen, Organisationen und Anbietern ermöglicht.

Diese Prinzipien bilden die Grundlage für den Aufbau eines skalierbaren, regelbaren Systems orchestrierter Intelligenz.

### Zusätzliche Überlegungen

Zuverlässige agentische Lösungen erfordern klare Ansätze für die nicht funktionalen Anforderungen, die eine effektive Technologiebereitstellung unterstützen:

- Sicherheit und Governance (Identitäts- und Zugriffsverwaltung, Datenschutz, Datensicherheit und Bedrohungsmodellierung).
- Beobachtbarkeit und Überwachung (Verteilte Verfolgung, zentralisierte Protokollierung, Kennzahlen und Dashboards).
- Operationalisierung und Lebenszyklusverwaltung (Spezifikation, Generierung von Testfällen, Tests, Feedback, kontinuierliches Lernen, Einstellung).

Dies sind wichtige architektonische Überlegungen zum Erstellen von Enterprise Agentic-Lösungen, die in diesem Whitepaper nicht behandelt werden. Sie werden jedoch in künftigen Veröffentlichungen behandelt.

## 3\. Unternehmensagent-Taxonomie

Zum Verwalten einer unternehmensweiten Agentenlandschaft müssen Architekten Agenten über zwei komplementäre Linsen klassifizieren: technische Funktion und geschäftliche Auswirkungen.

### 3.1 Funktionale Rollenklassifizierung

Diese Taxonomie kategorisiert die Funktionsrollen, die Agenten in einer Architektur übernehmen können.

- **Kanal-/UX-Rollen**: Definieren Sie die Modalität der Interaktion (z. B. Headless, Aufforderung, Chats und Nachrichten oder AI-verwaltete Arbeitsumgebungen).
- **Spezialistenrollen**: Verkapseln Sie Deep Domain Knowledge (z. B. Domänenexperte, Knowledge Minion, Assistent oder Planer).
- **Dienstprogramm-Servicerollen**: Führen Sie diskrete transaktionale Aufgaben aus (z. B. Generierung, Zusammenfassung, Transformation oder Konfiguration).
- **Wartung und proaktive Servicerollen**: Konzentrieren Sie sich auf die Integrität und Qualität der Daten (z. B. Kuratierung, Anpassung, Datenqualität oder Datenanreicherung).
- **Langfristige Rollen**: Verwalten Sie Prozesse über einen längeren Zeitraum (z. B. Concierge, Projektmanager, Pflegefachkraft oder Watcher/Alerter).

## 4\. Die Agentenkartenvorlage

Die **Agentenkarte** ist die Standardvorlage zum Beschreiben von Agentenlösungen, um eine klare Gestaltung und Kommunikation zu ermöglichen. Sie definiert wichtige Entitäten, Systeme und Interaktionen innerhalb eines bestimmten Designmusters.

Im Folgenden finden Sie die Komponenten der Vorlage "Agentenkarte":

- **Benutzerebenen** definieren die menschlichen Akteure im System (z. B. Kunden, authentifizierte Mitarbeiter (SF-Benutzer) und nicht authentifizierte Mitarbeiter).
- **Agentenebenen** beschreiben erforderliche Agenten, angezeigte Muster, Beziehungen zueinander und Anweisungen, die zum Aktualisieren bestimmter Muster verwendet werden.
- **Kontext/Aktionen** sind die Ressourcen, Funktionen oder Aktionen, die der Agent verwaltet oder auf die er zugreift.
- **Quellen** sind die zugrunde liegenden Daten, Anwendungen, Knowledge Bases und anderen Systeme, mit denen die Agenten eine Verbindung herstellen.

In den Anhängen A und B werden Agentenmuster auf Systemebene veranschaulicht, indem ihre Zusammensetzung in den Schwimmbädern für Agentenkartenvorlagen demonstriert wird.

## 5\. Frameworks für Agentenmuster

Salesforce verwendet eine Bibliothek von Agentenmustern, um zuverlässige, vorhersehbare Agentenlösungen zu organisieren und bereitzustellen. Diese Muster sind unsere Blaupausen zur Lösung allgemeiner architektonischer Probleme.

Sie werden in vier primäre Kategorien gruppiert:

- **Interaktionsmuster**: Konzentrieren Sie sich auf das Agentenengagement und die Benutzererfahrung.
- **Spezialisten-/Mitarbeitermuster**: Kapseln Sie Deep Knowledge oder bestimmte Fertigkeiten in einer bestimmten Domäne.
- **Versorgungs- und Datenverwaltungsmuster**: Führen Sie bestimmte, oft wiederholbare Aufgaben aus, die andere Agenten oder Prozesse unterstützen.
- **Langfristige Muster**: Verwalten Sie Prozesse und Workflows, die über längere Zeiträume hinweg auftreten und mehrere Schritte umfassen.

In den folgenden Abschnitten werden wichtige Muster aus jeder Kategorie beschrieben. Jede Musterbeschreibung enthält eine **Übersicht**, einen **Ausgabetyp**, eine **Anleitung zur Musternutzung**, **repräsentative Anwendungsfälle** und ein **Lösungsdiagramm** sowie eine Zuordnung zur **Salesforce-Reifenreiferubrik**.

## 6\. Interaktionsmuster

Bei _Interaktionsmustern_ handelt es sich um grundlegende Designs, die sich auf das Agentenengagement und die Benutzererfahrung konzentrieren.

### Begrüßungsmuster

- **Übersicht**: Bei dem _Begrüßungsmuster_ handelt es sich um ein einfaches, einfach zu implementierendes Muster, das die Benutzerabsichten in natürlicher Sprache bestimmt. Anschließend wird der Benutzer an den entsprechenden menschlichen Agenten weitergeleitet.
- **Ausgabetyp**: Übergabe/Eskalierung an die nächste Ressource.
- **Geschäftswert**: Ermöglichen Sie einen nahtlosen, effizienten Erstkontakt für Kunden und maximieren Sie gleichzeitig die Intent-Lösung und die Kontexterfassung für Serviceanbieter.
- **Anleitung zur Musternutzung**: Konfigurieren Sie den Agenten als primäre Engagementressource für Markenkanäle. Stellen Sie Anweisungen zu Marke, Produkten und Services bereit, die mit Weiterleitungsanweisungen auf der Grundlage des Benutzer-Intents verknüpft sind. Der Agent erfasst und fasst den Intent für eine warme Übergabe zusammen.
- **Repräsentativer Anwendungsfall**: Stellen Sie sich eine Webseite vor, die einen Chat-Bot verwendet, um ein Menü mit Optionen anzuzeigen, auf dem Benutzer sich durch alle Optionen klicken müssen, bevor sie an einen Menschen weitergeleitet werden. Chatbots verwenden oft komplexe, komplizierte Arbeitspfade und Interaktionen, um die Produktivität und Effizienz im Back-Office zu verbessern. Dies führt bei Kunden zu einem Ermüdungsszenario vom Typ "Ausfüllen, Auswählen und Klicken", das oft zu Frustration führt, wenn ihr Kontext außerhalb der verfügbaren Menüoptionen liegt. Durch das Ersetzen herkömmlicher Chatbots durch die _Agentische Eingangstür_, die Interaktionen mit natürlicher Sprache verwendet, wird die Arbeit erleichtert und eine menschenähnliche Interaktion ermöglicht.
- **Agentforce Rezept**:
  - Agentforce Service Agent: [Zusammenstellen eines Serviceagenten mit Agentforce Builder](https://trailhead.salesforce.com/content/learn/modules/quick-start-assemble-a-service-agent-with-agentforce-builder)
    - Der im Paket enthaltene Serviceagent verfügt über konfigurierbare Übertragungsfunktionen, die die Übertragung unterstützen:
      - An menschliche Agenten
      - An AI-Agenten
      - An externe Agenten
  - Branchenspezifische Muster, die Codebeispiele enthalten
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Greeter-Pattern.png" alt="Begrüßungsmuster">

- **Reifegrad für Salesforce-Agenten**: Stufe 1 (oder Stufe 0, wenn Sie den vorkonfigurierten Serviceagenten mit integrierter Übertragung und Eskalation verwenden)

### Operatormuster

- **Übersicht**: Das _Bedienermuster_ baut auf dem _Begrüßungsmuster_ auf, indem Anforderungen an den entsprechenden Fachagenten oder an den entsprechenden Mitarbeiter weitergeleitet werden und (sofern erforderlich) verhandelt wird.
- **Ausgabetyp**: Übergabe/Übertragung an die nächste Ressource.
- **Anleitung zur Musternutzung**: Kombinieren Sie marken- und servicespezifische Anweisungen mit Anweisungen dazu, wohin der Benutzer basierend auf dem Intent geleitet werden soll. Definieren Sie Eskalationsressourcen, bei denen es sich um Menschen oder andere Agenten handeln kann.
- **Repräsentativer Anwendungsfall**: Verwenden Sie die _Agentic Front Door_ für Szenarien, in denen ein hoher Grad an Spezialisierung unter menschlichen oder AI-Mitarbeitern besteht.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Operator-Pattern.png" alt="Operatormuster">

- **Reifegrad für Salesforce-Agenten**: Level 2

### Orchestrator-Muster

- **Übersicht**: Das _Orchestrator-Muster_ verwaltet den AI-Agenten "Swarm". Wenn eine Benutzeranforderung eingeht, wird die Äußerung an einen oder mehrere Fachagenten weitergegeben und die Antworten werden dann für den Benutzer aggregiert. Im Gegensatz zum _Operatormuster_ bleibt er der erste Kontaktpunkt.
- **Ausgabetyp**: Sammeln und bereiten Sie Antworten von Mitarbeiteragenten vor.
- **Anleitung zur Musternutzung**: Konfiguriert als primärer Engagierer. Stellen Sie Anweisungen für jeden unterstützenden Mitarbeiteragenten bereit (z. B. einen Priorizer oder ein Domänen-KMU), mit denen der Orchestrierer Äußerungen an ihn weiterleiten kann.
- **Repräsentativer Anwendungsfall**: Verwenden Sie das _Orchestrator Pattern_ als agentische Eingangstür, um Kunden zu unterstützen, die möglicherweise mehrere Themen pro Unterhaltung besprechen müssen, was Lösungen für mehrere Agenten und konsistente Interaktionen erfordert. In einer Architektur mit mehreren Systemen sollten Sie das _Orchestratormuster_ berücksichtigen, um Antworten systemübergreifend und unter Mitwirkung externer Agenten zu koordinieren.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Orchestrator-Pattern.png" alt="Orchestrator-Muster">

- **Reifegrad für Salesforce-Agenten**: Level 3

### Listener/Feed Pattern (Listener/Feed-Muster)

- **Übersicht**: Das _Listener/Feed-Muster_ zeigt Kontext und Statistiken während des Flows einer Unterhaltung an. Der _Listener_ wird während jeder Unterhaltungsrunde ausgelöst, um relevante Informationen für einen Mitarbeiter zu finden und anzuzeigen.
- **Ausgabetyp**: Stellen Sie relevanten Kontext auf der Grundlage von Unterhaltungen bereit, die entsprechend formatiert werden können (z. B. Vergleiche anstellen oder wichtige Punkte hervorheben).
- **Anleitung zur Musternutzung**: Hängen Sie den Listener an einen rundenbasierten Kanal an (z. B. Chat, Voice oder SMS). Definieren Sie Themen für jeden Themenbereich. Der Agent verwendet die Abschrift, identifiziert Themen und ruft Aktionen auf, um relevante Inhalte zu suchen und in einem aktuellen Feed für den Mitarbeiter zu posten.
- **Repräsentativer Anwendungsfall**: Verwenden Sie den _Universal-Assistenten_, um den Kundendienst oder Vertriebsmitarbeiter zu unterstützen.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Listener-Feed.png" alt="Listener/Feed Pattern (Listener/Feed-Muster)">

- **Reifegrad für Salesforce-Agenten**: Level 3

### Muster der Arbeitsumgebung (Radar O'Reilly)

- **Übersicht**: Mit dem _Muster "Arbeitsumgebung (Radar O'Reilly)"_ wird eine reaktionsschnelle Einzelscheibe im Flow einer Unterhaltung verwaltet. Sie verarbeitet jede Äußerung, um Teile des UX mit relevantem Inhalt zu aktualisieren.
- **Ausgabetyp**: Stellen Sie einen relevanten Kontext bereit, der sich in einem Portlet in einer größeren Einzelglasansicht befindet.
- **Anleitung zur Musternutzung**: Ein _Orchestrator-_Agent übergibt Äußerungen an eine Suite von _Themenagenten_. Jeder Themenagent bewertet die Anweisung, um festzustellen, ob eine UX-Aktualisierung erforderlich ist. In diesem Fall werden dynamische Aktualisierungen an die entsprechende LWC übertragen.
- **Repräsentativer Anwendungsfall**: Dies funktioniert wie eine erweiterte Haustür für Agenten.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Workspace-Radar-O-Reilly.png" alt="Muster der Arbeitsumgebung (Radar O&apos;Reilly)">

- **Reifegrad für Salesforce-Agenten**: Level 3

## 7\. Spezialistenmuster

_Spezielle Muster_ fassen tiefes Knowledge oder Fertigkeiten in einer bestimmten Domäne zusammen und werden in der Regel durch _Interaktionsmuster_ orchestriert.

### Answerbot-Muster

- **Übersicht**: Das _Antwortbot-Muster_ ist ein effektives Muster für Self-Service, bei dem GenAI verwendet wird, um die natürliche Sprache für Knowledge Retrieval zu bestimmen, nicht nur Stichwörter.
- **Ausgabetyp**: Zusammengefasstes Knowledge und Verweise/Zitate auf unterstützende Materialien.
- **Anleitung zur Musternutzung**: Organisieren und erfassen Sie zuverlässige Quellmaterialien (z. B. Knowledge Stores oder häufig gestellte Fragen), um den Agenten zu konfigurieren. Positionieren Sie den Agenten auf Unternehmenswebsites oder in internen Portalen. Überwachen Sie Fragen, um Knowledge Lücken zu identifizieren und zu schließen.
- **Repräsentativer Anwendungsfall**: Erleichtern der Suche mit natürlicher Sprache auf einer Unternehmenswebsite, Interagieren mit einem Bot für HR-Vorteile und Bereitstellen von Self-Service-Komponenten für alle Zugehörigen.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Answerbot-Pattern.png" alt="Antwortbot-Muster">

- **Reifegrad für Salesforce-Agenten**: Level 1

### Domänen-KMU-Muster

- **Übersicht**: Bei dem _Muster "Domäne_ – KMU" handelt es sich um ein grundlegendes Muster, das ein Front-End mit natürlicher Sprache für eine Geschäftsdomäne (z. B. Aufträge oder Ansprüche) bereitstellt.
- **Ausgabetyp**: Stellen Sie relevante Inhalte, Themen, Daten und formatierte Informationen zur Domäne bereit.
- **Anleitung zur Musternutzung**: Verwenden Sie dieses Muster, um einen Betreff oder eine Geschäftsdomäne zu verkapseln. Konfigurieren Sie den Agenten mit der Möglichkeit, geeignete CRUD-Vorgänge auszuführen. Stellen Sie diese Agenten über [_Interaktionsmuster_](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/enterprise-agentic-architecture#6-interaktionsmuster) zur Verfügung (z. B. Orchestrierer oder Listener).
- **Repräsentativer Anwendungsfall**: Gatekeeping einer Geschäftsdatendomäne, Bereitstellen eines "Auftragsagenten" oder "Inventaragenten" und Bereitstellen einer Agentenschnittstelle für eine Geschäftsdomäne.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Domain-SME-Pattern.png" alt="Domänen-KMU-Muster">

- **Reifegrad für Salesforce-Agenten**: Level 2

### Vernehmungsmuster

- **Übersicht**: Das _Abfragemuster_ ist ein KMU-Agent, der zu einem Thema abgefragt werden kann, um Kontext aus mehreren Quellen zusammenzustellen und Fragen zu beantworten. Die Schlüsselfunktionen der Agenten sind die Möglichkeit, Kontext abzurufen und Konzepte über einen Inhaltskörper hinweg zu verbinden, wie es ein Mensch nach dem Lesen und Internalisieren des Inhalts tun würde. Dieses Muster mindert die Notwendigkeit der "Drehstuhlintegration".
- **Ausgabetyp**: Stellen Sie Antworten auf Fragen bereit.
- **Anleitung zur Musternutzung**: Es wird häufig als Konsolen-Widget konfiguriert, das mit dem aktuellen Kontext des Benutzers verbunden ist, sodass er direkt Fragen stellen kann. Sie wird auch in Verbindung mit Knowledge-Ressourcen wie häufig gestellten Fragen, Richtlinien und Produktkatalogen verwendet. Kombinieren Sie das _Abfragemuster_ mit Standardaufforderungen, um allgemeine Antworten auf allgemeine Fragen zu skalieren.
- **Repräsentativer Anwendungsfall**: Als Vertragsassistent, Assistent für Vorteilsanfragen oder Facharbeiteragent in Mustern mit mehreren Agenten (z. B. Listener oder Arbeitsumgebung) verwenden.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Interrogator-Pattern.png" alt="Abfragemuster">

- **Reifegrad für Salesforce-Agenten**: Level 2

### Priorisierungsmuster

- **Übersicht**: Das _Priorizer-Muster_ wird verwendet, um eine Reihe von Aufgaben oder Arbeitsobjekten anhand einer definierten Zielsetzung anzuordnen. Sie nutzt GenAI für qualitative Analysen, unstrukturierte Datenanalysen oder integrative Analysen über mehrere Datendomänen hinweg.
- **Ausgabetyp**: Stellen Sie generative Statistiken bereit.
- **Anleitung zur Musternutzung**: Verwenden Sie natürliche Sprache, um die gewünschten Qualitäten für die Priorisierung zu beschreiben. Hausarrest für den Agenten mithilfe einer Reihe auswählbarer Optionen. Kombinieren Sie sie mit dem Listener-Muster, um eine anpassungsfähige "Next Best Action" im Arbeitsablauf zu erstellen.
- **Repräsentativer Anwendungsfall**: Verwenden Sie sie als Generator für _Next Best Action_ oder als spezialisierten Mitarbeiteragenten in langfristigen Mustern oder Mustern mit mehreren Agenten.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Prioritizer-Pattern.png" alt="Priorisierungsmuster">

- **Reifegrad für Salesforce-Agenten**: Level 2

## 8\. Dienstprogramm- und Datenmuster

_Dienstprogrammmuster_ führen bestimmte, wiederholbare Aufgaben aus, die andere Agenten oder Prozesse unterstützen.

### Generatormuster

- **Übersicht**: Das _Generatormuster_ ist ein grundlegendes Muster zum Erstellen neuer Inhalte (z. B. Kundenvorgangszusammenfassungen oder E-Mail-Entwürfe) aus vorhandenen Eingaben und Standards. Sie wird oft als Aufforderung implementiert und kann in andere Agenten eingebettet werden.
- **Ausgabetyp**: Stellen Sie generierten Inhalt bereit, der dem angeforderten Format und Intent entspricht.
- **Anleitung zur Musternutzung**: Das _Generatormuster_ kann in den meisten anderen Mustern oder als eigenständiges Muster verwendet werden. Kontext kann über die Anforderung, die Hydration während der Ausführung oder zusätzliche Anreicherungsschritte bereitgestellt werden.
- **Repräsentativer Anwendungsfall**: Stellen Sie QBRs Kundenvorgangszusammenfassungen, E-Mail-Entwürfe, Knowledge-Artikel oder Vorschläge/Antworten bereit.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Generator-Pattern.png" alt="Generatormuster">

- **Reifegrad für Salesforce-Agenten**: Level 1

### Datenweiterleitungsmuster

- **Übersicht**: Bei dem _Muster "Datenweiterleitung_" handelt es sich um ein autonomes Hintergrundmuster, das einen agentenbasierten Schritt in Datenvorgänge einführt, um eine konsistente Datenqualität, Konformität und Anreicherung zu gewährleisten.
- **Ausgabetyp**: Geben Sie vor dem Speichern aktualisierte Datensatz- und Datenfelder an.
- **Anleitung zur Musternutzung**: Betten Sie die Datenqualität zum Zeitpunkt der Datenerstellung ein, indem Sie Datenverwalter hinzufügen, die Flows vor dem Speichern von Daten auslösen. Hilft, die konsistente Anwendung von Kategorisierungs-, Zusammenfassungs- und Statusdaten sicherzustellen.
- **Repräsentativer Anwendungsfall**: Gewährleistung konsistenter Aktualisierungen des Pizza-Tracker-Stils, Anreicherung von Accountdaten und Beseitigung nicht übereinstimmender Postleitzahlen und Adressen.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Data-Steward-Pattern.png" alt="Datenverwaltungsmuster">

- **Reifegrad für Salesforce-Agenten**: Level 2

### Zen Data Gardener Pattern (Muster für Zen-Datengärtner)

- **Übersicht**: Bei dem _Zen Data Gardener-Muster_ handelt es sich um ein geplantes Hintergrundmuster, das zum Pflegen und Standardisieren von Daten verwendet wird und kostengünstige Argumente nutzt, um Daten in anderen nicht verbundenen Datendomänen zu validieren, anzureichern und zu konformisieren.
- **Ausgabetyp**: Stellen Sie aktualisierte Datensätze und/oder Datenverwaltungsaufgaben bereit.
- **Anleitung zur Musternutzung**: Verwenden Sie das Muster, um eine regelmäßige, regelmäßige Datenüberprüfung und -validierung zu ermöglichen. Planen Sie den Agenten bei sich langsam ändernden Daten in einem langsamen Rhythmus (beispielsweise monatlich). Kombinieren Sie sie mit dem [Datenverwaltungsmuster](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/enterprise-agentic-architecture#datenweiterleitungsmuster), um Vorgänge zur Datenqualität in Zukunft und im Nachhinein bereitzustellen.
- **Repräsentativer Anwendungsfall**: Sicherstellung der Abstimmung zwischen verkauften Vorteilen und dem Anspruchssystem sowie regelmäßige Validierung von Maklerlizenzen für nationale Register.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Zen-Gardener-Pattern.png" alt="Zen Data Gardener-Muster">

- **Reifegrad für Salesforce-Agenten**: Level 4

### Konfiguratormuster

- **Übersicht**: Das _Konfiguratormuster_ generiert Konfigurationsartefakte (z. B. SQL/SOQL, JSON und CSVs) aus den Anforderungen der natürlichen Sprache. Sie kann auch umgekehrt ausgeführt werden, um eine vorhandene Konfiguration anhand von Anforderungen zu validieren.
- **Ausgabetyp**: Stellen Sie aktualisierte Datensätze, Datenverwaltungsaufgaben oder Erstellungsprobleme/Fehler für Korrekturen bereit.
- **Anleitung zur Musternutzung**: Verwenden Sie bestimmte Standards, Richtlinien oder Beispiele für den Agenten. Konfigurieren Sie Erstellungsanforderungen mithilfe von Quellen wie Verträgen oder Produktspezifikationen. Verbinden Sie das _Konfiguratormuster_ mit dem Zielsystem, um die generierte Konfiguration zu übertragen.
- **Repräsentativer Anwendungsfall**: Generieren von Produktkonfigurationsdatensätzen für Krankenversicherungsprodukte und Validieren von Vertrags-/Zahlungsbedingungen für Gesundheitsanbieter.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Configurer-Pattern.png" alt="Konfiguratormuster">

- **Reifegrad für Salesforce-Agenten**: Level 4

### Richter- und Jurymuster

- **Übersicht**: Das _Muster "Richter und Jury_" wurde entwickelt, um Halluzinationen zu minimieren, indem ein Ensemble von "Juror"-Agenten und ein "Richter"-Agent verwendet wird, die die Kongruenz der Antworten bewerten, um sicherzustellen, dass sie materiell konsistent und fundiert sind.
  - Der _Ensemble-Ansatz_ ist in Agentforce und das Atlas Reasoning-Modul eingebettet, um die Richtigkeit und Relevanz von Antworten zu ermitteln. Das _Muster "Richter und Jury_" baut auf dieser Fähigkeit auf, wenn es auf eine hohe Genauigkeit ankommt.
  - Die Kombination aus _Datengrundlage_ (z. B. "Ihre Antwort in diesen Datensätzen/Dokumenten finden") und _Aufforderungstechnik_ (z. B. "Antwort nur zurückgeben, wenn sie in diesen Datensätzen gefunden wird" oder "Antwort anhand dieser externen Quelle validieren") sind ebenfalls effektive Möglichkeiten, Halluzinationen zu minimieren.
- **Ausgabetyp**: Stellen Sie generative Statistiken bereit.
- **Anleitung zur Musternutzung**: Wird verwendet, wenn ein starker Bedarf an konsistenten und fundierten generativen Ausgaben besteht. Ein _Richteragent_ stellt eine begründete Aufforderung zusammen und übergibt sie an zwei oder mehr _Juroragenten_. Anschließend bewertet der Richter die Antworten. Verwenden Sie für optimale Ergebnisse für jeden Juroragenten unterschiedliche Modelle (beispielsweise eines von OpenAI und ein anderes von Anthropic).
- **Repräsentativer Anwendungsfall**: Stellen Sie faktenbasierte Antworten mit hoher Genauigkeit bereit, um Halluzinationen zu minimieren.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Jury-Pattern.png" alt="Urteil und Jurymuster">

- **Reifegrad für Salesforce-Agenten**: Level 2

### Modell des Modellmusters

- **Übersicht**: Das _Muster "Modell von Modellen_" nutzt mehrere Expertenagenten, um eine Vielzahl von Perspektiven zu generieren, und extrahiert dann den Konsens. Im Gegensatz zum [Muster "Richter & Jury](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/enterprise-agentic-architecture#richter--und-jurymuster)" umfasst dieses Muster mehrere Standpunkte, um den Reichtum zu steigern.
  - Dieses Muster kann auch als Expertenpanel-Muster bezeichnet werden, wenn Expertenmodelle mit unterschiedlichen Standpunkten (Points of View, POV) vorhanden sind, auf die möglicherweise getippt werden kann.
  - Im Gegensatz zum Muster "Richter und Jury", bei dem sichergestellt werden soll, dass die Agentenantwort auf einer allgemein zugänglichen "Wahrheit" konvergiert, erweitert das _Modellmuster_ den Umfang der Antwort, indem die Vielfalt in der Agentenumgebung genutzt wird.
  - Bei diesem Muster wird davon ausgegangen, dass es zusätzliche Agenten mit einem unterschiedlichen POV gibt. In einer Umgebung mit mehreren Organisationen, mehreren Agenten oder einer Umgebung mit mehreren vom Anbieter bereitgestellten Agenten über mehrere Tech-Stacks hinweg bietet das _Modellmuster_ beispielsweise eine Struktur für die Integration mehrerer POVs.
  - Berücksichtigen Sie bei der Betrachtung dieses Musters auch andere, oft leichtere Ansätze:
    - Statt mehrere Expertenagenten zu definieren, geben Sie mehrere Eingabeaufforderungen an und lassen Sie das System als Ensemble von Eingabeaufforderungen arbeiten.
    - Nutzen Sie die Kontextbildung durch Aktionen, die auf kontextabhängige Daten zugreifen.
- **Ausgabetyp**: Stellen Sie generative Statistiken bereit.
- **Anleitung zur Musternutzung**: Die Rolle eines _Aggregator-_Agenten besteht darin, ein umfangreiches POV zu erstellen und zurückzugeben, das auf den Schlüsselkonzepten basiert, die die Modellagenten zurückgegeben haben. Modellagenten bestimmen eine Antwort anhand ihres eindeutigen POV.
- **Repräsentativer Anwendungsfall**: Wird in Situationen verwendet, in denen die Kombination unterschiedlicher Standpunkte von Vorteil sein kann, um die Qualität der Antworten zu verbessern.
  Beispielsweise kann eine agentische Umgebung mit mehreren Systemen, in der privilegierte Agenten (beispielsweise ein _ERP-Agent_) über ein wertvolles und anderweitig nicht zugängliches POV verfügen.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Model-of-Models-Pattern.png" alt="Modell des Modellmusters">

- **Reifegrad für Salesforce-Agenten**: Level 2

## 9\. Langfristige Prozessmuster

Mit _langfristigen Prozessmustern werden_ Prozesse verwaltet, die über einen längeren Zeitraum auftreten und mehrere Schritte und Akteure umfassen.

### Project Manager Pattern

- **Übersicht**: Das _Projekt-Manager-Muster_ ist ein komplexes Muster, das ein langfristiges Projekt überwacht. Sie koordiniert Aktivitäten, verfolgt den Abschluss, benachrichtigt Benutzer und stellt den Projektstatus für Beteiligte dar.
- **Ausgabetyp**: Es gibt mehrere Ausgaben (z. B. Kundenvorgänge, Aufgaben, Statusaktualisierungen und Benachrichtigungen).
- **Anleitung zur Musternutzung**: Als Schirmmuster zur Unterstützung regelmäßiger, wiederholter Aktivitäten in mehreren Schritten. Das _Projekt-Manager-Muster_ verwendet eine Eingabevorlage/-skizze eines Projekts, einschließlich Aufgaben, Rollen und Abhängigkeiten. Anschließend werden Kundenvorgänge und Aktivitäten instanziiert und Benutzern zugewiesen.
- **Repräsentativer Anwendungsfall**: Zur Verwendung für die Accountinstallationsverwaltung und das Engagement im Unternehmensvertrieb.
- **Diagramm**:
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Project-Manager-Pattern.png" alt="Projektmanagermuster">

- **Reifegrad für Salesforce-Agenten**: Level 4

## 10\. Enterprise-Orchestrierungsarchetypen

Während Muster Agentenrollen beschreiben, definieren _Orchestrierungsarchetypen_ die Blaupausen auf Systemebene für die Zusammenarbeit einer Agentenflotte. Diese Archetypen verdeutlichen die Rolle von _Agentforce_ als Orchestrierungshirn und _MuleSoft_ als universeller Konnektor und Adapter.

**Archetyp 1: SOMA (Single Org, Multiple Agents)**

- **Definition**: Mehrere Agenten arbeiten in einer Salesforce-Organisation zusammen, die freigegebene Governance und Daten verwendet.
- **Architektur-Flow**: In Agentforce fungiert ein _Supervisor-Agent_ als zentrale Tür und leitet Anforderungen an _Fachagenten_ in der Organisation weiter. Für externe Funktionen verwenden Agenten den _Agentforce MCP Client_, wobei MuleSoft als MCP-Wrapper für nicht MCP-fähige APIs fungiert.
- **Wichtige Überlegungen**: Dieses Muster zentralisiert die Orchestrierungslogik in Salesforce (ähnlich wie im CRM-Kontext und in Data 360), um die einheitliche Verwaltung, Identität, Berechtigungen und Beobachtbarkeit beizubehalten.

**Archetyp 2: MOMA (Multi-Org, Multiple Agents)**

- **Definition**: Agenten arbeiten über mehrere Salesforce-Organisationen hinweg zusammen, was eine sichere Koordination über Daten- und Berechtigungsgrenzen hinweg erfordert.
- **Architektur-Flow**: Ein _Supervisor-Agent_ in einer Organisation delegiert eine Aufgabe über das standardisierte _Agent-zu-Agent_-Protokoll an einen Agenten in einer anderen Organisation. Durch diesen Handshake werden Trust auf Organisationsebene, der Benutzeridentitäts-Flow und der freigegebene Unterhaltungskontext sichergestellt.
- **Wichtige Überlegungen**: Durch dieses Muster wird die Organisationsautonomie gewahrt und gleichzeitig unternehmensweite Workflows ermöglicht, was eine Grundlage für kohärente Agentenvorgänge in komplexen Anwesen mit mehreren Organisationen bietet.

**Archetyp 3: Multi-Vendor A2A (Salesforce-geführte Orchestrierung)**

- **Definition**: Ein _Supervisor-Agent_ in Salesforce koordiniert über das A2A-Protokoll eine Mischung aus Salesforce-nativen Agenten und Agenten anderer Anbieter (z. B. Google/Vertex oder LangGraph).
- **Architektur-Flow**: Der _Supervisor-Agent_ verarbeitet die Anforderung und orchestriert einen Plan, wobei interne und externe Anbieteragenten über das A2A-Protokoll aufgerufen werden. Bei externen Systemen, die nicht A2A-fähig sind, kann _MuleSoft_ eine "leichte Agentenfassade" freilegen, die das vorhandene Tool umschließt und mit dem A2A kommuniziert.
- **Wichtige Überlegungen**: Durch diesen Archetyp bleibt das Orchestrierungshirn in der Nähe von CRM und Data 360, indem A2A verwendet wird, um saubere, regelbare Kompositionen ohne separate Orchestrierungsstufe zu erstellen.

**Archetyp 4: Multi-Vendor A2A (MuleSoft-geführte Orchestrierung)**

- **Definition**: Die Orchestrierung wird über einen Nicht-Salesforce-Eingangspunkt initiiert, für den ein neutraler externer Orchestrierer die Argumentation und Weiterleitung ausführen muss.
- **Architektur-Flow**: Ein _Benutzeroberflächenagent_ in einem externen System leitet die Anforderung an einen Orchestrierungsservice (konzipiert als _MuleSoft Conductor_) weiter, der den Intent interpretiert und die Aufgabe plant. Anschließend leitet der Leiter Anrufe mithilfe von A2A an Anbieteragenten weiter, einschließlich Agentforce Agenten für CRM- oder Serviceaktionen.
- **Wichtige Überlegungen**: Dieses Muster gilt für Nicht-Salesforce-Eintrittspunkte, bei denen ein neutraler Orchestrierer architektonisch vorzuziehen ist. Sie behält die Benutzeroberfläche im Domänensystem bei und zentralisiert gleichzeitig Argumentation, Governance, Richtlinie und Beobachtbarkeit in MuleSoft.

## 11\. Lösungszusammenstellung: Erstellen von Mustern

Diese individuellen Muster und Orchestrierungsarchetypen sind architektonische Bausteine, die zu durchgängigen Lösungen zusammengesetzt werden sollen. Die Karte der Agentenlösung dient zur Visualisierung der Verdrahtung dieser Komponenten.

- Eine _Mitgliederservicelösung_ für einen Gesundheitsanbieter ist eine Standardimplementierung des SOMA-Archetyps. Es verwendet einen Answerbot für anonyme Benutzer, einen _Orchestrator_ für authentifizierte Mitglieder und mehrere _Domänen-KMU-Agenten_ (z. B. Kundenvorgang, Ansprüche und Vorteile), um bestimmte Anforderungen zu bearbeiten.
- Bei einem _B2C-Brokerportal_ handelt es sich um eine komplexe Zusammensetzung, die einen Portal-_Orchestrator-_Agenten verwendet, um einen langfristigen _Projektmanager-Agenten_ für einen RFP-Prozess aufzurufen, der wiederum _Headless-_, _Datenweiterleitungs-_ und _Abfrageagenten_ für Back-Office-Datenvorgänge verwendet.

## 12\. Fazit

Eine Methode für agentische Designmuster bietet die Architekturdisziplin, die zum Erstellen robuster, skalierbarer und wartungsfreundlicher Enterprise AI-Systeme erforderlich ist. Durch die Aufschlüsselung der Komplexität und die Förderung der Modularität ermöglichen diese Muster es Architekten, zuverlässige, vorhersehbare agentische Lösungen bereitzustellen.

Die Auswahl des Orchestrierungsarchetyps ist eine strategische Entscheidung, die darauf basiert, wo Benutzer arbeiten, wo sich der Kontext befindet und wie das Unternehmen die Interaktion zwischen Menschen, Agenten und Systemen steuert. Indem Architekten die Unterscheidung zwischen der Erstellung von Agenten und deren Orchestrierung verstehen und offene Protokolle wie _MCP_ und _A2A_ nutzen, können sie nicht mehr nur isolierte Bots erstellen, sondern auch ein kohärentes, gesteuertes und verteiltes unternehmensorientiertes System entwickeln. Dieser Ansatz bietet eine gemeinsame Sprache und eine Reihe wiederverwendbarer Blaupausen zum Erstellen einer nachhaltigen Agentenarchitektur.

## Anhang: Lösungskarten und Systemarchitekturen

Dieser Anhang enthält konkrete Beispiele dafür, wie Agentenmuster zu Lösungen auf Systemebene zusammengesetzt werden.

### Anlage A: Beispiel für eine grundlegende Musterzusammensetzung

In diesem Diagramm wird veranschaulicht, wie fünf grundlegende Muster miteinander verdrahtet werden können, um einen gemeinsamen Kundendienst-Workflow zu erstellen.
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Starter-Patterns.png" alt="Grundlegende Musterzusammensetzung">

1. **Answerbot**: Ein anonymer Benutzer stellt eine Frage, die von einem Knowledge-basierten Agenten bearbeitet wird.
2. **Operator**: Die Frage eines Mitarbeiters wird von einem Operator geprüft, der die Unterhaltung ausfüllt und sie an einen spezialisierteren Agenten übergibt.
3. **Orchestrator**: Ein authentifizierter Benutzer (SF-Benutzer) interagiert mit einem Orchestrierer, der mehrere Agenten koordiniert, um eine Anfrage zu bearbeiten, die potenziell vielfältig ist.
4. **Domänen-KMU**: Fachagenten (z. B. HR-Agenten oder Vorteilsagenten) werden vom Orchestrierer aufgerufen, Themenaktualisierungen durchzuführen und bestimmte Daten abzurufen.
5. **Generator**: Dienstprogrammagenten werden verwendet, um Accountdetails zusammenzufassen oder einen Kundenvorgang nach Abschluss der Interaktion abzuschließen.

### Anlage B: Zuordnung der Agentenlösung – Mitgliederservices

Diese Lösungszuordnung enthält Details zu einer Agentenarchitektur für einen Mitgliedsserviceanwendungsfall, die die Zusammensetzung mehrerer Muster veranschaulicht.

- **Benutzerprofile**: Die Lösung bietet drei verschiedene Benutzertypen: Anonymer Benutzer, authentifiziertes Mitglied und SF-Benutzer (beispielsweise ein menschlicher Kundendienstmitarbeiter).
- **Interaktionsmuster**: Ein _Antwortbot_ verarbeitet anonyme "Find-A-Doc"-Abfragen, während ein Orchestrator (Agentic Front Door) authentifizierte Benutzeranfragen verwaltet. Ein _Listener/Feed-Muster_ unterstützt den SF-Benutzer.
- **Wiederverwendung von Domänenagenten**: Spezialisierte _KMU-Agenten für Domänen_ (z. B. Kundenvorgangsagent, Anspruchsagent oder Vorteilsagent) werden in verschiedenen Interaktions-Flows wiederverwendet.
- **Autonom und unterstützend**: Das System kombiniert _autonome Agenten_ (zur direkten Benutzerinteraktion) und _assistierende Agenten_ (zur Erweiterung der menschlichen Kundendienstanforderungen).
- **Datenquellen**: Die Architektur integriert eine Mischung aus öffentlichen und Unternehmensdatenquellen, wobei _Data 360_ und _MuleSoft_ für die Konnektivität umfassend verwendet werden.

<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Member-Services-Example.png" alt="Beispiel für Mitgliederservices">

### Anlage C: Systemarchitektur – Kontaktcenter

In diesem Diagramm wird eine logische Architektur für eine Lösung mit assistierender AI in einem Kontaktcenter veranschaulicht, die in Funktionsebenen organisiert ist.

- **Orchestratoragenten**: Verwalten Sie Benutzererfahrungen für verschiedene Personas (z. B. Anonym, Externes Mitglied oder Kundendienstmitarbeiter) und orchestrieren Sie den gesamten Interaktions-Flow.
- **Mitarbeiteragenten**: _Mehrere KMU-Agenten_ konzentrieren sich auf Kerngeschäftsdomänen wie Knowledge, Kundenvorgang/Ansprüche/Leistungen und Anbieterverzeichnis. Ein _Next Best Action_-Agent ist ebenfalls enthalten.
- **Dienstprogrammagenten**: Führen Sie bestimmte wiederverwendbare Aufgaben wie "Übersetzung", "Kundenvorgangsnachbearbeitung" und "Anrufzusammenfassung" aus.
  Integrations- und Kernsysteme: Das gesamte Agentensystem ist über eine plattformübergreifende Integrationsebene mit unstrukturierten Datenressourcen, strukturierten Datenressourcen und zentralen Unternehmenssystemen verbunden.
- **Governance**: Eine Governance-Ebene bietet die Beobachtbarkeit, Auswertung und Verwaltung der von den Agenten verwendeten LLMs/SLMs.
  <img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Contact-Center.png" alt="Kontaktcenter-Systemarchitektur">

### Anlage D: Zuordnung der Agentenlösung – Maklerportal

Diese Lösungskarte enthält Details zu einer komplexen, langfristigen Agenteninteraktion für ein Portal für B2B-Krankenversicherungsmakler. Das Modell enthält einen _Portalagenten_ (_Orchestrator_), der dem Makler den Weg durch mehrere Schritte erleichtert (z. B. das Senden eines Angebots und das Empfangen eines Angebots). Dieser Orchestrierer ruft einen _Projektmanager-_Agenten auf, der wiederum mehrere Headless-Agenten für die Back-Office-Datenqualität und -Transformationen koordiniert, beispielsweise einen RFP-Extraktor, eine Zensustransformation und eine Datenweiterleitung.
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Broker-Portal-Example.png" alt="Maklerportal – Agentische Lösungskarte">

### Anlage E: Systemarchitektur – B2C-Broker-Agenten

Dieses Diagramm zeigt eine logische Architektur für eine B2C Broker-Lösung, die einen ähnlichen mehrschichtigen Ansatz wie das Kontaktcenter zeigt. Sie umfasst _Orchestrator-Agenten_ für unterschiedliche Benutzer-Personas, wiederverwendbare _Mitarbeiter-Agenten_ für wichtige Domänen (z. B. Knowledge, Mitgliederservices oder Provisionen) und _Dienstprogramm-Agenten_ für bestimmte Funktionen wie Übersetzung und Zusammenfassung.
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Broker-Agents.png" alt="B2C-Broker-Agentensystemarchitektur">

### Anlage F: Systemarchitektur – Anbietervertrag

Dieses Diagramm zeigt eine logische Architektur für eine Lösung vom Typ "Anbietervertrag". _Orchestrator-_Agenten verwalten vollständige Interaktionen, _Mitarbeiter-Agenten_ verwalten bestimmte Intents in einer Domäne (beispielsweise einen Agenten für KMU im Vertragswesen) und _Dienstprogramm-_Agenten erledigen diskrete Aufgaben wie das Vergleichen von Verträgen oder das Generieren von Statistiken.
<img style="border:1px solid #e5e5e5;margin:2rem 0rem" src="https://a.sfdcstatic.com/developer-website/prod/images/architect/Ent-Agentic-Design-Patterns-Provider-Contracting.png" alt="Architektur des Vertragserstellungssystems für Anbieter">

### Anlage G: Übersichtstabelle für Interaktionsmuster

In der folgenden Tabelle sind verschiedene wichtige Interaktionsmuster, typische Benutzererfahrungen und primäre Architekturzwecke zusammengefasst.

<table class="tools-table"><tbody><tr><th>Muster</th><th>Benutzererfahrung (UX)</th><th>Zweck</th></tr>
  <tr><td class="check-col">Begrüßung</td><td>Turn-by-Turn-Text (Chat, Voice, SMS usw.), der mit der Übertragung der Interaktion an einen Menschen endet</td><td class="check-col">Hierbei handelt es sich um ein einfaches Muster, das verwendet wird, um den Benutzer-Intent zu bestimmen und den Benutzer dann an den entsprechenden menschlichen Agenten weiterzuleiten.</td></tr>
  <tr><td class="check-col">Operator</td><td>Turn-by-Turn-Text (Chat, Voice, SMS usw.), der mit der Übertragung der Interaktion an einen menschlichen oder spezialisierten Agenten endet</td><td class="check-col">Damit werden Anforderungen an die entsprechenden Hybridagenten weitergeleitet. Aufbauend auf der Begrüßung handelt es sich um ein einfaches Muster, das den Intent aushandelt und die Interaktion dann an einen spezialisierten menschlichen oder AI-Agenten überträgt.</td></tr>
  <tr><td class="check-col">Orchestrator</td><td>Turn-by-Turn-Text (Chat, Voice, SMS usw.) mit dem Responder, der Antworten von Spezialisten sammelt, aggregiert und an die Benutzeroberfläche zustellt</td><td class="check-col">Dies wird verwendet, um einen verwalteten AI-Agenten "Bearbeiten als Team" zu koordinieren, der im Laufe der Unterhaltung auf eine Unterhaltung antwortet. Ein Orchestrator-Agent leitet den Text jedes Zuges an einen oder mehrere Fachagenten weiter und aggregiert dann die Antworten aus jedem einzelnen.</td></tr>
  <tr><td class="check-col">Answerbot</td><td>Eingabeaufforderung und Antwort</td><td class="check-col">Hierbei handelt es sich um eine Oberfläche mit natürlicher Sprache, auf der Knowledge Ressourcen, häufig gestellte Fragen, Richtlinien usw. zum Erstellen von Antworten verwendet werden.</td></tr>
  <tr><td class="check-col">Interrogator</td><td>Eingabeaufforderung und Antwort</td><td class="check-col">Hierbei handelt es sich um eine Oberfläche mit natürlicher Sprache, die verwendet wird, um Fragen in einer bestimmten Domäne oder einem bestimmten Bereich zu stellen.</td></tr>
  <tr><td class="check-col">Listener / Feed</td><td>Turn-by-Turn-Text (Chat, Voice, SMS usw.), der mit dem Orchestrierungsmuster endet, das einen linearen Feed einspeist</td><td class="check-col">Dadurch werden Kontext und Statistiken im Unterhaltungsfluss angezeigt.</td></tr>
  <tr><td class="check-col">Arbeitsumgebung (Radar O'Reilly)</td><td>Turn-by-Turn-Text (Chat, Voice, SMS usw.), der mit einem adaptiven Heads-up-Display mit einem einzigen Glasfenster endet</td><td class="check-col">Dies wird zum Verwalten einer reaktionsfähigen Einzelscheibe im Unterhaltungsfluss verwendet.</td></tr>
</table>

## Über die Autoren

David Harshbarger ist ein erfolgreicher Unternehmer und Technologieführer, der für viele führende Software-Unternehmen gearbeitet hat und Lösungen entwickelt hat, die die Details der Architektur mit den Details des Unternehmens in Einklang bringen, sodass Technologen mit ihrer Enable-Technologie arbeiten, nicht gegen sie. Heute arbeitet David als Principal Enterprise Architect bei Salesforce und unterstützt Health & Life Sciences.

Chacha Choudhury ist ein hochqualifizierter und visionärer IT-CTO/Chief Architect mit jahrzehntelanger Erfahrung, der derzeit als Principal Enterprise Architect das Salesforce Architecture Program und die Global Community of Architects leitet. Er ist für seine Expertise bei der Festlegung unternehmensweiter Technologiestrategien, der Förderung der Architekturmodernisierung und der Pionierarbeit bei innovativen Lösungen, einschließlich generativer AI und Anwendungen mit Agenten-AI, bekannt.
