---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a6240c2584cb089b1ab5656873642b69773069dd483713cb841a9017d28b4c5
title: Neu hinzugefügte Verbesserungen bei der Barrierefreiheit in den einzelnen Versionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/tableau/accessibility_updates.md
canonical_url: https://help.tableau.com/current/tableau/de-de/accessibility_updates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42180ea192c77e7be4e35531718597a8f91f42d7dc9ce50956083212747f0dd4
description: "Hinweis: Wenn Sie wissen möchten, welche Funktionen alle in einer bestimmten Version von Tableau neu hinzugefügt wurden, verwenden Sie den Tableau Release Navigator"
---
[Zum Hauptinhalt springen](#main-content)

# Neu hinzugefügte Verbesserungen bei der Barrierefreiheit in den einzelnen Versionen

> [!TIP]
> 
> **Hinweis**: Wenn Sie wissen möchten, welche Funktionen alle in einer bestimmten Version von Tableau neu hinzugefügt wurden, verwenden Sie den [Tableau Release Navigator](https://help.tableau.com/current/tableau/de-de/whatsnew_all.htm).

## Verbesserungen bei der Barrierefreiheit in Tableau 2026.3

### Erweiterte vom Betrachter gesteuerte Designs

Vom Betrachter gesteuerte Designs werden um Visualisierungen erweitert.Betrachter können zwischen hellem und dunklem Modus wählen, wobei sich Visualisierungen automatisch an die Dunkelmodus-Version der vom Autor ausgewählten Farben anpassen.

### Erstellung zugänglicher Dashboards

Autoren können jetzt mithilfe eines neuen alphanumerischen Rasters, das für unterstützende Technologien entwickelt wurde, in Containern navigieren und Arbeitsbereichselemente positionieren.Diese Aktualisierung ermöglicht es Screenreader-Benutzern, das räumliche Layout zu verstehen und Änderungen im Arbeitsbereich in Echtzeit zu verfolgen.

## Verbesserungen bei der Barrierefreiheit in Tableau 2026.2

### Vom Betrachter gesteuerte Designs

Kunden können wählen, ob das Ansichtsportal von Tableau im dunklen oder hellen Modus angezeigt wird.Dieser erste Lieferpunkt gilt nur für die Symbolleiste und die Navigationsbereiche.

### Erweiterte Erstellung zugänglicher Visualisierungen

Beim Erstellen von Visualisierungen können Autoren ein Kontextmenü für jedes Element im Dashboard-Erstellungsbereich verwenden, um Elemente ohne Maus in den Arbeitsbereich zu verschieben.Diese Aktualisierung bietet Unterstützung für zusätzliche Ablegeziele im gesamten Dashboard-Arbeitsbereich.

## Verbesserungen bei der Barrierefreiheit in Tableau 2026.1

### Barrierefreie Visualisierungserstellung

Autoren können jetzt webbasierte Visualisierungen erstellen und Felder anordnen, indem sie nur eine Tastatur und ein Bildschirmlesegerät verwenden.Dieses Update sorgt für eine konsistente Barrierefreiheit für unsere Kunden, da Benutzer Erkenntnisse generieren können, ohne eine Maus zu benötigen.

## Verbesserungen bei der Barrierefreiheit in Tableau 2025.3

### Alternativtext für Filter

Autoren können Personen, die Screenreader verwenden, Kontext dazu bereitstellen, was ein Filter an einem Dashboard oder einer Visualisierung ändert.

So fügen Sie einem Filter Alternativtext hinzu:

1. Wählen Sie in der Symbolleiste Arbeitsblatt und dann Barrierefreiheit aus.
2. Wählen Sie in der Dropdown-Liste "Alt-Text filtern" den gewünschten Filter aus.
3. Geben Sie den Alternativtext in das dafür vorgesehene Feld ein.
4. Wählen Sie OK aus.

### Auswahl der Screenreader-Ankündigung

Autoren von Tableau Cloud, Tableau Server und Tableau Public können jetzt anpassen, wie unterstützende Technologien Markierungen in einer Visualisierung ankündigen.Sie können für diese Ankündigungen entweder Markierungsmetadaten oder Markierungs-QuickInfos verwenden.Standardmäßig sagen Bildschirmlesegeräte Markierungsmetadaten an. Diese Entscheidung haben wir getroffen, da nicht alle Visualisierungen QuickInfos enthalten.

So wählen Sie Markierungs-QuickInfos für Screenreader-Ansagen aus:

1. Wählen Sie in der Symbolleiste Arbeitsblatt und dann Barrierefreiheit aus.
2. Aktivieren Sie das Kontrollkästchen Verwenden Sie die Quickinfos von Markierungen als alternativen Text für Markierungen.
3. Wählen Sie OK aus.  
      
    ![Dialogfeld „Barrierefreiheit“ mit Beschriftungen zum Hinzufügen von Alternativtext für Filter (1) und Verwenden von Markierungs-Quickinfos für Alternativtext für Markierungen (2).](/tableau/current/de-de/tableau/de-de/Img/alt_text_for_filters.png)  
    (1) Verwenden von Alternativtext für Filter.
    
    (2) Ändern der Auswahl der Bildschirmleser-Ansage.

## Verbesserungen bei der Barrierefreiheit in Tableau 2025.1

### Ausführen von Aktionen in Visualisierungen

Benutzer können nun Daten in einer Quickinfo beibehalten, ausschließen und sortieren.Außerdem können sie Markierungen in einer Visualisierung auch ohne Maus auswählen und hervorheben.

Die Möglichkeit, auch ohne Maus Aktionen in einer Visualisierung auszuführen, versetzt mehr Menschen in die Lage, Daten zu erkunden, zu verstehen und damit zu interagieren.Mithilfe der Leer-, Eingabe- und Pfeiltasten können Sie bestimmte Markierungen beibehalten, ausschließen und hervorheben.  
  
![Verwendung einer Tastatur zum Navigieren in einer Markierung, wo Sie auswählen können, ob eine Markierung beibehalten oder ausgeschlossen werden soll.](/tableau/current/de-de/tableau/de-de/Img/access_actions.png)  
  

### Barrierefreiheit beim Datenmodell

Mit diesem Update können Benutzer ihre Tastatur verwenden, um mithilfe der Tabulator- und Pfeiltasten zwischen Tabellen und verwandten Feldern im Datenmodell zu wechseln.Ein Bildschirmleser wird Informationen aus Quickinfos und Informationen zu den Tabellen, die Sie auswählen, vorlesen.Bei Beziehungen wird der Bildschirmleser Kontext bereitstellen.Er teilt Ihnen mit, zu welchen Tabellen Sie navigieren müssen, je nach dem Tabellenursprung der Beziehung.  
  
![Verwenden einer Tastatur zum Navigieren durch Tabellen und Felder in einem Tableau-Beziehungs-Datenmodell.](/tableau/current/de-de/tableau/de-de/Img/access_data_model.png)  
  

### Einstellungen zur Barrierefreiheit: Passen Sie an, wann Informationsbenachrichtigungen automatisch geschlossen werden sollen.

Standardmäßig werden Benachrichtigungen, die nicht kritische Informationen kommunizieren, nach 5 Sekunden automatisch geschlossen.Mit diesem Update können Sie die Einstellung ändern, um die Zeitdauer zu verlängern, nach der nicht kritische Benachrichtigungen automatisch geschlossen werden sollen oder dass sie nicht automatisch geschlossen werden sollen.  
  
![Die Einstellung für Barrierefreiheit in Tableau Cloud, mit der Benutzer festlegen können, dass nicht kritische Benachrichtigungen nicht automatisch geschlossen werden.](/tableau/current/de-de/tableau/de-de/Img/access_settings.png)  
  

- Um diese Einstellung zu ändern, wechseln Sie in Tableau Cloud zu Eigene Kontoeinstellungen.
- Wählen Sie die Registerkarte Einstellungen aus und gehen Sie zum Abschnitt Barrierefreiheit.
- Aktivieren oder deaktivieren Sie das Kontrollkästchen zum automatischen Schließen nicht kritischer Warnungen.
- Verwenden Sie die Pfeiltasten, um die Zeitdauer zum Schließen nicht kritischer Warnungen zu erhöhen oder zu verringern.

## Verbesserungen bei der Barrierefreiheit in Tableau 2024.3

### Navigation in Visualisierungen: Online-Visualisierungen aller Typen

Sie können jetzt durch Markierungen in allen Typen von Online-Visualisierungen per Tastatur und anderen unterstützenden Technologien in Tableau Cloud navigieren.

Um diese Funktion zu aktivieren, gehen Sie zu einer Visualisierung und drücken Sie die Eingabetaste.

1. Wenn Sie die Eingabetaste noch einmal betätigen, können Sie durch die Markierungen navigieren.
2. Verwenden Sie die Pfeiltasten, um zwischen Kopfzeilen, Spalten und Zeilen zu navigieren.

Wenn Ihre Visualisierung über eine Doppelachse verfügt oder es sich um ein Streudiagramm oder eine Karte handelt, wird eine zusätzliche Navigationsmöglichkeit angezeigt.Verwenden Sie die Pfeiltasten, um den Fokus auf eine Markierungsgruppe zu verschieben, und drücken Sie die Eingabetaste, um durch die Markierungen in der Gruppe zu navigieren.

1. Mithilfe der Esc\-Taste gelangen Sie wieder aus der Texttabelle heraus.

## Verbesserungen bei der Barrierefreiheit in Tableau 2024.2

### Navigation in Visualisierungen: Alle linearen Visualisierungen

Benutzer können jetzt die Tastatur verwenden, um in manchen Visualisierungen in Markierungen zu navigieren, einschließlich Balken- und Liniendiagrammen, Kombinationsdiagrammen, Heatmaps usw.Nicht dazu gehören Visualisierungen, die Streudiagramme und Karten sind.Einem Kunden, der einen Bildschirmleser verwendet, werden die Informationen zu jeder Quickinfo vorgelesen.

Lineare Visualisierungen folgen einer natürlichen Lesereihenfolge, wie zum Beispiel ein Liniendiagramm.  
  
![Eine lineare Visualisierung eines Liniendiagramms.](/tableau/current/de-de/tableau/de-de/Img/linegraph.png)

Nichtlineare Visualisierungen folgen keiner natürlichen Lesereihenfolge, wie etwa ein Streudiagramm.  
  
![Eine nichtlineare Visualisierung eines Streudiagramms.](/tableau/current/de-de/tableau/de-de/Img/scatterplot.png)  

Um diese Funktion zu aktivieren, navigieren Sie einfach zu einer Texttabelle.

1. Betätigen Sie die Eingabetaste, um auf die Visualisierung zuzugreifen.
2. Wenn Sie die Eingabetaste noch einmal betätigen, können Sie durch die Markierungen navigieren.
3. Von dort aus verwenden Sie die Pfeiltasten, um zwischen den Spalten, Zeilen und Kopfzeilen zu navigieren.

## Verbesserungen bei der Barrierefreiheit in Tableau 2024.1

### Navigation in Visualisierungen: Texttabellen

Benutzer können jetzt komplett per Tastatur oder mithilfe unterstützender Technologie durch die Markierungen einer Texttabelle navigieren.Einem Kunden, der einen Bildschirmleser verwendet, werden die Informationen zu jeder Quickinfo vorgelesen.

Um diese Funktion zu aktivieren, navigieren Sie einfach zu einer Texttabelle.

1. Betätigen Sie die Eingabetaste, um auf die Visualisierung zuzugreifen.
2. Wenn Sie die Eingabetaste noch einmal betätigen, können Sie durch die Markierungen navigieren.
3. Von dort aus verwenden Sie die Pfeiltasten, um zwischen den Spalten, Zeilen und Kopfzeilen zu navigieren.

Wir haben das Design „Datenansicht“ so aktualisiert, dass es mithilfe der Tastenkombination Umschalttaste + Eingabetaste geöffnet wird.

## Verbesserungen bei der Barrierefreiheit in Tableau 2023.3

### Bearbeitbarer Alternativtext

Benutzer haben in der Cloud- und Server-Version jetzt drei Einstiegspunkte zum Bearbeiten von alternativem Text („Alt-Text“).Dazu gehören neben dem Arbeitsblatt und dem Bereich „Datenhandbuch“ auch ein Visualisierungs-Kontextmenü in einem Dashboard.  
  
![Ein Visualisierungs-Kontextmenü, auf das in einem Dashboard zugegriffen wird, wobei der Menüpunkt „Barrierefreiheit“ ausgewählt ist.](/tableau/current/de-de/tableau/de-de/Img/accessibility_dashboardcontext.png)

Diese Funktion ist jetzt – einschließlich aller drei Zugriffsmöglichkeiten – in Tableau Desktop verfügbar.

Alternativtext macht nur in online gerenderten Visualisierungen einen Sinn.

## Verbesserungen bei der Barrierefreiheit in Tableau 2023.2

### Verbesserungen bei der Barrierefreiheit in Karten

Wir haben Inhaltsmetadaten in ein Popover-Widget verschoben, damit sie leichter gefunden werden können.Außerdem haben wir der Rasteransicht eine vollständige Tastaturnavigation (einschließlich Auswahl- und Stapelaktionen) hinzugefügt.Diese Aktionen sind jetzt im mobilen Browser verfügbar.Der Fokusindikator wurde dahingehend geändert, dass Kunden sicher durch die Inhalte navigieren können.

### Bearbeitbarer Alternativtext

Benutzer können jetzt den automatisch generierten Alternativtext (oder „Alt-Text“) in Tableau Cloud und Server bearbeiten.Dies kann über den Bereich „Datenhandbuch“ und das Menü „Arbeitsblatt“ durchgeführt werden.  
  
![Das Dialogfeld „Alt-Text bearbeiten“, zugegriffen per „Datenhandbuch“.](/tableau/current/de-de/tableau/de-de/Img/accessibility_alttext.png)

## Verbesserungen bei der Barrierefreiheit in Tableau 2023.1

### Automatisch generierter Alternativtext

Für Kunden, die Bildschirmleser verwenden, halten Visualisierungen jetzt automatisch generierte Alternativtexte bereit.Der alternative Text wird aus einer Formel generiert, die den Titel, den Visualisierungstyp und Informationen zu den Spalten und Zeilen enthält.

### Feature-Navigation links

Wir haben doppelte Beschriftungen entfernt und Kontext hinzugefügt.

## Verbesserungen bei der Barrierefreiheit in Tableau 2022.4

### Miniaturkarten-Links

Komplexe URLs in Miniaturkarten wurden durch den Namen des jeweiligen Inhalts ersetzt.So würde zum Beispiel ein Bildschirmleser nicht die volle URL vorlesen („https://help.tableau.com/current/pro/desktop/de-de/accessibility\_dashboards.htm“), sondern den Titel der Webseite – „Erstellen von barrierefreien Dashboards“.

## Verbesserungen bei der Barrierefreiheit in Tableau 2021.3

### Reihenfolge der Tastaturnavigation

Die Standardnavigation für Visualisierungen wurde dahingehend aktualisiert, dass sie sich grundsätzlich von links nach rechts und von oben nach unten bewegt.Wir haben auch einen manuellen Prozess zum Aktualisieren der Tabulatorreihenfolge hinzugefügt.Anweisungen dazu finden Sie in diesem Hilfedokument.

### Farbpaletten mit hohem Kontrast

Wir haben kontrastreiche Farbpaletten für Visualisierungen hinzugefügt.  
  
![Das Dialogfeld „Farben bearbeiten“ mit ausgewählter Palette „Farbenblind“.](/tableau/current/de-de/tableau/de-de/Img/access_colorblindpalette.png)