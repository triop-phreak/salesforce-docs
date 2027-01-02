---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ae60c58010baf21d77f38bcc245250747fcc5de4db976381d6060dc6893849a1
title: Dimensionen und Kennzahlen, blau und grün
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/datafields_typesandroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e441390dd397494675879c1b92e2f490cb1017a583f4841c71b0cd38121030e6
description: Understand dimensions and measures, and the blue (discrete) versus green (continuous) field roles.
---
[Zum Hauptinhalt springen](#main-content)

# Dimensionen und Kennzahlen, blau und grün

Tableau identifiziert jedes Feld im Datenbereich als Dimension oder Kennzahl, abhängig von der Art der Daten, die das Feld enthält.Diese Felder werden von Ihnen zur Erstellung Ihrer Analyse verwendet.

Zugehörige Ressourcen und Videos finden Sie unter [Dimension und Kennzahlen im Vergleich zu fortlaufenden und diskreten Variablen](https://www.tableau.com/de-de/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables).

## Hinweise zu Datenfeldrollen und -typen

Datenfelder bestehen aus den Spalten in Ihrer Datenquelle.Jedem Feld werden automatisch ein Datentyp (z. B. Ganzzahl, Zeichenfolge, Datum) und eine Rolle zugewiesen: eine diskrete Dimension oder eine fortlaufende Kennzahl (oder seltener eine fortlaufende Dimension oder eine diskrete Kennzahl).

- _Dimensionen_ gruppieren oder segmentieren die Daten.Dimensionen enthalten für gewöhnlich qualitative Werte (wie Namen, Datumsangaben oder geografische Daten).Sie können Dimension verwenden, um Ihre Daten zu kategorisieren.Dimensionen wirken sich auf die Detailgenauigkeit in der Ansicht aus.
- _Kennzahlen_ werden aggregiert.Kennzahlen enthalten für gewöhnlich numerische, quantitative Werte, die Sie messen können.Wenn Sie eine Kennzahl in die Ansicht ziehen, wendet Tableau eine Aggregation auf das Feld an.
    - Weitere Informationen zu Aggregationen finden Sie in der [Liste der vordefinierten Aggregationen in Tableau](https://help.tableau.com/current/pro/desktop/de-de/calculations_aggregation.htm#AggFuncs) sowie im Abschnitt [Aggregationsfunktionen in Tableau](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_aggregate_create.htm).

### Blaue und grüne Felder im Vergleich

Tableau stellt die Daten in der Ansicht in Abhängigkeit davon, ob das Feld diskret oder fortlaufend ist, unterschiedlich dar.Die Bezeichnungen _fortlaufend_ und _diskret_ sind mathematische Ausdrücke.

- _Fortlaufend_ bedeutet, „es bildet ein ununterbrochenes Ganzes, ohne Unterbrechung“.Diese Felder sind grün eingefärbt.Wenn ein fortlaufendes Feld in den Zeilen- oder Spaltencontainer eingefügt wird, wird in der Ansicht eine Achse erstellt.
- _Diskret_ bedeutet "individuell getrennt und unterschiedlich".Diese Felder sind blau eingefärbt.Wenn ein diskretes Feld in den Zeilen- oder Spaltenbereich eingefügt wird, wird in der Ansicht eine Kopfzeile erstellt.

### Mögliche Typen von Feldern in Tableau

Diese Tabelle enthält Beispiele dazu, wie die vier verschiedenen Feldtypen in der Ansicht aussehen.Wenn Sie mehr über den Unterschied zwischen diesen Feldtypen erfahren möchten, sehen Sie sich das folgende Schulungsvideo an: [Dimensionen und Kennzahlen – Vergleich zu diskret und fortlaufend](https://www.tableau.com/de-de/learn/tutorials/on-demand/dimension-and-measures-vs.-continuous-and-discrete-variables) (3 Minuten).

<table class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td>Diskrete Dimensionen</td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/discrete_dim.png" alt="Ein blauer Button mit der Aufschrift „Produktname“"></td></tr><tr><td>Fortlaufende Dimensionen*</td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/continuous_dim.png" alt="Eine grüne Pille mit kontinuierlicher Dimension."></td></tr><tr><td>Diskrete Kennzahlen</td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/discrete_meas.png" alt="Ein blauer Button mit der Aufschrift „SUM(Gewinn)“"></td></tr><tr><td>Fortlaufende Kennzahlen</td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/continuous_meas.png" alt="Eine grüne Pille für eine kontinuierliche Kennzahl."></td></tr></tbody></table>

\*Dimensionen mit dem Datentyp „Zeichenfolge“ oder „Boolesch“ können nicht fortlaufend sein.Die am häufigsten vorkommende fortlaufende Dimension sind Datumsangaben.

### Erkennen einer Kennzahl

Ein visueller Anhaltspunkt, an dem Sie erkennen, dass es sich bei einem Feld um eine Kennzahl handelt, ist, dass die Instanz des Feldes in der Ansicht (auch als "pill" bezeichnet) mit einer Funktion aggregiert ist.Die Aggregation wird vor dem Feldnamen angegeben (z. B. `AVG([Age])`).

Es gibt jedoch Ausnahmen:

- Datumsangaben haben für gewöhnlich Granularitätsindikatoren (z. B. „Woche“ in `WEEK([Order Date])`), selbst wenn sie Dimensionen sind.
- Dimensionen können manchmal mit bestimmten Aggregationen (wie CNT oder ATTR) aggregiert werden, wodurch sie im Endeffekt zu Kennzahlen werden.
- Tabellenberechnungen sind Kennzahlen.Sie sind mit einem Delta-Symbol versehen und können über eine Aggregation verfügen (oder auch nicht): ![](/tableau/current/de-de/pro/desktop/de-de/Img/field_tablecalc.png "Ein grüner Feldindikator mit einem Dreiecksymbol")
- Wenn die gesamte Ansicht disaggregiert ist, sind per definitionem sämtliche Felder Dimensionen.Weitere Informationen finden Sie unter [So disaggregieren Sie Daten](https://help.tableau.com/current/pro/desktop/de-de/calculations_aggregation.htm#DisAggData).
- Wenn Sie eine mehrdimensionale Datenquelle verwenden, werden Felder in der Datenquelle aggregiert, und die Aggregation wird auf dem Feld nicht angezeigt.
    - Bei einer (mehrdimensionalen) Cube-Datenquelle sind die Möglichkeiten zum Ändern von Datenrollen begrenzt.In Tableau Desktop werden Cubes nur unter Windows unterstützt.Sie können einige Kennzahlen von fortlaufend zu diskret ändern; im Allgemeinen können Datenrollen für Felder in Cube-Datenquellen jedoch nicht geändert werden.Weitere Informationen finden Sie unter [Cube-Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/cubes.htm).

> [!TIP]
> 
> **Tipp**: Sie können die Standardaggregation und andere Eigenschaften und Einstellungen für Felder festlegen.Weitere Informationen zum Anpassen der Felder im Datenbereich finden Sie unter [Organisieren und Anpassen von Feldern im Datenbereich](https://help.tableau.com/current/pro/desktop/de-de/datafields_dwfeatures.htm), [Bearbeiten der Standardeinstellungen für Felder](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties.htm) und [Verwenden von Datenfeldern im Datenbereich](https://help.tableau.com/current/pro/desktop/de-de/datafields_understanddatawindow.htm).

## Beispiele der in einer Ansicht verwendeten fortlaufenden und diskreten Felder

Einzelheiten zum Konvertieren von diskreten Feldern in fortlaufende Felder und umgekehrt finden Sie unter [Konvertieren von diskreten Feldern in fortlaufende Felder und umgekehrt](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles_convertdisctocont.htm).

Da das Feld Menge im Beispiel links **fortlaufend** ist, erzeugt es unten in der Ansicht eine horizontale Achse.Am grünen Hintergrund und der Achse erkennen Sie, dass es sich um ein fortlaufendes Feld handelt.

Im Beispiel rechts ist das Feld **Menge**diskret.Statt einer Achse werden für dieses Feld horizontale Kopfzeilen erstellt.Am blauen Hintergrund und den horizontalen Kopfzeilen erkennen Sie, dass es sich um ein diskretes Feld handelt.

<table class="table--plain"><colgroup><col style="width: 417px;"><col style="width: 12px;"><col style="width: 420px;"></colgroup><tbody><tr><td style="text-align: center;"><b>Fortlaufendes</b> Mengenfeld</td><td style="text-align: center;">&nbsp;</td><td style="text-align: center;"><b>Diskretes</b> Mengenfeld</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/cont_disct_1.png" alt="Ein Liniendiagramm, das den Umsatz im Vergleich zur Menge anzeigt."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/cont_disct_2.png" alt="Ein Balkendiagramm, das den Umsatz nach Volumen anzeigt."></td></tr></tbody></table>

Das Feld **Umsatz** ist in beiden Fällen auf **Fortlaufend** gesetzt.Für dieses Feld wird eine vertikale Achse erstellt, da es fortlaufend ist und zum Container "Zeilen" gehört.Befände es sich im Container "Spalten", würde eine horizontale Achse erstellt werden.Die SUM-Aggregation zeigt, dass es sich um eine Kennzahl handelt.

Der Name des Felds **Menge** enthält dagegen keine Aggregationsfunktion. Daran erkennen Sie, dass es sich hier um eine Dimension handelt.

## Dimensionsfelder in der Ansicht

Oft sind Felder aus dem Bereich Dimension zunächst diskret, wenn Sie sie zu einer Ansicht hinzufügen, weisen also einen blauen Hintergrund auf.Datums- und numerische Dimensionen können diskret oder fortlaufend sein, ebenso wie alle Kennzahlen.

Wenn Sie ein Feld mit einer diskreten Dimension zu Zeilen oder Spalten ziehen, erstellt Tableau Spalten- oder Zeilenköpfe.

![Kategoriedimension mit Spaltenüberschriften für Möbel, Bürobedarf und Technologie](/tableau/current/de-de/pro/desktop/de-de/Img/dim_meas1.png)

Nachdem Sie eine Dimension nach Zeilen oder Spalten gezogen haben, können Sie das Feld in eine Kennzahl ändern.Klicken Sie auf das Feld, und wählen Sie Kennzahl und dann eine Aggregation aus.Die Ansicht enthält nun eine fortlaufende Achse statt der Spalten- oder Zeilenköpfe, und das Feld wird mit grüner Hintergrundfarbe dargestellt:

![Ein horizontales Balkendiagramm, das die fortlaufende Achse für eine Anzahl von drei Kategorien anzeigt](/tableau/current/de-de/pro/desktop/de-de/Img/dim_meas2.png)

Datumsdimensionen können diskret oder fortlaufend sein.Dimensionen, die Zeichenfolgen oder boolesche Werte enthalten, können nicht fortlaufend sein.

In Tableau werden Dimensionen nicht aggregiert.Weitere Informationen zu den verschiedenen Aggregationstypen in Tableau finden Sie in der [Liste der vordefinierten Aggregationen in Tableau](https://help.tableau.com/current/pro/desktop/de-de/calculations_aggregation.htm#AggFuncs).

In Tableau-Abfragen werden Dimensionen in SQL als "Gruppieren nach"-Klauseln dargestellt.

## Auswirkung von Dimensionen auf die Detailgenauigkeit in der Ansicht

Die Detailgenauigkeit in einer Ansicht gibt an, wie granular die Dimensions- und Kennzahldaten in der Ansicht angegeben werden.

Wenn Sie Dimensionen zu Zeilen oder Spalten hinzufügen, kann die Anzahl der Markierungen in der Ansicht zunehmen.

Zur Verdeutlichung führen Sie Folgendes aus:

1. Ziehen Sie Segment auf Spalten.
    
    In der Statusleiste unten im Tableau-Fenster sehen Sie, dass die Ansicht nunmehr drei Markierungen umfasst:
    
    ![Die Registerkarte „Datenquelle“ zeigt 3 Markierungen und eine Tabelle mit 1 Zeile und 3 Spalten.](/tableau/current/de-de/pro/desktop/de-de/Img/add_dims1.png)
    
    Diese Markierungen enthalten Platzhaltertext (`Abc`), da Sie zu diesem Zeitpunkt nur die Struktur der Ansicht erstellen.
2. Ziehen Sie Region in Spalten.
    
    Jetzt liegen 12 Markierungen vor.Drei Werte in Segment multipliziert mit vier Werten in Region ergibt 12.
3. Ziehen Sie \[Versanddatum\] in Zeilen.
    
    Die Gesamtsumme beträgt jetzt 57 Punkte (drei Segmente mal vier Regionen mal fünf Jahre ergeben 60, für drei mögliche Kombinationen liegen jedoch keine Daten vor).
    
    Sie könnten weitere Dimensionen in die Container Zeilen und Spalten einfügen und beobachten, wie die Gesamtanzahl der Markierungen weiter anwächst.Wenn eine Dimension durch eine Eigenschaft auf der Karte "Markierungen" (z. B. Farbe oder Größe) kodiert wird, erhöht sich die Anzahl der Markierungen, ohne dass Kopfzeilen hinzugefügt werden.Diese Verwendung von Dimensionen zur Bestimmung der Aufschlüsselung von Markierungen wird wird als _Detailgenauigkeit_ bezeichnet.
    
    Die Detailgenauigkeit wird beeinflusst, wenn Sie Dimensionen an eine der folgenden Positionen in Tableau einfügen:
    
    ![Container und Visualisierungsabschnitte, die sich auf LOD-Ausdrücke beziehen, sind in einem leeren Tableau-Dashboard hervorgehoben.Die hervorgehobenen Bereiche sind Seiten, Spalten, Zeilen, Blattbereich und die folgenden Markierungen in der Markierungskarte: Farbe, Größe, Beschriftung, Detail und Pfad.](/tableau/current/de-de/pro/desktop/de-de/Img/calculations_lod_shelves.png)
4. Die Ansicht enthält nunmehr 57 separate Instanzen mit `Abc`; die Ansicht besteht ausschließlich aus der Struktur, Inhalte sind noch nicht vorhanden.Ziehen Sie Verkäufe zu "Text", um die Werte anzuzeigen.Damit ist die Ansicht komplett:
    
    ![Ein Tableau-Arbeitsblatt mit einer Texttabelle der Umsatzsumme nach Segment und Region im Jahresvergleich.](/tableau/current/de-de/pro/desktop/de-de/Img/add_dims2.png)

### Hinweise

- Manchmal steigt die Anzahl der Markierungen in der Ansicht, wenn Kennzahlen in die Ansicht eingefügt werden.Wenn sich z. B. Verkäufe in Zeilen befindet, beträgt die Anzahl der Punkte 57.Wenn Sie aber Gewinn ebenfalls in Zeilen ablegen, steigt die Anzahl der Markierungen auf 114.Dies ist jedoch nicht dasselbe wie das Ändern der Detailgenauigkeit der Ansicht.
- Die Anzahl der Markierungen in der Ansicht entspricht nicht immer der Multiplikation der Anzahl der Elemente jeder Dimension.Es gibt verschiedene Gründe, warum die Anzahl der Markierungen niedriger sein kann.Sie können die Anzeige einer Markierung für jede mögliche Kombination durch die Option Fehlende Werte anzeigen erzwingen.Weitere Informationen über das Anzeigen von fehlenden Werten finden Sie unter [Anzeigen oder Ausblenden von fehlenden Werten oder leeren Zeilen und Spalten](https://help.tableau.com/current/pro/desktop/de-de/missing_values.htm).
    
    ![Kontextmenü für eine Achse mit Optionen zum Behalten, Ausschließen, Ausblenden, Drilldown, Formatieren, Drehen der Beschriftung, Anzeigen der Kopfzeile und Anzeigen fehlender Werte.](/tableau/current/de-de/pro/desktop/de-de/Img/add_dims3.png)

## Kennzahlfelder in der Ansicht

Wenn Sie eine Kennzahl in die Ansicht ziehen, wird sie standardmäßig aggregiert.Der Aggregationstyp variiert in Abhängigkeit des Ansichtstyps.Sie sollten die Aggregation stets überprüfen und bei Bedarf ändern.Details finden Sie unter "Ändern der Standardaggregation" in [Bearbeiten der Standardeinstellungen für Felder](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties.htm).Weitere Informationen zu Aggregationen finden Sie unter [Datenaggregation in Tableau](https://help.tableau.com/current/pro/desktop/de-de/calculations_aggregation.htm).

Wenn Sie ein fortlaufendes Feld aus dem Bereich Daten in Zeilen oder Spalten ziehen, wird eine kontinuierliche Achse in Tableau für dieses Feld erstellt.

![Ein horizontales Balkendiagramm, das die Umsätze nach den Kategorien Möbel, Bürobedarf und Technologie anzeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/dim_meas3.png)

Wenn Sie auf das Feld klicken und es in Diskret ändern, werden die Werte zu Spaltenköpfen.

![Tabelle mit diskreten Verkaufsdaten nach Kategorie](/tableau/current/de-de/pro/desktop/de-de/Img/dim_meas4.png)

Tableau aggregiert weiterhin Werte für das Feld.Auch wenn das Feld nun diskret ist, bleibt es immer noch eine Kennzahl – und Kennzahlen werden in Tableau standardmäßig aggregiert.

Für den Fall, dass Tableau ein Feld fälschlicherweise als eine Dimension oder Kennzahl eingestuft hat, können Sie es konvertieren und seine Rolle ändern.Wenn eine Kennzahl nicht aggregiert werden muss (z. B. numerische IDs), konvertieren Sie das Feld in eine Dimension.

Entsprechende Einzelheiten finden Sie unter [Konvertieren einer Kennzahl in eine Dimension](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles_convertdimtomeas.htm).

Einzelheiten zum Konvertieren von diskreten Feldern in fortlaufende Felder und umgekehrt finden Sie unter [Konvertieren von diskreten Feldern in fortlaufende Felder und umgekehrt](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles_convertdisctocont.htm).

## Ändern der Ansicht durch fortlaufende und diskrete Felder

Die Bezeichnungen _fortlaufend_ und _diskret_ sind mathematische Ausdrücke."Fortlaufend" bedeutet "ein unversehrtes Ganzes ohne Unterbrechungen"; "diskret" bedeutet "einzeln und separat".

Felder können entweder fortlaufend oder diskret sein.Wenn Sie ein grünes Feld nach Spalten oder Zeilen ziehen, sind die Werte kontinuierlich, und Tableau erstellt eine Achse.Wenn Sie ein blaues Feld nach Spalten oder Zeilen ziehen, sind die Werte diskret, und Tableau erstellt Spalten- oder Zeilenköpfe.

### Fortlaufende Felder erzeugen Achsen.

Wenn ein Feld als Werte Zahlen hat, die addiert, gemittelt oder anderweitig aggregiert werden können, wird es im Datenbereich als ein Kennzahlfeld hinzugefügt, wenn Sie erstmals eine Verbindung zu einer Datenquelle herstellen.In Tableau wird angenommen, dass die Werte fortlaufend sind.

Tableau zeigt eine Achse an, wenn Sie ein fortlaufendes Feld zu Zeilen oder Spalten ziehen.Eine Achse ist eine Messlinie mit Werten zwischen einem Mindestwert und einem Höchstwert.Beispiele für physische Objekte, die über eine Achse verfügen, wären Lineale und analoge Thermometer.

Eine fortlaufende Achse umfasst Wertbeschriftungen (0, 0,5 bis3,0 in der folgenden Abbildung), die Datenmarkierungen müssen nicht mit diesen Teilstrichen übereinstimmen.In der folgenden Abbildung zum Beispiel reicht der blaue Balken auf der horizontalen Achse bis 6,940, also nicht exakt bis 7,0.

![Ein Balkendiagramm mit den durchschnittlichen IMDb-Bewertungen](/tableau/current/de-de/pro/desktop/de-de/Img/dim_meas5.png)

Die Anzahl potenzieller Werte für fortlaufende Felder lässt sich nicht vorhersagen.Beispiel: Das Feld Bewertungen umfasst die Anfangswerte 1, 3, 3,5, 3,6 und 4, also fünf eindeutige Werte.Wenn Sie jedoch Bewertungen zu Zeilen hinzufügen, ist der aggregierte Wert (der Durchschnitt 3,02) ein sechster Wert, der nicht existierte, bevor Sie das Feld zur Ansicht hinzugefügt haben.Wenn Sie danach einen Filter anwenden, mit dem zwei der ursprünglichen Werte ausgefiltert werden, ändert sich der Durchschnitt auf einen anderen Wert.Wenn Sie dann die Aggregation ändern, ...Damit dürfte das Prinzip klar sein.Die Anzahl der potenziellen Werte ist unermesslich, wenn nicht sogar unendlich.

Wenn ein Feld aus Zahlen besteht, bedeutet das nicht automatisch, dass diese Werte fortlaufend sind.Postleitzahlen sind hierfür das klassische Beispiel: Auch wenn diese Angaben meist nur aus Zahlen bestehen, sind sie doch Zeichenfolgen, die nicht durch Addieren oder Durchschnittsbildung aggregiert werden sollten.Wenn Tableau dem Bereich Daten ein solches Feld als Kennzahl zuweist, sollten Sie es in einen Dimensionsbereich ziehen, um es zu einer Dimension zu ändern.

### Diskrete Felder erzeugen Kopfzeilen.

Wenn ein Feld Werte enthält, die keine Zahlen sind, wird es im Datenbereich als Dimension identifiziert.Tableau behandelt die Werte als diskrete Werte.

Tableau erstellt Kopfzeilen, wenn Sie ein diskretes Feld zu Spalten oder Zeilen ziehen.Die einzelnen Werte des diskreten Felds fungieren als Zeilen- oder Spaltenköpfe.

### Diskrete im Vergleich mit fortlaufenden Feldern für Filter

- Wenn Sie ein diskretes Dimensionsfeld in den Filter\-Container ziehen, fragt Tableau, welche Elemente des diskreten Felds in die Ansicht aufgenommen werden sollen.
    
    ![Die Registerkarte „Allgemein“ im Dialogfeld „Filtereinstellungen“.](/tableau/current/de-de/pro/desktop/de-de/Img/cont_disct4.png)
- Wenn Sie ein Datumsfeld auf "Filter" ablegen, kann das Ergebnis ein diskreter oder ein fortlaufender Filter sein.Weitere Informationen finden Sie im Abschnitt [Filtern von Datumsangaben](https://help.tableau.com/current/pro/desktop/de-de/filtering.htm#FilterDates).
- Wenn Sie eine kontinuierliche Kennzahl auf "Filter" ablegen, werden Sie von Tableau zunächst aufgefordert, eine Aggregation für den Filter auszuwählen.
- Wenn Sie eine fortlaufende Dimension auf "Filter" ziehen (mit Ausnahme eines Datums), werden Sie von Tableau aufgefordert, anzugeben, wie der fortlaufende Wertebereich gefiltert werden soll.

Weitere Informationen zum Filtern der verschiedenen Feldtypen finden Sie im Abschnitt [Ziehen von Dimensionen, Kennzahlen und Datumsfeldern in den Container "Filter"](https://help.tableau.com/current/pro/desktop/de-de/filtering.htm#Drag).

### Diskrete im Vergleich mit fortlaufenden Feldern für Farbe

Wenn Sie ein diskretes Feld in „Farbe“ auf der Markierungskarte ablegen, verwendet Tableau eine kategoriale Palette mit Farben, die den einzelnen Werten des Feldes zugeordnet sind.

Wenn Sie ein fortlaufendes Feld in „Farbe“ ablegen, verwendet Tableau eine quantitative Legende mit einem fortlaufenden Farbbereich.

Weitere Informationen zu den Farbpaletten finden Sie im Abschnitt [Farbpaletten und Effekte](https://help.tableau.com/current/pro/desktop/de-de/viewparts_marks_markproperties_color.htm).