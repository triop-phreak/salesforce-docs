---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: bc6ddd577b9715a1b16d46068675f7debc84326df038d79f53e2f9e7803d04c4
title: Ressourcen- und Kostenoptimierung – Muster
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/well-architected/guides/resource-and-cost-optimization-overview.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-overview.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 55f48934ae30768305863c285e0dbef785db0566fa05aa8dbd8c14bdd3a8b597
products:
  - Gut strukturiertes Framework
  - Architect Site Content Repo
---
# Ressourcen- und Kostenoptimierung – Muster

Die Säule "Ressourcen- und Kostenoptimierung" konzentriert sich auf effiziente Architektur, Code-Qualität und optimale Ressourcenauslastung, um die Plattformfunktionen zu maximieren, zusammen mit Governance und Kostenbewusstsein, um die Ausgaben an den erzielten Geschäftswert anzupassen. Diese Muster verwandeln die Designprinzipien der Säule in konkrete, überprüfbare Vorgehensweisen: worauf in einer Lösung zu achten ist, wie das Gute aussieht und welche Anti-Muster sie untergraben.

## Designprinzipien

Diese Muster setzen die Designprinzipien der Säule "Ressourcen- und Kostenoptimierung" in die Praxis um. Lesen Sie sie neben der [Säule "Ressourcen- und Kostenoptimierung](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization.md)", um die vollständige Anleitung zu erhalten.

- **Optimieren Sie die** Gesamtbetriebskosten – werten Sie Entscheidungen über die gesamte Lebenszeit aus, nicht über die kurzfristige Kostenminimierung.
- **Ausrichten von Ausgaben auf Geschäftswert** – Verbinden Sie jede Investition mit einem messbaren Geschäftsergebnis, damit Sie Ausgaben erkennen können, die nicht mehr rentabel sind.
- **Design innerhalb von Plattformobergrenzen**: Behandeln Sie Obergrenzen wie architektonische Einschränkungen, die vom ursprünglichen Design übernommen wurden, mit Spielraum für Wachstum.
- **Optimieren Sie die Ressourcen,** die Sie bereits bezahlen, und maximieren Sie so den Durchsatz und die Effizienz der bereitgestellten Vermögenswerte, bevor Sie mehr Kapazität kaufen.
- **Richtige Lizenzierung und Nutzung** – Gleichen Sie jeden Benutzer mit der für seine Arbeit erforderlichen Lizenz ab und entwerfen Sie Automatisierungen, um dosierte Services effizient aufzurufen.
- **Building Financial Governance and kostenbewusste Kultur** – Bringen Sie Kosten-Nutzen-Analysen als gemeinsame Verantwortung in Designentscheidungen ein und nicht als Entdeckung nach der Bereitstellung.
- **Praxis der kontinuierlichen Optimierung**: Überwachen Sie Ausgaben und Verbrauch kontinuierlich, da sich nach und nach Abfälle ansammeln und Prioritäten weiterentwickelt werden.

## Verwenden dieser Muster

Jede Kategorie paart **Muster** (wie gut aussieht) mit **Antimustern** (was vermieden werden sollte), organisiert, sodass Sie eine Lösung bereichsweise überprüfen können. Beginnen Sie mit dem Optimierungsergebnis, das Sie benötigen:

- **Entwerfen einer effizienten Lösungsform?** Verwenden **Sie Architektur** für skalierbare Architektur, Datenmodelldesign und Integrationseffizienz.
- **Den Code selbst straffen?** Verwenden Sie die **Codequalität** für Massenvorgänge, die Optimierung der Obergrenzen und bewährte Vorgehensweisen für die Leistung.
- **Lizenzausgaben steuern?** Verwenden Sie die **Lizenzverwaltung** zur Lizenzoptimierung, Benutzerzuweisung und Anspruchsverwaltung.
- **Speicher- und API-Verbrauch reduzieren?** Verwenden Sie die **Speicher- und API-Optimierung** für die Datenarchivierung, die Speichereffizienz und die Reduzierung von API-Aufrufen.
- **Kostenaufsicht einrichten?** Verwenden Sie **die Governance** für die Kostenverfolgung, Budgetkontrollen, Nutzungsüberwachung und Entscheidungen über Build-vs-Buy.
- **Betriebsagenten in der Produktion?** Verwenden Sie **Agentenmuster** für die Tokeneffizienz, die Modellauswahl, den Kreditverbrauch und die Agentenkostenüberwachung.

## Musterkategorien

### [Agentische Muster](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-agentic-patterns.md)
Ressourcen- und Kostenoptimierungsmuster für Agentensysteme, einschließlich Tokeneffizienz, Modellauswahl, Agentenressourcenverwaltung, Kreditverbrauch, TCO-Modellierung und Agentenkostenüberwachung.

### [Architektur](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-architecture-patterns.md)
Muster für skalierbare Architektur, Datenmodelldesign, Integrationseffizienz und Systemoptimierung.

### [Codequalität](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-code-quality-patterns.md)
Muster für effizienten Code, Massenverarbeitung, Optimierung der Obergrenze und bewährte Vorgehensweisen für die Leistung.

### [Lizenzverwaltung](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-license-patterns.md)
Muster für die Lizenzoptimierung, Benutzerzuweisung, Funktionslizenzierung und Anspruchsverwaltung.

### [Speicher- und API-Optimierung](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-storage-api-patterns.md)
Muster für die Datenarchivierung, Speichereffizienz, API-Aufrufreduzierung und Integrationsoptimierung.

### [Governance](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-governance-patterns.md)
Muster für die Kostenverfolgung, Budgetkontrollen, Nutzungsüberwachung, Kostenzuteilung und Build vs. Kaufentscheidungen.

## Zugehörige Ressourcen

- [Säule 'Ressourcen- und Kostenoptimierung](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization.md)' – die Designprinzipien und architektonischen Leitlinien, die diese Muster implementieren
- [Ressourcen- und Kostenoptimierung für das agentenbasierte Unternehmen](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/agentic-enterprise-resource-and-cost-optimization.md) – Optimierungsanleitung für agentenbasierte Lösungen
- [Gut strukturiertes Framework](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/framework.md) – Anpassung der Ressourcen- und Kostenoptimierung an die anderen Säulen
- [Muster und Antimuster](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/patterns-and-anti-patterns.md) – die vollständige Musterbibliothek über alle Säulen hinweg
