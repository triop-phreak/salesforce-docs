---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 229e9df7ade349e281fec06a47db69ddacc41509083468a1b5fa1042871f56ee
title: Das Tableau-Datenmodell
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/datasource_datamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/datasource_datamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4124ae63d462e36a737863f4864e1322bbe35df3c02c6cf9032b9552f65b8dc7
description: Understand the Tableau data model's logical and physical layers and build single- or multi-table models.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Das Tableau-Datenmodell

Jede Datenquelle, die Sie in Tableau erstellen, verfügt über ein Datenmodell. Sie können sich ein Datenmodell als Diagramm vorstellen, das Tableau darüber informiert, wie Daten in den verbundenen Datenbanktabellen abgefragt werden sollen.

Die Tabellen, die Sie dem Arbeitsbereich auf der Seite Datenquelle hinzufügen, bilden die Struktur des Datenmodells. Ein Datenmodell kann einfach sein, z. B. eine einzelne Tabelle. Oder es kann komplexer sein, mit mehreren Tabellen, die verschiedene Kombinationen von Beziehungen, Verknüpfungen und Vereinigungen verwenden.

Das Datenmodell besteht aus zwei Ebenen:

- Die Standardansicht, die Sie zuerst im Verknüpfungsbereich der Datenquellenseite sehen, ist die _logische Ebene_ der Datenquelle. Sie kombinieren Daten in der logischen Ebene mithilfe von Beziehungen (oder Nudeln). Stellen Sie sich diese Ebene als einen Verknüpfungsbereich der Beziehungen auf der Datenquellenseite vor. Weitere Informationen finden Sie unter [Verwenden von Beziehungen für die Datenanalyse mit mehreren Tabellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_multitable_normalized.htm).
- Die nächste Ebene ist die physische Ebene. Sie kombinieren Daten zwischen Tabellen auf der physischen Ebene mithilfe von [Verknüpfungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_relationships_learnmorepage.htm#where-did-joins-go) und Vereinigungen. Jede logische Tabelle enthält mindestens eine physische Tabelle in dieser Ebene. Stellen Sie sich diese physische Ebene als einen Verknüpfungsbereich der Verknüpfung/Vereinigung auf der Datenquellenseite vor. Doppelklicken Sie auf eine logische Tabelle, um Verknüpfungen und Vereinigungen anzuzeigen oder hinzuzufügen.

<table style="width: 865px; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 413px;"><col style="width: 15px;"><col style="width: 437px;"></colgroup><thead><tr><th>Logische Ebene</th><th>&nbsp;</th><th>Physische Ebene</th></tr></thead><tbody><tr><td style="text-align: center;">Nudeln = Beziehungen</td><td>&nbsp;</td><td style="text-align: center;">Venn-Diagramm = Verknüpfungen</td></tr><tr><td style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/data_model_logicallayer_ex1_sm.png" alt="Die Ansicht einer Datenquelle auf oberster Ebene mit mehreren verknüpften Tabellen."></td><td style="text-align: center;">&nbsp;</td><td style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/de-de/Img/data_model_physlayer_ex1_sm.png" alt="Diagramm der Beziehungen zwischen den Tabellen „Buch“, „Auszeichnung“ und „Info“ in einem Datenmodell."></td></tr><tr><td class="caption">Die Ansicht einer Datenquelle auf oberster Ebene mit mehreren verknüpften Tabellen. Dies ist die logische Ebene. Logische Tabellen können mit Beziehungen (Nudeln) kombiniert werden. Sie verwenden keine Verknüpfungstypen. Sie agieren wie Container für physische Tabellen.</td><td>&nbsp;</td><td class="caption">Doppelklicken Sie auf eine logische Tabelle, um sie zu öffnen und ihre physischen Tabellen anzuzeigen Physische Tabellen können mit Verknüpfungen oder Vereinigungen kombiniert werden. In diesem Beispiel besteht die logische Tabelle "Book" (Buch) aus drei verknüpften physischen Tabellen ("Book" (Buch), "Award" (Auszeichnung), "Info").</td></tr></tbody></table>

| Logische Ebene |   | Physische Ebene |
| --- | --- | --- |
| Verknüpfungsbereich der Beziehungen auf der Datenquellenseite |   | Verknüpfungsbereich der Verknüpfung/Vereinigung auf der Datenquellenseite |
| Die in diesen Bereich gezogene Tabellen werden als logische Tabellen bezeichnet |   | Die in diesen Bereich gezogene Tabellen werden als physische Tabellen bezeichnet |
| Logische Tabellen können mit anderen logischen Tabellen in Beziehung gesetzt werden |   | Physische Tabellen können mit anderen physischen Tabellen verknüpft oder vereinigt werden |
| Logische Tabellen sind wie Container für physische Tabellen |   | Doppelklicken Sie auf eine logische Tabelle, um ihre physischen Tabellen anzuzeigen |
| Die Detailgenauigkeit befindet sich auf der Zeilenebene der logischen Tabelle |   | Die Detailgenauigkeit befindet sich auf der Zeilenebene der zusammengeführten physischen Tabellen |
| Logische Tabellen bleiben unterschiedlich (normalisiert), nicht in der Datenquelle zusammengeführt |   | Physische Tabellen werden in einer einzelnen, flachen Tabelle zusammengeführt, welche die logische Tabelle definiert |

## Ebenen des Datenmodells

Die oberste Ansichtsebene einer Datenquelle ist die [logische Ebene](#dm_log_phys) des Datenmodells. Sie können sich diese als den Verknüpfungsbereich der Beziehungen vorstellen, da Tabellen hier mit Beziehungen kombiniert werden statt mit Verknüpfungen.

Wenn Sie Daten aus mehreren Tabellen kombinieren, muss jede Tabelle, die Sie in den Verknüpfungsbereich in der logischen Ebene ziehen, eine Beziehung zu einer anderen Tabelle haben. Sie müssen die Verknüpfungstypen für Beziehungen nicht angeben. Während der Analyse wählt Tableau automatisch die geeigneten Verknüpfungstypen anhand der Felder und des Kontexts der Analyse im Arbeitsblatt aus.

Auf der [physischen Ebene](#dm_log_phys) des Datenmodells können Sie Daten mit Verknüpfungen und Vereinigungen kombinieren. Sie können nur Pivots in diesem Verknüpfungsbereich verwenden. Sie können es sich als den Verknüpfungsbereich der Verknüpfung/Vereinigung vorstellen. In früheren Versionen von Tableau war die physische Ebene die einzige Ebene im Datenmodell. Jede logische Tabelle kann eine oder mehrere _physische Tabellen_ enthalten.

> [!TIP]
> 
> **Wichtig:** Sie können weiterhin Datenquellen mit einer einzelnen Tabelle in Tableau erstellen, die Verknüpfungen und Vereinigungen verwenden. Das Verhalten der Analyse von Einzeltabellen in Tableau hat sich nicht geändert. Ihre aktualisierten Arbeitsmappen funktionieren genauso wie vor 2020.2.

**Weitere Informationen**: Weitere Informationen zum Kombinieren von Daten mithilfe von Beziehungen finden Sie auch in diesen Themen und Blogbeiträgen:

- [Unterschiede zwischen Beziehungen und Verknüpfungen](https://help.tableau.com/current/public/desktop/de-de/datasource_relationships_learnmorepage.htm)
- [Verwenden von Beziehungen für die Datenanalyse mit mehreren Tabellen](https://help.tableau.com/current/public/desktop/de-de/datasource_multitable_normalized.htm)
- [Setzen Sie Ihre Daten in Beziehung](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm)
- [Relationships, part 1: Introducing new data modeling in Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relationships, part 2: Tips and tricks](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relationships, part 3: Asking questions across multiple related tables](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Sehen Sie sich auch Video-Podcasts zu Beziehungen von [Action Analytics](https://action-analytics.com/library/) an, z. B. [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/). Klicken Sie in der [Bibliothek](https://action-analytics.com/library/) auf "Video-Podcast", um mehr Inhalte anzuzeigen.

## Grundlegendes zum Datenmodell

Das Datenmodell verfügt über eine logische (semantische) Ebene und eine physische Ebene. Dadurch erhalten Sie mehr Optionen zum Kombinieren von Daten mithilfe von Schemata, die zu Ihrer Analyse passen.

![Ein Datenmodelldiagramm zeigt eine logische Ebene mit zwei durch eine Beziehung verknüpften Tabellen und eine physische Ebene, die veranschaulicht, wie die logischen Tabellen aus physischen Tabellen erstellt werden.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_layers_sm.png)

Jede logische Tabelle enthält physische Tabellen in einer physischen Ebene.

In früheren Versionen von Tableau (vor 2020.2) bestand das Datenmodell in Ihrer Datenquelle aus einer einzigen physischen Ebene, auf der Sie Verknüpfungen und Vereinigungen festlegen konnten. Tabellen, die der physischen Ebene hinzugefügt werden (verknüpft oder vereint), erzeugen eine einzelne, vereinfachte Tabelle (denormalisiert) für die Analyse.

<table style="width: 850px; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 350px;"><col style="width: 20px;"><col style="width: 465px;"></colgroup><thead><tr><th>Datenquelle auf physischer Ebene</th><th>&nbsp;</th><th>Datenquelle auf logischer Ebene</th></tr></thead><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/data_model_physical_layer.png" alt="Diagramm der Verbindungen zwischen vier physischen Tabellen in einem Datenmodell."></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/data_model_logical_physical.png" alt="Ein Datenmodelldiagramm mit einer logischen und einer physischen Ebene."></td></tr></tbody></table>

Tabellen auf der logischen Ebene werden nicht in der Datenquelle zusammengeführt, sie bleiben getrennt (normalisiert) und behalten ihre native Detailgenauigkeit bei.

Logische Tabellen verhalten sich wie Container für zusammengeführte physische Tabellen. Eine logische Tabelle kann eine einzelne, physische Tabelle enthalten. Sie kann aber auch mehrere physische Tabellen enthalten, die durch Verknüpfungen oder Vereinigungen zusammengeführt werden.

### Hinzufügen von Beschreibungen zu logischen Tabellen

Logische Tabellen können Beschreibungen haben, die in ihren Quickinfos angezeigt werden. Diese Quickinfos werden nur auf der Registerkarte „Datenquelle“ angezeigt.

So fügen Sie eine Beschreibung hinzu:

1. Wählen Sie eine Tabelle im Arbeitsbereich aus.
2. Klicken Sie im unteren Bereich auf das Bearbeitungssymbol (Bleistift) neben **Beschreibung**.
3. Geben Sie Ihre Beschreibung im Rich-Text-Editor ein.

**Hinweis**: Nur in der Webdokumenterstellung sind alle Links in einer Beschreibung live und können angeklickt werden, um sie direkt zu öffnen.

![Die Quickinfo einer Tabelle mit einer Beschreibung des Feldes und einer Hervorhebung um den Abschnitt „Beschreibung“ im unteren Bereich](/tableau/current/de-de/public/desktop/de-de/Img/environ_workspace_datasource_tabledescriptions.png)

## Erstellen eines neuen Modells

Wenn Sie der logischen Ebene eine oder mehrere Tabellen hinzufügen, erstellen Sie im Prinzip das Datenmodell für die Datenquelle. Eine Datenquelle kann aus einer einzelnen logischen Tabelle bestehen, oder Sie können mehrere Tabellen in den Arbeitsbereich ziehen, um ein komplexeres Modell zu erstellen.

- Die erste Tabelle, die Sie in den Verknüpfungsbereich ziehen, wird zur Stammtabelle für das Datenmodell in der Datenquelle.
- Nachdem Sie die Stammtabelle herausgezogen haben, können Sie zusätzliche Tabellen in beliebiger Reihenfolge herausziehen. Sie müssen berücksichtigen, welche Tabellen miteinander verknüpft sein sollen, und die übereinstimmenden Feldpaare, die Sie für jede Beziehung definieren.
- Wenn Sie ein Sternschema erstellen, kann es hilfreich sein, zuerst die Faktentabelle herauszuziehen und dann Dimensionstabellen mit dieser Tabelle zu verknüpfen.
- Durch das Löschen einer Tabelle im Verknüpfungsbereich werden automatisch auch die zugehörigen abhängigen Elemente gelöscht. Wenn Sie die Stammtabelle löschen, werden auch alle anderen Tabellen im Modell entfernt.
- Jede Beziehung muss aus mindestens einem übereinstimmenden Feldpaar bestehen. Fügen Sie mehrere Feldpaare hinzu, um eine zusammengesetzte Beziehung zu erstellen. Übereinstimmende Paare müssen denselben Datentyp aufweisen. Das Ändern des Datentyps auf der Datenquellenseite ändert diese Anforderung nicht. Tableau verwendet weiterhin den Datentyp in der zugrunde liegenden Datenbank für Abfragen.
- Beziehungen können auf berechneten Feldern basieren.
- Sie können angeben, wie verwendete Felder in den Beziehungen verglichen werden sollen, indem Sie Operatoren verwenden, wenn Sie die Beziehung definieren.

Weitere Informationen zu Beziehungen finden Sie unter [Erstellen und Definieren von Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm#erstellen-und-definieren-von-beziehungen) in [Setzen Sie Ihre Daten in Beziehung](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm).

### Modell mit mehreren Tabellen

- Um ein Modell mit mehreren Tabellen zu erstellen, ziehen Sie Tabellen auf die logische Ebene des Datenquellenseiten-Verknüpfungsbereichs.  
      
    ![Um ein Modell mit mehreren Tabellen zu erstellen, ziehen Sie Tabellen auf die logische Ebene des Datenquellenseiten-Verknüpfungsbereichs.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multitableanalysis.gif)

Die von Ihnen in die logische Ebene des Datenquellenseiten-Verknüpfungsbereichs gezogenen Tabellen müssen miteinander verknüpft sein. Wenn Sie zusätzliche Tabellen in den Verknüpfungsbereich der logischen Ebene ziehen, versucht Tableau automatisch, die Beziehung anhand bestehender Schlüsselbeschränkungen und übereinstimmender Felder zu erstellen, um die Beziehung zu definieren. Wenn die übereinstimmenden Felder nicht bestimmt werden können, müssen Sie sie auswählen.

Wenn keine Einschränkungen erkannt werden, wird eine **Many-to-many**\-Beziehung erstellt, und die referenzielle Integrität wird auf **Einige Datensätze stimmen überein** festgelegt. Diese Standardeinstellungen sind eine sichere Wahl und bieten die größte Flexibilität für Ihre Datenquelle. Die Standardeinstellungen unterstützen vollständige äußere Verknüpfungen und optimieren Abfragen, indem Tabellendaten aggregiert werden, bevor Verknüpfungen während der Analyse gebildet werden. Alle Spalten- und Zeilendaten aus jeder Tabelle werden für die Analyse verfügbar.  

Sie können weitere Daten in jeder logischen Tabelle hinzufügen, indem Sie auf die Tabelle doppelklicken. Dadurch wird die physische Ebene des Datenquellenseiten-Verknüpfungsbereichs geöffnet. Wenn Sie Verknüpfungen oder Vereinigungen verwenden müssen, können Sie die zu verknüpfenden oder zu vereinigenden Tabellen in die physische Ebene des Verknüpfungsbereichs ziehen. Die physischen Tabellen werden in ihrer logischen Tabelle zusammengeführt.

Führen Sie die unter [Erstellen und Definieren von Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm#erstellen-und-definieren-von-beziehungen) angegebenen Schritte aus, um mehrere Tabellen zu kombinieren.

### Modell mit einer einzelnen Tabelle

- Um ein Modell mit einer einzelnen Tabelle zu erstellen, Ziehen Sie eine Tabelle auf den Canvas der logischen Ebene der Datenquellenseite. Anschließend können Sie die Felder aus dieser Tabelle im Datenbereich für die Analyse verwenden.  
      
    ![Datenmodell mit einer Einzeltabellenanalyse.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_singletableanalysis.gif)

#### Modell mit einer einzelnen Tabelle, das andere Tabellen enthält

Sie können weitere Daten innerhalb der einzelnen logischen Tabelle hinzufügen, indem Sie auf die Tabelle doppelklicken. Dadurch wird die physische Ebene des Datenquellenseiten-Verknüpfungsbereichs geöffnet. Wenn Sie Verknüpfungen oder Vereinigungen verwenden müssen, können Sie die zu verknüpfenden oder zu vereinigenden Tabellen in die physische Ebene des Verknüpfungsbereichs ziehen. Die physischen Tabellen werden in ihrer logischen Tabelle zusammengeführt.

![Datenmodell mit zwei Verknüpfungen.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_singletable_joins.gif)

Dieses Beispiel zeigt die Tabelle "Book" (Buch) im Verknüpfungsbereich für Beziehungen (logische Ebene) der Datenquelle. Wenn Sie auf die logische Tabelle "Book" (Buch) doppelklicken, wird der Verknüpfungsbereich der Verknüpfung/Vereinigung (physische Ebene) geöffnet.

In diesem Beispiel führen die Verknüpfungen die Tabelle "Award" (Auszeichnung) und "Info" mit der Tabelle "Book" (Buch) zusammen. In diesem Fall ist die Verknüpfung zwischen "Book" (Buch) und "Award" (Auszeichnung) eine One-to-many-Beziehung mit der Detailgenauigkeit für "Awards" (Auszeichnungen). Auf diese Weise würden Kennzahlwerte für "Book" (Buch) und "Info" dupliziert werden. Zum Vermeiden von Duplikaten können Sie "Award" (Auszeichnung) und "Info" mit "Book" (Buch) in Beziehung setzen, statt sie innerhalb der logischen Tabelle "Book" (Buch) zu verknüpfen.

## Unterstützte Datenmodellschemas

Die in Tableau (Version 2020.2 und höher) eingeführten Datenmodellierungsfunktionen vereinfachen die Analyse gängiger Datenszenarien mit mehreren Tabellen – einschließlich Stern- und Schneeflockendatenmodellen. Die folgenden Modelltypen werden in Tableau-Datenquellen unterstützt.

### Einzelne Tabelle

Die Analyse einer einzelnen logischen Tabelle, die eine Mischung aus Dimensionen und Kennzahlen enthält, funktioniert wie in Tableau vor 2020.2. Sie können eine logische Tabelle mithilfe einer Kombination aus Verknüpfungen, Vereinigungen, benutzerdefinierten SQL-Elementen usw. erstellen.

![Objekt mit der Bezeichnung „Kunden“ mit drei blauen Balken, die über zwei grünen Balken gestapelt sind.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_schema1.png)

### Stern und Schneeflocke

In Enterprise Data Warehouses ist es üblich, Daten in Stern- oder Schneeflockenschemas zu strukturieren, bei denen Kennzahlen in einer zentralen Faktentabelle enthalten sind und die Dimensionen separat in unabhängigen Dimensionstabellen gespeichert werden. Diese Datenorganisation unterstützt viele häufige Analyseflüsse, einschließlich Roll-up und Drill-down.

![Objekt „Kunden“ mit Linien, die eine Beziehung zu den Objekten der Dimension 1, Dimension 2 und Dimension 3 zeigen.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_schema2.png)

Diese Modelle können direkt in den Datenmodellierungsfunktionen, die in Tableau 2020.2 und höher verfügbar sind, mit Beziehungen dargestellt werden.

Ziehen Sie die Faktentabelle zuerst in das Modell. Verbinden Sie dann die Dimensionstabellen mit der Faktentabelle (in einem Sternschema) oder mit anderen Dimensionstabellen (in einer Schneeflocke).

In der Regel bewegen sich die Beziehungen zwischen der Faktentabelle und den Dimensionstabellen in einem gut modellierten Stern- oder Schneeflockenschema im Verhältnis n:1. Wenn diese Daten in Ihrem Data Warehouse kodiert sind, verwendet Tableau diese automatisch, um die Leistungsoptionen der Beziehung festzulegen. Wenn nicht, können Sie diese Daten selbst festlegen. Weitere Informationen finden Sie unter [Optimieren von Beziehungsabfragen mithilfe von Leistungsoptionen](https://help.tableau.com/current/pro/desktop/de-de/datasource_relationships_perfoptions.htm).

In einem gut modellierten Stern- oder Schneeflockenschema hat jede Zeile in der Faktentabelle einen übereinstimmenden Eintrag in jeder Dimensionstabelle. Wenn dies zutrifft und in Ihren Data Warehouse-Integritätseinschränkungen erfasst wird, verwendet Tableau diese Daten automatisch, um die Einstellung für die referenzielle Integrität in den Leistungsoptionen festzulegen. Wenn einige Faktentabellenzeilen keine übereinstimmende Zeile in einer Dimensionstabelle haben (manchmal auch als "spät ankommende Dimensionen" oder "früh ankommende Fakten" bezeichnet), behält Tableau standardmäßig alle Zeilen bei der Berechnung von Kennzahlen bei, kann jedoch Werte beim Anzeigen von Dimensionskopfzeilen verlieren. Weitere Informationen finden Sie unter [Optimieren von Beziehungsabfragen mithilfe von Leistungsoptionen](https://help.tableau.com/current/pro/desktop/de-de/datasource_relationships_perfoptions.htm).

### Stern und Schneeflocke mit Kennzahlen in mehreren Tabellen

In einigen Stern- oder Schneeflockenschemas sind alle Kennzahlen in der Faktentabelle für Ihre Analyse enthalten. Es kommt jedoch häufig vor, dass zusätzlich interessierende Kennzahlen mit den Dimensionstabellen in Ihrer Analyse zusammenhängen. Auch wenn die Dimensionstabellen keine Kennzahlen enthalten, ist es in der Analyse üblich, Dimensionswerte zu zählen oder anderweitig zu aggregieren. In diesen Fällen ist die Unterscheidung zwischen Faktentabellen und Dimensionstabellen weniger deutlich. Wenn Sie Klarheit beim Betrachten Ihres Datenmodells schaffen möchten, sollten Sie zunächst dem Datenquellen-Verknüpfungsbereich die detaillierteste Tabelle hinzufügen und dann alle anderen Tabellen mit dieser ersten Tabelle verbinden.

![Das Datenmodell veranschaulicht, wie Kunden in drei Dimensionen segmentiert werden.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_schema3.png)

Wenn Sie diese Tabellen in einer einzigen logischen Tabelle verknüpfen würden, würden die Kennzahlen in den Dimensionstabellen repliziert, was zu verzerrten Aggregaten führt, es sei denn, Sie haben Vorsichtsmaßnahmen getroffen, um die Werte mithilfe von LOD-Berechnungen oder COUNT DISTINCT zu duplizieren. Wenn Sie jedoch stattdessen Beziehungen zwischen diesen Tabellen erstellen, aggregiert Tableau Maßnahmen, bevor Verknüpfungen ausgeführt werden, wodurch das Problem unnötiger Duplizierungen vermieden wird. Dies enthebt Sie der Notwendigkeit, die Detailgenauigkeit Ihrer Maßnahmen sorgfältig zu verfolgen.

### Multi-Fakten-Analyse

In Version 2024.2 und höher unterstützen die Datenmodellierungsfunktionen von Tableau die Multi-Fakten-Analyse durch die Verwendung von Multi-Fakten-Beziehungen. Ausführliche Informationen zum Erstellen von Datenmodellen mit Multi-Fakten-Beziehungen finden Sie unter:

- [Über Datenmodelle mit Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm)
- [Wann Sie ein Multi-Fakten-Beziehungsmodell verwenden sollten](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_when_to_use.htm)
- [Erstellen eines Datenmodells für Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_build.htm)

Ein Multi-Fakten-Beziehungsmodell – ein Datenmodell mit mehreren Basistabellen – lässt nicht zugeordnete Tabellen in dem Modell zu, solange in dem Modell auch gemeinsame Tabellen vorhanden sind. Während der Analyse werden auf Grundlage der gemeinsamen Dimensionen (z. B. Auftreten am gleichen Ort oder zur gleichen Zeit) die ansonsten nicht miteinander verknüpften Datentabellen durch Felder einer gemeinsamen Tabelle „zusammengeheftet“. Alle Vorteile der Beziehungen bleiben erhalten, einschließlich der Körnung oder des nativen Detaillierungsgrads jeder Tabelle.

Ähnlich wie bei einem Datenmodell mit einer einzelnen Basistabelle ermittelt Tableau im Hintergrund basierend auf der Struktur der Visualisierung den besten zu verwendenden Verknüpfungstyp. In einem Multi-Fakten-Beziehungsmodell werden die Verknüpfungsoptionen jedoch zur Verarbeitung der unterschiedlichen Beziehungsebenen um Außen- und Kreuzverknüpfungen erweitert. Weitere Informationen finden Sie unter [Über Datenmodelle mit Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm).

**Hinweis**: In den Versionen 2020.2 bis 2024.1 können Stern- und Schneeflockenmodellen nur dann Faktentabellen (mit Kennzahlen) hinzugefügt werden, wenn diese mit einer einzelnen Dimensionstabelle verknüpft sind.

Sie können zum Beispiel zwei oder mehr Faktentabellen zusammenführen, um eine gemeinsame Dimension zu analysieren, beispielsweise wie in Customer 360-ähnlichen Analysen. Diese Faktentabellen können eine andere Detailgenauigkeit als die Dimensionstabelle oder untereinander aufweisen. Sie können auch eine Many-to-many-Beziehung zur Dimensionstabelle aufweisen. In diesen Szenarien stellt Tableau sicher, dass Werte nicht vor der Aggregation repliziert werden.

![Das Datenmodell veranschaulicht, wie Kunden in drei Dimensionen segmentiert werden, und zeigt die Zusammenhänge zwischen Verkäufen und Kampagnen.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_schema5.png)

Wenn Sie keine freigegebene Dimensionstabelle haben, die Ihre Faktentabellen verbindet, können Sie manchmal dynamisch eine solche mit benutzerdefiniertem SQL oder mithilfe von Verknüpfungen oder Vereinigungen oder anderen Dimensionstabellen erstellen.

Zwei Faktentabellen können direkt miteinander in einer gemeinsamen Dimension verbunden werden. Diese Art der Analyse funktioniert am besten, wenn eine der Faktentabellen eine Obermenge der gemeinsamen Dimension enthält.

![Das Datenmodell zeigt die Beziehung zwischen Verkäufen und Kampagnen.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_schema6.png)

In manchen Szenarien ist es vorteilhaft, ein Multi-Fakt-Beziehungsmodell mit mehreren Basistabellen anstelle einer Datenquelle mit einer einzigen Basistabelle zu erstellen:

- **Zirkelbezüge**. Zirkelbezüge werden nicht unterstützt. Wenn Sie eine Datenquelle mit einem Zirkel erstellen möchten, verwenden Sie Multi-Fakten-Beziehungen, und machen Sie die nachgelagerte Tabelle stattdessen zu einer weiteren Basistabelle.
- **Konforme Dimensionen** und **kontextuelle ODER-Beziehungen**. Wenn Sie mehrere Tabellen haben, die über dieselben Beziehungsklauseln (wie etwa Datum und Ort) verknüpft sind, sollten diese Dimensionen herausgenommen und stattdessen in gemeinsame Tabellen umgewandelt werden.
    - Dies ist besonders hilfreich, da bei mehreren Beziehungsklauseln alle wahr sein müssen (logisch ein UND), damit die Tabellen für diese Datensätze verknüpft sind.
    - Wenn Sie stattdessen Datensätze analysieren möchten, von denen nur jeweils einer wahr sein kann (ein kontextbezogenes ODER), wird diese Flexibilität durch die Einrichtung eines Datenmodells ermöglicht, das gemeinsame Dimensionstabellen hat.
- **Äquivalente Verschmelzungen**. Wenn Sie eine Verschmelzung verwenden, aber eine äquivalente Verschmelzung ohne primäre und sekundäre Datenquellen wünschen, erstellen Sie ein Datenmodell, in dem die Datenquellen der Verschmelzung in einer oder mehreren gemeinsamen Tabellen mit ihren Verknüpfungsfeldern kombiniert werden.

## Anforderungen an Beziehungen in einem Datenmodell

- Bei der Verbindung von Tabellen müssen die Felder, die die Beziehungen festlegen, den gleichen Datentyp haben. Das Ändern des Datentyps auf der Datenquellenseite ändert diese Anforderung nicht. Tableau verwendet weiterhin den Datentyp in der zugrunde liegenden Datenbank für Abfragen.
- Sie können keine Beziehungen auf Basis von geografischen Feldern definieren.
- Zirkelbezüge werden im Datenmodell nicht unterstützt.

### Faktoren, die den Nutzen der Verwendung verwandter Tabellen einschränken

- Unreine Daten in Tabellen (d. h. Tabellen, die nicht mit Blick auf ein gut strukturiertes Modell erstellt wurden und eine Mischung aus Kennzahlen und Dimensionen in mehreren Tabellen enthalten) können die Analyse mehrerer Tabellen komplexer machen.
- Die Verwendung von Datenquellenfiltern schränkt die Tableau-Fähigkeit der Aussortierung von Verknüpfungen in den Daten ein. "Aussortierung von Verknüpfungen" ist ein Begriff dafür, wie Tableau Abfragen vereinfacht, indem unnötige Verknüpfungen entfernt werden.
- Tabellen mit vielen nicht übereinstimmenden Werten in den Beziehungen.