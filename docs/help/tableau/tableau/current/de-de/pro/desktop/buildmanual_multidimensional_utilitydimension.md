---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 793dc744482c1e7807add478c65f57768ea9d7778e90785a76a110b28447e8f1
title: Dienstprogrammdimensionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fcc551421a4fd51d211e4b59ba0681d1ee867ad15d1eccac8e3f6019cac19880
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Dienstprogrammdimensionen

**Hinweis**: Das Folgende gilt nur für bestimmte mehrdimensionale Datenquellen.

Oracle Essbase-Datenbanken umfassen zum Teil spezielle Dimensionen, die als Vergleichswerte verwendet werden, z. B. tatsächliche Umsatzzahlen im Vergleich zu geplanten Umsatzzahlen oder das aktuelle Jahr im Vergleich zum Vorjahr. Frühere Jahre. Bei diesen Dimensionen handelt es sich um Dienstprogrammdimensionen, die oftmals als "Szenario" oder "Jahre" angelegt werden. Im folgenden Beispiel sind die Elemente der Dimension "Szenario" dargestellt.

![Ein horizontales Balkendiagramm, das die Umsätze im Gen2-Szenario für Istwerte, Budget, Abweichung und Abweichungsprozentsatz veranschaulicht.](/tableau/current/de-de/pro/desktop/de-de/Img/utility_dimension1.png)

In der oben dargestellten Ansicht sind die tatsächlichen Umsatzzahlen, geplanten Umsatzzahlen usw. aufgeführt. Doch wie gehen Sie vor, wenn Sie die tatsächlichen Umsatzzahlen mit den geplanten Umsatzzahlen in einem Bullet-Diagramm vergleichen möchten? In diesem Fall müssen Sie festlegen, dass die Dimension "Szenario" als Dienstprogrammdimension verwendet wird. Wenn Sie eine Dimension als Dienstprogrammdimension festlegen, können Sie angeben, welche Elemente der Dienstprogrammdimension für die einzelnen Kennzahlen in der Ansicht verwendet werden sollen. In dem folgenden Beispiel ist ein Bullet-Diagramm dargestellt, in dem die tatsächlichen Umsatzzahlen mit den geplanten Umsatzzahlen nach Region verglichen werden.

![Ein horizontales Balkendiagramm, das die Umsätze nach Regionen vergleicht.](/tableau/current/de-de/pro/desktop/de-de/Img/utility_dimension2.png)

Wie Sie sehen, wird die Kennzahl "Umsätze" in der Ansicht zweimal verwendet: einmal für die tatsächlichen Umsätze und einmal für die geplanten Umsätze.

**So verwenden Sie eine Dimension als Dienstprogrammdimension:**

1. Klicken Sie im Bereich "Daten" mit der rechten Maustaste auf die Dimension, und wählen Sie die Option **Als Dienstprogrammdimension festlegen** aus.
    
    ![Ein Dropdown-Menü mit der ausgewählten Option „Als Nutzendimension festlegen“.](/tableau/current/de-de/pro/desktop/de-de/Img/utility_dimension3.png)
    
    Die Dimension im Bereich "Daten" (in diesem Beispiel "Szenario") kann nicht mehr als Dimensionsfeld in der Ansicht verwendet werden. Der Bereich "Kennzahlen" des Bereichs "Daten" weist darauf hin, dass eine Dienstprogrammdimension (in diesem Beispiel zeigt (von Szenario) die Dienstprogrammdimension an) festgelegt wurde.
    
    ![Ein Datenbereich mit einer Szenariotabelle und Kennzahlen nach Szenario.](/tableau/current/de-de/pro/desktop/de-de/Img/utility_dimension4.png)
2. Ziehen Sie eine Kennzahl in die Ansicht.
3. Öffnen Sie das Feldmenü für die Kennzahl in der Ansicht, und wählen Sie das Element der Dienstprogrammdimension aus, mit dem die Kennzahl verknüpft werden soll.
    
    ![Ein Optionsmenü für das Feld „Umsatz“, wobei der Cursor über der Option „Budget“ schwebt.](/tableau/current/de-de/pro/desktop/de-de/Img/utility_dimension5.png)

**So entfernen Sie eine Dienstprogrammdimension:**

Öffnen Sie oben im Bereich "Daten" das Dropdown-Menü, und wählen Sie die Option **Dienstprogrammdimension löschen** aus.

![Ein Dimensionskontextmenü mit der Option zum Löschen der Nutzendimension (Szenario).](/tableau/current/de-de/pro/desktop/de-de/Img/utility_dimension6.png)

Sobald Sie die Dienstprogrammdimension entfernen, sind die damit verknüpften Kennzahlen in der Ansicht nicht mehr gültig.