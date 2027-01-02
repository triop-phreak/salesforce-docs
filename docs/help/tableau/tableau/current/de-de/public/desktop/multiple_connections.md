---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17d4ce2dcd1cb705df9fe0dfef76c3ae354488e7aceb2a419bf7e53c91e82b7e
title: Verschmelzen von Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/multiple_connections.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/multiple_connections.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9e726559e9d8a29cbc625503ac04158e6efaf4d59ff0fc2be856b984cee47ee3
description: Blend data from multiple sources by combining a primary and secondary data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verschmelzen von Daten

Das Verschmelzen von Daten ist ein Verfahren zur Kombination von Daten aus mehreren Quellen. Das Verschmelzen von Daten bringt zusätzliche Informationen aus einer sekundären Datenquelle ein und stellt sie zusammen mit Daten aus der primären Datenquelle direkt in der Ansicht dar.

Die Datenverschmelzung ist besonders nützlich, wenn die Verschmelzungsbeziehung – die Verknüpfungsfelder – blattweise variieren muss oder wenn veröffentlichte Datenquellen kombiniert werden.

## Optionen zum Kombinieren von Daten

Es gibt mehrere Möglichkeiten, Daten zu kombinieren, wobei jede Vor- und Nachteile bietet.

**Beziehungen** sind die Standardmethode und können in den meisten Fällen verwendet werden, auch tabellenübergreifend mit unterschiedlicher Detailgenauigkeit. Beziehungen sind flexibel und passen sich auf Blattbasis an die Struktur der Analyse an. Beziehungen sind die beste Option, um veröffentlichte Datenquellen zu kombinieren.

**Verknüpfungen** kombinieren Tabellen, indem weitere Datenspalten über ähnliche Zeilenstrukturen hinweg hinzugefügt werden. Dies kann zu Datenverlust oder Duplizierung führen, wenn Tabellen unterschiedliche Detailgenauigkeit aufweisen. Zudem müssen Verknüpfungen (Joins) eingerichtet werden, bevor die Analyse beginnen kann. Sie können keine veröffentlichte Datenquelle in einer Verknüpfung verwenden.

**Verschmelzungen** kombinieren die Daten im Gegensatz zu Beziehungen oder Verknüpfungen nie direkt. Stattdessen fragen Verschmelzungen jede Datenquelle unabhängig ab. Die Ergebnisse werden dann auf die entsprechende Ebene aggregiert und visuell zusammen in der Ansicht dargestellt. Verschmelzungen erstellen keine neue, zusammengeführte Datenquelle (und können daher nicht als „zusammengeführte Datenquelle“ veröffentlicht werden). Stattdessen handelt es sich einfach um gemischte Ergebnisse, die pro Blatt visualisiert werden.

## Schritte zum Verschmelzen von Daten

Das Verschmelzen erfolgt blattweise und wird festgelegt, wenn in der Ansicht ein Feld aus einer zweiten Datenquelle verwendet wird.

Um eine Verschmelzung in einer Arbeitsmappe zu erstellen, müssen Sie eine Verbindung zu mindestens zwei Datenquellen herstellen. Bringen Sie dann ein Feld aus einer Datenquelle in das Blatt – es wird zur primären Datenquelle. Wechseln Sie zur anderen Datenquelle und verwenden Sie ein Feld auf dem gleichen Blatt – es wird zu einer sekundären Datenquelle. Ein Verknüpfungssymbol erscheint im Datenbereich und zeigt an, welche Felder zum Verschmelzen der Datenquellen verwendet werden.

1. Stellen Sie sicher, dass die Arbeitsmappe über mehrere Datenquellen verfügt. Die zweite Datenquelle sollte hinzugefügt werden, indem Sie auf Daten > Neue Datenquelle gehen.
    
    > [!TIP]
    > 
    > **Tipp**: Das Verschmelzen erfordert zwei oder mehr verschiedene Datenquellen, die unabhängig voneinander im Datenbereich aufgelistet sind. Das Hinzufügen einer anderen _Verbindung_ zur ersten Datenquelle ermöglicht Beziehungen und Verknüpfungen auf der Datenquellenseite.
2. Ziehen Sie ein Feld in die Ansicht. Diese Datenquelle ist die primäre Datenquelle.
3. Wechseln Sie zu einer anderen Datenquelle und stellen Sie sicher, dass eine Verschmelzungsbeziehung zur primären Datenquelle besteht.
    - Wenn es ein Verknüpfungsfeld-Symbol (![Symbol für Link-Verschmelzung.](/tableau/current/de-de/public/desktop/de-de/Img/icon_blendinglink.png)) gibt, werden die Datenquellen automatisch verknüpft. Solange mindestens eine aktive Verbindung besteht, können die Daten verschmolzen werden.
    - Wenn es graue Symbole (![Symbol für defekte Link-Verschmelzung.](/tableau/current/de-de/public/desktop/de-de/Img/icon_blendinglinkbroken.png)) gibt, die defekte Links anzeigen, klicken Sie auf das Symbol neben dem Feld, das die beiden Datenquellen verbinden soll. Der Schrägstrich verschwindet, was einem aktiven Link entspricht.
    - Wenn ein Verknüpfungssymbol nicht neben dem gewünschten Feld angezeigt wird, lesen Sie den Abschnitt [Definieren von Verschmelzungsbeziehungen für die Verschmelzung](#linkrelationships).
4. Ziehen Sie ein Feld aus der sekundären Datenquelle in die Ansicht.

Sobald diese zweite Datenquelle in der gleichen Ansicht verwendet wird, wird eine Verschmelzung erstellt. Im folgenden Beispiel ist unsere primäre Datenquelle **Kinoadaptionen** und die sekundäre Datenquelle **Buchhandlung**.

- Die primäre Datenquelle ist mit einem blauen Häkchen auf der Datenquelle gekennzeichnet. Felder aus der primären Datenquelle, die in der Ansicht verwendet werden, haben keine Angabe.
- Die sekundäre Datenquelle wird durch ein orangefarbenes Häkchen auf der Datenquelle und einen orangefarbenen Balken unten an der Seite des Datenbereichs angezeigt. Felder aus der in der Ansicht verwendeten sekundären Datenquelle weisen ein orangefarbenes Häkchen auf.

![Ein Dashboard mit einem Streudiagramm, das die Filmlänge mit der Seitenzahl vergleicht, mit dem Titel „Sind längere Bücher längere Filme?“](/tableau/current/de-de/public/desktop/de-de/Img/blend_bookshop-movies.png)

## Grundlegendes zu primären und sekundären Datenquellen

Für die Datenverschmelzung sind eine primäre Datenquelle und mindestens eine sekundäre Datenquelle erforderlich. Die erste in der Ansicht verwendete Datenquelle wird zur primären Datenquelle und definiert die Ansicht. Nur Spalten aus der sekundären Datenquelle, die Übereinstimmungen in der primären Datenquelle besitzen, werden in der Ansicht angezeigt. Dies ist vergleichbar mit einer Zusammenführung mit Auslassungen.

Wenn die primäre Datenquelle beispielsweise ein Monatsfeld hat, das nur April, Mai und Juni enthält, zeigt jede um Monate herum aufgebaute Ansicht nur April, Mai und Juni an, auch wenn die sekundäre Datenquelle Werte für zwölf Monate hat. Wenn die gewünschte Analyse alle zwölf Monate umfasst, versuchen Sie, die primäre Datenquelle zu wechseln, indem Sie das Blatt neu erstellen und zuerst die andere Datenquelle verwenden.

Erfahren Sie mehr: Die Auswirkungen der Sortierung von Datenquellen

Die folgenden Beispiele verwenden dieselben Datenquellen, die mit dem gleichen Feld verknüpft sind, und das Viz wird beide Male auf die gleiche Weise aufgebaut. Die Differenz zwischen den Ergebnissen ergibt sich daraus, welche Datenquelle als primär bezeichnet wird.

1. Hier wird zunächst das Feld Monat aus der Datenquelle **Niederschlag** in die Ansicht gebracht. Da **Niederschläge** nur drei Monate enthält, wenn der Datensatz **Pollen** sekundär hinzugefügt wird, werden nur drei Monate in die Betrachtung einbezogen.
![Produkt-Screenshot einer Visualisierung mit drei Monaten](/tableau/current/de-de/public/desktop/de-de/Img/datablending_rainfallprimary.png)3. Auf einem anderen Blatt wird zuerst das Feld Monat aus dem Datensatz **Pollen** in die Ansicht gebracht. Es werden alle zwölf Monate angezeigt. Wenn der Datensatz **Niederschlag** als sekundär hinzugefügt wird, ist **Niederschlag** nur für die drei Monate in diesem Datensatz verfügbar.
![Produkt-Screenshot einer Visualisierung mit zwölf Monaten](/tableau/current/de-de/public/desktop/de-de/Img/datablending_pollenprimary.png)

### Arbeiten über verschmolzene Datenquellen hinweg

Aufgrund der Natur einer Datenverschmelzung gibt es einige Dinge, die Sie bei der Arbeit über verschmolzene Datenquellen hinweg beachten sollten.

Die Durchführung von Berechnungen mit Feldern aus mehr als einer Datenquelle kann sich geringfügig von einer normalen Berechnung unterscheiden. Eine Berechnung muss in einer einzigen Datenquelle erstellt werden. Oben im Berechnungseditor wird angezeigt, in welcher Datenquelle sich die Berechnung befindet.

- **Aggregation**. Alle Felder, die aus einer anderen Datenquelle stammen, werden standardmäßig mit einer Aggregation (SUM) versehen, die jedoch geändert werden kann. Da Berechnungen keine aggregierten und nicht aggregierten Argumente vermischen können, müssen auch Felder aus der Datenquelle, in der die Berechnung durchgeführt wird, aggregiert werden. (In den folgenden Bildern wurde die Aggregation **SUM** automatisch und die Aggregation **Sum** manuell hinzugefügt.)
- **Punktnotation**. Jedes Feld, auf das in der Berechnung verwiesen wird und das zu einer anderen Datenquelle gehört, verweist auf seine Datenquelle mit Punktnotation. (In den folgenden Bildern wird für die Berechnung, die in **Beispiel ‒ Superstore** eingebaut ist, das Feld Verkaufsziel zu **\[Verkaufs.Ziele\].\[Verkaufsziel\]**. Wenn die Berechnung in **Verkaufsziele** eingebaut ist, wird das Feld Verkäufe zu **\[Beispiel ‒ Superstore\].\[Verkäufe\]**.)

- Dies sind gleichwertige Versionen der gleichen Berechnung, die in jeder Datenquelle eingebaut sind. In beiden Fällen ist dies SUM(Verkäufe)/SUM(Verkaufsziele).

![Berechnungsfenster für eine Formel zur Berechnung des Prozentsatzes der Umsatzziele.](/tableau/current/de-de/public/desktop/de-de/Img/datablending_calculation.png) ![Berechnungsfenster für eine Formel zur Berechnung des Prozentsatzes der Umsatzziele.](/tableau/current/de-de/public/desktop/de-de/Img/datablending_calculation2.png)

Neben der etwas anderen Handhabung von Berechnungen gibt es einige Einschränkungen bei den sekundären Datenquellen. Möglicherweise können Sie nicht nach einem Feld aus einer sekundären Datenquelle sortieren. Aktionsfilter funktionieren möglicherweise nicht wie erwartet mit verschmolzenen Daten. Weitere Informationen finden Sie unter [Andere Probleme bei der Datenverschmelzung](https://help.tableau.com/current/public/desktop/de-de/multipleconnections_troubleshooting.htm#other)

## Definieren von Verschmelzungsbeziehungen für die Verschmelzung

Damit Tableau weiß, wie man die Daten aus mehreren Quellen kombiniert, muss es eine gemeinsame Dimension oder Dimensionen zwischen den Datenquellen geben. Die gemeinsame Dimension wird als _Verknüpfungsfeld_ bezeichnet. Aktive Verknüpfungsfelder werden im Datenbereich der sekundären Datenquelle mit einem Symbol für eine aktive Verknüpfung (![Symbol für Link-Verschmelzung.](/tableau/current/de-de/public/desktop/de-de/Img/icon_blendinglink.png)) und potenzielle Verknüpfungsfelder mit einem Symbol für eine defekte Verknüpfung (![Symbol für defekte Link-Verschmelzung.](/tableau/current/de-de/public/desktop/de-de/Img/icon_blendinglinkbroken.png)) gekennzeichnet. Verknüpfungsfelder werden in der primären Datenquelle nicht angegeben.

In einer Mischung aus Transaktions- und Quotendaten kann beispielsweise ein geografisches Feld das gewünschte Verknüpfungsfeld sein, damit Sie sowohl die Quote als auch die Leistung in Bezug auf diese Quote für dieselbe Region analysieren können.

**Hinweis**: Damit die Mischung funktioniert, müssen die Verknüpfungsfelder auch Werte oder Elemente gemeinsam nutzen. Tableau bildet die Ansicht von vermischten Daten basierend auf den gemeinsamen Werten. Wenn beispielsweise Farbe das Verknüpfungsfeld in beiden Datenquellen ist, stimmt Tableau die Daten von „Violett“ aus dem Primär- und „Violett“ aus dem Sekundärbereich ab. Aber „Hl.-Blau“ wird nicht korrekt mit „Hellblau“ verknüpft, sodass eines davon korrigiert werden müsste. Wie beim Umbenennen von Feldern, damit Tableau Verknüpfungsfelder identifizieren kann, können Sie Aliase für Elemente in diesen Feldern bearbeiten. Weitere Informationen finden Sie unter [Erstellen von Aliassen zur Umbenennung von Elementen in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/datafields_fieldproperties_aliases_ex1editing.htm).

### Erstellen eines Links

Wenn das Verknüpfungsfeld in der primären und sekundären Datenquelle den gleichen Namen hat, erstellt Tableau automatisch die Beziehung. Wenn eine primäre Datenquelle eingerichtet wird (d. h. ein Feld in der Ansicht verwendet wird) und die sekundäre Datenquelle im Datenbereich ausgewählt wurde, werden alle Felder mit dem gleichen Namen zwischen den beiden Datenquellen ein Verknüpfungssymbol (![Symbol für Link-Verschmelzung.](/tableau/current/de-de/public/desktop/de-de/Img/icon_blendinglink.png) oder ![Symbol für defekte Link-Verschmelzung.](/tableau/current/de-de/public/desktop/de-de/Img/icon_blendinglinkbroken.png)) in der _sekundären_ Datenquelle anzeigen. Wenn das zugehörige Feld aus der primären Datenquelle in der Ansicht verwendet wird, wird die Verknüpfung automatisch aktiv.

Wenn es keine Verknüpfungssymbole auf der sekundären Datenquelle gibt, müssen Sie Tableau beim Aufbau der Verbindung auf eine von zwei Arten unterstützen: 

1. Wenn gemeinsame Dimensionen nicht den gleichen Namen haben (wie z. B. „Titel“ und „Buchtitel“), kann Tableau sie durch Umbenennen als gemeinsame Dimensionen identifizieren und die Verbindung herstellen.
2. Alternativ können Sie auch manuell eine Beziehung zwischen den Feldern der primären und sekundären Datenquelle definieren. Weitere Informationen zum Erstellen einer manuellen Verknüpfungsbeziehung finden Sie im Folgenden

Es können so viele aktive oder potenzielle Verknüpfungsfelder wie nötig vorhanden sein. Klicken Sie auf das Symbol für eine defekte Verknüpfung (![Symbol für defekte Link-Verschmelzung.](/tableau/current/de-de/public/desktop/de-de/Img/icon_blendinglinkbroken.png)) im Datenbereich, um die Beziehung zu aktivieren.

Manuelle Definition einer Verknüpfungsbeziehung

Wenn Ihre gemeinsamen Dimensionen nicht den gleichen Namen haben, können Sie die Beziehung zwischen ihnen manuell zuordnen.

1. Wählen Sie Daten > Datenverschmelzungsbeziehungen bearbeiten aus.
2. Prüfen Sie im Dialogfeld "Datenverschmelzungsbeziehungen", ob die primäre Datenquelle in der Dropdown-Liste Primäre Datenquelle ausgewählt ist.
3. Wählen Sie die sekundäre Datenquelle im Bereich Sekundäre Datenquelle aus. Alle bestehenden automatischen Verschmelzungsbeziehungen sind sichtbar (und können gelöscht werden, indem Sie den Mauszeiger über die Zeile bewegen und auf das x klicken). Wählen Sie Benutzerdefiniert in der Liste der Beziehungen aus. Klicken Sie dann auf Hinzufügen.
    
    ![Ein Dialogfeld zum Einrichten von Datenverschmelzungsbeziehungen.](/tableau/current/de-de/public/desktop/de-de/Img/multiple_connections_blend_relationship.png)
4. Gehen Sie im Dialogfeld "Feldzuordnung hinzufügen/bearbeiten" wie folgt vor:
    
    1. Wählen Sie ein Feld in der primären Datenquelle aus.
    2. Wählen Sie das vergleichbare Feld in der primären Datenquelle aus.
    3. Klicken Sie auf OK.
        
        In diesem Beispiel wird Segment zu Kundensegment zugeordnet.
        
        ![Produkt-Benutzeroberfläche für das Dialogfeld "Beziehungen hinzufügen/bearbeiten"](/tableau/current/de-de/public/desktop/de-de/Img/datablending_addedit.png)
        
        **Tipp**: Für Daten kann die Beziehung genau spezifiziert werden. Erweitern Sie das Datumsfeld und wählen Sie den gewünschten Aspekt des Datums aus, wie z. B. genaues Datum, Monat, Jahr usw.
5. Erstellen Sie so viele Feldzuordnung wie gewünscht. Klicken Sie dann auf OK.

### Mehrere Links

Wie bei Beziehungen oder Verknüpfungen ist der Link manchmal zwischen den Datenquellen durch mehr als ein Feld definiert. Wenn beispielsweise regionale Verkaufskontingente monatlich erstellt werden, muss eine Mischung aus transaktionalen Verkaufsdaten und Quotendaten sowohl für die Region als auch für den Monat erstellt werden, damit die richtigen Daten in der Ansicht zusammengefasst werden können. Mehrere Links können gleichzeitig aktiv sein.

Erfahren Sie mehr: Die Auswirkungen mehrerer Verknüpfungsfelder

Wenn Daten auf der Grundlage mehrerer Felder gemischt werden, werden Werte nur dann in die Ansicht aufgenommen, wenn die Kombination der Daten aus diesen Feldern über beide Datensätze hinweg übereinstimmt. Betrachten wir ein Beispiel, um dies zu verstehen.

Wir haben zwei Tabellen, eine für Vögel, die tatsächlich von Vogelbeobachtern gesehen wurden und eine für Vögel, die als gesehen gemeldet wurden.

![Eine Tabelle mit Vogelbeobachtungen, die von drei Vogelbeobachtern aufgezeichnet wurden.](/tableau/current/de-de/public/desktop/de-de/Img/datablending_multlinks_birdsseen.png) und ![Eine Tabelle der von Vogelbeobachtern beobachteten Vogelarten, der Art der verwendeten Beweise und der Anzahl der Berichte.](/tableau/current/de-de/public/desktop/de-de/Img/datablending_multlinks_birdsreported.png)

Wenn wir eine verschmolzene Ansicht mit den Feldern **Vogelbeobachter** und **Anzahl der Vögel** aus der primären Datenquelle (**Vögel gesehen**) einrichten und das Feld **Anzahl der Berichte** aus der sekundären Datenquelle (**Vögel berichtet**) einbringen, verschmilzt Tableau automatisch auf **Vogelbeobachter**.

![Ein Balkendiagramm veranschaulicht die Vogel- und Berichtszählung für drei Vogelbeobachter.](/tableau/current/de-de/public/desktop/de-de/Img/datablending_multlinks_blend1.png)

Wir sehen, dass Vogelbeobachter A drei Vögel gesehen und zwei Berichte erstellt hat, B hat vier Vögel gesehen und einen Bericht erstellt, und C hat acht Vögel gesehen und zwei Berichte erstellt.

Aber es gibt noch ein weiteres mögliches Verknüpfungsfeld, **Arten gesehen**. Warum sollte man nicht auch darauf vermischen? Wird es einen Unterschied machen? 

![Ein Balkendiagramm veranschaulicht die Vogel- und Berichtszählung für drei Vogelbeobachter.](/tableau/current/de-de/public/desktop/de-de/Img/datablending_multlinks_blend2.png)

Das macht einen gewaltigen Unterschied. Wir sehen jetzt, dass es für die Vogelbeobachter A und C jeweils nur einen Bericht gibt, und dass B eine Null aufweist. Was ist da los? 

![Eine Tabelle, die die Diskrepanz zwischen den gemeldeten und den beobachteten Arten zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/datablending_multlinks_blend3.png)

Es stellt sich heraus, dass diese Vogelbeobachter nicht sehr ehrlich sind. Als die Berichte über ihre Sichtungen nur auf der Grundlage eines Tagebucheintrags (blaue Balken im Bild oben) erstellt wurden, passten die Arten, die sie gesehen haben, nicht mit dem zusammen, was sie tatsächlich gesehen haben (beachten Sie die Nullen in der zweiten Spalte, aus der sekundären Datenquelle **Vögel gesehen**). Als der Bericht mit einem Foto (orangefarbene Balken) unterlegt wurde, waren sie ehrlich (beide Spalten mit **Arten gesehen** stimmen überein).

Da drei Berichte bei den Arten nicht übereinstimmten, wurden diese Datenzeilen gelöscht, als **Gesehene Arten** als Verknüpfungsfeld verwendet wurde. Die Ansicht zeigt nur Daten an, bei denen die Werte für beide Verknüpfungsfelder übereinstimmen.

### Wegnehmen

Seien Sie vorsichtig, wenn Sie mit mehreren Feldern verknüpfen. Obwohl es sehr einfach sein kann, auf das Symbol zu klicken und eine aktive Verknüpfung herzustellen, kann eine übermäßige Verknüpfung oder Verknüpfung mit unerwünschten Feldern einen erheblichen Einfluss auf die Analyse haben.

## Unterschiede zwischen Verknüpfungen und Datenverschmelzung

Die Datenverschmelzung bildet eine herkömmliche Linksverknüpfung nach. Der wichtigste Unterschied zwischen beiden ist der Zeitpunkt der Verknüpfung im Hinblick auf die Aggregation. Eine Zusammenführung kombiniert die Daten und aggregiert sie dann. Eine Verschmelzung aggregiert und kombiniert dann die Daten.

### Linksverknüpfung

Wenn Sie Daten mit einer Linksverknüpfung kombinieren, wird eine Abfrage an die Datenbank gesendet, in der die Verknüpfung erfolgt. Eine Linkszusammenführung liefert alle Zeilen der linken Tabelle und alle entsprechenden Zeilen der rechten Tabelle. Die Ergebnisse der Verknüpfung werden dann an Tableau zurückgesendet und dort aggregiert.

Eine Linkszusammenführung übernimmt alle Zeilen aus der linken Tabelle. Die gemeinsamen Spalten sind **Benutzer-ID** und **Patron-ID**; wenn es entsprechende Informationen aus der rechten Tabelle gibt, werden die Daten zurückgegeben. Andernfalls steht dort eine Null.

![Eine Tabelle, die Benutzer-IDs, Bezirke, Ebenen und Typen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_left.png) ![Ein Venn-Diagramm mit zwei Kreisen, einem blauen und einem weißen.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn.png) ![Eine Tabelle, in der Filiale, Benutzer-ID, Bezirk und Ebene angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_right.png) ![Gleichheitszeichen-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/blending_equal.png) ![Eine Tabelle, die Benutzer-IDs, Bezirke, Ebenen, Zweigstellen und Typen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_joinleftright.png)

Angenommen, Sie haben die gleichen Tabellen, kehren aber die Reihenfolge um. Diese neue Linkszusammenführung führt zu unterschiedlichen Ergebnissen. Auch hier übernimmt eine Linkszusammenführung alle Daten aus der neuen linken Tabelle, ignoriert aber im Wesentlichen eine Zeile aus der rechten Tabelle. Die Datenzeile für Benutzer-ID = 4 wird nicht berücksichtigt, da es in der linken Tabelle keine Zeile für Patron-ID = 4 gibt.

![Eine Tabelle, in der Filiale, Benutzer-ID, Bezirk und Ebene angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_right.png) ![Ein Venn-Diagramm mit zwei Kreisen, einem blauen und einem weißen.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn.png) ![Eine Tabelle, die Benutzer-IDs, Bezirke, Ebenen und Typen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_left.png) ![Gleichheitszeichen-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/blending_equal.png) ![Eine Tabelle, die Benutzer-IDs, Bezirke, Ebenen, Zweigstellen und Typen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_joinrightleft.png)

### Datenverschmelzung

Wenn Sie Daten per Datenverschmelzung kombinieren, wird eine Abfrage für jede Datenquelle im Arbeitsblatt an die Datenbank gesendet. Die Ergebnisse der Abfragen werden als aggregierte Daten an Tableau zurückgesendet und in der Visualisierung gemeinsam dargestellt.

**Hinweis**: Die Aggregation von Kennzahlen ist einfach – wir können die Summe, den Durchschnitt, das Maximum oder eine andere Aggregation einer Zahl problemlos vornehmen. Kennzahlwerte werden aggregiert, abhängig davon, wie das Feld in der Ansicht aggregiert wird. Allerdings müssen alle Felder aus einer sekundären Datenquelle aggregiert werden. Wie funktioniert das bei Dimensionen? Dimensionswerte werden mit der Aggregatfunktion ATTR aggregiert, die einen Einzelwert für alle Zeilen der sekundären Datenquelle zurückgibt. Wenn in diesen Zeilen mehrere Werte enthalten sind, wird ein Sternchen (\*) angezeigt. Dies kann als „es gibt mehrere Werte in der sekundären Datenquelle für diese Kennzeichung in der Ansicht“ interpretiert werden.

Die Ansicht verwendet alle Werte aus der primären Datenquelle (fungiert als linke Tabelle) und die entsprechenden Zeilen aus der sekundären Datenquelle (rechte Tabelle) basierend auf dem/den Verknüpfungsfeld(ern).

Angenommen, Sie verfügen über folgende Tabellen. Wenn die Verknüpfungsfelder **Benutzer-ID** und **Patron-ID** sind, können aus folgenden Gründen nicht alle Werte ein Teil der resultierenden Tabelle sein:

- Eine Zeile in der linken Tabelle hat keine entsprechende Zeilenübereinstimmung in der rechten Tabelle, wie der Nullwert in den Ergebnissen zeigt.
- In den Zeilen der rechten Tabelle gibt es mehrere korrespondierende Werte, wie das Sternchen (\*) in den Ergebnissen anzeigt.

![Eine Tabelle, die Benutzer-IDs, Bezirke, Ebenen und Typen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_left.png) ![Kettenglied-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/blending_link.png) ![Eine Tabelle, in der Filiale, Benutzer-ID, Bezirk und Ebene angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_right.png) ![Gleichheitszeichen-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/blending_equal.png) ![Eine Tabelle mit Informationen zu Benutzer-ID, Bezirk, Ebene, Zweigstelle und Typ.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_blendleftright.png)

Wenn es sich um Kennzahlen handelt, werden diese ebenfalls aggregiert, wie unten gezeigt:

![Eine Tabelle, die Benutzer-IDs, Bezirke, Ebenen und Typen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_left.png) ![Kettenglied-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/blending_link.png) ![Zwei Tabellen mit einem Pfeil, der anzeigt, dass die Tabellenwerte verschmolzen werden.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_blendingagg.png) ![Gleichheitszeichen-Symbol.](/tableau/current/de-de/public/desktop/de-de/Img/blending_equal.png) ![In einer Tabelle werden Benutzer-IDs, Bezirke, Ebenen, Typen, Zweigstellen und Bußgelder angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/blending_venn_blendingfinal.png)

> [!IMPORTANT]
> 
> Wichtig: Ein Sternchen (\*) in einer Ansicht mit verschmolzenen Daten weist auf mehrere Werte hin. Dies kann gelöst werden, indem sichergestellt wird, dass es in der sekundären Datenquelle für jede Kennzeichnung in der primären Datenquelle nur einen übereinstimmenden Wert gibt, möglicherweise durch den Austausch der primären und sekundären Datenquellen. Weitere Informationen dazu finden Sie im Abschnitt [Problembehandlung bei der Datenverschmelzung](https://help.tableau.com/current/public/desktop/de-de/multipleconnections_troubleshooting.htm).

## Datenverschmelzung auf einen Blick

- Die Datenverschmelzung erfolgt auf einer Blatt-für-Blatt-Basis.
- Die Reihenfolge, in der die Felder verwendet werden, bestimmt, welche Datenquelle die primäre gegenüber der sekundären Datenquelle ist.
- Die primäre Datenquelle ist mit einem blauen Häkchen gekennzeichnet, alle sekundären Datenquellen und Felder aus sekundären Datenquellen sind orange markiert.
- Verknüpfungsfelder können automatisch anhand von gemeinsamen Feldnamen ermittelt werden, oder die Verschmelzungsbeziehung kann manuell erstellt werden.
- Die Datenzusammenführung verhält sich ähnlich wie bei einer Linkszusammenführung, was dazu führen kann, dass Daten aus der sekundären Datenquelle fehlen.
- Es können Sternchen (\*) erscheinen. Dies weist auf mehrere Dimensionswerte in einer einzigen Kennzeichnung hin, da Datenverschmelzung aggregierte Ergebnisse übernimmt und in der Ansicht kombiniert.
- Eine sekundäre Datenquelle kann verwendet werden, um die Feldwerte in einer primären Datenquelle wiederherzustellen. Weitere Informationen finden Sie unter [Durchführen eines Aliasing für Feldwerte mithilfe der Datenverschmelzung](https://help.tableau.com/current/public/desktop/de-de/multipleconnections_edit_primary_aliases.htm).

### Beschränkungen der Datenverschmelzungen

- Es gibt einige Beschränkungen der Datenverschmelzung hinsichtlich nichtadditiver Aggregationen wie COUNTD, MEDIAN und RAWSQLAGG. Weitere Informationen dazu finden Sie im Abschnitt [Problembehandlung bei der Datenverschmelzung](https://help.tableau.com/current/public/desktop/de-de/multipleconnections_troubleshooting.htm)
- Verschmolzene Datenquellen können nicht als Einheit veröffentlicht werden. Veröffentlichen Sie stattdessen jede Datenquelle separat (auf demselben Server) und verschmelzen Sie dann die veröffentlichten Datenquellen.
- Daten aus sekundären Datenquellen müssen in Berechnungen immer aggregiert werden.
- Wenn Sie eine Cube-Datenquelle mischen, muss sie die primäre Datenquelle sein.

## Andere Artikel in diesem Abschnitt