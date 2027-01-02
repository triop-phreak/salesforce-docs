---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae6e0b5753660c30d14290959a503a97b9feb196006772cbf45139b3718cdaeb
title: Ändern von Datumsebenen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/dates_levels.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/dates_levels.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b0a15653087ee13cf2418f6ad597eacb10f381644f90c258738288c4f94620c5
description: Change the date level of a field-such as year, quarter, or month-on shelves in a view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Ändern von Datumsebenen

Um die Datumsstufe eines Feldes zu ändern, ziehen Sie es auf Zeilen oder Spalten (oder ein anderes Regal), klicken Sie auf das Kontextmenü und wählen Sie dann eine Ebene aus.

Jede Ebene hat eine Vorschau, um die Wirkung der Einstellung anzuzeigen.

![Wählen Sie die Datenebene.](/tableau/current/de-de/public/desktop/de-de/Img/date_level_selection.gif)

**Weitere Informationen**: Zugehörige Konzepte zu Daten erfahren Sie unter [Daten in Tableau, die mich dazu bringen, mir die Haare auszureißen!](https://vizpainter.com/dates-in-tableau-make-me-want-to-tear-my-hair-out/) im [VizPainter](https://vizpainter.com/)\-Blog von Tableau Visionary Josh Milligan. Eine detaillierte Demonstration der Funktionsweise von Datumsteilen und Datumswerten finden Sie in der kostenlosen Videopräsentation [Greatest of All Time Analytics: Conquering Date Calculations](https://tc19.tableau.com/learn/sessions/greatest-all-time-analytics-conquering-date-calculations) (58 Minuten).

Cube-Datenquellen (mehrdimensionale Datenquellen) werden von Tableau Desktop nur unter Windows unterstützt. Bei Cubedatumsangaben (mehrdimensional) werden die im Kontextmenü verfügbaren Ebenen durch die in der Datumshierarchie definierten Ebenen bereitgestellt.

## Datumseinstellungen

Die Einstellungen der Datumsebene sind nach Abschnitten für Datumsteile und Datumswerte gegliedert.

Datumsteile geben Ihnen Daten, die auf der Ebene eines bestimmten Teils eines Datums aggregiert sind. Zum Beispiel den Monat Mai eines beliebigen Jahres oder den achten Tag eines beliebigen Monats.

![Dropdown-Menü mit den folgenden hervorgehobenen Datumsoptionen: Jahr, Quartal, Monat, Tag und mehr.](/tableau/current/de-de/public/desktop/de-de/Img/date_level_date_part.png)

_Datumsteile_

Datumswerte geben Ihnen das aktuelle Datum, abgeschnitten auf eine bestimmte Ebene, wie z. B. Mai 2015 oder 8. Mai 2015.

![Dropdown-Menü mit den folgenden hervorgehobenen Datumswerten: Jahr, Quartal, Monat, Wochennummer, Tag und mehr.](/tableau/current/de-de/public/desktop/de-de/Img/date_level_date_value.png)

Datumswerte (auch: gekürzte Daten oder Datumkürzungen)

Um die elementarste Detailgenauigkeit zu erhalten, die auch als Daten auf Zeilen- oder Datensatzebene bekannt ist, können Sie Genaues Datumwählen.

![Dropdown-Menü mit hervorgehobener Option für das genaue Datum.](/tableau/current/de-de/public/desktop/de-de/Img/date_level_exact.png)

Genaues Datum

Wenn Sie eine bestimmte Ebene auswählen, fordert Tableau die Datenquelle auf, eine Berechnung für das Datumsfeld durchzuführen. Angenommen, eine bestimmte Zeile in Ihrer Datenquelle weist den Datumseintrag 23.01.16 auf. Das Jahr ist 2016, das Quartal hat den Wert 1, weil der Januar in das erste Quartal fällt, und der Wert der Wochennummer (Kalenderwoche) ist 4, weil der 23. Januar in die vierte Woche des Jahres fällt.

Die Berechnung der Datumsebene hängt von den konfigurierten Datumseigenschaften für die Datenquelle ab. Weitere Informationen finden Sie unter [Datumseigenschaften für eine Datenquelle](https://help.tableau.com/current/public/desktop/de-de/date_properties.htm).

**Hinweis:** Nicht alle Datumsebenen sind immer relevant. Beispiel: Wenn ein Datumsformat keine Angaben zur Uhrzeit (wie Stunde, Minute oder Sekunde) enthält und Sie diese Optionen trotzdem auswählen, werden Ihrer Ansicht auch keine zusätzlichen Daten hinzugefügt.

## Verwenden Sie mehrere Datumsebenen im gleichen Format

Sie können mit Datumsangaben arbeiten und dabei gleichzeitig unterschiedliche Detailgenauigkeiten verwenden. Klicken Sie dazu auf das ![Ein Pluszeichen.](/tableau/current/de-de/public/desktop/de-de/Img/symbol_plusminus.png)\-Steuerelement für ein Datumsfeld in der Ansicht. Dies wird als Drilldown in ein Datum bezeichnet. Beispiel: Wenn Sie ein diskretes Datum YEAR(Order Date) näher aufschlüsseln, fügt Tableau rechts vom ursprünglichen Datum ein zweites Feld (QUARTER(Order Date)) ein. Sie können den Drilldown fortsetzen, bis Sie die feinstmögliche Granularität für das Datumsfeld erreichen.

Sie können Datumsfelder auch mehrere Male in den Zeilen\- oder Spalten\-Container ziehen, um sie zu verschachteln und mit unterschiedlicher Detailgenauigkeit näher aufschlüsseln ("Drilldown") zu können.

In dieser Ansicht beispielsweise wird ein Drilldown von der Jahresebene auf die Quartalsebene durchgeführt.

![Ein Liniendiagramm, das Gewinn und Umsatz nach Quartalen von 2012 bis 2015 anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/dates_3.png)

Indem Sie eines der Datumsfelder aus dem Spalten-Container entfernen und dann im Kontextmenü des verbleibenden Datumsfeldes den Eintrag Monat auswählen, können Sie die Daten für jeden Monat für alle Jahre anzeigen.

![Ein Liniendiagramm, das Gewinn und Umsatz nach Monaten anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/dates_4.png)

Um noch mehr Details anzuzeigen, wählen Sie im Kontextmenü des Feldes im unteren, fortlaufenden Bereich "Monat" aus.

![Ein Feldkontextmenü mit Optionen zum Filtern der Daten nach Monat, Quartal, Jahr und mehr.](/tableau/current/de-de/public/desktop/de-de/Img/dates_4point5.png)

Tableau zeigt dann die Datumsangaben für die verfügbaren Jahre auf Monatsebene an.

![Ein Liniendiagramm, das Gewinn- und Umsatztrends anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/dates_5.png)