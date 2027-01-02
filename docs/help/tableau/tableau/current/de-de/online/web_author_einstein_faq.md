---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f3594a243f4d526382e5a825433f7800e3baeeb0d9f5a729e5fc85d7b1031d8
title: Häufig gestellte Fragen zu Tableau Agent
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/web_author_einstein_faq.md
canonical_url: https://help.tableau.com/current/online/de-de/web_author_einstein_faq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0d5d480b051ec875946d70529f0f048667f4142494eb366c2bfd96a8730014a
description: Frequently asked questions about using Tableau Agent.
---
[Zum Hauptinhalt springen](#main-content)

# Häufig gestellte Fragen zu Tableau Agent

Hier finden Sie Antworten auf häufig gestellte Fragen zur Verwendung von Tableau Agent in Tableau Desktop sowie in der Tableau Cloud- und der Tableau Server-Webdokumenterstellung.Weitere Informationen zu Tableau Agent in Tableau Prep oder Tableau Catalog finden Sie unter [Erstellen von Tableau Prep-Schemata mit Tableau Agent](https://help.tableau.com/current/prep/de-de/prep_einstein.htm) oder [Beschreiben von Projekten, Arbeitsmappen oder Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/qs_content_page.htm#gen-ai-description).

## Allgemeine Informationen

### Was ist Tableau Agent?

Tableau Agent ist eine generative KI-Funktion in Tableau, die Ihnen mithilfe eines Konversationsassistenten helfen kann, Daten zu erkunden, Visualisierungen zu erstellen und Erkenntnisse zu gewinnen.Tableau Agent ermöglicht Ihnen, in Tableau Desktop, Tableau Prep und bei Verwendung der Webdokumenterstellung in Tableau Cloud und Tableau Server über natürliche Sprache mit Ihren Daten zu interagieren.

### Gibt es eine kostenlose Testversion?

Ja.Sie können sich für eine kostenlose Testversion von Tableau Cloud anmelden, die jetzt Tableau Agent-Funktionen umfasst.Füllen Sie einfach dieses [Formular](https://www.tableau.com/de-de/products/trial) aus oder wenden Sie sich an Ihren Kundenbetreuer.Sie können Tableau Agent derzeit in Tableau Desktop (ab 2025.1), in der Tableau Cloud-Webdokumenterstellung, Tableau Prep Builder (ab 2025.2) und Tableau Prep im Web im Rahmen einer begrenzten Testversion ausprobieren.

Ab Juli 2026 können Sie Tableau Agent auch in Dashboards ausprobieren.Diese Funktion ermöglicht es Ihnen, eine Übersicht über Ihr Dashboard zu erhalten, eine Zusammenfassung der Erkenntnisse für jede einzelne Visualisierung anzuzeigen und in natürlicher Sprache Fragen zu Ihren Daten zu stellen.Weitere Informationen erhalten Sie unter [Tableau Agent in Dashboards](https://help.tableau.com/current/online/de-de/dashboard_narratives_overview.htm).

Mit der Testversion haben Sie vollen Zugriff auf die Tableau Agent-Funktionalität, das Gesamterlebnis unterliegt jedoch einigen Einschränkungen.

- Sie können Tableau Agent nur auf einer neuen Site testen, aber keine Testversion zu Ihrer vorhandenen Produktionssite hinzufügen.
- Tableau Agent in Tableau Catalog ist nicht in der Testversion enthalten.
- Tableau Agent steht in Tableau Desktop zur Visualisierungserstellung oder zur Konfiguration von Tableau Agent in den Dashboard-Einstellungen zur Verfügung.
- Die Nutzung von Tableau Agent ist während der Testphase kostenlos. Es gelten jedoch möglicherweise Beschränkungen hinsichtlich der Anzahl der Anfragen, die Sie pro Stunde stellen können.

### Gibt es eine andere Möglichkeit, Tableau Agent kostenlos auszuprobieren?

Ja, wenn Sie über eine vorhandene Tableau Cloud-Site, aber nicht über Tableau+ verfügen, können Sie eine 60-tägige kostenlose Testversion für Tableau Agent in Pulse (früher bekannt als „Erweiterte Fragen und Antworten (Erkunden)“) und Tableau Agent in Tableau Prep nutzen.Wenn Sie andere Tableau Agent-Funktionen ausprobieren möchten, registrieren Sie sich für eine kostenlose Testversion von Tableau Cloud.Weitere Informationen finden Sie unter [Ausprobieren von Tableau Agent auf einer vorhandenen Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#try-tableau-agent-on-an-existing-site).

### Wie greife ich auf Tableau Agent zu?

Um auf Tableau Agent zuzugreifen, klicken Sie auf das Tableau Agent-Symbol in der Symbolleiste neben „Zeig es mir!“ oder oben in der Symbolleiste, während Sie mit einer Datenquelle verbunden sind.Die Verfügbarkeit hängt von der Anwendung, dem Site-Verbindungstyp, den Funktionseinstellungen und den Berechtigungen ab:

![Leeres Arbeitsblatt mit hervorgehobenem Einstein-Symbol](/tableau/current/de-de/online/de-de/Img/tab_gai_einstein_icon_webauth.png)

- **Tableau Desktop**: Verfügbar in Arbeitsblättern, wenn Sie angemeldet sind bei:
    
    - Einer Tableau Cloud-Site mit Tableau+ oder Tableau Cloud+ (oder einer kostenlosen Testversion von Tableau Cloud), auf der KI in Tableau für die Webdokumenterstellung aktiviert ist.
    - Einer Tableau Server-Site, auf der KI in Tableau für die Webdokumenterstellung aktiviert ist.
- **Tableau Prep**: Verfügbar in Prep-Schemata (Web oder Prep Builder), wenn Sie angemeldet sind bei:
    
    - Einer Tableau Cloud-Site mit Tableau+ oder Tableau Cloud+ (oder einer kostenlosen Testversion von Tableau Cloud) mit aktivierter KI in Tableau für Tableau Prep.
    - Einer Tableau Server-Site mit aktivierter KI in Tableau für Tableau Prep.
- **Tableau-Webdokumenterstellung**: Verfügbar, wenn KI in Tableau für Ihre Site aktiviert ist und Ihnen die Rolle „Creator“ oder „Explorer“ zugewiesen ist:
    
    - Arbeitsblatt-Registerkarten: Werden sowohl in Tableau Cloud als auch in Tableau Server unterstützt.Erfordert Tableau+ oder Tableau Cloud+ (oder eine kostenlose Testversion von Tableau Cloud).
    - Dashboard-Registerkarten: Werden sowohl in Tableau Cloud als auch in Tableau Server ab Version 2026.3 unterstützt (in Tableau Server derzeit in der Beta-Phase und erfordert Tableau Server+).
        
        **Hinweis**: Wenn Tableau Server eine Verbindung über ein benutzerdefiniertes Gateway unter Verwendung einer OAuth-Authentifizierung herstellt, wird Tableau Agent in Dashboards nicht unterstützt.
- **Dashboard Viewer (Web)**: Viewer können auf Tableau Agent in Dashboards zugreifen (Tableau Cloud-Version 2026.2.4 und höher und Tableau Server-Version 2026.3 und höher).Tableau Agent in Dashboards muss in den Site-Einstellungen aktiviert sein, die Funktionen müssen für das Dashboard aktiviert sein, und dem Benutzer müssen sowohl die Berechtigungen „KI-Zugriff“ als auch „Abfrage vollständiger Daten“ erteilt werden.

**Weitere Informationen**:

- [Untersuchen Ihrer Daten mit Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein.htm)
- [Erstellen von Tableau Prep-Schemata mit Tableau Agent](https://help.tableau.com/current/prep/de-de/prep_einstein.htm)
- [Erstellen von Ansichten und Erkunden von Daten mit Tableau Agent](https://help.tableau.com/current/pro/desktop/de-de/desktop_einstein.htm)
- [Tableau Agent in Dashboards](https://help.tableau.com/current/online/de-de/dashboard_narratives_overview.htm)

- [Aktivieren von KI in Tableau für Ihre Tableau Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm)
- [Aktivieren von KI auf Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm)

### Kann ich den Benutzerzugriff auf Tableau Agent einschränken?

Ja.Sie können Features von KI in Tableau entweder für eine einzelne Benutzergruppe oder für alle Benutzer auf Ihrer Site aktivieren.Derzeit ist diese Option nur verfügbar, wenn KI in Tableau in Tableau Cloud für die Visualisierungserstellung und Tableau Prep konfiguriert wird.Diese Option ist derzeit nicht verfügbar, wenn KI in Tableau Server in Tableau aktiviert wird.Weitere Informationen finden Sie unter [Konfigurieren der KI in Tableau](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#configure-ai-in-tableau).

Für Tableau Agent in Dashboards können Sie den Zugriff mithilfe der Berechtigungseinstellungen steuern.Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#DashboardAgent).

### Warum ist die Schaltfläche „Tableau Agent“ nicht verfügbar?

**Hinweis**: Tableau Agent wird nicht unterstützt, wenn Sie eine Salesforce-Government Cloud-Organisation verwenden.

Um Tableau Agent verwenden zu können, muss Folgendes zutreffen:

- Sie müssen mit einer Tableau Cloud-Site verbunden sein, auf der Tableau Cloud+ oder Tableau+ und KI in Tableau aktiviert sind, oder mit einer Tableau Server-Site (Version 2025.3 oder höher), auf der KI in Tableau aktiviert ist.
- Wenn Sie Tableau Desktop verwenden, müssen Sie bei einer Tableau Cloud- oder Tableau Server-Site angemeldet sein.In Tableau Desktop ist nur Tableau Agent in der Dokumenterstellung verfügbar.
- Sie müssen sich auf einem Arbeitsblatt oder Dashboard befinden.
    
    - Für Tableau Agent in Dashboards müssen Sie mit einer Tableau Cloud-Site verbunden sein und Tableau Agent in Dashboards aktiviert haben.Als Viewer benötigen Sie außerdem die Berechtigungen „KI-Zugriff“ und „Abfrage vollständiger Daten“.
    - Ab Version 2026.3 ist Tableau Agent in Dashboards auch in Tableau Server in der Webdokumenterstellung als Beta verfügbar.Als Administrator müssen Sie sich für die Betaversion anmelden und die Funktion aktivieren.Viewer-Benutzern müssen die Berechtigungen für „KI-Zugriff“ und „Abfrage vollständiger Daten“ erteilt werden.Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).
- Sie müssen mit einer Datenquelle verbunden sein.
    
    - Tableau Agent in Dashboards unterstützt Verbindungen sowohl zu veröffentlichten als auch zu eingebetteten Datenquellen.
- KI in Tableau muss für Ihre Site aktiviert sein, und für die Verwendung im Browser muss die Option für Tableau-Webdokumenterstellung aktiviert sein.

## Nutzung und Fähigkeiten

### Kann ich Tableau Agent für jede Art von Daten verwenden?

Aus Leistungsgründen wird Tableau Agent für die Verwendung mit Datenextrakten oder dateibasierten Daten empfohlen, aber Tableau Agent für die Erstellung von Visualisierungen funktioniert auch mit Direktverbindungen oder hochgeladenen Dateien der Dateitypen .hyper, .csv, .txt und .xlsx.

Tableau Agent in Dashboards funktioniert sowohl mit veröffentlichten Datenquellen als auch mit eingebetteten Datenquellen.In Version 2026.3 und früher funktionierten die Tableau Agent in Dashboards-Funktionen „Übersicht“ und „Erkenntnisse“ nur mit veröffentlichten Datenquellen.

Cubes werden nicht unterstützt.Wenn Sie die Datenverschmelzung verwenden, kann Tableau Agent außerdem nur mit der primären Datenquelle verwendet werden.

### Kann ich Tableau Agent in meiner Sprache verwenden?

Seit Version 2025.1 unterstützt Tableau Agent Englisch (en\_US) und eine Teilmenge anderer Sprachen.Die F&A-Funktion von Tableau Agent in Dashboards unterstützt nur Englisch (en\_US).Wenn Ihre Cloud-Site, Server-Site oder Tableau Desktop\-Anwendung auf eine nicht unterstützte Sprache eingestellt ist, erfolgen die Antworten von Tableau Agent auf Englisch (en\_US).Weitere Informationen zu unterstützten Sprachen finden Sie unter [Von KI in Tableau unterstützte Sprachen und Gebietsschemata](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust.htm#supported_Language).

**Hinweis**: Wenn die Feldnamen und -werte Ihrer Datenquelle nicht in derselben Sprache wie Ihre Benutzerspracheinstellungen oder nicht in derselben Sprache wie die Sprache sind, in der Sie mit dem Agenten interagieren, verwenden Sie in Ihren Anfragen die exakten Feldnamen und -werte.

### Kann ich auswählen, welches Large Language Model (LLM) ich in Tableau Cloud verwenden möchte?

Nein. Derzeit wird mit Tableau Agent die Auswahl eines von Salesforce verwalteten Large Language Model (LLM) nicht unterstützt.Stattdessen testet und wählt Tableau auf der Grundlage von Leistung, Genauigkeit und Kosten das beste Modell für den Einsatz aus.Weitere Informationen finden Sie unter [Geo-sensitives LLM-Anforderungsrouting](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust.htm#geoaware-llm-request-routing).

### Kann ich auswählen, welches Large Language Model (LLM) ich in Tableau Server verwenden möchte?

Ja, ab Tableau Server Version 2026.2 können Sie entweder OpenAI oder Azure OpenAI auswählen.Ab Version 2026.3 können Sie auch über ein benutzerdefiniertes Gateway (Beta) eine Verbindung zum LLM-Anbieter Ihrer Wahl herstellen.Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

### Was kann ich von Tableau Agent verlangen?

Tableau Agent verfügt über mehrere Funktionen.Mit diesem Tool können Sie Visualisierungen erstellen sowie Berechnungen durchführen und verstehen.Tableau Agent in Dashboards kann Ihr Dashboard analysieren und Übersichten sowie Erkenntniszusammenfassungen für Ihre Dashboard-Benutzer erstellen.Außerdem können Dashboard-Benutzer Daten umfassend analysieren und Fragen in natürlicher Sprache stellen.Weitere Informationen erhalten Sie unter [Tableau Agent in Dashboards](https://help.tableau.com/current/pro/desktop/de-de/dashboard_narratives_overview.htm).

Tableau Agent kann Ihnen helfen, Visualisierungen zu erstellen, die besten Diagrammtypen für Ihre Daten auszuwählen, datumsbasierte Analysen durchzuführen und die Filterung und Sortierung von Daten vorzunehmen.Sie können es beispielsweise anweisen, „Umsatzdaten für eine bestimmte Region anzuzeigen“ oder „Umsatz und Gewinn zu vergleichen“.Weitere Informationen finden Sie unter [Erstellen und Ändern einer Visualisierung](https://help.tableau.com/current/online/de-de/web_author_einstein.htm#build_viz).

Tableau Agent kann auch Berechnungen aus natürlicher Sprache generieren.Mithilfe desselben Konversationsbereichs, den Sie zum Generieren einer Visualisierung verwenden würden, können Sie Tableau Agent bitten, eine Berechnung zu erstellen, zu aktualisieren oder zu erläutern.Weitere Informationen finden Sie unter [Erstellen von Berechnungen](https://help.tableau.com/current/online/de-de/web_author_einstein.htm#create_calcs).

### Wie kann ich meinen Feldern Kontext hinzufügen, um die besten Antworten von Tableau Agent zu erhalten?

Fügen Sie Beschreibungen für Ihre Felder hinzu.Tableau Agent indiziert die Feldbeschreibungen basierend auf Kommentaren in Tableau Desktop oder in Tableau Catalog.Derzeit gibt es ein Limit, sodass Tableau Agent nur die ersten 150 Zeichen jeder Beschreibung indiziert, sowie ein Gesamtlimit von 4.000 Zeichen.Wenn Sie viele Felder haben, erzielen Sie die besten Ergebnisse mit kurzen, prägnanten Beschreibungen.Weitere Tipp erhalten Sie unter [Best Practice für Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm).

Ab Version 2026.3 stellt Tableau Agent in Dashboards automatisch Stichproben mit bis zu 50 Kategorie-/Textdimensionen und bis zu 100 eindeutigen Stichprobenwerten pro Textfeld je Datenquelle zusammen.Dieses Sampling erfolgt jedes Mal, wenn Sie den Bereich „Tableau Agent“ öffnen.Es wird im Hintergrund ausgeführt und kann, sobald abgeschlossen, mit dazu beitragen, die Antworten von Tableau Agent zu verbessern.Weitere Informationen finden Sie unter „Stichproben von Datenwerten“ in [Dashboard F&A](https://help.tableau.com/current/pro/desktop/de-de/dashboard-narratives.htm#dashboard-qa).

### Kann ich Tableau Agent unternehmensspezifische Regeln oder benutzerdefinierte Formeln für meine Organisation beibringen?

Ja.Sie können geschäftliche Einstellungen auf zwei Ebenen definieren, damit Tableau Agent präzise, unternehmensspezifische Antworten auf der Grundlage Ihrer Geschäftslogik liefern kann (z. B. durch die Definition von Geschäftsjahren, Bestandsschwellenwerten oder Fachterminologie):

- **Globale geschäftliche Einstellungen** (Tableau Knowledge): Tableau Cloud-Sites, die Tableau Knowledge verwenden, können globale geschäftliche Einstellungen für einen gesamten Wissensgraphen festlegen.Tableau Agent verwendet diese globalen Einstellungen bei der Beantwortung von Benutzeranfragen, die über seine Funktionen verarbeitet werden.
    
    **Hinweis**: Globale Einstellungen gelten während der Abfrageverarbeitung, werden jedoch nicht in der Liste der Einstellungen auf Arbeitsmappenebene angezeigt.
- **Geschäftliche Einstellungen der Arbeitsmappe**: Dashboard-Autoren können direkt in einer Arbeitsmappe im Tableau Agent-Bereich unter Einstellungen konfigurieren > Geschäftliche Einstellungen konfigurieren eine Datei (.txt oder .md) mit geschäftlichen Einstellungen hochladen oder verwalten.Diese Einstellungen gelten für Dashboards in dieser Arbeitsmappe und sind in den Arbeitsmappeneinstellungen sichtbar.Wenn Tableau Knowledge aktiviert ist, werden diese Einstellungen auf Arbeitsmappenebene automatisch in den Wissensgraphen aufgenommen, wenn die Arbeitsmappe veröffentlicht wird, sofern die Arbeitsmappe als Knoten im Wissensgraphen enthalten ist.

Weitere Informationen finden Sie unter [Verbessern der Antwortqualität für Dashboard F&A](https://help.tableau.com/current/pro/desktop/de-de/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A), [Best Practices für Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm#create-business-preferences) und [Über Tableau Knowledge](https://help.tableau.com/current/online/de-de/tableau_knowledge_about.htm).

### Was ist Tableau Knowledge, und wie wird es von Tableau Agent verwendet?

Tableau Knowledge (erfordert Tableau Cloud+ oder Tableau+) erstellt verknüpfte Wissensgraphen, die vertrauenswürdige Tableau Cloud-Inhalte (Arbeitsmappen, Datenquellen, Tabellen) mit dem Unternehmenskontext und geschäftlichen Einstellungen kombinieren.

Wenn ein Benutzer Fragen stellt, fragt Tableau Agent den Wissensgraphen (oder den Standard-Wissensgraphen) ab, um relevante Metadaten, Asset-Beziehungen und globale Geschäftsregeln abzurufen.

Dies ermöglicht es Tableau Agent, präzise, fundierte und nachvollziehbare Antworten bereitzustellen, die auf die Terminologie und Geschäftslogik Ihres Unternehmens zugeschnitten sind.

Weitere Informationen finden Sie unter [Über Tableau Knowledge](https://help.tableau.com/current/online/de-de/tableau_knowledge_about.htm).

### Gibt es Einschränkungen hinsichtlich der Möglichkeiten von Tableau Agent?

Ja, Tableau Agent hat einige Einschränkungen.Beispielsweise kann es keine Datenquelle für Sie auswählen, Datenmodellierungen durchführen, Dashboards erstellen, relevante Inhalte vorschlagen oder Fragen zur Datenherkunft beantworten, Beratungsfragen beantworten (wie etwa „Wie sollte ich meine Daten analysieren?“) oder Interaktivität mit Elementen wie Filtersteuerelementen und Parametern erstellen.Es ist in erster Linie für unerfahrene Benutzer und Benutzer gedacht, die sich mit Ad-hoc-Datenfragen befassen.Weitere Informationen finden Sie unter [Einschränkungen von Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein.htm#einstein_limitations).

### Wie lässt sich Tableau Agent am effektivsten nutzen?

Beginnen Sie mit der Arbeit mit sauberen Daten

- Optimieren Sie Ihre Arbeitsmappe und Datenquelle durch Beachtung von [Best Practices für Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm).
- Stellen Sie sicher, dass die Feldnamen beschreibend und eindeutig sind
- Laden Sie für Dashboard F&A [Geschäftseinstellungen](https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm#create-business-preferences) hoch, damit Tableau Agent Ihr Geschäft besser verstehen kann
- Wenn Sie beim Starten einer Tableau Agent-Sitzung ähnlich benannte Felder in einer Datenquelle sehen, blenden Sie die nicht relevanten aus.Tableau Agent stützt seine Antworten nicht auf verborgene Felder
- Geben Sie die Aggregationsfunktion für eine Kennzahl an, wenn Sie wissen, was Sie möchten
- Stellen Sie sicher, dass die Felder die richtige Feldrolle (Kennzahl oder Dimension) und den richtigen Datentyp (Standort, Zeichenfolge, Boolescher Wert usw.) haben.
- Genau wie das herkömmliche Tableau arbeitet Tableau Agent effizienter mit Extrakten.Bei Verwendung von Live-Datenquellen kann die Zeit zum Starten Ihrer Tableau Agent-Sitzung und auch die Ladezeit einer Visualisierung länger sein.

Fragen Sie nur nach der Analyse Ihrer Daten.Tableau Agent ist kein Allzweck-Chatbot. Wenn es an der Zeit ist, Fragen zu stellen, starten Sie jede Anfrage so, als ob Tableau Agent nur den aktuellen Status der Visualisierung kennt.Stellen Sie Fragen zu dem, was Sie sehen möchten.Beispiel: „Wie hoch sind meine Umsätze im Zeitverlauf in Kalifornien?“

Seien Sie in Ihren Anfragen spezifisch und beschreibend, damit Tableau Agent Ihre Datenanalyseanforderungen besser verstehen und genauer darauf reagieren kann.Teilen Sie Ihre Anfrage in einzelne Aufgaben auf.Fordern Sie beispielsweise zuerst eine Berechnung und dann eine Visualisierung an, die dieses neue Feld verwendet, anstatt gleichzeitig eine Visualisierung und ein neues berechnetes Feld anzufordern.Weitere Informationen finden Sie unter [Tipps für optimale Ergebnisse mit Tableau Agent](https://help.tableau.com/current/online/de-de/web_author_einstein.htm#tips).

### Kann ich Tableau Agent für Dashboards oder Storys verwenden?

Tableau Agent ist immer noch nicht für Storys verfügbar, aber Tableau Agent ist für Dashboards in Tableau Cloud und auf der Tableau Cloud-Test-Site verfügbar.Ab Version 2026.3 ist Tableau Agent in Dashboards auch als Betaversion auf Tableau Server verfügbar.Weitere Informationen erhalten Sie unter [Tableau Agent in Dashboards (Beta)](https://help.tableau.com/current/pro/de-de/dashboard_narratives_overview.htm).

## Technische Details

### Wie geht Tableau Agent mit Datenschutz und -sicherheit um?

#### Tableau Cloud

Tableau Agent in Tableau Cloud gewährleistet Datenschutz und -sicherheit durch die Einhaltung einer Null-Datenspeicherungsrichtlinie mit externen LLM-Anbietern.Es respektiert alle vorhandenen Berechtigungen und Datenrichtlinien innerhalb von Tableau Cloud und stellt sicher, dass nur autorisierte Benutzer Zugriff haben.Darüber hinaus können Techniken zur musterbasierten Datenmaskierung eingesetzt werden, um personenbezogene Daten (PII) zu schützen, bevor sie von LLMs verarbeitet werden.

Weitere Informationen finden Sie unter [KI in Tableau und die Einstein-Vertrauensebene](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust_layer.htm) und [Auswählen der zu maskierenden Daten](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) in der Salesforce-Hilfe.

#### Tableau Server (Version 2025.3 und höher)

Wenn Sie Tableau Agent in Tableau Server verwenden, stellen Sie eine Verbindung zu Ihrem eigenen LLM-Anbieter her.Ihre Anfragen verwenden weder die Einstein-Vertrauensebene noch die zugehörigen Daten-Governance-Funktionen, einschließlich integrierter PII-Maskierung.Stattdessen verlassen Sie sich auf die Sicherheitsmaßnahmen des LLM-Anbieters, um sensible Daten zu schützen.

### Verwendet Tableau Agent in Tableau Server die Einstein-Vertrauensebene, wenn ich eine Verbindung zu meinem eigenen LLM-Anbieter herstelle?

Nein. Wenn Sie in Tableau Server eine Verbindung zu Ihrem LLM-Anbieter herstellen, werden alle Anfragen von Tableau Agent direkt an den LLM-Anbieter gesendet.Bei diesem Prozess werden die Sicherheits- und PII-Maskierungsfunktionen der Einstein-Vertrauensebene nicht verwendet.Sie verlassen sich auf die Sicherheitsmaßnahmen des LLM-Anbieters, um sensible Daten zu schützen.Weitere Informationen finden Sie unter [KI in Tableau und Vertrauen](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust.htm).

### Was ist ein benutzerdefiniertes Gateway für Tableau Server, und warum sollte ich eines verwenden?

Ein benutzerdefiniertes Gateway ist ein Proxy zwischen Tableau Server und Ihrem LLM-Anbieter, über den Sie die Modelle Ihrer Wahl verwenden können.Außerdem können Sie Ihrem Tableau AI-Datenverkehr Richtlinien hinzufügen, wie zum Beispiel:

- Sie können für strikte Netzwerksicherheitsperimeter sorgen, z. B. indem Sie den Datenverkehr innerhalb einer privaten VPC/eines privaten VPN halten.
- Sie können die Verteilung langlebiger Anbieter-API-Schlüssel an Tableau Server-Administratoren vermeiden, indem Sie die Authentifizierung zentral verwalten.
- Sie können die Nutzung und Kosten von KI in Ihrem Unternehmen überprüfen, protokollieren, begrenzen und verfolgen.
- Sie können die Unterstützung von Unternehmens-Authentifizierungsprotokollen ermöglichen, wie z. B. IP-Zulassungslisten.

Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

### Welche Authentifizierungsmodi werden beim Herstellen einer Verbindung über ein benutzerdefiniertes Gateway unterstützt?

Beim Konfigurieren eines benutzerdefinierten Gateways in Tableau Server können Sie aus drei Authentifizierungsmodi wählen:

- Keine Authentifizierung: Wird verwendet, wenn das Gateway bereits innerhalb eines Zero-Trust-Netzwerkperimeters abgesichert ist (z. B. ein internes VPC/VPN mit IP-Zulassungsliste).
- API-Schlüssel: Tableau authentifiziert sich bei Ihrem internen API-Gateway mithilfe eines API-Tokens, das von Ihrem Proxy-Verwaltungssystem generiert wurde.
- OAuth: Tableau authentifiziert sich bei einem Identitätsanbieter (IdP) mithilfe von Client-Anmeldeinformationen (Client-ID und Client-Geheimnis), um kurzlebige Zugriffstoken auszustellen.

Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

### Welche Schritte muss der Endbenutzer ausführen, wenn OAuth auf einem benutzerdefinierten Gateway konfiguriert ist?

Wenn ein benutzerdefiniertes Gateway mit OAuth-Authentifizierung konfiguriert ist, werden Endbenutzer beim Öffnen von Tableau Agent aufgefordert, sich anzumelden.Im Bereich „Tableau Agent“ wird die Schaltfläche Beim LLM-Gateway anmelden angezeigt.Wenn Sie darauf klicken, wird der Anmeldebildschirm des Identitätsanbieters (IdP) Ihre Unternehmens in einem Browserfenster geöffnet.Nach der Authentifizierung können Benutzer mit der Verwendung von Tableau Agent beginnen.

**Hinweis**: In Tableau Prep (Version 2026.3) müssen Benutzer zunächst eine Arbeitsmappe in der Webdokumenterstellung öffnen, um sich zu authentifizieren, und dann zu Tableau Prep zurückkehren, um Tableau Agent verwenden zu können.

### Welche Tableau Agent-Funktionen werden bei Verwendung eines benutzerdefinierten Gateways unterstützt?

Das Konfigurieren und Verwenden eines benutzerdefinierten Gateways ist derzeit nur in Tableau Server verfügbar.Tableau Server unterstützt derzeit die folgenden Tableau Agent-Funktionen:

- Tableau Agent in der Dokumenterstellung für die Visualisierungserstellung
- Tableau Agent in Tableau Prep zum Erstellen von Schemata, um Ihre Daten aufzubereiten und zu transformieren
- Tableau Agent in Dashboards (Beta), um Übersichten und Erkenntnisse zu erhalten und Fragen zu Ihren Daten zu stellen

Tableau Agent in der Dokumenterstellung und Tableau Agent in Prep werden bei Verwendung eines benutzerdefinierten Gateways für alle Authentifizierungsmethoden unterstützt.Tableau Agent in Dashboards (Beta) ist nicht verfügbar, wenn die Authentifizierungsmethode OAuth verwendet wird.

### Woher weiß Tableau Agent, was in meinen Daten enthalten ist?

Tableau Agent indiziert Ihre Datenquelle zu Beginn jeder Sitzung, um zu verstehen, welche Daten vorhanden sind.Bei der Indizierung werden für ein Feld der Datentyp und der Feldname berücksichtigt und 1.000 eindeutige Werte erfasst.Dadurch wird sichergestellt, dass die Antworten auf Ihren Daten basieren.Beachten Sie, dass Tableau Agent die PII-Maskierung respektiert, sofern sie aktiviert ist, und möglicherweise nicht auf Anfragen antworten kann, die maskierte PII-Daten beinhalten.

Wenn Sie Felder mit hoher Kardinalität haben (viele unterschiedliche Werte für ein einzelnes Feld), hat Tableau Agent möglicherweise nicht alle Werte indiziert.Wenn Sie versuchen, nach einem Feld mit hoher Kardinalität zu filtern, erstellt Tableau Agent einen Filter für das Feld, fordert Sie jedoch möglicherweise auf, die Werte auszuwählen, die Sie ein- oder ausschließen möchten.

### Was ist, wenn die von Tableau Agent erstellte Visualisierung nicht korrekt ist?

Wie bei jeder KI ist es wichtig, die Ergebnisse zu überprüfen, die Sie bei der Verwendung von Tableau Agent erhalten.Auch wenn Tableau Agent Ihre Datenquelle nach Feldnamen und Daten in diesen Feldern durchsuchen kann, versteht es die Daten nicht wirklich so, wie es ein Mensch könnte.Überprüfen Sie immer die Ergebnisse von Tableau Agent.Wenn eine Visualisierung nicht Ihren Erwartungen entspricht, versuchen Sie, Ihre Anfrage zu präzisieren oder bitten Sie Tableau Agent, sie neu zu erstellen.Sie können auch direkt mit der Visualisierung interagieren, um die Analyse an Ihre Bedürfnisse anzupassen.Betrachten Sie die von Tableau Agent erstellte Visualisierung als Ausgangspunkt für Ihre Analyse.

Sie können auch jederzeit Feedback geben, indem Sie im Konversationsbereich die Symbole „Daumen hoch“ und „Daumen runter“ verwenden.

### Erinnert sich Tableau Agent an vorherige Interaktionen?

Tableau Agent ist eine Blatt-basierte Erfahrung, d. h. der Konversationsverlauf wird nicht über verschiedene Blätter hinweg gespeichert.Der Speicher ist aufgrund der Informationen im Konversationsbereich des aktuellen Blatts begrenzt.Wenn Sie den Konversationsbereich während derselben Sitzung schließen und erneut öffnen, bleibt Ihr Konversationsverlauf bestehen.Wenn Sie Ihre Arbeitsmappe schließen, wird die Konversation mit Tableau Agent gelöscht.Der Konversationsverlauf wird nicht gespeichert und wird beim nächsten Öffnen der veröffentlichten oder gespeicherten Arbeitsmappe nicht angezeigt.