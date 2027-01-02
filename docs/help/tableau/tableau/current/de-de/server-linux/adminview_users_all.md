---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf496db1056ed033c89aee23d5fddc6aaa9ea90e9f9e4859ddd3880d28926262
title: Aktionen aller Benutzer
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/adminview_users_all.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79f24acb20180a73ff95400d138a0511a02df2eb2d117979746f01a52eaf88cd
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Aktionen aller Benutzer

Mit der Ansicht "Aktionen aller Benutzer" können Sie anzeigen, wie Ihre Tableau Server\-Installation verwendet wird. Sie können nach Aktionen und nach Zeitraum filtern. Serveradministratoren können nach Site filtern. Der Zähler für die Gesamtbenutzer zeigt die Anzahl der Benutzer an, die eine Aktion ausgeführt haben. Dieser Wert wird durch die Filterung nicht beeinflusst. Der Zähler für den aktiven Benutzer zeigt die Anzahl der aktiven Benutzer, die eine der ausgewählten Aktionen ausgeführt haben.

![Ein Liniendiagramm zeigt die von Benutzern über einen Zeitraum von sieben Tagen auf einem Server ausgeführten Aktionen.](/tableau/current/de-de/server-linux/de-de/Img/adminview_user_access.png)

Bis zu drei separate Gruppen von Zeitachsen zeigen Ihnen, wie Benutzer Tableau Server über einen von Ihnen festgelegten Zeitraum (standardmäßig die letzten 7 Tage) verwenden. Wenn keine Aktionen für eine bestimmte Gruppe ausgewählt sind, wird diese Gruppe nicht angezeigt. Mögliche Gruppen sind:

- Zugriff & Interaktionen – Zeigt Ihnen die Anmeldeaktivität, den Ansichtszugriff und die Datenquellenverwendung.
- Veröffentlichen und Herunterladen – Zeigt das Veröffentlichen und Herunterladen der Schemas, Arbeitsmappen und Datenquellen.
- Abonnements – Zeigt die Anzahl der für Arbeitsmappen und Ansichten gesendeten Abonnement-E-Mails. Außerdem wird die Anzahl der Schema-Ausführungen angezeigt.

Verwenden Sie die Legende unten, um eine Teilmenge der angezeigten Aktionen anzuzeigen. Klicken Sie auf eine einzelne Aktion, um die Zeile für die Aktion zu markieren, oder verwenden Sie **Strg + Klick** für mehrere Aktionen, um mehrere Aktionen zu markieren. Wenn Sie die Auswahl löschen und alle ausgewählten Aktionen anzeigen möchten, klicken Sie auf eine beliebige Aktion in der Legende.