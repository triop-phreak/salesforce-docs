---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 68270a7eee9cfb2861959438ac77a989f0b7fdd464ce01e7b9d1a79f0ac5dc11
title: Tableau Agent in Dashboards
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd4a15c2ee368c9e72a0f14d66f659b2fbbbd34d4db9040399930f96b538d393
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Tableau Agent in Dashboards

**Hinweis**: Tableau Agent in Dashboards ist in Tableau Server ab Version 2026.3 verfügbar.Wenn Sie eine Verbindung zu Ihrem LLM-Anbieter über ein benutzerdefiniertes Gateway mit OAuth-Authentifizierung herstellen, wird Tableau Agent in Dashboards nicht unterstützt.Um Tableau Agent in Dashboards mit Tableau Server zu verwenden, müssen Sie sich für die Beta-Version entscheiden („Opt-in“).Weitere Informationen finden Sie unter [Aktivieren von KI in Ihrer Tableau Server-Site](https://help.tableau.com/current/server/de-de/sites_gai_server.htm).

Als Datenanalyst arbeiten Sie hart daran, Dashboards für Geschäftsanwender zusammenzustellen, damit diese schnell Erkenntnisse aus Daten gewinnen, um sich auf die wirklich wichtigen Dinge konzentrieren zu können.Es kann es jedoch einige Zeit dauern, bis diese Benutzer die richtigen Erkenntnisse gefunden haben, das Dashboard durchgestöbert haben, um die richtigen Daten zu finden, auf die sie sich konzentrieren können, oder bis sie überhaupt wissen, ob dieses Dashboard für sie geeignet ist.

Außerdem haben sie möglicherweise Fragen oder möchten bestimmte Datenpunkte näher untersuchen.Dies bedeutet dann Mehrarbeit – für Sie als Autor.

Lernen Sie Tableau Agent in Dashboards kennen, einen KI-Assistenten für Ihre Dashboard-Kunden.Tableau Agent kann eine Übersicht über die Daten in einem Dashboard bereitstellen und mit einem einfachen Klick schnell relevante Erkenntnisse zutage bringen.Benutzer können auch vertiefende Fragen zu den zugrunde liegenden Daten stellen, indem sie ihre Frage einfach in natürlicher Sprache in ein Textfeld eingeben.

Beim Erstellen eines Dashboards kann Tableau Agent Ihnen nicht helfen.Es kann jedoch eine kurze Zusammenfassung über das Dashboard bereitstellen, Erkenntnisse aus einem Diagramm ziehen und Fragen kurz und bündig mit Text und Tabellen beantworten.

![Tableau-Dasboard mit geöffnetem Tableau Agent-Bereich, in dem eine Übersicht, Erkenntnisse und Antworten auf Fragen angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_all_264.1.png)

## Was steckt da drin?

Tableau Agent in Dashboards beinhaltet 3 Funktionen:

- Dashboard-Übersicht
- Dashboard-Erkenntnisse
- Dashboard F&A

All diese Features behalten Ihre Sicherheit genau im Auge, indem Sie alle vorhandenen Tableau-Berechtigungen, Zugriffskontrollen und Sicherheiten auf Zeilenebene strikt einhalten.Benutzer können nur auf die Daten zugreifen, von denen Sie möchten, dass sie ihren Benutzern angezeigt werden.Um all diese Funktionen vollständig nutzen zu können, müssen Benutzern die Berechtigungen „KI-Zugriff“ und „Abfrage vollständiger Daten“ zugewiesen werden.Weitere Informationen finden Sie unter [Voraussetzungen](#Prerequisites).

### Dashboard-Übersicht

_Wird in Tableau Cloud (mit Tableau Cloud+ oder Tableau+) und Tableau Server ab Version 2026.3 (mit Tableau Server+) unterstützt_

Das Feature „Dashboard-Übersicht“ scannt die Visualisierungen in einem Dashboard und gibt eine Zusammenfassung zurück, die dem Betrachter verrät, worum es in dem Dashboard geht.Dies hilft Dashboard-Benutzern, Kontext zu dem Dashboard zu erhalten, sich schnell damit vertraut zu machen und herauszufinden, ob das Dashboard für sie geeignet ist.

Als Dashboard-Autor können Sie diese Funktion pro Dashboard aktivieren oder deaktivieren.Die Option zum Konfigurieren der Funktionen von Tableau Agent in Dashboards ist in Tableau Desktop und im Web in Tableau Cloud und Tableau Server verfügbar.

![Tableau-Dashboard mit geöffnetem Tableau Agent und einer Dashboard-Zusammenfassung.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_overview_264.1.png)

### Dashboard-Erkenntnisse

_Wird in Tableau Cloud (mit Tableau Cloud+ oder Tableau+) und Tableau Server ab Version 2026.3 (mit Tableau Server+) unterstützt_

Das Feature „Dashboard-Erkenntnisse“ erstellt eine Zusammenfassung der Erkenntnisse, die auf den Visualisierungen in dem Dashboard basiert.Auf nicht verwendete Felder in Ihrer Datenquelle greift das Feature weder zu noch nimmt es sie in die Erkenntnisse mit auf, die es präsentiert.Mit „Dashboard-Erkenntnisse“ können sich Dashboard-Benutzer schnell auf die Erkenntnisse konzentrieren, die am wichtigsten sind, in jeder einzelnen Visualisierung.

Als Autor können Sie Dashboard-Erzählungen für Verbraucher pro Dashboard aktivieren oder deaktivieren.Sie können die Dashboard-Erzählung auch so konfigurieren, dass bestimmte Arbeitsblätter ein- oder ausgeschlossen werden oder der Fokus nur auf bestimmte Arten von Erkenntnissen liegt.

Die Option zum Konfigurieren der Funktionen von Tableau Agent in Dashboards ist in Tableau Desktop und im Web in Tableau Cloud und Tableau Server verfügbar.

![Tableau-Dashboard mit geöffnetem Tableau Agent, der Erkenntnisse pro Visualisierung anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_insights_264.1.png)

Tableau Agent kann die folgenden Typen von Erkenntnissen erstellen:

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td><b>Erkenntnistyp</b></td><td><b>Definition</b></td></tr><tr><td>Konzentrierter Beitrag</td><td>Wird angezeigt, wenn eine kleine Anzahl von Dimensionselementen den Großteil (50 % oder mehr) des Beitrags zu einer Metrik ausmacht.</td></tr><tr><td>Wichtigste Treiber</td><td>Zeigt Werte für Dimensionselemente an, die sich am stärksten in die gleiche Richtung wie die beobachtete Änderung der Metrik geändert haben.</td></tr><tr><td>Aktueller Trend</td><td>Zeigt aktuelle Trends an, um die Änderungsrate, Richtung und Schwankungen des Metrikwerts zu kommunizieren.</td></tr><tr><td>Trendänderung</td><td>Zeigt neue Trends an, die deutlich vom aktuellen Trend abweichen.Diese Erkenntnisse vermitteln die Änderungsrate, Richtung und Schwankungen des Metrikwerts.</td></tr><tr><td>Schwächste Faktoren</td><td>Zeigt die niedrigsten Werte in einer Dimension für eine Metrik innerhalb eines bestimmten Zeitraums an.</td></tr><tr><td>Wichtigste Detraktoren</td><td>Zeigt Werte für Dimensionselemente an, die sich am stärksten in die entgegengesetzte Richtung zur beobachteten Änderung der Metrik geändert haben.</td></tr><tr><td>Unerwartete Werte (Ausreißer)</td><td>Zeigt an, wann der Wert einer Metrik für einen bestimmten Zeitraum höher oder niedriger als der erwartete Bereich ist, der auf historischen Beobachtungen der Metrik basiert.</td></tr></tbody></table>

### Dashboard F&A

Wird in Tableau Cloud (mit Tableau Cloud+ oder Tableau+) und Tableau Server ab Version 2026.3 (mit Tableau Server+) unterstützt

Wenn Sie eine Frage zu Ihrem Dashboard haben oder einfach nur tiefer in die Daten einsteigen möchten, ist „Dashboard F&A“ die Antwort.Mit den entsprechenden Berechtigungen können sogar Viewer-Benutzer eine Frage zu ihren Daten eingeben, und Tableau Agent fragt dann die zugrunde liegende Datenquelle ab.

Mit „Dashboard F&A“ können Sie in natürlicher Sprache Fragen nach dem Was und dem Warum stellen.Beispiel: „Welche medizinischen Einrichtungen in Kalifornien, die als Notdienste eingestuft werden, haben eine durchschnittliche Wartezeit von mehr als 90 Minuten?“.„Warum hat 'Kunde A' einen hohen negativen Gewinn?“.

Tableau Agent kann diese Fragen mithilfe der Datenquelle der Arbeitsmappe beantworten (unabhängig davon, ob diese veröffentlicht oder eingebettet ist).

Tableau Agent kann mit Text, Tabellen oder sogar einer Visualisierung antworten, und Sie können sich genauer ansehen, wie der Agent zu der Antwort gekommen ist.Das Feature „Dashboard F&A“ zeigt alle Argumentationsschritte an, mit denen Tableau Agent die Antwort gefunden hat, sowie eine Zusammenfassung der Daten, die der Agent dabei verwendet hat, sodass Sie sicher sein können, dass die Antwort korrekt ist.

Als Dashboard-Autor können Sie diese Funktion pro Dashboard aktivieren oder deaktivieren.Die Option zum Konfigurieren der Funktionen von Tableau Agent in Dashboards ist in Tableau Desktop und im Web in Tableau Cloud und Tableau Server verfügbar.

Sie können die Antwortqualität für Tableau Agent auch verbessern, indem Sie geschäftliche Einstellungen für Ihre Organisation hochladen (z. B. wie Ihr Unternehmen bestimmte Daten verwendet oder eine spezifische Terminologie für Ihr Unternehmen).Das Hochladen geschäftlicher Einstellungen wird derzeit nur in Tableau Cloud unterstützt.

Außerdem, wenn Ihre Organisation Tableau Knowledge verwendet, stellt Tableau Agent in Dashboard-F&A eine direkte Verbindung zu Ihrem Wissensgraphen her.Es wertet globale geschäftliche Einstellungen aus, die über den Graphen hinweg definiert sind, um seine Antworten zu steuern, während es automatisch alle von Ihnen hochgeladenen geschäftlichen Einstellungen auf Arbeitsmappenebene einliest.Weitere Informationen finden Sie unter [Verbessern der Antwortqualität für Dashboard-F&A](https://help.tableau.com/current/pro/desktop/de-de/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A) und [Über Tableau Knowledge](https://help.tableau.com/current/online/de-de/tableau_knowledge_about.htm).

**Hinweis**: Tableau Knowledge wird derzeit in Tableau Cloud unterstützt, bei einer Verbindung mit Tableau Server ist es nicht verfügbar.

![Tableau-Dashboard mit einer Antwort von Tableau Agent.](/tableau/current/de-de/public/desktop/de-de/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent und Vertrauen

_Gilt nur für Tableau Cloud_

Tableau Agent basiert auf der [Einstein-Vertrauensebene](https://help.tableau.com/current/tableau/de-de/tableau_gai_einstein_trust_layer.htm) und übernimmt von ihr alle Sicherheits-, Governance- und Vertrauensfunktionen.Wenn Sie mit Tableau Agent interagieren, werden weder an das LLM (Large Language Model) gesendete Daten im LLM gespeichert noch werden jemals Kundendaten dazu verwendet, das Modell zu trainieren.

Mit der Einstein-Vertrauensebene können personenbezogene Daten (PII) mithilfe von musterbasierter Datenmaskierung maskiert werden, bevor sie an das LLM gesendet werden.PII werden mithilfe von Methoden des maschinellen Lernens und Mustervergleichs in Prompts durch generische Token ersetzt und dann in der Antwort mit den Originalwerten demaskiert.Weitere Informationen zum Konfigurieren der Datenmaskierung finden Sie unter [Auswahl der zu maskierenden Daten](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5) in der Salesforce-Hilfe.Als zusätzliche Schutzebene garantiert die Einstein-Vertrauensebene, dass das LLM sowohl die Eingabeaufforderung als auch die Antwort vergisst, nachdem die Eingabeaufforderung und die Antwort vom LLM verarbeitet wurden.

### Tableau Server (Version 2026.3 und höher)

KI in Tableau-Features laufen, wenn mit Tableau Server verbunden, nicht über die Einstein-Vertrauensebene.Stattdessen werden Ihre Anfragen direkt an Ihren eigenen LLM-Anbieter gesendet, entweder direkt oder über ein benutzerdefiniertes Gateway.Dazu gehört auch die PII-Maskierung für verschiedene Sprachen.Sie sind dafür verantwortlich, sicherzustellen, dass dieser Dienst und Ihre Vereinbarung personenbezogene Daten in allen von Tableau Agent unterstützten Sprachen effektiv erkennen und schützen können.

## Aspekte bei der Abrechnung für Tableau Agent

**Hinweis**: Ab Oktober 2025 verbraucht KI in Tableau keine Einstein-Request-Credits mehr für die KI-Nutzung.Andere Dienste (wie beispielsweise Data 360-Dienste) können weiterhin andere Arten von Guthaben verbrauchen.Zu Data 360-Guthaben gehören Datendienst- und Flex-Guthaben.Die Art und Anzahl der verbrauchten Guthaben variiert je nach dem Guthabenmodell, das Sie für Ihre Salesforce-Organisation ausgewählt haben.Weitere Informationen finden Sie unter [Einstein Request & Flex Credit Rate Card Updates FAQ](https://help.salesforce.com/s/articleView?id=005197697&type=1) (Häufig gestellte Fragen zu Einstein Request und Neuigkeiten bei flexiblen Guthabenkarten) sowie unter [Überlegungen zur Abrechnung für Audit und Feedback](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) im Salesforce Help Center.

Wenn Sie bei einer Verbindung mit Tableau Cloud generative KI-Features verwenden, können dadurch Data 360-Guthaben verbraucht werden, falls Sie das Feature für Einstein-Datenerfassung und -speicherung („Audit-Trail“) im Rahmen Ihrer Einrichtung für KI in Tableau verwenden.Weitere Informationen finden Sie unter [Nutzung von KI in Tableau](https://help.tableau.com/current/tableau/de-de/tableau_gai_usage.htm).

Sie können Ihren Verbrauch von Credits in Ihrer Salesforce-Organisation mithilfe vorgefertigter Dashboards und der digitalen Geldbörse anzeigen, oder Sie stellen in Tableau eine Verbindung zu Ihren Data 360-Daten her und erstellen Visualisierungen, die die Daten aus den Tabellen der digitalen geldbörse verwenden. Weitere Informationen finden Sie unter [Anzeigen des Verbrauchs von Credits](https://help.tableau.com/current/tableau/de-de/tableau_gai_usage_view.htm).

Wenn Sie eine Verbindung zu Tableau Agent in Tableau Server herstellen, werden Sie die Instanz Ihres eigenen LLM-Anbieters verwenden.Da Ihre Daten über diese dedizierte Verbindung fließen, durchlaufen Ihre Anfragen nicht die Einstein-Vertrauensebene, und es fallen keine damit verbundenen Kosten an.Ihre Nutzung wird direkt in Rechnung gestellt, gemäß Ihrer Vereinbarung mit Ihrem jeweiligen LLM-Anbieter.

## Voraussetzungen

Bevor Sie Tableau Agent in Tableau-Dashboards verwenden können, müssen die folgenden Voraussetzungen erfüllt sein:

- Stellen Sie eine Verbindung zu einer Tableau Cloud+-, einer Tableau+-Cloud-, einer Tableau Cloud-Test-Site oder zu Tableau Server (Version 2026.3 und höher) mit Server+ her.
- (Admin) Stellen Sie sicher, dass die Site-Einstellung „KI in Tableau“ für Tableau Agent in Dashboards aktiviert ist.Weitere Informationen finden Sie unter [Aktivieren von KI für Ihre Tableau Cloud-Site](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm).
- (Administrator, Projektleiter oder Inhaltseigentümer) Gewähren Sie Ihren Dashboard-Benutzern die Arbeitsmappenberechtigungen „KI-Zugriff“ und „Abfrage vollständiger Daten“.Wenn diese Option aktiviert ist, können Tableau Cloud-Benutzer den Zugriff auch direkt über Tableau Agent in der Arbeitsmappe anfordern.Weitere Informationen finden Sie unter [Konfigurieren von KI in Tableau](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#configure-ai-in-tableau) und [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm#DashboardAgent).
- (Autor) Verwenden Sie die Tableau Agent-[Checkliste für Best Practices](https://help.tableau.com/current/online/de-de/web_author_einstein_best_practice.htm), um sicherzustellen, dass Ihre Datenquelle, Arbeitsmappen und Ihr Dashboard für Tableau Agent optimiert sind.
- (Autor) Erstellen Sie eine Datei mit Geschäftseinstellungen (.txt- oder .md), damit Tableau Agent Ihre Geschäftsdaten, -praktiken und -terminologie besser verstehen kann.Weitere Informationen finden Sie unter [Verbessern der Antwortqualität für Dashboard F&A](https://help.tableau.com/current/pro/desktop/de-de/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

## Wer kann dies tun?

Was Sie mit Tableau Agent in Dashboards tun können, wird von Ihrer Site-Rolle abhängen.

- **Creator** und **Site-Admin Creator**: Sie können Tableau Agent in Dashboards im Erstellungs- und Anzeigemodus sehen und verwenden.Im Erstellungsmodus konfigurieren Sie Einstellungen.
- **Explorer (kann veröffentlichen**) und **Site-Admin Explorer**: Sie können Tableau Agent in Dashboards im Erstellungs- und Anzeigemodus sehen und verwenden.Im Erstellungsmodus konfigurieren Sie Einstellungen.
- **Explorer**: Sie können Tableau Agent in Dashboards im Anzeigemodus sehen und verwenden.
- **Viewer**: Sie können Tableau Agent in Dashboards im Anzeigemodus sehen und verwenden.„KI-Zugriff“ und die Arbeitsmappenberechtigung „Abfrage vollständiger Daten“ sind erforderlich.

## Andere Artikel in diesem Abschnitt