---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40d31b9819c4e03417deb5229cc6d233d6e7e33d354a398e145ebea4ca06b72f
title: Verwenden von Parametern, um Ansichten interaktiver zu gestalten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/changing-views-using-parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/changing-views-using-parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 517764cfdc64776e1d0f3fa3a1e7d417cf77d974cac2315a59075539820df23f
description: Use parameters and calculated fields to let viewers interactively change what a view displays.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von Parametern, um Ansichten interaktiver zu gestalten

Parameter sind nützlich, wenn Sie einen Bericht interaktiver und flexibler gestalten oder mit hypothetischen Szenarien experimentieren möchten. Angenommen, Sie sind sich nicht sicher, welche Felder Sie in die Ansicht integrieren möchten oder welches Layout für Ihre Benutzer am besten geeignet ist. Dann können Sie Parameter in Ihre Ansicht integrieren, damit Benutzer wählen können, wie Sie die Daten betrachten möchten.

Wenn Sie Parameter verwenden, müssen Sie diese irgendwie mit der Ansicht verknüpfen:

- Sie können Parameter in Berechnungen und berechneten Feldern verwenden, die in der Ansicht verwendet werden.
- Sie können die Parametersteuerung in der Sicht für Benutzer zur Parameterauswahl anzeigen.
- Sie können Parameter in [Parameteraktionen](https://help.tableau.com/current/public/desktop/de-de/actions_parameters.htm)referenzieren.

Entscheiden Sie vor Beginn, welche Felder Sie interaktiv machen möchten. Sie könnten es Benutzern beispielsweise ermöglichen, die Kategorien innerhalb einer Dimension nach Farben oder Umsatzdaten über einen von ihnen gewählten Zeitraum anzuzeigen. Im hier beschriebenen Beispiel wird eine Tabelle eingerichtet, für die Benutzer die Dimensionen auswählen können, die in den Spalten und Zeilen angezeigt werden.

**Video ansehen:** Eine ausführliche Präsentation finden Sie hier [Parameter | Oh, the places you'll go!](https://youtu.be/Xk9HnpmWtsU) (Was Sie alles erleben werden). (45 Minuten).  
  
**Weitere Informationen**: Siehe [Verwenden von Parametern zum Hinzufügen mehrerer Ansichten zu Ihrer Visualisierung](http://www.tableau.com/de-de/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) in dem Tableau-[Blog](https://www.tableau.com/de-de/about/blog) und diverse praktische Themen über die Verwendung von Parametern auf der [Data School](https://www.thedataschool.co.uk/)\-Website.

## Erstellen der Parameter

In diesen Schritten wird die Beispielarbeitsmappe „Superstore“ verwendet, um neue Parameter zu erstellen.

1. Öffnen Sie Tableau Desktop, und öffnen Sie die Beispielarbeitsmappe „Superstore“.
2. Klicken Sie im Datenbereich auf den Dropdown-Pfeil in der oberen rechten Ecke, und wählen Sie Parameter erstellen aus.
3. Führen Sie im Dialogfeld "Parameter erstellen" die folgenden Schritte durch:

1. Benennen Sie den Parameter, sodass Benutzer erkennen, was Änderungen daran bewirken. Im Beispiel wird **Überschrift Spalte 1 auswählen** verwendet.
2. Wählen Sie für den **Datentyp** die Option **Zeichenfolge** aus.
3. Wählen Sie für **Zulässige Werte** die Option **Liste** aus, geben Sie **Keine** als ersten Wert in der Liste ein und drücken Sie anschließend die **Eingabetaste**.
4. Füllen Sie die Liste aus, indem Sie die Namen der zusätzlichen Dimensionsfelder eingeben, die Sie durch den Parameter anzeigen möchten.
    
    **Hinweis:** In diesem Beispiel werden Kundenname, Branche des Kunden, Region, Abteilung und Kategoriefelder verwendet. Dabei handelt es sich um Dimensionen desselben Datentyps (Zeichenfolge). Wenn diese Liste eine Kennzahl wie den Gewinn enthalten sollte, wäre es eine Möglichkeit, die Kennzahl in einen Zeichenfolgewert zu konvertieren. Sie würden so vorgehen, wenn Sie das berechnete Feld anhand der Funktion `STR()` erstellen würden. In diesem Artikel wird nur das Szenario mit einem einzelnen Datentyp beschrieben.
    
    Die Aliasse **Anzeigen als** enthalten standardmäßig den Feldnamen; für diese Übung können Sie sie belassen, wie sie sind.
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/change-view-parameters-DPV.png)
5. Klicken Sie auf **OK**, um zum Dialogfeld "Berechnetes Feld" zurückzukehren.

5. Wiederholen sie den vorigen Schritt, um die folgenden zusätzlichen Parameter zu erstellen:
    
    - Überschrift für Spalte 2 auswählen
    - Überschrift für Zeile 1 auswählen
    - Überschrift für Zeile 2 auswählen
    
    **Tipp:** Statt jeden Wert in die Liste einzugeben, können Sie einfach auf **Werte hinzufügen von > Parameter** klicken, um sie aus **Überschrift von Spalte 1 auswählen** hinzuzufügen.

## Erstellen der berechneten Felder

In diesen Schritten wird das Beispiel "Superstore" verwendet, um die berechnete Felder zu erstellen, die Ihre Parameter nutzen.

1. Klicken Sie im Datenbereich in der oberen rechten Ecke auf den Dropdown-Pfeil, und wählen Sie Berechnetes Feld erstellen aus.
2. Geben Sie im Dialogfeld "Berechnetes Feld" den Wert Kategorie für Spalte 1 als Namen ein.
3. Erstellen Sie im Dialogfeld "Berechnetes Feld" die folgende Berechnung für **Formel**:
    
    `CASE [Select Column 1 Heading]   WHEN 'Customer Name' THEN [Customer Name]   WHEN 'Customer Segment' THEN [Customer Segment]   WHEN 'Region' THEN [Region]   WHEN 'Department' THEN [Department]   WHEN 'Category' THEN [Category]   ELSE ''   END`
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/change-views-parameters2.png)
    
    Überprüfen Sie die Statusmeldung, um festzustellen, ob die Formel gültig ist, und klicken Sie dann auf **OK**.
    
    **Hinweis:** ELSE steht für den Wert **Keine**, den der Parameter enthält; er gibt eine leere Zeichenfolge zurück.
4. Erstellen Sie drei weitere berechnete Felder, eines für jeden der zusätzlichen Parameter, die Sie erstellt haben:
    
    | Parametername | Name des berechneten Feldes |
    | --- | --- |
    | Überschrift für Spalte 2 auswählen | Kategorie Spalte 2 |
    | Überschrift für Zeile 1 auswählen | Kategorie Zeile 1 |
    | Überschrift für Zeile 2 auswählen | Kategorie Zeile 2 |
    
    Die Basisformel für jedes berechnete Feld entspricht der im vorigen Schritt, es sei denn, Sie verweisen in jeder `CASE``statement.` auf einen anderen Parameter.

## Bereitstellen einer Methode für Benutzer zur Interaktion mit den Ansichten

Danach zeigen Sie das Parametersteuerelement an, sodass Benutzer die Kategorien auswählen können, die sie anzeigen möchten.

1. Gehen Sie für jeden erstellten Parameter folgendermaßen vor:
    
    Klicken Sie unter "Parameter" mit der rechten Maustaste auf den Parameter, und wählen Sie **Parametersteuerelement anzeigen** aus.
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/change-views-parameters4.png)
2. Ziehen Sie im Datenbereich die erstellten berechneten Felder zu den Containern "Spalten" und "Zeilen".
3. Ziehen Sie im Datenbereich eine Kennzahl zur Ansicht. In diesem Beispiel wird **Umsatz** auf **Beschriftung** auf der Karte "Markierungen" platziert.
4. Testen Sie Ihre Parameter, indem Sie die Felder in den Parametersteuerelementen auswählen.
    
    **Tipps:**
    
    - Sortieren Sie die dynamischen Dimensionsfelder in alphabetischer Reihenfolge.
    - Blenden Sie die Feldbeschriftungen für Zeilen und Spalten aus.
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/change-views-parameters5.png)
5. Setzen Sie alle Parameter auf **Keine** zurück, und veröffentlichen Sie die Arbeitsmappe auf Tableau Server.
    
    ![](/tableau/current/de-de/public/desktop/de-de/Img/change-views-parameters6.png)
    
    Benutzer können eigene Berichte einrichten, die Parametereinstellungen speichern und Ansichten für andere freigeben.

## Zusätzliche Informationen

Weitere Informationen zum Erstellen dynamischer Ansichten finden Sie unter [Umkehren von Kennzahlen mithilfe von Parametern](https://help.tableau.com/current/pro/desktop/de-de/parameters_swap.htm).

Informationen zu den verschiedenen Bereichen der Tableau-Oberfläche, in denen Sie Parameter erstellen und integrieren können, finden Sie unter [Erstellen von Parametern](https://help.tableau.com/current/public/desktop/de-de/parameters_create.htm) und den entsprechenden Themen in der Tableau-Hilfe.

**Haftungsausschluss**: In diesem Abschnitt werden Informationen zu Parametern bereitgestellt. Sie stammen von dem Drittanbieter-Blog [The Information Lab: Datenschule](http://www.thedataschool.co.uk/blog/). Bitte beachten Sie: Die Verweise auf Inhalte von Drittanbietern werden so weit wie möglich aktuell gehalten. Die von uns hier zur Verfügung gestellten Informationen können sich jedoch ohne Vorankündigung ändern, wenn sich der Inhalt ihrer Website ändert.