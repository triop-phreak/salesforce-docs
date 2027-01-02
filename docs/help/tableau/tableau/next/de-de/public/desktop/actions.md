---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f72329c14c1d2788186e2440ad5984c529d76eac6262d9bd9201460bbac6a06f
title: Aktionen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/public/desktop/actions.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/de-de/actions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8939b341175f57c13829ee1d4ddff65eb8e38f767faca8489785af6b365de2e
description: Add interactivity with filter, highlight, URL, parameter, and set actions that respond to user selections.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Aktionen

Fügen Sie Ihren Daten Kontext und Interaktivität hinzu, indem Sie Aktionen verwenden. Benutzer interagieren mit Ihren Visualisierungen, indem sie Markierungen auswählen, mit der Maus auf etwas zeigen oder auf einen Link in einem Quickinfo-Menü klicken. Mit den von Ihnen definierten Aktionen ermöglichen Sie die Navigation in der Ansicht und deren Änderung.

Wenn in einem Dashboard z. B. die Hausverkäufe nach Gebieten dargestellt werden, könnten mithilfe von Aktionen relevante Informationen für ein ausgewähltes Gebiet angezeigt werden. Durch das Auswählen eines Gebiets in einer Ansicht kann eine Karte hervorgehoben, eine Liste mit Häusern gefiltert und eine Webseite mit relevanten Zensusdaten geöffnet werden. Für weitere Informationen und Beispiele, siehe [Eine grobe Richtlinie zu Dashboard-Aktionen](https://public.tableau.com/de-de/s/blog/2015/06/rough-guide-dashboard-actions) auf dem Tableau Public Blog.

## Aktionstypen

Es gibt verschiedene Typen von Aktionen, die jeweils einen anderen Zweck haben:

- **Filtern**. Verwenden Sie die Daten aus einer Ansicht, um die Daten in einer anderen Ansicht zu filtern.
- **Hervorheben**. Lenken Sie die Aufmerksamkeit auf interessante Markierungen, indem sie alle anderen Markierungen abblenden.
- **Zur URL navigieren**. Erstellen Sie Hyperlinks zu externen Ressourcen (z. B. zu einer Webseite oder einer Datei).
- **Gehe zu Blatt**. Vereinfachen Sie die Navigation zu anderen Arbeitsblättern, Dashboards oder Storys in derselben Arbeitsmappe.
- **Parameter ändern**. Ermöglicht es Benutzern, Parameterwerte zu ändern, indem sie direkt mit Markierungen auf einem Viz interagieren.
- **Satzwerte ändern**. Lassen Sie Benutzer die Werte in einem Set ändern, indem Sie direkt mit den Markierungen auf einer Viz interagieren.

## Reihenfolge der Vorgänge

Aktionen werden von Tableau in einer bestimmten Reihenfolge ausgeführt:

1. Parameter
2. Satz
3. Filter
4. Zu einem Blatt gehen
5. Hervorheben
6. Zu einer URL wechseln

Innerhalb jedes Typs werden Aktionen in alphabetischer Reihenfolge ausgeführt. Das heißt, wenn es zwei Filteraktionen gibt, wird _„Das ist eine Filteraktion“_ vor _„Dies ist ein Filter“_ durchgeführt.

## Andere Artikel in diesem Abschnitt