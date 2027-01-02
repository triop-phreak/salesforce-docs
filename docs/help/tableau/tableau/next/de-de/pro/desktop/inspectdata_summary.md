---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2ee46152d760f2ee9246e9946f4724a536676e759a3c0bc6dbf0888dc145297
title: Zusammenfassungskarte
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/inspectdata_summary.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/inspectdata_summary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c18e9291bed0ccde4d34f5f3394bd0483caa51878d77f4e1fa745c18ae1c7f49
description: Use the Summary Card to see quick statistics about a selection or data source.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Zusammenfassungskarte

Auf der Zusammenfassungskarte (im Symbolleistenmenü Karten ein-/ausblenden ![Das Symbol „Karten ein-/ausblenden“.](/tableau/next/de-de/pro/desktop/de-de/Img/worksheet_windows.png)) finden Sie schnell und einfach Informationen zu einer Auswahl oder zur gesamten Datenquelle.

Wenn Sie Daten in der Ansicht auswählen, wird die Zusammenfassungskarte aktualisiert und zeigt nur Informationen für die im ausgewählten Bereich befindlichen Daten:

![Ein Streudiagramm und seine Zusammenfassung werden angezeigt, und fünf Markierungen sind ausgewählt. Eine zweite Version dieses Streudiagramms zeigt eine Zusammenfassung nur für diese fünf Markierungen.](/tableau/next/de-de/pro/desktop/de-de/Img/viewmarks_11.png)

Standardmäßig werden in der Zusammenfassungskarte Summe, Mittelwert, Minimum, Maximum und Median der Daten angezeigt. Die Werte in der Zusammenfassungskarte werden aktualisiert, sodass diese Werte für die aktuelle Auswahl an Datenpunkten angezeigt werden. (Der Mittelwert wird durch Summierung aller relevante Werte mit anschließendem Teilen durch die Gesamtanzahl an Werten berechnet. Der Medianwert wird durch Sortieren der Werte vom niedrigsten zum höchsten Wert und anschließender Auswahl des mittleren Wertes errechnet. Der Zählwert oben auf der Karte weist die Anzahl der Markierungen in der Ansicht oder Auswahl aus.

Sie können auch das Dropdown-Menü für die Zusammenfassungskarte verwenden, um zusätzliche Statistiken anzuzeigen.

- **Standardabweichung**
    
    Eine Kennzahl mit Daten, die um den Mittelwert gestreut sind, gemessen in derselben Einheit, wie die Daten selbst. Die Beispielstandardabweichung ist eine wertneutrale Schätzung der Standardabweichung der Population mit einer leichten Korrektur. Diese Standardabweichung enthält eine solche Korrektur.
- **Erstes Quartil**
    
    Eine Kennzahl für die Lage, die häufig zusammen mit anderen Quartilen verwendet wird und so eine robuste Kennzahl für die Streuung liefert. Robust bedeutet in diesem Fall nicht so empfindlich gegen Ausreißer wie die Standardabweichung. Das erste Quartil ist das 25. Perzentil und entspricht in der Regel der unteren Linie in einem Boxplot.
- **Drittes Quartil**
    
    Eine Kennzahl für die Lage, die häufig zusammen mit anderen Quartilen verwendet wird und so eine robuste Kennzahl für die Streuung liefert. Robust bedeutet in diesem Fall nicht so empfindlich gegen Ausreißer wie die Standardabweichung. Das erste Quartil ist das 75. Perzentil und entspricht in der Regel der oberen Linie in einem Boxplot.
- **Schiefe**
    
    Eine Kennzahl für die Tendenz einer Seite der Daten zu extremen Werten. Eine positive Schiefe bedeutet, dass sich die extremen Werte rechts befinden, eine negative Schiefe bedeutet, dass sich die extremen Werte links befinden.
- **Überschuss-Kurtosis**
    
    Eine Kennzahl für die Tendenz der Daten, mehr extreme Werte oder Ausreißer zu enthalten als eine Normalverteilung. Eine Normalverteilung hat eine Kurtosis von 3. Dieser Wert ist also die Kurtosis minus drei.