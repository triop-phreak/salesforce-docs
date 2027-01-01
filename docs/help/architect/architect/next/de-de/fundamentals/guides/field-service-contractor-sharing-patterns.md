---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: ed1562f81f3967dfafc7ebb9cafdd7dd0949eba6cec0783a2d45c9f1f2e91520
title: "Architekturmuster für Field Service: Optimieren der Freigabe und Sichtbarkeit von Vertragsnehmern im richtigen Maßstab"
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/fundamentals/guides/field-service-contractor-sharing-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/fundamentals/guide/field-service-contractor-sharing-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 46dfd17720c686cc65e52d0154a688306ccf6a9177a03e695de3a5b74c2cb4bd
products:
  - Fundamentals
  - Architect Site Content Repo
updated_at: 2026-07-01T00:00:00Z
---
## Executive Summary (Zusammenfassung)

In Salesforce Field Service-Umgebungen (SFS) im großen Umfang erfordert die Verwaltung externer Vertragsnehmernetzwerke ein ausgewogenes Verhältnis zwischen Plattformsicherheit und Planungsleistung. In dieser Anleitung werden zwei primäre Architekturmuster verglichen: das traditionelle **regionsbasierte** Muster und das neue **accountbasierte Freigabemuster** für den Zugriff und die Verwaltung durch externe Vertragsnehmer. In diesem Beitrag werden beides eingehend beschrieben, um Organisationen bei der Auswahl der grundlegenden Struktur zu unterstützen, die ihre operativen Ziele am besten unterstützt, und um die Kompromisse zwischen den einzelnen Optionen zu verstehen.

Diese Musterauswahl wirkt sich auf die Planungseffizienz, die Ressourcenauslastung und die Disponentenproduktivität aus. Durch die Auswahl des richtigen Ansatzes gewährleisten Unternehmen eine nahtlose Erfahrung für interne Mitarbeiter und externe Partner und behalten gleichzeitig die langfristige Skalierbarkeit ihrer Lösung bei.

Diese grundlegende Entscheidung bestimmt nicht nur die unmittelbaren operativen Vorteile, sondern auch die Bereitschaft einer Organisation zum autonomen Service. Das accountbasierte Freigabemuster bietet die einheitliche Datensichtbarkeit, die Agentforce, insbesondere der Planungsagent für Field Service, benötigt, um eine ganzheitliche Auswertung durchzuführen, ohne durch künstliche Datensilos eingeschränkt zu werden. Durch die Account-basierte Freigabe kann Data Cloud zudem Leistungskennzahlen von Vertragsnehmern effektiver aggregieren, was einen nahtlosen Wettbewerbsvergleich ermöglicht und gleichzeitig die strenge Datenisolation gewährleistet, die in Umgebungen mit mehreren Anbietern erforderlich ist.

### Takeaways

- **Wählen Sie Ihr Muster anhand von Wettbewerbsüberschneidungen aus.** Wenn externe Vertragsnehmer mit internen oder anderen externen Ressourcen in freigegebenen Regionen konkurrieren, ist die accountbasierte Freigabe wahrscheinlich die architektonisch richtige Wahl. Die regionsbasierte Freigabe ist nur dann angemessen, wenn Vertragsnehmer exklusive, sich nicht überschneidende Servicebereiche/Aufträge erhalten.
- **Vermeiden Sie die Zersiedelung von Regionen.** Durch das Erstellen von dedizierten Vertragsnehmerregionen, um bei Bedarf eine Datenisolierung zu erreichen, wird die Hierarchie aufgebläht, was die Planungseffizienz und -leistung beeinträchtigt und den Verwaltungsaufwand erheblich erhöht. Durch die accountbasierte Freigabe wird dieses Problemmuster beseitigt.
- **Schaffen Sie die Grundlage für die AI-gesteuerte Planung.** Der Planungsagent für Field Service und das Optimierungsmodul weisen eine bessere Leistung auf, wenn sie über eine vollständige Sichtbarkeit des Ressourcenpools verfügen. Regionsbasierte Freigabestrukturen verhindern dies. Accountbasierte Freigaben sind die gewünschte architektonische Grundlage.

## Einführung – Die Entwicklung von Vertragsnehmernetzwerken

In den letzten zehn Jahren haben sich die Netzwerke von Vertragsnehmern im Außendienst von Ad-hoc-Erweiterungen interner Teams zu strategischen, bewusst strukturierten Ökosystemen in verschiedenen Branchen entwickelt, darunter Telekommunikation, Versorgungsunternehmen, Heimdienste und mehr. Viele Außendienstvorgänge basieren nun neben Vollzeitmitarbeitern auf Vertragsnehmern, was klare Regeln für Zugriff, Sichtbarkeit und Disponentenkontrolle erfordert.

Wenn Organisationen Salesforce Field Service verwenden, hängt die Art und Weise, wie sie diese externen Ressourcen entwerfen und verwalten – sei es durch Regionsmuster, Account-zentrierte Freigabe oder Hybride –, direkt davon ab, wie sicher und effizient sie die Arbeit für eine gemischte Belegschaft planen können.

## Zielgruppe

Dieser Leitfaden richtet sich an technische und strategische Beteiligte, die für das Design, die Leistung und die Skalierbarkeit von Salesforce Field Service-Implementierungen verantwortlich sind:

- **Lösungs- und technische Architekten:** Auswerten der Auswirkungen unterschiedlicher Freigabemuster auf die Planungs- und Optimierungseffizienz.
- **Field Service Operations-Leiter:** Um die Kompromisse zwischen verschiedenen Personas von Vertragsnehmern zu verstehen, beispielsweise "Benannte Vertragsnehmer", "Vertragsnehmerunternehmen" und "Gelegenheitsarbeiter".
- **Salesforce-Administratoren:** Erhalten von Statistiken dazu, wie Serviceregionen und Plattformfreigabetabellen zur Verwaltung komplexer Sicherheitsanforderungen verwendet werden.

## Definieren des SFS-Vertragsnehmers

Die Persona des Vertragsnehmers im Geltungsbereich bestimmt direkt die entsprechende Freigabearchitektur. Jede Kategorie hat unterschiedliche Auswirkungen darauf, wie der Zugriff auf Datensatzebene strukturiert ist, wie der Optimizer die Ressourcenverfügbarkeit wahrnimmt und wie die Lösung skaliert wird:

- **Name des Vertragsnehmers:** Eine einzelne externe Ressource, die ähnlich wie ein interner Mitarbeiter behandelt wird. Für einen benannten Vertragsnehmer ist eine dedizierte Benutzerlizenz erforderlich. Das Freigabemodell spiegelt interne Zugriffsmuster für Techniker wider, wodurch dies die Persona für Vertragsnehmer mit der geringsten Komplexität ist, die unterstützt werden soll.
- **Vertragsnehmerunternehmen:** Eine Drittanbietereinheit, die ihre eigene Belegschaft verwaltet. In SFS werden Vertragsnehmerunternehmen als kapazitätsbasierte Ressourcen dargestellt, wobei die übergeordnete Organisation Arbeit plant und dem Unternehmen statt einer bestimmten Einzelperson zuweist.
- **Gelegenheitsarbeiter:** Ein Benutzer, der vorübergehend über mehrere Regionen hinweg tätig ist. Die architektonisch komplexeste Persona. Transiente Beziehungen mit mehreren Regionen bedeuten, dass regionsbasierte Freigabegrenzen zusammenbrechen, sodass die Sichtbarkeit dynamisch auf Datensatzebene und nicht durch statische geografische Zuweisung verwaltet wird.

## Grundlegendes zur Komplexität von Vertragsnehmern

### Warum die Verwaltung von Vertragsnehmern komplex ist

Diese Muster sind komplex, da die übergeordnete Organisation und die Ziele des Vertragsnehmers technisch oft nicht übereinstimmen.

1. **Divergente Ziele:** Die übergeordnete Organisation konzentriert sich in erster Linie auf die Kundenzufriedenheit und die vertragliche Arbeit/Vereinbarung (z. B. Ressourcenvoreinstellungen, schnelle und zeitnahe Wartung und Verwaltung der Arbeits- und Arbeitszeitverteilung zwischen Vertragsnehmern). Vertragsnehmer konzentrieren sich dagegen in der Regel auf die Maximierung der zugewiesenen Arbeit und minimieren gleichzeitig Fahrzeit und Betriebskosten.

2. **Wettbewerb:** Im Gegensatz zu internen Mitarbeitern sind verschiedene Vertragsnehmerunternehmen oft direkte Wettbewerber. Während die übergeordnete Organisation eine ganzheitliche Sicht auf die Region benötigt (Transparenz), fordern die Vertragsnehmer eine strikte Isolation von den Vorgängen (Isolation).

3. **Markenintegrität:** Für den Endkunden repräsentiert der Mitarbeiter Ihre Marke, wodurch die Muttergesellschaft oft Echtzeit-Statusaktualisierungen anzeigen muss. Vertragsnehmer schützen ihre internen Vorgänge jedoch oft in einem geschlossenen System oder "Blackbox".

4. **Sichtbarkeit und Sicherheit:** Während eine freigegebene Serviceregion in der Regel eine universelle Sichtbarkeit aller zugewiesenen Ressourcen voraussetzt, benötigen Umgebungen mit mehreren Vertragsnehmern ein differenzierteres Sicherheitsmuster. Um die Integrität des Wettbewerbs und den Datenschutz zu gewährleisten, müssen Vertragsnehmer unbedingt daran gehindert werden, auf die proprietären Namen, Pläne oder Ressourceninformationen des jeweils anderen zuzugreifen.

### Die Kernspannung – Transparenz und Isolation

| Rolle                 | Anforderung                                                                                                                                                                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Die Organisation** | Erfordert Einblick in alle Techniker, sowohl externe (einschließlich Vertragsnehmer) als auch interne, und möchte, dass das Planungs- und Optimierungsmodul sie zusammen für die vollständige regionale Optimierung berücksichtigt.            |
| **Die Vertragsnehmer**  | Arbeiten Sie als geschlossenes System oder "Blackbox", um proprietäre Vorgänge zu schützen und eine strenge Isolation gegenüber Mitbewerbern, die in derselben Region tätig sind, oder gegenüber den internen Technikern der Organisationen zu verlangen. |
| **Die Herausforderung**    | Entwicklung eines Systems, das sowohl Effizienz als auch Transparenz für die Organisation bietet und gleichzeitig die erforderliche Transparenz und den erforderlichen Zugriff für Partner gewährleistet.                                                               |

### Die Matrix für die Komplexität von Vertragsnehmern

Das Vertragsnehmerdesign in Salesforce Field Service umfasst drei verschiedene Betriebsmodelle, die sich jeweils auf die Sichtbarkeit von Ressourcen, die Inhaberschaft von Disponenten und die Lizenzierung auswirken:

1. Externe Kapazitätszuteilung
2. Partner-Selbstplanung
3. Interner geführter Versand

**Zuteilung externer Kapazität (außerhalb der Plattform):** Der Vertragsnehmer verwaltet seine Belegschaft extern und stellt eine definierte Kapazität (beispielsweise 10 verfügbare Stunden) anstelle einzelner Technikerpläne bereit. Diese Kapazität wird zu Planungszwecken wie ein Bucket von Stunden oder Arbeitselementen behandelt.

**Partner-Selbstplanung:** Vertragsnehmermanager melden sich über eine Experience-Site bei Salesforce an, um ihre eigenen Teams zu planen. Sie erfordern eine strenge Isolation von anderen Partnern.

**Interner geführter Versand:** Interne Disponenten planen Vertragsnehmertechniker direkt. Vertragsnehmer verwenden die Field Service Mobile-Anwendung zur Ausführung.

:::warning

Für den internen Disponenten ist eine vollständige SFS-Lizenz erforderlich. Vertragsnehmertechniker in diesem Modell benötigen nur eine Field Service Mobile-Lizenz (oder eine Community-Lizenz mit mobilem Zugriff).

:::

| Dimension               | Externe Kapazitätszuteilung | Partner-Selbstplanung    | Interner geführter Versand                                    |
| ----------------------- | ---------------------------- | -------------------------- | -------------------------------------------------------- |
| **Ressourcensichtbarkeit** | Nur Kapazität                | Partnerinhaber              | Vollständig intern                                            |
| **Wer disponiert**      | Vertragsnehmer (extern)        | Vertragsnehmer (in Salesforce) | Interner Disponent                                      |
| **Salesforce-Lizenzen** | Minimal                      | Experience Cloud           | Full SFS (Disponent); Community (Vertragsnehmertechniker) |

### Muster im Umfang

| Mustername                | Beschreibung                                                                                                                                                                                                 |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Regionsbasierte Freigabe** | Vertragsnehmer werden dedizierten, isolierten Serviceregionen zugewiesen. Die Datensatzsichtbarkeit richtet sich nach der Regionsmitgliedschaft. Jedes Unternehmen oder jede Gruppe von Vertragsnehmern arbeitet innerhalb einer harten geografischen Grenze.    |
| **Accountbasierte Freigabe**   | Vertragsnehmer arbeiten innerhalb der geografischen Standardregionsstruktur zusammen mit internen/anderen externen Ressourcen. Die Sichtbarkeit auf Datensatzebene wird durch Freigaberegeln gesteuert, wodurch ein einheitlicher Ressourcenpool aktiviert wird. |

## Freigabe und Sichtbarkeit – regionsbasierte Freigabe

Bei diesem Muster fungiert die **Serviceregion** als primäre Sicherheitsgrenze. Jedes Vertragsnehmerunternehmen ist seiner eigenen eindeutigen Region "Untergeordnet" zugewiesen.

![Regionsbasierte Freigabehierarchie mit einer übergeordneten Region mit drei untergeordneten Regionen, die jeweils einem anderen Vertragsnehmerunternehmen mit eigenen Ressourcen zugewiesen sind](https://architect.salesforce.com/ns-assets/territory-based-sharing-hierarchy.png)

### Allgemeine Anwendungsfälle

- Kleine Partnernetzwerke
- Partner mit sich streng nicht überschneidenden geografischen Regionen
- Situationen, in denen sich die Arbeit von Vertragsnehmern grundlegend von der Arbeit mit internen Ressourcen unterscheidet und der Wettbewerb ausgeschaltet wird (z. B. verarbeiten externe Vertragsnehmer nur "Installationen vom Typ A", während interne Ressourcen alle anderen Arbeitstypen bearbeiten)

### Vorteile

- **Vereinfachte Konfiguration:** Verwendet die standardmäßige Einrichtung und Automatisierung der Benutzerregion.
- **Löschen des Daten-Buckets:** Gewährleistet eine einfache Datensichtbarkeit und vereinfachte Sicherheitsverwaltung durch standardmäßige Serviceregionsobjekte.

### Nachteile und technische Schulden

- **Optimierungseffizienz:** Das Modul kann Ressourcen nicht über Regionsgrenzen hinweg auswerten, was eine optimale Planung und eine effiziente Weiterleitung verhindert.
- **Regionsverbreitung:** Das Erstellen einer größeren Anzahl von Regionen für eine sehr geringe Anzahl von Ressourcen führt zu Planungsaufwand.
- **Gantt-Leistung:** Große Hierarchien (1K+-Regionen) können zu erheblichen Leistungsengpässen und zum Erreichen von Plattformobergrenzen führen.

## Freigabe und Sichtbarkeit – Accountbasierte Freigabe

Dieser Leitfaden stellt einen neuen Lösungsansatz vor: **Accountbasierte Freigabe** (implementiert über die nativen kriterienbasierten Freigaberegeln von Salesforce, denselben Plattformmechanismus, der zum Gewähren von Datensatzzugriff auf der Grundlage von Feldwerten verwendet wird). Die accountbasierte Freigabe entkoppelt die **Sichtbarkeit** von der **geografischen**. Regionen bleiben groß und kontinuierlich, während die Sichtbarkeit über die Freigabetabellen der Plattform basierend auf einer Accountbeziehung verwaltet wird. Praktisch werten kriterienbasierte Freigaberegeln ein Feld im Datensatz (z. B. `ServiceResource.Company`) aus und geben diesen Datensatz automatisch für die entsprechende Gruppe frei. Die kriterienbasierte Freigabe ist das Modul, mit dem die Account-basierte Freigabe ohne benutzerdefinierten Code auf Datensatzebene funktioniert.

![Accountbasiertes Freigabemodell, das eine einzelne übergeordnete Region mit mehreren Serviceressourcen verschiedener Vertragsnehmer (A, B, C) anzeigt, die in derselben Region tätig sind, wobei die Sichtbarkeit über Freigaberegeln verwaltet wird](https://architect.salesforce.com/ns-assets/account-based-sharing-model.png)

### Allgemeine Anwendungsfälle

- Große Ökosysteme, in denen ein erheblicher Teil der Belegschaft aus externen Ressourcen besteht
- Urbane Gebiete, in denen mehrere Vertragsnehmer dieselbe Postleitzahl abdecken
- Szenarien, in denen interne und externe Ressourcen dieselbe Arbeit ausführen können (z. B. "Installationen vom Typ A"), Geschäftsregeln jedoch eine bestimmte Logik für die Ressourcenauswahl vorschreiben (z. B. interne Ressourcenvoreinstellung in bestimmten Szenarien)

### Vorteile

- **Maximale Auslastung und ROI:** Das Modul wertet den gesamten regionalen Pool aus und findet die "beste" Ressource für jeden Auftrag
- **Skalierbarkeit:** Unterstützt eine große Anzahl von Vertragsnehmern/externen Ressourcen, ohne die Anzahl der Regionen zu erhöhen
- **Konsolidierte Verwaltung:** Interne Mitarbeiter verwalten eine Ansicht anstelle von Hunderten isolierter Ordner (untergeordnete Regionen)

### Nachteile und technische Schulden

- **Entwicklungsaufwand:** Benutzerdefinierte Automatisierung (Flow oder Apex) zum Verwalten der Freigabetabellen erforderlich
- **Mitgliedschaftsfreigabe:** Erfordert explizite Freigabe von Serviceregionsmitglied-Datensätzen

:::tip

**Auswirkungen auf die Skalierbarkeit**

Organisationen, die einen großen Pool von Vertragsnehmerpartnern ohne einen einheitlichen regionalen Pool verwalten, sehen sich häufig Abdeckungslücken gegenüber, bei denen der nächstgelegene Techniker für die Planungslogik unsichtbar ist, da jeder Partner in einem geografischen und administrativen Silo verwaltet wird. Durch den Wechsel zu einem vereinheitlichten Pool (accountbasierte Freigabe) können Organisationen durch eine ganzheitliche Planung die Fahrzeit um mehr als 20 % reduzieren und die Servicezeit verkürzen, indem sie den nächstgelegenen verfügbaren Techniker im gesamten Ressourcenpool identifizieren.

:::

## Kapazitätsbasierte Ressourcen

Bei externen Mitarbeitern (Dimension "Externe Kapazitätszuteilung") können Architekten [**kapazitätsbasierte Ressourcen**](https://help.salesforce.com/s/articleView?id=service.fs_define_resource_capacity.htm&type=5) verwenden, um die "Zusammenfassung" der Belegschaft eines Vertragsnehmers darzustellen.

### Wann verwenden Sie Kapazität im Vergleich zu Einzelpersonen?

- **Kapazität:** Verwenden Sie diese Option, wenn der Vertragsnehmer seine eigene Disposition und Weiterleitung verwaltet. Ihr Hauptaugenmerk liegt auf dem Gesamtvolumen der Arbeit, die sie erfüllen können, und nicht auf der Person, die sie ausführt.
- **Einzelperson:** Verwenden Sie dies, wenn Sie einen detaillierten Einblick in den Tag eines Technikers benötigen. Mithilfe von Ressourcen, die auf Einzelpersonen basieren, können Sie ihren genauen Standort, die Echtzeitverfügbarkeit und bestimmte Auftragszuweisungen verwalten, als ob sie interne Mitarbeiter wären.

## Auswahl des Freigabemusters für Vertragsnehmer

Verwenden Sie vor dem Entwerfen Ihres Field Service-Vertragsnehmermusters diese Entscheidungsstruktur, um die geeignete Freigabearchitektur zu bestimmen.

**Entscheidungsstruktur für die Freigabe des Musters für die Auswahl des Vertragsnehmers**

![Flussdiagramm der Entscheidungsstruktur für die Auswahl eines Freigabemusters für Vertragsnehmer in Salesforce Field Service, beginnend mit der Verwendung externer Ressourcen und der Verzweigung nach Ressourcentyp und Auftragsexklusivität, um die regionsbasierte oder accountbasierte Freigabe zu empfehlen](https://architect.salesforce.com/ns-assets/decision-tree-contractor-sharing.png)

_Entscheidungsstruktur zur Auswahl eines Freigabemusters für Vertragsnehmer in Salesforce Field Service. Abhängig davon, ob externe Ressourcen verwendet werden, wird nach Ressourcentyp und Auftragsexklusivität verzweigt, um entweder regionsbasierte Freigabe oder accountbasierte Freigabe zu empfehlen._

### Auswählen des richtigen Musters

| Regionsbasierte Freigabe                                               | Accountbasierte Freigabe                                                                          |
| --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| Externe Ressourcen mit exklusiven, nicht konkurrierenden Auftragszuweisungen      | Benannte externe Ressourcen, die mit internen oder anderen externen Ressourcen konkurrieren                   |
| Keine Überschneidung mit anderen externen Partnern im selben geografischen Gebiet | Mehrere Partner innerhalb desselben geografischen Gebiets                                  |
| Geringere Komplexität, schnellere Implementierung und Wartung                    | Höhere Komplexität; zusätzliche Schritte zum Implementieren und Aufrechterhalten der Sichtbarkeit auf Datensatzebene erforderlich |

## Implementierungsanleitung – Accountbasierte Freigabelogik

Kern dieses Musters ist eine Automatisierungsebene, die die `ServiceResource.AccountId`- oder `ServiceResource.Company` (Vertragsnehmerunternehmen) in Plattformfreigabedatensätze umwandelt.

### Die drei Säulen des Zugangs

Zum Überprüfen des ordnungsgemäßen Zugriffs für den Disponenten und die Serviceressource auf einer Experience-Site muss der Zugriff über Folgendes gesteuert werden:

- **Serviceressourcenfreigaberegel:** Gewährt Zugriff anhand eines Kriteriums (Account/Unternehmen)
- **Freigaberegel für Serviceregionen:** Gewährt Zugriff anhand eines Kriteriums (Name/ID der Region)

## Erweiterte Überlegungen – Mobile Mitarbeitererfahrung

Beachten Sie bei der Verwendung der accountbasierten Freigabe die **Field Service Mobile-Erfahrung** und die Datensatzsichtbarkeit für zugewiesene Techniker.

- **Freigabe zugewiesener Ressourcen:** Die standardmäßige SFS-Funktion gewährt automatisch einer zugewiesenen Ressource Zugriff auf den Servicetermin und den zugehörigen übergeordneten Arbeitsauftrag. Durch diese Einrichtung erhält der Techniker die erforderlichen Informationen, um den Auftrag auszuführen, ohne dass zusätzliche benutzerdefinierte Freigaberegeln für zugewiesene Arbeit erforderlich sind.
- **Sichtbarkeitsrisiken:** Während zugewiesene Arbeit nativ verarbeitet wird, sollten Sie bei nicht zugewiesenen oder zukünftigen Terminen ohne Account- oder Regionszuordnung vorsichtig sein. Wenn organisationsweite Standardeinstellungen nicht streng verwaltet werden oder Freigabesets zu breit sind, können nicht zugewiesene Termine für alle Benutzer in einer konsolidierten Region sichtbar sein.
- **Account-Regionszuordnung:** Stellen Sie sicher, dass alle Servicetermine explizit mit einem Account und einer Region verknüpft sind. Diese Verknüpfung ermöglicht eine saubere Filterung in der mobilen Anwendung und stellt sicher, dass für nicht zugewiesene Arbeit, die sich im regionalen Pool befindet, kein Datenleck auftritt.

## Praktische Geschäftsszenarien

### Szenario 1 – Das urbane Zentrum

- **Anforderung:** 10 verschiedene Vertragsnehmer stellen die Glasfaserinstallation in London bereit.
- **Kontext:** Beim regionsbasierten Freigabeansatz würde London in 10 sich überschneidende Regionen aufgeteilt. Disponenten hätten Probleme, die Verfügbarkeit in der Nähe zu sehen, was zu hohen Fahrzeiten führen würde.
- **Empfehlung:** **Accountbasierte Freigabe**. Implementieren Sie eine vereinheitlichte Serviceregion "Großraum London" mithilfe der accountbasierten Freigabe, um die Sicherheit detaillierter Daten zu gewährleisten. Durch die accountbasierte Freigabe bleibt die Verwaltung von Contractor A hinsichtlich ihrer jeweiligen Ressourcen isoliert, während die SFS Optimizer die funktionsübergreifende Sichtbarkeit aller internen und externen Techniker gewährleistet. Dieser Ansatz der vollständigen Planung ermöglicht eine effizientere Weiterleitungslogik, die die Fahrzeit durch die vollständige Planung (Richtungsschätzung anhand von Feldbeobachtungen über SFS-Kundenbereitstellungen hinweg) um mehr als 20 % reduzieren kann, was sofortige Verbesserungen bei der Ressourcenauslastung und eine verbesserte Servicereaktionsfähigkeit schafft.

### Szenario 2: Die kapazitätsbasierte Verfügbarkeit

- **Anforderung:** Ein Anbieter stellt täglich bis zu 40 "Zeitfenster" für Kesselreparaturen bereit, verwaltet jedoch seine eigene Technikerdisposition.
- **Kontext:** Durch die Verwaltung von 40 einzelnen Ressourcendatensätzen entsteht unnötiger Mehraufwand.
- **Empfehlung: Kapazitätsbasierte Ressource**, die mit dem Anbieteraccount verknüpft ist. Ein Ressourcendatensatz stellt die tägliche Gesamtkapazität des Anbieters dar, wodurch das Gantt sauber bleibt und keine einzelnen Datensätze von Technikern für Vertragsnehmer verwaltet werden müssen.

### Szenario 3 – Saisonale Kapazitätsskalierung

- **Anforderung:** Ein Versorgungsunternehmen bindet während der Sturmsaison 50 kleine lokale Vertragsnehmer ein, um Reparaturen an Überschwemmungen durchzuführen.
- **Kontext:** Das Erstellen und Löschen von 50 Regionen pro Saison ist ein erheblicher Verwaltungsaufwand und wirkt sich negativ auf die Flexibilität des Planungs- und Optimierungsmoduls aus.
- **Empfehlung:** **Accountbasierte Freigabe**. Erstellen Sie eine dauerhafte geografische Region "Überlauf". Wenn ein Vertragsnehmer eingebunden wird, erstellen Sie einfach seinen Account und verknüpfen Sie seine Ressourcen damit. Die Automatisierungsebene verarbeitet die Sichtbarkeit sofort, ohne dass eine Regionshierarchie neu gestaltet werden muss.

### Szenario 4 – Notfallabdeckung für mehrere Anbieter

- **Anforderung:** Bei Gaslecks mit hoher Priorität muss der nächstgelegene Techniker entsandt werden, unabhängig davon, für welchen Vertragsnehmer er arbeitet.
- **Kontext:** Bei der regionsbasierten Freigabe entstehen Abdeckungslücken, bei denen sich die nächstgelegene Technik möglicherweise in einer anderen Region befindet und daher für die Planungslogik nicht erreichbar ist.
- **Empfehlung:** **Accountbasierte Freigabe**. Durch die Konsolidierung von Anbietern in einer einzigen großen Region führt das Modul eine vollständige Suche anhand der Fahrzeit über den gesamten Pool von mehreren Anbietern aus und reduziert so die Reaktionszeiten bei kritischen Sicherheitsvorfällen.

### Szenario 5 – Die exklusive regionale Franchise

- **Anforderung:** Ein spezialisierter HLK-Partner hat ein 10-jähriges exklusives Rechtsrecht auf Service in einem abgelegenen Gebiet oder ländlichen Bezirk.
- **Kontext:** Es gibt keine anderen Vertragsnehmer, die in dieser Region tätig sind, und der Partner verwaltet seine eigene Planung und Disposition vollständig.
- **Empfehlung:** **Regionsbasierte Freigabe**. In diesem Szenario ist eine dedizierte Serviceregion die effizienteste Wahl. Da es keine geografischen Überschneidungen mit anderen Partnern gibt, entspricht die Isolation durch die Regionsgrenze den rechtlichen und betrieblichen Anforderungen ohne weitere Freigabeautomatisierung.

## Implementierungsanleitung – Freigabeautomatisierungsebene

Die accountbasierte Freigabe trennt die Sichtbarkeit von der geografischen, indem der Zugriff auf Datensatzebene mit einer gemeinsamen Account-/Unternehmenskennung verknüpft wird, die zwischen dem Disponentenbenutzer und seinen Serviceressourcen-Datensätzen freigegeben ist. Das native kriterienbasierte Freigabemodul der Plattform wertet dieses Feld aus und erteilt oder widerruft automatisch Zugriff, ohne die Regionshierarchie zu ändern.

### Die drei erforderlichen Architekturkomponenten

Die drei erforderlichen Architekturkomponenten sind:

1. Ein gemeinsames Kennzeichnerfeld für Benutzer- und Serviceressourcenobjekte, das sie mit ihrem Vertragsnehmeraccount verknüpft.
2. Öffentliche Gruppen, die alle Disponentenbenutzer pro Vertragsnehmerunternehmen aggregieren, sodass Freigaberegeln einheitlich gelten.
3. Kriterienbasierte Freigaberegeln, die den Kennzeichner auswerten und der entsprechenden öffentlichen Gruppe Zugriff auf relevante Datensätze erteilen.

### Öffentliche Gruppen

Verwenden Sie anstelle von Regionen als Grenzen öffentliche Gruppen, um Disponenten zu aggregieren, die dieselbe Sichtbarkeit erfordern. Disponenten werden bestimmte Regionen, Arbeitsaufträge und Servicetermine über die Mitgliedschaft in regionsbasierten öffentlichen Gruppen angezeigt.

- **Gruppenerstellung:** Erstellen Sie für jedes Vertragsnehmerunternehmen eine öffentliche Gruppe.
- **Mitgliederzuweisung:** Fügen Sie die relevanten Partner-Community-Benutzer (Disponenten) zu ihrer jeweiligen öffentlichen Vertragsnehmergruppe hinzu.

### Kriterienbasierte Freigaberegeln

Verwenden Sie kriterienbasierte Freigaberegeln, um der öffentlichen Gruppe Zugriff auf bestimmte Datensätze zu erteilen.

- **Freigabekriterien für Serviceressourcen:** Freigaberegeln für Serviceressourcen erzwingen die Sichtbarkeit von Technikern pro Vertragsnehmer, indem die Unternehmens-/Accountkennung im Serviceressourcen-Datensatz mit der entsprechenden öffentlichen Gruppe des Vertragsnehmers abgeglichen wird.
  - Die Zugriffsebene ermöglicht Lese-/Schreibzugriff, damit Disponenten Zuweisungen planen und aktualisieren können.
- **Freigabekriterien für Serviceregionen:** Verwenden Sie die Serviceregionsfreigabekriterien, um die Logik für den Zugriff mit eingeschränkter Region einzurichten. Gewähren Sie Disponenten Zugriff auf die großen geografischen Regionen, in denen sie zur Arbeit autorisiert sind. Beispiel:
  - **Kriterien:** ServiceTerritory.Name GLEICH "Atlanta".
  - **Freigegeben für:** Relevante öffentliche Vertragsnehmergruppen (z. B. Vertragsnehmer A, Vertragsnehmer B, Vertragsnehmer C).
  - **Zugriffsebene:** Lese-/Schreibzugriff

Detaillierte Anleitungen zur Implementierung finden Sie in der offiziellen Salesforce-Dokumentation:

- [Kriterienbasierte Freigaberegeln](https://help.salesforce.com/s/articleView?id=sf.security_sharing_rules_criteria.htm)
- [Öffentliche Gruppen](https://help.salesforce.com/s/articleView?id=sf.user_groups.htm)
- [Apex-Auslöser für die automatisierte Freigabedatensatzverwaltung](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm)

### Implementierungsergebnis

Bei ordnungsgemäßer Implementierung bietet die accountbasierte Freigabe Folgendes:

- **Einheitliche Sichtbarkeit:** Disponenten werden alle relevanten Ressourcen in der gesamten Region ohne manuelle Regionszuweisung angezeigt.
- **Dynamischer Zugriff:** Wenn sich Zuweisungen von Vertragsnehmern ändern, passen Freigaberegeln die Sichtbarkeit automatisch an, ohne dass ein Administrator eingreift.
- **Wettbewerbsisolation:** Jeder Vertragsnehmer sieht nur seine eigenen Ressourcen, wobei der Datenschutz gewahrt bleibt.
- **Skalierbare Architektur:** Neue Vertragsnehmer können durch einfaches Erstellen eines Accounts und einer öffentlichen Gruppe eingebunden werden, wobei Freigaberegeln den Rest automatisch verarbeiten.

## ROI-Framework: Messen des Erfolgs

| KPI-Kategorie               | Kennzahl                        | Gezielte Auswirkung (accountbasierte Freigabe)                                                                                                                                                                                                                                                                                        |
| -------------------------- | ----------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Betriebliche Effizienz** | Fahrzeitverkürzung         | Durch den Wechsel zu einem vereinheitlichten Pool (accountbasierte Freigabe) reduzieren Organisationen die Fahrzeit durch die vollständige Planung (Richtungsschätzung anhand von Feldbeobachtungen über SFS-Kundenbereitstellungen hinweg) um mehr als 20 % und beschleunigen die Servicezeit, indem sie den nächstgelegenen verfügbaren Techniker im gesamten Ressourcenpool identifizieren. |
| **Ressourcenproduktivität**  | Auslastungsrate des Technikers   | Bessere Produktivität durch Optimierung der besten Ressource und Reduzierung des Fahrzeitraums                                                                                                                                                                                                                                                   |
| **Kundenerfahrung**    | Antwortzeit / SLA-Einhaltung | Verbesserung der Antwortzeit um mehr als 25 % (Richtungsschätzung auf der Grundlage von Feldbeobachtungen über SFS-Kundenbereitstellungen hinweg)                                                                                                                                                                                                           |

## Strategische Empfehlung und langfristiger Wert

### Zukunftssicher: AI, Automatisierung und Skalierbarkeit

Da Außendienstorganisationen von reaktiven zu proaktiven Modellen wechseln, wird durch die Auswahl des Architekturmusters die "Innovationsdecke" für langfristige betriebliche Agilität festgelegt.

- **Aktivieren von AI und maschinellem Lernen:** Bei der accountbasierten Freigabe wird überprüft, ob das Modul den gesamten Ressourcenpool einsehen kann, um die beste Übereinstimmung zu finden, statt durch Datensilos eingeschränkt zu werden. Da ineffiziente Regionssilos vermieden werden, bietet der Planungsagent für Field Service (AI-gestützter Planungsassistent in Salesforce) logischere Reisemuster und Technikerzuweisungen, ohne durch isolierte Mikroregionen eingeschränkt zu sein. Dieser Ansatz maximiert die vollständige Optimierung und verbessert direkt die Fahrleistungs-KPIs und die Bereitschaft der Techniker. Die Account-basierte Freigabe unterstützt die AI-gesteuerte Planung, indem sie dem Modul Einblick in den gesamten Ressourcenpool gewährt, sodass der Abgleich "true best" möglich ist und nicht durch künstliche Datensilos eingeschränkt wird.
- **Architektonische Skalierbarkeit:** Die regionsbasierte Freigabe weist aufgrund ihrer Abhängigkeit von isolierten Regionen oft eine "Leistungswand" auf. Während das Netzwerk der Vertragsnehmer wächst, wird die Effektivität des Planungsmoduls durch künstliche Grenzen neutralisiert, die verhindern, dass es die verfügbare Kapazität in angrenzenden Regionen erreicht. Wenn die regionsbasierte Freigabe eine neue Region und manuelle Anpassungen für jeden Partner erfordert, vereinfacht die accountbasierte Freigabe zudem das Wachstum. Organisationen können Hunderte von Vertragsnehmerpartnern einbinden, indem sie einfach einen Account und die zugehörigen Serviceressourcen-Datensätze erstellen, wobei die geografische Kernregionsstruktur unberührt und leistungsfähig bleibt.

### Matrix für endgültige Entscheidung: Vergleich von Architekturen

| Entscheidungstreiber                            | Regionsbasierte Isolation                                                  | Accountbasierte Freigabe (vorgeschlagen)                                                                   |
| ------------------------------------------ | -------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| **Planungs- und Optimierungseffizienz** | Niedrig (isolierte Ressourcen)                                                     | Hoch (aggregierter Pool)                                                                             |
| **Operative Leistung**                | Niedrig (isolierte Regionen und Ressourcen, die dasselbe geografische Gebiet abdecken) | Hoch (maximale Auslastung, Wegzeitminimierung, Beschleunigung der Reaktionsfähigkeit/Servicezeit) |
| **Regionsskalierbarkeit**                  | Schlecht (Risiko einer "Ausuferung der Hierarchie")                                          | Ausgezeichnet (statische Geografie)                                                                       |
| **Komplexität der Einrichtung**                    | Niedrig (deklarativ/OOTB)                                                     | Medium (Flow/Apex erforderlich)                                                                        |
| **Partnerdatensicherheit**                  | Hoch (harte Grenzen)                                                     | Hoch (Plattformfreigaberegeln)                                                                      |
| **Interne Verwaltung**                    | Hoch (Disponent schaltet manuell zwischen Ansichten um)                           | Niedrig (konsolidierte regionale Ansicht)                                                                   |

### Brownfield-Migration: Umstellung von der regionsbasierten Freigabe auf die accountbasierte Freigabe

Dieser Leitfaden konzentrierte sich in erster Linie auf Net-New-Implementierungen. Viele Organisationen führen jedoch bereits eine regionsbasierte Freigabe in großem Umfang durch und tragen erhebliche Schulden in der Regionshierarchie. Die Migration von der regionsbasierten Freigabe zur accountbasierten Freigabe in einer Live-Produktionsumgebung birgt unterschiedliche Architekturrisiken, die vor Beginn der Umstellungsarbeiten bewertet werden können. In diesem Abschnitt werden die drei wichtigen Dimensionen einer Migration eines vorhandenen Systems behandelt: Auswerten des aktuellen Status, Bestimmen der Umstellungsstrategie und Verwalten von Migrationsrisiken.

- **Bewerten der Regionsausbreitung:** Quantifizieren Sie vor der Migrationsplanung die aktuelle Regionshierarchie. Die wichtigsten Diagnosefragen lauten: Wie viele Regionen gibt es, um die Isolation von Vertragsnehmern im Vergleich zu echten geografischen Grenzen zu erzwingen? Wie hoch ist das Verhältnis von vertragsnehmerspezifischen untergeordneten Regionen zu operativen übergeordneten Regionen? Werden Regionen zwischen internen und externen Ressourcen gemeinsam genutzt oder sind sie vollständig isoliert? Diese Prüfung unterscheidet die tatsächliche geografische Struktur von den kumulierten Isolationsschulden. Regionen, die ausschließlich für die Sichtbarkeitskontrolle von Partnern erstellt wurden, sind starke Kandidaten für die Eliminierung bei der accountbasierten Freigabe. Regionen, die echte Betriebsgeografie codieren (Planungszonen, SLA-Regionen, behördliche Grenzen), werden beibehalten und nicht mit der Zugriffssteuerung verwechselt.
- **Überlebensfähigkeit der hybriden Umstellung:** Für Organisationen im großen Maßstab ist ein vollständiger Übergang von der regionsbasierten Freigabe zur accountbasierten Freigabe selten ratsam. Stattdessen reduziert eine hybride Umstellung das Risiko, indem neue Vertragsnehmer in die accountbasierte Freigabe aufgenommen werden, während ältere regionsbasierte Freigabekohorten bis zu ihrem nächsten Verlängerungsfenster beibehalten werden. Der hybride Ansatz ist architektonisch tragfähig, sofern die Account-basierte Freigabeautomatisierung streng auf die Account-/Unternehmenskennung beschränkt ist, sodass Ressourcen ohne diese ID ohne Unterbrechung auf regionsbasiertem Zugriff verbleiben. Behandeln Sie den Hybridstatus als temporäre Architektur und nicht als dauerhaftes Betriebsmodell.
- **Wichtige Migrationsrisiken:** Vorhandene Systemmigrationen bringen drei wichtige Architekturrisiken mit sich, die proaktiv gemindert werden müssen. Erstens sind die durch neue kriterienbasierte Regeln ausgelösten Neuerstellungen von Freigabetabellen ressourcenintensiv. Planen Sie Umstellungen bei Fenstern mit geringer Aktivität, um Lücken bei der Sichtbarkeit von Disponenten zu vermeiden, die durch langfristige Neuberechnungen verursacht werden. Zweitens riskieren Arbeitsaufträge im laufenden Betrieb während der Umstellung einen Verlust der Sichtbarkeit. Halten Sie parallele Regionsmitgliedschaften bei oder füllen Sie die Freigabe für aktive Datensätze voraus, bis sie geschlossen werden. Optimieren Sie abschließend die Optimierungs- und Planungsrichtlinien, da durch Entfernen untergeordneter Regionen der Ressourcenpool verschoben wird. Testen Sie, nehmen Sie Basisausführungen vor und erfassen Sie Kennzahlen, um sicherzustellen, dass geografische Grenzen wirksam bleiben und dass Effizienzsteigerungen tatsächlich realisiert werden.

## Allgemeine Empfehlung

Angesichts der Skalierbarkeit und des Optimierungs-ROI wird der Ansatz der **accountbasierten Freigabe** für Field Service-Organisationen mit hohem Wachstum empfohlen, die mehrere konkurrierende Vertragsnehmer in sich überschneidenden geografischen Regionen verwalten. Während die regionsbasierte Freigabe eine einfachere, deklarative Einrichtung bietet, können Organisationen mit der accountbasierten Freigabe das Potenzial des Planungs- und Optimierungsmoduls voll ausschöpfen. Durch die Entkopplung der Sichtbarkeit von der geografischen Region können Organisationen ein Regions-Setup beibehalten, das mit dem Unternehmen skaliert wird und folgende Ergebnisse liefert:

- **Betriebseffizienz:** Wenn Ressourcen in einem einzigen Pool aggregiert werden, kann das Modul für jeden Auftrag den richtigen "besten" Techniker finden, was die Fahrzeit und die Betriebskosten reduziert.
- **Erweiterte Servicestufen:** Die umfassende Planung reduziert Serviceverzögerungen, indem ermittelt wird, welche Vertragsressource am meisten verfügbar/am nächsten ist, wodurch die Servicezeit verkürzt und die Kundenzufriedenheit direkt verbessert wird.
- **Disponentenproduktivität:** Interne Mitarbeiter können eine konsolidierte regionale Ansicht verwalten, statt zwischen isolierten "untergeordneten" Regionen umzuschalten.

Die regionsbasierte Freigabe eignet sich am besten für hochgradig isolierte Vertragsnehmervorgänge mit sich streng nicht überschneidenden geografischen Regionen/Gebieten.

## Implementierungs-Checkliste: Nächste Schritte und Engagement

Die Auswahl eines architektonischen Musters ist der erste Schritt. Eine erfolgreiche Ausführung erfordert eine kontinuierliche Abstimmung mit den bewährten Vorgehensweisen von Salesforce und den Plattformfunktionen.

**Nächste Schritte:**

- **Überprüfen Ihrer Landschaft:** Überprüfen Sie Ihre aktuelle Regionshierarchie und die Auslastung externer Ressourcen. Identifizieren Sie alle "Vertragsnehmerregionen", die ausschließlich zur Isolierung von Partnern erstellt wurden. Wenn Ihre Hierarchie mit solchen Silos überfrachtet ist, sollten Sie die Vorteile und den Aufwand der Migration zur accountbasierten Freigabe bewerten.
- **Sandbox-Validierung:** Erstellen Sie einen Prototyp des accountbasierten Freigabemusters in einer vollständigen oder teilweisen Sandbox und testen Sie die Sichtbarkeit von Anfang bis Ende aus allen Blickwinkeln:
  - **Interne Benutzer (Administratoren, Disponenten und interne Techniker):** Bestätigen Sie den entsprechenden Zugriff. Einige interne Benutzer sollten über allgemeinen Zugriff verfügen.
  - **Benutzer des Vertragsnehmermanagers:** Überprüfen Sie, ob die Sichtbarkeit streng auf die eigene Belegschaft beschränkt ist.
  - **Techniker des Auftragnehmers (die externen Ressourcen):** Stellen Sie sicher, dass der Zugriff ordnungsgemäß nur auf die ihnen zugewiesene Arbeit beschränkt ist.
  - _Um Datenverluste zwischen konkurrierenden Partnern zu vermeiden, sind strenge Tests der Sichtbarkeit der Organisation unerlässlich._
- **Leistungsvergleich und ROI-Auswertung:** Nutzen Sie Optimierungszentrums- und Field Service Intelligence-Dashboards, um Statistiken zur Fahrzeitreduzierung, Ressourcenauslastung und zu Verbesserungen der Antwortzeit zu erhalten und die Daten bereitzustellen, die erforderlich sind, um die architektonische Umstellung für Beteiligte zu rechtfertigen. Diese Vorher-Nachher-Analyse kann auch in der Produktion wiederholt werden, sobald die Umstellung erfolgt.
- **Pilotphase:** Starten Sie nach Abschluss der Sandbox-Tests ein phasenweises Pilotprogramm in einer oder zwei Regionen, in denen sich interne und externe Ressourcen geografisch überschneiden, idealerweise entsprechend den in der Sandbox getesteten. Validieren Sie die Freigabelogik mit einer kleinen, kontrollierten Benutzergruppe, bevor die breitere Einführung vor der vollständigen Bereitstellung empfohlen wird.
- **Skalierbarkeit der Lösung:** Stellen Sie sicher, dass alle benutzerdefinierten Automatisierungen (Flow oder Apex), die zum Verwalten von Freigabetabellen und Serviceregionsmitglied-Datensätzen erforderlich sind, auf langfristige Nachhaltigkeit ausgelegt sind. Die Lösung sollte modulare Designmuster verwenden (z. B. Trigger Frameworks) und sicherstellen, dass die Logik so konzipiert ist, dass Ressourcenzuweisungen mit hohem Volumen nahtlos innerhalb der Plattformobergrenzen verarbeitet werden.

## Architektonischer Hinweis

_Alle Muster in dieser Anleitung müssen vor der Produktionsbereitstellung in einer Sandbox-Umgebung validiert werden. Das Implementierungsverhalten kann je nach Organisationskonfiguration, Datenvolumen und Geschäftsregeln variieren._

## Referenzen und weitere Informationen

**Plattformdokumentation (Salesforce Official):**

- [Field Service Developer Guides:](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/fsl_dev_introduction.htm) Zentrale Referenz für Field Service-Datenobjekte, APIs und Anpassungen
- [ServiceResource Object Reference (Serviceressourcenobjektverweis):](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/sforce_api_objects_serviceresource.htm) API-Dokumentation für das SR-Objekt
- [ServiceTerritoryMember-Objektreferenz:](https://developer.salesforce.com/docs/atlas.en-us.field_service_dev.meta/field_service_dev/sforce_api_objects_serviceterritorymember.htm) API-Dokumentation für das STM-Objekt
- [Kriterienbasierte Freigaberegeln:](https://developer.salesforce.com/docs/atlas.en-us.securityImplGuide.meta/securityImplGuide/security_sharing_rules_criteria.htm) Offizieller Sicherheitsleitfaden zur Implementierung der Freigaberegeln, die der accountbasierten Freigabe zugrunde liegen
- [Apex Triggers Developer Guide:](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers.htm) Referenz für die benutzerdefinierte Automatisierungsebene, die für die accountbasierte Freigabe erforderlich ist
- [Bewährte Vorgehensweisen für Apex-Auslöser:](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_triggers_bestpract.htm) Von Salesforce empfohlene Muster für die Entwicklung skalierbarer Auslöser

**Salesforce-Hilfeartikel**

- [Richtlinien zum Einrichten von Field Service-Vertragsnehmern:](https://help.salesforce.com/s/articleView?id=service.fs_setting_up_contractors.htm&type=5) Anleitung zum Konfigurieren von Ressourcen von Vertragsnehmern in Salesforce Field Service
- [Definieren von kapazitätsbasierten Ressourcen:](https://help.salesforce.com/s/articleView?id=service.fs_define_resource_capacity.htm&type=5) Offizielle Dokumentation zum Einrichten kapazitätsbasierter Ressourcen, auf die im Artikel verwiesen wird
- [Wie funktioniert das Field Service-Optimierungsmodul?](https://help.salesforce.com/s/articleView?id=service.fs_start_optimization.htm&type=5) Field Service-Optimierungsreferenz. Anleitung für Optimierungsausführungen, die auch für die Vorteile der accountbasierten Freigabe und den ROI relevant ist, auf die im Artikel verwiesen wird.
- [Einrichten des Optimierungszentrums](https://help.salesforce.com/s/articleView?id=service.pfs_optimization_hub_set_up.htm&language=en_US&type=5): Konfigurationsanleitung für das Optimierungszentrum, auf die im Abschnitt "Nächste Schritte" verwiesen wird
- [Übersicht über Experience Cloud:](https://help.salesforce.com/s/articleView?id=experience.networks_overview.htm&language=en_US&type=5) Einrichtung der Partner-Community für die accountbasierte Freigabe (Plattformverwaltung)

**Salesforce Trailhead / Lernen**

- [Field Service-Grundlagen:](https://trailhead.salesforce.com/content/learn/modules/field_service_basics) Grundlagenmodul für Regionen, Ressourcen und Betriebszeiten
- [Field Service Scheduling (Field Service-Planung):](https://trailhead.salesforce.com/content/learn/modules/field-service-lightning-scheduling-basics) Planungskonzepte, die der Optimierungsdiskussion in diesem Handbuch zugrunde liegen
- [Field Service-Optimierung:](https://trailhead.salesforce.com/content/learn/modules/field-service-lightning-optimization) Tiefe Einblicke in Optimierungs-Setup- und Planungsrichtlinien
- [Salesforce-Sicherheit und wer sieht was:](https://trailhead.salesforce.com/content/learn/modules/data_security/data_security_sharing_rules) Freigaberegeln und Grundlagen zur Datensicherheit
- [Erstellen eines Partnerportals mit Experience Cloud:](https://trailhead.salesforce.com/content/learn/projects/communities_share_crm_data/create_portal_and_users) Praktische Anleitung für die Einrichtung von Experience Cloud-Partnern, auf die im Artikel verwiesen wird

**Branche und strategischer Kontext**

- [Bericht zum Salesforce-Status des Service, 7\. Auflage:](https://www.salesforce.com/resources/research-reports/state-of-service/) Die neueste Ausgabe, in der 6.500 Serviceexperten weltweit befragt werden, mit speziellen Statistiken zu Field Service, AI-Akzeptanz und Produktivitätstrends von Technikern, die direkt für die ROI-Argumente in diesem Artikel relevant sind.
- [Agentforce für Field Service:](https://www.salesforce.com/news/stories/agentforce-for-field-service-announcement/) Die AI-gestützte Außendienstplattform von Salesforce, die direkt für die Diskussion über AI und Zukunftssicherheit in Abschnitt 13 relevant ist. Der Pool für zusammengeführte Ressourcen für die Account-basierte Freigabe maximiert die Planungsintelligenz von Agentforce.
- [Gartner Market Guide for Field Service Management:](https://www.gartner.com/en/documents/6311147) Die aktuelle Gartner-Analyse der FSM-Marktlandschaft (Gartner-Abonnement erforderlich).

## Über die Autoren

**Mor NCO**  
_Senior Success Architect, Salesforce Field Service (Senior Success Architect, Salesforce Field Service)_

Mit einem Industrial Engineering-Hintergrund von Georgia Tech und einem MBA ist Mor ein vertrauenswürdiger Berater mit einer nachgewiesenen Erfolgsbilanz bei der Blockierung und Beschleunigung geschäftskritischer Field Service-Implementierungen. Ihre globale kundenorientierte Erfahrung in Kombination mit praktischen, datengestützten Problemlösungen positioniert sie als eine der ersten Ressourcen für Außendienstorganisationen weltweit. Mor ist hervorragend darin, Kunden durch die Planungs- und Optimierungs-Journey zu führen und Organisationen dabei zu unterstützen, das volle Potenzial der intelligenten Planung auszuschöpfen, um messbare Effizienz- und Servicesteigerungen zu erzielen.

**Lee Ephrati**  
_Senior Success Architect, Salesforce Field Service (Senior Success Architect, Salesforce Field Service)_

Lee ist ein sehr erfahrener technischer Architekt mit über 10 Jahren Erfahrung in der Bereitstellung und Beratung von Salesforce, der sich auf Field Service-Architekturen und das Design mobiler Lösungen spezialisiert hat. Lee konzentriert sich auf die Ausrichtung komplexer Organisationsstrukturen auf die native SFS-Plattform und die mobile Anwendung, um den maximalen betrieblichen ROI für globale Unternehmen zu steigern. Lee verfügt über eine kundenorientierte Denkweise und umfassendes Platform Knowledge und bietet einen Beratungsansatz, der Salesforce-Kunden weltweit dauerhaften Mehrwert bietet.
