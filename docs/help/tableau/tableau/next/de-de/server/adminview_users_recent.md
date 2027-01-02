---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e1fea93ffc91d654c42a0e27c713f2de8b3512f8b391e729eac6335ef6c7c64f
title: Aktionen kürzlich aktiver Benutzer
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/adminview_users_recent.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/adminview_users_recent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b6fe31513d73fcdc18ba10d6607e75bd6b80c9ce80b30d34d8ac2e1dc5f66c5
description: Use the Actions by Recent Users view to see which signed-in users were active in the past 24 hours.
---
[Zum Hauptinhalt springen](#main-content)

# Aktionen kürzlich aktiver Benutzer

Die Ansicht "Aktionen kürzlich aktiver Benutzer" zeigt an, welche angemeldeten Benutzer in den letzten 24 Stunden auf Tableau Server aktiv waren. Dies kann hilfreich sein, wenn Sie Wartungsaufgaben vornehmen müssen oder wissen möchten, wie viele und welche Benutzer davon betroffen sind und was sie auf Tableau Server vornehmen.

Die Ansicht Aktiv sowie die Ansichten für kürzlich aktive und im Leerlauf befindliche Benutzer, die zurzeit bei Tableau Server angemeldet sind. In dieser Ansicht gilt ein Benutzer als aktiv, der in den letzten 5 Minuten eine Aktion durchgeführt hat. Als kürzlich aktiv gilt ein Benutzer, der in den letzten 30 Minuten eine Aktion vorgenommen hat. Und ein Benutzer, dessen letzte Aktion länger als 30 Minuten her ist, wird als untätig aufgeführt. Die Aktionen werden im unteren Abschnitt der Ansicht angezeigt.

![Eine Tabelle mit zwei Abschnitten. Der erste Abschnitt enthält eine Liste der Benutzer, ihre zugehörigen Site-Namen und den Zeitpunkt ihrer letzten Aktivität. Der zweite Abschnitt zeigt ein Streudiagramm der Benutzeraktionen im Zeitverlauf.](/tableau/next/de-de/server/de-de/Img/adminview_recentuser.png)

Wählen Sie einen Benutzer aus, um nur die Aktionen anzuzeigen, die dieser Benutzer kürzlich ausgeführt hat. Bewegen Sie den Mauszeiger über eine Aktion, um die Details der Aktion anzuzeigen.

![Der Tooltip zeigt den Typ der Aktion an, die ein Benutzer zuletzt ausgeführt hat, und wann die Aktion stattgefunden hat.](/tableau/next/de-de/server/de-de/Img/adminview_user_recent01.png)