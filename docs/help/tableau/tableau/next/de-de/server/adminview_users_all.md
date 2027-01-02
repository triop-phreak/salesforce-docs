---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83b1276502ff3fcd02a8f883d8a6b2b29887ce9d9cb4fe99b7081c0ccd397320
title: Aktionen aller Benutzer
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/adminview_users_all.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/adminview_users_all.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9232158d2e162510b77fb3c8c2875a942a6427f397690bab2ff0a7e89e22f9b1
description: Use the Actions by All Users view to see overall usage and active user counts on Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Aktionen aller Benutzer

Mit der Ansicht "Aktionen aller Benutzer" können Sie anzeigen, wie Ihre Tableau Server\-Installation verwendet wird. Sie können nach Aktionen und nach Zeitraum filtern. Serveradministratoren können nach Site filtern. Der Zähler für die Gesamtbenutzer zeigt die Anzahl der Benutzer an, die eine Aktion ausgeführt haben. Dieser Wert wird durch die Filterung nicht beeinflusst. Der Zähler für den aktiven Benutzer zeigt die Anzahl der aktiven Benutzer, die eine der ausgewählten Aktionen ausgeführt haben.

![Ein Liniendiagramm zeigt die von Benutzern über einen Zeitraum von sieben Tagen auf einem Server ausgeführten Aktionen.](/tableau/next/de-de/server/de-de/Img/adminview_user_access.png)

Bis zu drei separate Gruppen von Zeitachsen zeigen Ihnen, wie Benutzer Tableau Server über einen von Ihnen festgelegten Zeitraum (standardmäßig die letzten 7 Tage) verwenden. Wenn keine Aktionen für eine bestimmte Gruppe ausgewählt sind, wird diese Gruppe nicht angezeigt. Mögliche Gruppen sind:

- Zugriff & Interaktionen – Zeigt Ihnen die Anmeldeaktivität, den Ansichtszugriff und die Datenquellenverwendung.
- Veröffentlichen und Herunterladen – Zeigt das Veröffentlichen und Herunterladen der Schemas, Arbeitsmappen und Datenquellen.
- Abonnements – Zeigt die Anzahl der für Arbeitsmappen und Ansichten gesendeten Abonnement-E-Mails. Außerdem wird die Anzahl der Schema-Ausführungen angezeigt.

Verwenden Sie die Legende unten, um eine Teilmenge der angezeigten Aktionen anzuzeigen. Klicken Sie auf eine einzelne Aktion, um die Zeile für die Aktion zu markieren, oder verwenden Sie **Strg + Klick** für mehrere Aktionen, um mehrere Aktionen zu markieren. Wenn Sie die Auswahl löschen und alle ausgewählten Aktionen anzeigen möchten, klicken Sie auf eine beliebige Aktion in der Legende.