---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00e949da32a1bb0df491f593c506354a2dc3b439570e31bbc4b5f1f297328bb2
title: Aktionen kürzlich aktiver Benutzer
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server/de-de/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 287cad68c2c154a1839ee2d60420189c230020ddf45dd7d1fe0a2bd325a981b9
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Zum Hauptinhalt springen](#main-content)

# Aktionen kürzlich aktiver Benutzer

Die Ansicht "Aktionen kürzlich aktiver Benutzer" zeigt an, welche angemeldeten Benutzer in den letzten 24 Stunden auf Tableau Server aktiv waren. Dies kann hilfreich sein, wenn Sie Wartungsaufgaben vornehmen müssen oder wissen möchten, wie viele und welche Benutzer davon betroffen sind und was sie auf Tableau Server vornehmen.

Die Ansicht Aktiv sowie die Ansichten für kürzlich aktive und im Leerlauf befindliche Benutzer, die zurzeit bei Tableau Server angemeldet sind. In dieser Ansicht gilt ein Benutzer als aktiv, der in den letzten 5 Minuten eine Aktion durchgeführt hat. Als kürzlich aktiv gilt ein Benutzer, der in den letzten 30 Minuten eine Aktion vorgenommen hat. Und ein Benutzer, dessen letzte Aktion länger als 30 Minuten her ist, wird als untätig aufgeführt. Die Aktionen werden im unteren Abschnitt der Ansicht angezeigt.

![Eine Tabelle mit zwei Abschnitten. Der erste Abschnitt enthält eine Liste der Benutzer, ihre zugehörigen Site-Namen und den Zeitpunkt ihrer letzten Aktivität. Der zweite Abschnitt zeigt ein Streudiagramm der Benutzeraktionen im Zeitverlauf.](/tableau/current/de-de/server/de-de/Img/adminview_recentuser.png)

Wählen Sie einen Benutzer aus, um nur die Aktionen anzuzeigen, die dieser Benutzer kürzlich ausgeführt hat. Bewegen Sie den Mauszeiger über eine Aktion, um die Details der Aktion anzuzeigen.

![Der Tooltip zeigt den Typ der Aktion an, die ein Benutzer zuletzt ausgeführt hat, und wann die Aktion stattgefunden hat.](/tableau/current/de-de/server/de-de/Img/adminview_user_recent01.png)