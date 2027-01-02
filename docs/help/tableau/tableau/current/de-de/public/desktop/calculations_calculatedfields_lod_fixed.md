---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fec4f4e71d9bf47b043102a45f2d12a9b2440d9fa9c935ab90dd1d8ea168f296
title: FIXED-Detailgenauigkeitsausdrücke
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/calculations_calculatedfields_lod_fixed.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_lod_fixed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2747174ef8bff4c445295bf7fc212b91c84cb9948556901ab7dc62267ee7dd19
description: Use FIXED LOD expressions to compute values from specified dimensions, ignoring the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# FIXED-Detailgenauigkeitsausdrücke

FIXED-Detailgenauigkeitsausdrücke berechnen einen Wert mithilfe der angegebenen Dimensionen, jedoch ohne Verweis auf die Dimensionen in der Ansicht.

Die folgenden Beispiel können mit der Datenquelle Beispiel ‒ Superstore neu erstellt werden.

## Beispiel 1

In der folgenden Ansicht wird der Zeitraum zwischen dem Datum des Erstkaufs eines Kunden und beliebigen Folgekäufen gezeigt:

![Ein Liniendiagramm, das den durchschnittlichen Umsatz im Zeitverlauf anzeigt. Ein Textfeld zeigt auf einen bestimmten Punkt im Liniendiagramm und lautet: „Die ersten Kunden tätigen tendenziell größere Erstkäufe und kaufen anschließend mehr.“](/tableau/current/de-de/public/desktop/de-de/Img/calculations_lod_fixed_ex1_758x524.png)

### Schritt für Schritt

Hier erfahren Sie, wie Sie die oben gezeigte Ansicht mithilfe der Datenquelle "Beispiel ‒ Superstore" (Beispiel – Superstore) in Tableau Desktop erstellen können.

1. Erstellen Sie zwei berechnete Felder: einen FIXED-Detailgenauigkeitsausdruck und eine Datumssubtraktion.
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Name</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Formel</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">Erstkaufdatum</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">{FIXED [Customer Name] : MIN([Order Date])}</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">Tage seit Erstkaufdatum</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">DATETRUNC('day', [Order Date])-DATETRUNC('day', [First Purchase Date])</td></tr></tbody></table>
2. Ziehen Sie Tage seit Erstkaufdatum vom Bereich "Daten" unter "Kennzahlen" auf den Bereich "Dimensionen".
    
    Da dieses berechnete Feld eine Subtraktion enthält, ist das Ergebnis eine Zahl und Tableau weist sie der Kennzahlkategorie zu. Sie möchten sie jedoch als Dimension verwenden.
3. Ziehen Sie Tage seit Erstkaufdatum auf "Spalten".
4. Klicken Sie auf Tage seit Erstkaufdatum in "Spalten" und wählen Sie Fortlaufend aus.
5. Ziehen Sie Sales (Umsatz) auf den Container "Zeilen".
6. Ändern Sie im Container "Zeilen" die Aggregation für Sales von SUM in AVG.
7. Fügen Sie im Container "Zeilen" eine schnelle Tabellenberechnung zu Sales hinzu: Laufende Summe.
8. Ziehen Sie Erstkaufdatum auf "Color" (Farbe).
9. Klicken Sie unter "Farbe" im Feld JAHR(Erstkaufdatum) auf das "+"-Symbol, um die nächste untere Ebene in der Datenhierarchie hinzuzufügen: QUARTAL(Erstkaufdatum).
    
    ![Wenn Sie mit der Maus über eine Pille in der Markierungskarte fahren, wird ein Tooltip mit dem Text „Jahr des ersten Kaufdatums“ angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/calculations_lod_fixed_ex1b.png)
10. Tableau legt nicht automatisch zwei Felder auf "Farbe". Sie können dies jedoch veranlassen, indem Sie auf das Symbol links neben dem Feld QUARTAL(Erstkaufdatum) klicken und dann "Color" (Farbe) auswählen:
    
    ![Ein Dropdown-Menü neben einem Feld auf der Markierungskarte wird erweitert und zeigt mehrere Optionen an, aus denen „Farbe“ ausgewählt wird.](/tableau/current/de-de/public/desktop/de-de/Img/calculations_lod_fixed_ex1c.png)
11. Ziehen Sie die Farblegende auf die linke Seite der Ansicht unter die Karte "Marks" (Markierungen).
    
    Die Ansicht sieht nun folgendermaßen aus:
    
    ![Ein Liniendiagramm, das den kumulierten Durchschnittsumsatz pro Quartal von 2013 bis 2016 anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/calculations_lod_fixed_ex1d.png)

Die Visualisierung ermöglicht Erkenntnisse, während Sie mit ihr interagieren. Wählen Sie einzelne Quartale in der Farblegende auf der linken Seite aus, um die Käufe von Kunden in dem jeweiligen Quartal und die Käufe in den nachfolgenden Quartalen zu sehen. Beachten Sie, dass Kunden am Anfang (2013) zu höheren Ausgaben neigten, sogar unter Berücksichtigung der Tatsache, dass sie mehr Zeit hatten. Daher liegen die blauen Linien (für 2013) höher auf der x-Achse als die anderen Linien. Mit einem Standarddatumswert auf der y-Achse ist die Ansicht einfacher zu erstellen, die Linien haben dann jedoch keinen Ursprung mit denselben Koordinaten und ein Vergleich der Akquisitionsraten ist schwieriger.

Sie können JAHR(Erstkaufdatum) oder QUARTAL(Erstkaufdatum) auch aus "Farbe" entfernen, um die saisonalen oder Jahrestrends deutlicher zu sehen.

## Beispiel 2

Der folgende FIXED-Detailgenauigkeitsausdruck berechnet die Summe der Umsätze pro Region:

`{FIXED [Region] : SUM([Sales])}`

Dieser als \[Umsatz nach Region\] bezeichnete Detailgenauigkeitsausdruck wird dann auf "Text" platziert, um die Gesamtumsätze pro Region anzuzeigen:

![Eine Tabelle mit der Gesamtsumme der Verkäufe nach US-Bundesstaaten, sortiert nach Regionen.](/tableau/current/de-de/public/desktop/de-de/Img/calculations_lod_fixed_states.png)

Die Ansichtsdetailgenauigkeit ist \[**Region**\] plus \[**Bundesstaat**\]. Da FIXED-Detailgenauigkeitsausdrücke die Ansichtsdetailgenauigkeit jedoch nicht berücksichtigen, verwendet die Berechnung nur die Dimension \[**Region**\]. Daher sind die Werte für die einzelnen Bundesstaaten in jeder Region identisch. Eine Erläuterung, weshalb das so ist, finden Sie im Thema über das [Detailgenauigkeitsausdrücke und Aggregation](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_lod_replication.htm).

Wenn das INCLUDE-Keyword anstelle von FIXED im Detailgenauigkeitsausdruck verwendet wurde, sind die Werte für jeden Bundesstaat unterschiedlich, da Tableau beim Bestimmen von Werten für den Ausdruck die Dimension im Ausdruck (\[Region\]) mit zusätzlichen Dimensionen in der Ansicht (\[Bundesstaat\]) hinzufügt. Ergebnis:

![Eine Tabelle mit der Bevölkerungszahl der Bundesstaaten nach Regionen.](/tableau/current/de-de/public/desktop/de-de/Img/calculations_fixed_states_include.png)