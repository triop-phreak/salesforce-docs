---
schema_version: "1"
llms_txt: https://docs.salesforce.com/architect/llms.txt
id: fd432a3becbcf8a141ea012d58a5a6b15e31f72300b1d8000d0b575903eb759c
title: Datenschutzmuster
collection: architect
version: next
locale: de-de
portal_url: https://docs.salesforce.com/architect/next/de-de/well-architected/guides/trust-data-protection-patterns.md
canonical_url: https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust-data-protection-patterns.html
source_site: staging.architect.salesforce.com
content_type: documentation
content_hash: 6eaf99ac16c29ff9cb1efe3c07394236752493a71b846c74a611d75188f2d00a
products:
  - Gut strukturiertes Framework
  - Architect Site Content Repo
---
# Datenschutzmuster

<br>

Weitere Informationen zu Well-Architected [Trust](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust.html) → [Datenschutz und Privatsphäre](https://staging.architect.salesforce.com/docs/architect/de-de/well-architected/guide/trust.html#data-protection-and-privacy)

## Datenklassifizierung

**Muster**

| Wohin schauen | Wie gut aussieht |
| --- | --- |
| Datenklassifizierungsschema | ✅ Klassifizierungsschema dokumentiert mit Ebenen (Öffentlich, Intern, Vertraulich, Eingeschränkt)<br>✅ Geschäftsbeispiele für jede Klassifizierungsebene<br>✅ Klassifizierungsschema, das an behördlichen Verpflichtungen (HIPAA, PCI DSS, DSGVO) ausgerichtet ist<br>✅ Datenmodellierer, die während des Designs für die einheitliche Anwendung der Klassifizierung geschult wurden<br>✅ Neue Felder, die als Teil des Datenmodellierungsprozesses klassifiziert werden, nicht rückwirkend |
| Feldebenenklassifizierung | ✅ Klassifizierung wird auf Feldebene angewendet, nicht nur auf Objektebene<br>✅ Felder in einem einzelnen Objekt können unterschiedliche Klassifizierungen aufweisen<br>✅ Feldebenensicherheit spiegelt Klassifizierungsunterschiede wider<br>✅ Nicht klassifizierte Daten werden standardmäßig auf die höchste geeignete Schutzebene festgelegt<br>✅ Klassifizierung steuert Schutzsteuerungen (Verschlüsselung, Zugriff, Aufbewahrung) |
| Benutzerdefinierte Objekte und Felder | ✅ Alle benutzerdefinierten Objekte verfügen über eine dokumentierte Datenklassifizierung<br>✅ Als vertraulich oder eingeschränkt klassifizierte sensible Felder (Gehalt, SSN, PHI, Zahlungsdaten)<br>✅ Öffentliche Felder (Firmenname, Website), die als "Öffentlich" dokumentiert sind<br>✅ In Feldbeschreibungen erfasste Klassifizierungsmetadaten<br>✅ Klassifizierung während Codeüberprüfungen und ARB überprüft |
| Standardobjekte | ✅ Standardobjektfelder werden anhand des Klassifizierungsschemas ausgewertet<br>Shield Platform Encryption für eingeschränkte Standardfelder aktiviert<br>✅ Auf vertrauliche Standardfelder angewendete Feldebenensicherheit<br>✅ Berichte und Listenansichten gefiltert, um die Offenlegung vertraulicher Standardfelder zu verhindern |
| Integrationsdaten | ✅ Daten, die durch Integrationen fließen, die vor der Implementierung klassifiziert wurden<br>✅ Externe Systemdatenvertraulichkeit ausgewertet und dokumentiert<br>✅ Integrationsendpunkte, die eingeschränkte Daten verarbeiten, verwenden zertifikatsbasierte Authentifizierung<br>✅ Datenklassifizierung über Systemgrenzen hinweg beibehalten |
| Compliance-Zuordnung | ✅ HIPAA-PHI-Felder identifiziert und mit "Eingeschränkt" markiert<br>✅ PCI-Karteninhaberdaten werden nach Möglichkeit in Salesforce vermieden – zur Reduzierung des Umfangs über das Zahlungs-Gateway tokenisiert. Verwenden Sie dort, wo sie gespeichert werden müssen, "Verschlüsselte benutzerdefinierte Felder" unter PCI DSS-Steuerelementen.<br>✅ Identifizierte personenbezogene Daten der DSGVO, die Datenschutzkontrollen unterliegen<br>✅ SOX-Finanzdaten klassifiziert und unterliegen der Aufgabentrennung |

**Antimuster**

| Wohin schauen | Wie schlecht sieht |
| --- | --- |
| Einheitlicher Schutz | ⚠️ Gleicher Schutz für alle Felder unabhängig von der Empfindlichkeit<br>⚠️ Daten mit niedrigem Wert sind überschützt (Verschwendung von Ressourcen), während Daten mit hohem Wert unterschützt sind<br>⚠️ Öffentliche Unternehmensinformationen werden genauso behandelt wie PHI- oder Zahlungskartendaten<br>⚠️ Jedes verschlüsselte Feld ohne Klassifizierungsberechtigung |
| Rückwirkende Klassifizierung | ⚠️ Nach Bereitstellung in der Produktion klassifizierte Daten<br>⚠️ Sensible Daten, die durch Compliance-Prüfungen und nicht durch Designüberprüfungen ermittelt wurden<br>⚠️ Nur nach Sicherheitsvorfällen klassifizierte Daten<br>⚠️ "Wir werden die Klassifizierung später herausfinden" ist der Standard während der Entwicklung |
| Nur Klassifizierung auf Objektebene | ⚠️ Ganze Objekte, die einheitlich klassifiziert werden, wenn Felder unterschiedliche Empfindlichkeit aufweisen<br>⚠️ Zugriff auf Objektebene ohne Feldebenensicherheit für sensible Felder<br>⚠️ Alle Felder in Account- oder Kontaktobjekten weisen dieselbe Klassifizierung auf.<br>⚠️ Objektberechtigungen, die als einzige Zugriffssteuerung für Objekte mit gemischter Sensitivität verwendet werden |
| Tribal Knowledge | ⚠️ Klassifizierung undokumentiert, nur in Knowledge wichtiger Personen vorhanden<br>⚠️ Entwickler vertrauten darauf, "nur zu wissen", welche Felder vertraulich sind<br>⚠️ Kein schriftliches Klassifizierungsschema, auf das alle Datenmodellierer zugreifen können<br>⚠️ Neue Teammitglieder ohne Klassifizierungstraining |

## Verschlüsselung

**Muster**

| Wohin schauen | Wie gut aussieht |
| --- | --- |
| Verschlüsselung im Leerlauf | ✅ Alle auf Infrastrukturebene über Hyperforce verschlüsselten Daten<br>Shield Platform Encryption für eingeschränkte Daten aktiviert<br>✅ Verschlüsselungsschema (probabilistisch, deterministisch, deterministisch mit Berücksichtigung der Groß- und Kleinschreibung), ausgewählt anhand der Anforderungen an Abfrage und Eindeutigkeit<br>✅ Verschlüsselungskonflikte während des Datenmodelldesigns ausgewertet |
| Shield Platform Encryption-Strategie | ✅ Probabilistische Verschlüsselung für die meisten eingeschränkten Felder (unterstützt alle Abfragevorgänge)<br>✅ Deterministische Verschlüsselung, die für Felder verwendet wird, die exakt übereinstimmende WHERE-Klauseln oder Eindeutigkeit erfordern<br>✅ Deterministisches Element mit Berücksichtigung der Groß- und Kleinschreibung, bei dem die Unterscheidung von Kundenvorgängen für die Geschäftslogik wichtig ist<br>✅ Verhalten des verschlüsselten Felds vor der Produktionsbereitstellung getestet<br>✅ Formelfeldverweise auf entsprechend verarbeitete verschlüsselte Felder (bei Bedarf in Apex verschoben) |
| Schlüsselverwaltung | ✅ Wichtige Rotationsvorgänge dokumentiert und automatisiert<br>✅ Wichtige Zerstörungsszenarien, die während der Notfallwiederherstellung getestet wurden<br>✅ Vom Kunden verwaltete Schlüssel (BYOK), die auf Compliance hin ausgewertet wurden und eine explizite Schlüsselkontrolle erfordern<br>✅ Wichtige Widerrufsverfahren dokumentiert<br>✅ Lebenszyklus des Verschlüsselungsschlüssels, der gemäß den Compliance-Anforderungen verwaltet wird |
| Verschlüsselung während der Übertragung | ✅ TLS 1.2 oder höher für alle Integrationen erforderlich<br>✅ zertifikatsbasierte gegenseitige Authentifizierung für Integrationen, die eingeschränkte Daten verarbeiten<br>✅ HSTS-Kopfzeilen, die für Experience Cloud-Sites konfiguriert sind, um ein Herunterstufen des Protokolls zu verhindern<br>✅ TLS-Zertifikatablauf überwacht und automatische Verlängerung konfiguriert<br>✅ Schwache Chiffren und Protokolle deaktiviert |
| Code und Konfiguration | ✅ Anmeldeinformationen, die nie in Code, Konfigurationsdateien oder Versionskontrolle eingebettet sind<br>✅ Anmeldeinformationen mit Namen und externe Anmeldeinformationen, die zur zentralen Verwaltung der Authentifizierung verwendet werden<br>✅ In die Architektur integrierte Rotationsfunktionen für Anmeldeinformationen<br>✅ Abstrakte Authentifizierung von Anmeldeinformationen mit Namen aus Code, wodurch Aktualisierungen ohne Codeänderungen ermöglicht werden |
| AppExchange-Pakete | ✅ Vor der Installation bewertete Paketsicherheitsanforderungen<br>✅ Verschlüsselte Felder, auf die Pakete nur zugreifen können, wenn sie geschäftlich gerechtfertigt sind<br>✅ Über die Ereignisüberwachung überwachte Paketdatenzugriffsmuster<br>✅ Pakete, die Zugriff auf eingeschränkte Daten erfordern, werden einer erweiterten Überprüfung unterzogen |

**Antimuster**

| Wohin schauen | Wie schlecht sieht |
| --- | --- |
| Verschlüsselung ohne Auswertung | ⚠️ Probabilistische Verschlüsselung für alle Felder ohne Tests aktiviert<br>⚠️ Kritische Berichte, bei denen in der Produktion ein Fehler festgestellt wurde, da verschlüsselte Felder nicht aggregiert werden können<br>⚠️ Verschlüsselung für Formelfeldquellen aktiviert, ohne Auswirkungen zu verstehen<br>⚠️ Felder, die in SOQL LIKE-Abfragen verwendet werden, die ohne Wechsel zur deterministischen Verschlüsselung verschlüsselt wurden |
| Eingebettete Anmeldeinformationen | ⚠️ In Code, benutzerdefinierte Einstellungen oder Versionskontrolle eingebettete Anmeldeinformationen<br>⚠️ In Apex Klassen hartcodierte API-Schlüssel, Kennwörter und Zertifikate<br>⚠️ In Quellcodeverwaltungs-Repositorys übernommene Anmeldeinformationen<br>⚠️ In benutzerdefinierten Metadaten oder benutzerdefinierten Einstellungen ohne Verschlüsselung gespeicherte Anmeldeinformationen |
| Schwache oder ältere Protokolle | ⚠️ TLS 1.0 oder 1.1 akzeptiert (ersetzt und gefährdet)<br>⚠️ OAuth-Flow mit Benutzername und Kennwort zulässig, wenn JWT-Bearer verfügbar ist<br>⚠️ In Produktionsintegrationen akzeptierte selbstsignierte Zertifikate<br>⚠️ Zertifikatvalidierung deaktiviert, damit die Integration funktioniert |
| Keine Schlüsselverwaltung | Shield Platform Encryption ist ohne Schlüsselrotationsverfahren aktiviert<br>⚠️ Keine dokumentierten Schlüsselvernichtungsszenarien<br>⚠️ Standardschlüssel, die verwendet werden, ohne vom Kunden verwaltete Schlüssel auf Compliance auszuwerten<br>⚠️ Schlüsselrotation und Widerrufsverfahren nie getestet |
| Überverschlüsselung | ⚠️ Öffentliche oder interne Klassifizierungsdaten verschlüsselt, was Kosten ohne Nutzen verursacht<br>⚠️ Shield Platform Encryption für jedes Feld aktiviert, wodurch unnötige Komplexität entsteht<br>⚠️ BYOK wird verwendet, wenn die Compliance dies nicht erfordert (fügt operativen Overhead hinzu)<br>⚠️ Verschlüsselung erforderlich, wenn die Datenklassifizierung dies nicht rechtfertigt |

## Datenmaskierung

**Muster**

| Wohin schauen | Wie gut aussieht |
| --- | --- |
| Sandbox-Strategie | ✅ Eingeschränkte Daten gelangen niemals in Entwicklungs- oder Testumgebungen<br>✅ Teilweise Sandbox-Kopie schließt eingeschränkte Objekte und Felder aus<br>✅ Sandbox-Vorlagen definieren, welche Objekte und Felder nach Umgebungstyp eingeschlossen werden sollen<br>✅ Data Mask für Sandbox-Instanzen konfiguriert, die produktionsähnliche Daten erfordern |
| Data Mask Regeln | ✅ Data Mask Regeln verbergen sensible Felder und behalten gleichzeitig die Dateneigenschaften bei<br>✅ Muster behalten die referenzielle Integrität bei (dieselbe Eingabe erzeugt dieselbe maskierte Ausgabe)<br>✅ E-Mail-Adressen werden maskiert, bleiben aber für Tests gültig<br>✅ Telefonnummern maskiert, aber gültiges Format beibehalten<br>✅ Datumsverschiebungen durchgängige Aufrechterhaltung relativer Beziehungen<br>✅ Numerische Felder randomisiert innerhalb realistischer Bereiche |
| Synthetische Daten | ✅ Entwicklungsumgebungen verwenden die Generierung synthetischer Daten<br>✅ Synthetische Daten weisen realistische Eigenschaften auf, die effektive Tests ermöglichen<br>✅ Keine Produktionsdaten für die Entwicklung erforderlich<br>✅ Testdatengenerierung automatisiert in Entwicklungs-Pipelines |
| Nicht-Produktionsumgebungen | ✅ Produktionsdaten wurden nie in persönliche Entwicklerorganisationen kopiert<br>✅ Screenshots und Demos verwenden maskierte oder synthetische Daten<br>✅ Trainingsumgebungen verwenden synthetische Daten oder stark maskierte Produktionsdaten<br>✅ Zugriff von Vertragsnehmern und Anbietern auf Nicht-Produktionsdaten auf die Klassifizierung "Nur zur geschäftlichen Verwendung" |

**Antimuster**

| Wohin schauen | Wie schlecht sieht |
| --- | --- |
| Produktionsdaten in Sandbox-Instanzen | ⚠️ Vollständige Sandbox-Instanzen mit nicht maskierten Produktionsdaten für die Entwicklung aktualisiert<br>⚠️ Eingeschränkte Daten, die zur Bequemlichkeit in Entwickler-Sandbox-Instanzen kopiert werden<br>⚠️ Entwicklern wurde umfassender Zugriff auf Produktionsdaten-Sandbox-Instanzen gewährt<br>⚠️ Sandbox-Instanzen wurden mit sensiblen Daten aktualisiert, "weil Tests mit echten Daten einfacher sind" |
| Keine synthetischen Daten | ⚠️ Produktionsdaten, die nur für alle Tests verwendet werden<br>⚠️ Keine synthetische Datengenerierung für Entwicklungsumgebungen<br>⚠️ "Wir brauchen echte Daten" angenommen, ohne synthetische Alternativen zu bewerten<br>⚠️ Manuelle Testdaten, die erstellt werden, wenn die Generierung automatisiert werden kann |

## Datenschutz nach Design

**Muster**

| Wohin schauen | Wie gut aussieht |
| --- | --- |
| Datenminimierung | ✅ Nur Daten, die für angegebene Geschäftszwecke erforderlich sind, werden erfasst<br>✅ Jede Feldergänzung wird mit "Welche architektonische Entscheidung erfordert diese Daten?"<br>✅ Daten, die nicht mehr dem Sammlungszweck dienen, wurden entfernt<br>✅ Optionale Felder sind klar gekennzeichnet und ohne geschäftliche Begründung nicht erforderlich<br>✅ Historische Datenaufbewahrung an der Rechtsgrundlage ausgerichtet, nicht "alles für immer beibehalten" |
| Zweckbegrenzung | ✅ Berechtigungssätze schränken den Datenzugriff basierend auf dem Zweck der Auftragsfunktion ein<br>✅ Marketingbenutzer können ohne dokumentierte Begründung nicht auf Support-Kundenvorgangsdetails zugreifen<br>✅ Vertriebsbenutzer können nur dann auf Kundendienstverläufe zugreifen, wenn der Auftrag dies erfordert<br>✅ Funktionsübergreifender Datenzugriff erfordert explizite Genehmigung und Überwachung<br>✅ Datenzugriffszweck in Berechtigungssatzbeschreibungen dokumentiert |
| Einwilligungsverwaltung | ✅ Einwilligung, die auf individueller Ebene für Marketing, Analysen und optionale Verarbeitung erfasst wird<br>✅ Einwilligung ist granular (zweckspezifisch), nicht binäre pauschale Einwilligung<br>✅ Workflows zum Widerruf von Einwilligungen werden in integrierte Systeme übernommen<br>✅ Einwilligungsentscheidungen mit Zeitstempel, Version und Mechanismus verfolgt<br>✅ Einwilligungsbenutzeroberfläche erklärt eindeutig, womit der Benutzer einverstanden ist |
| Rechte der betroffenen Person | ✅ Zugriffsanforderungs-Workflows stellen Datenkopien innerhalb der Frist bereit, die von der maßgebenden Verordnung für Ihre Bereitstellung festgelegt wurde<br>✅ Korrektur-Workflows korrigieren Ungenauigkeiten mit Audit-Trail<br>✅ Lösch-Workflows löschen Daten, sofern gesetzlich zulässig (unter Berücksichtigung von Aufbewahrungspflichten)<br>✅ Workflows zur Übertragbarkeit exportieren Daten in maschinenlesbarem Format<br>✅ Regelmäßig getestete Workflows für Rechte betroffener Personen zur Validierung von Zeitachsen<br>✅ Workflow-Automatisierung stellt sicher, dass regulatorische Zeitpläne einheitlich eingehalten werden |
| Datenschutzkontrollen | ✅ Datenschutzkontrollen werden technisch erzwungen, nicht nur durch Richtlinien<br>✅ Freigaberegeln implementieren Zweckbegrenzung<br>✅ Feldebenensicherheit schützt sensible Attribute<br>✅ Audit Trails erfassen datenschutzrelevante Ereignisse<br>✅ Datenschutzkontrollen in CI/CD-Pipelines validiert |

**Antimuster**

| Wohin schauen | Wie schlecht sieht |
| --- | --- |
| Sammeln Sie alles | ⚠️ Ansatz “Alle möglichen Daten erfassen, wir könnten sie eines Tages benötigen”<br>⚠️ Felder, die ohne dokumentierten Geschäftszweck hinzugefügt wurden<br>⚠️ Unbegrenzt gespeicherte Daten ohne Aufbewahrungsrechtfertigung<br>⚠️ Optionale Daten, die durch Pflichtfelder erfasst werden |
| Leere Einwilligung | ⚠️ Single "Akzeptieren" Einwilligung für alle Zwecke<br>⚠️ Marketingeinwilligung kombiniert mit Servicebereitstellung in einem einzigen Kontrollkästchen<br>⚠️ Alles-oder-nichts-Einwilligung, wenn Zwecke getrennt werden können<br>⚠️ Einwilligung in 20-seitige Nutzungsbedingungen eingebettet |
| Police ohne Erzwingung | ⚠️ In der Datenschutzerklärung werden ideale Vorgehensweisen beschrieben, die technisch nicht umgesetzt werden<br>⚠️ Benutzerschulung erforderlich, um unangemessenen Datenzugriff zu verhindern<br>⚠️ Datenschutzgrundsätze ohne Implementierung technischer Kontrollen dokumentiert<br>⚠️ Annahme der Policenkonformität ohne Überwachung und Validierung |
| Manuelle Anforderungen betroffener Personen | ⚠️ DSGVO/CCPA-Anforderungen, die über manuelle IT-Tickets verarbeitet werden, die Monate dauern<br>⚠️ Keine dokumentierten Verfahren für Zugriff, Berichtigung, Löschung, Übertragbarkeit<br>⚠️ Das Fenster für den Abschluss von Anforderungen, das in der maßgebenden Verordnung für Ihre Bereitstellung festgelegt ist, wurde verpasst<br>⚠️ Anforderung, dass Workflows, die bei Prüfungen gefunden wurden, nicht vorhanden sind |
| Übermäßige Datenfreigabe | ⚠️ Weitreichender Datenzugriff über Abteilungen hinweg ohne Zweckgrund<br>⚠️ Marketing-Zugriff auf Support-Kundenvorgangsdetails<br>⚠️ Vertrieb erlaubt Zugriff auf Kundendienstverläufe ohne dokumentierte Notwendigkeit<br>⚠️ Öffentlicher Lese-/Schreibzugriff für Objekte, die personenbezogene Daten enthalten |

## Datenresidenz

**Muster**

| Wohin schauen | Wie gut aussieht |
| --- | --- |
| Regionale Hyperforce-Bereitstellung | ✅ In Hyperforce Region bereitgestellte Organisation, die die Anforderungen an die Datenresidenz erfüllt<br>✅ Datenspeicherung und -verarbeitung erfolgen innerhalb der erforderlichen geografischen Grenzen<br>✅ Regionale Anforderungen vor der Bereitstellung dokumentiert und validiert<br>✅ Anforderungen an mehrere Regionen, die bei Bedarf durch eine Architektur mit mehreren Organisationen erfüllt werden |
| Datenflusszuordnung | ✅ Datenfluss ordnet Dokument zu, woher die Daten stammen, weitergeleitet werden und sich dort befinden<br>✅ Grenzüberschreitende Datenübertragungen identifiziert und anhand von Vorschriften ausgewertet<br>✅ Standardvertragsklauseln oder verbindliche Unternehmensregeln für internationale Transfers<br>✅ Datentransferpfade, die auf die Einhaltung der Residenzen hin ausgewertet wurden, nicht nur Speicherort |
| Umfang der Datenresidenz | ✅ Datenspeicherort (welche Hyperforce Region)<br>✅ Datenverarbeitungsstandort (Rechenregionen)<br>✅ Backup-Speicherort<br>✅ Speicherort für Protokollierungs- und Überwachungsprotokolle<br>✅ Integrationstransitpfade für grenzüberschreitende Datenbewegungen ausgewertet |
| Architektur mit mehreren Organisationen | ✅ Architektur mit mehreren Organisationen, die verwendet wird, wenn behördliche Anforderungen in einer einzelnen Organisation nicht erfüllt werden können<br>✅ Jede Organisation wird in der entsprechenden Region für ihre Daten bereitgestellt<br>✅ Integrationsmuster berücksichtigen Einschränkungen bei der Datenresidenz<br>✅ In AS dokumentierte Kompromisse bei der betrieblichen Komplexität |
| Compliance-Validierung | ✅ Datenresidenzanforderungen nach Gerichtsbarkeit dokumentiert<br>✅ Hyperforce Regionsauswahl vor der Bereitstellung anhand der Anforderungen validiert<br>✅ Regelmäßige Prüfungen bestätigen, dass die Daten innerhalb der erforderlichen Grenzen bleiben<br>✅ Änderungen an Residenzbestimmungen lösen Architekturüberprüfung aus |

**Antimuster**

| Wohin schauen | Wie schlecht sieht |
| --- | --- |
| Residenzaufsicht | ⚠️ Bei Compliance-Prüfungen festgestellte Verstöße gegen die Datenresidenz<br>⚠️ Bereitstellung von Organisationen ohne Bewertung regionaler Anforderungen<br>⚠️ "Cloud is Cloud" (Cloud ist Cloud) wird ohne Berücksichtigung von Datenstandortbestimmungen angenommen<br>⚠️ Rechtsordnungen hinzugefügt, ohne die Residenzpflichten zu überprüfen |
| Transit ignoring residency (Residenz zum Ignorieren von Transitvorgängen) | ⚠️ Nur Speicherort berücksichtigt, während Transitpfade ignoriert werden<br>⚠️ Durch Regionen außerhalb der Compliance-Grenzen weitergeleitete Daten<br>⚠️ Integrations-Middleware, die in nicht kompatiblen Regionen verwendet wird<br>⚠️ In anderen Regionen als Primärdaten gespeicherte Sicherungen |
| Unnötige Multi-Organisation | ⚠️ Architektur für mehrere Organisationen, die verwendet wird, wenn eine einzelne Organisation mit Hyperforce Regionen ausreicht<br>⚠️ Operative Komplexität, Lizenzkosten und Integrations-Overhead multipliziert ohne regulatorische Notwendigkeit<br>⚠️ Multi-Organisation implementiert "nur um sicher zu sein" ohne eine spezifische Compliance-Anforderung<br>⚠️ Multi-Organisation standardmäßig verwendet, wenn Datenklassifizierung und Zugriffssteuerungen ausreichend sind |
