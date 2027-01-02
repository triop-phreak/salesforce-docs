---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b27a89af23816897a38d9b5e6c808abbca1dcc318a7b71b8901e56dcbae4d300
title: Leistung von Ansichten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/adminview_performance_views.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec54d791663c6c951e078c93282aaa973a1e084d336878b696125813f6b3983e
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[Zum Hauptinhalt springen](#main-content)

# Leistung von Ansichten

**Hinweis:** Diese Ansicht ist nur für Serveradministratoren verfügbar. Für den Zugriff auf Serveransichten in Bereitstellungen mit mehreren Sites klicken Sie auf das Menü "Site", und wählen Sie dann **Alle Sites verwalten** aus. Weitere Informationen zum Navigieren zu Verwaltungsansichten finden Sie unter [Verwaltungsansichten](https://help.tableau.com/v0.0/server/de-de/adminview.htm) .

Die Verwaltungsansicht "Leistung von Ansichten" zeigt an, wie lange es dauert, bis Ansichten geladen sind, und wie viele Sitzungen gleichzeitig auf dem Server ausgeführt werden.

**Wichtig:** Wenn Sie ein Upgrade von einer älteren Version von Tableau Server auf Version 2025.1.x oder höher durchführen, beachten Sie, dass die Art und Weise, wie die Ansichtsanzeige berechnet wird, den Anschein erweckt, dass sich die Ladezeiten erheblich verlängern. Dies spiegelt keine tatsächliche Änderung der Ansichtsleistung wider. Es ist nur auf eine Änderung in der Art und Weise zurückzuführen, wie der Graph angezeigt wird.

![Ein Zeitreihendiagramm zeigt die Ladezeiten der Ansichten der letzten Woche an, ein Balkendiagramm veranschaulicht die Anzahl der Sitzungen und ein horizontales Balkendiagramm grenzt einzelne Ansichten ab.](/tableau/next/de-de/server/de-de/Img/adminview_performance_of_views.png)

Sie können die Spitzenwerte der Anzahl an Sitzungen mit den Spitzenwerten der langsamen Ladezeiten vergleichen, um die Tageszeiten zu bestimmen, in denen ein hoher Benutzerdatenverkehr den Server verlangsamt. Sie können die einzelnen Ansichten auch nach Ladezeit aufgeschlüsselt anzeigen, um festzustellen, bei welchen Ansichten die Ladezeit am längsten ist. Weitere Informationen zur Optimierung des Servers finden Sie im Abschnitt [Optimieren für den Benutzer-Datenverkehr](https://help.tableau.com/v0.0/server/de-de/perf_optimize_user_traffic.htm).

Die Ladezeit einiger Ansichten ist unabhängig davon, wann sie angezeigt werden, lang. Sie können über die Verwaltungsansicht Statistik für Ladezeiten feststellen, welche Arbeitsmappen optimiert werden müssen. Nachfolgend sehen Sie einige einfache Möglichkeiten, wie Sie Arbeitsmappen unter anderem optimieren können:

- Zeigen Sie weniger Informationen in jeder Ansicht an.
- Unterteilen Sie die Ansichten.
- Reduzieren Sie die Anzahl an Filtern.
- Verwenden Sie Datenextrakte.