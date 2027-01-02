---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff2a6d3ce5ff974e5c457fdeada015e0d8c42f065e9d0905014f947fe9d6db0c
title: Erstellen von Liniendiagrammen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/buildexamples_line.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/buildexamples_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d1f035d63418a3bccdb51164ef92c22f800e16b562e9e2cc0a1d25d9e4d2916
description: Build a line chart to visualize a sequence of values and trends over time.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Liniendiagrammen

Liniendiagramme verbinden einzelne Datenpunkte in einer Ansicht. Sie bieten eine einfache Möglichkeit zur Darstellung einer Wertefolge, und sind zur Betrachtung von Werten im Zeitverlauf oder zur Prognose zukünftiger Werte hilfreich. Weitere Informationen zum Linienmarkierungstyp erhalten Sie unter [Linienmarkierung](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_marktypes.htm#LineMark).

**Hinweis**: In Ansichten mit Linienmarkierungstyp können Sie mithilfe der Eigenschaft Pfad in der Karte "Markierungen" den Linienmarkierungstyp (Linie, Schritt oder Sprung) ändern oder Daten codieren, indem Markierungen über eine bestimmte Zeichnungsreihenfolge miteinander verbunden werden. Einzelheiten finden Sie unter [Pfadeigenschaften](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_markproperties.htm#PathProp) in der [Steuern der Darstellung von Markierungen in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_markproperties.htm).

Führen Sie die nachfolgenden Schritte aus, um eine Ansicht zu erstellen, die die Summe der Umsätze und die Summe der Gewinne für alle Jahre anzeigt und anschließend eine Prognose verwendet, um einen Trend zu bestimmen:

1. Verbinden Sie sich mit der Datenquelle Beispiel - Superstore (bei Bedarf können Sie diese von der [Tableau Public-Beispieldatenseite](https://public.tableau.com/de-de/app/learn/sample-data) herunterladen).
2. Ziehen Sie die Dimension Lieferdatum auf Spalten. Tableau aggregiert das Datum nach Jahr und erstellt Spaltenkopfzeilen.
3. Ziehen Sie die Kennzahl Sales auf Zeilen. Tableau aggregiert den Umsatz als SUM und zeigt ein einfaches Liniendiagramm an.
4. Ziehen Sie die Kennzahl Gewinn auf Zeilen und legen Sie sie rechts neben der Kennzahl Umsatz ab. Tableau erstellt am linken Rand separate Achsen für Umsatz und Gewinn.
    
    ![Liniendiagramm mit separaten Achsen für Umsatz und Gewinn am linken Rand.](/tableau/current/de-de/public/desktop/de-de/Img/line_1.png)

Beachten Sie, dass der Maßstab für die beiden Achsen nicht übereinstimmt. Für die Achse Umsatz reicht der Maßstab von 0 $ bis 700.000 $, während die Achse Gewinn Werte zwischen 0 $ und 100.000 $ anzeigt. Unter Umständen ist deshalb schwer zu erkennen, dass die Umsatzwerte deutlich höher sind als die Gewinnwerte.

Sie können ein Liniendiagramm mit diskreten oder fortlaufenden Dimensionen erstellen.

- _Fortlaufende_ Dimensionen visualisieren Daten mit einer linearen, fortlaufenden Achse. Diese Diagramme sind hilfreich, um Trends und proportionale Änderungen darzustellen, insbesondere wenn die Datenpunkte nicht gleichmäßig verteilt sind.
- _Diskrete_ Dimensionen visualisieren Daten mit diskreten, kategorischen Kopfzeilen. Diese Diagramme sind hilfreich, um inkrementelle Daten darzustellen (z. B. Geschäftszeiträume).

Weitere Informationen zu diskreten und fortlaufenden Datentypen finden Sie unter [Dimensionen und Kennzahlen, blau und grün](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles.htm).

Wenn Sie mehrere Kennzahlen in einem Liniendiagramm anzeigen, können Sie die Achsen ausrichten oder zusammenführen, um das Vergleichen der Werte zu erleichtern.

- Weitere Informationen über das Ausrichten der Achsen finden Sie im Thema über [Vergleichen von zwei Kennzahlen mithilfe von Doppelachsen](https://help.tableau.com/current/public/desktop/de-de/multiple_measures.htm#Dual).
- Weitere Informationen über das Erzwingen einer einzelnen Achse über mehrere Kennzahlen hinweg finden Sie im Thema über [Verschmelzen von Achsen für mehrere Kennzahlen in einer einzelnen Achse](https://help.tableau.com/current/public/desktop/de-de/multiple_measures.htm#Blended).

Jede dieser Optionen ermöglicht es Ihnen, ein Kombinationsdiagramm zu erstellen, um den Markierungstyp für eine der Kennzahlen zu ändern. Weitere Informationen finden Sie im Thema über [Erstellen eines Kombinationsdiagramms (Zuweisen von unterschiedlichen Markierungstypen zu Kennzahlen)](https://help.tableau.com/current/public/desktop/de-de/multiple_measures.htm#Combo).

1. Ziehen Sie das Feld SUM(Profit) aus Zeilen auf die Verkaufsachse, um eine verschmolzene Achse zu erstellen. Die beiden hellgrünen, parallelen Balken zeigen an, dass für Gewinn und Umsatz eine verschmolzene Achse verwendet wird, sobald Sie die Maustaste loslassen.
    
    ![Die beiden hellgrünen, parallelen Balken zeigen an, dass für Gewinn und Umsatz eine verschmolzene Achse in der Visualisierung verwendet wird.](/tableau/current/de-de/public/desktop/de-de/Img/line_8.png)
    
    Die aktualisierte Ansicht sieht folgendermaßen aus:
    
    ![Liniendiagramm mit Gewinn und Umsatz unter Verwendung einer verschmolzenen Achse.](/tableau/current/de-de/public/desktop/de-de/Img/line_9.png)
    
    Die Ansicht bietet wenige Informationen, denn sie zeigt nur eine Summe der Werte auf jährlicher Basis. Darüber hinaus scheint der Trend am Ende nachzulassen, da für das Jahr 2025 nur begrenzte Daten vorliegen.
2. Klicken Sie auf den Dropdown-Pfeil im Feld YEAR(\[Versanddatum\]) im Spalten\-Container, und wählen Sie im unteren Bereich des Kontextmenüs den Eintrag Monat aus, um einen Bereich mit fortlaufenden Werten über einen Zeitraum von vier Jahren anzuzeigen.
    
    ![Kontextmenü für die Kennzahl „YEAR(\[Versanddatum\])“ mit der ausgewählten Option „Monat“.](Img/line_10.png)
    
    Die Ansicht, die dabei entsteht, enthält deutlich mehr Detailinformationen als die ursprüngliche Ansicht:
    
    ![Liniendiagramm, das einen kontinuierlichen Wertebereich über einen Zeitraum von vier Jahren für Auftragsgewinne und Umsätze zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/line_11.png)
    
    Beachten Sie, dass die Werte gegen Ende jedes Jahres anzusteigen scheinen. Es handelt sich hierbei um ein Muster, das unter dem Begriff _Saisonalität_ bekannt ist. Bei Betrachtung der Prognosefunktion in der Ansicht lässt sich erkennen, ob sich dieser offenkundig saisonale Trend voraussichtlich in Zukunft fortsetzen wird.
3. Um eine Prognose hinzuzufügen, ziehen Sie das Modell Prognose aus dem Bereich Analyse in die Ansicht, und legen Sie es auf Prognose ab.
    
    ![Prognosemodell, das aus dem Analysebereich in eine Ansicht gezogen wird.](/tableau/current/de-de/public/desktop/de-de/Img/line_13.png)
    
    Es ist zu erkennen, dass sich dieser saisonale Trend laut der Tableau-Prognose auch in Zukunft fortsetzen wird:
    
    ![Liniendiagramm, das einen kontinuierlichen Wertebereich für Auftragsgewinne und Verkäufe über einen Zeitraum von vier Jahren zeigt, wobei eine Prognose angewendet wird, um einen saisonalen Trend in der Zukunft anzuzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/line_12.png)