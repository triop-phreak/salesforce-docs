---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3f234331b4296de2f85bafdc5959bf8c073c307f030709b687e032c8c4752e9
title: Beschleunigen von Visualisierungen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/perf_visualization.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/perf_visualization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5719e69dfedec9ff8962e5b7a62bc3491d6854de1495550326028ac61f3c96e8
description: Make visualizations faster by reducing scope, filters, and marks.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Beschleunigen von Visualisierungen

Sie haben viel Arbeit in Ihre Visualisierung – Ansicht, Dashboard oder Story – investiert, um ein Argument zu belegen oder einen Sachverhalt zu schildern. Sie möchten Ihr Publikum nicht verlieren, während Sie warten, bis die Visualisierung geladen ist. Mithilfe der Richtlinien in diesem Thema können Sie die Geschwindigkeit Ihrer Visualisierungen verbessern.

## Reduzieren Sie den Umfang.

Bei der Erstellung von Ansichten, Dashbords oder Storys ist es verlockend, die Visualisierung mit Informationen zu überladen, da es so einfach ist, Ansichten mehr Felder und Berechnungen und Arbeitsmappen mehr Blätter hinzuzufügen. Dies kann jedoch die Visualisierung und das Rendern mehr und mehr verlangsamen.

Denken Sie daran, dass jedes Arbeitsblatt mindestens eine Datenabfrage ausführt. Je mehr Blätter vorhanden sind, umso länger dauert es daher, die Visualisierung zu rendern.

Nutzen Sie die Tatsache, dass Tableau dazu konzipiert ist, Ihren Benutzern interaktive Visualisierungen zu bieten, und verteilen Sie die Daten ggf. über mehrere Visualisierungen. Gehen Sie beim Entwurf Ihrer Visualisierung strategisch vor. Je weniger Blätter und Datenquellen Sie verwenden, umso schneller wird die Visualisierung.

## Beschränken Sie die Anzahl der Filter in der Ansicht.

Filter, die Sie in Ihre Ansicht aufnehmen (früher als Schnellfilter bezeichnet) sind eine sehr leistungsfähige Funktion von Tableau, mit der Sie ansprechende, interaktive Visualisierungen für Ihre Benutzer erstellen können. Filter werden im folgenden Screenshot auf der rechten Seite hervorgehoben:

![Filter für ausgewählte Werte.](/tableau/next/de-de/pro/desktop/de-de/Img/perf_interactive_filters.png)

Jeder interaktive Filter, den Sie einer Ansicht hinzufügen, erfordert eine Abfrage zum Ausfüllen der Optionen. Wenn Sie Ihrem Dashboard zahlreiche interaktive Filter hinzufügen, kann das Rendern des Dashboards zeitaufwendig sein.

Wenn Sie außerdem festlegen, dass nur die relevanten Werte eines Filters gezeigt werden, muss eine Abfrage ausgeführt werden, um die angezeigten Werte zu aktualisieren, sobald die Filter geändert werden. Verwenden Sie diese Option nicht allzu oft.

## Verringern Sie die Markierungen in der Ansicht.

Es gibt keine feste Regel, wann die Anzahl der Markierungen zu hoch ist. Beachten Sie jedoch, dass mehr Verarbeitungsleistung und Arbeitsspeicher erforderlich sind, je höher die Anzahl der Markierungen ist. Die Anzahl der Markierungen wird links unten in der Statusleiste des Tableau Desktop\-Fensters angezeigt. Achten Sie auf umfangreiche Kreuztabellen und Karten mit komplexen benutzerdefinierten Polygonen. Denken Sie daran, dass zu viele Datenpunkte in einer Ansicht auch ihren Wert für die visuelle Analyse verringern können, da der Betrachter mit Informationen überflutet wird.

Um dieses Problem zu vermeiden, stellen Sie verwandte Ansichten zusammen, und verbinden Sie sie mit Aktionsfiltern, sodass Sie bei der Untersuchung Ihrer Daten von einer Übersicht zu einer detaillierteren Ansicht gelangen. Stellen Sie sicher, dass Sie alle nicht benötigten Dimensionen aus dem Detail \-Container entfernen. Sie können auch versuchen, Ihre Daten in anderen Ansichtstypen anzuzeigen, um die effektivste Möglichkeit festzustellen.

## Zoomen Sie, ohne zu filtern.

Wenn Benutzer eine Visualisierung mit einer großen Anzahl von Markierungen vergrößern, filtert Tableau die Markierungen nicht heraus, die Sie nicht sehen können. Es ändert sich nur die Ansicht der Daten, nicht die Gesamtanzahl der Markierungen. Wenn Sie nur einen Teil der Daten benötigen, filtern Sie die überflüssigen Daten heraus.