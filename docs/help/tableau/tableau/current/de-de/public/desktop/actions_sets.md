---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e967ca43b3801d792b5f7a9592d56df30534d04d72e3b1922bed2a477031212
title: Satzaktionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/actions_sets.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/actions_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b45d5ed2d9983b46751a38a6b4f665efd79f2b2629a6e7886421c711295d7482
description: Create set actions to enable users to interact directly with a viz or dashboard to control aspects of their analysis.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Satzaktionen

Verwenden Sie Satzaktionen, damit Ihr Publikum direkt mit einer Viz oder einem Dashboard interagieren kann, um Aspekte seiner Analyse zu steuern. Wenn jemand Markierungen in der Ansicht auswählt, können Aktionen der Sätze die Werte in einem Satz ändern. Beispiele für die mögliche Verwendung von Satzaktionen finden Sie unter [Beispiele für Satzaktionen](#Examples).

![Abbildung zeigt das Dashboard, das festgelegte Aktionen verwendet. Ein Benutzer wählt eine Markierung in einem Teil des Dashboards aus, um die Werte zu steuern, die in einem anderen Teil des Dashboards angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/setactions_overview.gif)

Satzaktionen übernehmen einen bestehenden Satz und aktualisieren die in diesem Satz enthaltenen Werte basierend auf Benutzeraktionen in einer Viz. Sie können festlegen, dass die Satzaktion Folgendes beinhalten soll:

- ein oder mehrere Quellblätter, für die sie gilt.
- das Benutzerverhalten, durch das die Aktion ausgeführt wird (mit der Maus auf etwas zeigen, Auswählen oder Menü).
- den Zielsatz (Datenquelle und zu verwendender Satz).
- die ausgeführte Aktion, wenn die Auswahl aufgehoben wird.

Zum Ändern oder Beeinflussen einer Visualisierung muss der in der Aktion referenzierte Satz auf irgendeine Art und Weise in der Visualisierung verwendet werden. Verwenden Sie den Satz beispielsweise in einer Berechnung oder in einem Container oder der Markierungskarte.

Sie können Satzaktionen in Tableau Desktop, Tableau Cloud und Tableau Server erstellen. Satzaktionen können jedoch nicht mit [Storys](https://help.tableau.com/current/public/desktop/de-de/stories.htm) verwendet werden.

## Allgemeine Schritte für Satzaktionen

1. Erstellen Sie einen oder mehrere Sätze. Die von Ihnen erstellten Sätze werden der momentan ausgewählten Datenquelle zugeordnet. Einzelheiten zum Erstellen von Sätzen finden Sie unter [Erstellen von Sätzen](https://help.tableau.com/current/public/desktop/de-de/sortgroup_sets_create.htm).
2. Erstellen Sie eine [Satzaktion](#Create), die einen der von Ihnen erstellten Sätze verwendet. Sie können mehrere Satzaktionen für verschiedene Zwecke erstellen.
3. Erstellen Sie ein berechnetes Feld, von dem der Satz verwendet wird. Einzelheiten zum Erstellen berechneter Felder finden Sie unter [Erstellen eines berechneten Felds](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_create.htm#Create).
4. Erstellen Sie eine Visualisierung, für die ein durch eine Satzaktion referenzierter Satz verwendet wird. Wenn Sie beispielsweise ein berechnetes Feld erstellen, von dem der Satz verwendet wird, erstellen Sie die Ansicht mit dieser Berechnung. Sie können den Satz auch zu "Farbe" auf der Karte "Markierungen" ziehen.
5. Testen Sie die Satzaktion, und passen Sie die Einstellungen nach Bedarf an, um das gewünschte Verhalten für Ihre Zielgruppe zu erreichen.

**Erste Schritte**: Eine Übersicht über das, was Sie zum Erstellen von Satzaktionen benötigen, finden Sie unter [Auf die Plätze, fertig, los: Alles, was Sie wissen müssen, um mit Satzaktionen zu beginnen](http://www.lindseypoulter.com/2018/12/18/getsetgo/) auf dem [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/)\-Blog.

## Erstellen einer Satzaktion

1. Wählen Sie in einem Arbeitsblatt Arbeitsblatt > Aktionen aus. Wählen Sie in einem Dashboard Dashboard > Aktionen aus.
2. Klicken Sie im Dialogfeld "Aktionen" auf Aktion hinzufügen, und wählen Sie dann Satzwerte ändern aus.
    
    ![Dialogfeld "Aktionen" mit angeklickter Schaltfläche "Aktion hinzufügen" und Aktion "Werte ändern“ ausgewählt, um eine festgelegte Aktion zu erstellen.](/tableau/current/de-de/public/desktop/de-de/Img/Actions_dialog.png)
3. Geben Sie im Dialogfeld Satzaktion hinzufügen/bearbeiten einen aussagekräftigen Namen für die Aktion an.
4. Wählen Sie ein Quellblatt oder eine Datenquelle aus. Standardmäßig ist das aktuelle Blatt ausgewählt. Wenn Sie eine Datenquelle oder ein Dashboard auswählen, können Sie darin einzelne Blätter auswählen.
    
    ![Dialogfeld "Festgelegte Aktion hinzufügen oder bearbeiten" mit verschiedenen Einstellungen für Festlegen von Aktionen.](/tableau/current/de-de/public/desktop/de-de/Img/Edit_Set_Action_dialog1.png)
5. Legen Sie fest, wie Benutzer die Aktion ausführen sollen.
    
    - Mit der Maus zeigen: Die Aktion wird ausgeführt, wenn ein Benutzer mit dem Mauszeiger auf eine Markierung in der Ansicht zeigt.
    - Auswählen: Die Aktion wird ausgeführt, wenn ein Benutzer auf eine Markierung in der Ansicht klickt. Diese Option eignet sich gut für Satzaktionen.
    - Menü: Die Aktion wird ausgeführt, wenn ein Benutzer mit der rechten Maustaste (Strg+Mausklick auf einem Mac) auf eine ausgewählte Markierung in der Ansicht klickt und dann eine Option im Kontextmenü auswählt.
6. Geben Sie den Zielsatz an. Wählen Sie zunächst die Datenquelle und dann den Satz aus.
    
    Die Sätze, die in dem Zielsatz zur Verfügung stehen, stammen aus der ausgewählten Datenquelle oder den Sätzen, die in der Arbeitsmappe für diese Datenquelle erstellt wurden.
    
    ![Dialogfeld "Festgelegte Aktion hinzufügen oder bearbeiten" mit verschiedenen Einstellungen für Festlegen von Aktionen.](/tableau/current/de-de/public/desktop/de-de/Img/Edit_Set_Action_dialog2.png)
    
    In diesem Beispiel wird für den Zielsatz _Globaler Superstore 2016_ als Datenquelle und _Bestellungen mit hohen Versandkosten_ als Satz verwendet.
7. Geben Sie an, was geschieht, wenn die Aktion in der Ansicht ausgeführt wird:
    
    - **Werte dem Satz zuweisen**: Ersetzt alle Werte in dem Satz durch die ausgewählten Werte.
    - **Werte dem Satz hinzufügen**: Fügt dem Satz einzeln ausgewählte Werte hinzu.
    - **Werte aus Satz entfernen**: Entfernt einzeln ausgewählte Werte aus dem Satz.

**Hinweis:** Wenn Sie in dem Dialogfeld „Satzaktion“ die Option **Werte dem Satz hinzufügen** oder **Werte aus Satz entfernen** auswählen, werden die Werte, die auf der Registerkarte „Allgemein“ der Definition des Satzes ausgewählt sind, geändert, so wie es bei **Werte dem Satz zuweisen** der Fall ist. Dies ist der Unterschied zu den Funktionen **Hinzufügen zu** und **Entfernen aus**, die nur im Erstellungsmodus über das Kontextmenü des Satzes in der Quickinfo verfügbar sind. Letztere vereinigt oder entfernt Werte in und aus dem Satz, nachdem die angegebene Bedingung angewendet wurde.

9. Geben Sie an, was geschieht, wenn die Auswahl in der Ansicht aufgehoben wird.
    
    - **Festgelegte Werte beibehalten**: Die aktuell im Satz festgelegten Werte bleiben unverändert bestehen.
    - **Alle Werte dem Satz hinzufügen**: Alle möglichen Werte werden dem Satz hinzugefügt.
    - **Alle Werte aus Satz entfernen**: Zuvor ausgewählte Werte werden aus dem Satz entfernt.
10. Klicken Sie auf OK, um die Änderungen zu speichern und zu der Ansicht zurückzukehren.
11. Testen Sie die Satzaktion, indem Sie mit der Visualisierung interagieren. Optimieren Sie einige der Einstellungen für die Aktion, um das Auswahlverhalten nach Bedarf anzupassen.

## Beispiele für Satzaktionen

Die folgenden Beispiele demonstrieren lediglich einige Verwendungsmöglichkeiten von Satzaktionen. Um ihnen folgen zu können, müssen Sie mit dem Erstellen und Verwenden von Sätzen und berechneten Feldern vertraut sein. Einzelheiten dazu finden Sie unter [Erstellen von Sätzen](https://help.tableau.com/current/public/desktop/de-de/sortgroup_sets_create.htm) und [Erstellen eines berechneten Felds](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_create.htm#Create).

**Weitere Informationen:** Weitere ausführliche Beispiele für die Verwendung der in Tableau gezeigten Satzaktionen finden Sie unter:

- [8 Möglichkeiten, mit Satzaktionen einem visuellen Publikum leistungsstarke neue Vergleiche zu bringen](https://www.tableau.com/de-de/about/blog/2018/11/8-ways-bring-powerful-new-comparisons-viz-audiences-set-actions-97207) im [Tableau-Blog](https://www.tableau.com/de-de/about/blog).
- [8 analytische Konzepte, um mit Tableau Satzaktionen auszudrücken,](https://www.tableau.com/de-de/about/blog/2018/12/8-analytic-concepts-express-tableau-set-actions-99108) (Tableau-Blog)
- [Entwerfen erweiterter Analyseanwendungen mit Tableau-Satzaktionen](https://www.tableau.com/de-de/about/blog/2019/1/designing-advanced-analytics-applications-Tableau-set-actions-100554) (Tableau-Blog)
- Themen zu Satzaktionen auf dem [Data Viz Linds](http://www.lindseypoulter.com/category/how-to/)\-Blog
- Beispiele für Satzaktionen auf der Website [Art of the Vizable](https://www.artofthevizable.com/#) ("Kunst des Sichtbarmachens") von TabLabs.

**Sehen Sie sich ein Video an**:

- [Auf die Plätze, fertig, Action!](https://youtu.be/rs8VpWXxhsI) (1 Stunde)
- [Sets Appeal](https://youtu.be/MwNpmHCl19E) (1 Stunde)
- [Jenseits von Satzaktionen | Interaktive Statistik](https://youtu.be/3cwTcKlRLjw) (1 Stunde)

### Proportionales Bürsten

Ein klassischer Anwendungsfall für Satzaktionen ist das proportionale Bürsten. Informationen dazu finden Sie unter [How to do proportional highlighting with set actions](https://www.tableau.com/de-de/about/blog/2018/8/how-do-proportional-highlighting-set-actions-latest-tableau-beta-92168) (Vorgehensweise zum proportionalen Hervorheben mit Satzaktionen) im [Tableau-Blog](https://www.tableau.com/de-de/about/blog) und unter [Tableau Set Actions](https://www.theinformationlab.com/2018/08/13/tableau-set-actions/) (Tableau-Satzaktionen) im [The Information Lab-Blog](https://www.theinformationlab.com/category/blog/) (zusammen mit anderen Beispielen).

![Beispiel "Festlegen von Aktionen", das das proportionale Bürsten in einem Dashboard zeigt. Durch Klicken auf einen Balken in der Ansicht wird der Anteil der Werte im anderen Balkendiagramm angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_pb7.gif)

Beispieldetails zum proportionalen Bürsten

In diesem Beispiel wird die Datenquelle "Beispiel – Superstore" verwendet. Diese Satzaktion ändert die Farbe von Markierungen basierend auf dem Anteil der Markierung, der sich in- oder außerhalb des Satzes befindet.

1. Stellen Sie eine Verbindung zu Daten **Beispiel – Superstore** in Tableau Desktop her.
2. Ziehen Sie in einem neuen Blatt die Kennzahl **Umsatz** zu "Spalten", und ziehen Sie die Dimension **Segment** zu "Zeilen".
    
    ![Felder, mit denen eine Visualisierung nach Umsatz nach Segment erstellt wird.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_pb1.png)
3. Ziehen Sie in einem weiteren leeren Blatt die Kennzahl **Umsatz** zu "Spalten", und ziehen Sie die Dimension **Unterkategorie** zu "Zeilen".
    
    ![Felder, die zum Erstellen einer Visualisierung für Verkäufe nach Unterkategorien verwendet werden.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_pb2.png)
4. Erstellen Sie für die Dimension "Segment" einen Satz mit der Bezeichnung _Segmentsatz_.
    
    ![Klicken Sie mit der rechten Maustaste auf das Feld Segment, wählen Sie Erstellen und dann Festlegen.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_pb3.png)
5. Ziehen Sie in dem Blatt, in dem der "Umsatz" nach "Unterkategorie" angezeigt wird, den "Segmentsatz" zu "Farbe" auf der Karte "Markierungen".
    
    !["Segmentsatz", der auf der Eigenschaft „Farbe" in der Karte "Markierungen" platziert ist.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_pb4.png)
    
    Tauschen Sie die Farben aus, die für die Anzeige von Markierungen IN oder OUT des Satzes verwendet werden.
    
    ![Beispiel einer Satzaktion mit Farbformatierung.](/tableau/current/de-de/public/desktop/de-de/Img/actions_sets_editcolors.gif)
6. Erstellen Sie ein neues Dashboard. Ziehen Sie beide Blätter in das Dashboard.
    
    Wählen Sie im Menü Dashboard die Option Aktionen aus. Klicken Sie auf Aktion hinzufügen, und wählen Sie dann Satzwerte ändern aus.
    
    ![Öffnen Sie das Dialogfeld Aktionen im Menü Dashboards.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_pb5.png)
7. Konfigurieren Sie die Aktion mit den folgenden Einstellungen:
    
    ![Benennen Sie die Aktion "Proportionales Bürsten", wählen Sie das Dashboard und beide Blätter aus, führen Sie die Aktion "Auswählen" aus, setzen Sie "Zielmenge" auf "Superstore-Datenbank" und "Segmentmenge", setzen Sie "Auswahl löschen" auf "Alle Werte zur Menge hinzufügen".](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_pb6.png)
8. Klicken Sie auf OK, um die Änderungen zu speichern und zu der Ansicht zurückzukehren.
9. Testen Sie die Satzaktion, indem Sie für die einzelnen Segmente auf die Markierungen klicken.

### Asymmetrischer Drilldown

Bei komplexeren Interaktionen können Satzaktionen auch über mehrere Sätze hinweg verwendet werden. Wenn ein Datensatz hierarchische Informationen enthält (z. B. Kategorie, Unterkategorie und Hersteller), werden durch einen Drilldown-Vorgang in der Hierarchie normalerweise alle auf einer bestimmten Ebene befindlichen Werte erweitert. Sie können jedoch Satzaktionen für einen asymmetrischen Drilldown verwenden, sodass nur die nächste Hierarchiestufe für den ausgewählten Wert geöffnet wird.

![Beispiel Festlegen von Aktionen.](/tableau/current/de-de/public/desktop/de-de/Img/set-actions-demo-asymdrill.gif)

Beispieldetails für einen asymmetrischen Drilldown

In diesem Beispiel wird die Datenquelle **Beispiel – Superstore** verwendet.

Hier werden Satzaktionen in Kombination mit zwei berechneten Feldern verwendet, um eine asymmetrische Drilldown-Erfahrung zu erstellen.

1. Erstellen Sie für das Feld "Kategorie" einen Satz mit der Bezeichnung _Kategoriesatz_.
    
    Wählen Sie eine beliebige Kategorie als Mitglied bzw. Element dieses Satzes aus. Die Mitgliedschaft ist temporär und wird von der Satzaktion überschrieben.
2. Erstellen Sie ein berechnetes Feld mit der Bezeichnung _Asymmetrische Unterkategorie_.
    
    Klicken Sie mit der rechten Maustaste in den Datenbereich, und wählen Sie dann Berechnetes Feld erstellen aus.
    
    Geben Sie die folgenden Berechnung ein:
    
    `IF [Category set] THEN [Sub-Category] ELSE [Category] END`
    
    ![Berechnungsfenster mit Berechnung.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_ad1.png)
    
    Wenn die Kategorie der Markierung bzw. Markierungen in der Ansicht im Kategoriesatz enthalten ist, gibt die Berechnung Unterkategorien für diese Kategorie zurück. Andernfalls gibt sie erneut die Kategorie zurück.
    
    Der Satz wird in der Ansicht noch nicht verwendet, und ihm ist keine Aktion zugeordnet, daher ist er momentan statisch.
3. Erstellen Sie die Ansicht, indem Sie die Felder "Kategorie", "Asymmetrische Unterkategorie" und "Asymmetrischer Hersteller" zu "Zeilen" ziehen (in dieser Reihenfolge). Ziehen Sie dann das Feld **Umsatz** zu „Text“ auf der Markierungskarte.
    
    ![Beispiel Festlegen von Aktionen.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_ad3.png)
4. Erstellen einer Satzaktion
    
    Wählen Sie im Menü "Arbeitsblatt" die Option Aktionen aus. Klicken Sie auf Aktion hinzufügen, und wählen Sie dann Satzwerte ändern aus.
    
    Benennen Sie die Aktion _Asymmetrischer Drill zu Unterkategorie_.
    
    ![Dialogfeld "Aktion hinzufügen" mit Einstellungen hinzufügen.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_ad4.png)
    
    Wählen Sie die folgenden Optionen:
    
    - Quellblätter: Stellen Sie sicher, dass nur das aktuelle Blatt ausgewählt ist.
    - Ausführen der Aktion bei: Wählen Sie Auswählen aus. Dadurch wird die Aktion angewendet, wenn der Benutzer eine oder mehrere Markierungen in der Ansicht auswählt.
    - Zielsatz: Wählen Sie in der ersten Dropdown-Liste die aktuelle Datenquelle und in der zweiten Dropdown-Liste den Kategoriesatz aus.
    - Löschen der Auswahl: Wählen Sie Alle Werte aus Satz entfernen aus.
    
    Klicken Sie auf OK, um Ihre Änderungen zu speichern.
5. Testen Sie die Satzaktion.
    
    Wenn Sie in der Ansicht auf eine Kopfzeile oder Markierung klicken, wird die Ansicht auf die nächste Ebene erweitert. Beim Klicken auf eine Kategorieleiste werden die zugehörigen Unterkategorien erweitert.

### Farbskalierung

Die Farbwerte in einer Visualisierung können häufig durch Ausreißer verzerrt werden. Wenn ein Land einen deutlich höheren Wert als andere Länder aufweist, kann die Nuance der Unterschiede zwischen diesen nicht extremen Werten verloren gehen.

Mithilfe einer Satzaktion können die Werte in einem Ländersatz basierend darauf, was in der Visualisierung ausgewählt wird, aktualisiert werden. Dieser Satz wird dann ein einem berechneten Feld verwendet, das den Wert der relevanten Kennzahl für nur die Länder in diesem Satz berechnet, und dieses berechnete Feld wird auf „Farbe“ abgelegt. Wenn nun Länder in der Karte ausgewählt werden, basiert die Farbpalette ausschließlich auf diesen Ländern, und die visuellen Unterschiede zwischen diesen Werten sind deutlicher erkennbar.

![Beispiel für die Auswahl einer Teilmenge von Markierungen in der Weltkarte. Der Farbwertbereich ändert sich je nach Auswahl.](/tableau/current/de-de/public/desktop/de-de/Img/actions_sets_colorscaling.gif)

Beispieldetails zur Farbskalierung

In diesem Beispiel wird die [Datenquelle "Globaler Superstore"](http://www.tableau.com/sites/default/files/training/global_superstore.zip) verwendet.

1. Erstellen Sie für das Feld "Land" einen Satz mit der Bezeichnung _Ländersatz_. Wählen Sie ein beliebiges Land aus, das ein Element dieses Satzes sein soll. Die Mitgliedschaft ist temporär und wird von der Satzaktion überschrieben.
2. Erstellen Sie ein berechnetes Feld mit der Bezeichnung _Versandkosten für Land_.
    
    Klicken Sie mit der rechten Maustaste in den Datenbereich, und wählen Sie dann Berechnetes Feld erstellen aus.
    
    Geben Sie die folgenden Berechnung ein:
    
    `IF [Country set] THEN ([Shipping Cost]) END`
    
    ![Berechnungsfenster mit Berechnung.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_cs1.png)
    
    Wenn das Land der Markierung(en) in der Ansicht im Ländersatz enthalten ist, gibt die Berechnung die Versandkosten zurück. Andernfalls erfolgt keine Aktion ihrerseits.
    
    Das berechnete Feld bindet den Satz an die Ansicht.
3. Doppelklicken Sie auf die Dimension **Land**, um automatisch eine Karte zu erstellen.
4. Ziehen Sie "Versandkosten für Land" auf der Karte "Markierungen" zu "Farbe". Die Karte sollte automatisch aktualisiert und in eine gefüllte Karte umgewandelt werden.
    
    ![Weltkarte mit Land Versandkosten auf Farbe.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_cs2.png)
5. Erstellen Sie die Satzaktion: _Farbskalierung für Land_.
    
    Wählen Sie im Menü "Arbeitsblatt" die Option Aktionen aus. Klicken Sie auf Aktion hinzufügen, und wählen Sie dann Satzwerte ändern aus.
    
    Benennen Sie die Aktion mit _Farbskalierung für Land_.
    
    ![Dialogfeld "Aktion festlegen" bearbeiten.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_cs3.png)
    
    Wählen Sie die folgenden Optionen:
    
    - Quellblätter: Wählen Sie nur das aktuelle Blatt aus.
    - Aktion ausführen bei: Wählen Sie Auswählen aus. Dadurch wird die Aktion angewendet, wenn der Benutzer eine oder mehrere Markierungen in der Ansicht auswählt.
    - Zielsatz: Wählen Sie in der ersten Dropdown-Liste die aktuelle Datenquelle und in der zweiten Dropdown-Liste den Kategoriesatz aus.
    - Löschen der Auswahl: Wählen Sie Alle Werte dem Satz hinzufügen aus.
6. Klicken Sie auf OK, um Ihre Änderungen zu speichern.
7. Testen Sie die Satzaktion.
    
    Wenn Sie eine Markierung oder eine Gruppe von Markierungen in der Ansicht auswählen, wird die Farbpalette für diese Markierungen aktualisiert, und nicht für den gesamten Datensatz.

### Relative Daten

Das Dashboard-Beispiel beinhaltet mehrere Berechnungen des relativen Datums. Das Dashboard zeigt basierend auf einem Zieldatum Folgendes an: den Unterschied zum Vortag, die prozentuale Änderung zum selben Monat des Vorjahres, den Jahresumsatz bis heute für das aktuelle Jahr und den Jahresumsatz bis heute für das Vorjahr.

Die Satzaktion in diesem Dashboard aktualisiert das Zieldatum und die Berechnungen des relevanten Datums in Reaktion auf das Klicken auf eine Markierung in einer Zeitachse durch einen Benutzer.

![Beispiel, das zeigt, wie das Klicken auf ein Datum in der Zeitleiste andere Teile des Dashboards aktualisiert.](/tableau/current/de-de/public/desktop/de-de/Img/actions_sets_relativedate.gif)

Beispieldetails für das relative Datum

In diesem Beispiel wird die [Datenquelle "Globaler Superstore"](http://www.tableau.com/sites/default/files/training/global_superstore.zip) verwendet.

Die Satzaktion in diesem Beispiel wird auf die „Zeitachse“ angewendet und verwendet dieses Blatt dann, um zu steuern, was in dem Dashboard geschieht. Wenn ein Benutzer in der Zeitachsenansicht eine Markierung auswählt, aktualisiert die Satzaktion den Satz "Ausgewähltes Datum" mit einem einzelnen Datenwert.

In diesem Beispiel:

- Im Feld "Bestelldatum" wird ein Satz mit der Bezeichnung "Ausgewähltes Datum" erstellt.
- Die Satzaktion „Zieldatum aktualisieren“ aktualisiert den Satz „Ausgewähltes Datum“ so, dass das Datum der ausgewählten Markierung der einzige Wert in dem Satz ist.
- Das berechnete Feld „Zieldatum“ entnimmt den Datumswert aus dem Satz „Ausgewähltes Datum“. Dieses berechnete Feld wird von anderen relativen Datumsberechnungen in der Visualisierung verwendet.
- Jedes Blatt im Dashboard verwendet berechnete Felder, um seine Werte zu aktualisieren.

**Hinweis**: Da dieses Beispiel komplexer ist, liefert die Beschreibung unten eine Zusammenfassung der wichtigsten Schritte und relevanten Einstellungen, anstatt auf spezifische Details einzugehen.

Einstellungen im Blatt "Zeitachse"

Der "Umsatz" befindet sich unter "Zeilen". Unter "Detail" wird ein berechnetes Feld mit der Bezeichnung "Zieldatum" positioniert, damit es für die Referenzlinie zur Verfügung steht.

![Das Verkaufsfeld wird im Regal "Zeilen" platziert. Berechnetes Feld "Zieldatum" auf "Detail" platziert.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_rd2.png)

**Ab Tableau 2020.2**: Das oben gezeigte Bild enthält noch nicht die neuesten Änderungen bei der Benutzeroberfläche. Für jede Tabelle oder jeden Ordner im Datenbereich trennt eine graue Linie Dimensionen (über der Zeile) und Kennzahlen (unter der Zeile). Die Beschriftungen "Dimensionen" und "Kennzahlen" werden im Datenbereich nicht mehr verwendet.

Das "Bestelldatum" befindet sich als "Genaues Datum" unter "Spalten".

![Bestelldatum im Regal "Spalten". Klicken Sie in der Ansicht mit der rechten Maustaste auf das Feld Bestelldatum, um den Datumstyp auf "Genaues Datum" festzulegen.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_rd4.png)

Die Referenzlinie wird auf das Feld "Bestelldatum" angewendet und ist als "Minimales Zieldatum" festgelegt.

![Referenzzeile für das Feld Bestelldatum Die Referenzzeile ist auf das Minimum des Zieldatums festgelegt.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_rd3.png)

Auf dieses Blatt wird eine Satzaktion angewendet, mit deren Hilfe der Satz "Ausgewähltes Datum" basierend auf der in der Ansicht ausgewählten Markierung aktualisiert wird.

![Legen Sie eine Aktion fest, die auf das ausgewählte Datum basierend auf der ausgewählten Markierung angewendet wird.](/tableau/current/de-de/public/desktop/de-de/Img/actions_set_rd1.png)