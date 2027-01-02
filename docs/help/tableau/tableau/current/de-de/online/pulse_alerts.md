---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fb678851556c915ca594e180dba01a6b95d82826255bc8df0315776cb0d30fd
title: Erhalten von Tableau Pulse-Benachrichtigungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/pulse_alerts.md
canonical_url: https://help.tableau.com/current/online/de-de/pulse_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 616efd4787e4b9b6730245c2466def4404d81537bc8aca4680bee213f072c746
description: Get Tableau Pulse alerts when important changes happen to metrics that you follow.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Erhalten von Tableau Pulse-Benachrichtigungen

Tableau Pulse benachrichtigt Sie, wenn eine von Ihnen verfolgte Metrik einen ungünstigen Schwellenwert überschreitet oder einen neuen ungünstigen Trend aufweist. Diese Warnungen erscheinen in Ihren E-Mail- und Slack-Digests und werden als mobile Benachrichtigungen gesendet, damit Sie keine wichtigen Änderungen an Ihren Daten verpassen. Wenn Sie die Häufigkeit der Zusammenfassungen auf wöchentlich oder monatlich eingestellt haben, sendet Tableau Pulse eine E-Mail-Benachrichtigung und eine Slack-Nachricht mit allen Benachrichtigungen, die an den Tagen gefunden werden, an denen Sie keine Zusammenfassung erhalten.

## So erkennt Tableau Pulse Benachrichtigungen

Einmal alle 24 Stunden prüft Tableau Pulse, ob es Benachrichtigungen gibt. Diese Prüfung erfolgt gleichzeitig mit der Generierung von E-Mail- und Slack-Digests durch Tableau Pulse. Wird eine neue Schwellenwert- oder Trendbenachrichtigung gefunden, wird sie in die Zusammenfassung dieses Tages aufgenommen. Wenn für Sie für diesen Tag keine Zusammenfassung geplant ist, sendet Tableau Pulse eine Benachrichtigungs-E-Mail und Slack-Nachricht gesendet. Solche außerplanmäßigen Benachrichtigungen werden zur gleichen Tageszeit wie normalerweise Zusammenfassungen gesendet. Außerdem wird für die nächsten 24 Stunden ein Benachrichtigungs-Badge auf der betroffenen Metrikkarte und auf der Seite „Erkundung der Einblicke“ dieser Metrik angezeigt, bis Tableau Pulse das nächste Mal nach neuen Benachrichtigungen sucht.

### Benachrichtigungen bei einem überschrittenen Schwellenwert

Bei Metriken mit einem definierten ungünstigen Schwellenwertbereich werden Sie von Tableau Pulse benachrichtigt, wenn der aggregierte Metrikwert in den ungünstigen Bereich gerät. Der aggregierte Metrikwert ist der Wert für den gesamten Zeitraum, für den die Metrik berechnet wird (z. B. die Summe einer Kennzahl für den Monat). Dieser aggregierte Wert wird oben auf der Metrikkarte und auf der Seite „Erkundung der Einblicke“ angezeigt. Einige Metriken haben Diagramme, die nicht kumulative Werte anzeigen. Wenn einer der nicht kumulierten Werte in den ungünstigen Schwellenwertbereich gerät, löst dies keine Benachrichtigung aus, es sei denn, diese Änderung führt dazu, dass der aggregierte Wert in den ungünstigen Bereich gerät.

Tableau Pulse benachrichtigt Sie nur, wenn die Metrik zum ersten Mal in den ungünstigen Bereich gerät. Solange der Wert in dem ungünstigen Bereich bleibt, erhalten Sie keine Benachrichtigungen mehr. Wenn der aggregierte Wert jedoch einen günstigen Bereich verlässt und dann wieder zurück in einen ungünstigen Schwellenwertbereich gerät, erhalten Sie eine weitere Benachrichtigung.

### Benachrichtigungen bei einer Trendänderung

Die Tableau Pulse-Erkenntnisse-Plattform überwacht Metriken, um wichtige Änderungen an den Daten zu erkennen. Die Trendänderungswarnung ist einer der Erkenntnistypen, nach denen die Erkenntnis-Plattform sucht. Eine Übersicht über Tableau Pulse-Erkenntnisse finden Sie unter [Die Erkenntnisse-Plattform und Erkenntnistypen in Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_insights_platform_insight_types.htm).

Eine Trendänderungswarnung wird ausgelöst, wenn es einen neuen ungünstigen Trend bei einer Kennzahl gibt.

- Damit ein Trend als neu anerkannt wird, muss er deutlich vom aktuellen Trend abweichen. Bei dieser Veränderung kann es sich darum handeln, dass ein bisheriger Trend steiler oder flacher wird oder sich ganz umkehrt.
- Für die Metrikdefinition muss ein Sentiment festgelegt sein, um feststellen zu können, ob es ungünstig ist, wenn der Wert steigt oder fällt.
- Die Trendänderung muss sich über mindestens drei Zeiträume erstrecken. Eine eintägige Änderung von einer günstigen in eine ungünstige Richtung stellt noch keinen Trend dar.

Tableau Pulse warnt Sie nur an dem Tag, an dem der Trend zum ersten Mal erkannt wird. Solange dieser Trend anhält, erhalten Sie keine Benachrichtigungen mehr. Da die Erkenntnisplattform bei der Trenderkennung Muster in Ihren Daten berücksichtigt, erhalten Sie keine Benachrichtigungen über erwartete saisonale Änderungen.

Wählen Sie auf einer Metrikseite das Trendänderungs-Badge aus, und klicken Sie dann auf Zu Erkenntnis gehen aus, um Details zu dem Trend anzuzeigen.

![Trendänderungs-Badge](/tableau/current/de-de/online/de-de/Img/pulse_trend_change_badge.png)

Untersuchen Sie das Diagramm nach der Erkenntnis, um die Datenpunkte zu sehen, die den ungünstigen Trend bilden.

![Trendänderungsdiagramm](/tableau/current/de-de/online/de-de/Img/pulse_trend_change_chart.png)

## Anzeigen neuer Benachrichtigungen

Benachrichtigungen werden in E-Mails und Slack für die von Ihnen verfolgten Kennzahlen und als mobile Benachrichtigungen angezeigt.

<table class="table--plain"><thead><tr><th width="30%">Ort</th><th>Beschreibung der Warnung</th></tr></thead><tbody><tr><td>E-Mail- und Slack-Zusammenfassungen</td><td>Warnungen werden oben in Ihrer Zusammenfassung aufgelistet. Die in einer Zusammenfassung angezeigten Warnungen sind diejenigen, die zum Zeitpunkt der Erstellung des Zusammenfassung gefunden wurden. Warnungen werden nicht in wöchentlichen oder monatlichen Zusammenfassungen kombiniert.</td></tr><tr><td>E-Mail und Slack</td><td>Wenn Tableau Pulse Benachrichtigungen an einem Tag findet, für den für Sie keine Zusammenfassung geplant ist, erhalten Sie eine E-Mail- und Slack-Benachrichtigung mit diesen Benachrichtigungen.</td></tr><tr><td>Tableau-Homepage</td><td>Benachrichtigungen werden im Tableau Pulse-Warnungscenter oben auf der Homepage angezeigt. Warnungen werden 24 Stunden lang angezeigt, bis Tableau Pulse das nächste Mal nach neuen ungünstigen Trends sucht.<p><img src="https://help.tableau.com/current/online/de-de/Img/pulse_homepage_alert_center.png" alt="Tableau Pulse-Warnungscenter"></p><p>Badges mit Warnmeldungen werden auch auf den von Ihnen verfolgten Kennzahlen angezeigt. Beim Durchsuchen oder Suchen nach Kennzahlen, die Sie nicht verfolgen, werden Ihnen keine Warnmeldungen angezeigt.</p></td></tr><tr><td>Tableau Mobile</td><td>Sie erhalten eine mobile Benachrichtigung für eine Warnmeldung, wenn Tableau Mobile auf Ihrem Gerät ausgeführt wird. Wenn Sie die Tableau Mobile-App vollständig beenden, erhalten Sie keine Benachrichtigung. Um die Benachrichtigung auf Ihrem Mobilgerät auszuschalten, passen Sie die Benachrichtigungseinstellungen Ihres Geräts für Tableau Mobile an.</td></tr></tbody></table>

## Ausschalten von Warnmeldungen für eine Metrik

Sie erhalten weiterhin Warnmeldungen für alle Metriken, denen Sie folgen. Sie können Warnmeldungen für einzelne Metriken deaktivieren.

1. Öffnen Sie die Metrik, für der Sie Warnmeldungen entfernen möchten.
2. Wählen Sie das Aktionsmenü (⋯) und dann Warnmeldungen ausschalten aus.

Sie können Warnmeldungen wieder aktivieren, indem Sie das Aktionsmenü und dann die Option Warnmeldungen einschalten auswählen.

## Steuern, ob Tableau Pulse nach Schwellenwert- und Trendänderungen suchen soll

In Tableau Pulse gibt es keine separate Einrichtung für Warnungen. Wenn für eine Metrik ein ungünstiger Schwellenwertbereich definiert wurde, sendet Tableau Pulse eine Benachrichtigung, wenn diese Metrik in den ungünstigen Bereich gerät.

Mit der Erkenntniseinstellung „Trendänderungswarnung“ wird gesteuert, ob Tableau Pulse Erkenntnisse für neue Trends generiert und ob neue ungünstige Trends den Followern als Warnungen angezeigt werden. Informationen zum Deaktivieren von Erkenntnistypen finden Sie unter [Konfigurieren von Erkenntnissen](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#configure-insights).

Wenn Sie diesen Erkenntnistyp für eine Metrikdefinition deaktivieren, gelten die Änderungen für alle Metriken, die auf dieser Definition basieren. Die Einstellung deaktiviert außerdem die Trendeinblicke auf der Seite „Erkundung der Einblicke“ einer Metrik. Es gibt keine Möglichkeit, die Warnung auszuschalten, ohne die Einsicht auszuschalten.

Durch das Deaktivieren des Erkenntnistyps wird die Warnung nicht sofort aus den betroffenen Metriken entfernt. Die Warnungen werden erst entfernt, wenn Tableau Pulse das nächste Mal nach Warnungen sucht und Zusammenfassungen generiert. Dies kann bis zu 24 Stunden dauern.