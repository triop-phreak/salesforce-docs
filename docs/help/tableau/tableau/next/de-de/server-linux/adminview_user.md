---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a11f496606505f180a27f33d64ac6aa46684ec4348748245bdb459e3d00a9b56
title: Aktionen einzelner Benutzer
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/adminview_user.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/adminview_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f3bf8f79c0b53225b9dab9707fa57b410a41cdd259bdfde5d1f481ee48458c4
description: Use the Actions by Specific User view to see how an individual user works in Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# Aktionen einzelner Benutzer

Mit der Ansicht "Aktionen einzelner Benutzer" können Sie herausfinden, wie einzelne Benutzer in Ihrer Tableau Server\-Installation arbeiten. Sie können nach Benutzername, Aktionen und Zeitraum filtern. Serveradministratoren für Installationen mit mehreren Sites können nach Site filtern.

![Die Visualisierung zeigt die Serveraktionen eines Benutzers der letzten Woche an, mit unterschiedlichen Zeilen für jeden Aktionstyp, einschließlich Zugriff und Interaktionen, Veröffentlichungen und Downloads sowie Abonnements.](/tableau/next/de-de/server-linux/de-de/Img/adminview_user_specific.png)

Bis zu drei separate Gruppen der Zeitachsen zeigen Ihnen, wie ein ausgewählter Benutzer Tableau Server über einen von Ihnen angegebenen Zeitraum (standardmäßig die letzten 7 Tage) verwendet. Wenn für eine bestimmte Gruppe keine Aktionen ausgewählt sind oder keine Aktionen vorgenommen wurde, wird diese Gruppe nicht angezeigt. Mögliche Gruppen sind:

- Zugriff & Interaktionen – Zeigt Ihnen die Anmeldeaktivität, den Ansichtszugriff und die Datenquellenverwendung. Dies bedeutet jede Interaktion mit einer Datenquelle durch den ausgewählten Benutzer, einschließlich Extraktaktualisierungen, die von diesem Benutzer geplant wurden, oder das Zugreifen des Benutzers auf eine dieser Datenquelle zugeordnete Arbeitsmappe.
- Veröffentlichen und Herunterladen – Zeigt das Veröffentlichen und Herunterladen der Schemas, Arbeitsmappen und Datenquellen.
- Abonnements – Zeigt die Anzahl der für Arbeitsmappen und Ansichten gesendeten Abonnement-E-Mails. Außerdem wird die Anzahl der Schema-Ausführungen angezeigt.

Ein Balkendiagramm unten in der Ansicht zeigt an, welche Elemente der ausgewählte Benutzer verwendet.

Verwenden Sie die Legende unten, um eine Teilmenge der angezeigten Aktionen anzuzeigen. Klicken Sie auf eine einzelne Aktion, um die Zeile für die Aktion zu markieren, oder verwenden Sie **Strg + Klick** für mehrere Aktionen, um mehrere Aktionen zu markieren. Wenn Sie die Auswahl löschen und alle ausgewählten Aktionen anzeigen möchten, klicken Sie auf eine beliebige Aktion in der Legende.