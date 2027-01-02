---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 144433418d4934549e53f9e8c727ab7041e5a0812ba6cd8299b66783f1de7c2b
title: Erste Schritte für die Zuordnung mit Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/buildexamples_maps.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/buildexamples_maps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be66bb99028129175545806fd35e1b89c5b6ec3df338fb618e6c32a8b4b45dfa
description: Get started mapping in Tableau by connecting, joining, and formatting geographic data into a map view.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erste Schritte für die Zuordnung mit Tableau

Dieses Tutorial führt Sie durch einige der am häufigsten verwendeten Aufgaben, die Sie möglicherweise bei der Erstellung von Karten in Tableau ausführen.

Sie werden erfahren, wie Sie eine Verbindung zu geografischen Daten herstellen und diese verknüpfen, diese Daten in Tableau formatieren, Standorthierarchien erstellen, Grundkartenansichten erstellen und präsentieren und dabei wichtige Kartenfunktionen anwenden.

Wenn Sie bisher noch keine Karten in Tableau erstellt haben, sind Sie hier genau richtig.

## Schritt 1: Verbindung zu geografischen Daten herstellen

Geografische Daten gibt es in vielen Formen und Formaten. Die verfügbaren Connectoren werden Ihnen beim Öffnen von Tableau Desktop auf der Startseite im Bereich **Verbinden** angezeigt. Diese bestimmen, wie Sie eine Verbindung zu Ihren Daten herstellen.

Sie können mit geografischen Daten arbeiten, indem Sie eine Verbindung zu räumlichen oder lokalen Daten herstellen, die in Tabellenblättern, Textdateien oder auf einem Server gespeichert sind.

Räumliche Dateien, wie z. B. eine Shape- oder GeoJSON-Datei, enthalten tatsächliche Geometrien (Punkte, Linien oder Polygone), während Textdateien oder Tabellenblätter Punktpositionen in Form von Breiten- und Längengradkoordinaten oder benannte Positionen enthalten, die beim Import in Tableau eine Verbindung zu Tableau-Geocodierung aufbauen (gespeicherte Geometrien, auf die Ihre Daten zurückgreifen).

Eine vollständige Liste von Verbindungen, die Tableau unterstützt, finden Sie in der Liste [Datenverbindungen](https://www.tableau.com/de-de/products/desktop#data-sources-personal) auf der Tableau-Webseite.

![Tableau Cloud-Verbindungsbereich.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted1.png)

In diesem Tutorial stellen Sie eine Verbindung zu einer Excel-Datei her, die in Tableau Desktop enthalten ist. Diese enthält Positionsnamen, die Tableau geocodieren kann. Basierend auf der geografischen Rolle, die Sie dem Feld zuweisen, greifen die Positionsnamen beim Erstellen einer Kartenansicht auf Geometrien zurück, die im Tableau-Kartendienst gespeichert sind. Später erfahren Sie in diesem Tutorial mehr über geografische Rollen.

1. Öffnen Sie Tableau Desktop.
2. Klicken Sie im Bereich "Verbinden" auf die Option Excel.
3. Navigieren Sie zu **Dokumente** > **Eigenes Tableau-Repository** > **Datenquellen,** und öffnen Sie die Datei **Beispiel – Superstore.xls**.

Sobald Sie eine Verbindung mit der Datenquelle hergestellt haben, sieht Ihr Bildschirm folgendermaßen aus:

![Tableau-Datenquellen-Arbeitsfläche.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted2.png)

Dies ist die Seite "Datenquelle", und in diesem Bereich können Sie Positionsdaten für die Verwendung in Tableau vorbereiten.

Sie können einige der folgenden Aufgaben auf der Seite "Datenquelle" ausführen, müssen jedoch nicht alle Schritte ausführen, um eine Kartenansicht zu erstellen:

- Hinzufügen von zusätzlichen Verbindungen und Verknüpfen Ihrer Daten
- Hinzufügen von zusätzlichen Blättern zu Ihrer Datenquelle
- Geografische Rollen in Ihren Feldern zuweisen oder ändern
- Änderung des Datentyps Ihrer Spalten (z. B. von Zahlen zu Zeichenfolgen)
- Umbenennen von Spalten
- Aufteilen von Spalten, wie z. B. Aufteilen einer vollständigen Adresse in mehrere Spalten für Straße, Stadt, Bundesstaat und Postleitzahl

Weitere Informationen zur Seite "Datenquelle" und einigen Aufgaben, die Sie auf dieser Seite ausführen können, finden Sie in den Themen im Abschnitt [Einrichten von Datenquellen](https://help.tableau.com/current/public/desktop/de-de/datasource_prepare.htm).

## Schritt 2: Verknüpfen Ihrer Daten

Ihre Daten sind oftmals in mehreren Datenquellen oder Blättern enthalten. Solange diese Datenquellen oder Blätter eine gemeinsame Spalte haben, können Sie diese in Tableau verknüpfen. Das Verknüpfen ist eine Methode zum Kombinieren der zugehörigen Daten in diesen gemeinsamen Feldern. Beim Kombinieren von Daten mithilfe einer Verknüpfung wird eine virtuelle Tabelle erzeugt, die in der Regel durch Hinzufügen von Datenspalten in horizontaler Richtung erweitert wird.

Eine Verknüpfung ist häufig in Verbindung mit geografischen Daten, insbesondere mit räumlichen Daten, notwendig. Beispielsweise können Sie eine KML-Datei, die benutzerdefinierte Geografien für Schulbezirke in Oregon (USA) enthält, mit einer Excel-Tabellenkalkulation verknüpfen, die demografische Informationen über diese Schulbezirke enthält.

In diesem Beispiel werden Sie zwei Blätter in der Datenquelle "Beispiel – Superstore" verknüpfen.

1. Doppelklicken Sie unter "Blätter" auf der linken Seite der Seite "Datenquelle" auf Bestellungen.
2. Doppelklicken Sie unter "Blätter" auf Personen.
    
    Tableau erstellt eine innere Verknüpfung zwischen den beiden Tabellenblättern, indem die Spalte "Region" für beide Arbeitsblätter als verknüpftes Feld genutzt wird. Jetzt ist jeder Position und den Regionen in Ihrer Datenquelle ein Vertriebsmitarbeiter zugewiesen.
    
    ![Erstellen Sie eine Datenverknüpfung im Datenquellenbereich.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted3.gif)
    
    Klicken Sie auf das Verknüpfungssymbol (die beiden Kreise), um diese Verknüpfung zu bearbeiten. Im Dialogfeld "Verknüpfen" können Sie die Verknüpfung bearbeiten. Weitere Informationen zum Verknüpfen von Daten in Tableau finden Sie unter [Verknüpfen Ihrer Daten](https://help.tableau.com/current/public/desktop/de-de/joining_tables.htm).
    
    ![Das Dialogfeld „Verbinden“ mit Verbindungsoptionen ermöglicht es Benutzern, festzulegen, wie Tabellen verknüpft werden.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted4.png)

## Schritt 3: Formatieren geografischer Daten in Tableau

Nachdem Sie Ihre Datenquelle eingerichtet haben, müssen Sie möglicherweise Ihre geografischen Daten für die Nutzung in Tableau vorbereiten. Zum Erstellen einer Kartenansicht sind nicht immer alle Schritte erforderlich, es sind jedoch wichtige Informationen hinsichtlich der Vorbereitung geografischer Daten für die Nutzung in Tableau.

Abhängig davon, welchen Kartentyp Sie erstellen, müssen Sie den Feldern (oder Spalten) bestimmte Datentypen, Datenrollen und geografische Rollen zuweisen.

Beispielsweise sollten Ihre Felder für Breiten- und Längengrad in der Regel den _Datentyp_ **Zahl (Dezimalzahl)** und die _Datenrolle_ **Kennzahl** haben, und ihnen sollten **Breiten-** und **Längengrad** als _geographische Rollen_ zugewiesen werden. Alle anderen geografischen Felder sollten den _Datentyp_ **Zeichenfolge** und die _Datenrolle_ **Dimension** haben, und ihnen sollten entsprechende geografische Rollen zugewiesen werden.

**Hinweis**: Wenn eine Verbindung zu einer räumlichen Datei besteht, wird das Feld "Geometrie" erstellt. Dieses sollte die Datenrolle "Kennzahl" haben.

In diesem Schritt wird veranschaulicht, wie Sie Ihre geografischen Daten so formatieren, dass sie diese Kriterien erfüllen.

### Ändern des Datentyps einer Spalte

Wenn Sie erstmalig eine Verbindung zu geografischen Daten herstellen, weist Tableau all Ihren Spalten Datentypen zu. Zu diesen Datentypen gehören "Zahl (Dezimalzahl)", "Zahl (Ganzzahl)", "Datum und Uhrzeit", "Datum", "Zeichenfolge" und der "Boolesche" Datentyp. Manchmal interpretiert Tableau den Datentyp eines Feldes falsch. Beispielsweise könnte Tableau möglicherweise einer "Postleitzahl"-Spalte den Datentyp "Zahl (Ganzzahl)" zuweisen. Für das Erstellen von Kartenansichten müssen die Daten "Postleitzahl" den Datentyp "Zeichenfolge" aufweisen.

Ändern des Datentyps einer Spalte:

1. Klicken Sie auf der Seite "Datenquelle" auf das Datentyp-Symbol (der Globus) für "Postleitzahl", und wählen Sie Zeichenfolge.
    
    ![Konvertieren einer geografischen Rolle in eine Zeichenfolge.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted5.gif)
    
    Weitere Informationen zu Datentypen finden Sie unter [Datentypen](https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles_datatypes.htm).

### Zuweisen von geografischen Rollen zu geografischen Daten

In Tableau ordnet eine _geografische Rolle_ jedem Feld einen Wert für einen Breitengrad und einen Längengrad zu. Wenn Sie einem Feld die korrekte geografische Rolle zuweisen, weist Tableau jedem Standort innerhalb des Felds einen Breitengrad und einen Längengrad zu, indem übereinstimmende Daten, die bereits in der installierten Geocodierungsdatenbank integriert sind, ermittelt werden. Dadurch kann Tableau Ihre Standorte auf der Karte plotten.

Wenn Sie einem Feld eine geografische Rolle zuweisen, wie z. B. "Bundesstaat", erstellt Tableau ein Feld für "Breitengrad (generiert)" und ein Feld für "Längengrad (generiert)".

Wie in diesem Beispiel werden geografische Rollen Ihren Daten manchmal automatisch zugewiesen. Wenn Ihren Daten eine geografische Rolle zugewiesen wurde, können Sie dies anhand des Globus-Symbols erkennen, das in der Spalte angezeigt wird.

Wenn eine geografische Rolle nicht automatisch zugewiesen wird, können Sie diese Ihrem Feld manuell zuweisen. Das ist in diesem Beispiel nicht erforderlich, es ist jedoch wichtig, die Vorgehensweise zu kennen, damit Sie sie bei eigenen Daten anwenden können.

So können Sie geografische Rollen zuweisen oder bearbeiten:

1. Klicken Sie auf das Globus-Symbol auf der Seite "Datenquelle".
2. Wählen Sie Geografische Rolle und dann eine Rolle aus, die am besten zu Ihren Daten passt.
    
    In diesem Beispiel wurde der Spalte "Land" keine geografische Rolle zugewiesen, somit wird die geografische Rolle "Land/Region" zugewiesen.
    
    ![Konvertieren einer Zeichenfolge in eine geografische Rolle.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted6.gif)

**Hinweis**: Wenn Sie Probleme beim Zuweisen geografischer Rollen zu Ihren Daten haben oder Daten haben, die nicht im Tableau-Kartenserver integriert sind, gibt es ein paar Dinge, die Sie tun können, um Daten in Tableau zu erfassen. Siehe [Zuweisen geografischer Rollen](https://help.tableau.com/current/public/desktop/de-de/maps_geographicroles.htm#norecognize).

### Umwandeln von Dimensionen zu Kennzahlen

Wenn Sie eine Verbindung zu geografischen Daten herstellen, weist Tableau all Ihren Spalten auch Datenrollen zu. Eine Spalte kann eine _Dimension_ oder eine _Kennzahl_ sein. In den meisten Fällen sollten Ihre Spalten für Breiten- und Längengrade Kennzahlen sein. In Sonderfällen können sie Dimensionen sein, z. B. wenn Sie jede Position in Ihrer Datenquelle auf einer Karte plotten möchten, ohne einen Drillup oder Drilldown der Detailebene ausführen zu können (wie z. B. von Stadt zu Bundesstaat). Ein gutes Beispiel hierfür ist eine [Punktverteilungs](https://help.tableau.com/current/public/desktop/de-de/maps_howto_pointdistribution.htm)karte.

Ihre übrigen geografischen Daten sollten Dimensionen sein.

In diesem Beispiel müssen Sie die Datenrolle einer Spalte nicht ändern, es ist jedoch wichtig, diesen Schritt zu kennen, damit Sie ihn bei Ihren eigenen Daten anwenden können. Hier können Sie gerne üben. Sie können alle Änderungen, die Sie durchgeführt haben, wieder rückgängig machen.

So können Sie die Datenrolle einer Spalte ändern:

1. Klicken Sie auf der Seite "Datenquelle" auf Blatt 1.
    
    Ihr aktualisierter Arbeitsbereich sieht folgendermaßen aus:
    
    ![Ein Tableau-Arbeitsblatt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted7.png)
    
    Dies wird als Arbeitsblatt bezeichnet, und hier wird Ihre Karte erstellt. Auf der linken Seite des Bildschirms befindet sich der Bereich **Daten**. In diesem Bereich sind alle Spalten in Ihrer Datenquelle als Felder gelistet. Beispielsweise Land und Bundesstaat. Diese Felder enthalten alle Rohdaten in Ihren Spalten. Beachten Sie, dass Tableau ein Feld für "Breitengrad" und ein Feld für "Längengrad" generiert hat (_Breitengrad (generiert)_ und _Längengrad (generiert)_). Dies liegt daran, dass Sie Ihren Daten geografische Rollen zugewiesen haben.
    
    Die Felder im Datenbereich sind nach Kennzahlen und Dimensionen aufgeteilt. Die im Bereich "Daten" im Abschnitt "Dimensionen" abgelegten Felder sind häufig kategoriale Daten, wie z. B. "Datum" und "Kunden-ID", während die im Abschnitt "Kennzahlen" des Bereichs "Daten" abgelegten Felder häufig quantitative Daten sind, wie z. B. "Umsatz" und "Menge".
2. Wählen Sie unter "Dimensionen" im Bereich **Daten** ein Feld, z. B. "Zeilen-ID", und ziehen Sie es nach unten in den Bereich "Kennzahlen".
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted8.gif)
    
    Das Feld wird dem Bereich "Kennzahlen" hinzugefügt und wechselt die Farbe von blau zu grün. Sie haben gerade eine Dimension in eine Kennzahl konvertiert. Ziehen Sie ein Feld vom Bereich "Kennzahlen" in den Bereich "Dimensionen", um dieses Feld von einer Kennzahl zu einer Dimension zu konvertieren.
    
    Weitere Informationen finden Sie unter [Dimensionen und Kennzahlen, blau und grün](https://help.tableau.com/current/public/desktop/de-de/datafields_typesandroles.htm).

## Schritt 4: Erstellen einer geografischen Hierarchie

Im Bereich "Arbeitsblatt" können Sie nun geografische Hierarchien erstellen. Dies ist zum Erstellen einer Kartenansicht nicht erforderlich, jedoch ermöglicht Ihnen das Erstellen einer geografischen Hierarchie, schnell einen Drilldown bzw. Drillup in die Ebenen der geografischen Details in Ihren Daten nach einer von Ihnen festgelegten Reihenfolge durchzuführen.

So erstellen Sie eine geografische Hierarchie:

1. Klicken Sie mit der rechten Maustaste im Bereich "Daten" auf das geografische Feld Land, und wählen Sie dann Hierarchie \> Hierarchie erstellen.
2. In dem anschließend geöffneten Dialogfeld "Hierarchie erstellen" können Sie dann der Hierarchie einen Namen geben, wie z. B. "Zuordnungssymbole", und auf OK klicken.
    
    Unten im Bereich "Dimensionen" wird die Hierarchie "Zuordnungssymbole" mit dem Feld "Land" erstellt.
3. Ziehen Sie im Bereich "Daten" das Feld "Bundesstaat" in die Hierarchie, und legen Sie es unter "Land" ab.
4. Wiederholen Sie Schritt 3 für die Felder "Stadt" und "Postleitzahl".
    
    ![Erstellen Sie eine Hierarchie für ein Feld mit einer geografischen Rolle.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted9.gif)
    
    Wenn Sie damit fertig sind, sollte Ihre Hierarchie die folgende Reihenfolge haben:
    
    - Land
    - Bundesstaat
    - Stadt
    - Postleitzahl

## Schritt 5: Erstellen einer Grundkarte

Jetzt, da Sie eine Verbindung zu Ihren Daten hergestellt, die Daten verknüpft und formatiert und eine geografische Hierarchie erstellt haben, können Sie mit dem Erstellen Ihrer Karte beginnen. Sie beginnen mit dem Erstellen einer Grundansichtskarte.

1. Doppelklicken Sie im Bereich "Daten" auf Land.
    
    Das Feld "Land" wird zu "Detail" auf der Karte "Markierungen" hinzugefügt, und "Breitengrad (generiert)" und "Längengrad (generiert)" werden den Containern "Spalten" und "Zeilen" hinzugefügt. Eine Kartenansicht mit einem Datenpunkt wird erstellt. Da "Land" eine geografische Rolle zugewiesen wurde, erstellt Tableau eine Ansichtskarte. Wenn Sie auf ein anderes Feld doppelklicken, wie z. B. "Dimension" oder "Kennzahl", fügt Tableau das Feld dem Container "Zeilen" oder "Spalten" oder der Karte "Markierungen" hinzu, je nachdem, was Sie bereits in Ihrer Ansicht haben. Geografische Felder werden jedoch immer in "Detail" auf der Karte "Markierungen" platziert.
    
    Da diese Datenquelle nur ein Land enthält (USA), wird nur dieser Datenpunkt angezeigt. Sie müssen mehr Datenebenen hinzufügen, damit zusätzliche Datenpunkte angezeigt werden. Da Sie eine geografische Hierarchie erstellt haben, ist das nicht schwer.
2. Klicken Sie in der Karte "Markierungen" auf das Symbol "**+"** im Feld Land.
    
    ![Erstellen Sie eine Tableau-Punktkarte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted10.gif)
    
    Das Feld "Bundesstaat" wird zu "Detail" auf der Karte "Markierungen" hinzugefügt, und die Karte wird aktualisiert, damit ein Datenpunkt für jeden Bundesstaat in der Datenquelle hinzugefügt wird.
    
    Wenn Sie keine Hierarchie erstellt haben, ist das Symbol "+" nicht verfügbar. Ziehen Sie in diesem Fall Bundesstaat manuell vom Bereich **Daten** in Detail auf der Karte "Markierungen", um "Bundesstaat" als zusätzliche Detailebene hinzuzufügen.

Herzlichen Glückwunsch! Jetzt haben Sie eine Grundkartenansicht, die Sie im nächsten Schritt anpassen und ausbauen können.

## Schritt 6: Umwandeln von Punkten in Polygone

Der Standardkartentyp in Tableau ist häufig eine Punktkarte. Wenn Sie Ihren geografischen Daten geografische Rollen zugewiesen haben, ist es jedoch einfach, diese Daten von Punkten in Polygone umzuwandeln.

**Hinweis**: Gefüllte Karten sind für Städte und Flughäfen nicht verfügbar.

1. Klicken Sie auf der Karte "Markierungen" auf die Dropdown-Liste "Markierungstyp", und wählen Sie Gefüllte Karten aus.
    
    ![Ändern Sie den Markierungstyp vom automatischen Markierungstyp in eine ausgefüllte Karte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted11.gif)
    
    Jetzt ist Ihre aktualisierte Karte eine Polygonkarte.

## Schritt 7: Hinzufügen visueller Details

Sie können der Karte "Markierungen" Kennzahlen und Dimensionen hinzufügen, um visuelle Details zu Ihrer Ansicht hinzuzufügen. In diesem Beispiel werden Sie Farben und Beschriftungen in der Ansicht hinzugefügt.

### Hinzufügen der Farbe

- Ziehen Sie auf der Karte "Markierungen" Umsatz von "Kennzahlen" zu Farbe .
    
    ![Ziehen Sie Umsätze auf „Farbe“, um die Karte farblich zu kennzeichnen.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted12.gif)
    
    Jeder Bundesstaat ist nach der Summe der Umsätze eingefärbt. Da "Umsatz" eine Kennzahl ist, wird eine quantitative Farbpalette verwendet. Wenn Sie einer Dimension eine Farbe zuweisen, wird eine kategorische Farbpalette verwendet.

### Hinzufügen von Beschriftungen

1. Ziehen Sie auf der Karte "Markierungen" Umsatz von "Kennzahlen" zu Beschriftung.
    
    Jeder Bundesstaat ist mit der Summe der Umsätze beschriftet. Allerdings müssen die Zahlen etwas formatiert werden.
2. Klicken Sie im Bereich "Daten" mit der rechten Maustaste auf Umsatz , und wählen Sie Standardeigenschaften > Zahlenformat.
3. Wählen Sie dann im Dialogfeld "Standardzahlenformat" Zahl (benutzerdefiniert), und befolgen Sie folgende Schritte:
    
    - Für Dezimalstellen geben Sie 0 ein.
    - Für Einheiten geben Sie Tausend (k) ein.
    - Klicken Sie auf OK.
    
    Die Beschriftungen und die Farblegende werden mit dem festgelegten Format aktualisiert.
    
    ![Dialogfeld zur benutzerdefinierten Zahlenformatierung.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted13.png)

## Schritt 8: Anpassung der Hintergrundkarte

Als Hintergrundkarte wird alles bezeichnet, was sich hinter Ihren Markierungen befindet (Grenzen, Ozeane, Positionsnamen usw.). Sie können den Stil dieser Hintergrundkarte ändern und Karten- und Datenebenen hinzufügen. Neben der Anpassung der Hintergrundkarten können Sie auch eine Verbindung mit Ihrem eigenen WMS-Server oder Ihrer Mapbox-Karte herstellen. Weitere Informationen finden Sie unter [Verwenden von WMS-Servern (Web Map Service)](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_wms.htm) und [Verwenden von Mapbox-Karten](https://help.tableau.com/current/public/desktop/de-de/maps_mapsources_mapbox.htm).

So passen Sie Ihre Hintergrundkarte an:

1. Wählen Sie Karte \> Kartenebenen aus.
    
    Der Bereich "Kartenebenen" wird links im Arbeitsbereich angezeigt. In diesem Bereich werden alle Anpassungen für Hintergrundkarten vorgenommen.
2. Klicken Sie im Bereich "Kartenebenen" auf die Dropdown-Liste **Stil** und wählen Sie Normal.
    
    Die aktualisierte Hintergrundkarte sieht folgendermaßen aus:
    
    ![Einfache ausgefüllte Karte der Vereinigten Staaten mit Beschriftungen.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted14.png)
3. Wählen Sie im Bereich "Kartenebenen" unter "Kartenebenen" Küsten, und setzen Sie dann Grenzen von Ländern/Regionen, Namen von Ländern/Regionen, Grenzen von Bundesländern/Kantonen und Namen von Bundesländern/Kantonen zurück.
    
    ![Eine Karte der Vereinigten Staaten mit Verkaufsdaten für verschiedene Bundesstaaten und dem geöffneten Menü „Kartenebenen“.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted15.png)
4. Klicken Sie oben im Bereich "Kartenebenen" auf das **X** -Symbol, um zum Bereich **Daten** zurückzukehren.
    
    Jetzt ist die Hintergrundkarte vereinfacht, um die Aufmerksamkeit auf Ihre Daten zu lenken.

## Schritt 9: Erstellen benutzerdefinierter Territorien

Bei der Erstellung Ihrer Kartenansicht möchten Sie möglicherweise vorhandene Standorte gruppieren, um eigene Territorien oder Regionen, wie z. B. Umsatzgebiete, für Ihre Organisation zu erstellen.

1. Klicken Sie im Bereich "Daten" mit der rechten Maustaste in das Feld **Bundesstaat**, und wählen Sie Erstellen \> Gruppe.
2. Wählen Sie dann in dem anschließend geöffneten Dialogfeld "Gruppe erstellen" **Kalifornien**, **Oregon** und **Washington,** und klicken Sie auf Gruppe. Jede Gruppe, die Sie erstellen, stellt ein Territorium dar.
    
    Hinweis: Halten Sie die Strg-Taste (bei Mac die Befehlstaste), um mehrere Staaten zu wählen.
3. Klicken Sie mit der rechten Maustaste auf die neu erstellte Gruppe, und wählen Sie Umbenennen.
4. Benennen Sie die Gruppe in Westküste um.
5. Wählen Sie für das nächste Territorium Alabama, Florida, Georgia, Louisiana, Mississippi, South Carolina und Texas, und klicken Sie auf **Gruppe**.
6. Benennen Sie die Gruppe in Süden um.
7. Wählen Sie für das dritte Territorium Connecticut, Delaware, District of Columbia, Main, Maryland, Massachusetts, New Hampshire, New Jersey, New York, Pennsylvania, Rhode Island, Vermont und schließlich West Virginia aus, und klicken Sie dann auf Gruppe.
8. Benennen Sie die Gruppe in **Ostküste** um.
9. Wählen Sie Andere einbeziehen, um die verbleibenden Staaten zu gruppieren.
10. Benennen Sie die Gruppe Andere in Zentral um.
    
    ![Ein Dialogfeld zum Bearbeiten einer Feldgruppe namens „Bundesstaat (Gruppe)“](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted16.png)
11. Klicken Sie auf OK.
    
    Ein Feld "Bundesstaat (Gruppe)" erscheint im Bereich **Daten** unter Ihren anderen Kartenelementen.
12. Ziehen Sie das Element Bundesstaat (Gruppe) vom Bereich "Daten" in Farbe auf der Karte "Markierungen".
    
    Die aktualisierte Ansicht sieht folgendermaßen aus:
    
    ![Eine Karte der Vereinigten Staaten mit den Verkaufszahlen nach Bundesstaat und Region, einschließlich Ostküste, Süden, Westküste und Sonstige.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted17.png)
    
    Beachten Sie, dass jede Gruppe eine andere Farbe hat.
13. Klicken Sie auf der Karte "Markierungen" auf das Symbol Farbe, und wählen Sie Farben bearbeiten.
14. Wählen Sie im daraufhin angezeigten Dialogfeld "Farben" Palette zuweisen, und klicken Sie dann auf OK.
    
    Die Markierungen werden mit neuen Farben aktualisiert.
    
    ![Eine Karte der Vereinigten Staaten mit schattierten Regionen, die Verkaufsdaten für verschiedene Gebiete anzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted18.png)
15. Ziehen Sie Umsatz von "Kennzahlen" zu Quickinfo auf der Karte "Markierungen".
    
    Wenn Sie mit der Maustaste über einen Bundesstaat wandern, erscheint eine Quickinfo mit den Umsätzen für diesen Bundesstaat und anderen Informationen. Später erfahren Sie mehr über das Bearbeiten dieser Quickinfo.
    
    ![Eine Karte der Vereinigten Staaten mit hervorgehobenem Bundesstaat Oregon und einem Tooltip mit Verkaufsdaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted19.png)
16. Klicken Sie auf der Karte "Markierungen" auf das Minussymbol (-) im Feld Land, um "Bundesstaat" von der Detailebene zu entfernen.
    
    Wenn Sie keine Hierarchie erstellt haben, können Sie **Bundesstaat** zum Entfernen aus der Ansicht ziehen. Sie können jedes Feld entfernen, indem Sie es aus der Ansicht ziehen.
    
    Die Bundesstaaten erscheinen nicht länger auf der Karte. Sehen Sie, wie die Summe der Umsätze für die Beschriftungen in der Quickinfo aktualisiert wurde? Dies liegt daran, dass benutzerdefinierte Territorien auf der Ebene der Gruppe aggregieren, statt separat für jeden Standort innerhalb der Gruppe. Die Summe der Umsätze, die Sie beispielsweise in der Gruppe "Westküste" sehen, entspricht dem Gesamtumsatz für Kalifornien, Oregon und Washington.
    
    ![Eine Karte der Vereinigten Staaten, die die Umsätze nach Regionen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted20.png)

## Schritt 10: Erstellen einer zweiachsigen Karte

Bisher haben Sie zwei Kartenansichten erstellt: Eine, die den Umsatz pro Bundesstaat anzeigt und eine, die den Umsatz pro Region anzeigt. Könnten Sie diese Kartenansichten übereinanderlegen? Ja! In Tableau können Sie eine Karte mit zwei Markierungsebenen erstellen. Dies wird in Tableau als zweiachsige Karte bezeichnet und wird oft verwendet, um Punkte über Polygone zu legen. In diesem Beispiel werden Sie zwei Polygonkarten übereinanderlegen.

So erstellen Sie eine zweiachsige Karte:

1. Ziehen Sie das Feld Längengrad (generiert) aus dem Bereich "Daten" in den Container Spalten , und platzieren Sie es rechts neben dem ersten Feld "Längengrad".
    
    Die Ansicht wird mit zwei identischen Karten aktualisiert.
    
    ![Erstellen Sie eine zweiachsige Karte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted21.gif)
    
    Auf der Karte "Markierungen" befinden sich nun drei Registerkarten: eine für jede Kartenansicht und eine für beide Ansichten ("Alle"). Mithilfe dieser Registerkarten können Sie die visuellen Details der Kartenansichten festlegen. Die obere Registerkarte "Längengrad" entspricht der Karte auf der linken Seite der Ansicht, und die untere Registerkarte "Längengrad" entspricht der Karte auf der rechten Seite der Ansicht.
    
    ![Eine zweiachsige Karte mit zwei Markierungskarten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted22.gif)
2. Wählen Sie auf der Karte "Markierungen" die obere Registerkarte **Längengrad (generiert)**.
3. Ziehen Sie Umsatz aus "Kennzahlen" zu Farbe auf der oberen "Längengrad (generiert)"-Markierungskarte.
    
    Die Karte auf der linken Seite wird aktualisiert.
4. Klicken Sie auf der oberen "Längengrad (generiert)"-Markierungskarte auf das Symbol "**+**" im Feld Land , um einen Drilldown bis zur Detailebene "Bundesstaat" durchzuführen.
5. Klicken Sie auf der Karte "Markierungen" auf Farbe, und wählen Sie dann Farben bearbeiten.
6. Klicken Sie in dem anschließend geöffneten Dialogfeld "Farben bearbeiten" auf die Dropdown-Liste "Palette", wählen Sie Grau, und klicken Sie dann auf OK.
    
    Zu diesem Zeitpunkt sehen Ihre Karten folgendermaßen aus:
    
    ![Eine zweiachsige Karte der Vereinigten Staaten, unterteilt nach Regionen und beschriftet mit der Umsatzsumme.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted23.png)
7. Klicken Sie im Container "Spalten" mit der rechten Maustaste auf das Feld Längengrad (generiert) auf der rechten Seite, und wählen Sie Doppelachse.
    
    ![Entfernen der zweiten Achse aus einer Doppelachsenkarte.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted24.gif)
8. Wählen Sie auf der Karte "Markierungen" die untere Registerkarte Längengrad (generiert).
9. Ziehen Sie in der unteren Längengrad (generiert)\-Markierungskarte beide Felder GESAMT(Umsatz) aus der Ansicht, um sie zu entfernen.
    
    Die Beschriftungen der Karten überschneiden sich nicht mehr.
10. Klicken Sie unten auf der Längengrad (generiert)\-Markierungskarte auf Farbe, und geben Sie dann für Opazität 50 % ein.
    
    Dieser Schritt ist wichtig, damit Sie in der Lage sind, die Karte in der unteren Ebene zu sehen.
    
    Die aktualisierte Kartenansicht sieht folgendermaßen aus:
    
    ![Eine zweiachsige Karte der Vereinigten Staaten, unterteilt nach Regionen und beschriftet mit der Umsatzsumme.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted25.png)
    
    Jetzt können Sie die Leistung der einzelnen Bundesstaaten innerhalb jeder Gruppe sehen.
11. Klicken Sie auf der unteren Längengrad (generiert)\-Markierungskarte auf Quickinfo.
    
    Das Dialogfeld "Quickinfo bearbeiten" erscheint.
12. Kopieren Sie den folgenden Text, fügen Sie ihn in das Dialogfeld "Quickinfo bearbeiten" ein, und klicken Sie dann auf OK:
    
    Gesamt <Bundesstaat (Gruppe)> Umsatz Region: **<SUMME(Umsatz)>**
    
    Die Quickinfo ähnelt folgendem Beispiel:
    
    ![Eine Karte der Südstaaten der USA mit Verkaufsdaten.](/tableau/current/de-de/public/desktop/de-de/Img/maps_getstarted26.png)
    
    Herzlichen Glückwunsch! Sie haben eine zweiachsige Karte erstellt! Nun müssen Sie nur noch einen Schritt ausführen.
    
    Weitere Informationen zu zweiachsigen Karten finden Sie unter [Zuordnung von zwei Achsen – Viele Möglichkeiten](https://community.tableau.com/people/sarah.battersby.0/blog/2017/06/24/dual-axis-mapping-many-ways) in der Tableau-Community.

## Schritt 11: Anpassen der Interaktion anderer Benutzer mit Ihrer Karte

Nun, da Sie Ihre Kartenansicht erstellt haben, können Sie die Interaktion anderer Personen mit Ihrer Karte anpassen. Vielleicht möchten Sie jetzt, dass jeder Ihre Karte verkleinern, vergrößern oder schwenken kann. Oder vielleicht möchten Sie eine Kartenskala anzeigen? Sie können diese zwei und weitere Optionen im Dialogfeld "Kartenoptionen" anpassen.

So passen Sie die Interaktion anderer mit Ihrer Karte an:

1. Wählen Sie Karte > Kartenoptionen aus.
2. Gehen Sie im sich öffnenden Dialogfeld "Kartenoptionen" wie folgt vor:
    
    - Wählen Sie Kartenskala anzeigen.
    - Deaktivieren Sie Kartensuche anzeigen.
    - Deaktivieren Sie Symbolleiste anzeigen.
    
    Am unteren rechten Rand der Karte erscheint eine Skala, und am oberen linken Rand der Karte verschwinden das Kartensuchesymbol und die Symbolleiste. Mit Tastenkombinationen können Sie weiterhin schwenken und verkleinern bzw. vergrößern. Weitere Informationen finden Sie unter [Zoomen und Schwenken von Ansichten und Auswählen von Markierungen](https://help.tableau.com/current/public/desktop/de-de/inspectdata_pan_zoom.htm).
    
    Das war‘s! Ihre Kartenansicht kann nun präsentiert oder mit einer anderen Ansicht in einem Dashboard kombiniert werden. Weitere Informationen zu Dashboards finden Sie unter [Erstellen eines Dashboards](https://help.tableau.com/current/public/desktop/de-de/dashboards_create.htm).

Möchten Sie Ihre Arbeit kontrollieren? Laden Sie die [Beispielarbeitsmappe](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/GetStartedMappinginTableauExampleWorkbook/Sheet1) von Tableau Public herunter.

## Was kommt als Nächstes?

[Erfahren Sie etwas über die Grundlagen zur Visualisierung von Zuordnungen.](https://help.tableau.com/current/public/desktop/de-de/maps_build.htm)

[Erfahren Sie etwas über Aufbau und Erstellung von Kartentypen in Tableau.](https://help.tableau.com/current/public/desktop/de-de/maps_build.htm#Types)

Suchen Sie nach Inhalt für Fortgeschrittene? Weitere Informationen finden Sie unter [Zuordnungsserien in der Tableau-Community](https://community.tableau.com/people/sarah.battersby.0/content).

Durchsuchen Sie [weiteren Hilfe-Inhalt](https://help.tableau.com/current/public/desktop/de-de/maps.htm) nach Zuordnungen.

Haben Sie eine bestimmte Frage oder ein bestimmtes Problem? Gehen Sie in das [Forum Zuordnung](https://community.tableau.com/community/forums/content?filterID=contentstatus%5Bpublished%5D~category%5Bmaps-geocoding%5D) in der Tableau-Community, oder durchsuchen Sie die [Knowledge-Base](https://www.tableau.com/de-de/support/knowledgebase).