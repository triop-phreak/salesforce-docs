---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d04791e6977dcbf568e6c1be1dd1d2833f3eac516440476b9fb107406651008
title: Untersuchen von Metriken mit Tableau Pulse
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/pulse_explore_metrics.md
canonical_url: https://help.tableau.com/current/online/de-de/pulse_explore_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2fa97bc1ca99d1e55c6ea5c6944e0f5b8b8d59a9277fc12327866fae26512d90
description: Explore Tableau Pulse metrics, adjust time ranges, apply filters, and follow metrics.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Untersuchen von Metriken mit Tableau Pulse

Tableau Pulse ermöglicht es Ihnen, datengesteuerte Entscheidungen direkt in Ihrem Arbeitsablauf zu treffen, indem es Ihnen Einblicke in die von Ihnen verfolgten Metriken sendet.Wenn Sie beispielsweise regelmäßig über eine Metrik berichten, kann Tableau Pulse Ihnen Erkenntnisse über wichtige Änderungen an Ihren Daten senden.Mit Tableau Pulse können Benutzer mit einer Site-spezifischen Rolle „Creator“, „Site Administrator Explorer“ oder „Explorer (kann veröffentlichen)“ eine Metrikdefinition erstellen, die die Metadaten für alle zugehörigen Metriken bereitstellt.Alle Benutzer können Metriken verfolgen und mit ihnen interagieren, wobei die Kerndefinition sowie optionale Filter verwendet werden, um die Daten für verschiedene Zielgruppen und Zwecke einzuschränken.Wenn Sie einer Metrik folgen, werden Erkenntnisse über Ihre Daten direkt dort bereitgestellt, wo Sie arbeiten – in E-Mail oder Slack.

Jede Zusammenfassung enthält kontextbezogene Einblicke in die Metriken, denen Sie folgen, und Sie können einzelne Metriken durchsuchen, um weitere Erkenntnisse zu gewinnen.Mehr über KI in Tableau erfahren Sie unter [Generative Einstein-KI für Tableau](https://help.tableau.com/current/tableau/de-de/about_tableau_gai.htm).

## Erste Schritte in Tableau Pulse

1. Erweitern Sie auf der Tableau Cloud-Startseite den linken Seitenbereich und wählen Sie Pulse.
2. Von Tableau Pulse aus können Sie [Erstellen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm), wenn noch keine Metriken erstellt wurden.
3. Benutzen Sie die Suchleiste oder die Registerkarte Metriken durchsuchen, um nach vorhandenen Metriken zu suchen, und wählen Sie Folgen, um Einblicke in bestimmte Metriken zu erhalten.
4. Über das Menü Mehr Aktionen (...) einer Metrikkarte können Sie Follower verwalten, Details anzeigen oder verwandte Metriken anzeigen (Metriken, die eine Kernmetrikdefinition teilen, aber unterschiedliche Filter oder Zeitkontexte haben).

Eine ausführliche Erklärung und ein Beispiel zur Funktionsweise von Metrikdefinitionen und Metriken finden Sie unter [Metrikdefinitionen und Metriken](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#Metric).

## Erkunden Sie Metriken im Detail, passen Sie den Zeitraum an oder wenden Sie Filter an

Auf der Seite „Erkundung der Erkenntnisse“ können Sie die Metrik auf einen Blick verstehen, einschließlich folgender Informationen:

- Der aktuelle Metrikwert.
- Die prozentuale Veränderung gegenüber der vorherigen, zu vergleichenden Periode.
- Auf die Metrikdefinition angewendete Filter.
- Und Erkenntnisse über diese Metrik.

Wählen Sie auf der Metrikseite Filter aus, um den analysierten Zeitraum zu ändern.Sie können auch die gefilterten Werte anpassen, die auf die Metrik angewendet werden.

Alle Benutzer können Filterwerte anpassen und unterschiedliche Metriken basierend auf derselben Definition verfolgen.Wenn ein Benutzer einer Metrik folgt, bleiben der Zeitraum und die Filterauswahl auf seiner Startseite und in den Zusammenfassungen (Digests) erhalten.

Auf der Registerkarte Überblick wird ein Liniendiagramm der Leistung Ihrer Metrik angezeigt, einschließlich der Trendrichtung der Metrik.Bewegen Sie den Mauszeiger über verschiedene Punkte des Liniendiagramms, um den Wert der Metrik zu verschiedenen Zeitpunkten anzuzeigen.

![Die Seite „Erkundung der Erkenntnisse“ zeigt ein Liniendiagramm der Super Store-Verkäufe.](/tableau/current/de-de/online/de-de/Img/pulse_explore_insights.png)

Die Registerkarte Aufschlüsselung zeigt Ihnen, wie verschiedene Werte in Ihrer Metrik zum Gesamtwert beitragen.Außerdem können Sie die Dimension auswählen, nach der Ihre Metrik aufgeschlüsselt angezeigt wird.Diese Metrik zeigt beispielsweise standardmäßig die Region an, Sie können die Metrik jedoch auch nach Regionalmanager oder Segment aufschlüsseln.

![Die Registerkarte „Aufschlüsselung“ zeigt ein Balkendiagramm der Super Store-Verkäufe nach Region.](/tableau/current/de-de/online/de-de/Img/pulse_breakdown.png)

Wenn in der Definition für eine Metrik ein Datenquellenziel oder ein Schwellenwert festgelegt ist, können Sie die Diagrammdetails so anpassen, dass für jeden Faktor Ziel- oder Schwellenwertdaten angezeigt werden.Standardmäßig zeigt das Aufschlüsselungsdiagramm einen Vergleich mit Daten aus dem vorherigen Zeitraum an.Die Option für Diagrammdetails wird für Metriken mit manuellen Zielen oder festgelegten Schwellenwerten nicht angezeigt.

![Optionen für Diagrammdetails](/tableau/current/de-de/online/de-de/Img/pulse_chart_detail.png)

Tableau Pulse bietet einen Weg zum Erkunden Ihrer Daten, indem für jede Erkenntnis, die es für eine Metrik erkennt, Fragen angezeigt werden.Während Sie durch die vorgeschlagenen Fragen zu Ihren Daten klicken, werden die Antworten in leicht lesbaren Diagrammen mit Erkenntnissen zu den zugrunde liegenden Daten angezeigt.

![Eine geführte Frage-und-Antwort-Erfahrung mit einem Balkendiagramm, das die Top-Verkäufe nach Regionalmanager zeigt.](/tableau/current/de-de/online/de-de/Img/pulse_q_and_a.png)

Wenn Sie die gewünschte Erkenntnis nicht finden, klicken Sie auf die Schaltfläche Fragen links neben den verfügbaren Fragen und geben Sie dann eine neue Frage zu der Metrik ein.Basierend auf Ihrer Frage sucht Tableau Pulse nach semantischen Übereinstimmungen für Erkenntnisse, die es für die fragliche Metrik findet, und ordnet diese ein.Anschließend wird zu jeder gefundenen Erkenntnis eine Frage aufgelistet.Die für die Metrik verfügbaren Filtereinstellungen und Daten wirken sich darauf aus, was für Erkenntnisse Tableau Pulse ziehen kann.

Wenn Tableau Agent in Pulse aktiviert ist, werden Ihnen auf der Startseite von Tableau Pulse vorgeschlagene Fragen basierend auf Metriken angezeigt, die nach Datenquelle, Definition oder Zeitbereich gruppiert sind.Wenn Sie eine Frage auswählen, gelangen Sie zu einer Seite, die wichtige Erkenntnisse, relevante Visualisierungen, Quellenangaben und Vorschläge für Folgefragen enthält, die Ihnen bei der weiteren Analyse helfen.Tableau Agent in Pulse wird durch KI in Tableau unterstützt, sodass Sie Fragen in Ihren eigenen Worten stellen können und relevante Antworten zu Ihren Daten in natürlicher Sprache erhalten.Weitere Informationen finden Sie unter [Stellen Sie Fragen und gewinnen Sie Erkenntnisse in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_ask_discover_qa.htm).

## Metriken verfolgen

Verfolgen Sie eine Metrik, um auf Ihrer Tableau Pulse-Homepage und in Zusammenfassungen laufend darüber informiert zu werden.Informationen zum Verfolgen von Metriken finden Sie unter [Verfolgen von Metriken und Verwalten von Followern in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_manage_followers.htm).

## Teilen von Metriken in Slack

Fügen Sie den Link für eine Metrik in eine Slack-Direktnachricht, einen Channel oder Arbeitsbereich ein, und die Metrik wird entpackt, um einen Snapshot der Metrik, den Metrikwert und -vergleich, die wichtigsten Erkenntnisse und etwaige Benachrichtigungen anzuzeigen.Klicken Sie auf den Metrik-Snapshot, um weitere Details zu der Metrik anzuzeigen.Im selben Bereich wie die Details listet die Registerkarte „Unterhaltungen“ alle öffentlichen Threads auf, in denen die Metrik in Slack geteilt wurde.Um weitere Erkenntnisse über die Metrik zu erhalten, klicken Sie auf den Link, um die Metrik in Tableau zu öffnen.Sie können auch das Menü Mehr Aktionen (⋮) auswählen, um über direkte Links einen Ziel- oder Schwellenwert festzulegen oder Follower für die Metrik zu verwalten.

**Hinweis:** Damit eine Metrik als Vorschau angezeigt wird, muss der Slack-Workspace, in dem Sie die Metrik teilen, mit Ihrer Tableau-Site verbunden sein.

### Wie sich Benutzerfilter auf freigegebene Metriken auswirken

Das Metrik-Snapshot-Bild, das in der von Ihnen freigegebenen Nachricht angezeigt wird, gibt die Metrik so wieder, wie Sie sie sehen.Wenn es in den Daten Benutzerfilter gibt, sehen andere Slack-Benutzer Ihre gefilterte Ansicht der Daten.Wenn eine andere Person den Detailbereich für eine Metrik öffnet, wird der Metrik-Snapshot basierend auf den Berechtigungen dieser Person generiert.Wenn Benutzerfilter vorhanden sind und sich die Filter dieser Person von Ihren Filtern unterscheiden, kann der Metrik-Snapshot anders aussehen.

## Anpassen Ihrer Homepage und der Zusammenfassungen

Passen Sie Ihre Tableau Pulse-Homepage an, indem Sie Metriken sortieren, gruppieren oder filtern.Sortieren Sie Metriken nach Zeitraum oder nach den zuletzt gefolgten Objekten.Gruppieren Sie Metriken, die eine Metrikdefinition oder Datenquelle gemeinsam haben.Filtern Sie Metriken, um nur Ihre Favoriten anzuzeigen.

1. Wählen Sie auf Ihrer Tableau Pulse-Homepage Sortieren nach oder Filtern nach aus.
2. Wählen Sie aus, wie Ihre Metriken gefiltert oder sortiert werden sollen, z. B. gruppiert nach Metrikdefinition.
3. Wählen Sie für die Sortierreihenfolge Als Standardreihenfolge festlegen, um dies auf Ihre Tableau Pulse-Homepage, die Tableau Mobile Pulse-Registerkarte, die Slack-Zusammenfassungen und die E-Mail-Zusammenfassungen anzuwenden.Informationen zum Filtern der Metriken, die Sie in Zusammenfassungen erhalten, finden Sie unter [Verwalten Ihrer Tableau Pulse-Zusammenfassung](#manage-digest).

Sie können auch Metriken über Ihre Erkenntniszusammenfassung stummschalten, folgen ihnen aber weiterhin.Die Erkenntniszusammenfassung erscheint oben auf Ihrer Homepage und in Ihren Zusammenfassungen.Die Karten für stummgeschaltete Metriken werden weiterhin auf Ihrer Tableau Pulse-Homepage und in Ihren Zusammenfassungen angezeigt.

1. Öffnen Sie Ihre Tableau Pulse-Startseite.
2. Wählen Sie für die Metrik, die Sie stummschalten möchten, die Option Weitere Aktionen (drei vertikale Punkte) aus.
3. Wählen Sie In der Erkenntniszusammenfassung stummschalten aus.

Um die Stummschaltung einer Metrik aufzuheben, suchen Sie die Metrik auf Ihrer Tableau Pulse-Startseite und wählen Sie die Option „Weitere Aktionen“ (drei vertikale Punkte).Wählen Sie dann Include in Insights Summary (In die Erkenntniszusammenfassung aufnehmen) aus.

**Hinweis:** Ihre Erkenntniszusammenfassung wird generiert, sobald Sie mindestens zwei Metriken verfolgen.Falls keine Erkenntniszusammenfassung generiert wird, folgen Sie weiteren Metriken oder heben Sie die Stummschaltung von verfolgten Metriken auf.

## Verwalten Ihrer Tableau Pulse-Zusammenfassung

Sie können auswählen, über welche Kanäle und wie häufig Sie Tableau Pulse-Zusammenfassungen erhalten möchten.In der Standardeinstellung werden Zusammenfassungen wöchentlich gesendet.Zusammenfassungen enthalten Erkenntnisse zu wichtigen Änderungen in Ihren Daten, damit Sie auf dem Laufenden bleiben.

1. Wählen Sie in Tableau Pulse in der oberen rechten Ecke Ihr Benutzer-Symbol und dann Einstellungen.
2. Wählen Sie aus, wie Sie Zusammenfassungen erhalten möchten (E-Mail, Slack und Microsoft Teams).Wenn Ihr Administrator Zusammenfassungen für einen bestimmten Channel deaktiviert hat, werden Sie nicht in der Lage sein, diesen Channel zu aktivieren.
3. Wählen Sie aus, wie oft Sie Zusammenfassungen erhalten möchten (täglich, wöchentlich oder monatlich).
4. Wählen Sie, ob Sie alle Metriken, denen Sie folgen, oder nur Favoriten erhalten möchten.Diese Einstellung wirkt sich nur auf die Metrikkarten aus, die in Zusammenfassungen angezeigt werden.Sie erhalten weiterhin Benachrichtigungen für alle Metriken, denen Sie folgen.
5. Wählen Sie Speichern aus.

E-Mail- und Slack-Zusammenfassungen werden an die E-Mail-Adresse gesendet, die mit Ihrer Tableau-Site verknüpft ist.Teams-Zusammenfassungen werden an das Teams-Konto gesendet, das Ihrem Tableau-Konto zugeordnet wurde.Diese Zuordnung wird von Ihrem Teams-Administrator beim Einrichten der Tableau-App für Microsoft 365 vorgenommen.

Um Tableau Pulse-Zusammenfassungen in Slack zu erhalten, muss zunächst Ihr Administrator [Integrieren von Tableau in einen Slack-Workspace](https://help.tableau.com/current/online/de-de/slack_admin.htm).Sie erhalten automatisch Tableau Pulse-Zusammenfassungen in der Tableau-App für Slack.Diese Zusammenfassungen werden in der Registerkarte „Nachrichten“ der Tableau-App für Slack angezeigt.Um alles zu erleben, was die Tableau-App für Slack zu bieten hat – z. B. das Suchen nach Visualisierungen, das Teilen von Visualisierungen und der Empfang von Benachrichtigungen –, müssen Sie die Tableau-App für Slack mit Ihrer Tableau-Site verbinden.Weitere Informationen zur Tableau-App für Slack finden Sie unter [Verwenden der Tableau-App für Slack zum Empfangen von Benachrichtigungen, zur Suche und zur Freigabe](https://help.tableau.com/current/online/de-de/slack_tableau.htm).

Um Tableau Pulse-Zusammenfassungen in Microsoft Teams zu erhalten, muss Ihr Administrator zunächst die Tableau-App für Microsoft 365 einrichten.Darüber hinaus müssen Sie die Tableau-App mindestens einmal öffnen und mindestens einer Metrik folgen, um Zusammenfassungen zu erhalten.Diese Zusammenfassungen werden in der Registerkarte „Aktivität“ der Tableau-App für Microsoft Teams angezeigt.Informationen über den Zugriff auf die Tableau-App in Teams finden Sie unter [Verwenden der Teams-App](https://help.tableau.com/current/online/de-de/teams_explore.htm#explore).Informationen über das Einrichten der App als Administrator finden Sie unter [Einrichten der Tableau-App für Microsoft 365](https://help.tableau.com/current/online/de-de/teams_set_up.htm).

## Fehlerbehebung bei Tableau Pulse

Tableau Pulse ist nur in der Tableau Cloud verfügbar.Wenn Ihre Tableau Pulse-Zusammenfassungen keine durch KI generierten Erkenntnisse enthalten, hat Ihr Administrator diese Funktionen möglicherweise nicht für Ihre Site aktiviert.Weitere Informationen finden Sie unter [Einrichten Ihrer Site für Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_set_up.htm).

Vergewissern Sie sich, dass Ihre bevorzugten Channels (E-Mail, Slack und Microsoft Teams) aktiviert sind, um Ihre Tableau Pulse-Zusammenfassung zu erhalten.E-Mail- und Slack-Zusammenfassungen werden an die E-Mail-Adresse gesendet, die mit Ihrem Tableau-Konto verknüpft ist.Wenn Sie Ihre Zusammenfassung nicht erhalten, überprüfen Sie die mit Ihrem Konto verknüpfte E-Mail-Adresse.Tableau Pulse-Zusammenfassungen per E-Mail werden möglicherweise nicht richtig formatiert, wenn Sie bestimmte E-Mail-Clients wie Thunderbird oder ältere Versionen von Outlook verwenden.

Sie können auch Ihre Tableau Pulse-Einstellungen überprüfen, um sicherzustellen, dass Ihre Zusammenfassung in der gewünschten Häufigkeit (täglich, wöchentlich oder monatlich) per E-Mail, Slack und Microsoft Teams gesendet wird.Wenn Ihre Tableau Pulse-Zusammenfassung nicht rechtzeitig fertig war, können Sie Ihre Kennzahlen auf der Tableau Pulse-Homepage einsehen.

Wenn sich eine Metrik, der Sie gefolgt sind, nicht mehr in Ihrer Zusammenfassung oder auf Ihrer Tableau Pulse-Startseite befindet, wurde die Metrik gelöscht.