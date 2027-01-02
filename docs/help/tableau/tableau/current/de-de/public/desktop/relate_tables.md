---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9558901d3d3589ee80cd67bdd38595951a44823c501cd7682b30d52d4b70b306
title: Setzen Sie Ihre Daten in Beziehung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/relate_tables.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/relate_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f5d3d3ccbab6577eec0478a4d76da2ab1e6eeaa8c25ea21a27e254de70c88e4
description: Relate tables to combine data from multiple tables for analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Setzen Sie Ihre Daten in Beziehung

Beziehungen sind eine dynamische, flexible Möglichkeit, Daten aus mehreren Tabellen zur Analyse zu kombinieren. Eine Beziehung beschreibt, wie zwei Tabellen auf der Basis gemeinsamer Felder zueinander in Beziehung stehen. Sie führt die Tabellen jedoch nicht zusammen. Wenn eine Beziehung zwischen Tabellen erstellt wird, bleiben die Tabellen getrennt, wobei ihre individuelle Detailgenauigkeit und Wertebereiche beibehalten werden.

Stellen Sie sich eine Beziehung als Vertrag zwischen zwei Tabellen vor. Wenn Sie eine Visualisierung mit Feldern aus diesen Tabellen erstellen, bringt Tableau Daten aus diesen Tabellen gemäß diesem Vertrag ein, um eine Abfrage mit den entsprechenden Verknüpfungen zu erstellen.

**Erfahren Sie mehr:** Die Möglichkeit, Daten mithilfe von Beziehungen zu kombinieren, ist ein wichtiges Merkmal der neuen Datenmodellierungsfunktionen von Tableau. Weitere Informationen finden Sie unter [Was sich bei Datenquellen und Analysen geändert hat](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel_whatschanged.htm). Weitere Informationen zur Funktionsweise von Beziehungen finden Sie in diesen Tableau-Blogbeiträgen:

- [Relationships, part 1: Introducing new data modeling in Tableau](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [Relationships, part 2: Tips and tricks](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [Relationships, part 3: Asking questions across multiple related tables](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

**Video ansehen**: Eine Einführung in die Verwendung von Beziehungen in Tableau finden Sie in diesem 5-minütigen Video.

**Hinweis**: Die in diesem Video gezeigte Oberfläche zum Bearbeiten von Beziehungen weicht geringfügig von der aktuellen Version ab, hat aber die gleiche Funktionalität.

[Action Analytics](https://action-analytics.com/library/) bietet auch hilfreiche Video-Podcasts zur Verwendung von Beziehungen in Tableau. Eine Einführung finden Sie unter [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Wählen Sie in der [Bibliothek](https://action-analytics.com/library/) der Action Analytics-Website „Video Podcast“ aus, um andere Podcasts anzuzeigen.

## Was sind Beziehungen?

Beziehungen sind die flexiblen Verbindungslinien, die zwischen den logischen Tabellen Ihrer Datenquelle erstellt werden. Sie werden auch liebevoll als "Nudeln" bezeichnet. In unserer Hilfedokumentation werden sie jedoch in der Regel "Beziehungen" genannt.

Wir empfehlen, Beziehungen als ersten Ansatz für die Kombination Ihrer Daten zu verwenden, da dies die Datenvorbereitung und -analyse einfacher und intuitiver gestaltet. [Verwenden Sie Verknüpfungen nur, wenn Sie unbedingt müssen.](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel_faq.htm#can-i-use-joins-between-logical-tables)

Beziehungen bieten mehrere Vorteile gegenüber der Verwendung von Verknüpfungen für Daten mehrerer Tabellen:

- Sie brauchen keine [Verknüpfungstypen](https://help.tableau.com/current/pro/desktop/de-de/datasource_relationships_learnmorepage.htm#where-did-joins-go) zwischen Tabellen zu konfigurieren. Sie müssen nur die Felder auswählen, um die Beziehung zu definieren.
- Die verbundenen Tabellen bleiben getrennt und unterscheidbar. Sie werden nicht zu einer einzigen Tabelle zusammengeführt.
- Beziehungen verwenden Verknüpfungen, sind jedoch automatisch. Tableau wählt Verknüpfungstypen automatisch basierend auf den in der Visualisierung verwendeten Feldern aus. Während der Analyse passt Tableau Verknüpfungstypen intelligent an und behält die systemeigene Detailgenauigkeit in Ihren Daten bei.
- Tableau verwendet Beziehungen, um korrekte Aggregationen und geeignete Verknüpfungen während der Analyse zu generieren, basierend auf dem aktuellen Kontext der Felder, die in einem Arbeitsblatt verwendet werden.
- Mehrere Tabellen mit unterschiedlicher Detailgenauigkeit werden in einer einzigen Datenquelle unterstützt. Sie können Datenmodelle erstellen, die mehr Tabellen enthalten, und die Anzahl der zum Erstellen einer Visualisierung erforderlichen Datenquellen reduzieren.
- Nicht übereinstimmende Kennzahlen werden nicht gelöscht (kein versehentlicher Datenverlust).
- Durch die Verwendung von Beziehungen wird vermieden, dass Daten doppelt vorhanden sind oder Filterprobleme auftreten, was bei Verknüpfungen manchmal vorkommen kann.
- Tableau generiert Abfragen nur für die Daten, die für die aktuelle Ansicht relevant sind.
- Sie können veröffentlichte Datenquellen verbinden.

Zugehörige Informationen finden Sie unter:

- [Verwenden von Beziehungen für die Datenanalyse mit mehreren Tabellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_multitable_normalized.htm)
- [Unterschiede zwischen Beziehungen und Verknüpfungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_relationships_learnmorepage.htm)
- [Funktionsweise der Analyse in Datenquellen mit mehreren Tabellen, die Beziehungen verwenden](https://help.tableau.com/current/pro/desktop/de-de/datasource_multitable_analysis_overview.htm)
- [Keine Angst vor Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_dont_be_scared.htm)

## Anforderungen an Beziehungen

- Bei der Verbindung von Tabellen müssen die Felder, die die Beziehungen festlegen, den gleichen Datentyp haben.
- Sie können keine Beziehungen auf Basis von geografischen Feldern definieren.
- Zirkelbezüge werden im Datenmodell nicht unterstützt.

Faktoren, die den Nutzen der Verwendung verwandter Tabellen einschränken:

- Unreine Daten in Tabellen (d. h. Tabellen, die nicht mit Blick auf ein gut strukturiertes Modell erstellt wurden und eine Mischung aus Kennzahlen und Dimensionen in mehreren Tabellen enthalten) können die Analyse mehrerer Tabellen komplexer machen.
- Die Verwendung von Datenquellenfiltern schränkt die Fähigkeit von Tableau ein, Verknüpfungen in den Daten auszusortieren. "Aussortierung von Verknüpfungen" ist ein Begriff dafür, wie Tableau Abfragen vereinfacht, indem unnötige Verknüpfungen entfernt werden.
- Tabellen mit vielen nicht übereinstimmenden Werten in den Beziehungen.
- In Tableau Version 2024.2 und höher können Sie gemeinsame Dimensionen modellieren und mehrere Basistabellen mithilfe von Multi-Fakten-Beziehungen verwenden. Weitere Informationen finden Sie unter [Informationen zu Datenmodellen mit Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm), [Wann Sie ein Multi-Fakten-Beziehungsmodell verwenden sollten](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_when_to_use.htm) und [Erstellen eines Datenmodells für Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_build.htm).

### Daten, die nicht verbunden werden können

Die meisten relationalen Verbindungstypen werden vollständig unterstützt. Cubes, SAP HANA (mit OLAP-Attribut), JSON und Google Analytics sind in Tableau 2020.2 auf eine einzelne logische Tabelle beschränkt. Gespeicherte Prozeduren können nur innerhalb einer einzelnen logischen Tabelle verwendet werden.

Wird nicht unterstützt

- Cube-Datenbanken unterstützen die neue logische Ebene nicht. Die Verbindung mit Cube bietet die gleiche Erfahrung wie vor 2020.2.
- Gespeicherte Prozeduren: Verbindungen, Beziehungen oder Verknüpfungen werden nicht unterstützt. Sie werden in einer einzelnen logischen Tabelle dargestellt und erlauben nicht das Öffnen des Verknüpfungsbereichs "Verknüpfen/Vereinigung" (physische Ebene).
- Splunk: unterstützt keine Linksverknüpfungen (und verbindet daher nur logische Tabellen).
- JSON: unterstützt keine Verbindungen, benutzerdefinierten SQL-Elemente oder Beziehungen (nur Vereinigungen).
- Datenquellen, die keine LOD-Berechnungen unterstützen. Weitere Informationen finden Sie unter [Datenquellenbeschränkungen für Detailgenauigkeitsausdrücke](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_lod_constraints.htm).

Eingeschränkte Unterstützung

- Salesforce- und WDC-Standardverbindungen: Diese werden als verknüpfte Tabellen in einer logischen Tabelle dargestellt. Das Hinzufügen dieser Verbindungen wird derzeit nur für Datenquellen mit einer einzigen logische Tabelle unterstützt. Standardverbindungen können nicht mit einer vorhandenen Tabelle verknüpft werden.
- SAP HANA: unterstützt derzeit keine verbundenen logischen Tabellen, wenn für die Verbindung das OLAP-Attribut festgelegt ist.

**Geringfügige Einschränkungen**

- Virtuelle Verbindungen unterstützen Beziehungen, können aber nicht immer automatisch vorschlagen, zu welchen Feldern eine Beziehung hergestellt werden soll. Möglicherweise müssen Sie Beziehungen manuell konfigurieren, wenn Sie virtuelle Verbindungen verwenden.

## Erstellen und Definieren von Beziehungen

Nachdem Sie bei einem Modell mit einer einzigen Basistabelle die erste Tabelle in den Arbeitsbereich auf oberster Ebene der Datenquelle gezogen haben, muss jede neue Tabelle, die Sie in den Arbeitsbereich ziehen, mit einer vorhandenen Tabelle verknüpft sein. Beim Erstellen von Beziehungen zwischen Tabellen auf der logischen Ebene erstellen Sie das Datenmodell für die Datenquelle.

In Version 2024.2 und höher: Bei Modellen mit mehreren Basistabellen muss jede neue Tabelle, die Sie zum Modell hinzufügen, mit mindestens einem Basistabellenbaum verknüpft sein. Weitere Informationen finden Sie unter [Erstellen eines Datenmodells für Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_build.htm).

### Erstellen einer Beziehung

Sie erstellen Beziehungen auf der logische Ebene der Datenquelle. Dies ist die Standardansicht des Verknüpfungsbereichs, die auf der Datenquellenseite angezeigt wird.

Die Schritte in diesem Thema befassen sich speziell mit der Einrichtung von Beziehungen für ein Modell mit einer einzigen Basistabelle.

Ab Version 2024.2 können Sie ein Modell mit einer oder mehreren Basistabellen erstellen. Informationen zum Erstellen von Multi-Fakten-Beziehungen mit mehreren Basistabellen finden Sie unter [Erstellen eines Datenmodells für Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_build.htm).

1. Ziehen Sie eine Tabelle auf den Canvas.
    - Für ein Modell mit einer Basistabelle: Die erste Tabelle, die Sie zum Arbeitsbereich hinzufügen, wird zur Basistabelle. Alle anderen Tabellen, die Sie hinzufügen, werden mit dieser Tabelle verknüpft.
    - Für ein Modell mit mehreren Basistabellen: Sie müssen entscheiden, welche Tabellen Basistabellen sind. Um eine weitere Basistabelle zu erstellen, ziehen Sie eine Tabelle aus dem linken Bereich in den Ablagebereich Neue Basistabelle. Weitere Informationen finden Sie unter [Erstellen eines Datenmodells für Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_build.htm).
2. Ziehen Sie eine weitere Tabelle in den Verknüpfungsbereich. Wenn die „Nudel“ zwischen den zwei Tabellen angezeigt wird, legen Sie diese Tabelle ab.
    
    Die Beziehungseinstellungen werden unterhalb der Arbeitsfläche im Bereich „Tabellendetails“ geöffnet. Zum Definieren der Beziehung versucht Tableau automatisch, die Beziehung basierend auf bestehenden Schlüsselbeschränkungen und übereinstimmenden Feldern zu erstellen. Wenn die übereinstimmenden Felder nicht ermittelt werden können oder mehrere Felder in den Tabellen übereinstimmen, müssen Sie die Beziehung manuell definieren.
    
    **So ändern Sie die Felder**: Wählen Sie ein Feldpaar aus und klicken Sie dann in die Liste der Felder unten, um ein neues Paar übereinstimmender Felder festzulegen.
    
    **So fügen Sie mehrere Feldpaare hinzu**: Nachdem Sie das erste Paar ausgewählt haben, klicken Sie auf **Schließen**. Wählen Sie dann **Weitere Felder hinzufügen**.
    
    Wenn keine Einschränkungen erkannt werden, wird eine **Many-to-many**\-Beziehung erstellt, und die referenzielle Integrität wird auf **Einige Datensätze stimmen überein** festgelegt. Diese Standardeinstellungen sind eine sichere Wahl und bieten die größte Flexibilität für Ihre Datenquelle. Die Standardeinstellungen unterstützen vollständige äußere Verknüpfungen und optimieren Abfragen, indem Tabellendaten aggregiert werden, bevor Verknüpfungen während der Analyse gebildet werden. Alle Spalten- und Zeilendaten aus jeder Tabelle werden für die Analyse verfügbar.
    
    In vielen analytischen Szenarien erhalten Sie mit den Standardeinstellungen für eine Beziehung alle Daten, die Sie für die Analyse benötigen. Die Verwendung einer n:n-Beziehung funktioniert selbst dann, wenn es sich bei Ihren Daten tatsächlich um n:1 oder um 1:1 handelt. Wenn Sie die besondere Kardinalität und referenzielle Integrität Ihrer Daten kennen, können Sie die Einstellungen für die [Leistungsoptionen](https://help.tableau.com/current/public/desktop/de-de/datasource_relationships_perfoptions.htm) anpassen, um Ihre Daten genauer zu beschreiben und um zu optimieren, wie Tableau die Datenbank abfragt.
3. Fügen Sie bei Bedarf unter Berücksichtigung derselben Schritte weitere Tabellen hinzu.
    
    ![Prozess des Ziehens von Tabellen auf die Arbeitsfläche ](/tableau/current/de-de/public/desktop/de-de/Img/data_model_createrelationship.gif)
4. (Optional) Verwenden Sie die Schaltfläche **Veröffentlichte Datenquelle hinzufügen (Add Published Data Source)**, um weitere veröffentlichte Datenquellen für die Verknüpfung hinzuzufügen. Verfügbar ab Tableau 2026.2.

Nachdem Sie Ihre verbundene Datenquelle für mehrere Tabellen erstellt haben, können Sie diese Daten untersuchen. Weitere Informationen finden Sie unter [Funktionsweise der Analyse bei Datenquellen, die Beziehungen verwenden](https://help.tableau.com/current/public/desktop/de-de/datasource_multitable_analysis_overview.htm) und [Fehlerbehebung bei der Analyse mehrerer Tabellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_multitable_analysis_overview.htm#troubleshooting-multitable-analysis).

**Hinweis**: Der Salesforce-Connector unterstützt keine Ungleichheitsoperatoren.

### Hinzufügen von zugehörigen Tabellen

Sobald Sie eine Tabelle im Arbeitsfläche platziert haben, können Sie mit der rechten Maustaste auf diese Tabelle klicken, um deren Menü einzublenden. Wenn Tableau in der Lage ist, zugehörige Tabellen anhand der Fremdschlüssel in Ihrer Datenbank zu erkennen, stehen Ihnen zwei Optionen zur Verfügung:

- **Direkt zugehörige Tabellen suchen und hinzufügen (#)**: Bei dieser Option werden nur Tabellen hinzugefügt, die eine Beziehung zu der aktuellen Tabelle haben.
- **Alle zugehörigen Tabellen suchen und hinzufügen**: Bei dieser Option werden Tabellen hinzugefügt, die eine Beziehung zu der aktuellen Tabelle haben, und alle weiteren nachgelagerten Tabellen, zu denen ebenfalls eine Beziehung besteht.

Wenn diese Optionen nicht angezeigt werden, kann Tableau die Beziehungen nicht automatisch erkennen – Sie müssen Ihre Tabellen dann manuell hinzufügen.

Die automatisch erstellten Beziehungen können wie manuelle Beziehungen bearbeitet und geändert werden.

### Verschieben einer Tabelle zum Erstellen einer anderen Beziehung

Um eine Tabelle zu verschieben, ziehen Sie sie neben eine andere Tabelle. Oder bewegen Sie den Mauszeiger über eine Tabelle, klicken Sie auf den Pfeil, und wählen Sie dann **Verschieben** aus.

![Vorgang, bei dem eine Tabelle zur Arbeitsfläche hinzugefügt und verschoben wird, um eine Beziehung zu einer anderen Tabelle herzustellen](/tableau/current/de-de/public/desktop/de-de/Img/data_model_moverelationship.gif)

**Tipp**: Ziehen Sie eine Tabelle über die Oberfläche einer anderen Tabelle, um diese zu ersetzen.

### Ändern der Stamm- oder Basistabelle des Datenmodells

Sie können die Stammtabelle oder Basistabelle gegen eine andere nachgelagerte Tabelle austauschen. Klicken Sie mit der rechten Maustaste auf eine andere logische Tabelle im Datenmodell und wählen Sie dann Mit Stammtabelle tauschen oder Mit Basistabelle (Tabellenname) tauschen aus, um die Änderung vorzunehmen.

### Entfernen einer Tabelle aus einer Beziehung

Bewegen Sie zum Entfernen einer Tabelle den Mauszeiger auf eine Tabelle, klicken Sie auf den Pfeil, und wählen Sie dann **Entfernen** aus.

![Vorgang zum Entfernen einer Tabelle aus der Arbeitsfläche](/tableau/current/de-de/public/desktop/de-de/Img/data_model_removerelationship.gif)

Durch das Löschen einer Tabelle im Verknüpfungsbereich werden automatisch auch die zugehörigen abhängigen Elemente gelöscht.

### Anzeigen einer Beziehung

Zeigen Sie mit der Maus auf die Beziehungslinie (Nudel), um die übereinstimmenden Felder anzuzeigen, die sie definieren. Sie können auch mit der Maus auf jede logische Tabelle zeigen, um zu sehen, was sie enthält.  
  
![Bewegen Sie den Mauszeiger über eine Tabelle, um zu zeigen, wie Tabellen zueinander in Beziehung stehen](/tableau/current/de-de/public/desktop/de-de/Img/data_model_tooltips.gif)  

### Bearbeiten einer Beziehung

Klicken Sie auf eine Beziehungslinie, um die Beziehungseinstellungen im Bereich „Tabellendetails“ zu öffnen. Sie können die zum Definieren der Beziehung verwendeten Felder hinzufügen, ändern oder entfernen. Fügen Sie zusätzliche Feldpaare hinzu, um eine zusammengesetzte Beziehung zu erstellen.

- So fügen Sie mehrere Feldpaare hinzu: Nachdem Sie das erste Paar ausgewählt haben, klicken Sie auf **Schließen**. Wählen Sie dann **Weitere Felder hinzufügen**.  
      
    ![Prozess des Bearbeitens der Standardbeziehung zu einer anderen](/tableau/current/de-de/public/desktop/de-de/Img/data_model_editfields.gif)

### Tipps zum Erstellen von Beziehungen

- Die erste Tabelle, die Sie in den Verknüpfungsbereich ziehen, wird zur Stamm- oder Basistabelle für das Datenmodell in der Datenquelle. Nachdem Sie die Basistabelle herausgezogen haben, können Sie zusätzliche Tabellen in beliebiger Reihenfolge herausziehen. Sie müssen berücksichtigen, welche Tabellen miteinander verknüpft sein sollen, und die übereinstimmenden Feldpaare, die Sie für jede Beziehung definieren.
- Bevor Sie mit dem Erstellen von Beziehungen beginnen, kann das Anzeigen der Daten aus der Datenquelle vor oder während der Analyse nützlich sein, um Ihnen einen Eindruck vom Umfang jeder Tabelle zu geben. Weitere Informationen finden Sie unter [Anzeigen von zugrunde liegenden Daten](https://help.tableau.com/current/public/desktop/de-de/inspectdata_viewdata.htm). Sie können auch "Daten anzeigen" verwenden, um die zugrunde liegenden Daten einer Tabelle anzuzeigen, wenn eine Beziehung ungültig ist.
- Wenn Sie mit Daten in einem Sternschema arbeiten, kann es hilfreich sein, Multi-Fakten-Beziehungen zu verwenden. Weitere Informationen finden Sie unter [Über Datenmodelle mit Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm).
- Jede Beziehung muss aus mindestens einem übereinstimmenden Feldpaar bestehen. Fügen Sie mehrere Feldpaare hinzu, um eine zusammengesetzte Beziehung zu erstellen. Übereinstimmende Paare müssen in der zugrunde liegenden Datenbank denselben Datentyp aufweisen. Das Ändern des Datentyps auf der Datenquellenseite ändert diese Anforderung nicht. Tableau verwendet für Abfragen weiterhin den Datentyp der zugrunde liegenden Datenbank.
- Beziehungen können auf berechneten Feldern basieren. Sie können auch angeben, wie Felder verglichen werden sollen, indem Sie Operatoren verwenden, wenn Sie die Beziehung definieren.
- Durch das Löschen einer Tabelle im Verknüpfungsbereich werden automatisch auch die zugehörigen abhängigen Elemente gelöscht.
- Sie können die Stammtabelle (Version 2020.2 bis 2024.1) oder eine Basistabelle (Version 2024.2 und höher) gegen eine andere Downstreamtabelle austauschen. Klicken Sie mit der rechten Maustaste auf eine andere logische Tabelle im Datenmodell und wählen Sie dann Mit Stammtabelle tauschen oder Mit Basistabelle (Tabellenname) tauschen aus, um die Änderung vorzunehmen.

## Überprüfen von Beziehungen in Ihrer Datenquelle

Sie haben mehrere Analysemöglichkeiten zum Überprüfen ihres Datenmodells. Beim Erstellen des Modells für die Datenquelle wird empfohlen, zum Blatt zu wechseln, die Datenquelle auszuwählen und dann eine Visualisierung zu erstellen, um Datensatzmengen, nicht übereinstimmende Werte, NULL-Werte oder wiederholte Kennzahlwerte zu untersuchen. Versuchen Sie, mit Feldern in verschiedenen Tabellen zu arbeiten, um sicherzustellen, dass alles so aussieht, wie Sie es erwarten.

Worauf Sie achten sollten:

- Verwenden Ihre Beziehungen im Datenmodell die richtigen übereinstimmenden Felder für ihre Tabellen?
- Was sind die Ergebnisse des Ziehens verschiedener Dimensionen und Kennzahlen in die Ansicht?
- Sehen Sie die erwartete Anzahl von Zeilen?
- Würden zusammengesetzte Beziehungen die Beziehung genauer machen?
- Wenn Sie eine der [Einstellungen für die Leistungsoptionen](https://help.tableau.com/current/public/desktop/de-de/datasource_relationships_perfoptions.htm) von den Standardeinstellungen geändert haben, werden dann in der Visualisierung die erwarteten Werte angezeigt? Wenn nicht, überprüfen Sie die Einstellungen oder setzen Sie sie auf die Standardeinstellungen zurück.

Optionen zum Überprüfen von Beziehungen und des Datenmodells:

- Jede Tabelle enthält eine Zählung ihrer Datensätze als Feld mit dem Namen _TableName(Count)_ auf der Detailebene für diese Tabelle. Um die Zählung für eine Tabelle anzuzeigen, ziehen Sie das Feld "Zählung" in die Ansicht. Um die Zählung für alle Tabellen anzuzeigen, wählen Sie das Zählfeld für jede Tabelle im Datenbereich und dann die Texttabelle in „Zeig es mir!“ aus.
- Wählen Sie im Datenbereich **Daten anzeigen** aus, um die Anzahl der Zeilen und Daten pro Tabelle anzuzeigen. Bevor Sie mit dem Erstellen von Beziehungen beginnen, kann das Anzeigen der Daten aus der Datenquelle vor oder während der Analyse nützlich sein, um Ihnen einen Eindruck vom Umfang jeder Tabelle zu geben. Weitere Informationen finden Sie unter [Anzeigen von zugrunde liegenden Daten](https://help.tableau.com/current/pro/desktop/de-de/inspectdata_viewdata.htm).
- Ziehen Sie Dimensionen auf Zeilen, um die Anzahl der Zeilen in der Statusleiste anzuzeigen. Um nicht übereinstimmende Werte anzuzeigen, wählen Sie das Menü **Analyse** und dann Tabellenlayout > Leere Zeilen einblenden oder Leere Spalten einblenden aus. Sie können auch verschiedene Kennzahlen in die Ansicht ziehen, z. B. _<IhreTabelle>(Zählung)_ aus einer der Tabellen, die in Ihrer Visualisierung dargestellt werden. Dadurch wird sichergestellt, dass alle Werte der Dimensionen aus dieser Tabelle angezeigt werden.

**Tipp:** Wenn Sie die für die Beziehungen generierten Abfragen sehen möchten, können Sie die Leistungsaufzeichnung von Tableau Desktop verwenden.

1. Wählen Sie das Hilfemenü und dann **Einstellungen und Leistung** > **Leistungsaufzeichnung starten** aus.
2. Ziehen Sie Felder in die Ansicht, um Ihre Visualisierung zu erstellen.
3. Wählen Sie das Hilfemenü und dann **Einstellungen und Leistung** > **Leistungsaufzeichnung beenden** aus.
4. Wählen Sie im Leistungszusammenfassungs-Dashboard unter den nach Zeit sortierten Ereignissen die Leiste „Executing Query“ (Abfrage wird ausgeführt) aus und sehen Sie sich die darunter stehende Abfrage an.

Eine weitere fortgeschrittenere Option besteht darin, [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer) auf GitHub zu verwenden. Mit `end-protocol.query` können Sie nach einem bestimmten Keyword filtern. Weitere Informationen finden Sie auf der [Tableau Log Viewer-Wiki-Seite](https://github.com/tableau/tableau-log-viewer/wiki) auf GitHub.

### Visualisierungen nur mit Dimensionen

Wenn Sie eine Datenquelle mit mehreren verbundenen Tabellen verwenden: Wenn Sie eine Visualisierung erstellen, die nur Dimensionen verwendet, benutzt Tableau innere Verknüpfungen und es wird nicht die vollständige nicht übereinstimmende Domäne angezeigt.

Um partielle Kombinationen von Dimensionswerten anzuzeigen, haben Sie folgende Möglichkeiten:

- Verwenden Sie "Leere Zeilen/Spalten anzeigen", um alle möglichen Zeilen anzuzeigen. Wählen Sie das Menü **Analyse** und dann Tabellenlayout > Leere Zeilen einblenden oder Leere Spalten einblenden aus.
- Fügen Sie der Ansicht eine Kennzahl hinzu, z. B. _<IhreTabelle>(Zählung)_ aus einer der Tabellen, die in Ihrer Visualisierung dargestellt werden. Dadurch wird sichergestellt, dass alle Werte der Dimensionen aus dieser Tabelle angezeigt werden.

Weitere Informationen finden Sie unter [Analyse in Datenquellen mit mehreren Tabellen im Vergleich zu Einzeltabellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_multitable_analysis_overview.htm) und [Fehlerbehebung bei der Analyse mehrerer Tabellen](https://help.tableau.com/current/pro/desktop/de-de/datasource_multitable_analysis_overview.htm#troubleshooting-multitable-analysis).

## Beziehungen (logische Tabellen) im Vergleich zu Verknüpfungen (physische Tabellen)

Obwohl sie sich ähneln, verhalten sich Verknüpfungen und Beziehungen in Tableau unterschiedlich und sind [auf verschiedenen Ebenen des Datenmodells definiert](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel.htm). Sie erstellen Beziehungen zwischen logischen Tabellen auf der obersten Ebene, also auf der logischen Ebene der Datenquelle. Sie erstellen Verknüpfungen zwischen physischen Tabellen auf der physischen Ebene der Datenquelle.

Verknüpfungen fügen Daten aus zwei Tabellen in einer einzelnen Tabelle zusammen, bevor die Analyse beginnt. Durch das Zusammenführen der Tabellen können die Daten aus einer oder aus beiden Tabellen dupliziert oder gefiltert werden. Es kann auch dazu führen, dass Ihren Daten NULL-Zeilen hinzugefügt werden, wenn Sie eine linke, rechte oder vollständige äußere Verknüpfung verwenden. Bei der Analyse von verknüpften Daten müssen Sie sicherstellen, dass Sie richtig mit den Auswirkungen der Verknüpfung auf Ihre Daten umgehen.

**Hinweis**: Wenn eine Duplizierung oder die Filterwirkung einer Verknüpfung erwünscht ist, verwenden Sie Verknüpfungen zum Zusammenführen von Tabellen anstelle von Beziehungen. Doppelklicken Sie auf eine logische Tabelle, um die physische Ebene zu öffnen und verknüpfte Tabellen hinzuzufügen.

Eine Beziehung beschreibt, wie zwei unabhängige Tabellen miteinander in Beziehung stehen. Sie führt die Tabellen jedoch nicht zusammen. Dadurch werden einerseits Probleme bei der Datenduplizierung und -filterung vermieden, die in einer Verknüpfung auftreten können, und andererseits kann dies die Arbeit mit Ihren Daten erleichtern.

| Beziehungen | Verknüpfungen |
| --- | --- |
| Definiert zwischen logischen Tabellen im Verknüpfungsbereich der Beziehungen (logische Ebene) | Definiert zwischen physischen Tabellen im Verknüpfungsbereich der Verknüpfung/Vereinigung (physische Ebene) |
| Definition eines Verknüpfungstyps nicht erforderlich | Erforderliche Verknüpfungsplanungen und Verknüpfungstypen |
| verhalten sich wie Container für Tabellen, die verknüpft oder vereinigt sind | werden in ihrer logischen Tabelle zusammengeführt |
| Es werden nur Daten abgefragt, die für eine Visualisierung relevant sind. Die Einstellungen für Kardinalität und referenzielle Integrität können angepasst werden, um Abfragen zu optimieren. | Ausführung als Teil jeder Abfrage |
| Die Detailgenauigkeit befindet sich auf dem Aggregat für die Visualisierung | Die Detailgenauigkeit befindet sich auf Zeilenebene für die einzelne Tabelle |
| Verknüpfungstypen werden von Tableau automatisch auf Basis des Analysekontexts gebildet. Tableau bestimmt die erforderlichen Verknüpfungen basierend auf den Kennzahlen und Dimensionen in der Visualisierung. | Verknüpfungstypen sind statisch und in der Datenquelle fixiert, unabhängig vom analytischen Kontext. Verknüpfungen und Vereinigungen werden vor der Analyse festgelegt und ändern sich nicht. |
| Zeilen werden nicht dupliziert | Zusammengeführte Tabellendaten können zur Duplizierung führen |
| Nicht übereinstimmende Datensätze sind in den Aggregaten enthalten, es sei denn, sie werden ausdrücklich ausgeschlossen. | Nicht übereinstimmende Datensätze werden aus den zusammengeführten Daten ausgelassen |
| Erstellen unabhängiger Domänen auf mehreren Detailebenen | Unterstützung von Szenarien, die eine einzige Datentabelle erfordern, z. B. Extraktfilter und Aggregierung |

## Beziehungen versus Verschmelzungen

Obwohl sowohl Beziehungen als auch Verschmelzungen Analysen auf unterschiedlichen Detailebenen unterstützen, weisen sie deutliche Unterschiede auf. Ein Grund, warum Sie Verschmelzungen vor Beziehungen verwenden sollten, ist das Kombinieren veröffentlichter Datenquellen für Ihre Analyse.

| Beziehungen | Verschmelzungen |
| --- | --- |
| Definiert in der Datenquelle | Definiert im Arbeitsblatt zwischen einer primären und einer sekundären Datenquelle |
| Kann veröffentlicht werden | Kann nicht veröffentlicht werden |
| Alle Tabellen sind semantisch gleich | Abhängig von der Auswahl der primären und sekundären Datenquellen und der Struktur dieser Datenquellen. |
| Unterstützung vollständiger äußerer Verknüpfungen | Nur Unterstützung von Linksverknüpfungen |
| Lokal berechnet | Als Teil der SQL-Abfrage berechnet |
| Verbundene Felder werden fixiert | Verbundene Felder variieren nach Blatt (kann blattweise angepasst werden) |

## Merkmale unterschiedlicher Optionen zum Kombinieren von Daten: Beziehungen, Verknüpfungen und Verschmelzungen

Es gibt viele Möglichkeiten, Datentabellen zu kombinieren, wobei jede ihre eigenen bevorzugten Szenarien und Nuancen hat.

<table style="margin-left: 0;margin-right: auto;"><colgroup><col style="width: 50px;"><col style="width: 200px;"></colgroup><tbody class="table--stripes"><tr><td><b>Verbinden</b></td><td><p>Verwendung bei der Kombination von Daten aus verschiedenen Detailebenen.</p><ul><li>Erfordert das Abgleichen von Feldern zwischen zwei logischen Tabellen. Mehrere übereinstimmende Feldpaare können die Beziehung definieren.</li><li>Verwendet automatisch korrekte Aggregationen und kontextbezogene Verknüpfungen basierend darauf, wie Felder in der Visualisierung verbunden und verwendet werden.</li><li>Unterstützt Many-to-many- und äußere Verknüpfungen.</li><li>Beziehungen sind für die gesamte Arbeitsmappe konsistent und können veröffentlicht werden.</li><li>Können zur Kombination von veröffentlichten Datenquellen verwendet werden.</li><li>Beziehungen können nicht auf Basis von geografischen Feldern definiert werden.</li><li>Die Verwendung von Datenquellenfiltern schränkt die Vorteile der Aussortierung von Beziehungen ein.</li></ul></td></tr><tr><td><b>Verknüpfen</b></td><td><p>Wird verwendet, wenn Sie weitere Datenspalten in derselben Zeilenstruktur hinzufügen möchten.</p><ul><li>Erfordert gemeinsame Felder zwischen zwei physischen Tabellen.</li><li>Erfordert das Einrichten einer Verknüpfungsbedingung und eines Verknüpfungstyps.</li><li>Verknüpfte physische Tabellen werden in einer einzelnen logischen Tabelle mit einer festen Kombination von Daten zusammengeführt.</li><li>Dies kann zu Datenverlusten führen, wenn Felder oder Werte nicht in allen Tabellen (abhängig von den verwendeten Verknüpfungstypen) vorhanden sind.</li><li>Es kann zu einer Duplizierung von Daten führen, wenn sich Felder auf unterschiedlichen Detailebenen befinden.</li><li>Es können Datenquellenfilter verwendet werden.</li></ul></td></tr><tr><td><b>Vereinigung</b></td><td><p>Wird verwendet, wenn Sie weitere Datenzeilen mit derselben Spaltenstruktur hinzufügen möchten.</p><ul><li>Basiert auf übereinstimmenden Spalten zwischen zwei Tabellen.</li><li>Die vereinigten physischen Tabellen werden in einer einzelnen logischen Tabelle mit einer festen Datenkombination zusammengeführt.</li></ul></td></tr><tr><td><b>Verschmelzen</b></td><td><p>Verwendung bei der Kombination von Daten aus verschiedenen Detailebenen.</p><ul><li>Kann verwendet werden, um veröffentlichte Datenquellen zu kombinieren, kann aber nicht veröffentlicht werden.</li><li>Kann zwischen einer verbundenen Datenquelle und einer Cube-Datenquelle verwendet werden.</li><li>Datenquellen können blattweise verschmolzen werden.</li><li>Sind immer effektive Linksverknüpfungen (Daten aus sekundären Datenquellen könne dabei verloren gehen).</li></ul></td></tr></tbody></table>

## Andere Artikel in diesem Abschnitt