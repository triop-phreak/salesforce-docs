---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb30fb3c9f86466a0dee73fa0c7b2ba01177ebcea7602239578603db2b9de952
title: Bewährte Methoden für effiziente Dashboards
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/dashboards_best_practices.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/dashboards_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9d45dee705bb344264f9a6be298edeec4c7184124b749fc8fc03e07acc7d1043
description: "Apply best practices for effective dashboards: know your purpose, audience, layout, and interactivity."
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Bewährte Methoden für effiziente Dashboards

Mit einem gut gestalteten Dashboard können die Aktivitäten in Ihrem Unternehmen abgestimmt, wichtige Detailinformationen erkannt und die Entscheidungsfindung beschleunigt werden. In diesem Thema finden Sie Tipps zu bewährten Methoden für die Erstellung von effizienten Dashboards in Tableau.

## Was ist Ihr Ziel?

### Erkennen des Zwecks und der Zielgruppe

Die besten Visualisierungen zeichnen sich durch einen klaren Zweck aus und sind hilfreich für die vorgesehene Zielgruppe. Was möchten Sie mit diesem Dashboard aussagen? Stellen Sie eine Schlussfolgerung dar oder eine entscheidende Frage?

Wenn Sie wissen, was Sie sagen möchten, ist es auch wichtig zu wissen, wem Sie es sagen. Ist Ihre Zielgruppe mit diesem Thema sehr gut vertraut, oder ist es neu für sie? Welche Hinweise benötigen sie? Denken Sie über diese Fragen nach, bevor Sie mit der Gestaltungsphase beginnen. Dies kann Ihnen dabei helfen, ein erfolgreiches Dashboard zu erstellen.

### Nutzen des am meisten angesehenen Punkts

Die meisten Betrachter beginnen mit dem Durchsuchen von Webinhalten in der oberen linken Ecke einer Webseite. Wenn Sie den Hauptzweck Ihres Dashboards kennen, sollten Sie die wichtigste Ansicht so platzieren, dass sie die obere linke Ecke Ihres Dashboards ausfüllt. Im folgenden Dashboard hat der Autor entschieden, dass die Kartenansicht die wichtigste Botschaft enthält.

![Eine Karte der Vereinigten Staaten, Balkendiagramme, die den Gewinn nach Bundesstaaten darstellen, und Tabellen, die den Gewinn nach Segmenten und den Umsatz mit Durchschnittsgewinn nach Unterkategorie detailliert aufführen.](/tableau/current/de-de/pro/desktop/de-de/Img/dashboard_best_practices3.png)

## Gestaltung für die reale Welt

### Festlegen der Gestaltung für die tatsächliche Anzeigengröße

Standardmäßig sind die Tableau-Dashboards so eingestellt, dass sie eine feste Größe haben. Wenn Sie diese Einstellung beibehalten, achten Sie darauf, dass Ihre Visualisierung mit der Größe erstellt wird, mit der sie betrachtet wird. Sie können die Option Größe auch auf Automatisch einstellen, sodass Tableau die Gesamtausmaße der Visualisierung automatisch an die Bildschirmgröße anpasst. Wenn Sie beispielsweise ein Dashboard mit 1.300 x 700 Pixeln erstellen, wird Tableau die Größe des Dashboards für kleinere Displays anpassen, was mitunter dazu führen kann, dass Ansichten oder Bildlaufleisten gestaucht angezeigt werden. Mit dem Feature Bereich für die Größenanpassung lässt sich dies vermeiden.

![Ein Menü zum Auswählen einer festen oder relativen Größe auf einem Dashboard, mit Option für eine Gerätevorschau.](/tableau/current/de-de/pro/desktop/de-de/Img/sizing3.png)

Wenn Sie Tableau Desktop zum Erstellen von Dashboards verwenden, können Sie die Gestaltung auch auf bestimmte Geräte-Layouts ausrichten. So enthält Ihr Dashboard beispielsweise einen bestimmten Satz von Ansichten und Objekten für Tablets und einen anderen für Smartphones. Die dazu erforderlichen Schritte finden Sie im Abschnitt [Erstellen von Dashboard-Layouts für unterschiedliche Gerätetypen](https://help.tableau.com/current/pro/desktop/de-de/dashboards_dsd_create.htm)

### Beschränken der Anzahl an Ansichten

Normalerweise ist es sinnvoll, die Anzahl der Ansichten in Ihrem Dashboard auf zwei oder drei zu beschränken. Wenn Sie zu viele Ansichten hinzufügen, können die visuelle Klarheit und das Gesamtbild in Details versinken. Wenn Sie denken, dass der Umfang Ihrer Story mehr als zwei oder drei Ansichten benötigt, können Sie immer weitere Dashboards erstellen.

Zu viele Ansichten können auch die Leistung Ihres Dashboards nach der Veröffentlichung stören. Weitere Details zur Leistung finden Sie unter [Beschleunigen von Visualisierungen](https://help.tableau.com/current/pro/desktop/de-de/perf_visualization.htm).

![Beschränken Sie die Anzahl der Ansichten in Ihrem Dashboard.](/tableau/current/de-de/pro/desktop/de-de/Img/dashboard_best_practice1.gif)  
Klicken Sie zur erneuten Wiedergabe auf das Bild.

## Interaktive Elemente wecken Neugier

### Anzeigen von Filtern

Mithilfe von Filtern können Benutzer festlegen, welche Daten in der Ansicht angezeigt werden.

So aktivieren Sie Filter für ein Feld:

- In Tableau Desktop: Klicken Sie mit der rechten Maustaste auf das Feld im Fenster "Daten", und wählen Sie **Filter anzeigen** aus.
- In Tableau Server oder Tableau Cloud: Klicken Sie in der Symbolleiste auf Karten ein-/ausblenden > Filter.

Sie können jeden Filter für unterschiedliche Datentypen anpassen. Sie können beispielsweise Filter als Kontrollkästchen mit mehreren Auswahlmöglichkeiten, als Optionsfelder für eine Einzelauswahl, als Dropdown-Listen usw. anzeigen. Sie können eine Suchschaltfläche, die Option zum Anzeigen aller Felder, Null-Steuerelemente und weitere Optionen integrieren. Sie können auch den Titel eines Filters bearbeiten, um Ihren Viewern eindeutige Anweisungen zum Interagieren mit den Daten bereitzustellen.

![Eine Tabelle zeigt den Gewinn nach Segmenten für verschiedene Kategorien und Unterkategorien für Möbel, Bürobedarf und Technologie.](/tableau/current/de-de/pro/desktop/de-de/Img/best-practice-viz-design7.png)

### Aktivieren der Hervorhebung

Sie können mithilfe der Schaltfläche **Hervorheben** auf der Symbolleiste die Hervorhebung zwischen Ansichten festlegen. Wenn die Hervorhebungsaktion aktiviert ist, wird eine Auswahl in einer Ansicht verwendet, um verwandte Daten in einer anderen Ansicht hervorzuheben. Sie können die Hervorhebung für alle Felder aktivieren oder bestimmte Felder dafür auswählen. Weitere Informationen zu den unterschiedlichen Methoden zum Hervorheben von Daten finden Sie unter [Hervorhebungsaktionen](https://help.tableau.com/current/pro/desktop/de-de/actions_highlight.htm).

Sie können auch eine Hervorhebung anzeigen, um Ihren Kunden das Hervorheben von Teilen einer Ansicht basierend auf ihrer Eingabe oder Auswahl zu ermöglichen.

So zeigen Sie eine Hervorhebung an:

1. Gehen Sie zu dem Arbeitsblatt, in dem sich die Ansicht befindet (oder wählen Sie im Dashboard die Option Gehe zu Blatt).
2. Klicken Sie mit der rechten Maustaste auf das Feld, das hervorgehoben werden soll (und das ein diskretes Feld sein muss), und wählen Sie Hervorhebung anzeigen aus:
    
    ![Eine Tabelle, die den Gewinn nach Segmenten anzeigt, wobei das Kontextmenü erweitert und die Option „Hervorhebung anzeigen“ ausgewählt und hervorgehoben ist.](/tableau/current/de-de/pro/desktop/de-de/Img/dashboard_best_practices4.png)
    
    Im Bereich für Hervorhebungen können Ihre Benutzer Begriffe zum Hervorheben von Daten in der Ansicht auswählen oder eingeben:
    
    ![Eine Tabelle, die den Gewinn nach Segmenten anzeigt, mit Suchtext, der in den Konfigurationsoptionen für hervorgehobene Unterkategorien eingegeben wurde.](/tableau/current/de-de/pro/desktop/de-de/Img/dashboard_best_practices5.png)