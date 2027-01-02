---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 30bf4f183d1093283d73136dc05540fcb6427144de283a9b5ca6b0b7ab4fcf0e
title: Einrichten Ihrer Site für Tableau Pulse
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/pulse_set_up.md
canonical_url: https://help.tableau.com/current/online/de-de/pulse_set_up.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 920cb1f0a45ad51b62a89fe8eb46970d4ed76826b2b284128b16200429da5132
description: Set up your Tableau Cloud site for Tableau Pulse and learn how to control governance for metrics.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Einrichten Ihrer Site für Tableau Pulse

Tableau Pulse bietet Benutzern direkt in ihrem Arbeitsablauf personalisierte Einblicke in die für sie wichtigen Kennzahlen.Benutzer mit einer Site-spezifischen Rolle „Creator“, „Site Administrator Explorer“ oder „Explorer (kann veröffentlichen)“ können Metrikdefinitionen hinzufügen, und alle Benutzer können Metriken folgen, um Erkenntnisse zu gewinnen und sich über Änderungen an den Daten zu informieren.Informationen zu Definitionen, Metriken und deren Erstellung finden Sie unter [Erstellen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm).Informationen darüber, wie Zuschauer mit Metriken interagieren, finden Sie unter [Untersuchen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm).

![Pulse-Homepage](/tableau/current/de-de/online/de-de/Img/pulse_home.png)

Benutzer, die Metriken verfolgen, erhalten regelmäßig Zusammenfassungen mit Einblicken in ihre Daten per E-Mail oder in Slack.Mit Tableau Pulse können Benutzer, die nicht regelmäßig auf Tableau zugreifen, ihre Daten verstehen, ohne den Ort verlassen zu müssen, an dem sie normalerweise arbeiten.Wenn diese Benutzer mehr erfahren möchten, können sie eine Metrik in Tableau Cloud besuchen, um an einer geführten Self-Service-Datenanalyse teilzunehmen und zu sehen, wie sich verschiedene Faktoren auf ihre Daten auswirken.

## Bereitstellen von Tableau Pulse für Ihre Site

Die Site-Einstellung zum Bereitstellen von Tableau Pulse ist standardmäßig deaktiviert.Wenn Sie Tableau Pulse bereitstellen, können Sie es für eine einzelne Benutzergruppe oder für alle Benutzer auf Ihrer Site aktivieren.Sie könnten beispielsweise Tableau Pulse kontrolliert einführen und nur für eine einzelne Gruppe aktivieren, damit eine Untergruppe von Benutzern die Software erkunden und bewerten kann, bevor Sie sie Ihrer gesamten Organisation zur Verfügung stellen.Informationen zum Erstellen einer Benutzergruppe für Tableau Pulse finden Sie unter [Erstellen einer Gruppe und Hinzufügen von Benutzern zu dieser Gruppe](https://help.tableau.com/current/online/de-de/to_add_users_groups.htm).

Um Tableau Pulse bereitzustellen, besuchen Sie die Einstellungsseite für Ihre Site.

1. Wählen Sie im Hauptnavigationsmenü von Tableau Cloud die Option Einstellungen aus.
2. Wählen Sie unter „Tableau Pulse“ > „Bereitstellung“ die Option Tableau Pulse aktivieren aus.
3. Wählen Sie, ob Tableau Pulse für alle Benutzer oder nur für eine bestimmte Gruppe aktiviert werden soll.
4. Wenn Sie Tableau Pulse auf eine Gruppe beschränken möchten, wählen Sie die entsprechende Gruppe aus.
5. Wählen Sie Speichern aus.

Benutzer, die keinen Zugriff haben, erhalten beim Aufrufen einer Tableau Pulse-URL eine Nachricht, die sie darüber informiert.Wenn Sie Tableau Pulse auf eine Gruppe beschränken, ist diese Gruppe die einzige, die verfügbar ist, wenn Sie nach Followern suchen, selbst wenn diese Benutzer Teil einer anderen Gruppe sind.

### API-Verfügbarkeit von Tableau Pulse

Die Beschränkung von Tableau Pulse auf eine bestimmte Gruppe wird auf externer API-Ebene nicht unterstützt.Wenn die Site-Einstellung vollständig deaktiviert ist, ermöglicht die API Benutzern keinen Zugriff auf Tableau Pulse.Wenn die Site-Einstellung für Tableau Pulse aktiviert ist, können alle Benutzer darauf zugreifen, wenn Tableau Pulse über die API aufgerufen wird, z. B. in eingebetteten Szenarien, unabhängig davon, ob die Nutzung auf eine bestimmte Gruppe beschränkt ist.Weitere Informationen zur Verwendung der API für Tableau Pulse finden Sie unter [Einbetten von Tableau Pulse](https://help.tableau.com/current/api/embedding_api/de-de/docs/embedding_api_pulse.html) und [REST-API-Methoden für Tableau Pulse](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_pulse.htm).

### Stoppen von Digests, die für Benutzer ohne Zugriff bestehen bleiben

Nachdem Sie Tableau Pulse zum ersten Mal bereitgestellt haben, werden die Dienste, die Datenquellen abfragen und Metrik-Digests senden, weiterhin ausgeführt, unabhängig davon, ob die Site-Einstellung aktiviert oder deaktiviert ist.In der Site-Einstellung wird gesteuert, ob Tableau Pulse im Navigationsmenü angezeigt wird und ob Benutzer auf die Startseite von Tableau Pulse und einzelne Metrikseiten zugreifen können.

Da die Dienste für Tableau Pulse weiterhin ausgeführt werden, erhalten alle Benutzer, die zuvor Zugriff hatten und Metriken verfolgten, Digests für diese Metriken. Dies ist auch dann der Fall, wenn Sie den Zugriff auf eine Gruppe beschränken und diese Benutzer nicht Teil dieser Gruppe sind, oder diese Benutzer aus der Gruppe, die Zugriff auf Tableau Pulse hat, entfernen.Wenn diese Benutzer versuchen, die Links zu Metriken zu öffnen, die in Digests gesendet werden, erhalten sie eine Benachrichtigung, dass sie keinen Zugriff auf Tableau Pulse haben. Diese Benutzer können das Verfolgen dieser Metriken aber nicht aufheben.

Um zu verhindern, dass Benutzer, die nicht auf Tableau Pulse zugreifen können, Digests erhalten, entfernen Sie diese Benutzer aus den Metriken, denen sie folgen.Tun Sie dies, bevor Sie Tableau Pulse deaktivieren oder auf eine kleinere Gruppe von Benutzern beschränken, damit diese Benutzer keine Digests mit Links zu Metriken erhalten, auf die sie nicht zugreifen können.

## Einrichten Ihrer Site

Als Tableau-Administrator können Sie Ihren Benutzern helfen, Tableau Pulse optimal zu nutzen.Bevor Ihre Benutzer mit der Verwendung beginnen, prüfen Sie, ob die für Metriken erforderlichen Daten verfügbar sind, und aktivieren Sie optionale Funktionen.

- Stellen Sie sicher, dass auf Ihrer Website veröffentlichte Datenquellen vorhanden sind, aus denen Benutzer Metriken erstellen können.Informationen zu den spezifischen Datenanforderungen für Metriken finden Sie unter [Einrichten Ihrer Daten für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_data_source_requirements.htm).Um sicherzustellen, dass Benutzer auf die Daten zugreifen können, lesen Sie [Verstehen der Governance für Tableau Pulse](#permissons).
- Verbinden Sie Ihre Tableau-Site mit Slack, wenn Sie möchten, dass Ihre Benutzer Tableau Pulse-Digests in Slack erhalten.Weitere Informationen finden Sie unter [Integrieren von Tableau in einen Slack-Workspace](https://help.tableau.com/current/online/de-de/slack_admin.htm).
- Aktivieren Sie KI in Tableau, wenn Sie möchten, dass Ihre Benutzer personalisierte Zusammenfassungen der Erkenntnisse sehen.Weitere Informationen finden Sie unter [KI in Tableau für Tableau Pulse](#tableau-ai).

Die alte Metrikfunktion wurde im Februar 2024 in Tableau Cloud eingestellt.Alle alten Metriken auf Ihrer Website werden nicht auf Tableau Pulse übertragen.Wenn Sie alte Metriken hatten, notieren Sie sich die Datenquelle, die Kennzahl und die Zeitdimension und erstellen Sie sie dann in Tableau Pulse neu.Weitere Informationen zu alten Metriken finden Sie unter [Erstellen von Metriken und Fehlerbehebung bei Metriken (veraltet)](https://help.tableau.com/current/online/de-de/metrics_create.htm).

## Verstehen der Governance für Tableau Pulse

Der Zugriff auf Tableau Pulse und seine Funktionen wird durch eine Kombination aus Einstellungen und Berechtigungen gesteuert.

- Die Site-Einstellungen steuern den Zugriff auf Tableau Pulse und die Anzeige von Funktionen, die generative KI verwenden.Siehe [Bereitstellen von Tableau Pulse für Ihre Site](#site-setting) und [KI in Tableau für Tableau Pulse](#tableau-ai).
- Die Möglichkeit, Metriken anzuzeigen und Metrikdefinitionen zu erstellen, wird durch Berechtigungen für Datenquellen und die Authentifizierung für die Daten selbst gesteuert.Siehe [Berechtigungen für die Ansicht von Metriken](#permissions-viewing).
- Über die Einstellungen für Metrikdefinitionen wird gesteuert, wer Metrikdefinitionen und Ziele bearbeiten oder löschen kann.Siehe [Berechtigungen zum Bearbeiten von Metriken und Zielen](#permissions-editing).

### Auswirkungen von Site-spezifischen Rollen auf den Tableau Pulse-Zugriff

Benutzer müssen die Site-spezifische Rolle „Creator“, „Site Administrator Explorer“ oder „Explorer (kann veröffentlichen)“ haben, um Metrikdefinitionen in Tableau Pulse erstellen, bearbeiten oder löschen zu können.Es gibt keine Beschränkungen von Site-spezifischen Rollen zum Erstellen und Anzeigen von Metriken, zum Folgen und Hinzufügen von Followern zu Metriken oder zum Festlegen und Bearbeiten von Zielen für Metriken.Benutzer mit Site-spezifischen Rollen, die eine Aktion nicht zulassen, können diese Aktion nicht ausführen, unabhängig von den ihnen erteilten Berechtigungen.

### Berechtigungen für die Ansicht von Metriken

Metriken in Tableau Pulse sind nicht Teil der Projektinhaltshierarchie in Tableau Cloud und unterliegen keinen inhaltsbasierten Berechtigungen. Dies bedeutet, dass Sie einem Benutzer nicht die Berechtigung verweigern können, eine einzelne Metrik anzuzeigen.Durch Anpassen der Berechtigungen für eine veröffentlichte Datenquelle können Sie jedoch steuern, ob Benutzer Metriken basierend auf dieser Datenquelle anzeigen können.Die Daten, die Benutzer beim Anzeigen einer Metrik sehen, respektieren außerdem die auf die Datenquelle angewendete Sicherheit auf Zeilenebene.

Zum Anzeigen einer Metrik müssen Benutzer über Folgendes verfügen:

- Die Berechtigungsfunktionen „Verbinden“ und „Anzeigen“ für die veröffentlichte Datenquelle, mit der die Metrik verbunden ist.Weitere Informationen zu Berechtigungen finden Sie unter [Berechtigungsfunktionen und Vorlagen](https://help.tableau.com/current/online/de-de/permissions_capabilities.htm).
- Zugriff auf die Daten in der Datenquelle, mit der die Metrik verbunden ist.

Tableau Pulse fordert Benutzer nicht auf, sich bei der Datenbank oder der Datenverbindung für die Datenquelle anzumelden.Stattdessen muss eine der folgenden Bedingungen zutreffen, damit Benutzer die Metrikdaten sehen können:

- Das Anmeldeinformationen für die Datenquelle sind eingebettet.Weitere Informationen zu eingebetteten Anmeldeinformationen finden Sie unter [Einrichten von Anmeldeinformationen für den Zugriff auf Ihre veröffentlichten Daten](https://help.tableau.com/current/online/de-de/publishing_sharing_authentication.htm).
- Die Anmeldeinformationen des Benutzers werden mit Single Sign-On an die Datenquelle übergeben.
- Die Anmeldeinformationen des Benutzers werden für die Datenquelle gespeichert.Weitere Informationen finden Sie unter [Verwalten gespeicherter Anmeldeinformationen für Datenverbindungen](https://help.tableau.com/current/online/de-de/manage_stored_credentials.htm).
- Die Datenquelle erfordert keine Authentifizierung des Benutzers, um auf die Daten zuzugreifen.

Wenn Benutzer versuchen, eine Metrik anzuzeigen, für die sie nicht die erforderlichen Berechtigungen haben, wird ihnen die Meldung angezeigt, dass die Metrik nicht existiert oder dass sie keine Berechtigung haben, darauf zuzugreifen.

### Berechtigungen zum Erstellen von Metrikdefinitionen

Jeder Benutzer mit einer Site-spezifischen Rolle „Creator“, „Site Administrator Explorer“ oder „Explorer (kann veröffentlichen)“ kann Metrikdefinitionen erstellen.Sie können Benutzern zwar nicht die Möglichkeit zum Erstellen von Definitionen verweigern, Sie können aber die Datenquellen einschränken, mit denen Benutzer beim Erstellen von Metrikdefinitionen eine Verbindung herstellen können.

Um eine Metrikdefinition anhand einer Datenquelle zu erstellen, müssen Benutzer über die Berechtigungsfunktionen „Metrikdefinitionen erstellen“ für die Datenquelle verfügen.Sie müssen außerdem über dieselben Zugriffsrechte verfügen, die zum Anzeigen einer mit dieser Datenquelle verbundenen Metrik erforderlich sind.Weitere Informationen finden Sie unter [Berechtigungen für die Ansicht von Metriken](#permissions-viewing).

Wenn Sie möchten, dass Benutzer Metriken basierend auf einer Datenquelle anzeigen, aber nicht erstellen können, lassen Sie die Funktionen „Anzeigen“ und „Verbinden“ zu, verweigern Sie jedoch die Funktion „Metrikdefinition erstellen“.

### Berechtigungen für das Erstellen von Metriken

Es gibt keine Einstellung, mit der eingeschränkt werden kann, wer in Tableau Pulse Metriken erstellen kann. Es gibt auch keine Beschränkungen für Site-spezifische Rollen für die Erstellung von Metriken.Immer wenn ein Benutzer eine vorhandene Metrik filtert, wird eine neue Metrik erstellt, sofern nicht bereits eine mit dieser Filterkombination vorhanden ist.Solange Benutzer eine vorhandene Metrik anzeigen können, können sie durch Anpassen der Filter neue Metriken erstellen.

### Berechtigungen zum Bearbeiten von Metriken und Zielen

Sie können die Einstellungen einer Metrikdefinition anpassen, um zu steuern, wer die Metrikdefinition bearbeiten oder löschen kann und wer basierend auf dieser Definition Ziele für die Metriken festlegen, bearbeiten oder löschen kann.Beachten Sie, dass diese Einstellungen Benutzern nicht die Möglichkeit geben, eine Definition zu bearbeiten, wenn ihre Site-spezifische Rolle dies nicht zulässt.Tableau-Administratoren müssen nicht als „Editors“ hinzugefügt werden, da sie aufgrund ihrer Site-spezifischen Rolle alle Metrikdefinitionen und Ziele bearbeiten können.Weitere Informationen finden Sie unter [Einschränken der Bearbeitungsmöglichkeit von Definitionen und manuellen Zielen und Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#edit-permissions).

## Konfigurieren von Zusammenfassungen

Sie können steuern, wann und wo Benutzer Tableau Pulse-Zusammenfassungen und außerplanmäßige Benachrichtigungen erhalten sollen.

### Beschränken der Kanäle, auf denen Benutzer Zusammenfassungen erhalten können

Wählen Sie, ob Benutzer Zusammenfassungen und Benachrichtigungen per E-Mail, Slack oder Microsoft Teams erhalten dürfen.Diese Einstellungen wirken sich auf alle Benutzer auf einer Site aus.Benutzer können Kanäle in ihren individuellen Tableau Pulse-Einstellungen auch deaktivieren.

1. Wählen Sie im Hauptnavigationsmenü von Tableau Cloud die Option Einstellungen aus.
2. Wählen Sie unter „Tableau Pulse“ > „Zusammenfassung“ die Channels aus, über die Benutzer Zusammenfassungen erhalten können.
3. Wählen Sie Speichern aus.

Damit Benutzer Zusammenfassungen in Slack oder Microsoft Teams erhalten, müssen Sie Tableau mit diesen Anwendungen verbinden.Weitere Informationen finden Sie unter [Integrieren von Tableau in einen Slack-Workspace](https://help.tableau.com/current/online/de-de/slack_admin.htm) und [Einrichten der Tableau-App für Microsoft 365](https://help.tableau.com/current/online/de-de/teams_set_up.htm).

### Festlegen von Startzeitpunkt und Zeitplan der Zusammenfassung

Legen Sie den Zeitpunkt fest, zu dem Tableau Pulse mit der Generierung von Zusammenfassungen beginnen soll.Sie können auch den Wochentag und den Tag des Monats festlegen, wenn wöchentliche und monatliche Zusammenfassungen generiert werden.Diese Einstellungen sind nützlich, wenn Ihre Daten zu einem bestimmten Datum oder Zeitpunkt aktualisiert werden, sodass die Tableau Pulse-Zusammenfassungen die neuesten Daten enthalten.

1. Wählen Sie im Hauptnavigationsmenü von Tableau Cloud die Option Einstellungen aus.
2. Wählen Sie in „Tableau Pulse“ > „Zeitplan der Zusammenfassungen“ für die Startzeit der Zusammenfassungen eine Uhrzeit aus.Die Startzeit ist der Zeitpunkt, zu dem Tableau Pulse mit dem Generieren von Zusammenfassungen beginnt – nicht der Zeitpunkt, zu dem die Zusammenfassungen gesendet werden.Das Generieren und Versenden von Zusammenfassungen kann mehr als eine Stunde dauern.
3. Wählen Sie für die Häufigkeit Wöchentlich und Monatlich den Wochentag und den Tag des Monats aus, an dem Tableau Pulse diese Zusammenfassungen generiert.
4. Wählen Sie Speichern aus.

## KI in Tableau für Tableau Pulse

KI in Tableau ist die generative, auf KI-basierende Technologie von Tableau.Tableau Pulse nutzt KI in Tableau, um folgende Funktionen bereitzustellen:

- Personalisierte Zusammenfassungen von Erkenntnissen für die von Ihnen verfolgten Metriken
- Verbesserter semantischer Abgleich für alle Sprachen bei „Fragen und Antworten“
- Tableau Agent in Pulse für eine gründliche, dialogorientierte Erkundung von Gruppen von Metriken und Erkenntnissen

Die Einstellungen für diese Funktionen sind standardmäßig deaktiviert. Sie müssen daher in Tableau Cloud jede Einstellung einzeln aktivieren, um sie verwenden zu können.

**Hinweis**: Die Einstellungen für KI in Tableau für Tableau Pulse sind unabhängig von der Einstellung zur Bereitstellung von Tableau Pulse. Deshalb werden durch die Aktivierung von Tableau Pulse nicht die Einstellungen für KI in Tableau aktiviert.

Tableau Pulse verwendet nicht die Daten Ihrer Site zum Training seiner generativen KI.Wenn KI in Tableau einen Prompt verarbeitet, um eine Erkenntniszusammenfassung oder -übersicht zu erstellen, werden der Prompt und die Antwort nicht gespeichert.Ihre Daten werden nicht außerhalb von Tableau gespeichert und die einzigen Daten, die KI in Tableau sammelt, ist das freiwillige Feedback, das Benutzer zu ihren Erkenntniszusammenfassungen geben.Weitere Informationen dazu finden Sie unter [Generative Einstein-KI für Tableau](https://help.tableau.com/current/tableau/de-de/about_tableau_gai.htm).

### Aktivieren von Erkenntniszusammenfassungen für Metriken

Wenn Sie zwei oder mehr Metriken verfolgen, bietet Tableau Pulse eine Übersicht, damit Sie schnell die neuesten Erkenntnisse zu den für Sie interessanten Metriken erhalten.Sofern verfügbar, erscheint diese Übersicht der Erkenntnisse in Zusammenfassungen und auf der Homepage von Tableau Pulse.Weitere Informationen finden Sie unter [Zusammenfassungen von Erkenntnissen offenbaren interessante Metriken](https://help.tableau.com/current/online/de-de/pulse_insights_platform_insight_types.htm#insight-summaries-highlight-metrics-of-interest).

Die Einstellungen für KI in Tableau sind für Ihre Site standardmäßig deaktiviert.Aktivieren Sie diese Einstellungen, damit Ihre Benutzer ihre personalisierten Erkenntniszusammenfassungen sehen und sich einen schnellen Überblick über wichtige Änderungen an ihren Metriken verschaffen können.

**Hinweis**: Für diese Funktion ist keine Anmeldung bei Ihrer Salesforce-Organisation erforderlich.

1. Wählen Sie im Hauptnavigationsmenü von Tableau Cloud Einstellungen und dann die Registerkarte Allgemein aus.
2. Wählen Sie in „KI in Tableau“ die Option Tableau Pulse: Fasst die Erkenntnisse aus kritischen Kennzahlen zusammen aus.
3. Wählen Sie Speichern aus.

**Hinweis**: Die Einstellungen für KI in Tableau für Tableau Pulse sind unabhängig von der Einstellung zur Bereitstellung von Tableau Pulse. Deshalb werden durch die Aktivierung von Tableau Pulse nicht die Einstellungen für KI in Tableau aktiviert.

Wenn Sie die „KI in Tableau“-Einstellung für Tableau Pulse aktivieren, wird Benutzern ein Hinweis angezeigt, der sie darüber informiert, dass generative KI falsche oder schädliche Antworten liefern kann.Benutzer haben die Möglichkeit, Feedback zur Qualität der Erkenntniszusammenfassungen zu geben, indem sie eine „Daumen hoch“- oder „Daumen runter“-Bewertung auswählen.

KI in Tableau für Tableau Pulse wird verwendet, um die Sprache für diese Erkenntniszusammenfassungen zu generieren. KI in Tableau wird aber nicht zur Identifizierung von Datenerkenntnissen verwendet. Außerdem wird durch Überprüfungen sichergestellt, dass in den Erkenntniszusammenfassungen keine Zahlen geändert werden.Die Erkenntnisse, die Tableau Pulse findet, basieren auf denselben Arten statistischer Modellierung, die zur Analyse von Daten im traditionellen Tableau-Visualisierungserlebnis verwendet werden.

### Aktivieren von verbessertem semantischem Abgleich für „F&A fragen“ in Tableau

Die Funktion „F&A fragen“ ermittelt Erkenntnisse auf Grundlage einer einzelnen Metrik und schlägt weitere Fragen vor.Sie können Ihre eigenen Fragen eingeben, die Zeitgranularität anpassen und Dimensionsfilter für die aktuelle Metrikansicht anwenden.Beispiele: „Umsatz in Kalifornien letzte Woche“, „Technologie im Detail“ oder „Die Werte gestern?“Weitere Informationen finden Sie unter [Stellen Sie Fragen und gewinnen Sie Erkenntnisse in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm) und [Wie Tableau Pulse in seiner F&A-Funktion NLP einsetzt, um für mehr Produktivität für alle zu sorgen](https://www.tableau.com/de-de/blog/how-tableau-pulse-approaches-nlp-with-qa).

Der verbesserte semantische Abgleich für „F&A fragen“ ist für Ihre Site standardmäßig deaktiviert.Aktivieren Sie diese Einstellung, um optimale semantische Ergebnisse zu erzielen, wenn Sie „F&A fragen“ verwenden, um eine einzelne Metrik in einer beliebigen Sprache zu untersuchen.

Durch Aktivieren dieser Einstellung wird bei der Verwendung von „Fragen und Antworten“ der semantische Abgleich für alle Sprachen verbessert.Wenn diese Einstellung aktiviert ist, werden Fragen und Erkenntnistexte im Zuge des Verarbeitungsprozesses zum semantischen Abgleich an OpenAI gesendet.Alle Aufrufe von OpenAI erfolgen über die [Einstein-Vertrauensebene](https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_layer.htm&type=5).

**Hinweis**: Für diese Funktion ist keine Anmeldung bei Ihrer Salesforce-Organisation erforderlich.

1. Wählen Sie im Hauptnavigationsmenü von Tableau Cloud Einstellungen und dann die Registerkarte Allgemein aus.
2. Wählen Sie unter „KI in Tableau“ die Option Tableau Pulse: Erzielt bessere semantische Übereinstimmungen mit Erkenntnissen in jeder Sprache, wenn Fragen gestellt werden aus.
3. Wählen Sie Speichern aus.

**Hinweis**: Die Einstellungen für KI in Tableau für Tableau Pulse sind unabhängig von der Einstellung zur Bereitstellung von Tableau Pulse. Deshalb werden durch die Aktivierung von Tableau Pulse nicht die Einstellungen für KI in Tableau aktiviert.

Wenn Sie die „KI in Tableau“-Einstellung für Tableau Pulse aktivieren, wird Benutzern ein Hinweis angezeigt, der sie darüber informiert, dass generative KI falsche oder schädliche Antworten liefern kann.Benutzer haben die Möglichkeit, Feedback zur Qualität der Erkenntnisse zu geben, die als Antworten geliefert werden, indem sie eine „Daumen hoch“- oder „Daumen runter“-Bewertung auswählen.

### Aktivieren von Tableau Agent in Pulse

Tableau Agent in Pulse nutzt KI in Tableau, um Ihre Analyse über einzelne Metriken hinaus zu erweitern und Verbindungen zwischen Gruppen von Metriken zu offenbaren.Weitere Informationen finden Sie unter [Stellen Sie Fragen und gewinnen Sie Erkenntnisse in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm).Tableau Agent in Pulse ist eine Funktion von Tableau+. Sie können Tableau Agent in Pulse für eine begrenzte Zeit kostenlos testen.Weitere Informationen finden Sie unter [Ausprobieren von Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/tableau_gai_trial.htm).

**Hinweis:** Das Feature „Erweiterte Fragen und Antworten (Erkunden)“ wurde in Pulse in Tableau Agent umbenannt.Die Funktionalität bleibt gleich.Nur der Name hat sich geändert.

Tableau Agent in Pulse ist für Ihre Site standardmäßig deaktiviert.Aktivieren Sie diese Einstellung, um eine dialogorientierte Frage- und Antwort-Umgebung basierend auf Metrikgruppen in Tableau Pulse zu ermöglichen.

**Wichtig:** Für die Verwendung von Tableau Agent in Pulse muss eine Salesforce-Organisation mit Tableau Cloud verbunden sein.Die Verbindungseinstellungen befinden sich am Anfang des Abschnitts „KI in Tableau“ in den allgemeinen Einstellungen in Tableau Cloud.Außerdem muss die generative Einstein-KI in Salesforce für die von Ihnen ausgewählte Salesforce-Organisation eingerichtet sein.

Damit Tableau Agent in Pulse in Tableau Cloud verfügbar ist, müssen Sie sowohl in Salesforce als auch in Ihrer Tableau Cloud-Site Konfigurationsänderungen vornehmen.Befolgen Sie die Anweisungen für das mehrstufige Verfahren unter [Konfigurieren von Tableau Cloud-Sites für KI](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai).

Für die Testversion von Tableau Agent in Pulse ist keine dedizierte Verbindung zu einer Salesforce-Organisation erforderlich.Informationen zum Starten der Testversion finden Sie unter [Starten Ihrer Testversion von Tableau Agent in Pulse](https://help.tableau.com/current/online/de-de/tableau_gai_trial.htm#start-trial).

1. Befolgen Sie die Anweisungen im Hilfethema [Konfigurieren von Tableau Cloud-Sites für KI](https://help.tableau.com/current/online/de-de/setup_tabAI_site_setting.htm#configure-tableau-cloud-sites-for-ai).
2. Wählen Sie im Hauptnavigationsmenü von Tableau Cloud Einstellungen und dann die Registerkarte Allgemein aus.
3. Suchen Sie unter „KI-Einstellungen nach Feature“ die Zeile für Tableau Agent in Pulse: Gewinnen Sie mit Konversationsanalysen tiefere Einblicke.
4. Wählen Sie im Aktionsmenü (...) den Eintrag Einschalten aus.Um das Feature nur für bestimmte Benutzergruppen zu aktivieren, wählen Sie Benutzerzugriff aus, und wählen Sie dann die Gruppen aus, denen Sie Zugriff erlauben möchten.
5. Wählen Sie Speichern aus.

**Hinweis**: Die Einstellungen für KI in Tableau für Tableau Pulse sind unabhängig von der Einstellung zur Bereitstellung von Tableau Pulse. Deshalb werden durch die Aktivierung von Tableau Pulse nicht die Einstellungen für KI in Tableau aktiviert.

Wenn Sie eine „KI in Tableau“-Einstellung für Tableau Pulse aktivieren, wird Benutzern ein Hinweis angezeigt, dass generative KI falsche oder schädliche Antworten liefern kann.

## Deaktivieren der personalisierten Rangordnung der Erkenntnisse

Die Einstellung „Personalisierte Rangordnung der Erkenntnisse“ ist für Ihre Tableau-Site standardmäßig aktiviert.Wenn diese Einstellung aktiviert ist, können Benutzer mit „Daumen hoch“ oder „Daumen runter“ Feedback zu Erkenntnissen geben.Dieses Feedback wird dann von der Erkenntnisplattform von Tableau Pulse verwendet, um die einem Benutzer angezeigten Erkenntnisse weiter zu personalisieren und zu bewerten.Diese Einstellung ist unabhängig von der Einstellung zum Bereitstellen von Tableau Pulse.

1. Wählen Sie im Hauptnavigationsmenü von Tableau Cloud Einstellungen und dann Allgemein aus.
2. Wählen Sie unter „Personalisierte Rangordnung der Erkenntnisse“ die Option Einschalten (Benutzer können Feedback übermitteln, um die erhaltenen Erkenntnisse zu verbessern).
3. Wählen Sie Speichern aus.

Wenn die personalisierte Rangordnung der Erkenntnisse deaktiviert ist, können Benutzer kein Feedback mit „Daumen hoch“ oder „Daumen runter“ zu einzelnen Erkenntnissen geben.

## Fehlerbehebung bei Metriken

Wenn Benutzern auf Ihrer Website beim Erstellen einer Metrikdefinition oder beim Anzeigen einer Metrik keine Daten angezeigt werden, liegt möglicherweise ein Problem mit Ihrer Datenquelle vor.Beachten Sie, dass das Diagramm nur diesen Punkt anzeigt, wenn das heutige Datum der Beginn des aktuellen Zeitraums für die Zeitreihe ist, beispielsweise der erste Tag des Monats.Dies ist kein Problem mit Ihrer Datenquelle.Im Verlauf des Zeitraums werden neue Punkte in der Zeitreihe hinzugefügt.

**Wenn ein Benutzer eine Metrikdefinition erstellt und in der Vorschau keine Daten vorhanden sind:** Tableau Pulse präsentiert Vorschaudaten für den aktuellen Zeitraum.Wenn die ausgewählte Kennzahl keine aktuellen Daten enthält, wird dem Benutzer keine Vorschau im Diagramm angezeigt.Überprüfen Sie die Datenquelle, um sicherzustellen, dass die Daten aktualisiert werden.

**Wenn ein Benutzer eine Metrik anzeigt, die zuvor Daten enthielt, jetzt aber keine Daten vorhanden sind:** Überprüfen Sie, ob ein von der Metrik verwendetes Feld in der Datenquelle entfernt oder geändert wurde.Bearbeiten Sie die Metrikdefinition, um diese Änderung zu berücksichtigen. Die Änderung wird dann auf alle Metriken angewendet, die sich auf diese Definition beziehen.Weitere Informationen finden Sie unter [Bearbeiten einer Metrikdefinition](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#edit).