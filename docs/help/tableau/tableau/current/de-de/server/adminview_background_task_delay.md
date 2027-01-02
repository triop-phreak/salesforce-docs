---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aeb3a63f3b12ef01353b19bc249b0eb88fbc139fb45de8ed97a8406ba95551ca
title: Hintergrundaufgaben-Verzögerung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/adminview_background_task_delay.md
canonical_url: https://help.tableau.com/current/server/de-de/adminview_background_task_delay.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72c35fec42b2f8cc8a8a2714f15a0d50c47d957ff3dfae48f41b3a12282dadf4
description: Use the Background Task Delay admin view to see queue delays for extract, flow, and subscription tasks.
---
[Zum Hauptinhalt springen](#main-content)

# Hintergrundaufgaben-Verzögerung

**Hinweis:** Diese Ansicht ist nur für Serveradministratoren verfügbar. Für den Zugriff auf Serveransichten in Bereitstellungen mit mehreren Sites klicken Sie auf das Menü "Site", und wählen Sie dann **Alle Sites verwalten** aus. Weitere Informationen zum Navigieren zu Verwaltungsansichten finden Sie unter [Verwaltungsansichten](https://help.tableau.com/current/server/de-de/adminview.htm) .

Die Ansicht „Hintergrundaufgaben-Verzögerung“ zeigt die Verzögerung für Schema-Aufgaben an, mit der Extraktaktualisierungsaufgaben und Subscription-Aufgaben ausgeführt werden. Dies ist die Zeitspanne zwischen der geplanten und der tatsächlichen Ausführung. Sie können die Ansicht als Hilfe bei der Identifizierung von Stellen verwenden, an denen Sie die Serverleistung durch die Verteilung Ihrer Aufgabenzeitpläne und die Optimierung der Aufgaben verbessern können.

![Ein Streudiagramm stellt die Wartezeit für Extrakte und Abonnements über die Dauer von fünf Tagen visuell dar.](/tableau/current/de-de/server/de-de/Img/adminview_background_task_delay.png)

Nachfolgend sind mögliche Gründe für die Verzögerungen sowie Möglichkeiten, wie Sie diese verringern können, aufgeführt:

- Viele Aufgaben sind für denselben Zeitpunkt geplant. In der Beispielansicht häufen sich Aufgaben mit einer langen Verzögerung jeden Tag zum selben Zeitpunkt, was zu einer hohen Wartezeit führt. Hinweis: Sie können den Filter Zeitlinie auf einen einzelnen Tag einstellen, um Aufgabenverzögerungen nach Stunde aufgeschlüsselt anzuzeigen und so die Stunden am Tag zu identifizieren, an denen viele Aufgaben zur selben Zeit geplant sind. Eine Lösung dieses Problems kann die Verteilung der Aufgaben auf Stunden außerhalb der Spitzenzeiten sein, um die Auslastung des Servers zu verringern.
- Bestimmte Aufgaben benötigen längere Zeit, bis sie abgeschlossen sind, und verhindern die Ausführung anderer Aufgaben. So kann eine Extrakt-Aktualisierungsaufgabe zum Beispiel mit einer langsamen Datenquelle verbunden sein oder die Verarbeitung einer großen Datenmenge bedingen. Verwenden Sie die Verwaltungsansicht Hintergrundaufgaben für Extrakte, um herauszufinden, welche Extrakt-Aktualisierungsaufgaben langsam ausgeführt werden. Sie können dann die Extrakt-Aktualisierungsaufgabe durch Filtern oder Aggregieren der Daten oder Erstellen mehrerer Datenquellen für einzelne Tabellen in einer Datenquelle optimieren.
- Andere Serverprozesse werden zur selben Zeit ausgeführt und belegen Serverressourcen, wodurch die Leistung gesenkt wird. Überwachen Sie die CPU- und Speicherauslastung der Serverprozesse, um zu sehen, welche Prozesse die meisten Ressourcen belegen, und passen Sie dann die Konfiguration der Prozesse auf Ihrem Server an. Weitere Informationen zur Überwachung von Prozessen finden Sie im Abschnitt [Erfassen von Daten mit Windows-Leistungsüberwachung](https://help.tableau.com/current/server/de-de/perf_collect_perfmon.htm). Weitere Informationen zur Optimierung der Leistung finden Sie unter [Leistungsanpassung](https://help.tableau.com/current/server/de-de/perf_tuning.htm).