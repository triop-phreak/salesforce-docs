---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38f6c3798ac5fce6849cf23a0418decdf46680ef1495569ac5c9bb3951ea72c5
title: Vereinigen von Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/union.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/union.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d950c80e038d9f8ae0ffdb3a7bbb1b8875e2c07e2e55268231cb2f2966c8e7d6
description: Union tables to append rows from one table to another in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Vereinigen von Daten

Mit Vereinigungen können Sie zwei oder mehr Datentabellen zusammenfügen, indem Sie Werte (Zeilen) von einer Tabelle an eine andere anfügen.Zum Vereinigen Ihrer Daten in der Tableau-Datenquelle müssen die Tabellen von derselben Verbindung stammen.

## Unterstützte Connectoren

Wenn Ihre Datenquelle die Vereinigung unterstützt, wird die Option Neue Vereinigung im linken Bereich der Datenquellenseite angezeigt, nachdem Sie eine Verbindung zu Ihren Daten hergestellt haben.Unterstützte Connectoren können zwischen Tableau Desktop und Tableau Server und Tableau Cloudvariieren.

![Der Bereich „Verbindungen“ mit hervorgehobenem Symbol „Neue Union“.](/tableau/current/de-de/public/desktop/de-de/Img/union_new_union.png)

Für die besten Ergebnisse müssen die Tabellen, die Sie mittels Vereinigung kombinieren, dieselbe Struktur aufweisen. Das bedeutet, dass die Tabellen die gleiche Anzahl an Feldern haben müssen und die entsprechenden Felder dieselben Feldnamen und Datentypen.

Beispiel: Angenommen, Sie haben die folgenden Kundenkaufinformationen in drei Tabellen gespeichert, nach Monaten getrennt.Die Namen der Tabellen lauten "Mai2016," "Juni2016," und "Juli2016."

<table><tbody><tr><td><p><b>Mai2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Kunde</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Käufe</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Typ</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Lane</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">5</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #ffdab9;">6</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #ffdab9;">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">Juan</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #ffdab9;">1</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #ffdab9;">Kredit</td></tr></tbody></table></td><td><p><b>Juni2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Kunde</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Käufe</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Typ</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">3</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b0e0e6;">4</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b0e0e6;">Bar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">28</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">Sam</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b0e0e6;">2</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b0e0e6;">Kredit</td></tr></tbody></table></td><td><p><b>Juli2016</b></p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Kunde</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Käufe</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Typ</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #dcdcdc;">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #dcdcdc;">Bar</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">21</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">Jim</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #dcdcdc;">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #dcdcdc;">Bar</td></tr></tbody></table></td></tr></tbody></table>

Durch die Vereinigung dieser Tabellen wird die folgende einheitliche Tabelle erstellt, die alle Zeilen aus allen Tabellen enthält.

**Vereinigung**

| Tag | Kunde | Käufe | Typ |
| --- | --- | --- | --- |
| 4 | Lane | 5 | Kredit |
| 10 | Chris | 6 | Kredit |
| 28 | Juan | 1 | Kredit |
| 1 | Lisa | 3 | Kredit |
| 28 | Isaac | 4 | Bar |
| 28 | Sam | 2 | Kredit |
| 2 | Mario | 2 | Kredit |
| 15 | Wei | 1 | Bar |
| 21 | Jim | 7 | Bar |

## Manuelles Vereinigen von Tabellen

Verwenden Sie diese Methode zum manuellen Vereinigen von getrennten Tabellen.Bei dieser Methode ziehen Sie die einzelnen Tabellen aus dem linken Bereich der Datenquellenseite in das Dialogfeld "Vereinigung".

### So vereinigen Sie Tabellen manuell

1. Doppelklicken Sie auf der Datenquellenseite auf New Union (Neue Vereinigung), um die Vereinigung einzurichten.
    
    ![Unter einer Liste von Blättern wird das Symbol „Neue Union“ (eine Tabelle mit einem Zahnrad) hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/union_union_new.png)
2. Ziehen Sie eine Tabelle aus dem linken Bereich in das Dialogfeld "Vereinigung".
    
    ![Ein Cursor zieht eine Tabelle in den Verbindungsbereich im Union-Dialog.](/tableau/current/de-de/public/desktop/de-de/Img/union_union_firsttable.png)
3. Wählen Sie eine weitere Tabelle im linken Bereich aus, und ziehen Sie sie direkt unterhalb die erste Tabelle.
    
    ![Ein Cursor zieht eine zweite Tabelle in den Verbindungsbereich im Dialogfeld „Union“.](/tableau/current/de-de/public/desktop/de-de/Img/union_union_multipletables.png)
    
    **Tipp:** Sollen einer Vereinigung mehrere Tabellen gleichzeitig hinzugefügt werden, halten Sie die **Umschalttaste** oder die **Strg-Taste** (**Umschalttaste** oder **Befehlstaste** auf einem Mac) gedrückt, während Sie im linken Bereich die zu vereinigenden Tabellen auswählen, und ziehen Sie sie dann direkt unter die erste Tabelle.
4. Klicken Sie auf Übernehmen oder OK, um eine Verknüpfung durchzuführen.

## Vereinigen von Tabellen mithilfe einer Platzhaltersuche (Tableau Desktop)

Mit dieser Methode richten Sie Suchkriterien ein, um Ihrer Vereinigung automatisch Tabellen hinzuzufügen.Verwenden Sie das Platzhalterzeichen (ein Sternchen (\*)), um eine Sequenz oder ein Muster an Zeichen in der Excel-Arbeitsmappe und dem -Arbeitsblattnamen, der Google Tabellen-Arbeitsmappe und den -Arbeitsblattnamen, Textdateinamen, JSON-Dateinamen, PDF-Dateinamen und Datenbanktabellennamen abzugleichen.

Beim Arbeiten mit Excel-, Textdatei-, JSON-Datei- und PDF-Dateidaten können Sie auch diese Methode verwenden, um Dateien ordnerübergreifend und Arbeitsblätter arbeitsmappenübergreifend zu vereinigen.Die Suche ist von der ausgewählten Verbindung abhängig.Die Verbindung und die in einer Verbindung verfügbaren Tabellen werden im linken Bereich der Seite "Datenquelle" angezeigt.

### So vereinigen Sie Tabellen mithilfe einer Platzhaltersuche

1. Doppelklicken Sie auf der Datenquellenseite auf New Union (Neue Vereinigung), um die Vereinigung einzurichten.
    
    ![Unter einer Liste von Blättern wird das Symbol „Neue Union“ (eine Tabelle mit einem Zahnrad) hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/union_union_new.png)
2. Klicken Sie im Dialogfeld "Vereinigung" auf Platzhalter (automatisch).
    
    ![Der Union-Dialog mit hervorgehobenem Platzhalter (automatisch).](/tableau/current/de-de/public/desktop/de-de/Img/union_pattern_new.png)
3. Geben Sie die Suchkriterien ein, die Tableau verwenden soll, um die Tabellen zu suchen, die Sie in die Vereinigung aufnehmen möchten.
    
    ![Der Union-Dialog ist so konfiguriert, dass er Blätter mit Platzhalterübereinstimmungen für 2016 einschließt.](/tableau/current/de-de/public/desktop/de-de/Img/union_pattern_pattern.png)
    
    Sie können beispielsweise **\*2016** in das Textfeld Einschließen eingeben, um Tabellen in Excel-Arbeitsblättern zu vereinigen, die mit "2016" im Namen enden.Mit Suchkriterien wie diesem werden die Tabellen "Mai2016", "Juni2016" und "Juli2016" (Excel-Arbeitsblätter) der ausgewählten Verbindung vereinigt.In diesem Fall lautet der Name der Verbindung "Sales", und die verbundene Excel-Arbeitsmappe mit den gewünschten Arbeitsblättern befindet sich im Verzeichnis "Sales" im Ordner "quarter\_3" (z. B. Z:\\sales\\quarter\_3).
4. Klicken Sie auf Übernehmen oder OK, um eine Verknüpfung durchzuführen.

### Erweiterte Suche nach weiteren Excel-, Text, JSON- und PDF-Daten

Die Tabellen, die anfangs für die Vereinigung zur Verfügung stehen, werden durch die von Ihnen ausgewählte Verbindung bestimmt.Wenn Sie mehrere Tabellen zusammenführen möchten, die sich außerhalb des aktuellen Ordners (im Fall von Excel-, Text-, JSON-, PDF-Dateien) oder in einer anderen Arbeitsmappe (bei Excel-Arbeitsblättern) befinden, aktivieren Sie eines oder beide Kontrollkästchen im Dialogfeld "Vereinigung", um Ihre Suche zu erweitern.

Angenommen, Sie möchtenalleExcel-Arbeitsblätter vereinigen, die mit "2016" im Namen enden und sich außerhalb des aktuellen Ordners befinden.Die anfängliche Verbindung wird mit einer Excel-Arbeitsmappe erstellt, die sich im gleichen Verzeichnis wie im Beispiel oben befindet, Z:\\sales\\quarter\_3.

![Der Union-Dialog zeigt Konfigurationsoptionen für Platzhalterübereinstimmungen.](/tableau/current/de-de/public/desktop/de-de/Img/union_pattern_pattern_expand.png)

- **Einschließen:**Wenn Sie **\*2016** im Textfeld Einschließen eingeben und die übrigen Suchkriterien wie vorhanden übernehmen, sucht Tableau nach allen Excel-Arbeitsblättern, die mit "2016" im Namen enden und sich innerhalb des aktuellen Ordners befinden.
    
    In dem folgenden Diagramm entspricht das gelb hervorgehobene Element dem aktuellen Speicherort, d. h. der Excel-Arbeitsmappe, zu der Sie eine Verbindung erstellt haben, im Ordner "quarter\_3".Das grüne Feld hebt die Tabellen in den Arbeitsmappen und Blättern hervor, die als Ergebnis dieser Suchkriterien vereinigt wurden.
    
    ![Eine visuelle Darstellung einer Dateistruktur.Zwei Dateien sind hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/union_pattern_default.png)
- **Einschließen und Erweitern der Suche auf Unterordner:** Wenn Sie **\*2016** in das Textfeld Einschließen eingeben und das Kontrollkästchen Unterordner in Suche einschließen aktivieren, geht Tableau wie folgt vor:
    
    - Sucht nach allen Excel-Arbeitsblättern, die mit "2016" im Namen enden und sich innerhalb des aktuellen Ordners befinden.
    - Sucht nach zusätzlichen Excel-Arbeitsblättern, die mit "2016" im Namen enden, und zwar in Excel-Arbeitsmappen in Unterordnern des Ordners "quarter\_3" .
    
    In dem folgenden Diagramm entspricht das gelb hervorgehobene Element dem aktuellen Speicherort, d. h. der Excel-Arbeitsmappe, zu der Sie eine Verbindung erstellt haben, im Ordner "quarter\_3".Das grüne Feld hebt die Tabellen in den Arbeitsmappen und Arbeitsblättern hervor, die als Ergebnis dieser Suchkriterien vereinigt wurden.
    
    ![Eine visuelle Darstellung einer Dateistruktur.Alle Dateien unter Quartal 3 sind hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/union_pattern_subfolders.png)
- **Einschließen und Erweitern der Suche auf Überordner:** Wenn Sie **\*2016** in das Textfeld Einschließen eingeben und das Kontrollkästchen Überordner in Suche einschließen aktivieren, geht Tableau wie folgt vor:
    
    - Sucht nach allen Excel-Arbeitsblättern, die mit "2016" im Namen enden und sich innerhalb des aktuellen Ordners befinden, nämlich "quarter\_3".
    - Sucht nach zusätzlichen Excel-Arbeitsblättern, die mit "2016" im Namen enden, und zwar in parallelen Ordnern des Ordners "quarter\_3"..In diesem Beispiel ist "quarter\_4" der parallele Ordner.
    
    In dem folgenden Diagramm entspricht das gelb hervorgehobene Element dem aktuellen Speicherort, d. h. der Excel-Arbeitsmappe, zu der Sie eine Verbindung erstellt haben, im Ordner "quarter\_3".Die grünen Felder heben die Tabellen in der Arbeitsmappe und die Arbeitsblätter hervor, die als Ergebnis dieser Suchkriterien vereinigt wurden.
    
    ![Eine visuelle Darstellung einer Dateistruktur.Im dritten Quartal sind zwei Dateien hervorgehoben und im vierten Quartal ist eine Datei ausgewählt.](/tableau/current/de-de/public/desktop/de-de/Img/union_pattern_parent.png)

- **Einschließen + Unterordner in Suche einschließen + Überordner in Suche einschließen:** Wenn Sie **\*2016** in das Textfeld Einschließen eingeben und sowohl das Kontrollkästchen Unterordner in Suche einschließen als auch das Kontrollkästchen Überordner in Suche einschließen aktivieren, geht Tableau wie folgt vor:
    
    - Sucht nach allen Excel-Arbeitsblättern, die mit "2016" im Namen enden und sich innerhalb des aktuellen Ordners befinden, nämlich in "quarter\_3".
    - Sucht nach zusätzlichen Excel-Arbeitsmappen in den Unterordnern des aktuellen Ordners "quarter\_3 befinden."
    
    - Sucht nach zusätzlichen Excel-Arbeitsmappen, die sich in parallelen Ordnern und Unterordnern des Ordners "quarter\_3" .In diesem Beispiel ist " quarter\_4" der parallele Ordner.
    
    Im Diagramm unten entspricht das gelb hervorgehobene Element dem aktuellen Verzeichnis, in dem sich auch die Excel-Arbeitsmappe befindet, zu der Sie eine Verbindung hergestellt haben.Das grüne Feld hebt die Tabellen in der Arbeitsmappe und die Arbeitsblätter hervor, die als Ergebnis dieser Suchkriterien vereinigt wurden.
    
    ![Eine visuelle Darstellung einer Dateistruktur.Alle Dateien unter Quartal 3 und Quartal 4 sind hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/union_pattern_subfolders_parent.png)

**Hinweis:** Beim Arbeiten mit Excel-Daten beinhaltet die Platzhaltersuche benannte Bereiche, jedoch keine von Data Interpreter gefundenen Tabellen.

## Umbenennen, Ändern oder Entfernen von Vereinigungen

Führen Sie grundlegende Vereinigungsaufgaben direkt im Arbeitsbereich der Seite "Datenquelle" aus.

So benennen Sie eine Vereinigung um:

1. Doppelklicken Sie auf die logische Tabelle, die vereinigte physische Tabellen enthält.
2. Doppelklicken Sie auf die vereinigte Tabelle in der physischen Ebene des Verknüpfungsbereichs.
3. Geben Sie einen neuen Namen für die Vereinigung ein.
    
    ![Ein Cursor hat den Tabellennamen hervorgehoben, sodass er umbenannt werden kann.](/tableau/current/de-de/public/desktop/de-de/Img/union_union_rename.png)

So fügen Sie der Vereinigung Tabellen hinzu oder entfernen sie:

1. Doppelklicken Sie auf die logische Tabelle, die vereinigte physische Tabellen enthält.
2. Klicken Sie auf den Dropdown-Pfeil zum Vereinigen, und wählen Sie dann **Edit Union** (Vereinigung anpassen) aus.
3. Sie können weitere Tabellen, die Sie vereinigen möchten, vom linken Bereich aus ziehen oder die Maus über eine Tabelle halten, bis das Symbol "Entfernen" erscheint, und dann auf das Symbol klicken, um die Tabelle zu entfernen.
    
    ![Es wird eine Liste der Tabellen in einer Union aufgelistet.Neben „Mai 2016“ zeigt der Cursor auf das Symbol „Entfernen“.](/tableau/current/de-de/public/desktop/de-de/Img/union_union_customize.png)
4. Klicken Sie auf Übernehmen oder OK, um die Aufgabe abzuschließen.

So entfernen Sie eine Vereinigung:

- Doppelklicken Sie auf die logische Tabelle, die vereinigte physische Tabellen enthält. Klicken Sie auf den Dropdown-Pfeil zum Vereinigen, und wählen Sie **Entfernen** aus.
    
    ![Das Dropdown-Menü neben „Käufe“ zeigt eine Liste mit Optionen.„Entfernen“ ist hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/union_union_remove.png)

## Abgleichen der Feldnamen oder Feldreihenfolge

Tabellen in einer Vereinigung werden durch Abgleich der Feldnamen kombiniert.Wenn bei der Arbeit mit Excel-, Google Tabellen-, Textdatei-, JSON-Datei- oder PDF-Dateidaten keine übereinstimmenden Feldnamen (oder Ihre Tabellen enthalten keine Spaltenüberschriften) vorliegen, können Sie Tableau auffordern, die Tabellen anhand der Reihenfolge der Felder in den zugrunde liegenden Daten zu kombinieren, indem Sie eine Vereinigung erstellen und dann die Option **Feldnamen automatisch generieren** aus dem Dropdown-Menü "Vereinigung" auswählen.

![Das Dropdown-Menü neben „Käufe“ zeigt eine Liste mit Optionen.„Feldnamen automatisch generieren“ ist hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/union_union_generatefieldnames.png)

## Metadaten zu Vereinigungen

Nach der Erstellung einer Vereinigung werden weitere Felder zur Vereinigung generiert und dem Raster hinzugefügt.Die neuen Felder enthalten Informationen darüber, woher die ursprünglichen Werte in der Vereinigung stammen, einschließlich des Arbeitsblatt- und Tabellennamens.Diese Felder sind nützlich, wenn für Ihre Analyse wichtige eindeutige Informationen im Arbeitsblatt- oder Tabellennamen eingebettet sind.

Beispielsweise haben die oben gezeigten Tabellen eindeutige Monats- und Jahresangaben im Tabellennamen anstatt in den eigentlichen Daten.In diesem Fall können Sie das durch die Verknüpfung generierte Feld Tabellenname verwenden, um auf diese Informationen zuzugreifen und sie für Ihre Analyse zu verwenden.

![Eine Tabelle mit einer Nahaufnahme der Spalten „Blatt“ und „Tabellenname“.](/tableau/current/de-de/public/desktop/de-de/Img/union_metadata.png)

Wenn in einer Verknüpfung ein benannter Bereich verwendet wird, dann werden Nullwerte unter dem Feld **Arbeitsblatt** angezeigt.

**Hinweis:** Sie können die durch eine Verknüpfung generierten Felder, wie **Arbeitsblatt** oder **Tabellenname**, als Verknüpfungsschlüssel verwenden.Sie können eine vereinigte Tabelle in einer Verknüpfung mit einer anderen Tabelle oder vereinigten Tabelle verwenden.

## Zusammenführen von nicht übereinstimmenden Feldern in der Vereinigung

Wenn Feldnamen in der Vereinigung nicht übereinstimmen oder wenn sich die Datentypen der entsprechenden Felder unterscheiden, enthalten Felder in der Vereinigung Nullwerte.Sie können die nicht übereinstimmenden Felder mit der Zusammenführungsoption in einem einzelnen Feld zusammenführen, um die Nullwerte zu entfernen.Wenn Sie die Zusammenführungsoption verwenden, werden die ursprünglichen Felder durch ein neues Feld ersetzt, das den ersten Nicht-Null-Wert für jede Zeile in den nicht übereinstimmenden Feldern anzeigt.

Sie können auch eine eigene Berechnung erstellen oder, falls möglich, die zugrunde liegenden Daten ändern, um die nicht übereinstimmenden Felder zu kombinieren.

Beispiel: Nehmen Sie an, dass eine vierte Tabelle, "August2016", den zugrundeliegenden Daten hinzugefügt wird.Statt des Standardfeldnamens "Kunde" enthält es eine Abkürzung "Kd."

<table><tbody><tr><td><b>August2016</b><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Kd.</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Käufe</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Typ</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Maria</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kathy</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kredit</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Vijay</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Bar</td></tr></tbody></table></td></tr></tbody></table>

Durch die Vereinigung dieser Tabellen wird eine einzelne Tabelle erstellt, die alle Zeilen aus den Tabellen enthält und einige Nullwerte aufweist.Sie können die Zusammenführungsoption verwenden, um die entsprechenden Kundenfelder in einem einzelnen Feld zu verbinden.

<table><tbody><tr><td><p><b>Vereinigen</b> (mit Nullwerten)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="background-color: #b4c8b3;">Kunde</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Käufe</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Typ</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Kd.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lane</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Chris</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Juan</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Lisa</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Isaac</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Sam</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mario</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Wei</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Jim</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Null</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">Null</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="background-color: #b4c8b3;">Null</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="background-color: #b4c8b3;">Null</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bar</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Vijay</td></tr></tbody></table></td><td><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p>&nbsp;</p><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/union_arrow.png" alt="Ein dicker Pfeil, der nach rechts zeigt."></p></td><td><p><b>Vereinigung</b> (mit zusammengeführten Spalten)</p><table class="table--plain"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Tag</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Käufe</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Typ</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="background-color: #b4c8b3;">Kunde, Kd.</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lane</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">10</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">6</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Chris</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Juan</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">3</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Lisa</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">4</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Isaac</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">28</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Sam</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Mario</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">15</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Wei</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">21</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Bar</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Jim</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">2</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Maria</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">9</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">1</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Kredit</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="background-color: #b4c8b3;">Kathy</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">18</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">7</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Bar</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="background-color: #b4c8b3;">Vijay</td></tr></tbody></table></td></tr></tbody></table>

Nach der Zusammenführung von Feldern können Sie das durch die Zusammenführung generierte Feld in einem Pivot oder einer Aufteilung oder als Verknüpfungsschlüssel verwenden.Sie können auch den Datentyp des durch eine Zusammenführung generierten Felds ändern.

So führen Sie nicht übereinstimmende Felder zusammen

1. Wählen Sie zwei oder mehr Spalten im Raster aus.
2. Klicken Sie auf den Dropdown-Pfeil für die Spalte, und wählen Sie dann **Nicht übereinstimmende Felder zusammenführen** aus.

So entfernen Sie eine Zusammenführung:

- Klicken Sie auf den Dropdown-Pfeil für die Spalte des zusammengeführten Felds, und wählen Sie **Zusammenführung entfernen** aus.

## Überblick: Arbeiten mit Vereinigungen

### Tableau Desktop und Webdokumenterstellung (Tableau Cloud und Tableau Server)

- Eine vereinigte Tabelle kann in einer Verknüpfung verwendet werden.
- Eine vereinigte Tabelle kann mit einer anderen Tabelle in einer Verknüpfung verwendet werden.
- Sie können die von einer Verknüpfung generierten Felder Arbeitsblatt und Tabellenname als Verknüpfungsschlüssel verwenden.
- Wenn in einer Verknüpfung ein benannter Bereich verwendet wird, dann werden Nullwerte unter dem Feld Arbeitsblatt angezeigt.
- Das durch eine Zusammenführung generierte Feld kann in einer Pivotierung verwendet werden.
- Das durch eine Zusammenführung generierte Feld kann als Verknüpfungsschlüssel verwendet werden.
- Der Datentyp des durch eine Zusammenführung generierten Felds kann geändert werden.
- Vereinigen Sie Tabellen innerhalb der gleichen Verbindung.Es ist also nicht möglich, Tabellen aus verschiedenen Datenbanken zu vereinigen.

### Nur Tableau Desktop

- Beim Arbeiten mit Excel-Daten beinhaltet die Platzhaltersuche benannte Bereiche, jedoch keine von Data Interpreter gefundenen Tabellen.
- Das durch eine Zusammenführung generierte Feld kann in einem Pivot oder in einer Teilung verwendet werden.
- Um eine JSON-Datei vereinen zu können, muss sie die Erweiterung ".json", ".txt" oder ".log" aufweisen.Weitere Informationen zur Arbeit mit JSON-Daten finden Sie unter [JSON-Datei](https://help.tableau.com/current/public/desktop/de-de/examples_json.htm).
- Beim Verwenden der Platzhaltersuche zum Vereinigen von Tabellen in einer PDF-Datei erstreckt sich das Ergebnis auf die Seiten, die in der PDF- Ausgangsdatei überprüft wurden, zu der Sie eine Verbindung hergestellt haben.Weitere Informationen zur Arbeit mit Daten in PDF-Dateien finden Sie unter [PDF-Datei](https://help.tableau.com/current/public/desktop/de-de/examples_pdf.htm).
- Gespeicherte Prozeduren können nicht verknüpft werden.
- Beim Arbeiten mit Datenbankdaten können Sie die Verknüpfung in benutzerdefiniertes SQL konvertieren.