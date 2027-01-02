---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ef2cf69a54677e21d0d948f44ca642ca3a325d2264f9b1f68f1831b59824707b
title: Erstellen von Dashboards für leichtere Zugänglichkeit
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/accessibility_dashboards.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/accessibility_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc24554beac2c8a57172b6d2e36f4358475844ea5e5985ea2a2ffd1108e9aff9
description: Build WCAG 2.2 AA-compliant dashboards with keyboard navigation, focus order, and accessible formatting.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Zugängliche Dashboards erstellen

Mit Tableau können Sie Dashboards erstellen, die den Web Content Accessibility Guidelines (Richtlinien für barrierefreie Webinhalte) (WCAG 2.2 AA) entsprechen. Dies ist nützlich, wenn Sie Ihre Dashboards für möglichst viele Personen zugänglich machen möchten oder wenn Ihre Tätigkeit den Anforderungen der [US Section 508](https://www.section508.gov/) oder anderen Gesetzen und Vorschriften zur Barrierefreiheit entsprechen muss.

So machen Sie ein Dashboard verfügbar:

1. Erstellen eines Dashboards entweder in Tableau Desktop oder im Web Authoring auf Tableau Server oder in Tableau Cloud
2. Veröffentlichen und Einbetten dieses Dashboards in eine Webseite, die den Richtlinien für Eingabehilfen (Web Content Accessibility Guidelines, WCAG 2.2 AA) entspricht

In diesem Thema wird erläutert, wie Bildschirmlesegeräte Benutzern beim Navigieren in Dashboards helfen können, in welcher Reihenfolge Objekte oder Ansichten in einem Dashboard gelesen werden, welche Elemente zugänglich sind und wie ein vorhandenes Dashboard für alle besser zugänglich gemacht werden kann.

## Dashboard-Tastaturnavigation und Fokusreihenfolge

Tableau verfügt über Tastenkombinationen, sodass Benutzer auch nur mithilfe einer Tastatur navigieren können. Weitere Informationen finden Sie unter [Tastaturzugriff für Tableau im Web](https://help.tableau.com/current/pro/desktop/de-de/access_keyboard_navigation.htm).

Beachten Sie beim Erstellen eines Dashboards, dass Bildschirmlesegeräte Ansichten oder Objekte in einem Dashboard in der Reihenfolge lesen, in der sie hinzugefügt wurden. Wenn Ihr Dashboard beispielsweise ein Textobjekt enthält mit Informationen, die das Dashboard erläutern, fügen Sie dieses Objekt dem Dashboard als erstes hinzu.

Sie können die Dashboardhierarchie auch direkt bearbeiten, indem Sie den XML-Code direkt bearbeiten. Weitere Informationen finden Sie im Beitrag.in der Tableau-Community [Wie kann ich die Fokusreihenfolge der Ansichten und Objekte in einem Dashboard festlegen?](https://community.tableau.com/s/question/0D54T00000C6USYSA3/how-can-i-set-the-focus-order-of-the-views-and-objects-in-a-dashboard)

## Erstellen zugänglicher Dashboards

Viele Elemente und Objekte im Tableau-Arbeitsbereich unterstützen die Tastaturnavigation und sind mit Hilfstechnologien wie Bildschirmlesesoftware kompatibel. Sie können die folgenden Elemente auf einem Dashboard verwenden, das Sie zugänglich machen wollen:

- [Hinzufügen von Dashboard-Objekten und Festlegen der zugehörigen Optionen](https://help.tableau.com/current/pro/desktop/de-de/dashboards_create.htm#Add_objects)
    
    - Textobjekte
    - Webseitenobjekte
    - Schaltflächenobjekte
    - Bildobjekte
- Symbolleiste
- Dashboardtitel
- Ansichten, insbesondere:
    - Titel
    - Arbeitsmappen-Registerkarten
    - Fenster "Daten anzeigen"
    - Untertitel (wenn sichtbar)
    - Kategorielegenden
    - Filter nach einzelnen oder mehreren Werten
        
        ![Verschiedene Elemente von Tableau, auf die Zugänglichkeitsprinzipien angewendet werden können, mit den Aufrufnummern 1–8.](/tableau/current/de-de/pro/desktop/de-de/Img/accessibility_callout1.png)

Weitere Informationen zu Ansichten finden Sie unter [Erstellen von barrierefreien Datenansichten](https://help.tableau.com/current/pro/desktop/de-de/accessibility_overview.htm).

**Hinweis**: Auf Interaktivität innerhalb einer Ansicht (Auswahl markieren, QuickInfo usw.) kann nicht zugegriffen werden.

## Anleitung: Ein schon existierendes Dashboard leichter zugänglich machen

Wir beginnen mit einer fertigen Arbeitsmappe und arbeiten rückwärts, um sie besser zugänglich zu machen

![Ein Zeitreihen-Balkendiagramm zeigt die Superstore-Verkäufe nach Produktkategorie und Region, mit interaktiven Kontrollkästchen zum Filtern nach Kategorie und Jahr.](/tableau/current/de-de/pro/desktop/de-de/Img/access_dashboard1.png)

Damit diese Arbeitsmappe besser zugänglich wird, gehen wir wie folgt vor:

1. [Formatieren für Zugänglichkeit auf Dashboard- und Arbeitsmappen-Niveau](#Format)
2. [Zusammenfassen und Reduzieren von Markierungen](#Aggregat)
3. [Eliminierung redundanter Informationen](#Eliminat)
4. [Markierungen durch Farbe und Form differenzieren](#Use)
5. [Filtern zum Verringern der Anzahl von Markierungen in einer Ansicht](#Use2)
6. [Hinzufügen von Beschriftungen und Legenden](#Add)

Dieses Dashboard soll den Gesamtumsatz für jede Region und jeden Produkttyp anzeigen. Das Liniendiagramm unten zeigt den monatlichen Umsatz nach Produkttyp. Der Autor dieses Dashboards wollte Farbe verwenden, um das Dashboard in den Farben Grün und Grau der Firma Superstore zu präsentieren.

Leider verfügt dieses Dashboard über mehrere Features, die Benutzern den Zugang schwerer machen, einschließlich des Farbschemas der Firma. Die folgenden Schritte zeigen einige Möglichkeiten, um dieses Dashboard besser zugänglich zu machen.

### Formatieren für Zugänglichkeit auf Dashboard- und Arbeitsmappen-Niveau

Der grüne Text auf grauem Hintergrund bietet nicht genügend Kontrast für Benutzer mit einem Verlust der visuellen Kontrastempfindlichkeit. Um einen höchstmöglichen Kontrast zu erzielen, machen wir den Hintergrund weiß und ändern die Textfarbe in unserem Diagramm auf Schwarz.

Um die Schattierungsfarbe des Dashboards zu aktualisieren, ändern Sie die Dashboard-Schattierung im Menü **Format > Dashboard** auf **Keine**.

![Das Dialogfeld „Dashboard formatieren“ bietet eine Reihe von Optionen zum Anpassen des Erscheinungsbilds des Dashboards, einschließlich Schattierung, Schriftart, Ausrichtung und mehr.](/tableau/current/de-de/pro/desktop/de-de/Img/access_dashboard2.png)

Bei Änderungen an der Textformatierung könnten wir die Formatierung für jedes Arbeitsblatt manuell ändern. Dies würde jedoch viel Zeit in Anspruch nehmen. Dieses Dashboard verfügt nur über zwei Ansichten, oft enthalten Dashboards jedoch mehr.

Um den Text auf unserem Dashboard auf Schwarz zu aktualisieren, wählen Sie **Format > Arbeitsmappe** und setzen **Schriftarten > Alle** auf **Schwarz**.

![Ein Dialogfeld, das eine Reihe von Schriftfarben in der Tableau Light-Palette anzeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/access_dashboard3.png)

Dadurch wird die Schriftfarbe in jedem Blatt unserer Arbeitsmappe auf Schwarz geändert, was dann auf die im Dashboard enthaltenen Ansichten angewendet wird. Externe Informationen zum Farbkontrast finden Sie unter [Farbkontrast und Gründe, warum Sie ihn überdenken sollten](https://www.smashingmagazine.com/2014/10/color-contrast-tips-and-tools-for-accessibility/)

<table style="width: 100%;"><colgroup><col style="width: 491px;"><col></colgroup><tbody><tr><td>Schwerer zugänglich - niedriger Kontrast</td><td>Leichter zugänglich - höherer Kontrast</td></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard_color2.png" alt="Ein Zeitreihen-Balkendiagramm zeigt die Superstore-Verkäufe nach Produktkategorien und Regionen, mit Farbcodierung für jedes Produkt."></td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard_color.png" alt="Ein Zeitreihen-Liniendiagramm zeigt die monatlichen Verkäufe von zehn Produkten über einen Zeitraum von vier Jahren, während ein Balkendiagramm einen umfassenden Überblick über die Verkäufe nach Produktkategorie und Region bietet."></td></tr></tbody></table>

Weitere Informationen zum Hinzufügen von Hintergrundfarben finden Sie unter [Hinzufügen von Füllungen, Rahmen und Hintergrundfarben um Elemente](https://help.tableau.com/current/pro/desktop/de-de/dashboards_organize_floatingandtiled.htm#Add).

### Zusammenfassen und Reduzieren von Markierungen

Es kann vorkommen, dass Sie mit einem Dashboard oder einer Ansicht eine große Anzahl von Informationen darstellen möchten. Eine dichte Ansicht mit zahlreichen Marken, wie etwa das Balkendiagramm oben in unserer Ansicht, kann jedoch schwierig zu verstehen sein, wenn Sie ein Bildschirmlesegerät oder eine Tastatur verwenden.

In der oberen Ansicht in unserem Dashboard werden über 5.000 Markierungen angezeigt, da jeder Balken im Diagramm den Namen jedes Produkts in dieser Kategorie enthält. Wenn eine Ansicht mehr als 1.000 Markierungen enthält, wird die Ansicht auf dem Server und nicht im Browser gerendert. Vom Server gerenderte Ansichten sind jedoch nicht WCAG-konform. Beschränken Sie sich bei den Markierungen auf diejenigen, bei denen die wichtigsten Datenpunkte hervorgehoben werden.

Um diese Ansicht besser zugänglich zu machen, ändern Sie das gestapelte Balkendiagramm in ein Balkendiagramm, indem Sie das Feld **Produktname** aus **Details** entfernen. Durch diese Änderung verringert sich die Anzahl der Markierungen in der Ansicht von über 5.000 auf 68.

<table><tbody><tr><th style="text-align: left;">Schwerer zugänglich – zu viele Markierungen</th><th style="text-align: left;">Leichter zugänglich – zusammengefasste Ansicht</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard4.png" alt="Ein horizontal gestapeltes Balkendiagramm, das Verkaufsdaten nach Region und Produktkategorie anzeigt, mit Farbcodierung für die Verkäufe jedes Produkts."><p>&nbsp;</p></td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard5.png" alt="Ein horizontal gestapeltes Balkendiagramm, das Verkaufsdaten nach Region und Produktkategorie anzeigt, mit Farbcodierung für die Verkäufe jedes Produkts."></td></tr></tbody></table>

Benutzer können auch auf das Fenster Daten anzeigen (standardmäßig aktiviert) zugreifen, um die Markierungen in den zugrunde liegenden Daten zu überprüfen. Benutzer können die Daten auch von dieser Seite herunterladen und in einer barrierefreien Anwendung anzeigen.

Um kognitive Überlastung zu reduzieren und die Anzahl der Markierungen in unserem Feld noch weiter zu reduzieren, können wir Gruppen verwandter Mitglieder in einem Feld erstellen. Führen Sie einen der folgenden Schritte aus, um eine Gruppe verwandter Produkte zu erstellen:

1. Klicken Sie mit der rechten Maustaste auf das Feld und wählen Sie **Erstellen** \> **Gruppe** aus.  
    ![Ein Feld im Datenbereich mit einem Kontextmenü, das anzeigt, wo sich Felder gruppieren lassen oder ein berechnetes Feld erstellt werden kann.](/tableau/current/de-de/pro/desktop/de-de/Img/ad-hoc4.png)
2. Wählen Sie im Dialogfeld "Gruppe erstellen" mehrere Elemente aus, die gruppiert werden sollen, und klicken Sie dann auf **Gruppieren**.

Weitere Informationen finden Sie unter [Gruppieren Ihrer Daten](https://help.tableau.com/current/pro/desktop/de-de/sortgroup_groups_creating.htm). Im Folgenden sehen Sie, wie die Ansicht vor dem Gruppieren und Zusammenfassen aussah:

<table><tbody><tr><th style="text-align: left;">Schwerer zugänglich – zu viele Markierungen</th><th style="text-align: left;">Leichter zugänglich – zusammengefasste und gruppierte Ansicht</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard4.png" alt="Ein horizontal gestapeltes Balkendiagramm, das Verkaufsdaten nach Region und Produktkategorie anzeigt, mit Farbcodierung für die Verkäufe jedes Produkts."></td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard6.png" alt="Ein horizontal gestapeltes Balkendiagramm zeigt Verkaufsdaten nach Region und Produktkategorie mit farbcodierten Segmenten für jedes Produkt."></td></tr></tbody></table>

Informationen und Beispiele für die Erstellung dieses Ansichtstyps finden Sie im Abschnitt [Halten Sie es einfach](https://help.tableau.com/current/pro/desktop/de-de/accessibility_create_view.htm#SimpleAggregated) unter [Erstellen von barrierefreien Ansichten](https://help.tableau.com/current/pro/desktop/de-de/accessibility_create_view.htm).

### Eliminierung redundanter Informationen

Das zusammengefasste und gruppierte Balkendiagramm reduziert die kognitive Überlastung für Benutzer, verwendet jedoch immer noch Farbe, um Bedeutung zu vermitteln, da wo die Farbe nicht benötigt wird. Da der Umsatz bereits durch die Größe der einzelnen Balken ausgedrückt wird, muss sich das Umsatzfeld nicht auch auf der Karte Markierungen unter „Farbe“ befinden. Durch Entfernen der Farbe wird auch die Legende entfernt, die das Bildschirmlesegerät liest.

<table><tbody><tr><th style="text-align: left;">Schwerer zugänglich – unnötige Marken</th><th style="text-align: left;">Leichter zugänglich – unnötige Markierungen entfernt</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard6.png" alt="Ein horizontal gestapeltes Balkendiagramm zeigt Verkaufsdaten nach Region und Produktkategorie mit farbcodierten Segmenten für jedes Produkt."></td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/accessible_dashboard7.png" alt="Ein horizontales Balkendiagramm veranschaulicht die Umsätze nach Produktkategorie in vier Regionen."></td></tr></tbody></table>

### Markierungen durch Farbe und Form differenzieren

Das Liniendiagramm in diesem Dashboard enthält Markierungen, die nur durch Farbe unterschieden werden, wodurch es für farbenblinde Personen schwierig ist, Markierungen voneinander zu unterscheiden. Der Linienpfad bietet zwar hilfreiche Positionsinformationen, die Farben ermöglichen jedoch keine klare Unterscheidung zwischen den Linienmarkierungen.

![Ein Liniendiagramm wird verwendet, um die monatlichen Verkäufe verschiedener Produkttypen anzuzeigen.](/tableau/current/de-de/pro/desktop/de-de/Img/access_dashboard7.png)

Machen Sie dieses Liniendiagramm durch Anwenden der **Farbenblindpalette** und Hinzufügen von Formen besser zugänglich, um den Effekt der farbig angezeigten Elemente zu verstärken.

So wenden Sie die Farbenblindpalette an:

1. Wählen Sie auf der Karte **Markierungskarte** die Option **Farbe** aus.
2. Wählen Sie im Menü **Farbpalette** die Option **Farbenblind** aus.
    
    ![Ein Dialogfeld zum Bearbeiten von Farben mit ausgewählter Farbenblindheitspalette, in dem Sie ein Datenelement und eine Farbe auswählen können, die auf das ausgewählte Datenelement angewendet werden soll.](/tableau/current/de-de/pro/desktop/de-de/Img/access_dashboard8.png)
3. Wählen Sie **Palette zuweisen** und **Übernehmen** aus, um sie auf die Ansicht anzuwenden.

Um Ihrem Liniendiagramm zusätzlich zur Farbe Formen hinzuzufügen, erstellen Sie ein Kombinationsdiagramm oder ein Zwei-Achsen-Diagramm:

1. Ziehen Sie das Feld bei gedrückter Strg-Taste (Befehlstaste auf einem Mac) in den Container **Zeilen** und platzieren Sie es rechts neben dem ersten Feld. Dadurch werden in der Karte "Marken" zwei Registerkarten erstellt, eine für jedes Feld im Container "Zeilen".
2. Wählen Sie auf der Karte "Marken" die untere Registerkarte mit der Bezeichnung **\[Feldname (2)\]** aus. Wählen Sie im Dropdown-Menü der Karte Markierungen die Option **Form** aus.  
    ![Dropdown-Liste der Karte „Markierungen“ mit Optionen für den Markierungstyp, darunter Form, Balken, Linie, Fläche, Quadrat, Kreis, Text, Karte, Kreisblatt, Gantt-Balken, Polygon und Dichte.](/tableau/current/de-de/pro/desktop/de-de/Img/access_dashboard10.png)
3. Wählen Sie die Farbmarke rechts neben dem Feldnamen und wählen Sie Form aus.
4. ![Codierungsoptionen der Karte „Markierungen“, einschließlich Form, Farbe, Größe, Beschriftung, Detail und Tooltip.](/tableau/current/de-de/pro/desktop/de-de/Img/access_dashboard11.png)

Dadurch werden für jede Markierung im Feld separate Formen erstellt. Jetzt gibt es also zwei verschiedene Diagramme: ein Liniendiagramm mit Farben, dazu ein Streudiagramm mit Formen.

Um diese beiden Diagramme zu einem Zwei-Achsen-Diagramm zusammenzuführen, wählen Sie im Container "Zeilen" das Feld rechts aus, und wählen Sie **Zwei Achsen** aus. Weitere Informationen zu kombinierten Diagrammen finden Sie unter [Erstellen eines Kombinationsdiagramms](https://help.tableau.com/current/pro/desktop/de-de/qs_combo_charts.htm).

<table><tbody><tr><th style="text-align: left;">Nicht einfach zugänglich</th><th style="text-align: left;">Leichter zugänglich – Farbenblindpalette und Formen</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard13.png" alt="Liniendiagramm, das den monatlichen Umsatz nach Produktkategorie anzeigt."></td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard14.png" alt="Liniendiagramm, das die monatlichen Verkäufe nach Produkttyp anzeigt, mit unterschiedlichen Linien für jede Produktkategorie."></td></tr></tbody></table>

Das Diagramm wurde verbessert, aber die Linienfarben und -formen wiederholen sich nach der 10. Markierung. Dadurch sieht die Ansicht sehr belebt aus und ist schwer zu verstehen, was zu kognitiver Überlastung führt. Beheben Sie das Problem, indem Sie Filter und Legenden hinzufügen.

### Filtern zum Verringern der Anzahl von Markierungen in einer Ansicht

Mithilfe von Filtern können Sie die Markierungen in einer Ansicht auf diejenigen beschränken, die für Benutzer sichtbar sein sollen.

Sie können die folgenden Arten von Filtern anzeigen, damit Benutzer steuern können, welche Daten angezeigt werden. Zurzeit werden folgende Arten von Filtern für WCAG-Konformität in Tableau unterstützt:

- **Einzelwert (Liste)**: ein Filter mit Optionsfeldern. Es kann jeweils nur ein Wert ausgewählt werden. Die Bereitstellung von Einzelwert-Filtern für Benutzer ist eine hervorragende Möglichkeit, um die Anzahl der Markierungen in der Ansicht zu verringern.
- **Mehrere Werte (Liste)**: ein Filter mit einer Liste von Elementen (mit Kontrollkästchen), die gleichzeitig ausgewählt werden können. Filter mit mehreren Werten ermöglichen die Anzeige mehrerer Markierungen zur gleichen Zeit.
    
    ![Zwei Dropdown-Menüs: das erste ist eine Einzelwertliste für die Produktkategorie und das zweite eine Mehrwertliste für das Produktbestelldatum.](/tableau/current/de-de/pro/desktop/de-de/Img/access_filters_list.png)
- **Einzelwert (Dropdown)**: ein Filter mit einer Dropdown-Liste von Elementen. Es kann jeweils nur ein Wert ausgewählt werden. Die Bereitstellung von Einzelwert-Filtern für Benutzer ist eine hervorragende Möglichkeit, um die Anzahl der Markierungen in der Ansicht zu verringern.
- **Mehrere Werte (Dropdown)**: ein Filter mit einer Dropdown-Liste von Elementen (mit Kontrollkästchen), die gleichzeitig ausgewählt werden können. Filter mit mehreren Werten ermöglichen die Anzeige mehrerer Markierungen zur gleichen Zeit.
    
    ![Zwei Dropdown-Menüs, eines mit einem Einzelwert für die Produktkategorie und das andere mit mehreren Werten für das Bestelldatum (Jahr).](/tableau/current/de-de/pro/desktop/de-de/Img/access_filters_dropdown.png)

Um einen Filter anzuzeigen, klicken Sie mit der rechten Maustaste auf das Feld, das Sie als Filter verwenden möchten, und wählen Sie dann Filter anzeigen aus.

![Kontextmenü für ein Feld im Datenbereich mit ausgewählter Option „Zum Blatt hinzufügen“.](/tableau/current/de-de/pro/desktop/de-de/Img/access_showfilter_date.png)

Um den Filtermodus auszuwählen, wählen Sie im Filter-Dropdown-Menü entweder Einzelwert (Liste), Einzelwert (Dropdown), Mehrere Werte (Liste) oder Mehrere Werte (Dropdown).

![Filterkontextmenü mit einer Liste von Filteroptionen, darunter einzelner Wert, Mehrfachwerte, nur relevante Werte, alle Werte in der Datenbank, Werte einschließen und Werte ausschließen.](/tableau/current/de-de/pro/desktop/de-de/Img/access_selectfiltertype.png)

Da es sich bei dem Liniendiagramm um eine Einzelwert-Liste handelt, können wir die Option Alle aus dem Filter entfernen. Wählen Sie im Dropdown-Menü des Filters Anpassen aus und heben Sie anschließend die Auswahl der Option "Alle" Werte anzeigen auf.

![Ein Filterkontextmenü mit ausgewählter Option „Alle Werte anzeigen“.](/tableau/current/de-de/pro/desktop/de-de/Img/access_hideshowall.png)

Dadurch wird die Zahl der Marken in der Ansicht reduziert, um eine kognitive Überlastung für die Verbraucher zu verhindern.

<table><tbody><tr><th style="text-align: left;">Schwerer zugänglich – zu viele Markierungen</th><th style="text-align: left;">Leichter zugänglich – weniger Markierungen in der Ansicht</th></tr><tr><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard14.png" alt="Liniendiagramm, das die monatlichen Verkäufe nach Produkttyp anzeigt, mit unterschiedlichen Linien für jede Produktkategorie."></td><td><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/access_dashboard15.png" alt="Liniendiagramm, das die monatlichen Verkaufstrends nach Produktkategorie anzeigt, mit unterschiedlichen Linien für Zubehör, Kopierer, Maschinen, Telefone und Technologie."></td></tr></tbody></table>

Für mehr Informationen, siehe [Filtern zum Verringern der Anzahl von Markierungen in einer Ansicht.](https://help.tableau.com/current/pro/desktop/de-de/accessibility_create_view.htm#UseFiltersInViews)

Eine weitere Möglichkeit, die visuelle Aufnahme zu erleichtern, ist das

### Hinzufügen von Beschriftungen und Legenden

Um Benutzern mehr Klarheit zu verschaffen, können wir ein **Textobjekt** mit einer Beschreibung des Dashboards hinzufügen, dazu Anweisungen zur Interaktion, einschließlich der Nutzung der Filter und Legenden. So fügen Sie ein Textobjekt hinzu:

1. Greifen Sie mit der Maus Text aus dem Menü Objekte und ziehen Sie ihn auf das Dashboard.  
    ![Eine Vielzahl von Dashboard-Objekten, darunter Text, Bilder, Webseiten, Schaltflächen und Erweiterungen.](/tableau/current/de-de/pro/desktop/de-de/Img/access_dashboard16.png)
2. Verwenden Sie das Fenster **Text bearbeiten**, um einen Text hinzuzufügen, in dem der Zweck des Dashboards und seine Verwendung erläutert werden.

Sie können dem Dashboard auch Diagrammbeschriftungen hinzufügen. Der Standardtext der Beschriftung gibt eine Zusammenfassung der Ansicht wieder. Sie können diesen Text jedoch auch ändern, um einen besseren Kontext bereitzustellen. Klicken Sie dazu auf ein Diagramm im Dashboard, und wählen Sie im Dropdown-Menü **Weitere Optionen** die Option **Bildunterschrift** aus.

![Eine umfassende Liste von Aktionen, die auf einem Blatt innerhalb eines Dashboards ausgeführt werden können, z. B. zum Blatt navigieren, es duplizieren, seine Anzeige anpassen, Titel, Legenden, Filter oder Hervorhebungen hinzufügen, die Seitensteuerung oder Ansichtssymbolleiste anzeigen, das Blatt als Filter verwenden, Aktionen ignorieren, es als schwebend konfigurieren, den Layout-Container auswählen oder es aus dem Dashboard entfernen.](/tableau/current/de-de/pro/desktop/de-de/Img/access_dashboard18.png)

Schließlich können wir die Titel unserer Legenden aktualisieren, um auf ihre zugeordneten Diagramme zu verweisen. Dadurch gibt es weniger redundanten Text, den die Bildschirmlesegeräte verarbeiten müssen. Machen Sie dazu einen Doppelklick oder einen Klick mit der rechten Maustaste auf den Legendentitel und wählen Sie **Titel bearbeiten** aus, um im Fenster **Filtertitel bearbeiten** Text hinzuzufügen oder zu bearbeiten.

Das Ergebnis ist ein Dashboard, das eine Erläuterung des Dashboards und der Diagrammbeschriftungen enthält und redundante Texte für Benutzer eliminiert.

![Ein Balken- und ein Liniendiagramm zeigen die Superstore-Verkäufe nach Produktkategorie und Region sowie die monatlichen Umsätze nach Produkttyp.](/tableau/current/de-de/pro/desktop/de-de/Img/access_dashboardafter.png)

## Veröffentlichen und Einbetten des Dashboards

Nachdem Sie Ansichten erstellt haben, müssen Sie wie folgt vorgehen, damit diese WCAG-konform sind:

- Veröffentlichen Sie die Ansichten auf Tableau Server oder in Tableau Cloud und betten Sie sie dann in eine WCAG-konforme Webseite ein. Weitere Informationen zum Veröffentlichen einer Ansicht finden Sie unter [Umfassende Anleitung zum Veröffentlichen einer Arbeitsmappe](https://help.tableau.com/current/pro/desktop/de-de/publish_workbooks_howto.htm).
- Die Webbearbeitung wird in WCAG-konformen Ansichten nicht unterstützt. Entsprechende Berechtigungen müssen daher in der veröffentlichten Arbeitsmappe deaktiviert werden.
- Blenden Sie die Schaltflächen "Benutzerdefinierte Ansichten", "Abonnements" und "Warnungen" in der Symbolleiste der eingebetteten Ansichten aus.
- Stellen Sie sicher, dass Benutzer berechtigt sind, auf die eingebetteten Ansichten zuzugreifen und die zugrunde liegenden Daten im Fenster "Daten anzeigen" einblenden können.

Weitere Informationen finden Sie unter [Veröffentlichen und Einbetten der Ansicht](https://help.tableau.com/current/pro/desktop/de-de/accessibility_create_view.htm#Publish) in Autorenansichten zur Zugänglichkeit