---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: c51c8830afd5920ed7cb075714a2651cae27ce6712893ee7b48997bba8372acd
title: Verwenden von MuleSoft und Informatica
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/fundamentals/guides/integration-informatica-mulesoft.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/integration-informatica-mulesoft.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: c1f041af302e0370689fe1d644e33823576cb0bbcfbc1636d7ec1e7f6570e59b
products:
  - Fundamentals
  - Architect Site Content Repo
updated_at: 2026-04-01T00:00:00Z
---
# Verwenden von MuleSoft und Informatica: "Besser zusammen"

Dieses Dokument bietet ein Framework für die Echtzeit-Anwendungskonnektivität und die Datenverwaltung mit MuleSoft und Informatica.

## Ein Framework für die Echtzeitanwendungskonnektivität und Datenverwaltung

## Übersicht

MuleSoft und Informatica bilden die Grundlage für eine moderne, leistungsstarke Integrationsstrategie. Beide befinden sich im selben Ökosystem, lösen jedoch unterschiedliche architektonische Herausforderungen. Führende Unternehmen stellen diese Plattformen zusammen bereit, um ein umfassendes Framework für bessere Zusammenarbeit zu erstellen, das das gesamte Spektrum der Daten- und Anwendungsanforderungen abdeckt.

Die agilsten Organisationen können die Datenverwaltung von der Anwendungskonnektivität trennen. MuleSoft und Informatica fungieren als spezialisierte Partner. MuleSoft bietet sichere, leistungsfähige und interaktive Anwendungserfahrungen über eine servicebasierte Architektur, während Informatica Datenintegrität, Qualität und Governance in großem Umfang sicherstellt. Architekten nutzen beides, um das richtige Modul auf das richtige Integrationsmuster anzuwenden und so die Leistung und die langfristige Skalierbarkeit zu optimieren.

## Produkte im Umfang

<table style="border:none;width:100%">
  <tbody>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/mulesoft-new.png" alt="MuleSoft"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.salesforce.com/mulesoft/">MuleSoft</a> ist die führende Integrationsplattform von Salesforce. Dadurch können Organisationen Anwendungen, Daten und Geräte lokal und Cloud-Umgebungen miteinander verbinden. MuleSoft bietet der IT die Tools, um Daten systemübergreifend freizugeben, skalierbare Integrations- und Automatisierungs-Frameworks zu entwickeln und differenzierte, verbundene Erfahrungen in kürzester Zeit zu erstellen.</td>
    </tr>
    <tr style="border:none">
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/informatica.png" alt="Informationen"></td>
      <td style="vertical-align:middle;border:none;padding:0.25rem 0"><a href="https://www.informatica.com/salesforce.html">Informatica</a> ist eine führende Plattform für die Verwaltung und Integration von Unternehmensdaten. Sie hilft Organisationen beim Sammeln, Verwalten, Integrieren und Analysieren von Daten aus verschiedenen Quellen. Es verwendet ETL-Prozesse (Extract, Transform, Load), um die verbundenen, zuverlässigen Daten bereitzustellen, die für moderne Analysen und autonome AI-Agenten erforderlich sind.</td>
    </tr>
  </tbody>
</table>

## Takeaways

**Nutzen Sie MuleSoft und Informatica als spezialisierte Partner.** MuleSoft und Informatica sind zwei Grundpfeiler einer modernen Integrationsstrategie. Anspruchsvolle Unternehmen erfordern beides, um komplexe architektonische Anforderungen zu erfüllen. Diese Plattformen bieten maximalen Wert, wenn sie parallel verwendet werden. Dieser kombinierte Ansatz entkoppelt die Anwendungskonnektivität von der Datenverwaltung und stellt sicher, dass Architekten die richtige Plattform und das richtige Muster für die langfristige Skalierbarkeit auswählen.

**MuleSoft-Leads zu Anwendungskonnektivitätsmustern:**

* **API-Vermittlung und -Governance in Echtzeit**: MuleSoft bietet die Grundlage für einen API-geführten Konnektivitätsansatz. Sie verwaltet und schützt synchrone und asynchrone Interaktionen über Erfahrungs-, Prozess- und System-APIs.

* **Ereignisverarbeitung und -orchestrierung**: MuleSoft verwendet und veröffentlicht Ereignisse in Salesforce und externen Warteschlangen. Sie orchestriert komplexe Geschäftsprozesse in mehreren Schritten, bei denen Kontrollfluss, Latenz und Transaktionsrichtigkeit entscheidend sind.

* **Transaktionszuverlässigkeit:** MuleSoft gewährleistet die Datenintegrität bei kurzlebigen Transaktionen (beispielsweise beim Erstellen eines Kundendatensatzes über CRM- und ERP-Systeme hinweg), bei denen Fehler eine sofortige Wiederherstellung oder eine spezielle Fehlerbehandlung erfordern.

* **AI-Agent und Workflow-Automatisierung:** MuleSoft Agent Fabric unterstützt mehrere Säulen für das Unternehmen für Agenten – Erkennung, Orchestrierung, Governance und Beobachtbarkeit – mit Produkten, die in seiner MuleSoft Anypoint-Plattform enthalten sind.

**Informatica-Leads zu Datenverwaltungsmustern.**

* **Datenbewegung und -transformation im großen Umfang**: Informatica optimiert Prozesse vom Typ "Extrahieren", "Umwandeln", "Laden" (ETL) oder "Extrahieren, Laden, Umwandeln" (ELT) für massive Datensets – die traditionelle Domäne der Data Warehousing- und Data-Lake-Aufnahme.

* **Datenqualität, Herkunft und Unternehmensführung**: Informatica bietet Funktionen für die Datenqualität und Profilerstellung auf Unternehmensebene. Sie verfolgt die Datenherkunft von der Quelle bis zum Verbrauch und erzwingt langlebige Datenverwaltungsrichtlinien im gesamten Unternehmen.

* **Master Data Management (MDM) (Masterdatenverwaltung)**: Informatica erstellt und verwaltet die "Single Source of Truth" (Single Source der Wahrheit) wichtiger Datenentitäten (Kunde, Produkt, Lieferant und andere), indem Daten aus verschiedenen Systemen konsolidiert werden.

**Integrationsstrategie**: Bei Auswahl von MuleSoft oder Informatica muss ein Unternehmen zunächst die für den Anwendungsfall erforderliche Integrationsstrategie bewerten. Sie müssen bewerten, ob das Projekt die Datenkonsistenz oder die Serviceoffenlegung priorisiert. Anhand der Antwort wird bestimmt, welche Plattform die Grundlage für das Integrationsfunktions-Framework bildet.

**Plattformauswahl**: Architekten müssen die primäre Anforderung des Anwendungsfalls auswerten. Interaktive Prozesse, die aus unabhängigen Services bestehen, erfordern MuleSoft. Umgekehrt ist für die Bewegung, Transformation und Verwaltung von Massendaten Informatica erforderlich. Komplexe Architekturen erfordern möglicherweise beides.

## MuleSoft und Informatica: Besser zusammen

Unternehmen müssen zwei wichtige Anforderungen erfüllen, um in der neuen Agentenära erfolgreich zu sein:

1. **Dynamische Konnektivität:** Hier zeichnet sich MuleSoft aus. Sie stellt die Echtzeit-Orchestrierungsebene bereit. Sie verwaltet die zustandsbasierte Verbindung von Anwendungen, APIs und Agenten zur Unterstützung von Geschäftsprozessen. Mit MuleSoft kann das gesamte Ökosystem sofort auf einen Geschäftsmoment reagieren.
2. **Vertrauenswürdiger Kontext (zuverlässige Daten):** Das ist die Stärke von Informatica. Informatica stellt die Datenverwaltungsebene bereit. Sie führt eine umfangreiche Datenerfassung und -replikation durch und bietet gleichzeitig die entscheidende Trust Layer, die die hohe Qualität und Zuverlässigkeit der Daten steuert, beherrscht und sicherstellt.

<img src="https://architect.salesforce.com/ns-assets/better-together-slide.png" alt="Diagramm &apos;MuleSoft und Informatica besser zusammen&apos;" style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem" />

In den folgenden Abschnitten wird gezeigt, wie MuleSoft und Informatica in den wichtigsten grundlegenden Säulen – Integration, Datenverwaltung und Agentenorchestrierung und -verwaltung – zusammenarbeiten.

### Integration: Überbrücken von Anwendungs- und Datensilos

In jedem modernen Unternehmen basieren erfolgreiche Vorgänge auf der Integration von Anwendungen und Datenebenen. Die Plattformen für die Anwendungsintegration und die Datenintegration ergänzen sich und sind nicht austauschbar. Wenn Sie versuchen, eines ohne das andere zu nutzen, entstehen operative blinde Flecken und Engpässe.

Die Mängel isolierter Integrationsansätze sind klar.

**1\. Anwendungsintegration ohne zuverlässige Datenverwaltung**

Durch das Verbinden von Anwendungen oder die Anwendungsintegration kann das Unternehmen Prozesse und Transaktionen schnell systemübergreifend verschieben. Wenn diese Ausführungsebene jedoch keine einheitliche, geregelte und vertrauenswürdige Ansicht der zugrunde liegenden Daten aufweist, basieren die resultierenden Aktionen, unabhängig davon, wie schnell sie sind, auf fragmentierten, inkonsistenten oder veralteten Informationen.

Organisationen können Prozesse schnell orchestrieren. Ohne vertrauenswürdige Daten sind Entscheidungen jedoch weiterhin mit hohem Risiko verbunden. Inkonsistente Kundeninteraktionen, Inventarverwaltung und Finanzberichterstattung sind auf einen Mangel an "einziger Quelle der Wahrheit" zurückzuführen, was zu Ineffizienz und regulatorischen Risiken führt.

MuleSoft mindert dieses Risiko, indem es die vorkonfigurierte Compliance für stark regulierte Branchen bereitstellt und aktive Zertifizierungen wie FedRAMP, ISMAP, HITRUST, SOC 1/2/3 und ISO 27001 trägt. Selbst wenn die Anwendungsebene sicher kommuniziert, können jedoch inkohärente Daten freigegeben werden.

**2\. Datenintegration und -verwaltung ohne agile Anwendungsintegration**

Die Priorisierung von Datenintegrations- und -verwaltungsplattformen – insbesondere über ein leistungsstarkes Data Warehouse- oder Master Data Management-System (MDM) – ist entscheidend für die Bereinigung, Standardisierung und Vereinheitlichung von Daten. Diese Plattformen bieten eine einzige Informationsquelle: eine zuverlässige, ganzheitliche Ansicht von Einheiten wie Kunden, Produkten oder Anbietern.

Obwohl die Daten bereinigt, konsolidiert und vertrauenswürdig sind, sind die Mechanismen zum Einschleusen ihrer abgeleiteten Intelligenz in Live-Geschäftsprozesse und kundenorientierte Anwendungen träge oder nicht vorhanden. Ohne Anwendungsintegration kann das Unternehmen eine einzelne Quelle der Wahrheit nicht in Echtzeitaktionen umsetzen. Hochwertige Daten werden im Hintergrund angezeigt und können keine unmittelbare Vertriebsentscheidung, keine personalisierte Serviceinteraktion oder keine wichtige Lieferkettenanpassung beeinflussen. Die Informationen sind vorhanden, die operative Pipeline bleibt jedoch blockiert.

**Die ganzheitliche Lösung: MuleSoft und Informatica zusammen**

MuleSoft und Informatica bieten ein branchenführendes, einheitliches Framework für datengesteuerte Geschäftsvorgänge.

Diese architektonische Ausrichtung gewährleistet Folgendes:

* **Echtzeitaktion**: MuleSoft bietet den agilen Mechanismus zum Offenlegen dieser vertrauenswürdigen Daten über sichere APIs. Durch die API-geführte Konnektivität integriert sie die zentrale Informationsquelle von Informatica direkt in wichtige Geschäftsanwendungen und -prozesse. Dadurch kann das Unternehmen in Echtzeit auf der Grundlage der von Informatica bereitgestellten zentralen Informationsquelle handeln.

* **Vertrauenswürdiger Kontext**: Informatica als Marktführer im Cloud-Datenmanagement stellt sicher, dass die Daten, die durch das Unternehmen fließen, sauber, konsistent, geregelt und konform sind. Sie schafft vertrauenswürdigen Kontext, indem sie Daten beherrscht, die Qualitätssicherung aktiviert und die Unternehmensdatenverwaltung erleichtert.

##### Der Moment der Datenerfassung für Agenten

Diese Integration ermöglicht es Kunden, den Moment der Datenerfassung für Agenten zu übernehmen. Dies ist das oberste Ziel: Wenn ein Mitarbeiter (Agent) oder ein automatisiertes System handeln muss, bietet das System sofort den vollständigen, vertrauenswürdigen und für den Erfolg erforderlichen Echtzeitkontext. Diese leistungsstarke Synergie wandelt Daten aus einem rein historischen Vermögenswert in einen dynamischen, handlungsrelevanten Datenstrom um, der zu besseren Geschäftsergebnissen und Wettbewerbsvorteilen führt.

#### MuleSoft für die Anwendungsintegration

MuleSoft bietet einen AI-gestützten durchgängigen Integrationslebenszyklus. Mit MuleSoft Vibes können Entwickler Aufforderungen mit natürlicher Sprache verwenden, um APIs zu entwerfen, Integrationen zu erstellen und Einheitentests zu generieren. Die Plattform unterstützt die Entwicklung in jeder IDE, einschließlich Cursor oder VSCode, mit lokalen MCP-Servern, um die Bereitstellung zu beschleunigen.

Die Architektur konzentriert sich auf erweiterbare Konnektivität: Eine universelle Brücke, die AI-Agenten, SaaS-Anwendungen, ältere Systeme und Partner verbindet. Diese einzelne Plattform stellt sicher, dass jeder Vermögenswert das Unternehmen in Echtzeit unterstützen kann, unabhängig davon, wo sich der Vermögenswert befindet.

Konnektivität ohne Aufsicht schafft Risiken. Daher können Teams jeden Vermögenswert und jede Anwendung registrieren, schützen und beobachten. Durch die Bereitstellung eines umfassenden AI-Toolsets erhalten IT-Mitarbeiter Einblicke und Leitfäden, um den Anwendungslebenszyklus mit absoluter Sicherheit zu verwalten.

MuleSoft unterstützt auch das breitere Ökosystem mit Enterprise B2B und EDI. Diese Integration vereinfacht die Partnerverwaltung und gewährleistet gleichzeitig die durchgängige Einhaltung.

Letztlich stellt MuleSoft sicher, dass jeder Unternehmensbereich nicht nur verbunden, sondern auch gesteuert und in Echtzeit einsatzbereit ist.

#### Informatica für die Datenintegration

Geschäftsgeschwindigkeit erfordert eine Grundlage des Trusts. Informatica stellt sicher, dass das Unternehmen auf der Grundlage vertrauenswürdiger, hochwertiger Daten handelt, wodurch die Haftung für schnelle, aber unzuverlässige Statistiken vermieden wird.

Die Informatica-Plattform kann Rohdaten in unternehmenstaugliche Vermögenswerte umwandeln. Seine Low-Code-Umgebung ermöglicht die sofortige Skalierung, ohne die Anzahl der Mitarbeiter zu erhöhen. Mit mehr als 300 vorgefertigten Konnektoren, die alle Integrationsstile unterstützen – einschließlich ETL, ELT und Reverse ETL –, kann sie nahezu alle vorhandenen Daten für AI-gestützte Initiativen integrieren, steuern und vorbereiten.

### Trusted Data Management Foundation for AI (Grundlage für vertrauenswürdige Datenverwaltung für AI)

Informatica ist das Leistungspaket für die Datenverwaltung, das für den Erfolg von AI unerlässlich ist. Sie bietet eine vollständige Suite von Funktionen, von der Katalogisierung bis hin zur Verwaltung, die Organisationen von datenreichen zu statistikbasierten Organisationen transformiert.

AI ist nur so effektiv wie die Daten, die sie füttern, und in den meisten Organisationen sind diese Daten isoliert, dupliziert und inkonsistent. Dies stellt ein erhebliches Risiko dar, da "schmutzige" Daten zu einer nicht vertrauenswürdigen AI-Ausgabe führen.

Hier zeichnet sich Informatica MDM aus. Statt Daten einfach zu verbinden, werden sie vereinheitlicht. Sie schlüsselt getrennte Silos auf, um eine umfassende Übersicht über Kunden, Produkte und Lieferanten zu erstellen und so eine einzige, vertrauenswürdige Quelle der Wahrheit zu schaffen. Mit dieser einheitlichen Ansicht können Teams sicher AI-gestützte Entscheidungen treffen, ohne die Genauigkeit der Daten zu debattieren.

Informatica ist entscheidend für die Initiierung von AI und die Skalierung einer Vertrauenswürdige AI-Grundlage im gesamten Unternehmen.

Und das Beste: Informatica hat das schwere Heben automatisiert. Mit CLAIRE GPT optimiert die Plattform die Abgleichs-, Zusammenführungs- und Governance-Prozesse. Dadurch erhalten Kunden in Lightning-Geschwindigkeit eine einzige Quelle der Wahrheit und müssen nicht mehr manuell arbeiten.

Das Erreichen einer einzigen Quelle der Wahrheit ist der erste Schritt. Während Daten in Analysen, Anwendungen und AI fließen, besteht für CDOs und CIOs ein kritisches Problem: "Können wir diesen Daten überall dort, wo sie verbraucht werden, wirklich Trust schenken?"

Im Zeitalter der AI sind Datenverwaltung und -qualität unerlässlich. Sie müssen automatisiert und in sich integriert sein, eine Funktion, die Informatica bereitstellen soll. Informatica bettet eine Trust ein, um sicherzustellen, dass die Daten genau und konform sind, bevor sie ein Dashboard oder AI-Modell erreichen.

Informatica verfolgt nicht nur die Daten, sondern auch ihre Herkunft und zeigt ihren Ursprung und ihre Zugriffshistorie genau an, um Vertrauen in ihre Zuverlässigkeit zu gewinnen. Diese Gewissheit ist erforderlich, um im Maßstab zu arbeiten.

Letztlich verbindet Informatica Metadaten mit Geschäftskontext. Wenn ein Kunde ein AI-Projekt startet, bewegt er sich nicht nur schnell, sondern mit absoluter Sicherheit.

### Entsperren von Agentic Enterprise

MuleSoft und Informatica bieten ergänzende Agentenfunktionen. MuleSoft Agent Fabric fungiert als einheitliche Steuerungsebene und bietet durchgängige Steuerung, Orchestrierung und Beobachtbarkeit. Die Datenagenten und MCP-Server von Informatica können in diese Fabric integriert werden und bieten vertrauenswürdigen Datenzugriff und geregelte Datenaktionen, beispielsweise die Zuführung von MDM-Daten oder Katalogmetadaten in das Ökosystem.

Zusammen ermöglichen sie Kunden eine nahtlose Skalierung ihrer Investitionen. MuleSoft Agent Fabric bietet ein systematisches, aus vier Säulen bestehendes Framework, um dieses integrierte Ökosystem im Unternehmensmaßstab zu betreiben:

1. **Entdecken:** Verschaffen Sie sich einen vollständigen Überblick über Ihr Agenten-Ökosystem. Die Agentenregistrierung und die integrierten Scanner synchronisieren und katalogisieren automatisch jeden A2A-Agenten und MCP-Server – einschließlich Informatica-Datenbeständen und externen Agenten von Amazon Bedrock oder Google Vertex – und sorgen so für eine sofortige Erkennung und Wiederverwendung.
2. **Orchestrieren:** Koordinieren Sie Agenten und APIs zum Ausführen komplexer Workflows. Der Agentenmakler leitet Aufgaben dynamisch an den richtigen Agenten oder das richtige Tool weiter, wodurch manuelle Übergaben entfallen und einzelne Agenten in eine zuverlässige, koordinierte Belegschaft umgewandelt werden.
3. **Regieren:** Wenden Sie eine sichere, richtliniengesteuerte Steuerung auf jede Interaktion an. Trusted Agent Identity und Flex Gateway erzwingen Compliance- und Zugriffskontrollen auf drei Ebenen: End-to-End-Interaktionen, LLM-Anforderungen auf Modellebene und Aktionen auf Ausführungsebene.
4. **Beobachten:** Verfolgen Sie die Argumentation, Leistung und Zusammenarbeit von Agenten in Echtzeit. Der Agentenvisualisierer und die zentralisierte Überwachung bieten vollständige Transparenz, sodass IT-Teams Entscheidungen validieren, Anomalien erkennen und die Agentenergebnisse optimieren können.

Die Integration der Steuerungsebene von MuleSoft und der Datenagenten von Informatica bietet ein einheitliches Framework für gesteuerte Echtzeitaktionen. Diese Synergie unterstützt das Unternehmen in der Agentenbranche, indem die agile Orchestrierung in einem vertrauenswürdigen Kontext verankert wird.

## Weitere Informationen zu MuleSoft und Informatica

Organisationen müssen Datenintegration und Anwendungsintegration nicht mehr als isolierte Bemühungen behandeln, um ein robustes Unternehmen für Agenten aufzubauen. Durch die Nutzung von Informatica zum Steuern von Datenbeständen mit hohem Volumen und MuleSoft zum Orchestrieren von Echtzeit-Anwendungs- und Agenten-Workflows schaffen Unternehmen eine sichere, skalierbare Grundlage.

Erkunden Sie die dedizierten Ressourcen für jede Plattform, um Ihr Verständnis zu vertiefen. Weitere Informationen zur Echtzeit-Anwendungskonnektivität, API-geführten Integration und zur MuleSoft Agent Fabric for AI-Orchestrierung finden Sie auf der offiziellen [MuleSoft](https://www.salesforce.com/mulesoft/)-Produktseite. Umfassende Details zu den Funktionen für die Datenverwaltung, -verwaltung und Master Data Management MDM finden Sie im Ressourcenzentrum [Informatica](https://www.informatica.com/salesforce.html). Sie finden detaillierte Spezifikationen zu den Funktionen der einzelnen Plattformen, mit denen Sie die richtige Architektur Ihrer spezifischen Umgebung zuordnen können.
