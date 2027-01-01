---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 85956505f2d8a549390b6e7806f92f3762742021e53e3d23fcb81e36421ab5a2
title: Muster und Antimuster
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/well-architected/guides/patterns-and-anti-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/patterns-and-anti-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: b95d137cf375270c4efd03c5b7609a1d98e0626256474b707ab1e5241f8077be
products:
  - Gut strukturiertes Framework
  - Architect Site Content Repo
---
# Muster und Anti-Muster-Explorer


Bewährte Architekturmuster (✅) und häufige Fallstricke, die vermieden werden sollen (⚠️), organisiert durch die sechs Säulen des Well-Architected Framework.

---

## Trust

Schützen Sie Ihre Lösung, ihre Daten und ihre Benutzer durch moderne Sicherheit, Zugriff mit den geringsten Berechtigungen, Datenschutzkontrollen und eine klare Verwaltung.

<table>
<tr>
<th colspan="3">Trust – Muster und Anti-Muster</th>
</tr>
<tr>
<td><b>Identität &amp; Zugriff</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust-identity-access-patterns">Authentifizierung, Autorisierung, Accounts mit kritischen Auswirkungen, Identitätslebenszyklus</a></li></ul></td>
<td><b>Datenschutz und Privatsphäre</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust-data-protection-patterns">Datenklassifizierung, Verschlüsselung, Maskierung, Datenschutz nach Design, Datenresidenz</a></li></ul></td>
<td><b>Compliance und Unternehmensführung</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust-compliance-patterns">Compliance, Audit Trails, Sicherheitsstatus, Risikomanagement</a></li></ul></td>
</tr>
<tr>
<td><b>Vorfallsreaktion</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust-incident-response-patterns">Erkennung, Triage, Forensik, Wiederherstellung, Überprüfung nach einem Vorfall</a></li></ul></td>
<td><b>Gemeinsame Verantwortung</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust-shared-responsibility-patterns">Plattform im Vergleich zu Kundenverantwortungen, Zertifizierungen, Compliance-Grenzen</a></li></ul></td>
<td></td>
</tr>
</table>

---

## Zuverlässigkeit

Design für kontinuierliche Verfügbarkeit, schnelle Wiederherstellung nach Unterbrechungen und Skalierbarkeit bei unerwarteter Nachfrage.

<table>
<tr>
<th colspan="3">Zuverlässigkeit – Muster und Anti-Muster</th>
</tr>
<tr>
<td><b>Verfügbarkeit und Leistung</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability-availability-performance-patterns">Risikomanagement, Fehlerbegrenzung, SLOs, Hochverfügbarkeit, Latenz, Durchsatz</a></li></ul></td>
<td><b>Skalierbarkeit und Kapazität</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability-scalability-patterns">Datenmodellierung, Datenvolumen, Massenlasten, Obergrenzen, horizontale Skalierung</a></li></ul></td>
<td><b>Katastrophenwiederherstellung</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability-disaster-recovery-patterns">Sicherung und Wiederherstellung, Geschäftskontinuität, RPO/RTO, Redundanz</a></li></ul></td>
</tr>
</table>

---

## Operational Excellence

Erstellen Sie eine umfassende Beobachtbarkeit in Ihrer Lösung und verwalten Sie sie durch genau definierte Verfahren und Automatisierungen.

<table>
<tr>
<th colspan="3">Operational Excellence – Muster und Anti-Muster</th>
</tr>
<tr>
<td><b>DevOps und Versionsverwaltung</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/operational-excellence-devops-patterns">Quellgesteuerte Entwicklung, Umweltstrategie, Versionsverwaltung, CI/CD, Tests, Paketerstellung</a></li></ul></td>
<td><b>Automatisierung und Effizienz</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/operational-excellence-automation-patterns">KPIs, Betriebslogik, Prozessdesign, Datenintegrität, Fehlerverarbeitung</a></li></ul></td>
<td><b>Beobachtbarkeit</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/operational-excellence-observability-patterns">Überwachung, Protokollierung, Warnung, SLIs/SLOs, Plattformintegrität</a></li></ul></td>
</tr>
<tr>
<td><b>Vorfallsverwaltung</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/operational-excellence-incident-patterns">Erkennung, Bereitschaft, Eskalation, Überprüfung nach einem Vorfall, Runbooks</a></li></ul></td>
<td></td>
<td></td>
</tr>
</table>

---

## Ressourcen- und Kostenoptimierung

Nutzen Sie Ressourcen effizient, minimieren Sie Latenzen, halten Sie Systeme komposibel, halten Sie die Leistung über einen längeren Zeitraum aufrecht und stimmen Sie Ihre Ausgaben mit dem Geschäftswert ab, den Sie bieten.

<table>
<tr>
<th colspan="3">Ressourcen- und Kostenoptimierung – Muster und Antimuster</th>
</tr>
<tr>
<td><b>Codequalität und -wartbarkeit</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-code-quality-patterns">Standard vs Custom, Technische Schulden, Designstandards, Dokumentation, Governance</a></li></ul></td>
<td><b>Architektur und Composability</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-architecture-patterns">Funktionale Einheiten, Trennung von Bedenken, Bundesstaatsverwaltung, API-Verwaltung, Messaging</a></li></ul></td>
<td><b>Lizenzoptimierung</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-license-patterns">Right-Sizing, Add-Ons, Governance, Verträge, Auswirkungen auf mehrere Organisationen</a></li></ul></td>
</tr>
<tr>
<td><b>Speicher &amp; API</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-storage-api-patterns">Datenlebenszyklus, Dateispeicher, Sandbox-Strategie, API-Effizienz</a></li></ul></td>
<td><b>Kostenverwaltung</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-governance-patterns">Überwachung, Budgets, FinOps, Build vs Buy</a></li></ul></td>
<td><b>Agentische Muster</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization-agentic-patterns">Designagenten für Ressourcen- und Kosteneffizienz</a></li></ul></td>
</tr>
</table>

---

## Fairness

Stellen Sie sicher, dass Ihre Lösung zugänglich, diskriminierungsfrei und transparent ist und Sie die AI-gestützten Entscheidungen entsprechend überwachen können.

<table>
<tr>
<th colspan="2">Fairness – Muster und Anti-Muster</th>
</tr>
<tr>
<td><b>Barrierefreiheit und Benutzererfahrung</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/fairness-accessibility-patterns">WCAG-Konformität, Bildschirmleseprogrammunterstützung, Tastaturnavigation, visuelles Design, Barrierefreiheitstests</a></li></ul></td>
<td><b>AI Ethik und Governance</b><ul><li><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/fairness-ai-ethics-patterns">Bias-Erkennung, Minderung, Erklärbarkeit, menschliche Aufsicht, Nichtdiskriminierung, Einwilligung, Einhaltung gesetzlicher Vorschriften, Audit Trails</a></li></ul></td>
</tr>
</table>

---

