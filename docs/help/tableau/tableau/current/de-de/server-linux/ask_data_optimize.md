---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d214ac86b44b8c22f45cfe651d090ddc4ef47d2bcc72474f60bb30cda9f85c51
title: Optimieren von Daten für "Frag die Daten" (Ask Data)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ask_data_optimize.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ask_data_optimize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dbab1b4a1b1830fb53d4685e13ffe2f1f25fa26811d9f3b9bff49f774306245a
description: Wichtige Änderungen bei „Frag die Daten“ und Metriken
products:
  - Tableau Server
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Optimieren von Daten für "Frag die Daten" (Ask Data)

**Wichtige Änderungen bei „Frag die Daten“ und Metriken**

„Frag die Daten“ und Metriken-Features von Tableau wurden in Tableau Cloud im Februar 2024 und in Tableau Server in der Version 2024.2 eingestellt. Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-gpt) (Wie Tableau GPT und Tableau Pulse das Datenerlebnis neu gestalten).

Wenn Sie Datenquellen verwalten und veröffentlichen, finden Sie hier einige Tipps, die Benutzern von "Frag die Daten" (Ask Data) zu mehr Erfolg verhelfen können. Indem Sie diesem Prozess ein wenig mehr Zeit widmen, eröffnen Sie mehr Personen in Ihrer Organisationen einen Zugang zur Datenanalyse und helfen Ihnen dabei, unabhängig Fragen zu beantworten und Einblicke zu erhalten.

## Optimieren von Daten in "Frag die Daten" (Ask Data)

Im Datenbereich links neben der "Frag die Daten"-Oberfläche können Datenquellenbesitzer Synonyme für Felder hinzufügen und irrelevante Werte ausschließen.

### Ändern der Einstellungen auf Datenquellen- oder Linsenebene

Achten Sie beim Ändern von Einstellungen im Bereich "Daten" für "Frag die Daten" genau darauf, ob Sie sich auf der Ebene der Datenquelle oder der Linse befinden. (Weitere Informationen finden Sie unter [Erstellen konkreter Objektive für "Frag die Daten" für bestimmte Zielgruppen](https://help.tableau.com/current/pro/desktop/de-de/ask_data_lenses.htm).)

- Auf Datenquellenebene wird in der oberen linken Ecke das zylindrische Datenquellensymbol angezeigt. Hier werden Änderungen, die Sie im Bereich "Daten" vornehmen, standardmäßig für alle nachfolgend erstellten Linsen übernommen.
    
    **Hinweis:** Bei Extrakten erscheinen zwei Zylinder.
    
    ![Superstore-Dashboard mit hervorgehobenem Datenquellensymbol.](/tableau/current/de-de/server-linux/de-de/Img/ask_data_edit_data_source.png)
- Für eine einzelne Linse wird in der oberen linken Ecke das Anführungszeichen angezeigt. Hier werden Änderungen, die Sie im Bereich "Daten" vornehmen, nur für diese Linse übernommen.
    
    ![Superstore-Dashboard mit hervorgehobenem Datenlinsensymbol.](/tableau/current/de-de/server-linux/de-de/Img/ask_data_edit_data_lens.png)

### Hinzufügen von Synonymen für Feldnamen und Werte

Benutzer verwenden möglicherweise nicht dieselbe Terminologie wie in Ihrer Datenquelle. Datenquellenbesitzer und Tableau-Administratoren können daher [Synonyme für bestimmte Datenfeldnamen und -werte hinzufügen](https://help.tableau.com/current/pro/desktop/de-de/ask_data_synonyms.htm). Die Synonyme, die Sie eingeben, sind in Ihrer gesamten Organisation verfügbar. Somit wird die Datenanalyse für alle Beteiligten schneller und einfacher.

### Werte bestimmter Felder von Suchergebnissen ausschließen

Um die Benutzerfreundlichkeit von Suchergebnissen in "Frag die Daten" zu verbessern, können Sie die Werte bestimmter Felder von der Indexierung ausschließen. Auch wenn "Frag die Daten" keine nicht indexierten Werte zu Suchergebnissen hinzufügt, werden die Werte im Relevanzfall weiterhin in den Visualisierungsergebnissen angezeigt. Wenn Sie z. B. keine Werte aus einem Feld "Produkt" indizieren, da sie unnötige Details zu Suchergebnissen hinzufügen, kann "Frag die Daten" weiterhin Werte wie "iPhone 12" in resultierenden Datenvisualisierungen anzeigen. Benutzer können außerdem nicht-indexierte Werte manuell zu Abfragen hinzufügen, indem sie diese mit Anführungszeichen umgeben (z. B. „Umsatz für Produkt, das „iPhone 12“ enthält“).

**Hinweis:** Diese Einstellung auf Feldebene wird ignoriert, wenn [die Einstellung der Wertindexierung für die Datenquelle](https://help.tableau.com/current/pro/desktop/de-de/ask_data_enable.htm#Indexing) auf Deaktiviert gesetzt ist. Feldnamen und zugehörige Synonyme werden immer indexiert.

1. Gehen Sie auf der Registerkarte "Frag die Daten" (Ask Data) für eine Datenquelle oder eine einzelne Linse.
2. Bewegen Sie den Mauszeiger auf ein Datenquellenfeld auf der linken Seite, und klicken Sie auf das Stiftsymbol Felddetails bearbeiten.
    
    ![Eine Liste von Feldern mit dem Bearbeitungssymbol neben einem Wert.](/tableau/current/de-de/server-linux/de-de/Img/ask_data_synonyms.png)
3. Deaktivieren von Indexfeldwerten.

Klicken Sie entweder auf das eingeblendete Textfeld, um die Datenquelle jetzt neu zu indexieren, oder lassen Sie sie gemäß ihrem regulären Indexierungsplan neu indexieren.

## Optimieren von Datenquellen

Um die beste Erfahrung für "Frag die Daten"-Benutzer zu schaffen, können Sie die ursprüngliche Datenquelle optimieren.

**Hinweis:** "Frag die Daten" (Ask Data) unterstützt keine mehrdimensionalen Cube-Datenquellen oder nicht relationale Datenquellen wie Google Analytics oder Datenquellen mit einer virtuellen Verbindung.

### Optimieren der Indexierung für "Frag die Daten"

Datenquellenbesitzer können ändern, wie oft Feldwerte für "Frag die Daten" indiziert werden, um die Systemleistung zu optimieren.

1. Klicken Sie oben auf der Datenquellenseite auf das Symbol "Details":
    
    ![Der Name der Datenquelle „Weltindikatoren“ wird mit hervorgehobenem Informationssymbol angezeigt.](/tableau/current/de-de/server-linux/de-de/Img/ask_data_datasource_details.png)
2. Klicken Sie im "Frag die Daten" (Ask Data)-Bereich auf Bearbeiten.
3. Wählen Sie eine Indizierungsoption für Feldwerte:
    
    - Automatische Prüfungen auf Änderungen alle 24 Stunden und Analyse der Datenquelle, wenn sie live ist, sie eine Extraktaktualisierung hatte oder erneut veröffentlicht wurde. Wählen Sie diese Option für eine Datenquelle aus, die häufig mit "Frag die Daten" (Ask Data) verwendet wird, damit sie bereit ist, bevor Benutzer sie abfragen.
    - Manuell analysiert die Datenquelle nur, wenn Tableau-Creators die Indexierung auf der Datenquellenseite manuell auslösen. Wählen Sie diese Option aus, wenn sich die Datenquelle häufig ändert, die Benutzer sie jedoch nur gelegentlich mit "Frag die Daten" (Ask Data) abfragen.
        
        Um die manuelle Indexierung auszulösen, gehen Sie auf die Datenquellenseite, klicken Sie auf das eingekreiste "i" im Datenfenster links und dann auf Datenquelle neu indizieren.
        
        ![Der Abschnitt „Indizierte Daten“ zeigt das Datum und die Uhrzeit der letzten Indizierung der Daten und bietet eine Schaltfläche zum erneuten Indizieren der Datenquelle.](/tableau/current/de-de/server-linux/de-de/Img/ask_data_reindex.png)
    - Deaktiviert analysiert nur Feldnamen, keine Werte.
4. Klicken Sie auf Speichern.

### Datenextrakte für eine schnellere Leistung verwenden

Um die Leistung und Unterstützung für große Datensätze zu verbessern, verwenden Sie "Frag die Daten" mit veröffentlichten Extrakten anstelle von Live-Datenquellen. Für weitere Informationen siehe [Erstellen eines Extraktes](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm).

### Stellen Sie sicher, dass Benutzer auf die Datenquelle zugreifen können.

Damit Benutzer "Frag die Daten" verwenden können, müssen sie über die Berechtigung zum Herstellen einer Verbindung mit der einzelnen Datenquelle verfügen. Wenn eine Datenquelle über Berechtigungen auf Zeilenebene verfügt, gelten diese Berechtigungen auch für "Frag die Daten" (Ask Data), die sichere Werte nicht erkennen und keine entsprechenden statistischen Empfehlungen abgeben.

### Achten Sie auf nicht unterstützte Datenquellenfeatures

"Frag die Daten" (Ask Data) unterstützt alle Tableau-Datenquellenfeatures mit Ausnahme der Folgenden. Wenn Ihre Datenquelle diese Features enthält, können Benutzer von "Frag die Daten" (Ask Data) keine zugehörigen Felder abfragen.

- Sätze
- Kombinierte Felder
- Parameter

### Antizipieren von Benutzerfragen

Antizipieren Sie die Art von Fragen, die Ihre Benutzer stellen werden, und optimieren Sie Ihre Datenquelle dann anhand der folgenden Techniken für diese Fragen:

- Bereinigen und formen Sie Daten [in Tableau Prep](https://help.tableau.com/current/prep/de-de/prep_clean.htm) oder einem ähnlichen Tool.
- [Führen Sie Daten zusammen](https://help.tableau.com/current/pro/desktop/de-de/joining_tables.htm), um alle Felder, zu denen Benutzer vielleicht Fragen haben könnten, in einer Tabelle zusammenzuführen, um so die Leistung zu steigern.
- Fügen Sie [berechnete Felder](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields.htm) hinzu, die häufige Benutzerfragen beantworten.
- Erstellen Sie [Partitionen mit entsprechenden Größen](https://help.tableau.com/current/pro/desktop/de-de/calculations_bins.htm) für quantitative Variablen, bei denen es wahrscheinlich ist, dass Benutzer sie als Histogramme oder in einer anderen zusammengefassten Form sehen möchten.

### Vereinfachen der Daten

Damit sowohl Benutzer als auch "Frag die Daten" (Ask Data) die Daten einfacher verstehen können, vereinfachen Sie die Datenquelle während der Datenvorbereitung so weit wie möglich.

1. Entfernen Sie die nicht benötigten Felder, um die Leistung zu verbessern.
2. Geben Sie jedem Feld einen eindeutigen und aussagekräftigen Namen.
    - Wenn beispielsweise die Namen von fünf Feldern mit "Umsatz …" beginnen, sollten Sie sie deutlicher voneinander abgrenzen, damit "Frag die Daten" (Ask Data) den Begriff "Umsatz" ordnungsgemäß interpretieren kann.
    - Benennen Sie "Anzahl der Datensätze" in etwas Aussagekräftigeres um. Verwenden Sie beispielsweise in einer Datenquelle, in der jeder Datensatz für ein Erdbeben steht, den Namen "Anzahl an Erdbeben".
    - Vermeiden Sie Feldnamen, die Zahlen, Daten oder boolesche Werte ("wahr" oder "falsch") sind.
    - Vermeiden Sie Namen, die analytischen Ausdrücken ähneln, etwa "Umsätze in 2015" oder "Verkaufte Produkte im Durchschnitt".
3. Erstellen Sie aussagekräftige [Aliasse für Feldwerte](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties_aliases_ex1editing.htm) anhand von Begriffen, die man in einer Konversation verwenden würde.

### Festlegen angemessener Feld-Standardwerte

Damit "Frag die Daten" (Ask Data) die Daten korrekt interpretieren kann, stellen Sie sicher, dass die standardmäßigen Feldeinstellungen den Inhalt der einzelnen Felder widerspiegeln.

- Legen Sie [Datentypen](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles_datatypes.htm) für Text, Uhrzeit, Datum sowie geografische und andere Werte fest.
- [Weisen Sie die richtige Datenrolle zu](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles.htm): Dimension oder Kennzahl, fortlaufend oder diskret.
- Für jedes Maß: [Weisen Sie die entsprechenden Standardeinstellungen](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties.htm) in Tableau Desktop zu, z. B. Farbe, Sortierreihenfolge, Zahlenformat (Prozentsatz, Währung usw.) und Aggregationsfunktion. Beispielsweise kann SUMME für "Vertrieb" geeignet sein, MITTELWERT ist jedoch möglicherweise eine bessere Standardeinstellung für "Testergebnis".
    
    **Tipp:** Es ist besonders hilfreich, einen Standardkommentar für jedes Feld festzulegen, da diese Kommentare als informative Beschreibungen angezeigt werden, wenn Benutzer über Felder in "Frag die Daten" (Ask Data) fahren.

### Erstellen von Hierarchien für geografische und kategorische Felder

Bei Zeitdaten erstellt Tableau automatisch Hierarchien. Mit diesen können Benutzer in Visualisierungen schnell Drillups und Drilldowns durchführen (zum Beispiel von Tag zu Woche zu Monat). Für geografische und kategoriale Daten wird jedoch empfohlen, [benutzerdefinierte Hierarchien zu erstellen](https://help.tableau.com/current/pro/desktop/de-de/qs_hierarchies.htm), um "Frag die Daten" beim Erstellen von Visualisierungen zu unterstützen, die die Beziehungen zwischen den Feldern widerspiegeln. Beachten Sie, dass "Frag die Daten" (Ask Data) keine Hierarchien im Datenbereich anzeigt.

"Frag die Daten" (Ask Data) indexiert keine Hierarchienamen, sondern nur Feldernamen innerhalb von Hierarchien. Wenn z. B. eine geografische Hierarchie mit dem Namen "Standort" die Felder "Land" und "Ort" enthält, sollten die Benutzer bei "Frag die Daten" (Ask Data) "Land" und "Ort" in ihren Fragen eingeben.