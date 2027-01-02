---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 891d5765d9c19fba435caf9ef3cbe7095a227c0e16728d55a94e2074745a6136
title: Modelle mit befristeten Lizenzen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/license_product_keys.md
canonical_url: https://help.tableau.com/current/online/de-de/license_product_keys.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad525e8ce935a4df3dbbab4d4b2e47111e971911693b70ad30dd46e176e274eb
description: Understand Tableau license models, editions, product keys, and subscriptions.
---
[Zum Hauptinhalt springen](#main-content)

# Modelle mit befristeten Lizenzen

In diesem Thema werden die verschiedenen Lizenzierungsmodelle und die damit verbundenen Produktschlüssel oder Abonnements beschrieben. Eine nützliche Darstellung von Produktschlüsseln und Abonnements in Tableau Cloud finden Sie im [Tableau-Kundenportal](http://customer.tableausoftware.com/) .

Beachten Sie die produktspezifischen Präfixe, wenn Sie die Produktschlüssel im Tableau-Kundenportal (Tableau Desktop und Tableau Prep Builder) anzeigen.

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Produktschlüssel-Präfix</td><td>Beschreibung</td></tr><tr><td>TC</td><td>Tableau Creator-Produktschlüssel, kann verwendet werden, um <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> und <span class="mc-variable Variables.TabsProductPrepBuilder variable">Tableau Prep Builder</span> zu aktivieren oder zu deaktivieren.</td></tr><tr><td>TD</td><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Produktschlüssel, kann nur zur Aktivierung oder Deaktivierung von <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> verwendet werden. Dies ist ein veralteter Produktschlüssel, der nicht mehr verkauft oder bereitgestellt wird.</td></tr></tbody></table>

## Modelle mit befristeten Lizenzen

Das Modell mit befristeten Lizenzen von Tableau wird durch die Metrik definiert, welche die Verwendung von Tableau Cloud zulässt. Befristete Lizenzen werden auch als "Subscription-Lizenzen" bezeichnet. Tableau verkauft derzeit den Zugriff auf Tableau Cloud mit Abonnementlizenzen. In dem Subscription-Lizenzmodell zahlen Kunden eine jährliche Abonnementgebühr. Wenn die Subscription-Frist abläuft, stellt die Software den Betrieb ein.

Tableau CloudSubscription-Lizenzen sind rollen-, core- oder kapazitätsbasiert. Ein einzelner Produktschlüssel kann mit allen Rollen und Features erworben werden, und diese Lizenz wird als "USL" (Updatable Subscription License, Aktualisierungsfähige Subscription-Lizenz) bezeichnet. Auf Tableau Cloud muss nur ein einziger Schlüssel aktiviert werden, um den gesamten Kauf darzustellen.

- Mit einer _rollenbasierten Lizenz_ können Sie Benutzer basierend auf den verfügbaren Lizenzen jedes Rollentyps hinzufügen.
- Eine _nutzungsbasierte Lizenz_ beinhaltet keinerlei Einschränkungen bezüglich der Anzahl der Viewer-Benutzerkonten in Tableau Cloud. Stattdessen gilt die Lizenz pro Nutzung, genauer gesagt analytische Impressionen. Ein _nutzungsbasierte Lizenz für eingebettete Analysen_ ist eine Art nutzungsbasierter Lizenz.
- Eine _kapazitätsbasierte Lizenz_ bietet unbegrenzte Viewer-Benutzung für Tableau Cloud und ersetzt die bisherige benutzerbasierte Viewer-Lizenzierung pro Benutzer und Monat. Anstatt pro Viewer zu bezahlen, erwerben Sie Kapazitätseinheiten, die festlegen, wie viel gleichzeitige Nutzung von Ihrer Bereitstellung unterstützt wird. Es ist mindestens eine Creator-Lizenz-Bereitstellung erforderlich. Creator- und Explorer-Anwender werden weiterhin pro Benutzer und Monat lizenziert.

### Rollenbasiertes Lizenzmodell

Tableau bietet rollenbasierte befristete Lizenzen, die für verschiedene Preisstufen Zugriff auf diverse Funktionen bieten. Es sind vier Typen von rollenbasierten befristeten Lizenzen verfügbar: Display, Viewer, Explorer und Creator.

- _Display-Lizenzen_ ermöglichen Benutzern die Freigabe und Anzeige von Tableau-Inhalten für eine breite, interne Zielgruppe von Nutzern, die Dashboards über freigegebene Ansichten anzeigen, ohne mit ihnen zu interagieren. Es gibt keine separate Site-spezifische Rolle für Display-Lizenzen. Bei Nutzung einer Display-Lizenz erstellen Administratoren für jeden lizenzierten Display-Standort ein dediziertes Anmeldekonto (das nicht dasselbe wie das Anmeldekonto des jeweiligen Benutzers ist), und weisen die maximale Site-spezifische Rolle "Viewer" zu.
- Mithilfe von _Viewer-Lizenzen_ können Benutzer mit Arbeitsmappen in Tableau Cloud interagieren. Mit Viewer-Lizenzen können Benutzer auch auf Tableau Mobile zugreifen, Kommentare in Arbeitsmappen hinzufügen, Visualisierungen in verschiedenen Formaten exportieren, Zusammenfassungsdaten zu Arbeitsmappen herunterladen, eigene Abonnements erstellen und datengesteuerte Warnungen erhalten.
- _Explorer-Lizenzen_ ähneln benutzerbasierten Lizenzen, die in vorherigen Tableau Cloud-Versionen verfügbar waren, und beinhalten die über Viewer-Lizenzen bereitgestellten sowie weitere Funktionen. Eine Explorer-Lizenz ermöglicht den Zugriff auf Arbeitsmappenerstellungsfunktionen mithilfe eines Webbrowsers sowie auf umfangreiche Funktionen für die Zusammenarbeit.
- Über _Creator-Lizenzen_ wird bei Verwendung von Tableau Cloud der Zugriff auf eine Vielzahl von Funktionen ermöglicht, und sie ermöglichen zudem die Verwendung von Tableau Desktop und Tableau Prep Builder. Eine Creator-Lizenz ermöglicht alle unter der Explorer-Lizenz verfügbaren Funktionen sowie folgende Funktionen bei der Verwendung von Tableau Cloud:
    - Erstellen und Veröffentlichen neuer Arbeitsmappen aus einer neuen Datenquelle.
    - Bearbeiten eingebetteter Datenquellen im Bereich "Daten".
    - Erstellen und Veröffentlichen neuer Datenverbindungen.
    - Verwenden der Anmeldungsbasierte Lizenzverwaltung\-Aktivierung an Tableau Desktop und Tableau Prep Builder.

### Nutzungsbasiertes Lizenzmodell

In einem nutzungsbasierten Lizenzmodell (UBL) werden Nutzungsbetrachter pro Nutzung lizenziert, gemessen in analytischen Impressionen, während Ersteller und Explorer pro Benutzer definiert werden.

Eine analytische Impression wird erzeugt, wenn ein Usage Viewer (der ein Betrachter außerhalb Ihrer Organisation sein muss) auf eine oder mehrere eingebettete Analysen in (oder im Zusammenhang mit) Ihrer extern zugreifbaren Anwendung oder auf eine Pulse-Metrik zugreift. Zum Beispiel, wenn ein Viewer die folgenden Aktionen ausführt:

- Laden eines Dashboards.
- Laden eines Arbeitsblatts.
- Herunterladen oder Exportieren einer Visualisierung (Dashboard oder Arbeitsblatt) wie z. B. eines Bildes, einer PDF-Datei, eines PowerPoint oder einerTableau-Arbeitsmappe über die API oder die Benutzeroberfläche.
- Erhalt eines Abonnements.
- Erfolgreiche Anfragen nach Details von Pulse-Erkenntnissen. Eine erfolgreiche Detailanfrage kann entweder von Benutzern erfolgen, die mit der Pulse-Schnittstelle in Tableau interagieren, oder von eingebetteten Szenarien, in denen eine externe Anwendung Anforderungen an die Pulse Insights-API stellt.
- Abrufen einer Antwort auf eine VizQL-Datendienstanforderung.

**Hinweis:** Tableau Pulse wird bei der Veröffentlichung für nutzungsbasierte Websites verfügbar sein und im Juni 2024 mit der Messung analytischer Impressionen beginnen.

Site-Administratoren werden [per E-Mail monatliche Übersichten](https://help.salesforce.com/s/articleView?id=000390885&type=1) erhalten, die sie über den Verbrauch analytischer Impressionen informieren, damit sie ihren Verbrauch verfolgen und ihr Budget verwalten können. Sie können auch jederzeit Nutzungsmetriken von Ihren Account-Managern anfordern, um die Nutzung zu überwachen.

### Kapazitätsbasiertes Lizenzmodell

Seit Juli 2026 können Kunden, die den Zugriff auf ihre Analysen erweitern möchten, im Rahmen des kapazitätsbasierten Lizenzmodells kapazitätsbasierte Einheiten erwerben.

In einem kapazitätsbasierten Lizenzmodell werden Viewer-Anwender nicht pro Benutzerkonto lizenziert. Stattdessen können Sie kapazitätsbasierte Viewer-Blöcke erwerben, die bestimmen, wie viele gleichzeitige Benutzerzugriffe Ihre Tableau Cloud-Umgebung unterstützen kann. Bei diesem Modell ist die Anzahl der Viewer-Benutzerkonten, die Sie zu Tableau Cloud hinzufügen können, nicht begrenzt.

Creator- und Explorer-Anwender werden weiterhin pro Benutzer und Monat lizenziert. Pro Bereitstellung ist mindestens eine Creator-Lizenz erforderlich, um kapazitätsbasierte Viewer-Blöcke erwerben zu können. Eine Bereitstellung kann entweder kapazitätsbasierte oder rollenbasierte Viewer-Lizenzierung verwenden, aber nicht beides.

Jeder kapazitätsbasierte Viewer-Block definiert Limits für die folgenden Aktionstypen. Diese Typen können sich im Zuge der Weiterentwicklung unserer Infrastruktur ändern.

**Visualisierungsaktionen:**

- Öffnen und Aktualisieren von Dashboards und Ansichten
- VDS-API-Aufrufe (VizQL Data Service)
- Erkunden von Pulse-Metriken
- Aufrufe der Pulse Insights-API

**Hintergrundaktionen:** 

- Gleichzeitige Extraktaktualisierungen
- Extrakt-API-Aufrufe
- Veröffentlichungs-API-Aufrufe
- Parallele Abonnements
- Geplante Pulse-Zusammenfassungen

Die kapazitätsbasierte Lizenzierung ist in den Editionen Standard, Enterprise, Cloud+ und Tableau+ verfügbar. Kapazität wird auf Mandantenebene bereitgestellt und kann von Tableau Cloud-Administratoren in Tableau Cloud Manager (TCM) einzelnen Sites zugewiesen werden. Weitere Informationen zu spezifischen Kapazitätstypen und Limits finden Sie unter [Kapazität von Tableau Cloud](https://help.tableau.com/current/online/de-de/to_site_capacity.htm).

## "Eingebettete Analytics"

Das Tableau-Angebot "Eingebettete Analytics" ist eine Lizenz mit eingeschränkter Nutzung für Tableau Cloud, die Kunden zur Verfügung gestellt wird, die Tableau Cloud\-Analysen in eine extern zugreifbare Lösung einbetten möchten, um Tableau-Inhalte und -Einblicke für Kunden außerhalb ihrer Organisation bereitzustellen.

**Hinweis:** "Eingebettete Analytics"-Lizenzen können nicht in der gleichen Umgebung als Lizenzen mit vollem Funktionsumfang verwendet werden. Um zu einer "Eingebettete Analytics"-Lizenz zu wechseln, deaktivieren Sie zunächst Ihre vorhandenen Vollnutzungslizenzen und aktivieren Sie dann die "Eingebettete Analytics"-Lizenz.

Betrachten Sie beispielsweise eine Organisation, die einen Dienst ausführt, in dem sie Verbraucherdaten analysieren und Berichte über Verhaltensmuster in Bezug auf verschiedene demografische Verbraucher generieren. In diesem Szenario unterstützt Tableau Cloud eine bestimmte proprietäre Anwendung mit dem Titel „Demographics Analyzer“ und stellt eine Verbindung mit exportierten TXT-Dateien und einer SQL-Datenbank her. Die Organisation stellt Visualisierungen für ihre Kunden auf einem sicheren Portal zur Verfügung, bei dem sich Kunden anmelden, um ihr Konto zu verwalten und die Ergebnisse anzuzeigen. Endbenutzer werden durch das Konto, das sie für den Zugriff auf das Portal verwenden, eindeutig identifiziert.

Um die Lizenz zu überprüfen, wenden Sie sich an [Kundenerfolg](https://www.tableau.com/de-de/support/customer-success).

## Lizenzeditionen

Lizenzeditionen umfassen eine Reihe von Features und Funktionen, auf die die Benutzer Anspruch haben. Lizenzeditionen können innerhalb einer Bereitstellung nicht gemischt werden, d. h. alle Benutzer einer Bereitstellung müssen über dieselbe Lizenzedition verfügen. Berücksichtigen Sie bei der Auswahl Ihrer Lizenzversion die Anforderungen Ihrer gesamten Bereitstellung.

### Tableau Cloud-Lizenzeditionen

- #### Tableau Standard Edition-Lizenz
    
    Die Tableau Standard Edition ist die Tableau Cloud-Basisedition. Sie bietet Zugriff auf Tableau Cloud für jeden lizenzierten Benutzer, dazu Governance, Zusammenarbeit, Datenvorbereitung und Visual Analytics.
- #### Tableau Enterprise Edition-Lizenz
    
    Die Enterprise Edition ist für anspruchsvolle Geschäftsumgebungen in Tableau Cloud konzipiert. Sie eignet sich ideal für Organisationen, die erweiterte Administrations-, Sicherheits- und Datenmanagementfunktionen benötigen, um auf mehr Benutzer in komplexeren Datenumgebungen skalieren und Unternehmensstandards erfüllen zu können.
    
    Weitere Informationen und eine Liste der in Tableau Enterprise enthaltenen Funktionen finden Sie unter [Über Tableau Enterprise](https://help.tableau.com/current/online/de-de/to_tab_enterprise_features.htm).
- #### Tableau Cloud+ Edition-Lizenz
    
    Die Tableau+-Edition ist ausschließlich für Tableau Cloud verfügbar. Sie ist perfekt auf die umfassende Einführung KI-gestützter Selfservice-Analysen zugeschnitten. Sie beinhaltet Premiumfeatures, die auf größere oder komplexere Bereitstellungen zugeschnitten sind, wie z. B. Premium-KI-Funktionalität mit Tableau Agent, ein 50-Sites-Limit, Versionsvorschau und Premier Success für Tableau Cloud.
    
    Weitere Informationen und eine Liste der in Tableau Cloud+ Edition enthaltenen Funktionen finden Sie unter [Über Tableau Cloud+ Edition](https://help.tableau.com/current/online/de-de/to_tab_cloud_plus_features.htm).
- #### Tableau+ Bundle-Lizenz
    
    Tableau+ Bundle ist für Tableau Cloud verfügbar. Sie beinhaltet agentische Analysen mit Tableau Next und die Lizenz für die Tableau Cloud+ Edition.
    
    Weitere Informationen und eine Liste der in Tableau+ Bundle enthaltenen Funktionen finden Sie unter [Über Tableau+ Bundle](https://help.tableau.com/current/online/de-de/to_tab_plus_features.htm).

### Tableau Server-Lizenzeditionen

- #### Tableau Standard Edition-Lizenz
    
    Die Tableau Standard Edition ist die Tableau Server-Basisedition. Sie bietet Zugriff auf Tableau Server für jeden lizenzierten Benutzer, dazu Governance, Zusammenarbeit, Datenvorbereitung und Visual Analytics.
- #### Tableau Enterprise Edition-Lizenz
    
    Die Enterprise Edition ist für anspruchsvolle Geschäftsumgebungen in Tableau Server. Sie eignet sich ideal für Organisationen, die erweiterte Administrations-, Sicherheits- und Datenmanagementfunktionen benötigen, um auf mehr Benutzer in komplexeren Datenumgebungen skalieren und Unternehmensstandards erfüllen zu können.
    
    Weitere Informationen und eine Liste der in Tableau Enterprise enthaltenen Funktionen finden Sie unter [Über Tableau Enterprise](https://help.tableau.com/current/online/de-de/to_tab_enterprise_features.htm).
- #### Tableau Server+ Edition-Lizenz
    
    Die Server+-Edition wurde für Unternehmen konzipiert, die die volle Leistungsfähigkeit von Tableau Server nutzen und gleichzeitig von der Flexibilität und Intelligenz profitieren möchten, um ihre Nutzung weiter zu skalieren. Diese Lizenz ist ideal für Unternehmen, die erweiterte Bereitstellungsumgebungen (1 Produktions- und bis zu 6 zusätzliche Nicht-Produktionsumgebungen für Tests), eine beschleunigte Einrichtung mit vorgefertigten Containern, und Premium-Erfolgsunterstützung benötigen, um die betriebliche Akzeptanz und den Wert für das gesamte Unternehmen zu maximieren.
    
    Weitere Informationen und eine Liste der in Tableau Server+ Edition enthaltenen Funktionen finden Sie unter [Über Tableau Server+](https://hilfe.tableau.com/aktueller/online/de-de/tab_server_plus_features.htm "Link zur Themenseite zu Funktionen von Tableau Server+") in der Tableau Cloud-Hilfe.

## Private Connect-Lizenzierung

Wenn Sie über Tableau Cloud mit einer Tableau Enterprise oder Tableau Cloud+ Edition oder über Tableau Cloud+ verfügen, können Sie Private Connect als Add-on-Lizenz erwerben. Sie benötigen für jede private Verbindung eine Add-on-Lizenz.

Sie müssen auch Datennutzungsblöcke erwerben, um Daten über die private Verbindung zu senden und zu empfangen. Die Datennutzung über private Verbindungen wird pro Terabyte abgerechnet.

Monatliche Zusammenfassungen der Nutzung werden wie in [Häufig gestellte Fragen zur monatlichen Kontozusammenfassung](https://help.salesforce.com/s/articleView?id=000390885&type=1)beschrieben gesendet. Cloud-Administratoren, die häufigere und detailliertere Statistiken wünschen, können das [Aktivitätsprotokoll](https://help.tableau.com/current/online/de-de/activity_log_overview.htm) verwenden, um Informationen zur Datennutzung zu erhalten. Die Endpunkt-ID der privaten Verbindung, die in der Liste der privaten Verbindungen in Tableau Cloud Manager angezeigt wird, ist der `endpointID` in den Ereignissen im Aktivitätsprotokoll zugeordnet.

## Feature-Lizenzen

**Wichtig:** Ab dem 16. September 2024 sind Advanced Management und Datenmanagement nicht mehr als unabhängige Add-on-Optionen verfügbar. Advanced Management- und Datenmanagement-Funktionen sind nur verfügbar, wenn Sie diese zuvor erworben haben oder wenn Sie bestimmte Lizenzeditionen erwerben: Tableau Enterprise, Tableau Cloud+, oder Tableau+ Bundle (für Tableau Cloud verfpgbar), oder Tableau Enterprise oder Tableau Server+ (für Tableau Server verfügbar).

Feature-Lizenzen werden anders vertrieben als andere Lizenzen. Features mit unabhängigen Lizenzen müssen für jeden Benutzer in der Bereitstellung lizenziert werden.

Diese Funktionen werden jährlich lizenziert, und im Rahmen der Lizenzierung ist die Verfügbarkeit dieser Funktionen für die Benutzerbasis „alle oder keine“.

- Datenmanagement
- Advanced Management
- Login-basierte Lizenzverwaltung

**Hinweis:** Bei aktualisierungsfähigen Abonnementlizenzen (USL) sind sowohl Features als auch Rollen in einer einzigen Lizenz enthalten. Sie brauchen nicht mehr mehrere Lizenzen und Produktschlüssel für unterschiedliche Features und zugehörige Rollen zu aktivieren.

### Datenmanagement

Die Lizene für Datenmanagement enthält Tableau Catalog und Tableau Prep Conductor. Weitere Informationen finden Sie unter [Über Datenmanagement](https://help.tableau.com/current/online/de-de/dm_overview.htm).

### Advanced Management

Tableau Cloud Advanced Management wird pro Bereitstellung lizenziert. Weitere Informationen über Advanced Management und die enthaltenen Funktionen finden Sie unter [Über Tableau Advanced Management in Tableau Cloud](https://help.tableau.com/current/online/de-de/itm_intro.htm).

### Login-basierte Lizenzverwaltung

Login-basierte Lizenzverwaltung (LBLM) vereinfacht die Lizenzierung für Tableau Desktop und Tableau Prep Builder. Anstatt dass Endbenutzer Produktschlüssel aktivieren müssen, können Cloud Creators Tableau Desktop und Tableau Prep Builder aktivieren und verwenden, indem Sie sich bei der Cloud-Site (LBLM) anmelden.

Weitere Information finden Sie unter [Aktivieren von Tableau mithilfe von Login-basierter Lizenzverwaltung](https://help.tableau.com/current/online/de-de/license_lblm.htm).