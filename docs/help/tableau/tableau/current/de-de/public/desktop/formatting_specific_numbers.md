---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf7a56a0bfbb2f9a15e30a77b81dde47735375828686cc35d32c57d6ac21b7be
title: Formatieren von Zahlen und NULL-Werten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/formatting_specific_numbers.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/formatting_specific_numbers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c8d5b1036fe4bdde8b8764902d9aeeb04379649d89001c9756ff7bb440593cd6
description: Format numbers and null values, including custom number formats and currency.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Formatieren von Zahlen und NULL-Werten

Sie können das Format für numerische Werte angeben, die in Ihrer Visualisierung angezeigt werden, einschließlich Kennzahlen, Dimensionen, Parametern, berechneten Feldern und Achsenbeschriftungen.Beim Festlegen eines Zahlenformats können Sie aus einer Reihe von Standardformaten auswählen, wie beispielsweise Zahl, Währung, wissenschaftlich und Prozent.Sie können auch ein benutzerdefiniertes Zahlenformat definieren, mit der Möglichkeit, Sonderzeichen einzufügen.

Wenn eine Kennzahl Nullwerte enthält, können Sie die Formatierung verwenden, um die Nullwerte anders zu behandeln, z. B. indem Sie Nullwerte durch Nullen ersetzen oder sie ausblenden.

## Für Tableau Desktop

### Angeben eines Zahlenformats

1. Klicken Sie mit der rechten Maustaste (bzw. auf einem Mac mit gedrückter Control-Taste) auf eine Zahl in der Ansicht und wählen Sie Formatieren aus.
2. Klicken Sie im Bereich Formatieren auf das Dropdown-Menü Zahlen.
3. Wählen Sie ein Zahlenformat aus.
    
    Für einige Formate sind zusätzliche Einstellungen erforderlich.Falls Sie z. Wenn Sie beispielsweise die Option Wissenschaftlich auswählen, müssen Sie die Anzahl an Dezimalstellen angeben.
    
    ![Formatierungsbereich mit Optionen zur Auswahl der Anzahl der Dezimalstellen für wissenschaftliche Zahlen.](/tableau/current/de-de/public/desktop/de-de/Img/numbers1.png)

In Tableau stehen die folgenden Zahlenformate und ihre zugehörigen Optionen zur Auswahl.

<table class="table--plain"><tbody><tr><td style="text-align: center;">ZAHLENFORMAT</td><td style="text-align: center;">FORMATIERUNGSOPTIONEN</td></tr><tr><td><b>Automatisch</b>: Das Format wird entweder basierend auf dem von der Datenquelle angegebenen Format oder auf den im Feld enthaltenen Daten automatisch ausgewählt.</td><td>Keine.</td></tr><tr><td><b>Zahl (Standard)</b>: Das Format basiert auf dem ausgewählten Gebietsschema.</td><td><b>Gebietsschema</b>: Das Zahlenformat ändert sich basierend auf dem ausgewählten geografischen Standort.</td></tr><tr><td><b>Zahl (benutzerdefiniert)</b>: Das Format wird entsprechend Ihrer Auswahl angepasst.</td><td><p><b>Dezimalstellen</b>: die Anzahl der anzuzeigenden Dezimalstellen.</p><p><b>Negative Werte</b>: Anzeigeformat für negative Werte</p><p><b>Einheiten</b>: Die Zahl wird unter Verwendung der angegebenen Einheiten angezeigt.Wenn die Zahl z.&nbsp;B. 20.000 lautet und als Einheit "Tausend" ausgewählt ist, wird die Zahl als "20K" angezeigt.</p><p><b>Präfix/Suffix:</b> Zeichen, die vor bzw. nach jeder angezeigten Zahl stehen</p><p><b>Tausendertrennzeichen einbeziehen</b>: Angabe, ob die Tausender in der Zahl getrennt werden (Beispiel: 100000 vs. 100 000)</p></td></tr><tr><td><b>Währung (Standard)</b>: Das Format und das Währungssymbol basieren auf dem ausgewählten Gebietsschema.</td><td><b>Gebietsschema</b>: Das Währungsformat basiert auf dem ausgewählten geografischen Standort.</td></tr><tr><td><b>Währung (benutzerdefiniert)</b>: Das Format und das Währungssymbol werden entsprechend Ihrer Auswahl angepasst.</td><td><p><b>Dezimalstellen</b>: die Anzahl der anzuzeigenden Dezimalstellen</p><p><b>Negative Werte</b>: Anzeigeformat für negative Werte</p><p><b>Einheiten</b>: Die Zahl wird unter Verwendung der angegebenen Einheiten angezeigt.Wenn die Zahl z.&nbsp;B. 20.000 lautet und als Einheit "Tausend" ausgewählt ist, wird die Zahl als "20K" angezeigt.</p><p><b>Präfix/Suffix:</b> Zeichen, die vor bzw. nach jeder angezeigten Zahl stehen</p><p><b>Tausendertrennzeichen einbeziehen</b>: Angabe, ob die Tausender in der Zahl getrennt werden (Beispiel: 100000 vs. 100 000)</p></td></tr><tr><td><b>Wissenschaftlich</b>: Zahlen werden in wissenschaftlicher Notation angezeigt.</td><td><b>Dezimalstellen</b>: Die Anzahl der anzuzeigenden Dezimalstellen.</td></tr><tr><td><b>Prozentsatz</b>: Zahlen werden als Prozentsatz mit dem Prozentsymbol angezeigt.Der Wert&nbsp;"1" wird also als "100&nbsp;%" und "0" als "0&nbsp;%" interpretiert.</td><td><b>Dezimalstellen</b>: Die Anzahl der anzuzeigenden Dezimalstellen.</td></tr><tr><td><b>Benutzerdefiniert</b>: Das Format basiert allein darauf, was in den Formatierungsoptionen angegeben ist.</td><td><b>Benutzerdefiniert</b>: Geben Sie das Format ein, das verwendet werden soll, inklusive Sonderzeichen (optional).Ausführliche Informationen dazu finden Sie in diesem Thema unter "Definieren eines benutzerdefinierten Zahlenformats".</td></tr></tbody></table>

### Automatisches Skalieren von Werten

Mit dem `[scale]`\-Token können Sie benutzerdefinierte Zahlenzeichenfolgen formatieren, um Werte dynamisch zu skalieren und die entsprechenden SI-Suffixe (internationales Einheitensystem) basierend auf ihrer Größenordnung anzuhängen.

Dieses Token ist ideal, wenn ein einzelnes Feld mehrere Größenordnungen (z. B. Tausend und Millionen) umfasst. Dadurch wird sichergestellt, dass jeder Wert in einem gut lesbaren Format angezeigt wird, sodass keine einheitliche Einheit für die Spalte erforderlich ist.

Während Anzeigeeinheiten (z. B. Tausend, Millionen oder Milliarden) eine einzelne feste Einheit für alle Werte in einem Feld erzwingen, wendet das `[scale]`\-Token eine dynamische Skalierung auf jeden individuellen Wert an.

- **Anzeigeeinheiten**: Perfekt zum Erzwingen einheitlicher Einheiten für alle Zahlen.
- **`[scale]`\-Token**: Am besten geeignet für eine anpassbare, auf Wertebene erfolgende Formatierung in einem einzelnen Feld.

#### Funktionsweise des `[scale]`\-Tokens

Beim Anwenden von `[scale]` auf ein benutzerdefiniertes Format wird der folgende Prozess ausgelöst:

- Tableau wertet jeden Datenpunkt einzeln aus.
- Die Werte werden ggf. durch Potenzen von 1.000 geteilt.
- An die Ausgabe wird ein passendes SI-Suffix angehängt.

#### Beispiele für das Formatieren von skalierten Werten

Mit 0.0`[scale]`:

- 12 wird mit 12.0 gerendert
- 1.000 wird mit 1.0k gerendert
- 1.500.000 wird mit 1.5M gerendert
- 2.300.000.000 wird mit 2.3G gerendert
- 0.004 wird mit 4.0m gerendert

#### Verwenden von `[scale]` in einer benutzerdefinierten Wertezeichenfolge

1. Klicken Sie mit der rechten Maustaste (bzw. bei gedrückter Ctrl-Taste bei einem Mac-Computer) auf die Zielzahl in der Ansicht, und wählen Sie die Option Formatieren aus.
2. Navigieren Sie in den Formatierungsbereich, öffnen Sie das Dropdown-Menü Zahlen, und wählen Sie Benutzerdefiniert aus.
3. Fügen Sie das `[scale]`\-Token in das Eingabefeld Formatieren ein (z. B. `0.0[scale]`).

#### Wichtige Hinweise zu Suffixen und Einheiten

- `[scale]` verwendet Standard-SI-Präfixe, einschließlich `k`, `M`, `G`und `T` für größere Zahlen und `m`, `µ` und `n` für kleinere Zahlen.
- Präfixe für SI-Einheiten unterscheiden sich von den standardmäßigen Beschriftungen für Anzeigeeinheiten.1.000.000.000 wird beispielsweise mit `G` (Giga) anstelle von `B` (Milliarden) angezeigt.
- Das `[scale]`\-Tag wird direkt in die benutzerdefinierte Textzeichenfolge für die Zahlenformatierung eingegeben.

### Definieren eines benutzerdefinierten Zahlenformats

So wenden Sie ein benutzerdefiniertes Zahlenformat in Ihrer Visualisierung an:

1. Klicken Sie mit der rechten Maustaste (bzw. auf einem Mac mit gedrückter Control-Taste) auf eine Zahl in der Ansicht und wählen Sie Formatieren aus.
2. Klicken Sie im Bereich Formatieren auf das Dropdown-Menü Zahlen und wählen Sie Benutzerdefiniert aus.
3. Definieren Sie im Feld Format Ihre Formatierungseinstellungen mithilfe der folgenden Syntax: `Positive number format;Negative number format;Zero values`.

Beachten Sie Folgendes, wenn Sie den Code für Ihr Zahlenformat definieren:

- Sie können die Formatierung für bis zu drei Typen von Zahlen in der folgenden Reihenfolge festlegen: positive Zahlen, negative Zahlen und Nullen.
- Die einzelnen Zahlentypen müssen durch ein Semikolon (;) getrennt werden.
- Wenn Sie nur einen Zahlentyp angeben, wird das Format dieses Typs für alle Zahlen verwendet.
- Wenn Sie zwei Zahlentypen angeben, wird das Format des ersten Typs auf positive Zahlen und Nullen angewendet, während das Format des zweiten Typs auf negative Zahlen angewendet wird.
- Wenn Sie in dem Code für Ihr Zahlenformat Typen überspringen, müssen Sie für jeden der fehlenden Typen ein Semikolon (;) einfügen.

#### Beispiele für benutzerdefinierte Zahlenformate

In der folgenden Tabelle sind Beispiele für häufig verwendete Codes für benutzerdefinierte Zahlenformate aufgeführt, die Sie in einer Visualisierung verwenden können.

Die Syntax besteht aus drei durch Semikolons getrennten Teilen: `<positive number format>;<negative number format>;<zero format>`.

<table class="table--plain"><tbody><tr><td style="text-align: center;">FALLBEISPIEL</td><td><p style="text-align: center;">SYNTAX FÜR ZAHLENCODE</p></td><td style="text-align: center;">BEISPIELAUSGABE</td></tr></tbody><tbody><tr><td>Nur positive Werte sollen angezeigt werden</td><td><p>#,##; ;</p><p>(beachten Sie das Leerzeichen nach dem 2. und 3. Semikolon)</p></td><td>Positive Werte: 1.234<br>Negative Werte: (nur das Leerzeichen wird angezeigt)<br>NULL-Werte: (nur das Leerzeichen wird angezeigt)</td></tr><tr><td>Nur negative Werte sollen angezeigt werden</td><td>;-#,##;</td><td>Positive Werte: (es wird nichts angezeigt)<br>Negative Werte: -1.234<br>Nullwerte: (es wird nichts angezeigt)</td></tr><tr><td>Nur Nullwerte sollen angezeigt werden</td><td>;;0;</td><td>Positive Werte: (es wird nichts angezeigt)<br>Negative Werte: (es wird nichts angezeigt)<br>Nullwerte: 0</td></tr><tr><td>Nullwerte sollen ausgeblendet werden</td><td>#,###;-#,###;;</td><td>Positive Werte: 1.234<br>Negative Werte: -1.234<br>Nullwerte: (es wird nichts angezeigt)</td></tr><tr><td>Negative Werte sollen in Klammern angezeigt werden</td><td>#,###;(#,###);;</td><td>Positive Werte: 1.234<br>Negative Werte: (1.234)<br>Nullwerte: (es wird nichts angezeigt)</td></tr><tr><td>Einem Wert soll ein bestimmtes Präfix vorangestellt werden</td><td>$#,###.##;-$#,###.##;$0;</td><td>Positive Werte: $1.234,56<br>Negative Werte: -$1.234,56<br>Nullwerte: $0</td></tr><tr><td>Einem Wert soll ein bestimmtes Suffix angehängt werden</td><td>#%;-#%;0%;</td><td>Positive Werte: 12%<br>Negative Werte: -34%<br>Nullwerte: 0%</td></tr><tr><td>Textbeschreibungen sollen hinzugefügt werden</td><td>"$"#,#" Überschuss";"$"-##" Manko"; "$"0;</td><td>Positive Werte: $1.234 Überschuss<br>Negative Werte: $-1.234 Manko<br>Nullwerte: $0</td></tr></tbody></table>

Es gibt mehrere Möglichkeiten, das Zahlenformat an Ihre Bedürfnisse anzupassen.Weitere Anleitungen und Codebeispiele finden Sie in der Microsoft Knowledge Base unter [Richtlinien zum Anpassen eines Zahlenformats](https://support.microsoft.com/de-de/office/review-guidelines-for-customizing-a-number-format-c0a1d1fa-d3f4-4018-96b7-9c9354dd99f5).

**Hinweis:** Zwischen den von Microsoft beschriebenen Optionen und denen, die in Tableau verfügbar sind, gibt es einige geringfügige Unterschiede.So sind beispielsweise benutzerdefinierte Zahlenformate, die Text innerhalb von Spalten ausrichten, in Tableau nicht relevant.Darüber hinaus sind benutzerdefinierte Zahlenformate zur farblichen Kodierung von Text nicht anwendbar, da Sie mithilfe der Karte "Markierungen" Farbe auf Text anwenden können.Weitere Informationen zum Anwenden von Farben finden Sie unter [Steuern der Darstellung von Markierungen in der Ansicht.](https://help.tableau.com/current/pro/desktop/de-de/viewparts_marks_markproperties.htm)Achten Sie darauf, nur benutzerdefinierte Zahlenformate zu verwenden, die in Tableau gelten.

#### Einsetzen von Sonderzeichen in ein benutzerdefiniertes Zahlenformat

Einer der Vorteile der benutzerdefinierten Zahlenformatierung ist die Möglichkeit, auch Sonderzeichen oder Symbole einzufügen.Symbole können es erleichtern, Vergleiche zwischen Kennzahlen und Berechnungen in Ihrer Visualisierung schnell zu erkennen.

Beispiel: Sie möchten für drei der meist verkauften Produkte Ihres Unternehmens einen Vergleich der Gewinne auf einer monatlichen Basis anzeigen.Sie könnten dafür die Standardbeschriftung verwenden, um anzuzeigen, dass sich der Gewinn für diese Produkte gegenüber dem letzten Monat um +5 %, -2 % und 0 % geändert hat. Oder Sie legen wie folgt ein benutzerdefiniertes Zahlenformat fest, damit diese Änderungen so angezeigt werden: ▲5 %,▼ 2 % und ►0.

![Benutzerdefiniertes Zahlenformat, das Sonderzeichen enthält](/tableau/current/de-de/public/desktop/de-de/Img/CustomNumberFormatCode.png)

### Festlegen des Standardzahlenformats für ein Feld

Klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Ctrl-Taste) auf das Feld im Bereich Daten, und wählen Sie Standardeigenschaften > Zahlenformat aus.

Im nachfolgenden Dialogfeld können Sie ein Zahlenformat angeben, das immer dann verwendet wird, wenn das Feld der Ansicht hinzugefügt wird.Das Standardzahlenformat wird zusammen mit der Arbeitsmappe gespeichert.Es wird auch beim Exportieren der Verbindungsinformationen einbezogen.

**Hinweis:** Durch das Formatieren von Zahlen mithilfe des Bereichs Formatieren wird jede Zahlenformatierung überschrieben, die Sie an anderer Stelle angewendet haben.

### Formatieren einer Kennzahl als Währung

Die Ansicht in der folgenden Abbildung zeigt den Gewinn über einen Zeitraum.Beachten Sie, dass die Gewinnzahlen auf der vertikalen Achse nicht als Währung formatiert sind.

![](/tableau/current/de-de/public/desktop/de-de/Img/FormattingNumbersDates_InitialView.png)

**So formatieren Sie die Zahlen als Währung:**

1. Klicken Sie mit der rechten Maustaste auf die Achse Profit (Gewinn), und wählen Sie die Option **Formatieren** aus.
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/FormattingNumbersDates_FormatAxis.png)
2. Wählen Sie im Bereich Format auf der Registerkarte Achse unter Skalieren die Dropdown-Liste **Zahlen** aus, und wählen Sie dann eine der folgenden Optionen:
    
    **Währung (Standard)**, um an die Zahlen ein Dollarzeichen und zwei Dezimalstellen anzufügen.
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/FormattingNumbersDates_FormatCurrency.png)
    
    **Währung (benutzerdefiniert)**, um die Anzahl der Dezimalstellen, die Darstellung von negativen Zahlen und die Einheiten festzulegen und anzugeben, ob ein Präfix oder ein Suffix und ein Trennzeichen eingefügt werden sollen.

### Verwenden eines Gebietsschemas zum Festlegen von Zahlenformaten

In der Standardeinstellung verwendet Tableau beim Formatieren von Zahlen die Gebietsschema- und Spracheinstellungen des Computers.Sie können jedoch im Bereich **Formatieren** explizit ein anderes Gebietsschema festlegen.

Das folgende Verfahren zeigt, wie Sie in derselben Ansicht wie im vorherigen Abschnitt die Währung "Schweiz Deutsch" festlegen.

1. Klicken Sie mit der rechten Maustaste auf die Achse Profit (Gewinn), und wählen Sie die Option **Formatieren** aus.
2. Wählen Sie auf der Registerkarte Achse unter Skalieren die Dropdown-Liste **Zahlen** aus, und wählen Sie dann **Währung (Standard)** aus.
3. In der Dropdown-Liste **Gebietsschema** werden Elemente im Format **Sprache (Land)** dargestellt.Wählen Sie für dieses Beispiel **Deutsch (Schweiz)** aus.Die Ansicht wird aktualisiert und zeigt die Umsatzzahlen in Schweizer Franken, formatiert für die Sprache „Deutsch“.

**Tipp:** Sie können die Standardeinstellungen für die Währung ändern, sodass die gewünschten Einstellungen angezeigt werden, sobald Sie die Kennzahl Profit (Gewinn) in eine Ansicht ziehen.Klicken Sie im Bereich Daten mit der rechten Maustaste auf **Gewinn** (oder auf eine andere Kennzahl, die einen Geldbetrag darstellt), und wählen Sie **Standardeigenschaften** > **Zahlenformat** aus.Formatieren Sie dann das Feld wie oben gezeigt.

### Formatieren von Nullwerten

Wenn eine Kennzahl Nullwerte enthält, werden sie in einer Ansicht normalerweise als Null dargestellt.In einigen Fällen führt dies jedoch zu Änderungen der Ansicht, sodass es ratsam ist, die NULL-Werte vollständig zu unterdrücken.Sie können NULL-Werte für jede Kennzahl separat formatieren.

**So formatieren Sie NULL-Werte für ein bestimmtes Feld:**

1. Klicken Sie mit der rechten Maustaste (bzw. bei einem Mac bei gedrückter Strg-Taste) auf das Feld mit dem NULL-Wert in der Ansicht und wählen Sie Formatieren.
2. Wechseln Sie zur Registerkarte **Bereich**.
3. Im Bereich Spezielle Werte legen Sie fest, ob der NULL-Wert durch einen Indikator in der unteren rechten Ecke der Ansicht angezeigt werden soll. Weiterhin können Sie ihn mit einem Standardwert (z. B. Null bei Zahlenfeldern) darstellen, den Wert ausblenden, aber die Linie verbinden, oder die Linie ausblenden und unterbrechen, um anzuzeigen, dass ein NULL-Wert vorhanden ist.
    
    ![Formatierungsbereich mit Optionen zum Anzeigen von Null-Werten.](/tableau/current/de-de/public/desktop/de-de/Img/nullvalues3.png)
4. Wenn Sie Text im Feld **Text** angeben und die Markierungsbeschriftungen aktiviert sind, wird dieser Text anstelle eines NULL-Werts in der Ansicht aufgeführt.Siehe [Ein- und Ausblenden von Markierungsbeschriftungen](https://help.tableau.com/current/pro/desktop/de-de/annotations_marklabels_showhideworksheet.htm#show-and-hide-individual-mark-labels).

**Hinweis:** Der Bereich "Spezialwerte" ist für Dimensionen oder diskrete Kennzahlen nicht verfügbar.

## Für Tableau Server oder Tableau Cloud

### Festlegen eines Zahlenformats

Bei der Dokumenterstellung für eine Ansicht im Web können Sie das Zahlenformat für ein in der Ansicht verwendetes Feld angeben.

1. Klicken Sie im Webbearbeitungsmodus mit der rechten Maustaste auf eine Kennzahl in der Ansicht, und wählen Sie die Option **Zahl formatieren** aus.
    
    ![Kontextmenü "Kennzahl" mit einer Option zum Formatieren von Zahlen.](/tableau/current/de-de/public/desktop/de-de/Img/format_numbers_web1.png)
2. Wählen Sie im daraufhin angezeigten Dialogfeld ein Zahlenformat aus.
    
    Einige Formate bieten zusätzliche Einstellungsmöglichkeiten.Falls Sie z. B. Währung auswählen, können Sie auch die Anzahl der Dezimalstellen sowie die Einheiten festlegen und angeben, ob Trennzeichen, wie z. B. Kommas, eingeschlossen werden sollen.
    
    In diesem Beispiel ist "Umsatz" als "Währung" ohne Dezimalstellen, aber mit der Einheit Tausend (k) formatiert.Die Umsatzzahlen in der Ansicht werden mit diesen Einstellungen aktualisiert.Beschriftungen und QuickInfos werden ebenfalls aktualisiert.
    
    ![Ein Dropdown-Menü mit Optionen zum Formatieren von Zahlen: automatisch, Standardzahl, benutzerdefinierte Zahl, Standardwährung, benutzerdefinierte Währung, Prozentsatz, wissenschaftlich oder benutzerdefiniert.](/tableau/current/de-de/public/desktop/de-de/Img/format_numbers_web2.png)
    
    In Tableau stehen die folgenden Zahlenformate und ihre zugehörigen Optionen zur Auswahl.
    
    <table class="table--plain"><tbody><tr><td style="text-align: center;">ZAHLENFORMAT</td><td style="text-align: center;">FORMATIERUNGSOPTIONEN</td></tr></tbody><tbody><tr><td><b>Automatisch</b>: Das Format wird entweder basierend auf dem von der Datenquelle angegebenen Format oder auf den im Feld enthaltenen Daten automatisch ausgewählt.</td><td>Keine.</td></tr><tr><td><b>Zahl (benutzerdefiniert)</b>: Das Format wird entsprechend Ihrer Auswahl angepasst.</td><td><p><b>Dezimalstellen</b>: die Anzahl der anzuzeigenden Dezimalstellen.</p><p><b>Einheiten</b>: Die Zahl wird unter Verwendung der angegebenen Einheiten angezeigt.Wenn die Zahl z.&nbsp;B. 20.000 lautet und als Einheit "Tausend" ausgewählt ist, wird die Zahl als "20K" angezeigt.</p><p><b>Trennzeichen einbeziehen</b>: Angabe, ob die Tausender in der Zahl getrennt werden (Beispiel: 100.000 vs. 100.000)</p></td></tr><tr><td><b>Währung (benutzerdefiniert)</b>: Das Format und das Währungssymbol werden entsprechend Ihrer Auswahl angepasst.</td><td><p><b>Dezimalstellen</b>: die Anzahl der anzuzeigenden Dezimalstellen</p><p><b>Einheiten</b>: Die Zahl wird unter Verwendung der angegebenen Einheiten angezeigt.Wenn die Zahl z.&nbsp;B. 20.000 lautet und als Einheit "Tausend" ausgewählt ist, wird die Zahl als "20K" angezeigt.</p><p><b>Trennzeichen einbeziehen</b>: Angabe, ob die Tausender in der Zahl getrennt werden (Beispiel: 100.000 vs. 100.000)</p></td></tr><tr><td><b>Prozentsatz (benutzerdefiniert)</b>: Zahlen werden als Prozentsatz mit dem Prozentsymbol angezeigt.Der Wert&nbsp;"1" wird also als "100&nbsp;%" und "0" als "0&nbsp;%" interpretiert.</td><td><b>Dezimalstellen</b>: die Anzahl der anzuzeigenden Dezimalstellen.</td></tr><tr><td><b>Wissenschaftlich (benutzerdefiniert)</b>: Zahlen werden in wissenschaftlicher Notation angezeigt.</td><td><b>Dezimalstellen</b>: die Anzahl der anzuzeigenden Dezimalstellen</td></tr></tbody></table>