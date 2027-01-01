---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 7f2fe4a877fbc0ff7b792550b2ef1d74f5b76dd815f4ee838ab8a694ceb22628
title: Data 360-Bereitstellung
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/decision-guides/guides/data-360-provisioning.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/decision-guides/guide/data-360-provisioning.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 8fd6759f3a46d4b4b90775dbc8c4ce971dff9fbc4f893d45075328fb671385fe
products:
  - Entscheidungsleitfäden
  - Architect Site Content Repo
updated_at: 2025-10-01T00:00:00Z
---
# Data 360-Bereitstellung

Salesforce Data 360 ist eine auf [Hyperforce](https://www.salesforce.com/platform/public-cloud-infrastructure/) basierende Datenplattform, die Salesforce- und externe Daten in einer klaren, vollständigen und vertrauenswürdigen 360-Grad-Ansicht jedes Kunden oder Accounts vereinheitlicht.

Unternehmen betreiben aufgrund von Fusionen und Übernahmen, regionalen Vorgängen, Funktionstrennung oder historischen Gründen oft mehrere Salesforce-Organisationen. Architekten müssen verschiedene Entscheidungen zu Data 360 treffen, die sich alle auf die Verwaltung, Compliance, Kosten, Latenz und die Skalierbarkeit von AI und organisationsübergreifenden Plattformfunktionen auswirken.

## Leitfadenübersicht

Dieser Leitfaden bietet einen Rahmen für Bereitstellungsentscheidungen mit Data 360\. Zu diesen Entscheidungen zählen:

- Auswählen einer einzelnen Startseitenorganisation im Vergleich zu einer Konfiguration mit mehreren Organisationen

- Bereitstellen mehrerer unabhängiger Data 360-Instanzen

  - Verwenden von Data Cloud One zum Vereinheitlichen von Organisationen in einer einzelnen Instanz

  - Zusammenarbeit zwischen unabhängigen Data 360-Instanzen, die die Datenfreigabe zwischen Data 360-Organisationen verwenden

Data 360 wird automatisch in jeder Produktionsorganisation bereitgestellt, die eine Data 360-Lizenz erhält. Data Cloud One ist die Multi-Organisations-Konnektivitätsarchitektur von Salesforce, die es einer einzelnen Startseite ermöglicht, die Data 360-Instanz zu hosten, während sich andere Salesforce-Organisationen als Begleitorganisationen verbinden. Die Entscheidung, welche Organisation über die Data 360-Lizenz verfügt und somit zu einer Data 360-Startorganisation wird, ist eine wichtige architektonische Entscheidung mit langfristigen Konsequenzen.

Die Bereitstellung von Salesforce Data 360 ist eine grundlegende architektonische Entscheidung. Sie bestimmt, wie das Unternehmen Kundendaten vereinheitlicht, Unternehmensführung erzwingt und wichtige Plattformfunktionen aktiviert, insbesondere AI, Agentforce und Analysen in der gesamten Organisation. Durch die Verankerung eines Clusters von Organisationen an einer einzelnen Data 360-Datei erhalten Sie ein einheitliches Datenmodell, eine zentralisierte Verwaltung und die Bereitschaft für unternehmensweite AI. Begleitorganisationen können auf freigegebene Metadaten und Funktionen zugreifen, als wären die Daten lokal. Im Gegensatz dazu sind mehrere unabhängige Data 360-Instanzen geeignet, wenn behördliche, Compliance- oder Autonomieanforderungen die Zentralisierung verhindern. Die Datenfreigabe zwischen Data 360-Organisationen ermöglicht eine selektive Zusammenarbeit ohne Kopieren zwischen diesen Instanzen.

Diese Entscheidung beeinflusst, wer die Datenverwaltung steuert, wo sich Daten befinden, wie Plattformfunktionen aktiviert werden und wie reibungslos künftige Integrationen und AI-Initiativen skaliert werden können. Selbst für Organisationen, die derzeit nicht über Data 360 verfügen, kann es wichtig sein, ihre Architekturen zukunftssicher zu gestalten, indem eine Strategie für das Hinzufügen von Data 360-Zugriff entwickelt wird. Salesforce-Funktionen in Vertrieb, Service, Marketing, Commerce, Branchen und Agentforce basieren zunehmend auf Data 360\. Organisationen, die diese Plattformfunktionen verwenden möchten, müssen ihre eigenen Data 360 bereitstellen oder sich als Begleitorganisationen mit einer freigegebenen Data 360 verbinden.

Dieser Leitfaden hilft Architekten, eine Bereitstellungsstrategie zu entwickeln, die Einfachheit, unternehmensweite Konsistenz, Compliance und Skalierbarkeit in Einklang bringt und sicherstellt, dass die Organisation Data 360 für Customer 360, AI und plattformübergreifende Innovationen sicher nutzen kann. Verwenden Sie diese Anleitung, um zu bestimmen, welche Organisationen Data 360 benötigen und ob Data Cloud One oder die Datenfreigabe zwischen Data 360-Organisationen verwendet werden soll. Diese Strategie schafft eine solide Grundlage für eine Data 360-zentrierte Zukunft.

## Produkte im Umfang

<table>
  <tbody>
    <tr>
      <td style="text-align:center;vertical-align:middle;border:none;padding:0.25rem 0"><img style="border:none;margin:2rem 0rem;width:52px;height:52px;object-fit:contain" src="https://architect.salesforce.com/ns-assets/logos/data360-logo.png" alt="Salesforce Platform-Logo"></td>
      <td>Salesforce Data 360 ist die hyperskalierbare Echtzeit-Datenplattform von Salesforce, die Daten aus beliebigen Quellen (CRM, Web, Mobilgeräten oder externen Data Lakes) in einem einzigen handlungsrelevanten Kundenprofil harmonisiert und vereinheitlicht. Als wichtige Komponente der <a href="https://www.salesforce.com/products/what-is-customer-360/">Customer 360</a> Platform unterstützt sie AI, Analysen und personalisierte Erfahrungen in Vertrieb, Service und Marketing.</td>
    </tr>
  </tbody>
</table>

## Takeaways

- **Jede Organisation sollte den Zugriff auf eine Data 360-Instanz planen.** Jede Organisation muss entweder eine Data 360-Startorganisation hosten oder eine Begleitorganisation sein, die über Data Cloud One verbunden ist.

- **Denken Sie unternehmensweit, nicht organisationsübergreifend.** Vermeiden Sie einseitige Branchenentscheidungen, die isoliert getroffen werden. Idealerweise sollte eine Unternehmensarchitektur oder ein Datenverwaltungsrat gemeinsam über die Bereitstellungsstrategie entscheiden. Prognostizieren Sie immer zukünftige AI- und Analyseanforderungen, die von breiten, vereinheitlichten Datensets abhängen.

- **Planen Sie Governance und Eigenverantwortung frühzeitig.** Legen Sie fest, ob Data 360 zentral (Exzellenzcenter-Modell) oder an Geschäftsbereiche delegiert werden soll. Definieren Sie Rollen für Administratoren, Sicherheitsteams und Compliance-Leads. Vermeiden Sie Mehrdeutigkeiten, da unklare Inhaberschaft problematisch sein kann.

- **Zur Erinnerung: Die Bereitstellung ist an eine Lizenzierung gebunden.** Die Organisation, in der die Data 360-Lizenz erworben wird, bestimmt, wo Data 360 bereitgestellt wird, und der Standort dieser Organisation bestimmt die Region.

- **Kennen Sie die Überlegungen zur Unterstützung von Datenquellen.** Achten Sie genau darauf, welche Regionen für verschiedene öffentliche Clouds und Zero-Copy-Datenquellen unterstützt werden. Ermitteln Sie außerdem, ob Private Connect für Ihren Sicherheitsstatus erforderlich ist, um eine Verbindung mit diesen Datenquellen herzustellen, und ob regions- oder regionsübergreifende Verbindungen unterstützt werden.

- **Bereitstellung basierend darauf, ob Sie über eine Einzelorganisation oder mehrere Organisationen verfügen.** Stellen Sie Data 360 für Kunden mit einer einzelnen Organisation in Ihrer vorhandenen Produktionsorganisation bereit, um die schnellste Wertschöpfungszeit zu erzielen. Minimieren Sie für Kunden mit mehreren Organisationen die Komplexität, indem Sie möglichst wenige Data 360-Instanzen erstellen, idealerweise mithilfe der Konfiguration von Data Cloud One.

- **Verwenden Sie** **mehrere Data 360-Instanzen nur bei Bedarf.** Mehrere Instanzen sollten nur verwendet werden, wenn dies aufgrund von Compliance, Residenz oder Organisationsautonomie erforderlich ist. Verwenden Sie in diesen Fällen die [Datenfreigabe](https://help.salesforce.com/s/articleView?id=data.c360_a_share_data_between_dc_orgs.htm&type=5) zwischen Data 360-Organisationen, um eine sichere Zusammenarbeit zu ermöglichen.

- **Setzen Sie die Datenfreigabe zwischen Data 360-Organisationen für die Zusammenarbeit ein, nicht für benutzerdefinierte ETL-Pipelines.** Geben Sie bestimmte Objekte (DMOs, berechnete Statistiken, Segmente) über Datenfreigaben frei. Denken Sie daran, dass Tags nicht freigegeben werden und der Verbrauch der Quellorganisation in Rechnung gestellt wird.

- **Kurze Abkürzungen vermeiden.** Erstellen Sie nicht mehrere Data 360-Organisationen für Proof of Concepts (POCs) ohne einen langfristigen Plan. Stimmen Sie Pilotprogramme und frühe Bereitstellungen auf Ihre unternehmensweite Bereitstellungsstrategie ab.

## Entscheidungspunkte

Werten Sie jede Bereitstellungsentscheidung (Auswahl zwischen Data Cloud One, Datenfreigabe zwischen Data 360-Organisationen oder Bezeichnung der Startseite) anhand dieser übergreifenden Überlegungen aus.

<table>
  <tr>
    <th>Überlegung</th>
    <th>Warum es wichtig ist</th>
    <th>Beispielszenarien</th>
  </tr>
  <tr>
    <td>Datenresidenz und Compliance</td>
    <td>Legt fest, wo Daten gespeichert und verarbeitet werden. Regulatorische Regeln können bestimmte Regionen oder mehrere Instanzen erfordern.</td>
    <td>Eine globale Bank stellt einen Data 360-Mandanten in einer Salesforce-Organisation mit Standort in Frankfurt zur Einhaltung der DSGVO bereit. Sie stellen einen weiteren Mandanten in einer Organisation in Virginia für ihre US-Division bereit.</td>
  </tr>
  <tr>
    <td>Governance und Sicherheit</td>
    <td>Identifizieren Sie einen Administrator und die Inhaberschaft von Data 360, einschließlich Richtlinienverwaltung und Delegierungsstrategien.</td>
    <td>Ein multinationaler Konzern mit starker zentraler IT erstellt eine dedizierte Heimorganisation, die von einem Exzellenzzentrum verwaltet wird.</td>
  </tr>
  <tr>
    <td>Autonomie vs. Zentralisierung</td>
    <td>Unterschiedliche Führungskräfte wünschen sich möglicherweise eine separate Inhaberschaft der Daten. Die Autonomie bevorzugt mehrere Data 360-Organisationen. Die Zentralisierung bevorzugt Data Cloud One.</td>
    <td>Eine Holdinggesellschaft mit unabhängigen Tochtergesellschaften ermöglicht es jedem BU, seine eigenen Data 360-Daten auszuführen.</td>
  </tr>
  <tr>
    <td>Latenz und Leistung</td>
    <td>Wirkt sich auf die Abfragegeschwindigkeit und -erfahrung aus, insbesondere für Begleitorganisationen, die regionsübergreifend mit einem Data 360-Mandanten verbunden sind.</td>
    <td>Ein Vertriebsteam in London, das Daten von einem Data 360-Mandanten in den USA abfragt, sieht möglicherweise eine höhere Latenz.</td>
  </tr>
  <tr>
    <td>Integrationskomplexität</td>
    <td>Mehr Data 360-Mandanten = mehr Pipelines, APIs und Middleware. Die Konsolidierung vereinfacht die Integration.</td>
    <td>Ein Händler vermeidet das Erstellen von 10 ETL-Pipelines, indem er sie in einer Data Cloud One-Konfiguration konsolidiert.</td>
  </tr>
  <tr>
    <td>Zero Copy Data Source Region (Zero Copy-Datenquellenregion)</td>
    <td>Die regionsübergreifenden Zugriffsanforderungen für einige Konnektoren können die Region oder den Standort Ihrer Data 360-Organisation einschränken.</td>
    <td>Ein Unternehmen verfügt über eine Snowflake-Instanz in der Region AWS eu-west-1. Sie können Zero Copy verwenden, um Daten mit einer Data 360 in ihrer Region zu verknüpfen, Zero Copy jedoch nicht, um eine Data 360 in der Region der USA zu verknüpfen.</td>
  </tr>
  <tr>
    <td>Regionsübergreifende Private Connect-Kompatibilität</td>
    <td>Manchmal hängt die Unterstützung von Private Connect davon ab, ob sich die Datenquelle in derselben Region wie der Data 360-Mandant befindet.</td>
    <td>Ein Unternehmen verfügt über eine Snowflake-Instanz in der Region aws-east-1, die per Zero-Copy mit Data 360 verbunden werden soll. Sie können nur dann eine Private Connect-Netzwerkverbindung herstellen, wenn sich die Data 360-Startorganisation in derselben Region befindet.</td>
  </tr>
  <tr>
    <td>Kosten und Lizenzierung</td>
    <td>Jeder Data 360-Mandant hat zusätzliche Kosten. Die Konsolidierung in weniger Instanzen optimiert die Ausgaben.</td>
    <td>Ein Gesundheitsanbieter reduziert die Lizenzkosten, indem er Data Cloud One anstelle mehrerer unabhängiger Data 360-Instanzen verwendet.</td>
  </tr>
  <tr>
    <td>Künftige Skalierbarkeit</td>
    <td>Bereitstellungsentscheidungen schaffen heute die Grundlage für Wachstum.</td>
    <td>Ein SaaS-Unternehmen beginnt mit einer einzelnen Data 360-Instanz, plant jedoch, mit der Übernahme von Tochtergesellschaften mit Salesforce-Organisationen auf Data Cloud One zu expandieren.</td>
  </tr>
  <tr>
    <td>Unternehmensweite AI-Bereitschaft</td>
    <td>Für AI-Funktionen und Agentforce ist in jeder Organisation ein verbundener Data 360-Mandant erforderlich. Bereitstellungsentscheidungen wirken sich darauf aus, wie AI-Modelle im gesamten Unternehmen trainiert und aktiviert werden.</td>
    <td>Ein Finanzdienstleistungsunternehmen vereinheitlicht Daten in Data Cloud One, sodass seine Einstein AI-Modelle auf unternehmensweite Kundendaten zugreifen können.</td>
  </tr>
</table>

## Anwendungsfälle

Es gibt drei wichtige Anwendungsfälle, die Entscheidungen für die Data 360-Bereitstellung erfordern:

- Auswählen der Startorganisation
- Anwenden einer Strategie für mehrere Organisationen
- Freigeben von Daten zwischen Data 360-Organisationen

### Auswählen der Startorganisation

Wenn Sie eine Data 360-Lizenz erwerben, wird die Data 360-Instanz in der Salesforce-Organisation bereitgestellt, die dieser Lizenz zugeordnet ist. Diese Organisation wird als Data 360-Startorganisation bezeichnet. Die Startseitenorganisation ist der Anker für Ihre Data 360-Instanz. Dies beinhaltet Folgendes:

- Verwaltung der Data 360-Speicherung und -Berechnung (in der bei der Bereitstellung ausgewählten Region).

- Anwendung von Verwaltungs-, Governance- und Sicherheitsrichtlinien

- Leistung der Datenaufnahme, Harmonisierung, Identitätsbestimmung, Segmentierung und Aktivierung

In Szenarien mit mehreren Organisationen verwaltet die Startseite die zentrale Data 360-Instanz für andere Salesforce-Begleitorganisationen.

**Die Heimatorganisation:**

- Bestimmt den geografischen Standort Ihrer Data 360-Instanz.

- Legt fest, wer Inhaber und Verwalter Ihrer Data 360-Instanz ist. Administratoren in Ihrer Data 360-Startorganisation können auf alle in Data 360 aufgenommenen Daten zugreifen.

- Steuert die zugehörigen Organisationsverbindungen in einer Data Cloud One-Konfiguration.

- Legt die Grundlage für Ihre Unternehmensdatenstrategie fest. Sie später zu ändern, ist schwierig und störend.

Weitere Informationen zu Data 360-Startorganisationen finden Sie unter [Data 360-Integrationsmuster und -praktiken](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/data360_integration_patterns_and_practices).

#### Entscheidung: Vorhandene Organisation oder Neue Organisation als Heimatorganisation?

Die erste wichtige Entscheidung besteht darin, Data 360 in einer vorhandenen Produktionsorganisation bereitzustellen oder eine neue, dedizierte Organisation zu erstellen, die als Ausgangsorganisation fungiert.

<img src="https://a.sfdcstatic.com/developer-website/prod/images/architect/df25_dc_images/Salesforce Org Strategies - Data 360 Existing_Org_vs_New_Dedicated_Org.png" alt="Entscheidungsdiagramm mit vorhandener Organisation und neuer Organisation als Startseite" style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem." />

**Option A: Bereitstellen von Daten 360 in einer vorhandenen Organisation**

**Funktioniert am besten für:** Kunden mit einer einzelnen Salesforce-Organisation oder Kunden mit mehreren Organisationen, die bereits über eine zentrale Organisation verfügen, in der die meisten Geschäftsprozesse ausgeführt werden.

<img src="https://a.sfdcstatic.com/developer-website/prod/images/architect/df25_dc_images/Salesforce Org Strategies - Data360 DC_Home_as_an_existing.png" alt="Diagramm mit Data 360-Bereitstellung in vorhandener Organisation" style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem." />

- **Positiv:**

  - Einfachster Pfad: Data 360 wird dort bereitgestellt, wo sich Ihre CRM-Daten befinden.

  - Sofortiger Zugriff auf lokale Vertriebs-, Service- und Marketingdaten.

  - Es ist keine zusätzliche Integration erforderlich.

  - Weniger zu verwaltende Lizenzen und Umgebungen.

  - Beschleunigt die frühzeitige Akzeptanz, Pilotprogramme und Produktionsanwendungsfälle.

- **Kontra:**

  - Kann die Governance oder die technischen Schulden einer vorhandenen Organisation übernehmen.

  - Wenn keine einzelne "Hauptorganisation" vorhanden ist, kann die Auswahl einer solchen Organisation zu Inhaberschaftsdebatten führen.

  - Die Leistung ist an den Standort der Organisation gebunden und entspricht möglicherweise nicht den Anforderungen der unternehmensweiten Residenz.

  - Wenn mehrere Geschäftseinheiten unterschiedliche Organisationen verwenden, kann die lokale Bereitstellung zu einer Fragmentierung führen, wenn sie nicht mit Data Cloud One gekoppelt ist.

**Beispiel:**

Ein SaaS-Unternehmen mit einer Salesforce-Organisation stellt Data 360 in dieser Organisation bereit, um Kundenabonnement- und Supportdaten zu vereinheitlichen.

**Option B: Bereitstellen von Daten 360 in einer neuen, dedizierten Organisation**

**Funktioniert am besten für:** Kunden mit mehreren Salesforce-Organisationen, die sich nicht auf eine einzelne Hauptorganisation ausrichten können, oder Unternehmen mit einem starken Center of Excellence-Modell.

<img src="https://a.sfdcstatic.com/developer-website/prod/images/architect/df25_dc_images/Salesforce Org Strategies - Data360 DC_Home_as_new_dedicated_org.png" alt="Diagramm mit Data 360-Bereitstellung in einer neuen dedizierten Organisation" style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem." />

- **Positiv:**

  - Sauberes Design für die Unternehmensführung ohne übernommene Organisationskomplexitäten.

  - Zentrale Steuerung über mehrere Geschäftsbereiche hinweg.

  - Flexibilität bei der Auswahl einer Region anhand der Compliance-Anforderungen.

  - Funktioniert als neutrale "Shared Service"-Organisation, die nicht an eine Geschäftseinheit gebunden ist.

  - Einrichten für die künftige Data Cloud One-Architektur (Startorganisation mit mehreren Begleitorganisationen).

- **Kontra:**

  - Kunden müssen eine neue Salesforce-Organisation lizenzieren, in der Data 360 bereitgestellt werden soll.

  - Zusätzliche Integration erforderlich, um die Organisation über eine Data Cloud One-Begleitverbindung mit einer Data 360 zu verbinden.

  - Kann Verwaltungsaufwand verursachen (Benutzerverwaltung, Sicherheit, Identität).

  - Verlangsamte Wertschöpfungszeit im Vergleich zur Bereitstellung in einer vorhandenen Produktionsorganisation.

**Beispiel:**

Ein multinationales Finanzdienstleistungsunternehmen erstellt eine dedizierte Startseitenorganisation zur Bereitstellung von Data 360\. Alle Organisationen der Geschäftseinheit (Einzelhandel, Vermögen, Geschäftsbankwesen) verbinden sich als Begleitorganisationen über Data Cloud One.

**Entscheidungskriterien**

<table>
  <tr>
    <th>Überlegung</th>
    <th>Vorhandene Organisation als Startorganisation (bevorzugte Standardeinstellung)</th>
    <th>Neue Organisation als Heimatorganisation (Alternative)</th>
  </tr>
  <tr>
    <td>Einfachheit</td>
    <td>Aufbauend auf der vorhandenen Benutzer- und Datenstruktur für eine schnellere Einrichtung.<br> Data 360 ist standardmäßig in die Startseite integriert.</td>
    <td>Erfordert die Lizenzierung und Einrichtung einer neuen Salesforce-Organisation sowie zusätzlichen Verwaltungsaufwand für ihre Verwaltung</td>
  </tr>
  <tr>
    <td>Time-to-Value (Zeit bis zum Wert)</td>
    <td>Sofortige Verwendung lokaler CRM-Daten</td>
    <td>Eine langsamere Steigerung und Integration ist erforderlich.</td>
  </tr>
  <tr>
    <td>Governance</td>
    <td>Übernimmt das grundlegende Governance-Modell der vorhandenen Organisation – vorhandene Benutzer und Berechtigungssätze (möglicherweise akzeptabel, wenn die Organisation bereits zentral ist).</td>
    <td>Sauberes Blatt für die Unternehmensführung. Ideal für COE-geführte Modelle.</td>
  </tr>
  <tr>
    <td>Compliance</td>
    <td>Residenz, die an die Region der vorhandenen Organisation gebunden ist</td>
    <td>Flexibilität bei der Auswahl einer Region unabhängig von vorhandenen Organisationen</td>
  </tr>
  <tr>
    <td>Leistung</td>
    <td>Beste Leistung für lokale CRM-Abfragen</td>
    <td>Abhängig von der Konnektivität der Begleitorganisation, unabhängig davon, ob es sich um dieselbe Region oder eine Region mit den anderen Organisationen handelt</td>
  </tr>
  <tr>
    <td>Künftige Skalierbarkeit</td>
    <td>Funktioniert gut in Kombination mit Data Cloud One. Schwerer zu verschieben, wenn die falsche Organisation ausgewählt wurde</td>
    <td>Einfache Skalierung mit Data Cloud One. Entwickelt für Neutralität.</td>
  </tr>
  <tr>
    <td>Kosten</td>
    <td>Geringere inkrementelle Kosten</td>
    <td>Höherer Overhead durch zusätzliche Umgebungen</td>
  </tr>
</table>

#### Empfehlungen

Grundsätzlich gilt: Verwenden Sie eine vorhandene Hauptorganisation als Ausgangsorganisation, um den anfänglichen Aufwand zu minimieren und die Akzeptanz zu beschleunigen. Erstellen Sie nur dann eine neue, dedizierte Startseitenorganisation, wenn Ihre langfristige Governance- oder Compliance-Strategie dies erfordert. Das Erstellen einer neuen, dedizierten Startseitenorganisation ist für größere Unternehmen mit einem Center of Excellence (COE) eine gängige Wahl.

**Umgebung einer einzelnen Organisation**

Stellen Sie Data 360 in Ihrer vorhandenen Produktionsorganisation bereit. Dies maximiert die Einfachheit und den sofortigen Wert. Dadurch wird unnötiger Integrationsaufwand vermieden.

**Umgebung für mehrere Organisationen**

Wählen Sie bevorzugt eine Ihrer wichtigsten Organisationen aus, in der Regel die, in der der Großteil Ihres Unternehmens ausgeführt wird, oder die Organisation, die als zentralisiertes CRM fungiert, um als Ausgangsorganisation zu fungieren. Dadurch wird die Komplexität reduziert, der Setup-Aufwand minimiert und Sie können den Wert von Data 360 schnell realisieren. Durch die Verwendung einer vorhandenen Hauptorganisation werden zudem die Kosten und der Integrationsaufwand für die Verwaltung einer neuen Umgebung vermieden.

**Berücksichtigen einer neuen, dedizierten Heimorganisation**

Das Erstellen einer Startseitenorganisation bietet Flexibilität und Neutralität, jedoch mit einer langsameren Wertschöpfung in diesen Fällen.

- Wenn Ihre Organisation über ein starkes Center of Excellence (CoE) verfügt und die Unternehmensführung von Organisationen der Geschäftseinheit getrennt werden soll.
- Wenn keine einzelne vorhandene Organisation aufgrund von Compliance- oder Organisationseinschränkungen geeignet ist.

### Anwenden einer Strategie für mehrere Organisationen

#### Die Herausforderung für mehrere Organisationen

Unternehmen betreiben oft mehrere Salesforce-Organisationen – und dies ist kein Edge-Kundenvorgang, sondern die Norm. Im Februar 2024 führten bereits etwa 19.000 Salesforce-Kunden mehr als eine Salesforce-Organisation aus.

Warum passiert das?

- **Übernahmen und Fusionen:** Neu erworbene Unternehmen verfügen über eigene Salesforce-Instanzen.
- **Regionale Vorgänge:** Getrennte Organisationen für EU, Nordamerika, Asien-Pazifik usw., oft zur Einhaltung der Datenresidenzgesetze.
- **Funktionale Trennung:** Verschiedene Geschäftseinheiten (z. B. Retail Banking, Vermögensverwaltung, Versicherungen) unterhalten ihre eigenen Organisationen, um Autonomie zu gewährleisten.
- **Regulatorische oder Sicherheitsisolation:** Bestimmte Branchen legen aus Compliance-Gründen logisch unterschiedliche Organisationen fest.
- **Historische oder technische Gründe:** Im Laufe der Zeit häufen Kunden organisch mehrere Organisationen an.

Jeder Grund ist einzeln sinnvoll, aber zusammen ergeben sie eine Fragmentierung der Daten. Ohne verbindende Ebene verfügt jede Organisation nur über eine Teilansicht des Kunden.

Die architektonische Herausforderung: Wie vereinheitlichen Sie Daten organisationsübergreifend in einer einzigen Informationsquelle und beachten dabei Compliance-, Governance- und Autonomieanforderungen?

---

#### Data Cloud One

Data Cloud One ist die Multi-Organisations-Konnektivitätsarchitektur von Salesforce, mit der mehrere Salesforce-Organisationen eine einzelne Data 360-Instanz gemeinsam nutzen können. Dies ist das empfohlene Muster für Unternehmen mit mehreren Salesforce-Organisationen.

In einem beliebigen Data Cloud One-Cluster wird eine Salesforce-Organisation als Ausgangsorganisation festgelegt, die die Data 360-Instanz hostet. Andere Salesforce-Organisationen verbinden sich als Begleitorganisationen und verwenden die zusammengeführten Daten und Metadaten aus Data 360 der Startseitenorganisation.

<img src="https://a.sfdcstatic.com/developer-website/prod/images/architect/df25_dc_images/Salesforce Org Strategies Data 360 DC One.png" alt="Diagramm mit Data Cloud One-Architektur" style="width:100%;border:1px solid #e5e5e5;margin-top:1rem;margin-bottom:1rem." />

**Funktionsweise von Data Cloud One**

- **Datenaufnahme und -vereinheitlichung (Startorganisation)**

  - Die gesamte Konfiguration der Datenaufnahme (Salesforce CRM, externe Quellen, Streaming, Batch) erfolgt nur über die Startseite.

  - Der Data 360-Mandant, der an die Startseitenorganisation gebunden ist, führt die Identitätsbestimmung, Harmonisierung, Modellierung und Vereinheitlichung in vertrauenswürdigen Kundenprofilen aus.

  - Data 360-Verwaltung, Governance-Richtlinien, Tagging und Maskierung werden zentral über die Startseitenorganisation angewendet.

- **Datenbereichsarchitektur**

  - In der Startseite werden Daten in Datenbereichen organisiert, die als logische Container für Daten, Metadaten und Prozesse fungieren.

  - Unternehmen können Datenbereiche für Marken, Regionen oder Geschäftsbereiche erstellen.

  - Freigabe von Datenbereichen: In der Startseite werden bestimmte Datenbereiche selektiv für Begleitorganisationen freigegeben. Dadurch wird sichergestellt, dass nur die relevanten Daten (und die zugehörigen Metadaten) in die richtigen Organisationen fließen.

- **Metadatenfreigabe**

  Begleitorganisationen erhalten Metadatendefinitionen von der Startseite, einschließlich Datenmodellobjekten (DMOs), vereinheitlichtem Profilschema, berechneten Statistiken, Segmenten [und mehr](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_org_data_cloud_features.htm&type=5). Diese werden nativ in der Begleitorganisation angezeigt, als ob es sich um lokale Vermögenswerte handelte, sie sind jedoch mit der Startseite verknüpft.

- **Funktionen in Organisationen vom Typ "Startorganisation" im Vergleich zu Begleitorganisationen**
  Der Funktionszugriff unterscheidet sich je nach Startseite und Begleitorganisation. Begleitorganisationen können keine Daten aufnehmen oder vereinheitlichen und sind bei der Aufnahme, Modellierung und Vereinheitlichung auf die Startseite angewiesen. Begleitorganisationen können auf Data 360-Daten zugreifen, um Data 360-gestützte Plattformfunktionen bereitzustellen, und sie können lokale Statistiken, Segmente und Flows auf der Grundlage der freigegebenen, vertrauenswürdigen Daten erstellen. In der Zukunftsvision können sie auch auf Aktivierungsfunktionen zugreifen.

<table>
  <tr>
    <th>Kapazität</th>
    <th>Home Org (Startorganisation)</th>
    <th>Begleitorganisation</th>
  </tr>
  <tr>
    <td>Konnektoren konfigurieren, Datenströme erstellen, Daten aufnehmen oder Verbunddaten erstellen</td>
    <td>✅</td>
    <td>❌</td>
  </tr>
  <tr>
    <td>Harmonisieren und Vereinheitlichen Erstellen und Ausführen von Datentransformationen und Identitätsbestimmung</td>
    <td>✅</td>
    <td>❌</td>
  </tr>
  <tr>
    <td>Steuern von sicheren Daten mit Datenbereichen und Berechtigungen</td>
    <td>✅</td>
    <td>✅</td>
  </tr>
  <tr>
    <td>Erstellen von Segmenten und Prognosen für Einstein Studio-Modelle</td>
    <td>✅</td>
    <td>✅</td>
  </tr>
  <tr>
    <td>Aktivierungen von Everywhere, Datenaktionen</td>
    <td>✅</td>
    <td>✅</td>
  </tr>
  <tr>
    <td>Plattformfunktionen: Eingabeaufforderungsgenerator, Flows, Berichte, Anreicherung [und mehr](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_org_data_cloud_features.htm&amp;type=5)</td>
    <td>✅</td>
    <td>✅</td>
  </tr>
  <tr>
    <td>Data 360-gestützte Funktionen: Prospecting Center, Sales- und Service Cloud-Funktionen, Agentforce und mehr</td>
    <td>✅</td>
    <td>✅</td>
  </tr>
</table>

- **Plattformfunktionsparität**
  Aus Sicht von Benutzern und Generatoren gibt es nach der Freigabe der Metadaten einige funktionale Unterschiede zwischen Startseiten- und Begleitorganisationen in Bezug auf die Verwendung der Salesforce Platform-Funktionen. Eine Liste der unterstützten Funktionen finden Sie unter [Data 360-Funktionen in Begleitorganisationen](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_org_data_cloud_features.htm&type=5).

  - Sobald Metadaten verfügbar sind, können Salesforce Platform-Funktionen wie Flows, Berichte, Eingabeaufforderungsgenerator, Dashboards und andere plattformeigene Tools in Start- und Begleitorganisationen verwendet werden.

  - Data 360-gestützte Funktionen wie Agentforce, das Prospecting Center, Sales Cloud Einstein und Service Cloud AI-Funktionen funktionieren auch problemlos in Heim- und Begleitorganisationen. Einige Funktionen sind möglicherweise auf dem Weg zur vollständigen Kompatibilität. Das übergeordnete Ziel besteht jedoch darin, für alle cloudübergreifenden Funktionen, die von Data 360 abhängen, die Funktionsparität zwischen Startseiten- und Begleitorganisationen zu gewährleisten.

- **Verbrauchsmodell**
  Alle Aktivitäten der Begleitorganisation (Abfragen, Segmentausführungen, durch Data 360 ausgelöste Flows, AI-Nutzung, Einstein Trust Layer-Protokollierung usw.) verbrauchen Data 360-Guthaben aus der Startseite. Verbrauchs-Flows in eine Richtung: Gutschriften werden zentralisiert, in Rechnung gestellt und mit der Gutschriftszuteilung der Heimatorganisation abgeglichen. Sie können jedoch einen Drilldown ausführen, um zu sehen, wie viele Gutschriften jede einzelne Organisation in Digital Wallet verwendet hat.
- **Designprinzip: Horizontale Konstruktion**
  Das horizontale Konstrukt in Data 360 ist ein grundlegendes Designprinzip, das hauptsächlich über Data Cloud One implementiert wird und es ermöglicht, dass sich eine einzelne Data Cloud-Instanz über mehrere, unterschiedliche Salesforce CRM-Organisationen erstreckt. Ziel ist es, dass jede neue veröffentlichte Funktion ohne zusätzliche Einrichtung in Heim- und Begleitorganisationen funktioniert. Diese Funktion stellt sicher, dass Data Cloud One nicht nur eine Datenarchitektur ist, sondern ein grundlegendes Element der Salesforce Platform.

---

#### Entscheidung: Mehrere Datenorganisationen im Vergleich zu freigegebenen Daten 360 (Data Cloud One)

Unternehmen mit mehreren Organisationen müssen auswählen, wie und wo Data 360 in ihrem Ökosystem platziert werden soll. Möchten sie unabhängige Data 360-Organisationen in jeder Organisation bereitstellen oder Data Cloud One verwenden, um Organisationen unter einer einzigen Startseite zu vereinheitlichen?

**Option A: Mehrere unabhängige Data 360-Organisationen**

Jede Salesforce-Organisation stellt ihre eigene Data 360-Instanz bereit.

**Positiv:**

- **Autonomie:** Jede Geschäftseinheit oder Region steuert ihre eigenen Data 360.

- **Einfachheit in jeder Organisation:** Governance, Sicherheit und Anpassungen sind lokalisiert.

- **Einhaltung gesetzlicher Vorschriften:** Dies ist nützlich, wenn eine strikte behördliche Trennung erforderlich ist (beispielsweise dürfen Daten keine Grenzen überschreiten).

**Kontra:**

- **Datensilos:** Vereinheitlichte Profile können organisationsübergreifend nicht erreicht werden.

- **Höhere Kosten:** Jede Instanz erfordert Lizenzierung, Verwaltung und Integration. Kunden nehmen dieselben Quelldaten schließlich mehrfach in mehreren verschiedenen Organisationen auf.

- **Doppelte Arbeit:** Die Identitätsbestimmung, Segmentierung und Anreicherung müssen in jeder Data 360-Instanz wiederholt werden.

**Option B: One Shared Data 360 (Data Cloud One-Cluster)**

Eine einzelne Data 360-Lösung wird in einer Startseite bereitgestellt, während andere Salesforce-Organisationen als Begleitorganisationen verbunden sind.

**Positiv:**

- **Single Source of Truth (SSOT):** Alle Organisationen verwenden ein einheitliches Datenmodell.

- **Kosteneffizienz:** Verwalten Sie nur eine Data 360-Lizenz und -Infrastruktur.

- **Einheitliche Unternehmensführung:** Zentral angewendete Richtlinien, Sicherheits- und Compliance-Kontrollen.

- **Organisationsübergreifende Anreicherung:** Greifen Sie organisationsübergreifend auf harmonisierte Profile, Statistiken und Segmente zu.

- **AI-Bereitschaft:** Ein unternehmensweites Datenset ermöglicht eine bessere Schulung und Aktivierung von AI-Modellen.

- **Zukunftssicher:** Das Hinzufügen neuer Begleitorganisationen ist einfach, da keine neuen Data 360-Organisationen erforderlich sind.

**Kontra:**

- **Zusätzliche Zubereitung:** One Data 360 erfordert eine Planung für die Verbindung zwischen Organisation und Zuhause.

- **Überlegungen zur Latenz:** Begleitorganisationen in verschiedenen Regionen sehen möglicherweise langsamere Abfragen.

- **Komplexe Governance:** Wenn jede Organisation unterschiedliche Anpassungsanforderungen hat, kann die detaillierte Verwaltung komplex sein.

**Option C: Mehrere Data Cloud One-Cluster**

**Manchmal** kann es aufgrund von Governance, Compliance oder anderen Geschäftsanforderungen unpraktisch sein, jede Organisation zusammenzufassen. Dies kann dazu führen, dass eine Hybridlösung implementiert werden muss, in der das Unternehmen mehrere Data 360-Organisationen betreibt, von denen jede die Ausgangsorganisation für einen anderen Cluster von Begleitorganisationen ist.

**Beispiel:**

Ein multinationales Unternehmen verfügt über Salesforce-Organisationen in verschiedenen Regionen, darunter Europa, die USA und Asien. Zur Einhaltung der Verordnungen zur regionalen Datenresidenz stellen sie für jede separate Region eine Data 360 bereit.

**Entscheidungskriterien**

<table>
  <tr>
    <th>Überlegung</th>
    <th>Mehrere unabhängige Data 360-Organisationen</th>
    <th>One Shared Data 360 (Data Cloud One)</th>
  </tr>
  <tr>
    <td>Autonomie</td>
    <td>Hohe Autonomie für jede Organisation oder Geschäftseinheit</td>
    <td>Zentralisierte Verwaltung, weniger Autonomie pro Organisation</td>
  </tr>
  <tr>
    <td>Compliance</td>
    <td>Nützlich, wenn eine strenge Trennung erforderlich ist (z. B. regionale Gesetze)</td>
    <td>Funktioniert am besten, wenn die Residenz die Zentralisierung zulässt</td>
  </tr>
  <tr>
    <td>Kosten</td>
    <td>Höhere Lizenzierungs- und Administratorkosten</td>
    <td>Kosteneffizienter; eine Lizenz für viele Organisationen</td>
  </tr>
  <tr>
    <td>Governance</td>
    <td>Fragmentiert; Richtlinien unterscheiden sich je nach Organisation</td>
    <td>Zentralisierte, organisationsübergreifend konsistente Richtlinien</td>
  </tr>
  <tr>
    <td>Datensilos</td>
    <td>Jede Organisation mit eigener Ansicht Kein Unternehmen 360</td>
    <td>Vereinheitlichtes Datenset, keine Duplizierung</td>
  </tr>
  <tr>
    <td>AI/Analysen</td>
    <td>Beschränkt auf die Daten der einzelnen Organisationen</td>
    <td>Unternehmensweite Modelle mit höherer Genauigkeit</td>
  </tr>
  <tr>
    <td>Komplexität</td>
    <td>Mehr zu verwaltende Instanzen, mehr Integrationen</td>
    <td>Einfachere Architektur, weniger bewegliche Teile</td>
  </tr>
  <tr>
    <td>Leistung</td>
    <td>Bestens geeignet für Anwendungsfälle innerhalb der Organisation</td>
    <td>Potenzielle Erhöhung der Latenz mit Zugriff auf Begleitorganisationen</td>
  </tr>
</table>

---

#### Empfehlungen

**Bevorzugtes Muster: Data Cloud One**

Wenn Sie die Verwaltung vereinfachen und die Kosten in Unternehmen mit mehreren Organisationen optimieren möchten, verwenden Sie eine einzelne Startseite mit verbundenen Begleitorganisationen.

**Wann mehrere Data 360-Organisationen verwendet werden:** Verwenden Sie mehrere Data 360-Organisationen nur dann, wenn dies aufgrund der Compliance, der Residenz oder der Organisationsautonomie unbedingt erforderlich ist (beispielsweise wenn europäische Vorgänge aufgrund von Vorschriften vollständig von US-amerikanischen Vorgängen getrennt bleiben müssen).

**Auswählen der Startseite in Data Cloud One:** Ziehen Sie zunächst eine Ihrer wichtigsten Organisationen in Betracht, in der Regel eine Ihrer Hauptorganisationen. Die Bereitstellung von Data 360 dort kann die Komplexität minimieren und den frühen Wert maximieren.

Sie sollten nur dann eine dedizierte Startseitenorganisation erstellen, die von einem COE-Team verwaltet wird, wenn keine vorhandene Organisation geeignet ist.

**Allgemeines Prinzip:**

Minimieren Sie in Umgebungen mit mehreren Organisationen die Anzahl der Data 360-Organisationen. Bevorzugen Sie Data Cloud One als Standardmuster, um Duplikate zu reduzieren, die AI-Bereitschaft zu aktivieren und die Verwaltung zu vereinfachen.

### Freigeben von Daten zwischen Data 360-Organisationen

#### Die Notwendigkeit der Datenfreigabe

Obwohl Data Cloud One für die meisten Unternehmen der empfohlene Ansatz ist, gibt es Szenarien, in denen Kunden mehrere Data 360-Instanzen bereitstellen müssen, darunter:

- **Regionale Compliance.** Ein multinationaler Einzelhändler stellt eine Data 360 in der EU und eine weitere in den USA bereit. Die Data 360-zu-Data 360-Datenfreigabe ermöglicht es dem Unternehmen, Statistiken aus lokalen Daten zu erstellen und die Statistik dennoch für die US-Zentrale freizugeben.
- **Zusammenarbeit der Geschäftseinheit.** Ein Konglomerat führt separate Data 360-Organisationen für Einzelhandel und Versicherungen aus. Durch die Datenfreigabe zwischen Data 360-Organisationen können Benutzer auf eine einzelne, vertrauenswürdige Datenquelle zugreifen, ohne sie verschieben oder kopieren zu müssen. Bei der Datenfreigabe zwischen Data 360-Organisationen erhält die Versicherungsorganisation das Segment "High-Value Customer" (Kunden mit hohem Wert) des Einzelhandels für gezielte Cross-Selling-Kampagnen.
- **Fusionen und Übernahmen.** Eine Muttergesellschaft erwirbt eine Tochtergesellschaft mit eigenem Data 360\. Durch die Beibehaltung kurzfristiger Datensilos werden die Datensicherheit und die SSOT-Integrität gewahrt. Gleichzeitig ermöglicht die Freigabe von Daten zwischen zwei Data 360-Instanzen die notwendige Zusammenarbeit während der Umstellung.
- **Verbund-Führungskraft-Dashboards.** Eine multinationale Streuung über Kontinente stellt einzelne Data 360-Organisationen pro Region bereit. Führungskräfte möchten eine Verbundansicht der vierteljährlichen Leistung. Jede regionale Data 360-Anwendung gibt aggregierte berechnete Statistiken für eine "Führungsorganisation" frei und ermöglicht so unternehmensweite Berichte.

#### Funktionsweise der Datenfreigabe

Wenn mehrere Data 360-Organisationen vorhanden sind, erfolgt die Zusammenführung nicht automatisch. Mit der Datenfreigabe von Data 360 zu Data 360 können Kunden bestimmte Objekte zwischen Data 360-Instanzen ohne Duplikate oder benutzerdefinierte Pipelines freigeben. Hierbei handelt es sich um einen Mechanismus zur Freigabe von Nullkopie-Metadaten, der für die Zusammenarbeit zwischen Data 360-Organisationen entwickelt wurde.

- Jede Data 360 wird in ihrer eigenen Heimatorganisation bereitgestellt.

- Administratoren können eine Datenfreigabe erstellen – eine Gruppierung bestimmter Objekte, die sie freigeben möchten.

- Der Zugriff auf die ausgewählten Daten wird für Data 360 einer Zielorganisation freigegeben, wobei die Objekte wie lokal definiert angezeigt werden. Nur der Zugriff wird freigegeben, die zugrunde liegenden Daten verbleiben in der Quelldatei Data 360.

- Tags werden nicht freigegeben. Nur die Rohobjekte werden zur Verfügung gestellt. Die Zielorganisation muss bei Bedarf alle Governance-, Betriebs- oder AI-Tags erneut anwenden.

#### Wichtige Unterschiede zu Data Cloud One

- In Data Cloud One verwenden mehrere Begleitorganisationen eine einzelne Data 360-Instanz. Plattformfunktionen wie Agentforce, das Center für potenzielle Kunden und Tableau Next werden mit denselben zugrunde liegenden Daten ausgeführt, um Konsistenz zu gewährleisten.

- Bei der Datenfreigabe zwischen Data 360-Organisationen verfügt jede Organisation über ihre eigenen Data 360-Funktionen. Funktionen wie Agentforce in Organisation A und Organisation B funktionieren jeweils unabhängig von ihrer lokalen Instanz. Es erfolgt keine automatische Freigabe. Es müssen bewusste Datenfreigaben erstellt werden, um nur an bestimmten Objekten zusammenzuarbeiten.

#### Vor- und Nachteile der Datenfreigabe zwischen Data 360-Organisationen

<table>
  <tr>
    <th>Faktor</th>
    <th>Pros</th>
    <th>Nachteile</th>
  </tr>
  <tr>
    <td>Datenresidenz</td>
    <td>Unterstützt die regionale Trennung und ermöglicht gleichzeitig die Zusammenarbeit.</td>
    <td>Die Verwaltung mehrerer Data 360-Organisationen entfällt nicht.</td>
  </tr>
  <tr>
    <td>Datenduplizierung</td>
    <td>Nullkopie; keine Duplizierung von Objekten.</td>
    <td>Erfordert eine bewusste Auswahl von Objekten für die Aufnahme in jede Datenfreigabe.</td>
  </tr>
  <tr>
    <td>Governance</td>
    <td>Die Freigabe erfolgt explizit und bewusst (Objektebene).</td>
    <td>Es werden keine Tags oder Richtlinien verwendet. Die Zielorganisation muss die Governance erneut anwenden.</td>
  </tr>
  <tr>
    <td>Komplexität</td>
    <td>Ermöglicht die selektive Zusammenarbeit ohne Zentralisierung.</td>
    <td>Erfordert die Verwaltung mehrerer Data 360-Organisationen und Datenfreigaben.</td>
  </tr>
  <tr>
    <td>**AI/Analytics**</td>
    <td>Regionale AI/Analysen möglich; Statistiken können organisationsübergreifend freigegeben werden.</td>
    <td>Keine unternehmensweite AI, es sei denn, Daten werden bewusst freigegeben.</td>
  </tr>
  <tr>
    <td>**Plattformfunktionen**</td>
    <td>Die Data 360-gestützten Funktionen jeder Organisation werden unabhängig ausgeführt.</td>
    <td>Keine automatische Freigabe. Duplizierungsrisiko, wenn nicht sorgfältig geplant.</td>
  </tr>
  <tr>
    <td>Kosten</td>
    <td>Kann den Bedarf an ETL-Pipelines reduzieren.</td>
    <td>Für mehrere Data 360-Organisationen fallen weiterhin Kosten an. Verbraucht Gutschriften für Datenabfragen und die Datenfreigabe.</td>
  </tr>
</table>

#### Entscheidungskriterien

<table>
  <tr>
    <th>Überlegung</th>
    <th>Data Cloud One (für mehrere Organisationen bevorzugt)</th>
    <th>Datenfreigabe zwischen Data 360-Organisationen</th>
  </tr>
  <tr>
    <td>Single Source of Truth (Einzelne Quelle der Wahrheit)</td>
    <td>Ja, alle Organisationen verwenden ein gemeinsames Datenmodell.</td>
    <td>Nein, jede Data 360 verfügt über ein eigenes Datenmodell.</td>
  </tr>
  <tr>
    <td>Compliance</td>
    <td>Funktioniert nur, wenn die Residenz die Zentralisierung zulässt.</td>
    <td>Wird benötigt, wenn Residenzgesetze die Zentralisierung verhindern.</td>
  </tr>
  <tr>
    <td>Governance</td>
    <td>Zentralisiert, konsistent.</td>
    <td>Verbunden; bewusste Freigaben auf Objektebene.</td>
  </tr>
  <tr>
    <td>Komplexität</td>
    <td>Weniger bewegliche Teile, einfacher.</td>
    <td>Komplexer: Erfordert Konfigurationsdatenfreigaben und mehrere Datenorganisationen.</td>
  </tr>
  <tr>
    <td>AI/Analysen</td>
    <td>Unternehmensweite AI-Modelle.</td>
    <td>Regionale AI. Geben Sie Statistiken selektiv frei.</td>
  </tr>
  <tr>
    <td>Plattformfunktionen</td>
    <td>"Shared Data 360" bedeutet, dass alle Funktionen konsistent zu Hause + Begleiter funktionieren.</td>
    <td>Funktionen werden in jeder Data 360 unabhängig ausgeführt. Die Freigabe muss explizit sein.</td>
  </tr>
</table>

#### Empfehlungen

**Wenn Ihr Unternehmen über mehrere Data 360-Organisationen verfügt**

- Verwenden Sie die Datenfreigabe zwischen Data 360-Organisationen, um zwischen ihnen zusammenzuarbeiten, statt benutzerdefinierte Pipelines zu erstellen oder Daten zu duplizieren.

- Geben Sie bestimmte Objekte (DMOs, berechnete Statistiken, Segmente) frei, indem Sie Datenfreigaben erstellen und sie Zielorganisationen erteilen.

- Tags werden nicht freigegeben. Die empfangende Organisation muss Tags erneut anwenden, um die Verwaltung, die Klassifizierung oder die AI-Anreicherung zu gewährleisten.

**Datenfreigabe zwischen Data 360-Organisationen verwenden**

- Erfüllung gesetzlicher Anforderungen, die eine Zentralisierung verhindern.

- Aufrechterhalten der Geschäftseinheitsautonomie bei gleichzeitiger Aktivierung der selektiven Zusammenarbeit.

- Bereitstellen von Verbund-Führungskraft-Dashboards in mehreren Regionen.

- Überbrücken von M&A-Szenarien, in denen eine Konsolidierung nicht sofort möglich ist.

**Sorgfältig entwerfen**

Behandeln Sie die Data 360-zu-Data 360-Datenfreigabe als Verbundstrategie und nicht als Ersatz für Data Cloud One.

- Verwenden Sie die objektspezifische Freigabe.
- Vermeiden Sie eine Überfreigabe.
- Passen Sie Datenfreigaben an Geschäfts- und Compliance-Anforderungen an.

#### Merken

Die Planung Ihrer Datenstrategie für die Data 360-Bereitstellung ist eine wichtige, langfristige architektonische Entscheidung, die unternehmensweit und nicht organisationsübergreifend getroffen werden muss. Diese frühe strategische Entscheidung bestimmt, wie Kundendaten vereinheitlicht, wie die Unternehmensführung erzwungen wird und wie wichtige Plattformfunktionen – insbesondere AI und Analysen – organisationsweit skaliert werden. Planen Sie Governance- und Inhaberschaftsmodelle im Voraus und vermeiden Sie kurzfristige Abkürzungen, die später zu Fragmentierung und erhöhter Komplexität führen.

## Ressourcen

[Was ist Customer 360?](https://www.salesforce.com/products/what-is-customer-360/)

[Data 360-Integrationsmuster und -praktiken](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/data360_integration_patterns_and_practices)

[Data 360-Architektur](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/data-360-architecture)

[Data 360-Sicherheitsarchitektur](https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/data360_security_architecture)

**Über die Autoren**

Kunal Goyal ist Director of Product Management bei Salesforce und konzentriert sich auf die Weiterentwicklung der Architektur und Skalierbarkeit von mehreren Organisationen in Data 360\. Seit 2017 hat er mehrere Initiativen und Produkte mit Schwerpunkt auf organisationsübergreifender Zusammenarbeit und mandantenübergreifendem Systemdesign geleitet. Kunal ist einer der Architektur-Leads für bewährte Vorgehensweisen in Data 360 und Produktinhaber für Data Cloud One, Setup, Bereitstellung und Administratorerfahrungen.

Erin Wagner Tidwell ist technische Hauptautorin und Inhaltsdesignerin für Data 360\. Sie arbeitet seit 2013 bei Salesforce und ist bestrebt, Data 360 durch klare, konsistente und genaue technische Dokumentation und Kommunikation in der Anwendung leichter verständlich zu machen.

Yugandhar Bora ist Software Engineering Architekt bei Salesforce und spezialisiert sich auf die Datenarchitektur innerhalb der Plattform für Daten- und Intelligenzanwendungen. Er leitet Initiativen des Enterprise Architecture Review Board (EARB), die sich auf die Datenverwaltung und vereinheitlichte Datenmodelle konzentrieren, und trägt gleichzeitig zu automatisierten Plattformbereitstellungslösungen bei.

Samarpan Jain ist Principal Architect bei Salesforce und spezialisiert sich auf Commerce Cloud, Plattformintegration und organisationsübergreifende Architektur. Als einer der am längsten beschäftigten Mitarbeiter von Salesforce leitet er wichtige Initiativen wie die Einhaltung der Vorschriften für die Datenresidenz für Behördenkunden und Data 360-Nutzungsattributionssysteme.
