---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1798826d92bff219d750c695f62e45e4da513f9bbaa3ea4eb4bbe359f06c8ba8
title: Verwenden von Datenfeldern im Datenbereich
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/datafields_understanddatawindow.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/datafields_understanddatawindow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: faf664f185116a3dda6ab112f21b97581b9c2525be2f1e5000ba63b826937948
description: Work with the Data pane, including auto-created fields like Measure Names and generated Latitude.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Datenfeldern im Datenbereich

Tableau zeigt Datenquellenverbindungen und Datenfelder für die Arbeitsmappe im Datenbereich auf der linken Seite des Arbeitsbereichs an.

**Hinweis**: Details zum Einstieg in die Erstellung von Visualisierungen finden Sie unter [Erste Schritte](https://help.tableau.com/current/pro/desktop/de-de/gettingstarted_overview.htm). Weitere Informationen zu den vielen verschiedenen Möglichkeiten, die Felder im Datenbereich anzupassen, finden Sie unter [Organisieren und Anpassen von Feldern im Datenbereich](https://help.tableau.com/current/pro/desktop/de-de/datafields_dwfeatures.htm) und [Bearbeiten der Standardeinstellungen für Felder](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties.htm).

## Bereiche des Datenbereichs

Nachdem Sie eine Verbindung zu Ihren Daten hergestellt und die Datenquelle erstellt haben, werden die Verbindungen und Felder auf der linken Seite der Arbeitsmappe im Datenbereich angezeigt. Einzelheiten zum Herstellen einer Verbindung mit Daten finden Sie unter [Verbinden mit und Vorbereiten von Daten](https://help.tableau.com/current/pro/desktop/de-de/data.htm).

Aktuelle Datenquellenverbindungen werden oben im Bereich Daten aufgeführt. Wenn mehr als eine Verbindung verfügbar ist, klicken Sie auf eine Verbindung, um diese auszuwählen und mit der Arbeit mit diesen Daten zu beginnen.

Sie erstellen Visualisierungen, indem Sie der Ansicht Felder aus dem Datenbereich hinzufügen. Einzelheiten dazu finden Sie unter [Erstellen einer Visualisierung durch Ziehen von Feldern in die Ansicht](https://help.tableau.com/current/pro/desktop/de-de/buildmanual_dragging.htm).

Felder können nach Tabelle (Nach Datenquellentabelle gruppieren) oder Ordner (Nach Ordner gruppieren) organisiert werden. Dimensionen werden für die einzelnen Tabellen oder Ordner über der grauen Linie angezeigt und Kennzahlen unterhalb der grauen Linie. In einigen Fällen enthalten Tabellen oder Ordner möglicherweise nur die Dimensionen oder Kennzahlen, mit denen begonnen werden soll.

- Berechnete Felder werden mit ihrem Ursprungsfeld aufgelistet, wenn alle Eingabefelder aus derselben Tabelle stammen.
- Sätze werden in der Tabelle mit ihrem Ursprungsfeld aufgeführt.
- Parameter sind global für die Arbeitsmappe und werden im Bereich „Parameter“ angezeigt.
- Felder, die nicht zu einer bestimmten Tabelle gehören, werden im allgemeinen Bereich unterhalb der Tabellen angezeigt. Dazu gehören: aggregierte Berechnungen, Berechnungen, die Felder aus mehreren Tabellen verwenden, "Kennzahlnamen" und "Kennzahlwerte".
- In Version 2024.2 und höher: Feldnamen werden im Datenbereich in hellgrauem Text angezeigt, wenn sie nicht zu Feldern gehören, die in der Ansicht verwendet werden. Sie können diese Felder weiterhin zur Analyse in der Visualisierung verwenden, jedoch werden bei der Analyse nicht verknüpfte Felder anders ausgewertet als verknüpfte Felder. Dieses Verhalten kann auftreten, wenn Sie [eine Datenquelle mit Multi-Fakten-Beziehungen verwenden](https://help.tableau.com/current/pro/desktop/de-de/datasource_mfr_multiple_base_tables.htm "Weitere Informationen finden Sie unter „Informationen zu Datenmodellen mit Multi-Fakten-Beziehungen“.").

Unter den Datenquellenverbindungen im Datenbereich befinden sich die Felder, die in der aktuell ausgewählten Datenquelle verfügbar sind. Sie können zwischen dem Datenbereich und dem Analysebereich in einem Arbeitsblatt wechseln. Details zum Analysebereich finden Sie unter [Anwenden der erweiterten Analyse auf eine Ansicht (Analysebereich)](https://help.tableau.com/current/pro/desktop/de-de/environ_workspace_analytics_pane.htm).

![Datenbereich mit Datenquellenverbindungen und Datenfeldern für die Arbeitsmappe.](/tableau/current/de-de/pro/desktop/de-de/Img/environ_data_pane_allfields.png)

Felder aus einer Datenquelle mit einer einzelnen Tabelle im Datenbereich

Der Datenbereich umfasst:

- **Dimensionsfelder**: Felder, die qualitative Werte (wie Namen, Datumsangaben oder geografische Daten) enthalten. Sie können Dimensionen verwenden, um die Details in Ihren Daten zu kategorisieren, zu segmentieren und anzuzeigen. Dimensionen wirken sich auf die Detailgenauigkeit in der Ansicht aus. Beispiele für Dimensionen sind Datumsangaben, Kundennamen und Kundensegmente.
- **Kennzahlfelder**: Felder, die numerische quantitative Werte enthalten, die gemessen werden können. Sie können Berechnungen auf sie anwenden und sie aggregieren. Wenn Sie eine Kennzahl in die Ansicht ziehen, wendet Tableau (standardmäßig) eine Aggregation auf diese Kennzahl an. Beispiele für Kennzahlen sind Umsatz, Gewinn, Anzahl der Angestellten, Temperatur und Frequenz.
    
    Weitere Informationen zu Dimensionen und Kennzahlen finden Sie unter [Dimensionen und Kennzahlen, blau und grün](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles.htm).
- **Berechnete Felder**: Wenn Ihre zugrunde liegenden Daten nicht sämtliche Felder enthalten, die Sie zur Beantwortung Ihrer Fragen benötigen, können Sie in Tableau unter Verwendung von Berechnungen neue Felder erstellen. Diese Felder werden als berechnete Felder bezeichnet und als Teil Ihrer Datenquelle gespeichert.
    
    Weitere Informationen zu berechneten Feldern finden Sie unter [Erstellen von benutzerdefinierten Feldern mit Berechnungen](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields.htm).
- **Sätze**: Teilmengen von Daten, die Sie definieren. Sätze sind benutzerdefinierte Felder, die auf vorhandenen Dimensionen und den von Ihnen angegebenen Kriterien basieren. Weitere Informationen finden Sie unter [Erstellen von Sätzen](https://help.tableau.com/current/pro/desktop/de-de/sortgroup_sets_create.htm).
    
    In diesem Teil des Datenbereichs werden in Tableau auch benannte Sätze von einem MS Analysis Services-Server oder einem Teradata OLAP-Connector angezeigt. Sie können mit diesen benannten Sätzen genauso wie mit anderen benutzerdefinierten Sätzen in Tableau interagieren.
- **Parameter**: Werte, die in Formeln als Platzhalter verwendet werden können oder die konstante Werte in berechneten Feldern und Filtern ersetzen. Weitere Informationen finden Sie unter [Erstellen von Parametern](https://help.tableau.com/current/pro/desktop/de-de/parameters_create.htm).

**Hinweis:** Bei Cube-Datenquellen (mehrdimensionalen Datenquellen) werden Felder beim Erstellen der Datenbank explizit als Dimensionen oder Kennzahlen definiert. Bei relationalen Datenquellen organisiert Tableau die Felder automatisch. In der Standardeinstellung sind Felder, die Text-, Datums- oder boolesche Werte enthalten, Dimensionen, während Felder, die numerische Werten enthalten, Kennzahlen sind.

In der Datenquelle definierte Feldnamen werden standardmäßig im Datenbereich angezeigt. Sie können Felder und Elementnamen umbenennen, Hierarchien erstellen und die Felder in Gruppen und Ordnern organisieren. Details finden Sie unter [Bearbeiten der Standardeinstellungen für Felder](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties.htm), [Organisieren und Anpassen von Feldern im Datenbereich](https://help.tableau.com/current/pro/desktop/de-de/datafields_dwfeatures.htm) und [Erstellen von Hierarchien](https://help.tableau.com/current/pro/desktop/de-de/qs_hierarchies.htm).

## Spalten werden zu Kennzahlen- und Dimensionsfeldern in der Ansicht

Datenquellen enthalten Felder. Für relationale Datenquellen, zu denen Sie eine Verbindung herstellen, werden die Felder anhand der Spalten einer Tabelle oder Ansicht bestimmt. Jedes Feld enthält ein eindeutiges Attribut der Daten wie Kundenname, Gesamtumsatz, Produkttyp usw.

Für Cube-Datenquellen (mehrdimensionale Datenquellen) werden die Felder anhand der Dimensionen und Kennzahlen eines Cubes bestimmt. Mehrdimensionale Datenquellen werden von Tableau nur unter Windows unterstützt.

Hier sehen Sie ein Beispiel für Felder aus einem Excel-Arbeitsblatt.

![Beispieldaten.](/tableau/current/de-de/pro/desktop/de-de/Img/sample_data1.png)

Wenn Sie in einem Arbeitsblatt mit der Erstellung einer Visualisierung beginnen, sind diese Spalten im Datenbereich in Form von Feldern verfügbar. Einzelheiten dazu finden Sie unter [Bereiche des Datenbereichs](#Areas).

Jedes Feld verfügt über einen Datentyp (den Sie bei Bedarf ändern können) und eine Rolle: diskrete Dimension, fortlaufende Dimension, diskrete Kennzahl oder fortlaufende Kennzahl. Einzelheiten dazu finden Sie unter [Datentypen](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles_datatypes.htm) und [Dimensionen und Kennzahlen, blau und grün](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles.htm).

Jedes Feld beinhaltet auch einige Standardeinstellungen (z. B. eine Standardaggregation). Einzelheiten dazu finden Sie unter [Bearbeiten der Standardeinstellungen für Felder](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties.htm) und [Datenaggregation in Tableau](https://help.tableau.com/current/pro/desktop/de-de/calculations_aggregation.htm).

## Von Tableau automatisch erstellte Felder

Der Datenbereich kann auch eine Reihe von Feldern enthalten, die nicht aus Ihren Originaldaten stammen: Kennzahlnamen und Kennzahlwerte, Anzahl Datensätze, Breitengrad und Längengrad.

### Kennzahlnamen und Kennzahlwerte

- Das Feld Kennzahlwerte enthält alle Kennzahlen in Ihren Daten, die in einem einzigen Feld mit kontinuierlichen Werten gesammelt werden. Ziehen Sie einzelne Kennzahlfelder aus der Karte "Kennzahlwerte", um sie aus der Ansicht zu entfernen.
- Das Feld Kennzahlnamen enthält die Namen aller Kennzahlen in Ihren Daten, die in einem einzigen Feld mit diskreten Werten gesammelt werden.

Weitere Informationen zur Verwendung von Kennzahlwerten und -namen in Visualisierungen finden Sie unter [Kennzahlwerte und Kennzahlnamen](https://help.tableau.com/current/pro/desktop/de-de/datafields_understanddatawindow_meavalues.htm).

### Tabellenzählung

Ab Tableau 2020.2 verfügt jede Tabelle in einer Datenquelle über das Feld Anzahl in Form von _NameofTable_(Zählung). Das Tabellenzählfeld ist ein automatisch generiertes berechnetes Feld.

ZÄHLUNG der Tabelle = SUMME der Zählung der Datensätze pro Tabelle

Um die Zählung für eine Tabelle anzuzeigen, ziehen Sie das Feld "Zählung" in die Ansicht. Um die Anzahl für alle Tabellen anzuzeigen, wählen Sie das Feld „Anzahl“ für jede Tabelle aus, und klicken Sie dann in „Zeig es mir!“ auf „Texttabelle“.  

Basierend auf dem Feld "Zählung" einer Tabelle können keine Berechnungen erstellt werden. Zudem ist es nur aggregatbasiert.

### Anzahl der Datensätze (vor Version 2020.2)

Möglicherweise wird das Feld „Anzahl der Datensätze“ angezeigt, wenn es in einer Visualisierung verwendet wird, die aus einer früheren Version von Tableau stammt.

In Versionen vor Tableau 2020.2 ist das Feld Anzahl der Datensätze ein automatisch generiertes berechnetes Feld, das auf den Wert "1" festgelegt ist. Diese Zahl wird mit jeder Zeile in der Datenquelle verknüpft. Wenn Sie der Ansicht das Feld „Anzahl der Datensätze“ hinzufügen, wird Ihnen die addierte Anzahl aller Zeilen in einer Datenquelle (die Anzahl der Datensätze) angezeigt. Sie können das Feld "Anzahl der Datensätze" verwenden, um schnelle Zahlenwerte der verschiedenen Dimensionswerte zu erhalten. Durch die Anzeige der Anzahl der Datensätze können Sie sehen, ob Ihre Datenverknüpfungen so wie von Ihnen erwartet arbeiten.

### Breitengrad und Längengrad (generiert)

Wenn Tableau Felder als geografische Felder interpretiert, die mit Karten verwendet werden können, geocodiert Tableau die Daten automatisch und fügt die Felder Breitengrad (generiert) und Längengrad (generiert) ein. Sie können diese Felder als Einblendung für Daten in Livekarten verwenden. Weitere Informationen zur Verwendung dieser Felder und zu den Best Practices hinsichtlich der Erstellung von Karten in Tableau finden Sie unter [Karten und geografische Datenanalyse in Tableau](https://help.tableau.com/current/pro/desktop/de-de/maps.htm) [Zuweisen geografischer Rollen](https://help.tableau.com/current/pro/desktop/de-de/maps_geographicroles.htm), [Von Tableau unterstützte Standortdaten zum Erstellen von Kartenansichten](https://help.tableau.com/current/pro/desktop/de-de/maps_data.htm),

## Ausführen allgemeiner Aufgaben im Datenbereich

Klicken Sie auf den Namen der Datenquellenverbindung im Datenbereich, **um eine Datenquellenverbindung für die Analyse auszuwählen**. Weitere Informationen finden Sie unter [Navigieren von Datenquellen im Bereich "Daten"](https://help.tableau.com/current/pro/desktop/de-de/multipleconnections_navigateconnections.htm).

![Ein Datenbereich, in dem die verbundene Datenquelle zu sehen ist.](/tableau/current/de-de/pro/desktop/de-de/Img/environment_datapane_selectds.png)

Um ein Kontextmenü für die Datenquelle anzuzeigen, klicken Sie im obersten Menü auf Daten, und wählen Sie dann die Datenquelle in der Liste aus. Weitere Informationen finden Sie unter [Bearbeiten von Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/howto_connect.htm).

Klicken Sie zum Suchen nach Feldern im Datenbereich auf das Lupensymbol, und geben Sie dann Text in das Textfeld ein. Weitere Informationen finden Sie unter [Suchen nach Feldern](https://help.tableau.com/current/pro/desktop/de-de/datafields_dwfeatures.htm#Find).

Klicken Sie zum Anzeigen der zugrunde liegenden Daten auf das Symbol Daten anzeigen, das sich oben im Bereich Daten befindet.

![Das Symbol "Daten anzeigen".](/tableau/current/de-de/pro/desktop/de-de/Img/View_Data_Icon.png)

Weitere Informationen finden Sie unter [Anzeigen von zugrunde liegenden Daten](https://help.tableau.com/current/pro/desktop/de-de/inspectdata_viewdata.htm).

![Das Fenster "Daten anzeigen", in dem die zugrunde liegenden Daten in der Ansicht gezeigt werden.](/tableau/current/de-de/pro/desktop/de-de/Img/environ_workspace_datawindow2.png)

Für den Fall, dass Tableau ein Feld fälschlicherweise als eine Dimension oder Kennzahl eingestuft hat, können Sie es konvertieren und seine Rolle ändern.

**Um eine Kennzahl in eine Dimension zu konvertieren**, ziehen Sie die Kennzahl über die graue Linie an die Stelle, an der sich andere Dimensionen im **Daten**bereich befinden. Weitere Details finden Sie unter [Konvertieren einer Kennzahl in eine Dimension](https://help.tableau.com/current/pro/desktop/de-de/datafields_typesandroles_convertdimtomeas.htm).

## Anpassen von Datenfeldern

Wenn Sie ein Feld in die Ansicht ziehen, weist es bestimmte standardmäßige Einstellungen und Merkmale auf. Sie können ein Feld, das sich bereits in der Ansicht befindet, einfach für diese Instanz des Felds anpassen. Alternativ dazu können Sie die Einstellungen des Feldes auch im Datenbereich ändern, damit dieses Feld ab sofort diese Einstellungen verwendet.

Sie können die Definition eines Felds in der Ansicht steuern. Dies hängt davon ab, wie Sie diese Felddaten verwenden möchten.

Hinweis: Klicken Sie zum Ändern der Standardeinstellungen für ein Feld, bevor Sie es in die Ansicht ziehen, mit der rechten Maustaste darauf (Ctrl+Mausklick auf einem Mac). Anschließend können Sie seine Einstellungen und Standardeigenschaften im zugehörigen Kontextmenü bearbeiten.

Weitere Informationen zu den vielen verschiedenen Möglichkeiten, die Felder im Datenbereich anzupassen, finden Sie unter [Organisieren und Anpassen von Feldern im Datenbereich](https://help.tableau.com/current/pro/desktop/de-de/datafields_dwfeatures.htm) und [Bearbeiten der Standardeinstellungen für Felder](https://help.tableau.com/current/pro/desktop/de-de/datafields_fieldproperties.htm).

## Relationale Daten im Vergleich zu Cube-Daten

Als Nächstes werden der Datenbereich für relationale und Cube-Datenquellen gezeigt. Beachten Sie, dass die Bereiche für beide Datenquellen im Wesentlichen gleich aussehen, da die Felder jeweils nach Dimensionen und Kennzahlen unterteilt sind. Die Cube-Datenquelle enthält jedoch Hierarchien für Dimensionen. Beachten Sie beispielsweise, dass die Dimension Employee im Cube-Datenbereich hierarchische Elemente wie Manager, Name und Employee Dept. enthält.

Relationale Datenquellen verfügen nicht über integrierte Hierarchien. Relationale Datenquellen weisen jedoch häufig verwandte Dimensionen mit einer eigenen Hierarchie auf. Eine Datenquelle kann beispielsweise Felder für Land, Bundesland/Kanton und Ort enthalten. Diese Felder können dann zu einer Hierarchie mit dem Namen Ort gruppiert werden. Sie können relationale Hierarchien zusammenstellen, indem Sie diese in den Datenbereich ziehen. Details finden Sie unter [Erstellen von Hierarchien](https://help.tableau.com/current/pro/desktop/de-de/qs_hierarchies.htm).

**Hinweis:** Cube-Datenquellen (mehrdimensionale Datenquellen) werden von Tableau nur unter Windows unterstützt.

![Zwei Datenbereiche nebeneinander. In einer sind alle Dimensionen aufgelistet, in der anderen werden die Dimensionen gruppiert angezeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/schema4.png)

Datenbereich mit relationalen Daten (linkes Bild) im Vergleich zum Datenbereich mit Cube-Daten (rechtes Bild)

Sie können Hierarchien in relationalen und in Cube-Datenbereichen erweitern oder reduzieren, indem Sie auf den Pfeil klicken. Sie können den Datenbereich ganz ausblenden, indem Sie auf die Schaltfläche Minimieren ![Symbol des Fensters zur Datenanalyse, dargestellt durch zwei Pfeilspitzen, von denen eine nach oben und die andere nach unten zeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/datafields_understanddatawindow_relational1.png) in der oberen rechten Ecke des Datenbereichs klicken.

Informationen zu Cube-Datenquellen finden Sie unter [Cube-Datenquellen](https://help.tableau.com/current/pro/desktop/de-de/cubes.htm).