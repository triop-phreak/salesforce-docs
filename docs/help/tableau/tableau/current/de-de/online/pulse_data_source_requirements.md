---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c1132af853ee0562e1647ec73156698ba881a9e09acbbb29c6f15d7298fb13ba
title: Einrichten Ihrer Daten für Tableau Pulse
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/pulse_data_source_requirements.md
canonical_url: https://help.tableau.com/current/online/de-de/pulse_data_source_requirements.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02182cf0631d35e8e631c42600b19af0ff3afb1bd8ebb12af2b1cbbe94126668
description: Data source requirements for creating metric definitions in Tableau Pulse.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Einrichten Ihrer Daten für Tableau Pulse

Sie erstellen eine Metrikdefinition in Tableau Pulse, indem Sie eine Verbindung zu einer veröffentlichten Datenquelle in Tableau Cloud herstellen. Diese Datenquelle sollte Zeitreihendaten enthalten, die vollständig, gut strukturiert und eindeutig beschriftet sind. Folgen Sie den Richtlinien in diesem Artikel, um Ihre Datenquelle zu strukturieren. Informationen über das Erstellen von Metrikdefinitionen auf Basis einer Datenquelle finden Sie unter [Erstellen von Metriken mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm).

## Allgemeine Anforderungen an die Datenquelle

Stellen Sie sicher, dass die Datenquelle, mit der Sie arbeiten, die folgenden Kriterien erfüllt.

- Es handelt sich um eine einzelne veröffentlichte Datenquelle. Sie können keine Verbindung zu einer Datenquelle herstellen, die in eine Arbeitsmappe eingebettet ist, und Sie können keine Verbindung zu mehreren Datenquellen herstellen oder eine Datenverschmelzung verwenden, es sei denn, Sie kombinieren die Daten vor der Veröffentlichung der Datenquelle. Die Datenquelle kann ein Extrakt oder eine Live-Verbindung sein und kann eine virtuelle Verbindung verwenden oder eine direkte Verbindung zu den Daten herstellen.
- Sie verfügen über die Berechtigung „Verbinden“ „Ansicht“ und „Metrikdefinition erstellen“ für die Datenquelle.
- Die Datenquelle enthält Folgendes:
    - Eine Kennzahl, die als Summe, Durchschnitt, Median, Maximum oder Minimum aggregiert werden soll, oder eine Dimension, die als Anzahl oder Anzahl (eindeutig) aggregiert werden soll.
    - Eine Zeitdimension für die Zeitreihe der Metrik. Tableau Pulse überwacht Daten im Zeitverlauf, sodass einzelne Zeitpunktwerte keine gültige Metrik ergeben. Die für die Zeitreihe unterstützten Granularitäten sind Tag, Woche, Monat, Quartal und Jahr. Daten, die eine geringere Granularität erfordern (Stunde oder Minute), eignen sich nicht gut für Tableau Pulse.
    - Mindestens eine Dimension, die zum Filtern der Daten und Erkenntnisse verwendet werden kann.

Tableau Pulse zeigt die Dimensionsnamen und -werte an, die Sie als Filter zu Metriken und im Erkenntnistext hinzufügen. Diese Namen und Werte in Ihrer Datenquelle sollten für andere leicht verständlich sein. Um den Zuschauern das optimale Erlebnis zu bieten, befolgen Sie diese Empfehlungen, sodass die Namen und Werte zur Umgangssprache von Tableau Pulse passen.

- Verwenden Sie im Titelstil Groß- und Kleinschreibung statt ausschließlich Großbuchstaben.
- Verwenden Sie zum Trennen von Wörtern Leerzeichen anstelle von Bindestrichen oder Unterstrichen.
- Verwenden Sie keine Sonderzeichen.
- Verwenden Sie keine booleschen Felder, die als `true` oder `false` angezeigt werden.
- Verwenden Sie keine Felder, die aus IDs oder anderen unleserlichen Zeichenfolgen bestehen.

Für benutzerdefinierte Kalender, Ziele und Schwellenwerte müssen zusätzliche Daten zu Ihrer Datenquelle hinzugefügt werden. Informationen zum Einrichten der Datenquelle für diese Funktionen finden Sie unter [Anforderungen an benutzerdefinierte Kalender](#ds-requirement-calendar) und [Anforderungen für Datenquellenziele und Schwellenwerte](#ds-requirement-goals).

## Anforderungen an benutzerdefinierte Kalender

Legen Sie einen benutzerdefinierten Kalender in Tableau Pulse fest, wenn in Ihrer Organisation kein standardmäßiger gregorianischer Kalender verwendet wird. Sie können beispielsweise einen Kalender definieren, der an dem [4-5-4-Kalender der National Retail Federation (NRF)](https://nrf.com/resources/4-5-4-calendar) ausgerichtet ist.

In Ihrer Datenquelle muss ein benutzerdefinierter Kalender definiert sein, und alle Kalenderfelder müssen zu derselben Tabelle gehören. Der benutzerdefinierte Kalender muss nicht zu derselben Tabelle gehören wie Ihre Metrikdaten. Wenn sich der benutzerdefinierte Kalender in einer separaten Tabelle befindet, erstellen Sie eine Beziehung zwischen dieser Tabelle und der Metrikdatentabelle.

Fügen Sie keine Sicherheits- oder Datenquellenfilter auf Zeilenebene hinzu, durch die Daten aus der Kalendertabelle entfernt werden. Wenn Sie der Transaktionstabelle in Ihrer Datenquelle einen Filter hinzufügen, stellen Sie sicher, dass der Filterbereich nur auf diese Tabelle und nicht auf diese Tabelle und zugehörige Tabellen festgelegt ist. Informationen zum Festlegen des Bereichs für Datenquellenfilter finden Sie unter [Erstellen eines Datenquellenfilters](https://help.tableau.com/current/pro/desktop/de-de/filtering_datasource.htm#create-filter).

Jede Zeile des benutzerdefinierten Kalenders stellt ein Datum dar und enthält diese Felder.

- Referenzdatum

- Das gregorianische Standarddatum, das Sie dem benutzerdefinierten Kalender zuordnen
- Datentyp: Datum
- Beispiel: 1. Januar 2025

- Tag des Jahres

- Datentyp: Zahl (fortlaufende Dimension)
- Beispiel: 333

- Woche des Jahres

- Datentyp: Zahl (fortlaufende Dimension)
- Beispiel: 48

- Monat des Jahres

- Datentyp: Zahl (fortlaufende Dimension)
- Beispiel: 11

- Monatsname

- Datentyp: Zeichenfolge
- Beispiel: Dezember

- Quartal

- Datentyp: Zahl (fortlaufende Dimension)
- Beispiel: 4

- Jahr

- Datentyp: Zahl (fortlaufende Dimension)
- Beispiel: 2024

Das Format für Datumsangaben in Tableau variiert je nach dem von einem Benutzer festgelegten Gebietsschema, und einige Felder werden nicht in allen Gebietsschemata verwendet. Zum Beispie wird bei Gebietsschemata mit Einstellung auf Japanisch oder Chinesisch der „Monat des Jahres“ anstelle des „Monatsnamens“ angezeigt.

Nachdem Sie Ihrer Datenquelle den benutzerdefinierten Kalender hinzugefügt haben, konfigurieren Sie den Kalender als Teil der Metrikdefinition. Weitere Informationen finden Sie unter [Einrichten eines benutzerdefinierten Kalenders](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#custom-calendar).

### Validierung eines benutzerdefinierten Kalenders

Stellen Sie sicher, dass der benutzerdefinierte Kalender vollständig und konsistent ist und keine Datumsangaben oder Zahlen auslässt. Befolgen Sie diese Richtlinien, um sicherzustellen, dass Ihr benutzerdefinierter Kalender gültig ist.

- Zu jedem Referenzdatum sind alle Felder vorhanden.
- Die Felder haben den korrekten Datentyp.
- Der erste Eintrag in der Tabelle ist das erste Referenzdatum.
- Die Referenzdaten sind chronologisch geordnet.
- Das Referenzdatum schließt jeden Tag des Jahres ein, auch wenn für diesen Tag keine Geschäftsdaten vorliegen.
- Der Tag des Jahres, die Woche des Jahres, der Monat des Jahres und das Quartal des Jahres beginnen mit 1 und werden um 1 erhöht, ohne dass Zahlen übersprungen werden.
- Die Woche hat 7 Tage. Wenn ein Jahr mit einer angefangenen Woche endet, muss das nächste Jahr so mit einer Restwoche beginnen, dass die 2 Wochen zusammen 7 Tage ergeben. Wenn etwa die Woche 53 eines Jahres nur 2 Tage hat, muss Woche 1 des nächsten Jahres 5 Tage enthalten, sodass beide zusammen eine 7-Tage-Woche bilden und die Woche 2 die Tage 6-12 enthält.
- Der Monatsname ist für jede Monatsnummer über alle Jahre im Kalender hinweg identisch.
- Ein Jahr hat 4 Quartale.
- Jedes Quartal beginnt und endet mit einem vollständigen Monat. Monate können nicht auf mehrere Quartale aufgeteilt werden.
- Die Daten enthalten die 2 vorangegangenen Kalenderjahre. Metriken mit einem Vergleich mit dem Vorjahr verwenden diese Daten, um den korrekten Vergleich zu bestimmen.
- Die Daten sind bis zum Ende eines benutzerdefinierten Jahres vollständig. Wenn zukünftige Daten in ein neues benutzerdefiniertes Jahr verschoben werden, schließen Sie den vollständigen Satz von Daten für dieses Jahr ein, jedoch nicht mehr als 4 Jahre nach dem Ende des aktuellen benutzerdefinierten Jahres.

Tableau Pulse validiert die Felder im benutzerdefinierten Kalender. Wenn es ein Problem mit Ihrem benutzerdefinierten Kalender gibt, wird eine Fehlermeldung angezeigt, die Ihnen bei der Fehlerbehebung behilflich ist.

| Problem | Beispiel einer Fehlermeldung |
| --- | --- |
| Übersprungenes Referenzdatum | Vor dem 1. Februar 2026 gibt es ein übersprungenes Referenzdatum. Der benutzerdefinierte Kalender muss alle Datumsangaben eines Jahres enthalten. |
| Doppeltes Referenzdatum | Es gibt einen doppelten Eintrag für den 1. Februar 2026. Jedes Referenzdatum darf nur einmal vorkommen. |
| Übersprungener Tag des Jahres | Am 1. Februar 2026 gibt es einen übersprungenen Tag im Jahr. Der Tag des Jahres muss sich um 1 erhöhen, ohne dass Zahlen übersprungen werden. |
| Übersprungene Woche des Jahres | Am 1. Februar 2026 gibt es eine übersprungene Woche des Jahres. Die Woche des Jahres muss sich um 1 erhöhen, ohne dass Zahlen übersprungen werden. |
| Unvollständige Woche des Jahres | Für die Woche vor dem 1. Februar 2026 gibt es eine unvollständige Woche des Jahres. Eine Woche muss 7 Tage haben. |
| Nicht genügend Tage im Jahr, damit die Woche des Jahres möglich ist | Die Woche des Jahres am 1. Februar 2026 ist nicht gültig. Eine Woche muss 7 Tage haben. |
| Übersprungener Monat des Jahres | Am 1. Februar 2026 wird ein Monat des Jahres übersprungen. Der Monat des Jahres muss sich um 1 erhöhen, ohne dass Zahlen übersprungen werden. |
| Uneinheitlicher Monatsname | Am 1. Februar 2026 gibt es einen uneinheitlichen Monatsnamen. Der Monatsname muss für alle entsprechenden Monate des Jahres gleich sein. |
| Monatsname fehlt | Am 1. Februar 2026 gibt es noch keinen Monatsnamen. Für jedes Referenzdatum sind alle Felder erforderlich. |
| Doppelter Monatsname | Der Monatsname des 1. Februar 2026 wird bereits für eine andere Monatszahl verwendet. Der Monatsname muss sich auf eine einzige Monatszahl beziehen. |
| Übersprungenes Quartal | Am 1. Februar 2026 wird ein Quartal übersprungen. Das Quartal muss sich um 1 erhöhen, ohne dass Zahlen übersprungen werden. |
| Nicht genügend Quartale | Das Jahr, das am 31. Januar 2026 endet, hat weniger als 4 Quartale. Ein Jahr muss 4 Quartale haben. |
| Zusätzliches Quartal | Ein Jahr, das am 31. Januar 2026 beginnt, hat mehr als 4 Quartale. Ein Jahr muss 4 Quartale haben. |
| Das Jahr hat nicht genügend Monate, damit das Quartal möglich ist | Das Quartal, das am 1. Februar 2026 beginnt, ist nicht gültig. Das Quartal kann nicht größer als der Monat des Jahres sein. |
| Übersprungenes Jahr | Am 1. Februar 2026 wird ein Jahr übersprungen. Das Jahr muss sich um 1 erhöhen, ohne dass Zahlen übersprungen werden. |
| Feld beginnt nicht mit 1 | Der erste Tag des Jahres, die erste Woche des Jahres, der erste Monat des Jahres oder das erste Quartal des Jahres hat für das Jahr, das am 1. Februar 2026 beginnt, einen anderen Wert als 1. Diese Felder müssen zu Beginn eines Jahres mit 1 beginnen. |
| Wert ist kleiner als 1 | Der Tag des Jahres, die Woche des Jahres, der Monat des Jahres oder das Quartal ist am 1. Februar 2026 0 oder hat einen negativen Wert. Dieses Feld muss mit 1 beginnen. |
| Der Kalender endet vor dem aktuellen Datum | Der benutzerdefinierte Kalender endet am 30. November 2025 und deckt nicht den aktuellen Zeitraum ab. Schließen Sie Referenz-Datumsangaben bis zum Ende des aktuellen benutzerdefinierten Jahres ein. |

### Beispiel für einen benutzerdefinierten Kalender

Um zu verstehen, wie Sie Ihren benutzerdefinierten Kalender strukturieren, [laden Sie einen benutzerdefinierten Beispielkalender herunter](http://help.tableau.com/samples/de-de/pulse/pulse_custom_calendar.csv). In der folgenden Tabelle sind zehn Zeilen aus dem benutzerdefinierten Beispielkalender aufgeführt.

| Referenzdatum | Tag des Jahres | Woche des Jahres | Monat des Jahres | Monatsname | Quartal | Jahr |
| --- | --- | --- | --- | --- | --- | --- |
| 01.01.2025 | 333 | 48 | 11 | Dezember | 4 | 2024 |
| 02.01.2025 | 334 | 48 | 11 | Dezember | 4 | 2024 |
| 03.01.2025 | 335 | 48 | 11 | Dezember | 4 | 2024 |
| 04.01.2025 | 336 | 48 | 11 | Dezember | 4 | 2024 |
| 05.01.2025 | 337 | 49 | 12 | Januar | 4 | 2024 |
| 06.01.2025 | 338 | 49 | 12 | Januar | 4 | 2024 |
| 07.01.2025 | 339 | 49 | 12 | Januar | 4 | 2024 |
| 08.01.2025 | 340 | 49 | 12 | Januar | 4 | 2024 |
| 09.01.2025 | 341 | 49 | 12 | Januar | 4 | 2024 |
| 10.01.2025 | 342 | 49 | 12 | Januar | 4 | 2024 |

## Anforderungen für Datenquellenziele und Schwellenwerte

Es gibt zwei Möglichkeiten, Ziele und Schwellenwerte festzulegen: manuell oder als Teil der Datenquelle. Ein manuelles Ziel bzw. ein manueller Schwellenwert ist einfach eine statische Zahl, die für eine einzelne Metrik eingegeben wird. Daher sind keine Datenquellen erforderlich. Ein Datenquellenziel bzw. ein Schwellenwert wird auf Definitionsebene festgelegt. Diese Ziele bzw. Schwellenwerte verwenden ein Feld aus Ihrer Datenquelle und zeigen basierend auf dieser Definition einen dynamischen Wert für die Metriken an. Weitere Informationen finden Sie unter [Konfigurieren von Datenquellenzielen und -Schwellenwerten](https://help.tableau.com/current/online/de-de/pulse_create_metrics.htm#ds-goal) und [Festlegen von manuellen Zielen und Schwellenwerten mit Tableau Pulse](https://help.tableau.com/current/online/de-de/pulse_goals.htm).

Wenn Sie ein Datenquellenziel oder einen Schwellenwert als Teil einer Metrikdefinition einschließen möchten, müssen Sie zusätzliche Überlegungen zur Datenquelle anstellen.

- Fügen Sie das Feld, das Ziel- oder Schwellenwerte angibt, in die Datenquelle ein, mit der die Definition verknüpft ist. Metrikdefinitionen sind nur mit einer einzigen Datenquelle verbunden. Eine Verbindung der Daten mit einer separaten Datenquelle ist nicht möglich.
- Wenn sich die Ziel- oder Schwellenwertdaten in einer anderen Tabelle als die Kerndefinitionsdaten befinden, müssen Sie zwischen den beiden Tabellen eine Beziehung herstellen. Wenn Sie die Tabellen verknüpfen, anstatt sie in Beziehung zu setzen, kann es sein, dass die Datenquelle am Ende doppelte Ziel- oder Schwellenwerte enthält. Weitere Informationen dazu, wie Sie Beziehungen von Daten herstellen, finden Sie unter [Verwenden von Beziehungen für die Datenanalyse mit mehreren Tabellen](https://help.tableau.com/current/online/de-de/datasource_multitable_normalized.htm).
- Wenn Sie möchten, dass ein Ziel bzw. Schwellenwert mit höherer Granularität angezeigt wird, wenn Benutzer Dimensionsfilter auf Metriken anwenden, schließen Sie diesen Granularitätsgrad in Ihre Daten ein. Andernfalls zeigt Tableau Pulse den Gesamtzielwert für eine Dimension an, selbst wenn durch Filtern nur ein Teil der Werte betrachtet wird.

Diese beiden Tabellen zeigen Beispiele von Datenquellen mit Zielen unterschiedlicher Granularität. Wenn nicht für jede Zeile Ziel- oder Schwellenwertdaten vorhanden sind, z. B. wenn nur ein monatliches Ziel vorhanden ist, geben Sie diesen Wert nur einmal an. Duplizieren Sie nicht den Wert in jeder Zeile.

Tagesziele für jeden Wert in einer Dimension
| Datum | Kundenbetreuer | Umsatz | Verkaufsziel (täglich) |
| --- | --- | --- | --- |
| 01.06.2025 | Fred Suzuki | 658 | 600 |
| 01.06.2025 | Jane Johnson | 505 | 700 |
| 01.06.2025 | Laura Rodriguez | 623 | 650 |
| 02.06.2025 | Fred Suzuki | 678 | 600 |
| 02.06.2025 | Jane Johnson | 527 | 700 |
| 02.06.2025 | Laura Rodriguez | 656 | 650 |
| 03.06.2025 | Fred Suzuki | 607 | 600 |
| 03.06.2025 | Jane Johnson | 753 | 700 |
| 03.06.2025 | Laura Rodriguez | 558 | 650 |

 Monatliche Ziele für jeden Wert in einer Dimension
| Datum | Kundenbetreuer | Umsatz | Verkaufsziel (monatlich) |
| --- | --- | --- | --- |
| 01.06.2025 | Fred Suzuki | 658 | 15000 |
| 01.06.2025 | Jane Johnson | 505 | 17000 |
| 01.06.2025 | Laura Rodriguez | 623 | 16000 |
| 02.06.2025 | Fred Suzuki | 678 |  |
| 02.06.2025 | Jane Johnson | 527 |  |
| 02.06.2025 | Laura Rodriguez | 656 |  |
| 03.06.2025 | Fred Suzuki | 607 |  |
| 03.06.2025 | Jane Johnson | 753 |  |
| 03.06.2025 | Laura Rodriguez | 558 |  |