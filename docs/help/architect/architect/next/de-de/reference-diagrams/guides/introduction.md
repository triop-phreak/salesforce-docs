---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 69f4088aa26367435ed61830d37ed918580a99dc5075119cea19fd74f8908128
title: Erstellen von Salesforce-Diagrammen
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/reference-diagrams/guides/introduction.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/introduction.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: f60483c9565e62a280c0047aaf71d77cbcd5ca0a90af1187c3e5416afc33a4de
products:
  - Referenzdiagramme
  - Architect Site Content Repo
updated_at: 2024-09-01T00:00:00Z
---
## Einführung

Diagramme sind ein wesentliches Werkzeug und ein wichtiger Teil der architektonischen Arbeit. Sie ermöglichen es uns, viele verschiedene Ideen an viele verschiedene Arten von Beteiligten zu kommunizieren.

Diagramme helfen Zustellungsteams, auf dem Laufenden zu bleiben, indem sie als zentrale Informationsquelle über die Realitäten von Implementierungen und Produkten dienen. Diagramme sind auch eine wichtige Möglichkeit, Geschäftsbeteiligten die Möglichkeit zu geben, die richtigen Kaufentscheidungen und Technologieentscheidungen zu treffen.

**Diagramme sollten immer:**

- Lesen Sie so genau wie möglich von links nach rechts und von oben nach unten
- Übermitteln einer Nachricht mit einem angemessenen Umfang an Informationen für die Lesbarkeit
- Verwenden von [Salesforce Diagrams-Standardkomponenten](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/kit-of-parts), einschließlich Karten und einer Kopfzeile, mit einer klaren Beschreibung des Inhalts, Umfangs und Zwecks des Diagramms

## Diagrammumfang

Der Umfang eines Diagramms sollte sich nur auf die wichtigen Informationen beschränken, die für ein bestimmtes Thema übermittelt werden sollen. Alles, was nicht erforderlich ist, um die Nachricht zu erfassen, die Sie kommunizieren möchten, sollte ausgeschlossen werden. Mehrere Diagramme können (und sollten) erstellt werden, um unterschiedliche Konzepte zu erfassen, um den Fokus von Diagramminhalten klarer zu kommunizieren und einzugrenzen.

- Definieren Sie die wichtigen Informationen/Nachrichten, die Sie Ihrer Zielgruppe übermitteln müssen.
- Klassifizieren logischer Geltungsbereiche, um den Fokus auf die Informationen zum Erfassen der Nachricht zu legen
- Identifizieren der am besten geeigneten Diagrammtypen, die als Vorlagen verwendet werden sollen

## Diagrammtypen

Salesforce Diagrams hat die nützlichsten/beliebtesten Diagrammtypen definiert, damit Sie Vorlagen einfach verwenden und Diagrammkonventionen verstehen können. Unsere aktuellen Ressourcen sind klassifiziert als:

### Kapazitätszuordnungen

- Erfassen des Immobilienmix und der relevanten, in einer Lösung enthaltenen Schlüsselfunktionen
- Fokus auf Funktionalität, Geschäftstreiber und Werte

✨ Suchen nach Funktionskarten in der [Referenzarchitekturgalerie](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/section-capability-map)

### Systemlandschaften

- Erfassen der an einer bestimmten Implementierung beteiligten Produkte und/oder technischen Systeme
- Konzentrieren Sie sich auf die Eigenschaften, bestimmte Eigenschaftsaspekte und Verbindungen zwischen Eigenschaften

Beispiele und Vorlagen für die Systemlandschaft finden Sie in der [Referenzarchitekturgalerie](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/section-system-landscape)

### Lösungsarchitekturen

- Einschließen von Produkten oder Technologien mit Integration, Verhalten und/oder Funktionen
- Konzentrieren Sie sich auf die detaillierten Verbindungen und/oder Kommunikationsaspekte zwischen Eigenschaften

Beispiele und Vorlagen für die Lösungsarchitektur finden Sie in der [Referenzarchitekturgalerie](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/section-solution-architecture)

### Fahrpläne

- Unterstützen von Organisationen bei der Planung und Visualisierung der strategischen Implementierung von Funktionen, Komponenten, Funktionen und Systemen im Laufe der Zeit
- Bereitstellen einer klaren Ansicht der Implementierungsreihenfolge, Abhängigkeiten und Prioritäten

✨ Finden von Roadmap-Beispielen und -Vorlagen in der [Referenzarchitekturgalerie](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/section-roadmap)

### Interaktion / Prozess / Flows

- Erfassen von zeitbasierten Schritten, Datenflüssen oder Interaktionen, die zur Unterstützung eines Prozesses erforderlich sind
- Konzentrieren Sie sich auf die Reihenfolge der Aspekte/Eigenschaften und klären Sie sie (mit sequenzierter Nummerierung)

✨ Beispiele und Vorlagen für Interaktions-, Prozess- und Flow-Diagramme in der [Referenzarchitekturgalerie](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/section-interaction-process-flow)

### Datenmodelle / ERDs

- Erfassen von Einheiten (Objekten), Beziehungen und Konzepten für Metadatenimplementierungen

✨ Finden von Datenmodellbeispielen und -vorlagen in der [Datenmodellgalerie](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html)

Beispiele für Diagrammtypen finden Sie in der [Referenzarchitekturgalerie](https://staging.architect.salesforce.com/diagrams) oder in unserer dedizierten [Datenmodellgalerie](https://developer.salesforce.com/docs/platform/data-models/guide/get-started.html). Verwenden Sie eine Vorlage, um schnell und einfach ein Diagramm für Ihren Anwendungsfall zu erstellen.

## Schritte zum Erstellen eines Diagramms:

- Definieren Sie den **Umfang** der Nachricht, die Sie übermitteln möchten:

  - _Überlegen Sie, welche Eigenschaften/Aspekte Sie darstellen müssen, welche Informationen zum Erfassen der Nachricht erforderlich sind und was ausgeschlossen werden kann._

- Stellen Sie sicher, dass eine **Kopfzeile** mit einem klaren **Titel** und einer prägnanten, durchdachten **Beschreibung** vorhanden ist, die Zweck, Umfang und Botschaft Ihres Diagramms erfasst.

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-header.png" alt="Stellen Sie sicher, dass eine Kopfzeile mit einem klaren Titel und einer prägnanten, durchdachten Beschreibung vorhanden ist, die Zweck, Umfang und Botschaft Ihres Diagramms erfasst."></img>

- Verwenden von **Karten** zum Erfassen der Eigenschaften (Systeme, Konzepte, Einheiten usw.)

- Erfassen von Eigenschaftendetails oder wichtigen Aspekten / Funktionen nach Bedarf in **Kartenattributen**

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cards.png" alt="Kartenattribute"></img>

- Darstellen von Beziehungen nach Bedarf zu **Konnektoren** zwischen Ihren Karteneigenschaften

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-connectors.png" alt="Konnektoren"></img>

- Integrieren von **Kartensymbolen**, wo nützlich, verfügbar und/oder angemessen

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-cardicons.png" alt="Kartensymbole"></img>

- Verwenden von **Fußzeilen** und **Fußzeilensymbolen** zum Erfassen anderer wichtiger Eigenschaftenaspekte

<img class="center" src="https://architect.salesforce.com/ns-assets/legacy/howto-footerfootericons.png" alt="Fußzeilensymbole"></img>

**Warnung:** Aufgrund einer aktuellen Einschränkung mit Lucidchart werden die Fußzeilensymbole in Diagrammen, die aus einer Vorlage erstellt wurden, von der Karte abgekoppelt. Sie müssen die Symbole erneut verankern, indem Sie sie in die Mitte der Fußzeile ziehen.

Weitere Details und bewährte Vorgehensweisen finden Sie auf der [Seite "Standardkomponenten](https://staging.architect.salesforce.com/docs/architect/de-de/reference-diagrams/guide/kit-of-parts)".

**Haben Sie Eingaben oder Fragen zu Salesforce Diagrams?** Bitte teilen Sie uns [hier](https://docs.google.com/forms/d/e/1FAIpQLSe5RmVA2ZtpfGlR2u436FA4QN6QmJGdAWxtZ_AcRLMAH_US9Q/viewform?usp=sf_link) Ihre Gedanken mit.
