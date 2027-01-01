---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 2516281252350ed9c75d5ca5da7ec623222795dc7086892fe3a9eb1162119e24
title: Alte Framework-Zuordnung
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/well-architected/guides/tea-pillar-mapping.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/tea-pillar-mapping.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: eedd68175779f3612b8d29376499e6388a38aacd11a136b7b541758e09b20d8b
products:
  - Gut strukturiertes Framework
  - Architect Site Content Repo
---
# Alte Framework-Zuordnung

<br/>

Das veraltete "Well-Architected Framework" (Wohlüberlegtes Framework) war nach drei Funktionen organisiert: **Vertrauenswürdig**, **Einfach** und **Anpassbar** – jede mit eigenen Untersäulen. Das aktuelle Framework ordnet diese Anleitung in fünf Säulen um. Auf dieser Seite wird jede ältere Untersäule der einzelnen Datei zugeordnet, in der die Anleitung nun am **direktsten angesprochen** wird. Auf diese Weise können Sie direkt von einem vorhandenen Konzept zur aktuellen Startseite wechseln.

Jedes Ziel ist mit einer Live-Seite verknüpft. Das neue Framework teilt mehrere Untersäulen auf mehrere Säule auf. Daher wird das primäre (am häufigsten adressierte) Haus verknüpft und alle sekundären Häuser in den Notizen hervorgehoben.

<div style="width: 95%; margin: 0 auto;">

## Vertrauenswürdig

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Untersäule</th><th style="width: 33%;">Jetzt am meisten adressiert in</th><th style="width: 45%;">Notizen</th></tr>
</thead>
<tbody>
<tr><td><strong>Sicher</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust">Trust</a></td><td>Organisations-, Sitzungs- und Datensicherheit. Erweitert um Agentforce-Authentifizierung und Datenoffenlegung.</td></tr>
<tr><td><strong>Zuverlässig</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability">Zuverlässigkeit</a></td><td>Verfügbarkeit, Leistung und Skalierbarkeit; fügt das Skalierungscenter und ApexGuru hinzu. Aspekte des Datenlebenszyklus werden auch in der <a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization">Ressourcen- und Kostenoptimierung</a> angezeigt.</td></tr>
<tr><td><strong>Konform</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/fairness">Fairness</a></td><td>Ethische Standards, AI-Fairness, Barrierefreiheit und Datenschutzrechte. Die Rechtstreue und die Datenresidenz bleiben in <a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust">Trust</a>.</td></tr>
</tbody>
</table>

## Einfach

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Untersäule</th><th style="width: 33%;">Jetzt am meisten adressiert in</th><th style="width: 45%;">Notizen</th></tr>
</thead>
<tbody>
<tr><td><strong>Absichtlich</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/operational-excellence">Operational Excellence</a></td><td>Strategie, Priorisierung und Governance. Wartungsfreundlichkeit und Lesbarkeit sind in der <a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization">Ressourcen- und Kostenoptimierung</a> enthalten.</td></tr>
<tr><td><strong>Automatisiert</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/operational-excellence">Operational Excellence</a></td><td>Prozessdesign und Datenintegrität. Die Mechaniken für Massenvorgänge/Abfragen und Geschäftswerte/ROI wechseln zur <a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization">Ressourcen- und Kostenoptimierung</a>.</td></tr>
<tr><td><strong>Interagieren</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/fairness">Fairness</a></td><td>Die gleichheitsrelevante Benutzerfreundlichkeit (Formfaktor/Geräteäquivalenz, Formen der kognitiven Belastung, bewusste Hilfestellung in der Anwendung) liegt in Fairness.</td></tr>
</tbody>
</table>

## Anpassbar

<table style="width: 100%;">
<thead>
<tr><th style="width: 22%;">Untersäule</th><th style="width: 33%;">Jetzt am meisten adressiert in</th><th style="width: 45%;">Notizen</th></tr>
</thead>
<tbody>
<tr><td><strong>Elastisch</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/operational-excellence">Operational Excellence</a></td><td>Anwendungslebenszyklus-Verwaltung, Reaktion auf operative Vorfälle. Notfallwiederherstellung/-kontinuität wird zu <a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability">Zuverlässigkeit</a>; Reaktion auf Sicherheitsvorfälle zu <a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust">Trust</a>.</td></tr>
<tr><td><strong>Zusammensetzbar</strong></td><td><a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/resource-and-cost-optimization">Ressourcen- und Kostenoptimierung</a></td><td>Trennung von Bedenken und Architektureffizienz. Messaging/Abend- und API-Verwaltung live in <a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/integration-patterns">Integrationsmustern</a>; Paketerstellung in <a href="https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/operational-excellence">Operational Excellence</a>.</td></tr>
</tbody>
</table>

</div>

---

## Lesen dieser Karte

- **"Jetzt am meisten adressiert"** ist die einzige Datei, in der sich jetzt der Großteil der Hilfestellung dieser Untersäule befindet – der beste erste Klick. Dies ist nicht der einzige Ort, an dem das Thema angezeigt wird.
- **Aufteilungen** werden in "Notizen" hervorgehoben, wenn eine untergeordnete Säule absichtlich säulenübergreifend unterteilt wurde (z. B. "Rechtliche Einhaltung: Infrastruktur/Sicherheit in Trust, Persönlichkeitsrechte in Fairness).
- **Engagement (optimiert und hilfreich)** trägt mit seiner gerechtigkeitsrelevanten Anleitung zur Fairness bei (Äquivalenz von Reaktionsfähigkeit/Formfaktor, Formen der kognitiven Belastung und bewusste Hilfestellung in der Anwendung).
