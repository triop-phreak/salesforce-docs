---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbe34602fb1451152fa420f52311600f5b1aee97a2e4a07291b2d3eb955169ba
title: Design mit Blick auf die Leistung beim Aufbauen einer Ansicht
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/perf_build_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/perf_build_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 74f9c11ed39e7888c7e151f5efedba7d1bfaf4b21e548e891d31b835c0d5fa25
description: Design for performance while building a view in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Design mit Blick auf die Leistung beim Aufbauen einer Ansicht

Sie haben eine Verbindung zu Ihren Daten hergestellt und Ihre Datenquelle aufgebaut. Als Nächstes bauen Sie eine Ansicht in Tableau auf. Bei Großaufnahmen der Arbeitsmappe sind einige Dinge zu beachten, mit denen Sie die Leistung schon beim Aufbauen und nach dem Erstellen steigern.

## Daten über die Funktion "Feld beschreiben" kennenlernen

Statt eine Dimension auf den Container "Zeilen" zu ziehen, sodass Sie die Daten begutachten können (wobei Tableau die Daten als Kreuztabelle darstellen muss, einer der langsamsten Visualisierungstypen), wählen Sie die Option Feld beschreiben. Klicken Sie mit der rechten Maustaste auf das Feld im Bereich Daten. Eine Beschreibung des Datentyps gemäß den Angaben in der Datenquelle sowie ein Beispiel für die Mitgliedswerte der Dimension werden angezeigt.

## Arbeitsmappen auf eine verarbeitbare Größe beschränken

Je weniger Arbeitsblätter und Datenquellen eine Arbeitsmappe enthält, desto besser ist ihre Leistung. Wenn Sie ein umfangreiches Thema erkunden und dabei in die Versuchung geraten, alle Daten in eine einzige, riesige Arbeitsmappe zu packen, denken Sie noch einmal darüber nach. Achten Sie darauf, ob Ihre Arbeitsmappe langsamer wird, wenn Sie eine neue Ansicht und weitere Abfragen einfügen. Falls die Leistung leidet, wenn Sie den Umfang Ihrer Arbeitsmappen vergrößern, sollten Sie Ihre Arbeitsmappe in separate Dateien aufteilen.

## Automatische Aktualisierungen deaktivieren

Wenn Sie ein Feld in einem Container platzieren, wird die Datenquelle automatisch durch Tableau abgefragt und somit die Ansicht erzeugt. Wenn Sie eine komplexe Datenansicht erstellen, können die Abfragen lange dauern und die Systemleistung deutlich beeinträchtigen. In diesem Fall können Sie in Tableau die Abfragen beim Aufbauen einer Ansicht deaktivieren. Sobald Sie die Ansicht erstellt haben und das Ergebnis anzeigen möchten, können Sie die Abfragen wieder aktivieren. Weitere Informationen finden Sie im Thema über das [Ausschalten der automatischen Aktualisierungsfunktion zur Leistungssteigerung](https://help.tableau.com/current/pro/desktop/de-de/queries_autoupdates.htm).

## Warnungen beachten

Tableau zeigt ein Dialogfeld mit einer Warnung in Bezug auf die Leistung an, wenn Sie versuchen, eine große Dimension (mit vielen Elementen) auf einem Container zu platzieren. Das Dialogfeld bietet vier Möglichkeiten (siehe nachfolgende Abbildung). Wenn Sie alle Elemente hinzufügen möchten, kann dies zu erheblichen Leistungseinbußen führen.

![Eine Warnmeldung, wenn die Anzahl der zu einem Container hinzugefügten Mitglieder das empfohlene Maximum überschreitet, hebt eine Option zum Filtern und anschließenden Hinzufügen hervor.](/tableau/current/de-de/pro/desktop/de-de/Img/wwd_warning.png)

Unter Umständen wird auch eine Warnung angezeigt, wenn Sie versuchen, zu viele Bereiche in einer Tabelle anzulegen. In diesem Fall warnt Sie Tableau, dass die angeforderte Tabelle "mehr als die empfohlene maximale Anzahl an Bereichen enthält". Nehmen Sie nach Möglichkeit nur maximal die empfohlene Anzahl an Bereichen in die Ansicht auf, unter anderem auch deshalb, weil die Ansicht sonst überfrachtet und nutzlos würde.