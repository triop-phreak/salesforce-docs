---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7261b7e15b5ca4a06830260d7b7527d611b8c1573b84aa0dc5f1f087a55b4316
title: Leistung von Ansichten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/adminview_performance_views.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/adminview_performance_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0d50e13db0e13dde8bce49f33fa46c8dce517bf7e9d13c71438947933269790
description: Use the Performance of Views admin view to see view load times and concurrent session counts.
---
[Zum Hauptinhalt springen](#main-content)

# Leistung von Ansichten

**Hinweis:** Diese Ansicht ist nur für Serveradministratoren verfügbar. Für den Zugriff auf Serveransichten in Bereitstellungen mit mehreren Sites klicken Sie auf das Menü "Site", und wählen Sie dann **Alle Sites verwalten** aus. Weitere Informationen zum Navigieren zu Verwaltungsansichten finden Sie unter [Verwaltungsansichten](https://help.tableau.com/current/server-linux/de-de/adminview.htm) .

Die Verwaltungsansicht "Leistung von Ansichten" zeigt an, wie lange es dauert, bis Ansichten geladen sind, und wie viele Sitzungen gleichzeitig auf dem Server ausgeführt werden.

**Wichtig:** Wenn Sie ein Upgrade von einer älteren Version von Tableau Server auf Version 2025.1.x oder höher durchführen, beachten Sie, dass die Art und Weise, wie die Ansichtsanzeige berechnet wird, den Anschein erweckt, dass sich die Ladezeiten erheblich verlängern. Dies spiegelt keine tatsächliche Änderung der Ansichtsleistung wider. Es ist nur auf eine Änderung in der Art und Weise zurückzuführen, wie der Graph angezeigt wird.

![Ein Zeitreihendiagramm zeigt die Ladezeiten der Ansichten der letzten Woche an, ein Balkendiagramm veranschaulicht die Anzahl der Sitzungen und ein horizontales Balkendiagramm grenzt einzelne Ansichten ab.](/tableau/current/de-de/server-linux/de-de/Img/adminview_performance_of_views.png)

Sie können die Spitzenwerte der Anzahl an Sitzungen mit den Spitzenwerten der langsamen Ladezeiten vergleichen, um die Tageszeiten zu bestimmen, in denen ein hoher Benutzerdatenverkehr den Server verlangsamt. Sie können die einzelnen Ansichten auch nach Ladezeit aufgeschlüsselt anzeigen, um festzustellen, bei welchen Ansichten die Ladezeit am längsten ist.

Die Ladezeit einiger Ansichten ist unabhängig davon, wann sie angezeigt werden, lang. Sie können über die Verwaltungsansicht Statistik für Ladezeiten feststellen, welche Arbeitsmappen optimiert werden müssen. Nachfolgend sehen Sie einige einfache Möglichkeiten, wie Sie Arbeitsmappen unter anderem optimieren können:

- Zeigen Sie weniger Informationen in jeder Ansicht an.
- Unterteilen Sie die Ansichten.
- Reduzieren Sie die Anzahl an Filtern.
- Verwenden Sie Datenextrakte.