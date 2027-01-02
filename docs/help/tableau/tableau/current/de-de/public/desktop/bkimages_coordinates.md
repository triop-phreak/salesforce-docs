---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9400e5b1becf4b6e90d83c7d314f9033fc07b7b659ec406583b3a0d514af300a
title: Ermitteln der Koordinaten von Hintergrundbildern
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/bkimages_coordinates.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/bkimages_coordinates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2536c9b12b37983e9cb67a1a428519cc96e4cfb5a42fa86aa3100436a75d144
description: Plot data points on a background image by creating an X/Y coordinate table and joining it to your data.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Ermitteln der Koordinaten von Hintergrundbildern

Es kann sein, dass Sie in vielen Szenarien Ihre Daten lieber auf einem Hintergrundbild anstatt auf einer Tableau-Karte darstellen wollen. In diesem Artikel wird erläutert, wie Sie Datenpunkte auf ein Hintergrundbild plotten.

Dieses Verfahren umfasst mehrere Schritte:

1. Erstellen Sie eine Tabelle in Ihrer Datenquelle für die X- und Y-Koordinaten.
2. Stellen Sie eine Verbindung zu Ihrer Datenquelle in Tableau Desktop her und verknüpfen Sie die Koordinatentabelle mit den restlichen Daten.
3. Importieren Sie Ihr Hintergrundbild und erstellen Sie die Ansicht.
4. Versehen Sie die Punkte auf dem Hintergrundbild mit Anmerkungen.
5. Fügen Sie der Koordinatentabelle in Ihrer Datenquelle Koordinaten hinzu.
6. Aktualisieren Sie die Datenquelle in Tableau.

## Schritt 1: Erstellen der Koordinatentabelle

Erstellen Sie eine Tabelle in der Datenquelle, die Spalten zur Identifizierung einer eindeutigen Markierung enthält. In diesem Beispiel gibt es drei Spalten:

- Die erste Spalte enthält die eindeutige Kennung für jede Markierung.
- Die anderen beiden Spalten enthalten die X- und Y-Koordinaten.

Nach der Erstellung der Spalten verknüpfen Sie die neue Koordinatentabelle mit der Original-Datenquelle. Die Verknüpfung erfolgt auf Basis der eindeutigen Kennung, die in der Original-Datenquelle und in der Koordinatentabelle verwendet wird (die Kennung, die eine einzelne Markierung repräsentiert).

1. Wählen Sie eine geeignete Maßskala für Ihr Hintergrundbild aus. Falls das Bild breiter als hoch ist, verwenden Sie für X: 0‒100 und für Y: 0‒50.
2. Für dieses Beispiel öffnen Sie die Excel-Datei "Sample Superstore" in Ihrem Tableau-Repository in Excel und wählen Sie eine neue Blattregisterkarte aus.
3. Fügen Sie auf der neuen Registerkarte eine Tabelle mit einer einzelnen Zeile ein, die eine der eindeutigen Kennungen und die X- und Y-Endpunkte enthält, die Sie für Ihre beiden Maßskalen ausgewählt haben.
    
    In diesem Fall ist **Produkt-Unterkategorie** eine Spalte in der Datei "Sample Superstore" und **Tabellen** eines ihrer Elemente. Der **X**\-Endpunkt ist **100** und der **Y**\-Endpunkt ist **50** ‒ entsprechend der Maßskala für das Hintergrundbild.
    
    ![In einer Tabelle werden Informationen zu Produktunterkategorien angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/BackgroundImage1_1.png)
4. Ändern Sie den Namen der Registerkarte in **Koordinaten** und speichern Sie die Datei.

## Schritt 2: Herstellen einer Verbindung zur Koordinatentabelle

1. Wählen Sie in einer neuen Tableau-Arbeitsmappe die Option **Verbindung zu Daten herstellen** aus.
2. Wählen Sie im Dialogfeld **Verbindung zu Daten herstellen** die Option **Microsoft Excel** aus und klicken Sie dann auf **Weiter**.
3. Gehen Sie auf der Datenquellenseite wie folgt vor:

- Ziehen Sie das Blatt "Bestellungen" in den Bereich "Verknüpfung".
- Ziehen Sie das Blatt "Koordinaten" in den Bereich "Verknüpfung".
- Klicken Sie auf das Verknüpfungssymbol, um die vorhandene Verknüpfung zu bearbeiten.
- Wählen Sie im geöffneten Dialogfeld "Verknüpfung" die Option **Links** und dann **Produkt-Unterkategorie** für die Spalte **Datenquelle** und **Produktname (Koordinaten)** für die Spalte **Koordinaten** aus.
    
    ![Eine Verbindungstabelle mit einem linken Join für die Produktunterkategorie und den Produktnamen (Koordinaten).](/tableau/current/de-de/public/desktop/de-de/Img/BackgroundImage13_1.png)

5. Schließen Sie das Dialogfeld "Verknüpfung" und wählen Sie dann die Blattregisterkarte aus, um ein Arbeitsblatt aufzurufen.

## Schritt 3: Importieren des Hintergrundbilds

1. Wählen Sie im neuen Arbeitsblatt **Karten** > **Hintergrundbilder**, **Beispiel ‒ Superstore** aus. Das Dialogfeld "Hintergrundbilder" wird geöffnet.
2. Klicken Sie im Dialogfeld **Hintergrundbilder** auf **Bild hinzufügen**.
3. Navigieren Sie im Dialogfeld **Hintergrundbild hinzufügen** zur entsprechenden Datei und wählen Sie sie aus.
4. Wählen Sie für **X-Feld** die Option **X** aus der Liste aus.
    
    **Hinweis:** Wenn "X-Feld" nicht in der Liste angezeigt wird, bedeutet dies, dass Sie den Datentyp des X-Felds in eine fortlaufende Zahl ändern müssen.  
      
    Um das Feld auf den Datentyp "Zahl" einzustellen, klicken Sie mit der rechten Maustaste auf das **X**\-Feld im Bereich "Daten" und wählen Sie dann **Datentyp ändern** > **Zahl (Ganzzahl)** aus. Um das Feld in ein fortlaufendes Feld zu konvertieren, klicken Sie mit der rechten Maustaste auf das **X**\-Feld im Bereich "Daten" und wählen Sie dann **In fortlaufend konvertieren** aus.  
      
    Wiederholen Sie diese Schritte für das **Y**\-Feld.
5. Geben Sie im Textfeld **Rechts** einen Wert von **100** ein (100 ist der Wert, den Sie in der Koordinatentabelle verwendet haben).
6. Wählen Sie für **Y-Feld** die Option **Y** aus der Liste aus.
7. Geben Sie im Textfeld **Oben** einen Wert von **50** ein (50 ist der Wert, den Sie in der Koordinatentabelle verwendet haben). Achten Sie darauf, den Wert in das richtige Textfeld einzugeben.
    
    ![Das Dialogfeld „Hintergrundbild hinzufügen“.](/tableau/current/de-de/public/desktop/de-de/Img/BackgroundImage3_1.png)
8. Klicken Sie auf **OK** und dann im Dialogfeld **Hintergrundbilder** ebenfalls auf **OK**. (Ignorieren Sie die Einstellung **Nein** der Option **Gültig** im Dialogfeld **Hintergrundbilder**.)

## Schritt 4: Auffinden der Koordinaten

1. Ziehen Sie **X** aus dem Bereich "Daten" in den Container **Spalten** und **Y** in den Container **Zeilen**.
2. Klicken Sie im Container **Spalten** mit der rechten Maustaste auf **X** und wählen Sie **Dimension** aus.
3. Klicken Sie im Container **Zeilen** mit der rechten Maustaste auf **Y** und wählen Sie **Dimension** aus.
    
    **Hinweis:** Dieser Schritt ist nur notwendig, wenn die X- und Y-Felder als Kennzahlen in Tableau eingefügt wurden.
    
    Das Hintergrundbild wird in der Ansicht angezeigt.
    
    ![Ein Dashboard mit einem Hintergrundbild.](/tableau/current/de-de/public/desktop/de-de/Img/BackgroundImage4_1.png)
4. Klicken Sie mit der rechten Maustaste auf die X-Achse und wählen Sie dann **Achse bearbeiten** aus.
    
    ![Die Option „Achse bearbeiten“ in einem Dropdown-Menü.](/tableau/current/de-de/public/desktop/de-de/Img/BackgroundImage5_0_0.png)
5. Wählen Sie im Dialogfeld **Achse bearbeiten** die Option **Fixiert** aus und geben Sie dann im Textfeld **Start** den Wert **0** und im Textfeld **Ende** den Wert **100** ein.
6. Klicken Sie auf **OK**.
7. Klicken Sie mit der rechten Maustaste auf die Y-Achse und wählen Sie dann **Achse bearbeiten** aus.
8. Wählen Sie im Dialogfeld **Achse bearbeiten** die Option **Fixiert** aus und geben Sie dann im Textfeld **Start** den Wert **0** und im Textfeld **Ende** den Wert **50** ein.
9. Klicken Sie auf **OK**.
    
    Nun beginnen die Achsen am Nullpunkt.
    
    ![Ein Hintergrundbild eines Grundrisses.](/tableau/current/de-de/public/desktop/de-de/Img/BackgroundImage7_1.png)
10. Klicken Sie mit der rechten Maustaste an eine beliebige Stelle auf dem Bild, an der Sie die Koordinaten einfügen wollen, und wählen Sie dann **Mit Anmerkung versehen** > **Punkt** aus.
    
    Weitere Informationen zum Beschriften von Markierungen oder Punkten in der Ansicht finden Sie im Abschnitt [Hinzufügen von Anmerkungen](https://help.tableau.com/current/public/desktop/de-de/annotations_annotations_add.htm) in der Tableau-Hilfe.
    
    ![Ein Dropdown-Menü mit Optionen zum Kommentieren eines Punkts oder Bereichs.](/tableau/current/de-de/public/desktop/de-de/Img/BackgroundImage8_1.png)
11. Klicken Sie im Dialogfeld **Anmerkung bearbeiten** auf **OK**.
12. Wiederholen Sie die Schritte 10 und 11 für jeden Punkt, den Sie mit einer Anmerkung versehen wollen.
    
    Die Koordinaten werden auf dem Hintergrundbild in Form einer Textbox angezeigt. Diese Textboxen können an eine andere, besser zur Anzeige geeignete Stelle verschoben werden. Klicken Sie einfach auf die Box und verschieben Sie sie. Sie können diese Textboxen auch in der Größe verändern, indem Sie an einem der Ziehgriffe zur Größenveränderung ziehen. Sie können einen Koordinatenpunkt an eine neue Position verschieben, indem Sie auf den Pfeilkopf klicken und diesen ziehen. Die Koordinaten in der Textbox ändern sich zur Anzeige der neuen Position.
    
    ![Ein rotes Rechteck hebt Koordinaten auf einem Grundriss hervor.](/tableau/current/de-de/public/desktop/de-de/Img/BackgroundImage10_1.png)
13. Fügen Sie dem Blatt "Koordinaten" in der Excel-Datei "Beispiel ‒ Superstore" diese Koordinaten hinzu und speichern Sie die Änderungen.
    
    ![Die Tabelle zeigt Produktunterkategorien und ihre jeweiligen X- und Y-Werte.](/tableau/current/de-de/public/desktop/de-de/Img/BackgroundImage11_1.png)
14. Wählen Sie in Tableau **Daten** > **Beispiel ‒ Superstore** > **Aktualisieren** aus.
    
    In der aktualisierten Ansicht werden Markierungen an den Koordinatenpositionen angezeigt.
    
    Wenn Sie die Textboxen nicht mehr anzeigen möchten, können Sie sie auswählen und vom Hintergrundbild entfernen.
    
    ![Ein Grundriss mit vier blauen Punkten, die mit Koordinaten markiert sind.](/tableau/current/de-de/public/desktop/de-de/Img/BackgroundImage12_1.png)

## Andere Ideen

Versuchen Sie, eine weitere Kennzahl im Container "Größe" zu platzieren, und verschieben Sie entweder eine Dimension oder eine Kennzahl in den Bereich "Farbe" der Karte "Markierungen". Fügen Sie Ihre eigenen benutzerdefinierten Formen hinzu. Entwickeln Sie leistungsstarke und einzigartige Analysen, indem Sie Aktionen zwischen dieser Ansicht und Ihren anderen Analysen erstellen.

Wenn Sie die X- und Y-Skalen ausblenden möchten, klicken Sie mit der rechten Maustaste auf das entsprechende Feld des Containers "Spalten" oder "Zeilen" und heben Sie dann die Auswahl von **Kopfzeile anzeigen** auf.

## Siehe auch

- [Verwenden von Hintergrundbildern in Ihren Ansichten](https://help.tableau.com/current/public/desktop/de-de/bkimages.htm)
- [Karten und geografische Datenanalyse in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps.htm)