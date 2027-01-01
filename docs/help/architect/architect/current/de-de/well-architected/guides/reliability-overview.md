---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 7f59274c26bf9cdde58b8027e523277d46a484e2319db12bb2bf9676427ba932
title: Zuverlässigkeit – Muster
collection: architect
version: current
locale: de-de
portal_url: https://docs.salesforce.com/architect/current/de-de/well-architected/guides/reliability-overview.md
canonical_url: https://architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability-overview.html
source_site: architect.salesforce.com
content_type: documentation
content_hash: 4a2737bf3e042fcb5bc1fbbce9f28a75c30bba7729e3f0e2388b6fd37564fcb8
products:
  - Gut strukturiertes Framework
  - Architect Site Content Repo
---
# Zuverlässigkeit – Muster

Die Säule "Zuverlässigkeit" konzentriert sich auf Systemverfügbarkeit, Leistung, Notfallwiederherstellung und Skalierbarkeit, damit Ihre Lösungen Fehlern standhalten und bedarfsgerecht skaliert werden können. Diese Muster verwandeln die Designprinzipien der Säule in konkrete, überprüfbare Vorgehensweisen: worauf in einer Lösung zu achten ist, wie das Gute aussieht und welche Anti-Muster sie untergraben.

## Designprinzipien

Diese Muster setzen die Designprinzipien der Säule "Zuverlässigkeit" in die Praxis um. Lesen Sie sie neben der [Säule "Zuverlässigkeit](https://architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability.md)", um die vollständige Anleitung zu erhalten.

- **Verteilen der Arbeitslast durch Massenverarbeitung** – Verarbeiten Sie sie in Batches, damit die Obergrenzen bei einem Anstieg des Volumens nicht ausgeschöpft werden.
- **Angenommen, alles** scheitert – Design für das Scheitern jeder Abhängigkeit, nicht nur für die erwarteten.
- **Build self-recovery systems** – erholen Sie sich automatisch von vorübergehenden Fehlern, statt manuell eingreifen zu müssen.
- **Design für Geschäftsanforderungen zuerst** – Ziele für die Bodenverfügbarkeit und die Wiederherstellung in Bezug auf Geschäftsauswirkungen, nicht auf beliebige Betriebszeitzahlen.
- **Validieren Sie die Wiederherstellung durch Übungen** – beweisen Sie, dass Ihre Notfallwiederherstellungsverfahren funktionieren, bevor Sie sie benötigen.

## Verwenden dieser Muster

Jede Kategorie paart **Muster** (wie gut aussieht) mit **Antimustern** (was vermieden werden sollte), organisiert, sodass Sie eine Lösung bereichsweise überprüfen können. Beginnen Sie mit dem Zuverlässigkeitsergebnis, das Sie benötigen:

- **Ziele für Verfügbarkeit und Latenz festlegen oder verteidigen?** Beginnen Sie mit **Verfügbarkeit und Leistung**, um SLOs in Bezug auf die Geschäftsauswirkungen zu verbessern, bevor Sie eine Architektur auswählen.
- **Vor Datenverlust oder regionalen Fehlern schützen?** Verwenden Sie die **Katastrophenwiederherstellung**, um Sicherungs-, Failover- und Geschäftskontinuitätsverfahren auf Ihr RPO/RTO abzustimmen.
- **Bearbeitung von Wachstum oder Lastspitzen?** Verwenden **Sie die Skalierbarkeit**, um Arbeitslasten zu erhöhen und bei steigendem Volumen innerhalb der Obergrenzen zu bleiben.
- **Betriebsagenten in der Produktion?** Verwenden Sie **Agentenmuster** für Ausweichketten, die Verarbeitung von Zeitüberschreitungen und die Überwachung des Agentenzustands.

## Musterkategorien

### [Agentische Muster](https://architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability-agentic-patterns.md)
Zuverlässigkeitsspezifische Muster für Agentensysteme, einschließlich Ausweichstrategien, Verarbeitung von Zeitüberschreitungen und Überwachung des Agentenzustands.

### [Verfügbarkeit und Leistung](https://architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability-availability-performance-patterns.md)
Muster für Hochverfügbarkeit, Leistungsoptimierung, Zwischenspeicherung und Lastverwaltung.

### [Katastrophenwiederherstellung](https://architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability-disaster-recovery-patterns.md)
Muster für Sicherungsstrategien, Datenwiederherstellung, Geschäftskontinuität und Failover-Verfahren.

### [Skalierbarkeit](https://architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability-scalability-patterns.md)
Muster für die horizontale und vertikale Skalierung, die Verwaltung von Obergrenzen und die Verarbeitung von Wachstum.

## Zugehörige Ressourcen

- [Säule 'Zuverlässigkeit'](https://architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability.md) – die Designprinzipien und architektonischen Leitlinien, die diese Muster implementieren
- [Zuverlässigkeit für Agentenunternehmen](https://architect.salesforce.com/docs/architect/de-de/well-architected/guide/agentic-enterprise-reliability.md) – Anleitung zur Zuverlässigkeit für agentenbasierte Lösungen
- [Wohlüberlegtes Framework](https://architect.salesforce.com/docs/architect/de-de/well-architected/guide/framework.md) – Anpassung der Zuverlässigkeit an die anderen Säulen
- [Muster und Antimuster](https://architect.salesforce.com/docs/architect/de-de/well-architected/guide/patterns-and-anti-patterns.md) – die vollständige Musterbibliothek über alle Säulen hinweg
