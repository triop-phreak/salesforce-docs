---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1961d47ac88ebd863e100dc56a3e89b899ea0caff1f6365f12ecd20dbca5af0
title: Aktionen kürzlich aktiver Benutzer
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/adminview_users_recent.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2a2b42ae6185da6b4ee5958aca411347623bdf6dd718cb55c8e24f2f1c6419ca
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Zum Hauptinhalt springen](#main-content)

# Aktionen kürzlich aktiver Benutzer

Die Ansicht "Aktionen kürzlich aktiver Benutzer" zeigt an, welche angemeldeten Benutzer in den letzten 24 Stunden auf Tableau Server aktiv waren. Dies kann hilfreich sein, wenn Sie Wartungsaufgaben vornehmen müssen oder wissen möchten, wie viele und welche Benutzer davon betroffen sind und was sie auf Tableau Server vornehmen.

Die Ansicht Aktiv sowie die Ansichten für kürzlich aktive und im Leerlauf befindliche Benutzer, die zurzeit bei Tableau Server angemeldet sind. In dieser Ansicht gilt ein Benutzer als aktiv, der in den letzten 5 Minuten eine Aktion durchgeführt hat. Als kürzlich aktiv gilt ein Benutzer, der in den letzten 30 Minuten eine Aktion vorgenommen hat. Und ein Benutzer, dessen letzte Aktion länger als 30 Minuten her ist, wird als untätig aufgeführt. Die Aktionen werden im unteren Abschnitt der Ansicht angezeigt.

![Eine Tabelle mit zwei Abschnitten. Der erste Abschnitt enthält eine Liste der Benutzer, ihre zugehörigen Site-Namen und den Zeitpunkt ihrer letzten Aktivität. Der zweite Abschnitt zeigt ein Streudiagramm der Benutzeraktionen im Zeitverlauf.](/tableau/current/de-de/server-linux/de-de/Img/adminview_recentuser.png)

Wählen Sie einen Benutzer aus, um nur die Aktionen anzuzeigen, die dieser Benutzer kürzlich ausgeführt hat. Bewegen Sie den Mauszeiger über eine Aktion, um die Details der Aktion anzuzeigen.

![Der Tooltip zeigt den Typ der Aktion an, die ein Benutzer zuletzt ausgeführt hat, und wann die Aktion stattgefunden hat.](/tableau/current/de-de/server-linux/de-de/Img/adminview_user_recent01.png)