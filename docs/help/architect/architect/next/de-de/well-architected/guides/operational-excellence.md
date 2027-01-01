---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: 29fbbd34527f8b80f0533dece99d9f2ba9ea260635d156684cbf08cb228f8363
title: Operational Excellence
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/well-architected/guides/operational-excellence.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/operational-excellence.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 5baaae6070455f32fe94e45dcd82416a23c268df54784fc905d20a18d3308478
products:
  - Gut strukturiertes Framework
  - Architect Site Content Repo
---
# Operational Excellence

<img style="width:100%;margin:1rem 0" src="https://architect.salesforce.com/ns-assets/well-architected/operational-excellence-banner.png" alt="Operationelle Exzellenz">

## Übersicht

Tolle Salesforce-Lösungen werden nicht einmal erstellt, sondern kontinuierlich weiterentwickelt. Betten Sie operative Spitzenleistungen in Ihre Systeme ein, indem Sie die Leistung Ihrer Lösungen überwachen und ihre Funktionsweise optimieren, damit sie vorhersehbar einen Geschäftswert liefern und sich schnell erholen, wenn etwas defekt ist.

Die Vernachlässigung von Operational Excellence hat vorhersehbare Auswirkungen auf Lösungen. Manuelle Bereitstellungsprozesse werden zu Engpässen, die die Funktionsbereitstellung verlangsamen und das Fehlerrisiko erhöhen. Durch eine unzureichende Überwachung wird die Vorfallserkennung verzögert, bis Benutzer Probleme melden, wodurch die Auswirkungsdauer verlängert wird und Trust erodiert. Fehlende Automatisierung erfordert, dass die Betriebsteams proportional mit der Komplexität der Lösung wachsen und nicht nachhaltige Kostenverläufe verursachen. Ein schlecht überwachter Batchauftrag, bei dem ein Fehler auftritt, kann Daten oder nachgelagerte Prozesse beschädigen, bevor es jemand bemerkt.

Lösungen, die auf betriebliche Spitzenleistungen ausgelegt sind, ermöglichen es Teams, das Systemverhalten durch umfassende Überwachung zu beobachten, Änderungen mithilfe automatisierter Pipelines sicher bereitzustellen, mit vordefinierten Verfahren effektiv auf Vorfälle zu reagieren und durch fehlerfreie Überprüfungen aus der betrieblichen Erfahrung zu lernen. Diese Funktionen werden im Laufe der Zeit verstärkt. Teams, die frühzeitig in betriebliche Grundlagen investieren, stellen Funktionen schneller und zuverlässiger bereit als Teams, die betriebliche Bedenken zurückstellen, bis Produktionsprobleme zu reaktiven Investitionen führen.

Operational Excellence verbindet sich direkt mit anderen architektonischen Säulen. Die [Zuverlässigkeit](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/reliability.html) hängt von der Überwachung ab, die Fehler erkennt, und von der Automatisierung, die eine schnelle Wiederherstellung ermöglicht. [Trust](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust.html) erfordert sichere Entwicklungslebenszyklus-Praktiken und Überprüfungsprotokolle für betriebliche Änderungen. Die Ressourcenoptimierung profitiert von einer kontinuierlichen Verbesserung, die durch betriebliche Telemetrie unterstützt wird. Die Kostenoptimierung erfordert eine effiziente Bereitstellung und Automatisierung, die ein Anwachsen der Betriebskosten verhindert. Zusammen bilden diese Säulen Lösungen, die einen kontinuierlichen Geschäftswert mit nachhaltigen operativen Investitionen bieten.

Salesforce betreibt die Infrastruktur – die Server, die Datenbank, die Laufzeit und das Netzwerk. Was Sie betreiben, ist alles, was darauf basiert – die Metadaten, die Ihre Lösung definieren, die Konfiguration, die ihr Verhalten steuert, die Daten, die durch sie fließen, die Integrationen, die sie verbinden, und die Agenten, die darin agieren.

Diese Aufteilung der Verantwortung prägt jede betriebliche Entscheidung, die Sie treffen. Salesforce stellt sicher, dass die Plattform verfügbar, leistungsfähig und sicher ist. Sie müssen jedoch Lösungen entwerfen, die beobachtbar, bereitstellbar, automatisierbar und wiederherstellbar sind. Die Architektur der Plattform mit mehreren Mandanten bedeutet, dass operative Probleme in Ihrer Lösung Obergrenzen auslösen können, die bei einzelnen Transaktionen fehlschlagen, sowie Zeilensperren oder Ressourcenstreitigkeiten, die sich in Ihrer Organisation häufen. Sie können die Beobachtbarkeit, die Bereitstellungssicherheit oder die Vorfallsbereitschaft nach der Tat nicht mehr ohne zusätzlichen Aufwand oder Nacharbeit verbessern.

In diesem Handbuch erfahren Sie, wie Sie die betrieblichen Vorgehensweisen – Überwachung, Bereitstellungsautomatisierung, Reaktion auf Vorfälle und kontinuierliche Verbesserung – entwerfen und implementieren, die Salesforce-Lösungen in zuverlässige und nachhaltige Systeme verwandeln.

## Designprinzipien

Verwenden Sie diese Grundsätze, um Ihre architektonischen Entscheidungen für betriebliche Spitzenleistungen auf der Plattform zu leiten.

- **Entwickeln Sie sich mit Beobachtbarkeit.** Entwerfen Sie eine umfassende Beobachtbarkeit aus der ursprünglichen Version, statt die Instrumentierung nach Auftreten von Problemen reaktiv nachzurüsten. Beobachtbare Systeme zeigen, wie sie sich tatsächlich unter realen Bedingungen verhalten, was datengestützte Architekturverbesserungen und eine schnelle Problemdiagnose ermöglicht. Die Beobachtbarkeit ist ein architektonisches Anliegen, das das Lösungsdesign von Anfang an bestimmt – Entscheidungen zur Instrumentierung, Überwachung und Telemetrieerfassung wirken sich auf Datenmodelle, Integrationsmuster und Komponentengrenzen aus.

- **Standardisieren Sie betriebliche Abläufe.** Versionskonfiguration und operative Verfahren in der Quellcodeverwaltung zusammen mit Anwendungscode. Kodifizierte Vorgänge ermöglichen automatisierte Salesforce DX-Bereitstellungen, die Automatisierung von Sandbox-Aktualisierungen und Metadatenbereitstellungen, die umgebungsübergreifend einheitlich ausgeführt werden. Tribal Knowledge über die Organisationskonfiguration wird in ausführbare Skripts umgewandelt, die jedes Teammitglied ausführen kann. Wenn Verfahren in der Versionskontrolle verwendet werden, durchlaufen sie dieselben Überprüfungs- und Verbesserungszyklen wie Anwendungsfunktionen und erstellen reproduzierbare Betriebsmuster, die die Konfigurationsabweichung erheblich reduzieren. Implementieren Sie ein Exzellenzcenter.

- **Nehmen Sie eine DevOps-Kultur an.** Verteilen Sie Organisationssilos zwischen Entwicklungs-, Betriebs- und Geschäftsteams. Die gemeinsame Verantwortung für Lösungsergebnisse ersetzt die Arbeit über Mauern. Die DevOps-Kultur reduziert Reibung, beschleunigt Feedbackschleifen und schafft Rechenschaft über die Auswirkungen auf den Betrieb. Architekten ermöglichen DevOps durch Technologieentscheidungen, die die Zusammenarbeit unterstützen, und durch organisatorische Fürsprache, die strukturelle Barrieren für die gemeinsame Verantwortung beseitigt.

- **Automatisieren Sie für Effizienz.** Automatisieren Sie sich wiederholende betriebliche Aufgaben, um manuelle Arbeit zu vermeiden, menschliche Fehler zu reduzieren und die Skalierung von Vorgängen zu ermöglichen und gleichzeitig die Kosten und die Ressourcennutzung zu optimieren. Häufig wiederholte manuelle Vorgänge sind gute Kandidaten für die Automatisierung. Messen Sie den Automatisierungswert anhand der eingesparten Stunden, der Fehlerreduzierung und der erstellten Betriebskapazität.

- **Lernen Sie aus allen betrieblichen Ereignissen.** Extrahieren Sie organisatorische Lerninhalte aus Vorfällen, Leistungsanomalien, Beinahe-Unfällen und erfolgreichen Vorgängen. Schuldlose Obduktionen konzentrieren sich auf Systemverbesserungen und nicht auf individuelle Fehler, was psychologische Sicherheit für ehrliche Bewertungen schafft. Die operative Telemetrie zeigt Muster über Vorfälle hinweg auf, die eine proaktive Prävention ermöglichen. Die Lernkultur wandelt die betriebliche Erfahrung in Organisationsfähigkeiten um, die sich im Laufe der Zeit ergänzen.

## Plattformvorgänge: Was Salesforce verwaltet

Wenn Sie wissen, was Salesforce betreibt, können Sie sich bei der operativen Gestaltung auf das konzentrieren, was Sie steuern. Die Plattform bearbeitet Infrastrukturprobleme, die spezielle Teams in traditionellen IT-Umgebungen erfordern würden:

- **Zuverlässigkeit und Leistung der Infrastruktur:** Salesforce überwacht und verwaltet Serverkapazität, Datenbankleistung, Netzwerkverfügbarkeit und Speichersysteme in allen Instanzen. Der Plattformstatus wird unter [status.salesforce.com](http://status.salesforce.com) mit Echtzeitaktualisierungen für Vorfälle und geplanten Wartungszeitfenstern angezeigt.
- **Plattformaktualisierungen und -patches:** Drei Hauptversionen pro Jahr (Frühling, Sommer, Winter) bieten neue Funktionen, Sicherheitspatches und Leistungsverbesserungen. Salesforce verwaltet die Zeiteinteilung für die Veröffentlichung, die API-Versionsunterstützung und -absetzung sowie die Änderungsverwaltung für Änderungen auf Plattformebene. Sie testen Ihre Lösung vor der Produktionsbereitstellung anhand von Versionen in Sandbox-Umgebungen.
- **Ressourcenverwaltung mit mehreren Mandanten:** Es gibt Obergrenzen, um die gemeinsame Infrastruktur fair zu halten. Da Sie dieselben Ressourcen wie andere Kunden verwenden, erzwingt Salesforce Obergrenzen für CPU-Zeit, Heap-Größe, Salesforce Object Query Language (SOQL)-Abfragen, DML-Anweisungen (Data Manipulation Language) und API-Aufrufe, damit kein einzelner Mandant die Kapazität überbeanspruchen kann. Während Salesforce die Gesamtnutzung verfolgt und Kunden über Lizenzierungsstufen höhere Zuteilungen für einige Obergrenzen (wie API-Aufrufe) anfordern können, werden die Apex-Obergrenzen pro Transaktion selbst festgelegt und für alle auf die gleiche Weise erzwungen.
- **Kernplattformsicherheitsvorgänge:** Salesforce-Sicherheitsteams überwachen Bedrohungen, verwalten Offenlegungen und Patches von Schwachstellen, pflegen Sicherheitszertifizierungen und reagieren auf Sicherheitsvorfälle auf Plattformebene. Diese grundlegende Sicherheit bildet die Grundlage, auf der Sie lösungsspezifische Sicherheitssteuerungen erstellen.
- **Katastrophenwiederherstellung und Geschäftskontinuität:** Salesforce unterhält geografisch verteilte Rechenzentren, testet Notfallwiederherstellungsverfahren und unterhält redundante Systeme, die Failover ohne Kundenaktionen ermöglichen. Die Wiederherstellung auf Plattformebene erfolgt transparent bei Infrastrukturausfällen.

Diese Plattformvorgänge bilden die Grundlage, auf der Sie aufbauen. Sie stellen keine Server, Patch-Datenbanken oder die Notfallwiederherstellung für die Infrastruktur bereit. Sie bleiben jedoch für alles verantwortlich, was Sie auf dieser Grundlage erstellen und konfigurieren.

## Lösungsvorgänge: Was Sie entwerfen und verwalten

Das Modell für die gemeinsame Verantwortung bedeutet, dass Sie für alles, was Sie in Salesforce erstellen, über eine hervorragende operative Leistung verfügen. Plattformvorgänge aktivieren Ihre Arbeit, ersetzen sie jedoch nicht. Ihre operativen Aufgaben umfassen fünf miteinander verbundene Bereiche:

### Beobachtbarkeit und Überwachung

Bei der Beobachtbarkeit handelt es sich um die Möglichkeit, den internen Systemstatus anhand externer Ausgaben zu verstehen. Mit beobachtbaren Salesforce-Lösungen können Bediener Fragen zum Systemverhalten beantworten, Fehler diagnostizieren und Hypothesen validieren, ohne für jede Untersuchung neue Instrumente bereitzustellen. Die Unterscheidung zwischen der Überwachung (Beantwortung bekannter Fragen mit vordefinierten Dashboards) und der Beobachtbarkeit (Beantwortung beliebiger Fragen mit umfassender Telemetrie) ist wichtig, da Produktionssysteme unerwartete Verhaltensweisen generieren, die über das hinausgehen, was Sie während des Designs erwartet haben.

#### Umfassendes Framework für die Beobachtbarkeit

Bei Salesforce-Lösungen umfasst die Beobachtbarkeit drei komplementäre Signaltypen, die an das Modell mit mehreren Mandanten der Plattform angepasst sind:

- **Logs (Protokolle):** Erfassen Sie diskrete Ereignisse mit vollständigen Kontextinformationen. Die Ereignisüberwachung bietet Ereignisprotokolldateien, die API-Aufrufe, Anmeldeereignisse, Apex-Ausführung, SOQL-Abfragen, Visualforce-Seiten, Lightning-Seiten und Berichtausführungen mit Anforderungskontext, einschließlich Benutzeridentität, Zeitstempel, Dauer und Ergebnis, erfassen. Protokolle beantworten Fragen wie "Welchen Benutzern ist dieser Fehler aufgefallen?" und "Was hat sich zwischen erfolgreicher und fehlgeschlagener Ausführung geändert?"
- **Kennzahlen:** Numerische Messwerte, die im Laufe der Zeit aggregiert wurden und Trends und Muster aufzeigen. Zu den Kennzahlen zählen API-Verbrauchsraten, Apex CPU-Zeitverteilungen, Erfolgsraten für Batchaufträge, Integrationslatenzperzentile und Benutzer-Flow-Abschlussraten. Kennzahlen beantworten Fragen wie "Verringert sich die Leistung im Laufe der Zeit?" und "Nähern wir uns den Obergrenzen?"
- **Traces:** Zeigen Sie Anforderungspfade durch verteilte Systeme an und zeigen Sie Latenzquellen und Fehlerpunkte an. Bei Salesforce-Lösungen können Verfolgungen synchrone API-Aufrufe mit asynchronen Verarbeitungsketten, Plattformereignisse mit Abonnentenausführungen und Integrationsanforderungen mit externen Systemantworten verbinden. Traces beantworten Fragen wie "Wo kumuliert sich die Latenz in diesem Flow?" und "Welche Komponente ist bei diesem aus mehreren Schritten bestehenden Prozess fehlgeschlagen?"

Design für die Beobachtbarkeit von der ursprünglichen Architektur. Entscheidungen darüber, welche Ereignistypen für die Ereignisüberwachung aktiviert werden sollen, wie Plattformereignisnutzlasten für die betriebliche Sichtbarkeit strukturiert werden, wo Integrationsprüfpunkte platziert werden sollen und welche benutzerdefinierte Protokollierung implementiert werden soll, prägen die langfristige Funktionsfähigkeit der Lösung. Zum Nachrüsten der Beobachtbarkeit in vorhandenen Lösungen sind Instrumentierungsänderungen erforderlich, die die meisten Komponenten betreffen und bei der Verbesserung des Betriebs Fehler verursachen können.

| Phase | Aspekt | Kompromisse |
| :---- | :---- | :---- |
| **Lean Optimized** (Lean optimiert): Hohe Zustellungsgeschwindigkeit ohne Setup-Aufwand | Standardmäßige Plattformereignisüberwachungsprotokolle und native Fehlerprotokolle | Passt zu Standardimplementierungen. Wenn die Komplexität zunimmt, beispielsweise asynchrone Vorgänge oder Transaktionen über mehrere Objekte hinweg, müssen getrennte Informationen mehr Aufwand betrieben werden. |
| **Skalierungsoptimiert**: Mustererkennung, Schwellenwertisolation und rückverfolgbare Ausführung | Benutzerdefinierte Protokollierungs-Frameworks, standardisierte Ereignisprotokollaufnahme in zentralisierte Ansichten und Einrichtung eines einzigartigen Korrelationsmechanismus für Plattformereignisse, Integrationsnutzlasten und asynchrone Ketten | Zeigt systemische Leistungstrends und Obergrenzenrisiken proaktiv an und identifiziert den Fehlerknoten bei der Ausführung in mehreren Schritten. Da sich die Präsenz ausweitet, erfordert sie eine konsequente Entwicklerdisziplin, um diese Hooks in jeden neuen Datenbestand einzubetten und die Bandbreite von der Funktionsbereitstellung weg zu verschieben. |
| **Governance-optimiert**: Nachweisbare, verantwortungsvolle Beobachtbarkeit über Grenzen hinweg | Telemetrie wird in einer definierten, zugriffskontrollierten und manipulationssicheren Pflicht beibehalten, wobei die Protokolldatenresidenz und organisationsübergreifende Korrelation über Team- und Compliance-Grenzen hinweg beibehalten werden | Erzeugt einen Verlauf auf Auditebene und beantwortet, wer was wann getan und wer es gesehen hat. Erfordert eine fortlaufende Orchestrierung über verschiedene Entwicklungsteams hinweg, um Schlüssel und Aufbewahrung zu erhalten, was einen erheblichen Verwaltungsaufwand mit sich bringt. |

#### Plattformüberwachungsfunktionen

Salesforce bietet speziell entwickelte Überwachungsfunktionen, die Architekten von Anfang an planen sollten.

Die **Ereignisüberwachung** erfasst detaillierte Betriebsdaten in Ihrer Organisation. Zu den Ereignistypen zählen API-Nutzung, Anmeldeaktivität, Abmeldeereignisse, Apex Ausführung, SOQL-Abfragen, Laden von Visualforce Seiten, Lightning Seitenaufrufe, Berichtausführungen, Dokumentanhänge, Inhaltsübertragungen und benutzerdefinierte Ereignisse, die Sie definieren. Die Ereignisüberwachung bietet die Grundlage für Sicherheitsanalysen, Leistungsoptimierungen, Kapazitätsplanung und Compliance-Berichte.

Aktivieren Sie die Ereignisüberwachung für Produktionsumgebungen und richten Sie den automatisierten Export von Ereignisprotokolldateien auf externe Aggregationsplattformen ein. Die native Aufbewahrung ist für die meisten Ereignistypen begrenzt und reicht für Trendanalysen, Kapazitätsplanung und Compliance-Anforderungen nicht aus. Die externe Aggregation ermöglicht historische Analysen, Korrelation mit Unternehmenstelemetrie aus anderen Systemen, erweiterte Analysen und Aufbewahrungszeiträume, die den gesetzlichen Anforderungen entsprechen.

**Proactive Monitoring** wertet Ihre Organisation kontinuierlich auf Leistungs- und Skalierbarkeitsrisiken aus und warnt vordefinierte Signale, bevor sie für Benutzer sichtbar werden. Proactive Monitoring erkennt Muster, einschließlich Spitzen bei API-Anforderungsobergrenzen, die sich der täglichen Zuteilung nähern, gleichzeitiger Apex-Ausführungsfehler, die auf Konflikte mit freigegebenen Ressourcen hinweisen, SOQL-Zeilenobergrenzen, die sich Schwellenwerten nähern, und Zeilensperrkonflikte, die Designverbesserungen vorschlagen.

Proactive Monitoring verwendet eine Reihe vordefinierter Warn- und Warnschwellenwerte, die von Salesforce verwaltet werden. Für Organisationen, die einen besseren Überblick über die Leistung benötigen und Grundlagen und Trends untersuchen möchten, bietet das Skalierungscenter detaillierte Laufzeitanalysen zu CPU-Zeitüberschreitungen, Gleichzeitigkeits- und Zeilensperren, Fehlern bei Obergrenzen und Datenbankleistung.

Die **Datenerkennung** (erfordert Salesforce Shield) scannt standardmäßige und benutzerdefinierte Objektfelder, um sensible Daten (z. B. personenbezogene Daten) in Text-, Rich-Text- und verschlüsselten Feldern zu identifizieren, zu kategorisieren und zu korrigieren. Es verwendet die native Plattformverarbeitung mit Musterabgleich und benutzerdefiniertem Regex, um falsch positive Werte zu minimieren. Führen Sie wiederkehrende Scans (wöchentlich oder monatlich) aus, die auf neue oder geänderte Datensätze abzielen, wobei bereits klassifizierte oder ersetzte Felder ausgeschlossen sind.

Verwenden Sie Erkenntnisse, um die nachgelagerte Verwaltung voranzutreiben, um Compliance-Klassifizierungen zu aktualisieren, Shield Platform Encryption durchzusetzen, Sicherheitsrichtlinien für die Ereignisüberwachung auszulösen oder Sandbox-Datenmaskierungen anzuwenden.

Das **Skalierungscenter** bietet Einblicke auf Transaktionsebene in langfristige Vorgänge, Durchsatzmuster, Ausnahme-Hotspots und den Verbrauch von Obergrenzen. Das Skalierungscenter zeigt, welche Vorgänge die meisten Ressourcen verbrauchen, welche Transaktionen sich den Zeitüberschreitungsschwellenwerten nähern und wo Optimierungsinvestitionen die größten Auswirkungen auf den Betrieb haben würden.

Richten Sie Skalierungscenter-Grundlagen während der Lösungsstabilisierung ein und besuchen Sie die Grundlagen nach jeder Hauptversion erneut. Leistung ohne Kontext ist schwer zu interpretieren. Der Basisvergleich zeigt, ob sich die Leistung durch Änderungen verbessert oder verschlechtert hat, was weitere Optimierungsentscheidungen steuert.

- **Setup-Aktivierungsprotokoll:** Verfolgt Konfigurationsänderungen, einschließlich Berechtigungsänderungen, Metadatenbereitstellungen, Verwaltungsaktionen und Sicherheitseinstellungsaktualisierungen, mit einer nativen Aufbewahrung von bis zu 180 Tagen. Das Setup-Aktivierungsprotokoll unterstützt Sicherheitsuntersuchungen, Compliance-Validierungen und Vorfallspostmortems, indem offengelegt wird, wer welche Konfiguration wann geändert hat. Exportieren Sie Setup-Aktivierungsprotokoll-Einträge zur Aufbewahrung über 180 Tage hinaus, wenn Compliance- oder Vertragsanforderungen längere historische Zeitfenster erfordern.
- **Feld-Aktivierungsprotokoll:** (erfordert Salesforce Shield) verfolgt historische Feldwertänderungen. Aktivieren Sie das Feld-Aktivierungsprotokoll selektiv für Felder, die sensible Daten, regulierte Daten, die einen Änderungsverlauf erfordern, oder wichtige Geschäftsdaten enthalten, bei denen das Verständnis historischer Werte Vorgänge und Compliance-Berichte erleichtert.
- **Integritätsprüfung:** bietet eine automatisierte Sicherheitskonfigurationsbewertung, die aktuelle Einstellungen mit Salesforce-Sicherheitsgrundlagenempfehlungen vergleicht. Planen Sie vierteljährliche Überprüfungen der Integritätsprüfung und korrigieren Sie Befunde anhand der Risikopriorität für Ihre Umgebung. Nicht alle Befunde müssen korrigiert werden, wenn Sie über Ausgleichskontrollen oder andere Risikotoleranzen als Standardempfehlungen verfügen, aber jeder Befund verdient eine bewusste Überprüfung.

#### Anwendungs- und Integrationsüberwachung

Die Plattformüberwachung zeigt den Zustand auf Organisationsebene an, übersieht jedoch anwendungsspezifische Probleme. Überwachen Sie den Anwendungsstatus aus der Benutzerperspektive, indem Sie wichtige Geschäfts-Journeys instrumentieren:

Definieren Sie wichtige Benutzerprozesse anhand der Geschäftsauswirkungen und überwachen Sie durchgängige Erfolgsraten, Abschlusszeiten, Verwerfenspunkte und Fehlerraten. Zu den wichtigen Flows zählen in der Regel umsatzgenerierende Aktivitäten (Auftragserteilung, Vertragsausführung, Opportunity-Schluss), Aktivitäten mit hohem Volumen (Benutzeranmeldung, Suchvorgänge, Datensatzerstellung) und konformitätsrelevante Aktivitäten (Einwilligungserfassung, Abwicklung der Rechte betroffener Personen, revisionssichere Workflows).

Instrumentenprozesse mit Meilensteinmarkierungen, die Start, Abschluss, Verlassen und Fehler bei jedem wichtigen Schritt anzeigen. Warnung, wenn Flow-Erfolgsraten unter zulässige Schwellenwerte fallen oder die Dauer Latenzziele überschreitet. Die Überwachung auf Prozessebene zeigt Probleme auf, die bei der Überwachung auf Komponentenebene nicht sichtbar sind, da eine Benutzer-Journey, die mehrere Apex-Klassen, mehrere Flows, drei Plattformereignisse und zwei externe Integrationen berührt, an jedem Übergangspunkt fehlschlagen kann.

Überwachen Sie den Integrationszustand bidirektional. Verfolgen Sie ausgehende Anrufe an externe Systeme hinsichtlich Erfolgsraten, Latenz, Wiederholungsmustern und Fehlertypen. Verfolgen Sie eingehende Anrufe von externen Systemen auf Volumenmuster, Authentifizierungsfehler, Datenvalidierungsfehler und Verarbeitungsdauer. Bei der Integrationsüberwachung werden häufig Probleme des externen Systems erkannt, bevor sie von ihren Betreibern erkannt werden, was eine proaktive Eskalation ermöglicht.

Richten Sie Integrations-SLAs mit externen Partnern ein und überwachen Sie die tatsächliche Leistung im Vergleich zu übernommenen Zielen. Bei Verstößen gegen Service Level Agreement (SLA) unterscheidet die Telemetrie, ob Probleme von Salesforce, der Integrationsebene, dem Netzwerkpfad oder dem externen System ausgehen. Diese Unterscheidung ist während der Eskalation von Vorfällen und Vertragsverhandlungen wichtig.

#### Service Level Indicators and Objectives (Servicestufenindikatoren und -ziele)

Service Level Indicators (SLIs) sind sorgfältig ausgewählte Kennzahlen, die die vom Benutzer wahrgenommene Qualität darstellen. Service Level Objectives (SLOs) sind Zielwerte für SLIs, die die Erwartungen der Benutzer mit den operativen Investitionen abgleichen. Für Salesforce-Lösungen umfassen effektive SLIs Folgendes:

- **Verfügbarkeit:** Prozentsatz der erfolgreichen Antworten der Lösung auf Benutzeranforderungen. Messen Sie die Verfügbarkeit aus der Benutzerperspektive, nicht aus der Infrastrukturperspektive. Eine Lösung, bei der die Plattform verfügbar ist, sich Benutzer jedoch aufgrund einer falschen Single Sign-On-Konfiguration (SSO) nicht anmelden können, ist unabhängig von der Plattformverfügbarkeit nicht verfügbar.
- **Latenz:** Zeit von der Initiierung der Benutzeraktion bis zur sichtbaren Antwort. Definieren Sie Latenzziele für bestimmte Perzentile (p50, p90, p99) anstelle von Durchschnittswerten, da Durchschnittswerte die schrecklichen Erfahrungen verschleiern, die die langsamsten Anforderungen erleiden. Eine p99-Latenz von 8 Sekunden bedeutet, dass eine von 100 Anforderungen mehr als 8 Sekunden dauert, was bei Lösungen mit hohem Datenverkehr Tausenden von schlechten Erfahrungen täglich entsprechen kann.
- **Erfolgsrate:** Prozentsatz der Vorgänge, die ohne sichtbare Fehler abgeschlossen werden. Unterscheiden Sie zwischen benutzerbedingten Fehlern (ungültige Eingabe, unzureichende Berechtigungen) und systembedingten Fehlern (Fehler bei der Obergrenze, Integrationszeitüberschreitungen, nicht verarbeitete Ausnahmen). Nur systembedingte Fehler werden auf Erfolgsraten-SLOs angerechnet.
- **Durchsatz:** Volumen der abgeschlossenen Vorgänge pro Zeiteinheit. Der Durchsatz ist wichtig für die Batchverarbeitung, Datenimporte, geplante Aufträge und Massenvorgänge, bei denen die Einhaltung von Geschäftsfristen von der Verarbeitungskapazität abhängt.

Legen Sie SLOs anhand der Benutzeranforderungen fest, nicht anhand der technischen Funktionen. Die Frage ist nicht "Wie schnell können wir das schaffen?" sondern vielmehr: "Wie schnell muss dies sein, damit Benutzer ihre Ziele erreichen können?" Ein Seitenladeziel von 200 ms ist bedeutungslos, wenn Benutzer zwei Sekunden tolerieren können. Umgekehrt ist ein Zwei-Sekunden-Ziel bedeutungslos, wenn Benutzer nach 500 ms abbrechen. Benutzerrecherchen, Sitzungsanalysen und Geschäftsanforderungen sind realistische SLO-Ziele.

Überwachen Sie die SLI-Brennrate, um zu erkennen, wann kumulierte SLO-Verstöße Fehlerbudgets ausschöpfen. Fehlerbudgets stellen akzeptable Fehlerraten dar, die die Benutzererfahrung mit den operativen Investitionen in Einklang bringen. Wenn die Brennrate nachhaltige Werte überschreitet, beenden Sie die Funktionsarbeiten und konzentrieren Sie sich auf Verbesserungen der Zuverlässigkeit, bis sich SLOs erholen. Durch diese Disziplin wird das allgemeine Muster verhindert, bei dem Teams die Verschlechterung der Zuverlässigkeit ignorieren und gleichzeitig Funktionsfristen einhalten, bis katastrophale Fehler eine Notfallreaktion erzwingen.

#### Warnungsarchitektur

Benachrichtigungen benachrichtigen Menschen, wenn automatisierte Systeme Probleme erkennen, die menschliches Urteilsvermögen oder Handeln erfordern. Eine effektive Benachrichtigung gleicht die Abdeckung (Erkennung realer Probleme) genau aus (Vermeidung von Fehlalarmen). Schlechte Benachrichtigungen übersehen entweder Vorfälle (zu wenige Benachrichtigungen, zu hohe Schwellenwerte) oder führen zu einer Übermüdung der Benachrichtigungen (zu viele Benachrichtigungen, zu niedrige Schwellenwerte), bei denen die Bediener lernen, Benachrichtigungen zu ignorieren.

Entwerfen Sie Benachrichtigungen zur Handlungsfähigkeit. Jede Benachrichtigung sollte drei Fragen beantworten:

1. Was ist los?
2. Warum ist das wichtig?
3. Was soll ich tun?

Warnungen ohne eindeutige Antworten schulen die Bediener, sie zu ignorieren. Beispielsweise enthält eine Warnung, in der angegeben wird, dass "API-Aufrufe 80 % der Obergrenze überschritten haben", ohne Kontext darüber, welche API, welche Integration oder welche Aktion ausgeführt werden soll, keine ausreichenden Informationen für die Antwort.

Implementieren Sie Warnschweregrade, die den operativen Eskalationsverfahren entsprechen:

- **Wichtige Hinweise:** Angeben, dass der Service für Benutzer unabhängig von der Tageszeit beeinträchtigt werden muss, was sofortige Reaktionen erfordert. Seite mit wichtigen Benachrichtigungen für Techniker auf Abruf. Beispiele sind Anmeldefehler, die den festgelegten Schwellenwert überschreiten, umsatzgenerierende Flows unterhalb des Verfügbarkeits-SLO oder die Erkennung von Datenverlusten.
- **Warnhinweise:** geben Sie Probleme an, die ohne Intervention kritisch werden, sich jedoch noch nicht auf Benutzer auswirken. Warnungen generieren Tickets für die Untersuchung der Geschäftszeiten. Beispiele sind API-Verbrauchstrends in Richtung tägliche Obergrenzen, abgeschlossene Batchaufträge, bei denen SLA-Ziele fehlen, oder zunehmende Integrationsfehler, die jedoch immer noch unter dem Fehlerschwellenwert liegen.
- **Informationen:** Sensibilisierung für betriebliche Änderungen, ohne dass Maßnahmen erforderlich sind. Informationsbenachrichtigungen werden in Überwachungs-Dashboards angezeigt, generieren jedoch keine Benachrichtigungen. Beispiele sind erfolgreiche Bereitstellungen, geplanter Wartungsabschluss oder Konfigurationsänderungen.

Richten Sie einen Rhythmus für die Überprüfung von Benachrichtigungen ein, um die Qualität von Benachrichtigungen zu bewerten und Schwellenwerte anhand tatsächlicher Vorfallsmuster anzupassen. Verfolgen Sie Benachrichtigungskennzahlen, einschließlich wahrer Positivrate (Benachrichtigungen, die auf tatsächliche Probleme hinweisen), falsch positiver Rate (Benachrichtigungen, bei denen kein Problem bestand) und Zeit bis zur Lösung (wie schnell Warnungen zur Lösung von Vorfällen geführt haben). Hohe falsch-positive Werte weisen auf zu sensible Schwellenwerte hin, die angepasst werden müssen, um das Operator Trust wiederherzustellen.

### DevOps-Praxis

Die DevOps-Kultur kombiniert Entwicklungs- und Betriebsverantwortung in zusammengeführten Teams, die Inhaber der Lösungsergebnisse vom ursprünglichen Code sind, der durch den Produktionsbetrieb übernommen wird. DevOps ermöglicht eine schnellere Bereitstellung, höhere Qualität und bessere betriebliche Ergebnisse im Vergleich zu traditionellen isolierten Organisationen, in denen Entwickler die Arbeit an Betriebsteams übergeben, denen der Kontext fehlt, um sie effektiv auszuführen.

| Phase | Aspekt | Kompromisse |
| :---- | :---- | :---- |
| **Lean Optimized** (Lean optimiert): Schnelles Versenden mit minimalem Pipeline-Aufwand | Quellgesteuerte Metadaten, die manuell über die Befehlszeilenschnittstelle (Command Line Interface, CLI) oder eine verwaltete integrierte Entwicklungsumgebung (IDE)/ein verwaltetes Tool bereitgestellt werden. Die Validierung und die Wiederherstellung erfolgen manuell, wobei die Änderungen manuell rückgängig gemacht und die vorherige Version erneut bereitgestellt werden. | Geringster Pipeline-Overhead und schnellster Weg zur Produktion für eine kleine Oberfläche. Wenn die Anzahl der Teams und Komponenten wächst, wird die manuelle Bereitstellung zum Engpass und die Qualität hängt vollständig von der Disziplin der einzelnen Personen ab und nicht von einem erzwungenen Tor. |
| **Skalierungsoptimiert** – Wiederholbare, abgeschlossene Änderung im sicheren Rhythmus | Automatisierte kontinuierliche Integration/Bereitstellung. Jeder Commit wird in einer neuen Umgebung erstellt und getestet, eine geschützte Hauptverzweigung blockiert Zusammenführungen, bis Überprüfungen bestanden sind, und Änderungen werden über Sandbox-Klassen mit Validierung vor der Produktion höhergestuft. | Wiederholbare Änderung mit Torpedo in einem schnelleren sicheren Rhythmus, wobei Regressionen vor dem Zusammenführen erfasst werden. Benötigt das Engineering, um die Pipeline zu erstellen und zu betreiben, die Test-Suites zu warten, von denen sie abhängt, und die Sandbox-Stufen auf dem aktuellen Stand zu halten. |
| **Governance-optimiert**: Nachweisbare kontrollierte Freigabe im gesamten Unternehmen | Kontrollierte Freigabe. Genehmigungstore und progressive Sichtbarkeit auf die Pipeline, Änderungen werden konsistent über mehrere Organisationen und Systeme hinweg gesteuert, wobei jede Bereitstellung anhand eines definierten Standards überprüfbar und rückgängig zu machen ist. | Nachweisbare, verantwortungsvolle und rückgängig zu machende Änderungen im Unternehmensmaßstab. Gegen Genehmigungs- und Überprüfungsgewichtung, die jede Änderung verlangsamt, und Orchestrierung, um die Versionsverwaltung organisationsübergreifend konsistent zu halten. |

#### Quellgesteuerte Entwicklung

Bei der quellgesteuerten Entwicklung werden alle Lösungsartefakte – Metadaten, Konfiguration, Code, Dokumentation – als versionsgesteuerte Quelldateien behandelt und nicht als Zeigen-und-Klicken-Setup, das nur in Organisationen vorhanden ist. Die Quellcodeverwaltung ermöglicht reproduzierbare Builds, gemeinschaftliche Entwicklung, Änderungsverfolgung und automatisierte Bereitstellungspipelines.

Salesforce DX stellt die Toolchain für die quellgesteuerte Entwicklung bereit. Die Metadaten-API stellt die Organisationskonfiguration als XML-Dateien bereit. Testorganisationen stellen über die Quellcodeverwaltung erstellte Einweg-Entwicklungsumgebungen bereit. CLI-Tools ermöglichen die Scriptbereitstellung und Organisationsmanipulation. Versionskontrollsysteme, einschließlich Git, verfolgen Änderungen und ermöglichen gemeinschaftliche Workflows.

Strukturieren Sie Metadaten bewusst, um die Zusammenarbeit im Team zu ermöglichen. Mit modularen Paketstrukturen können Teams unabhängig voneinander ohne Zusammenführungskonflikte arbeiten. Trennen Sie freigegebene Komponenten (Seitenlayouts, Berechtigungssätze und benutzerdefinierte Felder) von funktionsspezifischen Komponenten (Apex-Klassen, Flows und Lightning-Komponenten). Klare Inhaberschaftsgrenzen verhindern das Chaos, in dem jeder alles ändert.

#### Codeüberprüfung

Die Codeüberprüfung bietet Qualitätskontrolle, Knowledge Sharing und Lernmöglichkeiten, bevor Änderungen in die Produktion gelangen. Effektive Codeüberprüfungen balancieren Gründlichkeit und Schnelligkeit aus und bieten aussagekräftiges Feedback, ohne zu Engpässen bei der Bereitstellung zu werden.

Richten Sie klare Überprüfungskriterien ein. Prüfer überprüfen auf:

- Korrektheit: Macht der Code das, was er behauptet?
- Wartungsfähigkeit – Können künftige Entwickler dies verstehen und ändern?
- Leistung: Ist dieser Ansatz angemessen skalierbar?
- Sicherheit: Gibt es Injektionsrisiken oder Berechtigungsumgehungen?
- Konsistenz: Entspricht dies Projektmustern und Standards?

Ohne explizite Kriterien werden Bewertungen subjektiv oder oberflächlich.

Für produktionsgebundene Änderungen sind zwei Genehmigungen erforderlich. Bei der Genehmigung mit einem einzelnen Überprüfer werden Knowledge-Silos erstellt und Probleme, die durch alternative Perspektiven erkannt würden, werden übersehen. Die Anforderung "Zwei Überprüfer" verteilt Knowledge, hält den Busfaktor über eins und erkennt mehr Defekte. Gleichen Sie die Genehmigungsanforderungen mit der Teamgröße ab – wenn Sie drei Genehmigungen in einem fünfköpfigen Team benötigen, entstehen Engpässe.

Halten Sie Pull-Anforderungen klein. PRs mit Hunderten von geänderten Zeilen erhalten eine flüchtige Überprüfung, da Überprüfer mit einer überwältigenden kognitiven Belastung konfrontiert sind. PRs, die eine Funktion in 200–400 Zeilen ändern, erhalten eine gründliche Überprüfung, um subtile Probleme zu erkennen. Unterteilen Sie große Funktionen in überprüfbare Blöcke, die schrittweise bereitgestellt werden.

Automatisieren Sie mechanische Prüfungen. Die Codeformatierung, die Einhaltung der Benennungskonvention, die Anforderungen an die Testabdeckung und statische Analyseprüfungen sollten automatisch ausgeführt werden, statt die Aufmerksamkeit der Prüfer in Anspruch zu nehmen. Überprüfer sollten sich auf Logik-, Design- und Wartungsfragen konzentrieren, die menschliches Urteilsvermögen erfordern.

#### Teststrategie

Tests geben die Gewissheit, dass Lösungen ordnungsgemäß funktionieren und weiterhin funktionieren, wenn sich Änderungen ansammeln. Bei effektiven Tests wird die Abdeckung (wie viel Code und Funktionstests ausführen) mit der Ausführungsgeschwindigkeit (wie schnell die Testsuites abgeschlossen sind) und dem Wartungsaufwand (wie viel Aufwand die Wartung der Tests erfordert) abgewogen.

- **Einheitentests:** einzelne Komponenten isoliert validieren. Apex Unit Tests validieren Methoden und Klassen isoliert von vorhandenen Organisationsdaten und externen Abhängigkeiten. Lightning Web Component Tests validieren die Komponentenlogik und das Rendern ohne Backend-APIs. Gut konzipierte Einheitentests werden in Sekundenschnelle ausgeführt und bieten sofortiges Feedback während der Entwicklung. Legen Sie fest, dass die Mindestanforderungscode-Abdeckung bei Einheitentests über 75 % liegen soll, wobei die Abdeckung als Mindest- und nicht als Obergrenze behandelt wird.
- **Integrationstests:** Interaktionen zwischen Komponenten validieren. Integrationstests üben tatsächliche Datenbankvorgänge, echte Callouts an simulierte externe Systeme und das Verhalten bei authentischen Obergrenzen aus. Integrationstests erfassen Annahmen, die von Einheitentests nicht erkannt werden – unerwartete Datenstatus, Berechtigungsprobleme, Obergrenzen für Massenvorgänge und Abhängigkeiten von Auslösereihenfolgen. Integrationstests werden in Sekunden bis Minuten pro Test ausgeführt.
- **Durchgängige Tests (E2E):** Validieren vollständiger Benutzer-Journeys von der Anmeldung bis zum Abschluss der Aufgabe. E2E-Tests werden in Vollständigen Sandbox-Umgebungen ausgeführt, wobei Benutzeroberflächeninteraktionen, Backend-Prozesse, asynchrone Vorgänge und Integrationskontaktpunkte ausgeführt werden. E2E-Tests erfassen Probleme, die nur bei der Ausführung des gesamten Systems auftreten – Rassenbedingungen, unerwartete Benutzer-Workflows, Umgebungskonfigurationsprobleme. E2E-Tests werden für umfassende Suiten in Minuten bis Stunden ausgeführt.
- **Leistungstests:** Validieren des Lösungsverhaltens unter Last. Leistungstests messen Antwortzeiten, Durchsatz, Ressourcenverbrauch und Grenznähe bei realistischen Verkehrsmustern. Leistungstests verhindern die Freigabe von Änderungen, die die Leistung beeinträchtigen, erkennen N+1-Abfragemuster vor der Produktion und validieren die Kapazitätsreserven vor der Hauptsaison. Leistungstests erfordern produktionsähnliche Datenvolumen und werden in speziellen Testumgebungen ausgeführt.

Implementieren der Testpyramide-Strategie: viele schnelle Einheitentests, weniger Integrationstests, selektive E2E-Tests und separat validierte Leistungstests unter Last. Diese Balance ermöglicht eine schnelle Iteration (schnelle Einheitentests bieten sofortiges Feedback) und stellt gleichzeitig sicher, dass Integrationspunkte ordnungsgemäß funktionieren (Integrationstests erfassen komponentenübergreifende Probleme) und die Benutzererfahrung weiterhin akzeptabel ist (E2E-Tests validieren vollständige Journeys).

Automatisieren Sie die Testausführung in CI-Pipelines. Führen Sie Test-Suites nicht manuell vor Commits aus, sondern lassen Sie CI Test-Suites automatisch vor jedem Commit ausführen. Automatisierte Tests erfassen Regressionen sofort, setzen Qualitätsstandards konsequent durch und verhindern den allmählichen Qualitätsverfall, der auftritt, wenn manuelle Tests unter Termindruck optional werden.

#### CI/CD-Pipelines

Pipelines mit kontinuierlicher Integration (CI) und kontinuierlicher Bereitstellung (CD) automatisieren den Weg vom Code-Commit zur Produktionsbereitstellung. CI/CD reduziert menschliche Fehler, beschleunigt Feedback, bietet konsistente Qualitätsprüfungen und ermöglicht einen schnellen Versionsrhythmus.

- Durch die **kontinuierliche Integration** wird jeder Code-Commit automatisch erstellt, getestet und validiert. Wenn Entwickler Commits an die Versionskontrolle übertragen, führen CI-Systeme neue Organisationen aus, stellen die Änderungen bereit, führen automatisierte Test-Suites aus, führen statische Codeanalysen durch, überprüfen die Anforderungen an die Testabdeckung und melden Ergebnisse innerhalb von Minuten. Schnelles Feedback ermöglicht es Entwicklern, Probleme zu beheben, während der Kontext aktuell ist, statt Probleme Tage später bei manuellen Integrationstests zu entdecken.

Erzwingen Sie den Erfolg der CI, bevor Sie Zusammenführungen in der Hauptverzweigung zulassen. Diese Disziplin (oft als "Hauptschutz" bezeichnet) verhindert, dass sich beschädigter Code in freigegebenen Zweigen ansammelt, wo er andere Entwickler blockiert. Geschützte Zweigstellen mit CI-Gattern sorgen dafür, dass die Hauptzweigstelle jederzeit bereitgestellt werden kann, sodass sie bei Bedarf freigegeben werden kann und nicht erst, wenn die Hauptzweigstelle einsatzbereit ist.

- Bei der **kontinuierlichen Bereitstellung** werden validierte Änderungen automatisch über Umgebungen in die Produktion bereitgestellt. Nachdem die CI Änderungen in isolierten Umgebungen validiert hat, werden CD-Pipelines in Integrations-Sandbox-Instanzen bereitgestellt, zusätzliche Tests ausgeführt, die Bereitstellung in der Staging-Instanz durchgeführt, die endgültige Validierung ausgeführt und optional automatisch oder nach manuellen Genehmigungs-Gates in der Produktion bereitgestellt.

Implementieren Sie progressive Bereitstellungsstrategien, die den Explosionsradius bei Produktionsbereitstellungen begrenzen:

- **Blau-grüne Bereitstellung:** behält zwei identische Produktionsumgebungen bei. Der Datenverkehr wird zur blauen Umgebung weitergeleitet, während die grüne Umgebung eine neue Bereitstellung erhält. Nach der Validierung wechselt der Datenverkehr zur grünen Umgebung. Die blaue Umgebung wird weiterhin als sofortiges Rollback-Ziel ausgeführt.
- **Bereitstellung von Kanaren:** veröffentlicht Änderungen an einer kleinen Benutzerteilmenge vor der vollständigen Bereitstellung. Der anfängliche Kanarienvogel erhält einen kleinen Prozentsatz des Datenverkehrs und überwacht gleichzeitig Fehlerraten, Latenz und Benutzerverhalten. Erfolgreicher Kanarienvogel vergrößert sich schrittweise (beispielsweise von 5 % auf 25 %, dann 50 % und dann 100 %). Bei Problemen, die während der Bereitstellung von Kanarienvögeln erkannt wurden, wird die Version abgebrochen, bevor sie sich auf alle Benutzer auswirkt. Die Canary-Bereitstellung funktioniert gut für Salesforce-Lösungen mit externen Weiterleitungsebenen oder Funktionskennzeichnungen, die eine selektive Funktionssichtbarkeit ermöglichen.
- **Funktionskennzeichnungen:** Aktivieren Sie die Laufzeitsteuerung der Funktionssichtbarkeit unabhängig vom Bereitstellungszeitpunkt. Neue Funktionen werden in der Produktion bereitgestellt, bleiben jedoch hinter Kennzeichnungen verborgen, bis sie explizit aktiviert werden. Funktionskennzeichnungen unterstützen die Bereitstellung von Kanarienvögeln, A/B-Tests, die schrittweise Einführung und die sofortige Wiederherstellung durch Umschalten von Kennzeichnungen anstelle von Code.

*Notiz*: Kanarische und blaugrüne Bereitstellungsmuster gelten für benutzerdefinierte Anwendungen, die in Heroku- oder MuleSoft-Anwendungen gehostet werden, die über Ressourcenzuteilungs- und Datenverkehrsverteilungssteuerungen in CloudHub 2.0 bereitgestellt werden. Bei zentralen Salesforce Platform-Metadatenbereitstellungen handelt es sich um Alles-oder-nichts-Transaktionen.

#### Infrastruktur als Code

Infrastructure as Code (IaC) behandelt die Definition einer Umgebung – Organisationsform, Metadaten, Abhängigkeiten sowie die Konfigurations- und Seed-Daten, die sie funktionsfähig machen – als versionsgesteuerte Quelle, statt die Einrichtung in jeder Organisation manuell vorzunehmen. In Salesforce müssen keine Server bereitgestellt werden. Daher regelt IaC die Zusammenstellung einer Umgebung, nicht die Hardware darunter. Kodifizierte Umgebungen sind reproduzierbar, vergleichbar und wegwerfbar und genau das verhindert, dass sie abwandern.

Umgebungen werden über die Quellkonfiguration und nicht über die manuelle Konfiguration definiert. Eine Testorganisationsdefinitionsdatei gibt die Edition, aktivierte Funktionen und Einstellungen an, sodass jeder oder eine Pipeline eine identische Einwegorganisation nach Bedarf erstellen kann. Sandbox-Instanzen gehen einen anderen Weg: Sie werden aus einer Definition bereitgestellt, die den Kopiertyp und die Vorlage benennt, und übernehmen dann die Konfiguration von der Produktionsorganisation, die sie duplizieren, wodurch Umgebungen mit höherer Genauigkeit für die Integration und Staging bereitgestellt werden. Paketdefinitionen deklarieren die Komponenten und Abhängigkeiten einer Lösung, wodurch Builds aus der Quelle reproduzierbar sind und nicht vom kumulierten Status einer langlebigen Organisation abhängig sind.

Die Grundlage, von der jede Umgebung ausgeht, ist ebenfalls versioniert. Benutzerdefinierte Metadaten, Konfiguration der Anmeldeinformationen mit Namen und Definitionen für benutzerdefinierte Einstellungen werden als Metadaten bereitgestellt, während Einstellungswerte und Referenzdatensätze aus versionierten Seed-Daten geladen werden. Wenn Sie neben Code auch die Quellcode-Steuerung beibehalten, beginnt jede Umgebung auf einer bekannten, konsistenten Grundlage und nicht manuell konfiguriert.

Wenn Umgebungen auf diese Weise kodifiziert werden, wird die Konfigurationsabweichung an der Quelle angegriffen. Wenn die Definition einer Umgebung in der Versionskontrolle vorhanden ist, zeigen sich Unterschiede zwischen Umgebungen als sichtbare Unterschiede und nicht als stille Unterschiede. Die Neuerstellung einer bereinigten Umgebung ist schneller als das Debuggen einer Umgebung, die sich verändert hat. Die erneute Bereitstellung aus der Quelle verkürzt die Wiederherstellung, wenn eine Umgebung beschädigt wird, und ermöglicht es Pipelines, Einwegumgebungen für jede Änderung ohne manuelle Einrichtung aufrechtzuerhalten.

#### Sandbox-Strategie

Sandbox-Instanzen bieten isolierte Umgebungen für Entwicklung, Tests und Schulungen, ohne Produktionsdaten oder Konfiguration zu riskieren. Eine effektive Sandbox-Strategie gleicht die Umgebungstreue (wie nahe Sandbox-Instanzen an der Produktion liegen) mit Kosten und Aktualisierungshäufigkeit aus.

- **Entwickler-Sandbox-Instanzen** bieten leichte isolierte Umgebungen für die individuelle Funktionsentwicklung. Entwickler erstellen Testorganisationen über die Quellcodeverwaltung für die tägliche Arbeit und verwenden Entwickler-Sandbox-Integrationstests mit gemeinsamen Abhängigkeiten. Entwickler-Sandbox-Instanzen und Testorganisationen werden häufig aktualisiert, sodass die Konfiguration mit der Produktion synchronisiert bleibt.
- **Integrations-Sandbox-Instanzen** (Entwickler-Pro- oder Teilkopie) bieten freigegebene Umgebungen, in denen mehrere Funktionen integriert und interagiert werden können. Integrations-Sandbox-Instanzen enthalten genügend Produktionsdaten, um realistische Workflows zu testen, ohne die Kosten und Komplexität von vollständigen Datenkopien. Integrationstests werden für Integrations-Sandbox-Instanzen ausgeführt, bevor sie in Staging höhergestuft werden.
- **Staging-Sandbox-Instanzen** (vollständige Kopie) spiegeln die Produktionskonfiguration und -daten wider und bieten eine endgültige Validierung vor der Produktionsbereitstellung. Staging-Sandbox-Instanzen erhalten vor der Produktion Versionen, die ein produktionsähnliches Testen von Bereitstellungsverfahren, Leistungsmerkmalen und Datenmigrationsskripts ermöglichen. Staging-Sandbox-Instanzen werden vierteljährlich oder vor Hauptversionen aktualisiert.
- **Schulungs-Sandbox-Instanzen** bieten realistische Umgebungen für Benutzerschulungen und -demos, ohne echte Kundendaten offenzulegen. Trainings-Sandbox-Instanzen können synthetische Daten oder anonymisierte Produktionsdaten enthalten. Schulungsumgebungen bleiben über einen längeren Zeitraum stabil, um konsistente Schulungsmaterialien und Zertifizierungsprozesse zu unterstützen.

Automatisieren Sie die Sandbox-Aktualisierung und das Laden von Daten. Die manuelle Sandbox-Aktualisierung wird zu einem Engpass, der häufige Tests mit produktionsähnlichen Daten verhindert. Automatisierte Aktualisierungsverfahren in Kombination mit Skripts zum Laden von Daten ermöglichen das Zurücksetzen der Umgebung nach Bedarf und unterstützen sowohl kontinuierliche Integrationspipelines als auch manuelle Tests.

Hinweis: "Sandbox" hat zwei unterschiedliche Bedeutungen in einem Agentenunternehmen. Bei den obigen Sandbox-Instanzen handelt es sich um Umgebungen: isolierte Kopien einer Organisation, in der Teams erstellen und testen, bevor Änderungen die Produktion erreichen. Die Sandbox-Aktionen eines Agenten unterscheiden sich. Sie ist die Laufzeitgrenze, die einschränkt, wo und wie eine autonome Aktion ausgeführt wird, durch begrenzte Berechtigungen, eingeschränkten Objekt- und Integrationszugriff und kontrollierte Ausführung, sodass der Agent den vorgesehenen Umfang nicht überschreiten kann. Beide ergänzen sich: eine Developer Sandbox, in der Sie die Aktionen eines Agenten anhand von Nicht-Produktionsdaten validieren, und eine Aktions-Sandbox, die diese Aktionen in der Produktion enthält.

#### Sichere Bereitstellungspraktiken

Selbst bei automatisierten Pipelines bergen Bereitstellungen Risiken. Sichere Bereitstellungspraktiken minimieren Risiken durch Validierung, Überwachung und kontrollierte Ausführung:

- **Bereitstellungsvalidierung:** führt die Bereitstellung als Trockenlauf aus, ohne Änderungen zu übernehmen. Bei der Validierung werden Bereitstellungsfehler (fehlende Abhängigkeiten, Komponentenkonflikte, ungültige Verweise) vor der tatsächlichen Bereitstellung erkannt. Salesforce unterstützt Validierungsbereitstellungen sowohl über die Benutzeroberfläche als auch über die CLI und ermöglicht so die Validierung in der Produktion während der Geschäftszeiten, selbst wenn die tatsächliche Bereitstellung auf Wartungsfenster wartet.
- **Bereitstellungsüberwachung:** beobachtet wichtige Kennzahlen während und nach der Bereitstellung. Überwachen Sie Fehlerraten, Leistungskennzahlen, Benutzer-Flow-Erfolgsraten und den API-Verbrauch. Plötzliche Änderungen nach der Bereitstellung weisen auf eine Regression hin, die eine Untersuchung und eine mögliche Wiederherstellung erfordert. Die automatisierte Überwachung vergleicht Kennzahlen vor und nach der Bereitstellung und warnt, wenn die statistische Abweichung Schwellenwerte überschreitet.
- **Bereitstellungs-Laufbücher:** Dokumentbereitstellungsverfahren, einschließlich Voraussetzungen, Ausführungsschritten, Validierungsprüfungen, Wiederherstellungsverfahren und Kommunikationsplan. Runbooks verwandeln Bereitstellungen von stressigen Knowledge Tribal Zeremonien in Routineprozeduren, die jeder ausführen kann. Runbooks werden durch Bereitstellungsrückblicke weiterentwickelt, die gewonnene Erkenntnisse erfassen und wiederkehrende Probleme verhindern.
- **Rollback-Funktion:** stellt einen Escape-Pfad bereit, wenn Bereitstellungen fehlschlagen. Bei der Salesforce-Metadatenwiederherstellung müssen Sie die vorherige Version anstelle von nativen Rollback-Befehlen neu bereitstellen, wodurch die Versionskontrolle entscheidend ist. Verwalten Sie Bereitstellungspakete für jede Produktionsversion, um eine schnelle erneute Bereitstellung zu ermöglichen. Behalten Sie für Datenänderungen Sicherungen vor der Bereitstellung bei, die die Wiederherstellung ermöglichen. Verfolgen Sie bei Konfigurationsänderungen vorherige Werte im Setup-Aktivierungsprotokoll.

Planen Sie Bereitstellungen in Zeiträumen mit geringem Datenverkehr, in denen sich die Auswirkungen der Bereitstellung auf weniger Benutzer auswirken. Bereitstellungen am Wochenende und am Abend minimieren das Geschäftsrisiko, erhöhen jedoch die betriebliche Belastung. Wägen Sie die Benutzerauswirkungen gegen die Nachhaltigkeit des Teams ab. Lösungen mit zuverlässigen Bereitstellungspraktiken und umfassender Überwachung können sicher während der Geschäftszeiten bereitgestellt werden. Nicht bewährte Lösungen profitieren jedoch von der Bereitstellung außerhalb der Geschäftszeiten, bis Vertrauen aufgebaut ist.

#### Konfigurationsverwaltung

Konfiguration sind Metadaten, die das Lösungsverhalten steuern – Organisationseinstellungen, Funktionen, Berechtigungen, Integrationen und Anpassungen. Konfigurationsänderungen wirken sich sofort auf ausgeführte Lösungen ohne Codebereitstellung aus, wodurch die Konfigurationsverwaltung für die betriebliche Stabilität entscheidend ist.

Versionskonfiguration in der Quellcodeverwaltung zusammen mit Code. Profildefinitionen, Berechtigungssatzzuweisungen, benutzerdefinierte Einstellungen, Plattformereignisdefinitionen, Anmeldeinformationen mit Namen und Remote-Standorteinstellungen gehören zur Versionskontrolle. Die versionierte Konfiguration ermöglicht Bereitstellungsautomatisierung, Änderungsverfolgung, Umgebungskonsistenz und Rollback-Funktionen.

Erkennen und beheben Sie Konfigurationsabweichungen. Im Laufe der Zeit verlassen Produktionsorganisationen die dokumentierte Konfiguration, da Administratoren direkte Änderungen vornehmen, Hotfixes normale Bereitstellungsprozesse umgehen und sich nicht dokumentierte Übergangslösungen ansammeln. Der automatisierte Vergleich zwischen der Produktionskonfiguration und der Versionskontrolle zeigt eine Abweichung. Planen Sie die vierteljährliche Erkennung und Behebung von Abweichungen, um zu verhindern, dass sich Konfigurationsschulden so weit ansammeln, dass Bereitstellungen unvorhersehbar werden.

Dokumentkonfigurationsentscheidungen und ihre Gründe. Zukünftige Pflegefachkräfte müssen nicht nur verstehen, was konfiguriert ist, sondern auch warum. Wenn Sie die organisationsweiten Standardeinstellungen auf "Privat" für "Account", "Öffentlich" für "Kontakt" festlegen, ist eine Dokumentation erforderlich, in der die Geschäftsanforderungen erläutert werden, die diese Entscheidung ausgelöst haben. Ohne dokumentierte Begründungen besteht bei künftigen Änderungen die Gefahr, dass Annahmen, die in Geschäftsprozessen begraben sind, gebrochen werden.

### Automatisierung und Effizienz

Die Automatisierung eliminiert sich wiederholende manuelle Arbeiten, reduziert menschliche Fehler und ermöglicht die Skalierung von Vorgängen ohne proportionales Wachstum der Mitarbeiterzahl. Bei Salesforce-Lösungen umfassen Automatisierungs-Opportunities deklarative Plattformfunktionen, programmgesteuerte Automatisierung und betriebliche Vorgehensweisen.

#### Deklarative-First-Automatisierung

Mit den deklarativen Automatisierungstools von Salesforce für Flow Builder, Formelfelder, Validierungsregeln und Genehmigungsprozesse können Nicht-Entwickler komplexe Geschäftslogik ohne Code implementieren. Die deklarative Automatisierung bietet Governance-Vorteile (Administratoren können Änderungen ohne Bereitstellungen vornehmen), Transparenz (visuelle Designdokumente selbst) und Plattformoptimierung (deklarative Vorgänge werden oft effizienter ausgeführt als entsprechender Code).

- **Flow Builder:** Automatisiert komplexe Prozesse, die Benutzerinteraktion, Datenmanipulation, Geschäftslogik und Integration kombinieren. Flows verarbeiten gängige Muster, einschließlich der Datensatzerstellung mit abhängigen Nachschlagevorgängen, der Weiterleitung von Genehmigungen an Bedingungen, Datenimporten in mehreren Schritten, geplanten Bereinigungsaufträgen und Workflows für Fehlerbenachrichtigungen. Automatisch gestartete Flows werden bei Datensatzänderungen, geplanten Intervallen oder explizitem Aufruf von Code ausgeführt. Bildschirm-Flows führen Benutzer durch mehrstufige Prozesse mit Verzweigungslogik auf der Grundlage von Benutzereingaben.

Entwerfen Sie Flows für Wiederverwendbarkeit und Wartbarkeit. Subflows kapseln allgemeine Muster (z. B. Fehlerbehandlung oder Datensatzsperrlogik), die von mehreren übergeordneten Flows wiederverwendet werden. Durch gut benannte Flow-Variablen und explizite Beschreibungen wird eine Logik zur Selbstdokumentation erstellt, die künftige Pflegefachkräfte verstehen. Mit dem modularen Flow-Design können Sie einzelne Komponenten vor der Integration testen.

- **Formelfelder:** Werte dynamisch aus anderen Feldern ohne Code- oder Datenbankaktualisierungen berechnen. Formeln unterstützen komplexe Berechnungen, bedingte Logik, Datumsarithmetik und Textbearbeitung. Formelfelder funktionieren in Berichten, Listenansichten, Validierungsregeln und Flows und bieten konsistente Berechnungen in verschiedenen Kontexten. Formeln werden effizient ausgeführt, da sie während des Datensatzzugriffs keinen Datenbankspeicher verbrauchen und sofort berechnet werden.
- **Validierungsregeln:** Erzwingen Sie die Datenqualität zum Sparen. Validierungsregeln erfassen Dateneingabefehler, erzwingen Geschäftsregeln und verhindern ungültige Statusumstellungen. Platzieren Sie Validierungsregeln für standardmäßige und benutzerdefinierte Objekte, um Fehler unabhängig von der Datenquelle (Benutzeroberfläche, API, Data Loader, Integration) zu erkennen. Gut ausgearbeitete Fehlermeldungen für Validierungsregeln führen Benutzer dazu, Probleme zu beheben, statt sie mit kryptischen technischen Meldungen zu frustrieren.
- **Genehmigungsprozesse:** Leiten Sie Datensätze vor der Statusweitergabe durch die erforderlichen Genehmigungen weiter. Genehmigungsprozesse implementieren Signaturbehördenhierarchien, Compliance-Überprüfungen, rechtliche Genehmigungen und Einwilligungs-Workflows von mehreren Parteien. Genehmigungsprozesse stellen automatisch Prüfprotokolle bereit, in denen aufgezeichnet wird, wer was wann genehmigt hat, ohne dass eine benutzerdefinierte Entwicklung erforderlich ist.

#### Programmgesteuerte Automatisierungsmuster

Obwohl die deklarative Automatisierung viele Szenarien verarbeitet, erfordern komplexe Anforderungen oder Leistungseinschränkungen manchmal eine programmgesteuerte Automatisierung in Apex. Die effektive Apex Automatisierung bringt Leistung und Flexibilität in Einklang mit den Herausforderungen der Wartungsfähigkeit und der Governance.

- **Auslöser-Frameworks** bieten eine konsistente Struktur für die Datenbankauslöserlogik. Gut konzipierte Auslöser-Frameworks trennen Bedenken (wenn Logik ausgeführt wird, welche Logik ausgeführt wird, wie Abhängigkeiten angeordnet sind), aktivieren/deaktivieren einzelne Handler ohne Codeänderungen und verhindern Rekursionsprobleme durch Kontextverfolgung. Auslöser-Frameworks verbessern die Wartungsfähigkeit der Apex-Automatisierung, indem sie verhindern, dass das "ein großer Auslöser"-Antimuster, bei dem sich nicht zugehörige Logik zu nicht wartbaren Monolithen ansammelt, auftritt.
- **Batch-Apex** verarbeitet große Datenmengen asynchron in Blöcken, wobei die Obergrenzen eingehalten werden, während Vorgänge ausgeführt werden, bei denen bei synchroner Ausführung eine Zeitüberschreitung auftritt. Batchaufträge kümmern sich um die Datenbereinigung, Massenaktualisierungen, die Objektgrenzen überschreiten, komplexe Berechnungen, die mehrere Abfragen pro Datensatz erfordern, und Datenmigrationsvorgänge. Entwerfen Sie Batchaufträge für Idempotenz: Wenn Sie denselben Auftrag zweimal ausführen, sollten Sie dasselbe Ergebnis ohne doppelte Arbeit oder Beschädigung erzielen.
- **Warteschlangenfähige Apex**-Ketten arbeiten asynchron durch explizite Auftragssequenzen. Wo künftige Methoden ausgelöst und vergessen werden, aktiviert warteschlangenfähiger Apex strukturierte Sequenzen, bei denen ein Auftragsabschluss den nächsten auslöst. Warteschlangenfähige Aufträge unterstützen komplexe Orchestrierungen, einschließlich API-Callouts gefolgt von Datenverarbeitung, mehrstufigen Datentransformationen und Wiederholungslogik mit exponentieller Sicherung.
- **Geplantes Apex** führt Aufträge in festen Intervallen aus. Geplante Aufträge kümmern sich um die regelmäßige Bereinigung, die nächtliche Datensynchronisierung, stündliche Integrationsabstimmungen und die Verarbeitung am Ende des Tages. Planen Sie Aufträge in Zeiten mit geringem Datenverkehr und implementieren Sie die Überwachung, um verpasste Ausführungen zu erkennen. Überlegen Sie, ob geplante Intervalle wirklich den Geschäftsanforderungen entsprechen oder ob die ereignisgesteuerte Auslösung schneller reagieren würde.

Entwerfen Sie eine programmgesteuerte Automatisierung für die betriebliche Sichtbarkeit. Protokollieren Sie Start-/Endzeiten, verarbeitete Datensatzzahlen, aufgetretene Fehler und Leistungskennzahlen. Wenn Batchaufträge stillschweigend fehlschlagen, bleibt dies oft unbemerkt, bis Benutzer Tage später Datenprobleme bemerken. Die proaktive Protokollierung und Warnung wandelt stille Fehler in diagnostizierbare Vorfälle um.

#### Plattformereignisse für ereignisgesteuerte Architektur

Plattformereignisse ermöglichen eine ereignisgesteuerte Architektur, bei der Produzenten Ereignisse veröffentlichen, ohne Verbraucher zu kennen, und Verbraucher Ereignisse abonnieren, ohne von Produzenten abhängig zu sein. Die ereignisgesteuerte Architektur entkoppelt Komponenten, ermöglicht die asynchrone Verarbeitung und unterstützt Integrationsmuster mit mehreren Sprachen.

- **Plattformereignisveröffentlichung:** informiert interessierte Abonnenten über wichtige Geschäftsvorfälle. "Auftragserteilung", "Zahlungsverarbeitung", "Abwicklung", "SLA-Verstoß" und "Fehlerbedingungen" stellen allesamt Ereignisse dar, die veröffentlicht werden sollten. Ereignisnutzlasten enthalten genügend Kontext, damit Abonnenten ohne zusätzliche Abfragen angemessen reagieren können. Veröffentlichen Sie Ereignisse über Auslöser, Flows, Apex oder API-Aufrufe und bieten Sie so Flexibilität bei der Ereignisbeschaffung.
- **Plattformereignis-Abonnements:** Sie können über Apex-Auslöser, Flows oder externe Integrationsplattformen auf veröffentlichte Ereignisse reagieren. Abonnenten verarbeiten Ereignisse asynchron, d. h., Publisher warten nicht auf den Abschluss der Abonnenten. Bei der ereignisgesteuerten Verarbeitung werden Obergrenzen berücksichtigt, indem Arbeit auf separate Ausführungskontexte verteilt wird, statt Obergrenzen in massiven synchronen Transaktionen zu nutzen.
- **Ereigniswiedergabe:** ermöglicht Abonnenten die Verarbeitung historischer Ereignisse. Verwenden Sie die Plattformereignis-Wiedergabe-ID, um Ereignisse ab einem bestimmten Punkt erneut wiederzugeben. Externe Abonnenten müssen ihren eigenen Status "Wiedergabe-ID" verwalten. Da die Zustellung mindestens einmal erfolgt, ist die doppelte Verarbeitung möglich – verarbeiten Sie sie in der Abonnentenlogik. Konfigurieren Sie die Ereignisaufbewahrung anhand der Anforderungen an die Abonnentenwiederherstellung: 72 Stunden für Plattformereignisse mit hohem Volumen und 24 Stunden für ältere Standardereignisse genügen für eine schnelle Wiederherstellung. Eine längere Aufbewahrung unterstützt Notfallwiederherstellungsszenarien.

Entwerfen Sie Ereignisse für Stabilität. Ereignisschemas werden zu Verträgen zwischen Produzenten und Verbrauchern. Schemaänderungen erfordern eine Koordination zwischen mehreren Teams und Systemen. Fügen Sie beim Erweitern von Ereignissen neue Felder hinzu, statt vorhandene Felder zu ändern. Versionsereignisse, die explizit auftreten, wenn Änderungen abgebrochen werden, sind unvermeidbar.

| Phase | Aspekt | Kompromisse |
| :---- | :---- | :---- |
| **Lean Optimized (Lean optimiert**): Standardlogik mit Automatisierung ohne Code | Deklarative Automatisierung für Geschäftslogik. Flows, Formelfelder, Validierungsregeln und Genehmigungsprozesse verarbeiten Standardmuster. Die Ausnahmen werden von Menschen bei Ausführungen manuell verarbeitet. | Schnellste Erstellung und Änderung ohne Bereitstellung. Wenn Volumen und Komplexität zunehmen, erreicht die reine Deklarationsautomatisierung die Leistungs- und Wartungsobergrenzen und undokumentierte Logik wird schneller angesammelt, als sie gesteuert werden kann. |
| **Skalierungsoptimiert**: Ausführen komplexer Arbeiten mit hohem Volumen ohne manuellen Aufwand | Programmgesteuerte und ereignisgesteuerte Automatisierung für das, was deklarativ nicht übertragen werden kann. Auslöser-Frameworks, Batchaufträge mit Massensicherheit und warteschlangenfähige Aufträge sowie Plattformereignisse entkoppeln Produzenten von Verbrauchern, die jeweils idempotent und instrumentiert sind. | Verarbeitet asynchrone Arbeiten mit hohem Volumen und mehreren Schritten, die andernfalls Obergrenzen ausschöpfen oder in großem Umfang fehlschlagen würden. Benötigt das Engineering, um es massensicher und idempotent zu erstellen, und die Instrumentierung, um zu verhindern, dass sich bei der asynchronen Ausführung stille Fehler verstecken. |
| **Governance Optimized** (Governance-optimiert): Verlässliche Steuerung der Automatisierung im gesamten Unternehmen | Orchestrierte, gesteuerte Automatisierung. Stabile versionierte Ereignisverträge, kontrollierte Aktivierung der Ausführung und konsistente Automatisierungsstandards, die in einem Unternehmen angewendet werden – alles überprüfbar. | Zuverlässige Autonomie im Unternehmensmaßstab mit nachweisbarer Kontrolle darüber, was ausgeführt wird. Gegen die Koordinierung zur teamübergreifenden Beibehaltung von Ereignisverträgen und die Gewichtung der Unternehmensführung, die die Änderung einer freigegebenen Automatisierung verlangsamt. |

### Vorfallsverwaltung

Vorfälle sind ungeplante Unterbrechungen oder Servicebeeinträchtigungen, die eine Reaktion zur Wiederherstellung normaler Vorgänge erfordern. Ein effektives Vorfallsmanagement erkennt Probleme schnell, leitet sie an qualifizierte Mitarbeiter weiter, löst sie effizient und extrahiert Lerninhalte, um Wiederholungen zu verhindern.

#### Vorfallserkennung und -reaktion

- **Erkennungsgeschwindigkeit:** bestimmt die Dauer der Vorfallauswirkungen. Je schneller Sie Probleme erkennen, desto geringer ist der Schaden, bevor die Antwort beginnt. Zu den Erkennungsmechanismen zählen automatisierte Überwachungsbenachrichtigungen (aus Beobachtungssystemen), Benutzerberichte (Support-Tickets und direkte Eskalation) und externe Überwachung (synthetische Transaktionen und Überprüfung der Betriebszeit von Services außerhalb Ihres Netzwerks).

Priorisieren Sie Vorfälle nach Benutzerauswirkungen und nicht nach technischem Schweregrad. Beispielsweise weist ein API-Fehler, der sich auf interne Batchaufträge auswirkt, eine andere Dringlichkeit auf als Anmeldefehler, die den gesamten Benutzerzugriff verhindern.

Der Schweregrad des Vorfalls bestimmt die Antwortzeit und Eskalationspfade:

| Schweregrad | Beschreibung | Beispiel |
| :---- | :---- | :---- |
| Schweregrad 1 | Vorfälle, die wichtige Geschäftsfunktionen verhindern, alle oder die meisten Benutzer betreffen, Datenverlust verursachen oder Sicherheitsnotfälle darstellen. Vorfälle vom Typ "Schweregrad 1" lösen sofortige Reaktionen aus, einschließlich Benachrichtigungen der Geschäftsleitung, Koordination des Kriegsraums und Reaktionen aller Hände bis zur Lösung. | Vollständiger Anmeldefehler, Erkennung von Datenverletzungen oder Ausfall des Umsatzsystems |
| Schweregrad 2 | Vorfälle, die wichtige Funktionen beeinträchtigen oder erhebliche Benutzerpopulationen betreffen. Vorfälle vom Typ "Schweregrad 2" erfordern eine schnelle Reaktion, rechtfertigen jedoch nicht, Personen aus dem Schlaf zu holen oder alle anderen Arbeiten abzubrechen. | Suchen Sie nach zurückgegebenen Teilergebnissen, Berichten mit Zeitüberschreitung oder Integrationsfehlern mit Übergangslösungen. |
| Schweregrad 3 | Vorfälle, die sich auf eingeschränkte Funktionen oder kleine Benutzergruppen auswirken. Schweregrad-3-Vorfälle erhalten Aufmerksamkeit während der Geschäftszeiten. | Einzelner Benutzer, der Probleme, kosmetische Benutzeroberflächenprobleme oder kleinere Dateninkonsistenzen hat. |

Richten Sie klare Vorgehensweisen für die Reaktion auf Vorfälle ein, einschließlich der Antwortpersonen, der Art und Weise der Eskalation, des einzuhaltenden Kommunikationsrhythmus und der teamübergreifenden Koordinierung. Dokumentieren Sie Vorgehensweisen in Runbooks, die Techniker auf Abruf bei Vorfällen mit hohem Stress befolgen können. Undocumented Tribal Knowledge führt zu Verzögerungen bei der Antwort, während Personen herausfinden, wen sie anrufen und welche Schritte sie ausführen müssen.

#### Bereitschaft und Eskalation

- **Rotation auf Abruf:** verteilt die Betriebslast auf die Teammitglieder, statt einige Helden auszubrennen, die auf jeden Vorfall reagieren. Rotationen im Bereitschaftsdienst halten die Anforderungen an die Abdeckung (immer jemand verfügbar), die Gleichberechtigung (alle tragen die Last mit) und die Nachhaltigkeit (die Menschen benötigen Erholungszeit nach intensiven Vorfällen) in Einklang.

Strukturieren Sie die Rotationen auf Abruf mit klaren Übergaben und dokumentierten Verantwortlichkeiten. Primärer Bereitschaftsdienst verarbeitet die anfängliche Reaktion, sekundärer Bereitschaftsdienst bietet Eskalation, wenn primärer Bereitschaftsdienst Unterstützung benötigt, oder übernimmt, wenn primärer Bereitschaftsdienst nicht verfügbar ist. Schichten auf Abruf sollten die richtige Größe haben. Beginnen Sie beispielsweise mit einer Woche und überschreiten Sie nicht mehr als zwei Wochen. Kürzere Schichten führen zu einem ständigen Kontextwechsel, während längere Schichten das Burnout-Risiko erhöhen. Planen Sie Rotationen, um persönliche Verpflichtungen im Voraus zu planen.

- **Eskalationspfade:** definieren, wann und wie zusätzliche Ressourcen einbezogen werden sollen. Klare Eskalationskriterien verhindern zwei Fehlermodi: vorzeitige Eskalation, bei der leitende Ingenieure Zeit mit Problemen verschwenden, die Juniors bewältigen können, und verzögerte Eskalation, bei der Juniors mit Problemen kämpfen, die über ihre Erfahrung hinausgehen, während die fachkundige Unterstützung untätig bleibt. Eskalationskriterien lassen sich in der Regel in drei Kategorien einteilen: zeitbasierte Auslöser, beispielsweise 30 Minuten ohne Fortschritt, Komplexitätsauslöser, beispielsweise ein Problem, das derzeit keine Fachkenntnisse erfordert, und Schweregradauslöser, beispielsweise Vorfälle vom Typ "Schweregrad 1, die immer zur Führungskraft eskalieren.

Stellen Sie Technikern auf Abruf den erforderlichen Zugriff, Tools und Informationen bereit. Der Bereitschaftsstatus ohne Produktionszugriff führt zu Frustration und verlängert die Vorfallsdauer, während Personen auf Zugriff warten. Zu den Toolkits für den Bereitschaftsdienst gehören Anmeldeinformationen für Produktionszugriff, Runbook-Zugriff, Überwachung von Dashboard-Links, Eskalationskontakte, Supportverfahren für Lieferanten und Kommunikationsvorlagen.

Vergüten Sie den Bereitschaftsdienst fair. Bei der Bereitschaftsarbeit wird die persönliche Zeit unterbrochen und Stress entsteht. Zu den Vergütungsansätzen zählen zusätzliche Vergütungen, Urlaubszeiten anstelle von oder Rotationsgutschriften, die andere Aufgaben reduzieren. Ohne faire Vergütung schaffen Rotationen auf Abruf Groll und Qualitätsingenieure verlassen Organisationen, die Work-Life-Balance respektieren.

#### Überprüfungen nach einem Vorfall

- **Schuldlose Obduktionen:** Extrahieren Sie maximale Lerninhalte aus Vorfällen, ohne Angst zu erzeugen und ehrliche Diskussionen zu verhindern. Die Kultur der Schuldlosen erkennt an, dass Menschen in komplexen Systemen Fehler machen, und konzentriert sich auf Systemverbesserungen, die künftige Vorfälle verhindern, statt Einzelpersonen für vergangene Vorfälle zu bestrafen.

Führen Sie Postmortems für alle Vorfälle vom Typ "Schweregrad 1" und "Schweregrad 2" sowie für Vorfälle durch, bei denen neue Muster oder systemische Probleme auftreten. Postmortem Timing ist wichtig: Bei einer zu frühen Überprüfung besteht das Risiko unvollständiger Informationen, bei einer zu späten Überprüfung besteht das Risiko, dass Erinnerungen verblassen. Planen Sie Postmortems innerhalb eines angemessenen Zeitfensters (24–48 Stunden) nach der Vorfallsbehebung, damit Zeit für die Datenerfassung bleibt, während die Details aktuell bleiben.

Dokument-Postmortems im konsistenten Format, die Folgendes erfassen:

- **Zeitachse:** Chronologische Abfolge der Ereignisse von der ersten Erkennung bis zur Auflösung. Fügen Sie Zeitstempel, ausgeführte Aktionen, beobachtete Ergebnisse und getroffene Entscheidungen hinzu. Die Zeitachsenrekonstruktion zeigt die Effektivität der Antwort und identifiziert Verzögerungen.
- **Ursache:** Die zugrunde liegende Systemschwäche, die das Auftreten von Vorfällen zuließ. Wechseln Sie über die nahegelegene Ursache (den unmittelbaren Auslöser) zur systemischen Ursache (der Entwurfs- oder Prozesslücke, die den Auslöser folgenlos machte). "Bereitgestellter fehlerhafter Code" ist die unmittelbare Ursache. "In der Bereitstellungs-Pipeline fehlt es an automatisierten Tests, die diese Fehlerklasse erfassen" ist die systemische Ursache.
- **Auswirkungen:** Benutzerauswirkungsdauer, Anzahl der betroffenen Benutzer, Umsatzauswirkungen, Bedenken hinsichtlich der Datenintegrität und Ansehensschäden. Quantifizierte Auswirkungen leiten die Priorisierung der Präventionsarbeit an – das Verhindern von Vorfällen mit Auswirkungen in Höhe von 100 000 EUR verdient mehr Investitionen als das Verhindern von Auswirkungen in Höhe von 10.000 EUR.
- **Prävention:** Bestimmte Aktionselemente, die Wiederholungen verhindern. Wirksame Präventionselemente sind konkret und umfassen Aktion, Empfänger und geplante Fertigstellung. Fügen Sie beispielsweise der CI-Pipeline den Integrationsrauchtest hinzu, Inhaber: Jane, und vervollständigt durch: Nächster Sprint. Vage Präventionselemente wie "Test verbessern" werden ignoriert, da niemand weiß, welche Maßnahmen ergriffen werden sollen.
- **Erkennungsverbesserung:** Wie Sie ähnliche Vorfälle schneller erkennen können. Über Benutzerberichte erkannte Vorfälle weisen auf Überwachungslücken hin. Zu den Verbesserungselementen gehören möglicherweise neue Benachrichtigungen, eine bessere Instrumentierung oder eine synthetische Überwachung für wichtige Pfade.

Teilen Sie die Ergebnisse der Obduktion allgemein. Organisationales Lernen erfordert die Freigabe über das unmittelbare Team hinaus. Bei Postmortems wurde unternehmensweit Knowledge über das Systemverhalten, allgemeine Fehlermuster und effektive Antwortverfahren bereitgestellt. Öffentliche Postmortems (die extern veröffentlicht werden) zeigen Transparenz und helfen Kunden, das Servicequalitätsengagement zu verstehen.

| Phase | Aspekt | Kompromisse |
| :---- | :---- | :---- |
| **Lean Optimized** (Lean optimiert): Lösen Sie Vorfälle durch klare Inhaberschaft. | Eine Person ist Inhaber der Vorfallsantwort und arbeitet in Runbooks für die wichtigsten Fehlermodi. Die Erkennung erfolgt alarmiert und benutzergesteuert, die Eskalation erfolgt über die Plattformunterstützung. | Geringster operativer Aufwand, keine Rotation des Personals. Die Wiederherstellung hängt von der Verfügbarkeit und Knowledge einer Person ab, wodurch ein einzelner Fehlerpunkt entsteht. |
| **Skalierungsoptimiert**: Reagieren Sie vorhersehbar, unabhängig davon, wer anruft. | Eine gemeinsame Bereitschaftsrotation mit definierten Schweregradstufen, Antwortzeitzielen pro Stufe, dokumentierten Eskalationsauslösern sowie im Voraus bereitgestelltem Zugriff auf den Anruf und Tooling. | Prognostizierbare Reaktion, die mit Eskalationsmechanismen von jeder Einzelperson entkoppelt ist. Verlangt die personelle Ausstattung, um Rotation und Disziplin aufrechtzuerhalten, um Runbooks und den Zugriff auf den aktuellen Stand zu halten. |
| **Governance Optimized** (Governance-optimiert): Erreichen Sie zugesagte Rückforderungsziele und üben Sie sie aus. | Die Wiederherstellung wird anhand von Objekten vom Typ "Commited Recovery Time" (Zeitüberschreitung für die eingegangene Wiederherstellung), der protokollierten und überprüfbaren Vorfallsbearbeitung und Kommunikation, der koordinierten Reaktion in einem Unternehmen und der in das Verfahren integrierten behördlichen oder vertraglichen Benachrichtigung gemessen. | Nachweisbare Rückforderung im Vergleich zu den Verpflichtungen und Verpflichtungen, die im Rahmen der Prüfung erfüllt wurden. Gegen den Koordinierungsaufwand der unternehmensweiten Reaktion und die Prozessgewichtung, die die formale Vorfallsverwaltung jedem Ereignis hinzufügt. |

### Kontinuierliche Verbesserung

Operational Excellence ist eine kontinuierliche Praxis, die kontinuierliche Investitionen in Messung, Lernen und Verbesserung erfordert. Teams, die Vorgänge als einmalige Einrichtung behandeln, werden im Laufe der Zeit schlechter, da Systeme komplexer werden und betriebliches Knowledge verbreitet wird. Teams, die die operativen Funktionen zur kontinuierlichen Verbesserung nutzen und so einen höheren Wert mit nachhaltigen Bemühungen bieten.

#### Operative Kennzahlen und DORA

 DORA-Kennzahlen aus dem DevOps Research and Assessment-Programm (DORA), die auf dem State of AI-Assisted Software Development Report 2025 basieren, bieten forschungsvalidierte Maßeinheiten für die Softwarebereitstellung und die betriebliche Leistung. Teams mit starker Zustellungsleistung weisen in den folgenden fünf wichtigen Kennzahlen messbar bessere Ergebnisse auf:

DORA organisiert diese fünf Kennzahlen in zwei Faktoren: Durchsatz und Instabilität. **Der Durchsatz** besteht aus der Vorlaufzeit für Änderungen, der Bereitstellungshäufigkeit und der fehlgeschlagenen Bereitstellungswiederherstellungszeit. **Die Instabilität** hat die Kennzahlen für die verbleibende Änderungsfehlerrate und die Überarbeitungsrate – sie misst, wie gut diese Bereitstellungen funktionieren.

- **Bereitstellungshäufigkeit:** misst, wie oft Sie die Freigabe in die Produktion vornehmen. Die Teams, die sich am schnellsten entwickeln, stellen sie nach Bedarf bereit – oft mehrmals pro Tag. Die häufige Bereitstellung ermöglicht schnelles Feedback, reduziert das Bereitstellungsrisiko durch kleinere Änderungen und korreliert mit einer schnelleren Funktionsbereitstellung. Eine niedrige Bereitstellungshäufigkeit deutet auf Bereitstellungsprobleme hin, die von Teams vermieden werden, wodurch ein Teufelskreis entsteht, in dem eine seltene Bereitstellung jede Bereitstellung riskanter macht.
- **Vorlaufzeit für Änderungen:** misst die Zeit vom Code-Commit bis zur Produktionsbereitstellung. Die Vorlaufzeit unter einem Tag ist ein starkes Signal für eine leistungsstarke Zustellung und die Vorlaufzeit unter einer Stunde deutet auf eine außergewöhnliche Zustellungsfähigkeit hin. Kurze Vorlaufzeiten ermöglichen eine schnelle Reaktion auf Benutzeranforderungen, Wettbewerbsbedrohungen und Sicherheitslücken. Lange Vorlaufzeiten deuten auf übermäßigen Prozessaufwand, unzureichende Automatisierung oder organisatorische Funktionsstörungen hin.
- **Fehlerrate ändern:** misst den Prozentsatz der Bereitstellungen, die Produktionsvorfälle verursachen, die behoben werden müssen. Die zuverlässigsten Teams halten diese Rate konstant niedrig – ein kleiner Bruchteil aller Bereitstellungen. Eine hohe Änderungsfehlerrate deutet auf unzureichende Tests, unzureichende Bereitstellungsvalidierung oder überstürzte Änderungen ohne ordnungsgemäße Qualitätsprüfungen hin.
- **Fehlerhafte Bereitstellungswiederherstellungszeit (FDRT):** misst, wie schnell Sie sich von einer fehlgeschlagenen Bereitstellung erholen, die ein sofortiges Eingreifen erfordert. Die Erholung unter einer Stunde ist ein starkes Signal für die Lieferreife. Kurze Wiederherstellungszeiten deuten auf eine ausgereifte Reaktion auf Vorfälle, effektive Rollback-Funktionen und bewährte Runbooks hin. Lange Wiederherstellungszeiten deuten auf eine unzureichende Bereitstellungsvalidierung, fehlende automatisierte Wiederherstellung oder unklare Inhaberschaft von Produktionsvorfällen hin.
- **Überarbeitungsrate der Bereitstellung:** misst, wie oft ungeplante Bereitstellungen aufgrund eines Produktionsvorfalls erfolgen. Eine niedrige Überarbeitungsrate deutet auf stabile, gut getestete Versionen hin, bei denen keine nachgelagerten Korrekturarbeiten anfallen. Eine hohe Überarbeitungsrate deutet darauf hin, dass Produktionsvorfälle routinemäßig Notfallbereitstellungen verursachen, Lücken in Vorserientests, Versionsvalidierungen oder Änderungsverwaltungspraktiken signalisieren.

Messen Sie DORA-Kennzahlen kontinuierlich und mit der Zeit. Verbesserungskurven sind wichtiger als absolute Werte. Ein Team, das sich von monatlichen auf wöchentliche Bereitstellungen verbessert und gleichzeitig die Qualität beibehält, zeigt Fortschritte. Verfolgen Sie Kennzahlen in operativen Dashboards, die für die gesamte Organisation sichtbar sind, und schaffen Sie so Transparenz über die operative Leistung und den Fortschritt im Hinblick auf Verbesserungsziele.

#### Retrospektiven und Rezensionen

- **Sprint-Retrospektiven:** Extrahieren Sie Lerninhalte aus aktuellen Arbeiten, einschließlich betrieblicher Vorfälle, Bereitstellungsherausforderungen, Prozessreibung und Teamdynamik. Retrospektiven sollten regelmäßig (jeden Sprint oder monatlich) stattfinden und einen Rhythmus für kontinuierliche Reflexion schaffen, statt auf Krisen zu warten.

Führen Sie Retrospektiven mit strukturierten Formaten aus, die die Teilnahme und handlungsrelevante Ergebnisse fördern. Zu den gängigen Formaten zählen:

- Start/Stopp/Weiter – was sollen wir tun, aufhören, weitermachen?
- Mad/Sad/Glad - emotionale Reflexion der letzten Erfahrungen
- Zeitachse – Rekonstruieren von Sprintereignissen und Identifizieren von Mustern).

Wandeln Sie nachträgliche Statistiken in konkrete Aktionselemente mit Inhabern und Abschlussdaten um. Retrospektiven, die lange Diskussionen, aber keine Maßnahmen generieren, verschwenden Zeit und schüren Zynismus. Effektive Retrospektiven führen zu 2-3 handlungsrelevanten Verbesserungen pro Sitzung. Verfolgen Sie den Abschluss von Aktionselementen in Retrospektiven, in denen Teams für die Weiterverfolgung verantwortlich sind. Achten Sie darauf, Moderatoren zu rotieren, um zu verhindern, dass eine einzelne Person die Diskussion dominiert.

- **Betriebsüberprüfungen:** Bewerten Sie die aggregierte betriebliche Integrität durch vierteljährliche oder monatliche Geschäftsüberprüfungen. Betriebsprüfungen untersuchen Trenddaten, vergleichen sie mit Zielen, identifizieren Sie Verbesserungs-Opportunities und teilen Sie Verbesserungsinvestitionen zu. Diese Überprüfungen beziehen auch die Führungsrolle ein und sichern Ressourcen für operative Verbesserungen, die mit der Funktionsentwicklung konkurrieren.

Schließen Sie betriebliche Kennzahlen in Überprüfungen ein:

- **Verfügbarkeit:** Tatsächliches im Vergleich zum Ziel, nach Benutzer-Journey und insgesamt
- **Leistung:** Latenztrends nach Perzentil und kritischen Flows
- **Vorfälle:** Anzahl nach Schweregrad, mittlere Erkennungszeit, mittlere Lösungszeit
- **Bereitstellungsintegrität:** Häufigkeit, Erfolgsrate, Rollback-Häufigkeit
- **Betriebslast:** Bereitschaftsseiten, manuelle Interventionen, Arbeitszeiten

Überprüfungen schaffen Rechenschaft für operative Spitzenleistungen, statt Vorgänge als unsichtbare Hintergrundarbeit zu behandeln, die nur in Krisenzeiten Aufmerksamkeit erhält. Regelmäßige operative Überprüfungen signalisieren das Engagement der Organisation für nachhaltige Abläufe.

#### Technische Überprüfungen

Rückblicke blicken auf die aktuelle Arbeit zurück und operative Überprüfungen berichten über die aggregierte Integrität der Führungsebene. Engineering-Überprüfungen sind der wiederkehrende Rhythmus, in dem das Team Betriebssignale in Bereitstellungsentscheidungen umwandelt. Sie sitzen dazwischen und verbinden die Dashboards, Vorfallstrends und Fehlerbudgets, die das System erstellt, mit den Versionsplänen und Rückstandsprioritäten, zu denen sich das Team verpflichtet. Wenn Sie diese Überprüfung ausführen, bleibt die betriebliche Integrität den Personen, die die Arbeit ausführen, vorbehalten, sodass sie ein integrierter Teil der Planung ist und nicht ein Nachgedanke.

- **Versionsplanung:** Behandeln Sie die Betriebsbereitschaft als erstklassige Eingabe zusammen mit dem Funktionsumfang, Sequenzänderungen zum Einschränken des Explosionsradius und Halten von Versionen, wenn das Fehlerbudget zur Neige geht. Auf diese Weise werden Bereitstellungsdisziplin und Geschäftsprioritäten bewusst und nicht unter Termindruck in Einklang gebracht.
- **Rückstands-Triage:** Platzieren Sie die operative Arbeit (z. B. Elemente der Vorfallsaktion, Präventionsaufgaben, technische Schulden, Überwachungslücken) im selben Rückstand wie die Funktionsarbeit, damit sie um Kapazität konkurriert. Die regelmäßige Triage weist Inhaber und Priorität zu und schließt so die Schleife zwischen Obduktionen und übernommener Arbeit.

#### Überprüfungen der Betriebsbereitschaft

- Anhand von **Überprüfungen der Betriebsbereitschaft** wird bewertet, ob neue Funktionen oder Systeme die betrieblichen Anforderungen erfüllen, bevor die Produktion gestartet wird. OPRs verhindern Betriebskatastrophen, indem sie während der Entwicklung Betriebslücken schließen, wenn Korrekturen billiger sind als die Nachbereitung.

Führen Sie ORRs durch, bevor Sie neue Lösungen, wichtige Funktionen oder architektonische Änderungen mit betrieblichen Auswirkungen in die Produktion aufnehmen. ORR-Zeiteinteilung ist wichtig – zu früh und die Implementierung bleibt unvollständig, zu spät und betriebliche Bedenken wirken sich wie Bereitstellungsblocker aus, die dazu führen, dass Korrekturen übersprungen werden.

Im Folgenden finden Sie Bedenken und Fragen, die Sie bei der Durchführung einer OP beachten sollten:

- **Überwachung und Warnung:** Sind ausreichende Kennzahlen instrumentiert? Gibt es Warnungen für Fehlerszenarien? Sind Dashboards konfiguriert, die den Gesundheitsstatus anzeigen?
- **Dokumentation:** Sind Runbooks für allgemeine Vorgänge vorhanden? Ist die Architektur dokumentiert, sodass Mitarbeiter das System verstehen können? Sind die Eskalationsverfahren klar?
- **Bereitstellung und Rollback:** Kann die Bereitstellung zuverlässig ausgeführt werden? Ist ein Rollback-Verfahren vorhanden? Wurde die Bereitstellung in Staging validiert?
- **Leistung und Skalierbarkeit:** Wurden Leistungsziele unter realistischer Last validiert? Gibt es Raum für Wachstum? Gibt es Obergrenzenrisiken?
- **Sicherheit und Compliance:** Wurden Sicherheitsüberprüfungen abgeschlossen? Sind die Prüfungsanforderungen erfüllt? Entspricht die Zugriffssteuerung den Anforderungen?
- **Abhängigkeiten:** Werden externe Abhängigkeiten identifiziert? Verfügen Integrationspartner über SLAs? Gibt es ein Ausweichverhalten für Abhängigkeitsfehler?

Gate-Produktionsstart nach Abschluss der ORR. Teams nehmen betriebliche Belange ernst, wenn sie zu Bereitstellungsanforderungen werden und nicht zu Best-Feeling-Nette-zu-Haben. ORR-Gate verhindern die Anhäufung von Betriebsschulden, was zukünftige betriebliche Spitzenleistungen zunehmend erschwert.

#### Feedbackschleifen und Lernkultur

Lernorganisationen erfassen systematisch die betriebliche Erfahrung und wandeln sie in verbesserte Vorgehensweisen um. Die Lernkultur hängt ab von: Psychologische Sicherheit, damit Menschen Probleme ohne Angst melden können, Messwerte, damit Daten Muster aufdecken können, und Engagement, sodass die Führung Zeit für Verbesserungen zuweist.

- **Psychologische Sicherheit:** ermöglicht ehrliche Diskussionen über Probleme, Fehler und Beinahe-Unfälle ohne Angst vor Bestrafung. Teams ohne psychologische Sicherheit blenden Probleme aus, bis sie katastrophal werden, was ein frühzeitiges Eingreifen verhindert. Schaffen Sie psychologische Sicherheit durch tadellose Obduktionen, feiern Sie die Problemerkennung und die Anfälligkeit von Führungsmodellen, indem Sie ihre eigenen Fehler besprechen.
- **Messung:** macht den Betriebszustand sichtbar. Operative Kennzahlen, Vorfallstrends, DORA-Indikatoren und Benutzerzufriedenheitsbewertungen geben Aufschluss darüber, wie Vorgänge tatsächlich im Vergleich zur gewünschten Leistung abschneiden. Die Messung ermöglicht die objektive Priorisierung von Verbesserungsarbeiten anhand der Auswirkungen und nicht anhand der lautesten Beschwerden oder der neuesten Vorfälle.
- **Verbesserungszeit:** erkennt an, dass operative Spitzenleistungen Investitionen erfordern. Teams, die 100 % der Kapazität für Funktionen ausgeben, haben keine Zeit für betriebliche Verbesserungen, was zu technischen und betrieblichen Schulden führt, die schließlich zu Krisenreaktionen führen. Reservieren Sie bewusst Engineering-Kapazitäten für betriebliche Verbesserungen, Reduzierung technischer Schulden, Werkzeugbau und Automatisierungsinvestitionen. Diese Disziplin verhindert eine langfristige Verschlechterung und ermöglicht gleichzeitig eine nachhaltige Funktionsgeschwindigkeit.

Erstellen Sie Feedbackschleifen, die die betriebliche Erfahrung mit Designentscheidungen verbinden. Wenn bei Vorfällen architektonische Schwächen festgestellt werden, sollten Sie architektonische Verbesserungen priorisieren, um ähnliche Vorfälle zu verhindern. Wenn bei der Überwachung Leistungseinbußen festgestellt werden, priorisieren Sie Optimierungsarbeiten. Wenn bei Bereitstellungsfehlern Testlücken festgestellt werden, priorisieren Sie Verbesserungen der Testabdeckung. Feedbackschleifen schaffen positive Zyklen, in denen sich die Vorgänge kontinuierlich verbessern, statt sich allmählich zu verschlechtern.

| Phase | Aspekt | Kompromisse |
| :---- | :---- | :---- |
| **Lean Optimized (Lean optimiert):** Verbessern Sie die direkte Betriebserfahrung. | Informelle Überprüfung. Retrospektiven nach Vorfällen und Versionen, als Rückstand verfolgte Verbesserungen, anhand nativer Signale beurteilter Betriebszustand und direkte Beobachtung. | Geringster Overhead, Lernen erfolgt in der Nähe der Arbeit. Die Verbesserung ist reaktiv und ungleichmäßig, hängt davon ab, wer sich an was erinnert, und die Verschlechterung ist unsichtbar, bis sie als Vorfall angezeigt wird. |
| **Skala optimiert –** Verbessern Sie die gemessenen Trends. | Gemessene Verbesserung. DORA- und operative Kennzahlen, die sich im Laufe der Zeit entwickelt haben, geplante operative Überprüfungen im Vergleich zu Zielen und ein ORR-Gate für neue Starts. | Zielpriorisierung anhand von Trenddaten und operativen Lücken, die vor dem Start erkannt wurden. Benötigt die Instrumentierung zum Berechnen der Kennzahlen und die Standzeit für die Überprüfung und Reaktion darauf. |
| **Governance Optimized (Governance-optimiert):** Verbessern Sie Ihre Unternehmensführung auf einen engagierten Standard. | Gesteuerte Verbesserung. Operative Kennzahlen, die der Führungsebene im Hinblick auf zugesagte Ziele, eine geschützte Kapazitätszuteilung für operative Arbeit und unternehmensweit einheitlich angewendete Verbesserungsstandards gemeldet werden. | Eine nachhaltige und verantwortungsvolle Verbesserung erfordert kontinuierliche Investitionen und Engagement. |

## Zusammenfassungs-Checkliste

Operational Excellence erfordert die Entwicklung von Lösungen für die Beobachtbarkeit, die Bereitstellung über automatisierte Pipelines, die effektive Reaktion auf Vorfälle und das kontinuierliche Lernen aus der betrieblichen Erfahrung. Lesen Sie diese Checkliste, um Ihre betriebliche Reife zu bewerten:

**Beobachtbarkeit und Überwachung**

- Die Lösung umfasst eine umfassende Protokollierung zur Erfassung von Korrelations-IDs für die verteilte Verfolgung.
- Ereignisüberwachung aktiviert und Export von Ereignisprotokolldateien auf eine externe Plattform zur Aufbewahrung über native Grenzen hinaus
- Proactive Monitoring mit auf die Organisationsbasis abgestimmten Schwellenwerten konfiguriert
- Skalierungscenter-Grundlagen, die nach jeder Version erstellt und überprüft wurden
- Setup-Aktivierungsprotokoll-Exporte zur Aufbewahrung über 180 Tage
- Feld-Aktivierungsprotokoll für Felder mit sensiblen und regulierten Daten aktiviert ]
- Scans der Datenerkennung identifizieren und kategorisieren sensible Daten in Feldern, wobei Erkenntnisse die Konformitätsklassifizierung und -behebung vorantreiben
- Integritätsprüfung wird vierteljährlich anhand der Sicherheitsgrundlage überprüft, wobei die Ergebnisse nach Risikopriorität korrigiert werden
- Wichtige Benutzerprozesse mit Meilensteinmarkierungen und Erfolgsratenüberwachung
- Die Integrationsüberwachung verfolgt die bidirektionale Integrität für alle externen Abhängigkeiten
- Service Level Objectives (Servicestufenziele), die für Verfügbarkeit, Latenz, Erfolgsrate und Durchsatz definiert sind
- Warnungsarchitektur umfasst Schweregrad, handlungsrelevanten Kontext und klare Eskalation

**DevOps-Praxis**

- Alle Metadatenversionen werden gesteuert und ermöglichen reproduzierbare Builds aus der Quelle
- Testorganisationen oder Entwickler-Sandbox-Instanzen unterstützen die isolierte Entwicklung
- Konfigurationsänderungen folgen demselben Überprüfungsprozess wie Codeänderungen
- Konfigurationsdrifterkennung wird vierteljährlich mit dokumentierter Korrektur ausgeführt
- Die Sandbox-Strategie umfasst Entwickler-, Integrations-, Staging- und Schulungsumgebungen
- Sandbox-Aktualisierung und automatisiertes Laden von Daten
- CI-Pipeline validiert jeden Commit mit automatisierten Tests
- Geschützte Hauptverzweigung erfordert CI-Erfolg vor dem Zusammenführen
- CD-Pipeline wird in Umgebungen mit progressiver Validierung bereitgestellt
- Bereitstellungsvalidierung wird vor der Produktionsbereitstellung ausgeführt
- Die Bereitstellungsüberwachung verfolgt wichtige Kennzahlen während und nach Bereitstellungen
- Verfahren, Validierung und Rollback von Bereitstellungs-Laufbüchern für Dokumente
- Testpyramide umfasst Einheitentests, Integrationstests und durchgängige Tests
- Automatisierte Testausführung in der CI-Pipeline
- Codeüberprüfung erfordert zwei Genehmigungen mit expliziten Überprüfungskriterien
- Klein gehaltene Pull-Anforderungen (200-400 Zeilen) für eine gründliche Überprüfung

**Automatisierung und Effizienz**

- Gegebenenfalls verwendete deklarative Automatisierung (Flow, Formel, Validierung, Genehmigungen)
- Modular gestaltete Flows mit wiederverwendbaren Subflows
- Das Auslöser-Framework bietet konsistente Struktur für die Apex-Automatisierung
- Batchaufträge implementieren Idempotenz und umfassende Protokollierung
- Geplante Aufträge werden in Zeiten mit geringem Datenverkehr und Überwachung ausgeführt
- Plattformereignisse ermöglichen ereignisgesteuerte Architektur für asynchrone Verarbeitung
- Ereignisschemas, die auf Stabilität mit Versionsstrategie ausgelegt sind
- Die Sichtbarkeit der Automatisierungsvorgänge umfasst Protokollierung, Überwachung und Warnung

**Vorfallsverwaltung**

- Automatisierte Überwachung bietet primäre Vorfallserkennung
- Schweregrad des Vorfalls definiert mit klaren Anforderungen an den Antwortzeitpunkt
- In Runbooks dokumentierte Vorfallsreaktionsverfahren
- Rotation auf Abruf verteilt die Betriebslast gerecht auf das Team
- Klare Eskalationspfade mit zeitbasierten und komplexitätsbasierten Auslösern
- Bereitschaftsingenieure verfügen über den erforderlichen Zugriff, Tools und Informationen
- Angemessene Vergütung für Bereitschaftsdienst
- Schuldlose Obduktionen für alle Vorfälle vom Typ "Schweregrad 1 und 2"
- Postmortems dokumentieren Zeitachse, Ursache, Auswirkung, Erkennungsverbesserung und spezifische Präventionsmaßnahmen
- Postmortem-Befunde für organisatorisches Lernen allgemein zugänglich

**Kontinuierliche Verbesserung**

- DORA-Kennzahlen werden kontinuierlich verfolgt (Bereitstellungshäufigkeit, Vorlaufzeit, Änderungsfehlerrate, Wiederherstellungszeit, Nachbearbeitungsrate)
- Sprint-Retrospektiven erfolgen regelmäßig mit strukturiertem Format und handlungsrelevanten Ergebnissen
- Operationelle Überprüfungen bewerten den aggregierten Gesundheitszustand vierteljährlich oder monatlich
- Einführung neuer Funktionen durch Überprüfungen der Betriebsbereitschaft
- Psychologische Sicherheit ermöglicht ehrliche Diskussionen über Probleme und Fehler
- Engineering-Kapazität bewusst für betriebliche Verbesserungen reserviert
- Feedbackschleifen verbinden die Betriebserfahrung mit Designverbesserungen
- Operational Excellence wird als Verantwortung für alle betrachtet, nicht nur für das Betriebsteam


<p align="center"><a href="https://docs.google.com/forms/d/e/1FAIpQLScacjCLn1mSuhkcjsaqqhDZv36Dw1R-LD8QV1k-i5s5mSjeXQ/viewform">Teilen Sie uns Ihr Feedback zum Well-Architected Framework mit.</a></p>
