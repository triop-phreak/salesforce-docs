---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: acd85f37d3b3a002e77a8d7f71620bc3e40c5065162470ca64447eeab2143dd4
title: Funktionsweise der Analyse bei Datenquellen, die Beziehungen verwenden
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/datasource_multitable_analysis_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/datasource_multitable_analysis_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6974515768187ee01ba8ac8c7df6cb545eb33e53175a0b773b49cc541f970bb5
description: Understand how analysis works in data sources that use relationships across multiple tables.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Funktionsweise der Analyse bei Datenquellen, die Beziehungen verwenden

Die Verwendung einer Datenquelle mit mehreren verknüpften Tabellen wirkt sich auf die Funktionsweise der Analyse in Tableau aus. Da mehrere verwandte Tabellen über unabhängige Wertebereiche verfügen und ihre systemeigene Detailgenauigkeit beibehalten, gilt beim Ziehen von Feldern in die Ansicht Folgendes:

- Die Daten werden mit der ursprünglichen Detailgenauigkeit abgefragt.
- Es werden nur Daten abgefragt, die für eine Visualisierung relevant sind.
- Die Beziehungen zwischen den Tabellen wirken sich auf die Ergebnisse der Abfrage aus. Der Ablauf zur Erstellung einer Visualisierung kann variieren, je nachdem, wie Tabellen in dem Datenmodell miteinander zusammenhängen oder ob sie nicht direkt miteinander zusammenhängen.

Eine Übersicht über Verbesserungen bei den Datenquellen und eine Einführung in die Verwendung von Beziehungen finden Sie in diesem 5-minütigen Video.

**Hinweis**: Die in diesem Video und in diesem Thema gezeigte Oberfläche zum Bearbeiten von Beziehungen weicht geringfügig von der aktuellen Version ab, hat aber die gleiche Funktionalität.

Weitere Informationen zur Funktionsweise von Beziehungen finden Sie in [Keine Angst vor Beziehungen](https://help.tableau.com/current/public/desktop/de-de/datasource_dont_be_scared.htm) und diesen Tableau-Blogbeiträgen:

- [Relationships, Part 1: Introducing New Data Modeling in Tableau](https://www.tableau.com/de-de/blog/relationships-tableau-data-model)
- [Relationships, Part 2: Tips and Tricks](https://www.tableau.com/de-de/blog/relationships-part-2-tips-and-tricks)
- [Relationships, Part 3: Asking Questions Across Multiple Related Tables](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

Sehen Sie sich auch Video-Podcasts zu Beziehungen von [Action Analytics](https://action-analytics.com/library/) an, z. B. [Why did Tableau Invent Relationships?](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/) Klicken Sie in der [Bibliothek](https://action-analytics.com/library/) auf "Video-Podcast", um mehr Inhalte anzuzeigen.

In Tableau Version 2024.2 und höher unterstützt das Tableau-Datenmodell Multi-Fakten-Analysen und gemeinsame Dimensionen durch Multi-Fakten-Beziehungen. Weitere Informationen finden Sie unter [Informationen zu Datenmodellen mit Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm), [Wann Sie ein Multi-Fakten-Beziehungsmodell verwenden sollten](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_when_to_use.htm) und [Erstellen eines Datenmodells für Multi-Fakten-Beziehungen](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_build.htm).

**Hinweis:** Sie können weiterhin Datenquellen mit einer Tabelle in Tableau erstellen. Sie können eine logische Tabelle mithilfe einer Kombination aus Verknüpfungen, Vereinigungen, benutzerdefinierten SQL-Elementen usw. erstellen. Das Verhalten der Analyse von Einzeltabellen in Tableau hat sich nicht geändert. Die Analyse einer einzelnen logischen Tabelle, die eine Mischung aus Dimensionen und Kennzahlen enthält, funktioniert wie in Tableau vor 2020.2.

## Überlegungen zur Analyse

### Überprüfen von Beziehungen

Sie haben mehrere Analysemöglichkeiten zum Überprüfen ihres Datenmodells. Beim Erstellen des Modells für die Datenquelle empfiehlt es sich, zu einem Blatt zu wechseln, die Datenquelle auszuwählen und dann eine Visualisierung zu erstellen, um die Menge an Datensätzen, erwartete Daten, nicht übereinstimmende Werte, Nullen oder wiederholte Kennzahlwerte zu untersuchen. Stellen Sie sicher, dass alles so aussieht, wie Sie es erwarten, indem Sie mit Feldern über verschiedene Tabellen hinweg arbeiten.

Worauf Sie achten sollten:

- Verwenden Ihre Beziehungen im Datenmodell die richtigen übereinstimmenden Felder für ihre Tabellen?
- Würde das Hinzufügen mehrerer übereinstimmender Feldpaare die Beziehung präzisieren?
- Was sind die Ergebnisse des Ziehens verschiedener Dimensionen und Kennzahlen in die Ansicht?
- Sehen Sie die erwartete Anzahl von Zeilen?
- Wenn Sie eine der [Einstellungen für Leistungsoptionen](https://help.tableau.com/current/public/desktop/de-de/datasource_relationships_perfoptions.htm) geändert haben, sehen dann die in der Visualisierung angezeigten Werte so aus, wie Sie es erwartet haben? Wenn dies nicht der Fall ist, sollten Sie die Einstellungen überprüfen oder auf die Standardeinstellung zurücksetzen.

Optionen zum Überprüfen von Beziehungen und des Datenmodells:

- Jede Tabelle enthält eine Zählung ihrer Datensätze als Feld mit dem Namen _TableName(Count)_ auf der Detailebene für diese Tabelle. Um die Zählung für eine Tabelle anzuzeigen, ziehen Sie das Feld "Zählung" in die Ansicht. Um die Zählung für alle Tabellen anzuzeigen, wählen Sie das Feld "Zählung" für jede Tabelle im Datenbereich aus, und klicken Sie dann auf die Texttabelle in "Zeig es mir!".
- Klicken Sie im Datenbereich auf **Daten anzeigen**, um die Anzahl der Zeilen und Daten pro Tabelle anzuzeigen. Bevor Sie mit dem Erstellen von Beziehungen beginnen, kann das Anzeigen der Daten aus der Datenquelle vor oder während der Analyse nützlich sein, um Ihnen einen Eindruck vom Umfang jeder Tabelle zu geben. Weitere Informationen finden Sie unter [Anzeigen von zugrunde liegenden Daten](https://help.tableau.com/current/public/desktop/de-de/inspectdata_viewdata.htm).
- Ziehen Sie Dimensionen auf Zeilen, damit Ihnen in der Statusleiste die Anzahl der Zeilen angezeigt werden. Um nicht übereinstimmende Werte anzuzeigen, klicken Sie auf das Menü **Analyse** und wählen Sie dann Tabellenlayout > Leere Zeilen anzeigen oder Leere Spalten anzeigen aus. Sie können auch verschiedene Kennzahlen in die Ansicht ziehen, wie zum Beispiel _<IhreTabelle>(Anzahl)_ aus einer der Tabellen, die in Ihrer Visualisierung dargestellt werden. Dadurch wird sichergestellt, dass alle Werte der Dimensionen aus dieser Tabelle angezeigt werden.

**Tipp:** Wenn Sie die Abfragen sehen möchten, die für Beziehungen generiert werden, können Sie die Leistungsaufzeichnung in Tableau Desktop verwenden.

1. Klicken Sie auf das Hilfemenü, und wählen Sie dann **Einstellungen und Leistung** > **Leistungsaufzeichnung starten** aus.
2. Ziehen Sie Felder in die Ansicht, um Ihre Visualisierung zu erstellen.
3. Klicken Sie auf das Hilfemenü, und wählen Sie dann **Einstellungen und Leistung** > **Leistungsaufzeichnung beenden** aus. Die Arbeitsmappe zur Leistungsaufzeichnung wird automatisch geöffnet.
4. Klicken Sie im Dashboard "Leistungszusammenfassung" unter "Ereignisse sortiert nach Zeit" auf die Leiste "Abfrage ausführen", und zeigen Sie die Abfrage unten an.

Eine weitere fortgeschrittenere Option besteht darin, [Tableau Log Viewer](https://github.com/tableau/tableau-log-viewer) auf GitHub zu verwenden. Mithilfe von `end-protocol.query` können Sie nach einem bestimmten Keyword filtern. Weitere Informationen finden Sie auf GitHub, beginnend mit der [tableau-log-viewer](https://github.com/tableau/tableau-log-viewer/wiki)\-Wiki-Seite.

### Visualisierungen nur mit Dimensionen

Wenn Sie eine Datenquelle mit mehreren verbundenen Tabellen verwenden: Wenn Sie eine Visualisierung erstellen, die nur Dimensionen verwendet, benutzt Tableau innere Verknüpfungen und es wird nicht die vollständige nicht übereinstimmende Domäne angezeigt.

Um partielle Kombinationen von Dimensionswerten anzuzeigen, haben Sie folgende Möglichkeiten:

- Verwenden Sie "Leere Zeilen/Spalten anzeigen", um alle möglichen Zeilen anzuzeigen. Klicken Sie auf das Menü **Analyse** und wählen Sie dann Tabellenlayout > Leere Zeilen anzeigen oder Leere Spalten anzeigen aus. Beachten Sie, dass diese Einstellung auch die Verdichtung der Felder "Datum" und "Numerische Partition" auslöst, was möglicherweise unerwünscht ist.
- Fügen Sie der Ansicht eine Kennzahl hinzu, z. B. _<IhreTabelle>(Anzahl)_ aus einer der Tabellen, die in Ihrer Visualisierung dargestellt werden. Dadurch wird sichergestellt, dass alle Werte der Dimensionen aus dieser Tabelle angezeigt werden.

Weitere Informationen finden Sie auch unter [Überraschendes Verhalten nicht übereinstimmender Werte](https://help.tableau.com/current/public/desktop/de-de/datasource_datamodel_whatschanged.htm#Unmatche) und [Fehlerbehebung bei der Analyse mehrerer Tabellen](#Troubles).

### Situationen, in denen Sie LOD-Berechnungen und -Ausdrücke verwenden sollten

Da Tableau die Detailgenauigkeit (LOD) Ihrer Tabellen versteht, sollten Sie keine LOD-Berechnungen benötigen, um unerwünschte Duplizierungen aus Verknüpfungen zu entfernen.

Sie können weiterhin LOD-Berechnungen verwenden, um:

- unerwünschte Duplizierungen in Ihren Quelltabellen zu verarbeiten
- Aggregationen über mehrere Ebenen zu berechnen (z. B. den Durchschnitt über eine Summe)
- Kohortenanalysen durchzuführen (z. B., um das erste Bestelldatum für jeden Kunden zu berechnen).

Wenn die LOD-Berechnung Dimensionen aus einer einzelnen Tabelle enthält, wird diese LOD-Berechnung in ihrer Besitzertabelle im Datenbereich angezeigt.

## Beispiele für die Analyse mehrerer Tabellen

Die folgenden Beispiele zeigen, wie Daten in mehreren verknüpften Tabellen abgefragt werden können. Diese Datenquelle mit mehreren Tabellen enthält eine kurze Liste mit Auftritten von Schauspielern in verschiedenen Rollen in Filmen.

Eine Zeile in der Tabelle "Darstellungen" bedeutet, dass ein Schauspieler einen bestimmten Charakter in einem bestimmten Film gespielt hat. In diesem Datensatz kann ein Schauspieler null oder mehrere Auftritte haben.

Weitere Informationen zur Funktionsweise von Beziehungen finden Sie in diesen Tableau-Blogbeiträgen:

- [Relationships, Part 1: Introducing New Data Modeling in Tableau](https://www.tableau.com/de-de/blog/relationships-tableau-data-model)
- [Relationships, Part 2: Tips and Tricks](https://www.tableau.com/de-de/blog/relationships-part-2-tips-and-tricks)

### Beispiel 1: Analyse einer einzelnen Frage in verknüpften Daten im Vergleich zu zugehörigen Daten

In Tableau vor 2020.2 konnten eine Datenquelle aus einer einzelnen Tabelle oder aus mehreren Tabellen bestehen, die zu einer einzigen, denormalisierten Tabelle verknüpft oder vereinigt wurden. Ab Tableau 2020.2 erkennt und behält Tableau einzelne normalisierte Daten für Datenquellen mit mehreren Tabellen bei. Dies bedeutet, dass die Tabellendaten getrennt bleiben und jede Tabelle ihre systemeigene Detailgenauigkeit beibehält. Die folgenden Beispiele zeigen, wie die Analyse zwischen Datenquellen mit einzelnen und mehreren Tabellen variiert.

In diesem Beispiel werden drei Tabellen mit Filmdaten angezeigt: Auftritte, Schauspieler und Filme.

![Drei Tabellen mit Filmdaten, darunter Auftritte, Schauspieler und Filme.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multitable_ex1.png)

Diese Tabellen können miteinander verknüpft werden, indem sie die Tabelle „Auftritte“ mit der Tabelle „Schauspieler“ (in Schauspieler = Schauspieler) und die Tabelle „Auftritte“ mit der Tabelle „Filme“ (in Film = Film) verknüpfen. Wenn es sich bei den Verknüpfungen um vollständige äußere Verknüpfungen handelt, sodass keine Zeilen verloren gehen, sieht die finale Ausgabe wie folgt aus. Beachten Sie, dass Felder, die in den Verknüpfungsklauseln verwendet werden, zweimal angezeigt werden.

![Die Ausgabe einer vollständigen äußeren Verknüpfung der Tabelle „Auftritte“ mit der Tabelle „Schauspieler“ sowie der Tabelle „Auftritte“ mit der Tabelle „Filme“.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multitable_ex2.png)

Daten, die auf diese Weise in einer einzigen Tabelle zusammengefasst werden, werden als denormalisiert oder vereinfacht bezeichnet.

Bei diesen verknüpften Daten handelt es sich um vereinfachte Daten. Jede Reihe besteht aus dem Auftritt eines Schauspielers als Charakter in einem Film (sodass John Rhys-Davies zwei Reihen für "Die Rückkehr des Königs" hat, weil er zwei Charaktere spielte). Daher liegt die Granularität der Daten auf der Ebene eines Charakters in einem Film. Informationen, die in mehreren Zeilen relevant sind, werden dupliziert. Das Premierendatum von „Die Rückkehr des Königs“ ist zweimal vorhanden, da sich zwei Charaktere aus diesem Film in dem Datensatz befinden. Die Körpergröße von John Rhys-Davies wird fünfmal aufgeführt, weil es für ihn als Schauspieler fünf einzigartige Kombinationen aus Charakter/Film gibt.

Diese vereinfachten Daten haben daher einige Merkmale, die es zu beachten gilt. Beispiel: Wenn Sie die Körpergröße von Schauspielern anhand des durchschnittlichen Bruttoeinkommens ihrer Filme darstellen möchten, könnten Sie die „Körpergröße“ in Spalten und das „Bruttoeinkommen“ in Zeilen ausgegeben und dann den Durchschnitt von „Bruttoeinkommen“ nehmen. Aber wenn Sie dies tun, scheint die Standardansicht nicht korrekt zu sein. Hier soll John Rhys-Davies 925 cm groß sein, das ist mehr als 30 Fuß!

![Ein Streudiagramm des durchschnittlichen Bruttoeinkommens und der Körpergröße von drei Schauspielern.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multitable_ex3.png)

Dies liegt daran, dass die Standardaggregation SUMME ist. In den Daten gibt es 5 Reihen für ihn, sodass wir seine wahre Körpergröße von 185 cm fünfmal erhalten. Sie können dies beheben, indem Sie die Aggregation der "Körpergröße" ändern, z. B. in "Durchschnitt" oder "Minimum". Dadurch wird der Wert effektiv nur für eine Zeile zurückgegeben (da sie alle gleich sind).

![Ein Streudiagramm der Körpergröße und des durchschnittlichen Bruttoeinkommens von drei Schauspielern.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multitable_ex4.png)

Wenn Sie die Aggregation ändern, sind die Körpergrößen viel realistischer. Nun müssen Sie jedoch auf den durchschnittlichen Bruttowert achten. Beachten Sie, dass Tableau alle fünf Zeilen für die Körpergröße von John Rhys-Davies berücksichtigt. Hinsichtlich des durchschnittlichen Bruttoeinkommens der Filme, in denen er mitwirkte, sollte dies nicht der Durchschnitt aus fünf _Zeilen_, sondern der Durchschnitt aus drei _Filmen_ sein. Sie möchten nicht, dass der Bruttowert für „Die Rückkehr des Königs“ zweimal gezählt wird, weil er zwei Charaktere darin gespielt hat. Aber ist das auch so?

Grob überschlagen sollte der Film "Die Rückkehr des Königs" einen Durchschnittswert von (869 + 923 + 1119) / 3 oder 970,30 USD haben. Der Wert im Streudiagramm lautet jedoch 990,60 USD. Der aktuelle Durchschnitt stammt aus den fünf Zeilen (869 + 923 + 923 + 1119 + 1119)/5.

Dies ist nicht so einfach zu beheben wie das Problem mit der Körpergröße beim Ändern der Aggregation. Ein [Detailgenauigkeitsausdruck (LOD)](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_lod.htm) ändert ab, auf welche Detailgenauigkeit Tableau schaut, und zwar von der Standardeinstellung „Auftritt“ zur Ebene „Film“. Sie könnten eine Berechnung für LOD Brutto als {FIXED \[Film\] : MIN(\[Brutto (Millionen USD)\])} erstellen und dann den Durchschnitt dieses neuen LOD-Bruttofelds für unsere Ansicht verwenden.

Der LOD-Ausdruck kann gelesen werden als: „Gib für jeden Film dessen Mindest-Bruttowert zurück“. Dadurch wird das Duplizierungsproblem beseitigt, da der Bruttowert immer pro Film zurückgegeben wird, obwohl die Ansicht mit Film und Schauspieler erstellt wurde.

![Ein Streudiagramm des durchschnittlichen LOD-Bruttowerts und der Körpergröße von drei Schauspielern.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multitable_ex5.png)

Jetzt sind die Zahlen korrekt. John Rhys-Davies ist 185 cm groß, und der durchschnittliche Bruttowert für seine Filme in diesem Datensatz beträgt 970,3. Sie müssen verstehen, wie Daten repliziert wurden und wie Tableau die Daten aggregiert hat, bevor Sie sicherstellen könnten, dass die korrekten Werte zurückgegeben wurden.

#### Normalisierte Daten in mehreren Tabellen

Das Erstellen von Beziehungen ähnelt dem Erstellen von Verknüpfungen, aber anstatt die Daten in einer einzigen Tabelle abzuflachen, behält Tableau die Beziehungen zwischen den Tabellen im Blick. Die Informationen werden aus jeder Tabelle auf der entsprechenden Detailebene ausgegeben und zu anderen Daten in Beziehung gesetzt.

Auf der Seite **Datenquelle** wird die "vollständige" Rasteransicht der vereinfachten Tabelle nicht angezeigt. Sie existiert nicht. Tableau behält alle drei Tabellen unverändert bei und stellt lediglich die Beziehungen her, indem die benötigten Daten wie von der Ansicht angefordert zusammengezogen werden.

![Drei Datenquellentabellen mit Schauspielernamen, Filmen, Bruttoeinnahmen und Körpergrößen.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multitable_ex6.png)

Um dasselbe Streudiagramm zu erstellen, ziehen Sie "Höhe" und "Brutto" in die Ansicht und legen Sie "Brutto" auf Durchschnitt fest. Das ist alles. Tableau schaut nach, auf welche Weise die Daten jeder einzelnen Tabelle mit den Daten aus anderen verknüpften Tabellen in Beziehung stehen und schlussfolgert daraus, wie die Körpergröße angezeigt werden soll (pro Schauspieler) und wie der durchschnittliche Bruttowert berechnet werden soll (pro Film).

![Ein Streudiagramm der Körpergröße und des durchschnittlichen Bruttoeinkommens von drei Schauspielern.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multitable_ex7.png)

### Beispiel 2: Dimension aus einer einzelnen Tabelle

Wenn die Dimensionen in Ihrer Visualisierung aus einer einzelnen Tabelle stammen, fragt Tableau nur die eine Tabelle ab und zeigt Ergebnisse für die gesamte Domäne an. Sie können Kennzahlen hinzufügen und trotzdem die gesamte Domäne anzeigen.

Wenn Sie beispielsweise die oben eingeführte Datenquelle „Filmauftritte“ verwenden und einer Visualisierung das Feld „Schauspieler“ hinzufügen, würden Sie die folgende Visualisierung erhalten:

![Das zum Zeilen-Container hinzugefügte Akteurfeld zeigt eine Tabelle mit Akteurnamen an.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multi_ex2a.png)

Da die einzige Dimension in der Visualisierung aus der Tabelle "Schauspieler" stammt, führt Tableau eine Abfrage nur für die Tabelle "Schauspieler" aus. Alle Schauspieler aus der Tabelle „Schauspieler“ werden in der Visualisierung angezeigt, unabhängig davon, ob sie irgendwelche Auftritte haben.

![Ein blaues Kästchen hebt die Tabelle „Schauspieler“ hervor.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multi_ex2b.png)

Wenn Sie das Feld „Auftritt Schauspieler“ mit einer COUNT-Aggregation (ANZAHL) in die Ansicht einbringen, wird es zu einer Kennzahl und bewirkt, dass in der Ansicht die Anzahl der Auftritte nach Schauspielern anzeigt wird. Beachten Sie, dass Sigourney Weaver zwar keine Auftritte hat, ihr Name jedoch trotzdem in der Ansicht erscheint.

![Das Feld „Auftritt des Schauspielers“ als Kennzahl im Spalten-Container führt zu einem Balkendiagramm mit einem aufgelisteten Schauspieler ohne Angabe der Anzahl seiner Auftritte.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multi_ex2c.png)

### Beispiel 3: Dimensionen aus mehreren Tabellen

Wenn die Dimensionen in der Ansicht aus mehreren Tabellen stammen, zeigt Tableau die Domäne aus der Tabelle an, die alle Dimensionen miteinander in Beziehung setzt. Infolgedessen ändern sich einige Dimensionswerte, die Sie in Beispiel 1 gesehen haben.

Wenn Sie beispielsweise ein Feld aus der Tabelle "Filme" in die Visualisierung ziehen, wird die Abfrage geändert. Da die Tabellen "Filme" und "Schauspieler" durch die Tabelle "Auftritte" verknüpft sind, gibt die Abfrage nur die Schauspieler/Film-Paare zurück, die in der Tabelle "Auftritte" vorhanden sind.

![Die Beziehung zwischen der Tabelle „Auftritte“ und den Tabellen „Schauspieler“ und „Film“.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multi_ex2d.png)

Da zu Sigourney Weaver in diesem Datensatz keine Auftritte vorliegen (und sie somit mit keinem der Filme in dem Datensatz verknüpft ist), erscheint sie in der Visualisierung der „Schauspieler/Film“-Kombination auch nicht:

![Der Zeilen-Container mit den Feldern „Schauspieler“ und „Film“ führt zu einer Tabelle, die nur Schauspieler enthält, die mindestens einen Auftritt haben.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multi_ex2e.png)

### Beispiel 4: Kennzahlen, die nicht durch eine Dimension geteilt werden können

Wenn eine Kennzahl nicht durch eine Dimension geteilt werden kann, repliziert Tableau die Kennzahl über diese Dimension hinweg.

Die nächste Visualisierung zeigt den Brutto-Gesamtbetrag nach Film. Da beide Felder aus der Tabelle „Filme“ stammen, wird Tableau nur die Tabelle „Filme“ abfragen.

![Ein blaues Kästchen hebt die Tabelle „Film“ hervor.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multi_ex2f.png)

Die Tabelle „Filme“ enthält die bereits aggregierten Bruttoeinnahmen für die einzelnen Filme (die Bruttoeinnahmen für „Infinity War“ waren zum Zeitpunkt der Erstellung dieses Datensatzes nicht verfügbar und werden als null angezeigt).

![Ein Balkendiagramm mit der Filmtabelle enthält die aggregierten Bruttoeinnahmen für jeden Film.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multi_ex2g.png)

Wenn Sie dieser Visualisierung „Schauspieler“ hinzufügen, weiß Tableau, dass die Brutto-Filmeinnahmen nicht nach Schauspieler aufgeschlüsselt werden können, da diese detaillierteren Informationen in den Daten nicht verfügbar sind. Stattdessen zeigt Tableau die Brutto-Filmeinnahmen für jeden Film an, schauspielerübergreifend repliziert.

![Ein Balkendiagramm mit den Tabellen „Film“ und „Schauspieler“ zeigt die Bruttoeinnahmen für jeden Film, repliziert auf alle Schauspieler.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multi_ex2h.png)

### Beispiel 5: Dimension, die nicht hierarchisch mit einer Kennzahl verknüpft ist

Beim Entfernen der Dimension "Film" aus der vorherigen Visualisierung wird die Summe der Kennzahl "Filmbrutto" für jeden Schauspieler abgefragt. Das Ergebnis ist der aggregierte Wert "Filmbrutto" für jeden Film, in dem der Schauspieler mitwirkte.

In diesem Fall liegt keine hierarchische Beziehung zwischen „Schauspieler“ und „Filmbrutto“ vor – mehrere Schauspieler können im selben Film aufgetreten sein. So hatten beispielsweise Benedict Cumberbatch und Chris Hemsworth einen Auftritt in "Dr. Strange". In diesem Fall bezieht Tableau den Wert "Filmbrutto" für "Dr. Strange" in die Gesamtsummen beider Schauspieler ein.

Da derselbe Filmbrutto-Wert in den Gesamtwerten mehrerer Schauspieler enthalten ist, kann Tableau diese Werte nicht direkt summieren.

![Ein Balkendiagramm zeigt die Bruttoeinnahmen des Films für jeden Schauspieler an.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multi_ex2i.png)

Wenn jedoch Summen für diese Visualisierung angezeigt werden, beachten Sie, dass Tableau die Gesamtsumme für "Filmbrutto" korrekt berechnet, ohne doppelte Filme einzubeziehen.

![In einer Tabelle wird der Gesamteinspielwert eines Films ohne Berücksichtigung doppelter Filme berechnet.](/tableau/current/de-de/public/desktop/de-de/Img/data_model_multi_ex2j.png)

## Fehlerbehebung bei der Analyse mehrerer Tabellen

Die folgenden Situationen sind mit verbundenen Mehrfachtabellen möglich. In dieser Tabelle werden bekannte Szenarien und allgemeine Beschreibungen zur Fehlerbehebung bei der Analyse beschrieben.

| Analysesituation |   | Beschreibung |
| --- | --- | --- |
| Innere Verknüpfung für ausschließliche Dimensionsvisualisierungen |   | Möglicherweise werden nicht sofort alle erwarteten Werte angezeigt, wenn Sie derselben Ansicht mehrere Dimensionen hinzufügen. Möglicherweise stellen Sie aber auch fest, dass das Hinzufügen einer neuen Dimension zur Visualisierung aus einer anderen Tabelle dazu führt, dass einige Werte aus der Visualisierung verschwinden.  
  
Tableau verwendet Abfragen, welche die Kombination von Werten beibehalten, die tatsächlich in den Daten vorhanden sind. Dies bedeutet, dass Sie Zeilen sehen, die durch eine innere Verknüpfung der Tabellen entstanden sein können, die Dimensionen für die Visualisierung bereitstellen.  
  
Wenn Sie Teilkombinationen der Dimensionswerte anzeigen möchten, können Sie entweder "Leere Zeilen einblenden"/"Leere Spalten einblenden" aktivieren, um alle möglichen Zeilen anzuzeigen. Alternativ können Sie eine Kennzahl, beispielsweise <_MyTable_\>(Anzahl) aus einer der in der Ansicht dargestellten Tabellen hinzufügen, um sicherzustellen, dass alle Werte der Dimensionen aus dieser Tabelle angezeigt werden. |
| Konstanten in Berechnungen |   | In einer Datenquelle mit mehreren Tabellen verhalten sich konstante Werte so, als stammten sie aus ihrer eigenen Tabelle mit einer einzigen Zeile. Wenn Sie einen konstanten Wert aggregieren, verhält er sich so, als ob sich das Aggregat in einer einzelnen Zeile befände. "Summe(10)" entspricht immer 10. "Durchschn.(10)" ist auch immer gleich 10. "Anzahl(10)" ist immer gleich 1.  
  
Um die Abwärtskompatibilität sicherzustellen, verhalten sich konstante Werte in einer Datenquelle einer einzelnen logischen Tabelle so, als ob der konstante Wert für jeden Wert in der Tabelle repliziert wird.  
  
Konstanten in Berechnungen auf Zeilenebene ändern die Detailgenauigkeit auf Zeilenebene der Berechnung nicht. Die Berechnung \[Umsatz\] + 10 verhält sich so, als stamme sie aus derselben Tabelle wie das Feld \[Umsatz\]. |
| Erzwingen der äußeren Verknüpfung |   | Tableau stellt sicher, dass alle Kennzahlwerte in der Visualisierung dargestellt werden (zusammen mit allen Kombinationen von Dimensionswerten, die in den Daten tatsächlich vorkommen). Wenn Sie also sicherstellen möchten, dass Sie alle möglichen Werte in Ihren Daten sehen – inklusive von „nicht übereinstimmenden NULL-Werten“ –, können Sie dies erreichen, indem Sie Kennzahlen aus jeder Tabelle in dem Arbeitsblatt in die Ansicht bringen. |
| Ich kann die Kennzahlwerte nicht sehen, die ich in einer tabellenübergreifenden Berechnung erwarten würde |   | Der Wertebereich einer Berechnung ist die innere Verknüpfung ihrer Eingaben. Wenn aus allen Eingängen der Kennzahlberechnung keine übereinstimmenden Werte vorhanden sind, werden sie nicht in die Kennzahlberechnung einbezogen.  
  
Führen Sie ggf. eine LOD-Berechnung durch, um die Kennzahlwerte auf dasselbe Objekt zu verschieben, bevor Sie die Berechnung auf Zeilenebene erstellen. |
| Berechnung zum Wechseln zwischen Feldern aus verschiedenen logischen Tabellen liefert unerwartete Ergebnisse |   | Wenn Sie eine Berechnung haben, die zwischen Feldern auf Zeilenebene wechselt – entweder mit einer CASE-Anweisung, im Falle einer Anweisung, oder einer Funktion wie „IFNULL“ –, werden möglicherweise unerwartete Ergebnisse angezeigt, da diese Berechnung für jede Zeile durchgeführt wird, wobei Zeile die innere Verknüpfung zwischen den Eingängen der Berechnung ist.  
  
Ein besserer Ansatz besteht darin, zwischen aggregierten Werten zu wechseln, statt innerhalb der Berechnung der Zeilenebene zu wechseln. Dies führt auch zu einer besseren Leistung in Szenarien mit einzelnen Tabellen.  
  
Alternativ ist dies nur für tabellenübergreifende Berechnungen problematisch, sodass die Verwendung von LOD-Berechnungen, um alle Felder in dieselbe Tabelle zu bringen, ebenfalls funktioniert.  
  
Gehen Sie nicht wie folgt vor:  
`SUM( IF [Parameter] == "Foo" THEN [Field 1] ELSE [Field 2] END )`  
  
Gehen Sie folgendermaßen vor:  
`IF [Parameter] == "Foo" THEN SUM([Field 1]) ELSE SUM([Field 2]) END` |
| Unerwartete nicht übereinstimmende NULL-Werte |   | Möglicherweise werden Kennzahlwerte angezeigt, die einem nicht erwarteten NULL-Dimensionswert zugeordnet sind. Dies kann möglicherweise ein Zeichen dafür sein, dass die Beziehungen in der Datenquelle falsch konfiguriert wurden. Es kann auch darauf hinweisen, dass tatsächlich nicht übereinstimmende Werte aus der Tabelle vorhanden sind, welche die Kennzahl enthalten, die keine entsprechende Zeile in der Dimensionstabelle aufweisen.  
  
In der Vergangenheit sind diese Daten möglicherweise verloren gegangen, wenn der falsche Verknüpfungstyp ausgewählt wurde. Wenn Sie Beziehungen verwenden, werden diese nicht übereinstimmenden Werte beibehalten. Wenn Sie die nicht übereinstimmenden Werte nicht anzeigen möchten, können Sie sie mithilfe eines Filters ausschließen. |
| Falsche Aggregatwerte |   | Verwenden Sie Beziehungen oder Verknüpfungen? Bei Beziehungen werden Aggregate standardmäßig korrekt berechnet. Bei der Verwendung von Verknüpfungen müssen Sie möglicherweise LOD-Berechnungen schreiben, um Werte zu duplizieren.  
  
Haben Sie Leistungsoptionen für Beziehungen falsch festgelegt? Versuchen Sie, die Leistungsoptionen auf den Standardwert zurücksetzen, und prüfen Sie, ob dadurch die richtigen Aggregationen erstellt werden. |
| Dimensionen replizieren Kennzahlwerte, statt sie zu partitionieren.  
  
Kennzahlen werden von Dimensionsfiltern nicht untergeordnet. |   | Überprüfen Sie, ob die Felder, die zum Definieren von Beziehungen verwendet werden, korrekt sind. |
| Tableau generiert zu viele Abfragen oder Abfragen mit vielen linken Verknüpfungen |   | Überprüfen Sie die Protokolle oder die Leistungsaufzeichnung, um festzustellen, wie viele Abfragen generiert und wie viele linke Verknüpfungen verwendet werden. Mit den neuen Datenmodellierungsfunktionen generiert Tableau Abfragen mit linken Verknüpfungen bzw. zusätzlichen Abfragen, um sicherzustellen, dass nicht übereinstimmende Kennzahlwerte immer in der Visualisierung enthalten sind. Wenn Sie die nicht übereinstimmenden Werte nicht anzeigen müssen, verwenden Sie Filter, um die nicht übereinstimmenden (NULL)-Werte aus Ihrer Visualisierung zu entfernen. Dies sollte zu weniger Abfragen führen.  
  
Wenn Sie wissen, dass Ihre Daten keine nicht übereinstimmenden Werte aufweisen, können Sie die Einstellung für die referenzielle Integrität für jede Beziehung in den Leistungsoptionen auf "Alle Werte stimmen überein" festlegen. Dies führt auch zu weniger Abfragen.  
  
Sie können auch die Komplexität Ihrer Visualisierung reduzieren, um die Anzahl der generierten Abfragen zu reduzieren. Zur Vereinfachung von Abfragen für verbundene Daten aus mehreren Tabellen können Sie Kennzahlen entfernen und Filtersteuerungen ausblenden. |
| Abfragen haben viele Teilabfragen |   | Überprüfen Sie die Protokolle oder die Leistungsaufzeichnung, um die Komplexität der von Tableau generierten Abfragen zu sehen.  
  
Tableau generiert automatisch Teilabfragen, um Daten bei Bedarf zu duplizieren, um korrekte Aggregate zu generieren. Dies ist vergleichbar mit Abfragen, die von LOD-Berechnungen generiert werden.  
  
Wenn Sie wissen, dass die Beziehungen zwischen den logischen Tabellen in Ihren Daten eine Many-to-one- oder One-to-one-Kardinalität aufweisen, können Sie diese Kardinalitätsinformationen in den Leistungsoptionen der Beziehung festlegen. Dies erlaubt es Tableau, unnötige Teilabfragen zu eliminieren, da Tableau wissen wird, dass keine Duplizierung auftreten kann. |
| Ich habe Verknüpfungen verwendet, um Daten zu filtern |   | In Version 2020.2 wird Tableau hart daran arbeiten, nicht übereinstimmende Werte wiederherzustellen. Manchmal bedeutet dies, dass eine linke Verknüpfung verwendet wird, in der Sie möglicherweise eine innere Verknüpfung angegeben haben, um Daten absichtlich herauszufiltern.  
  
Wenn Sie die nicht übereinstimmenden Werte herausfiltern, die durch diese Verknüpfung eingebracht werden, kann Tableau die Abfrage wieder zu einer inneren Verknüpfung optimieren.  
  
Je nach Szenario kann es sinnvoll sein, diese innere Verknüpfung als physische Verknüpfung innerhalb einer logischen Tabelle zu modellieren. Dies ist besonders leistungsfähig, wenn eine Tabelle mit Kennzahlen zum Filtern einer Dimensionstabelle verwendet wird, da dies keine zusätzliche Kennzahlreplikation verursacht. |