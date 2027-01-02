---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b291c7ea80a9fa32e61fef2d4406333ca98814e9454e61993adb054580a891a3
title: Untersuchen von Daten in einer Ansicht
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/data_explore_analyze_interact.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/data_explore_analyze_interact.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6489ee049b6c0ff8fc6b0da05c3d38fc7c4838b136ed265744c7674abb07c13
description: Explore and inspect data in a view using mark selection, tooltips, and analytics objects.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Untersuchen von Daten in einer Ansicht

Wenn Sie bereit sind, Ihre Ansicht zu erkunden und zu analysieren, bietet Tableau eine Auswahl an dynamischen Tools zum Untersuchen der Daten, mit denen Sie die relevanten Daten isolieren können. Falls Sie z. B. eine komplexe Datenansicht verwenden, können Sie sich auf eine bestimmte Region konzentrieren, eine Gruppe von Ausreißern auswählen und die zugrunde liegenden Datenquellenzeilen für die einzelnen Markierungen anzeigen.

## Auswählen von Markierungen zum Hervorheben von Datenpunkten in der Ansicht

Der einfachste Weg zum Hinzufügen von Hervorhebungen zu einer Ansicht ist das Auswählen der Markierungen, die hervorgehoben werden sollen. Wenn Sie in der Ansicht eine Markierung auswählen, werden alle anderen Markierungen abgeblendet, um die Aufmerksamkeit auf die Auswahl zu lenken. Ihre Auswahl wird mit der Arbeitsmappe gespeichert.

Weitere Informationen zum Verwenden der Auswahltools finden Sie unter [Markierungen auswählen](https://help.tableau.com/current/pro/desktop/de-de/inspectdata_pan_zoom.htm#Select). Sehen Sie sich auch die Abschnitte [Legendenhervorhebung](https://help.tableau.com/current/pro/desktop/de-de/actions_highlight_colorlegend.htm), [Hervorheben von Datenpunkten im Kontext](https://help.tableau.com/current/pro/desktop/de-de/actions_highlight_highlighter.htm), [Symbolleistenschaltfläche "Hervorheben"](https://help.tableau.com/current/pro/desktop/de-de/actions_highlight_toolbar.htm) und [Hervorhebungsaktionen](https://help.tableau.com/current/pro/desktop/de-de/actions_highlight.htm) an.

Sie können mehrere Markierungen auswählen, indem Sie auf der Tastatur die Strg-Taste (bzw. bei Mac-Computern die Befehlstaste) gedrückt halten, während Sie auf die einzelnen Markierungen klicken. Sie können auch eines der erweiterten Auswahlwerkzeuge verwenden, um Markierungen innerhalb einer bestimmten Form auszuwählen.

![Beispiel für Auswählen mehrerer Markierungen in einer Ansicht](/tableau/current/de-de/pro/desktop/de-de/Img/select_marks_highlight.gif)

Durch Auswahl von Markierungen und Kopfzeilen können Sie zudem filtern, was in der Ansicht angezeigt wird. Weitere Informationen finden Sie in den Themen [Festlegen, ob Datenpunkte in der Ansicht ein- oder ausgeschlossen werden sollen](https://help.tableau.com/current/pro/desktop/de-de/filtering.htm#SelectData) und [Auswählen von Kopfzeilen zum Filtern von Daten](https://help.tableau.com/current/pro/desktop/de-de/filtering.htm#SelectHeaders).

## Analysieren von ausgewählten Markierungen mithilfe von Quickinfos

Wenn Sie eine oder mehrere Markierungen in einer Ansicht auswählen und dann weiterhin mit der Maus auf dieselbe Stelle zeigen, stehen Ihnen verschiedene Optionen für das Prüfen Ihrer Daten in der Quickinfo zur Verfügung.

<table><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Version</b></td><td><b>Webversion</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/inspectdata_select_marks1.png" alt="QuickInfo-Beispiel für Tableau Desktop"></p></td><td><p><img src="https://help.tableau.com/current/pro/desktop/de-de/Img/inspectdata_select_marks_web.png" alt="QuickInfo-Beispiel für die Webdokumenterstellung"></p></td></tr></tbody></table>

Die QuickInfos bieten zusätzliche Informationen zu Markierungen in Ihrer Ansicht sowie die folgenden Optionen zur Datenanalyse:

- Nur die ausgewählten Markierungen in der Ansicht beibehalten. ![Nur beibehalten](/tableau/current/de-de/pro/desktop/de-de/Img/inspectdata_select_marks5.png)
    
    Weitere Informationen finden Sie unter [Festlegen, ob Datenpunkte in der Ansicht ein- oder ausgeschlossen werden sollen](https://help.tableau.com/current/pro/desktop/de-de/filtering.htm#SelectData).
- Die ausgewählten Markierungen aus der Ansicht ausschließen. ![Ausschließen](/tableau/current/de-de/pro/desktop/de-de/Img/inspectdata_select_marks6.png)
    
    Weitere Informationen finden Sie unter [Festlegen, ob Datenpunkte in der Ansicht ein- oder ausgeschlossen werden sollen](https://help.tableau.com/current/pro/desktop/de-de/filtering.htm#SelectData).
- Eine Gruppe basierend auf den ausgewählten Markierungen erstellen. ![Büroklammersymbol](/tableau/current/de-de/pro/desktop/de-de/Img/inspectdata_select_marks7.png) Weitere Informationen finden Sie unter [Korrigieren von Datenfehlern und Kombinieren von Dimensionselementen durch Gruppierung Ihrer Daten](https://help.tableau.com/current/pro/desktop/de-de/sortgroup_groups.htm).
- Einen Satz erstellen, der die ausgewählten Markierungen enthält (nur Tableau Desktop). ![Symbol für Sätze](/tableau/current/de-de/pro/desktop/de-de/Img/inspectdata_select_marks8.png) Weitere Informationen finden Sie unter [Erstellen von Sätzen](https://help.tableau.com/current/pro/desktop/de-de/sortgroup_sets_create.htm).
- Die den ausgewählten Markierungen zugrunde liegenden Daten anzeigen.![Symbol für das Anzeigen von zugrunde liegenden Daten](/tableau/current/de-de/pro/desktop/de-de/Img/inspectdata_select_marks9.png) Weitere Informationen finden Sie unter [Anzeigen von zugrunde liegenden Daten](https://help.tableau.com/current/pro/desktop/de-de/inspectdata_viewdata.htm).

Informationen zu QuickInfos finden Sie unter [QuickInfos](https://help.tableau.com/current/pro/desktop/de-de/view_parts.htm#Tooltips).

Informationen zu zugehörigen Analysewerkzeugen finden Sie unter [Zoomen und Schwenken von Ansichten und Auswählen von Markierungen](https://help.tableau.com/current/pro/desktop/de-de/inspectdata_pan_zoom.htm), [Rückgängig machen und Wiederholen](https://help.tableau.com/current/pro/desktop/de-de/inspectdata_undo.htm), und [Bezugslinien](https://help.tableau.com/current/pro/desktop/de-de/inspectdata_droplines.htm).

## Hervorheben von Daten nach Kategorie in QuickInfos

Wenn Sie diskrete (kategorische) Dimensionen oder Kennzahlen in eine QuickInfo integrieren, können Sie diese für die Auswahl von Markierungen in der Ansicht nutzen, die die gleichen Werte aufweisen. Wenn die QuickInfo-Auswahl für Ihr Arbeitsblatt aktiviert ist, werden diese Felder als unterstrichener Text angezeigt, wenn Sie mit dem Mauszeiger darüber fahren. Wenn Sie auf die QuickInfo klicken, werden alle Markierungen in der Ansicht ausgewählt, die den gleichen Wert aufweisen.

Wenn Sie im Beispiel unten auf den Namen "Bill Shonely" (d. h. den Wert für "Kundenname") klicken, wird jede Markierung in der Ansicht ausgewählt, in der Bill Shonely als Kunde enthalten ist, und alle anderen Markierungen werden in den Hintergrund gerückt.

![Beispiel für einen QuickInfo-Filter](/tableau/current/de-de/pro/desktop/de-de/Img/tooltipselection2.png)

Wenn Sie diese Funktion aktivieren oder deaktivieren möchten, aktivieren Sie im Dialogfeld "QuickInfos bearbeiten" das Kontrollkästchen Auswahl nach Kategorie zulassen. Weitere Informationen zum Festlegen der QuickInfo-Eigenschaften finden Sie unter [Hinzufügen von Quickinfos zu Markierungen](https://help.tableau.com/current/pro/desktop/de-de/viewparts_marks_markproperties.htm#TooltipProp).

## Untersuchen von Daten anhand von Karten

Mit Tableau-Karten können Sie schnell Orte finden und Daten weltweit analysieren. Sie haben verschiedene Möglichkeiten, Kartenansichten zu erkunden und mit diesen zu interagieren. Sie können die Ansicht vergrößern/verkleinern und schwenken, Markierungen über die Ansichtensymbolleiste auswählen und mit der Kartensuche nach Orten in aller Welt suchen.

![Tableau-Kartenbeispiel](/tableau/current/de-de/pro/desktop/de-de/Img/zoom_pan_maps_srvr.png)

Weitere Informationen finden Sie unter [Untersuchen von Daten anhand von Karten](https://help.tableau.com/current/pro/desktop/de-de/maps_explore.htm), [Suchen nach Standorten in Ihrer Karte](https://help.tableau.com/current/pro/desktop/de-de/maps_mapsearch.htm) und [Messen von Entfernungen zwischen Datenpunkten und Orten in einer Karte](https://help.tableau.com/current/pro/desktop/de-de/maps_measure_distance.htm).

## Hinzufügen von Analyseobjekten zur Ansicht (Trendlinien, Prognosen, Referenzlinien und Bänder)

Aus dem Bereich Analytics links im Arbeitsbereich können Sie Referenzlinien, Boxplots, Trendlinienprognosen und andere Elemente in die Ansicht ziehen. Mit den Registerkarten oben in der Seitenleiste wechseln Sie zwischen den Bereichen Daten und Analyse: Details finden Sie unter [Anwenden der erweiterten Analyse auf eine Ansicht (Analysebereich)](https://help.tableau.com/current/pro/desktop/de-de/environ_workspace_analytics_pane.htm).

![Analysebereich](/tableau/current/de-de/pro/desktop/de-de/Img/environ_analytics_pane.png)

Analysebereich in Tableau Desktop

Im Bereich oder Menü Analyse oder im Kontext in der Ansicht in Tableau Desktop befinden sich die Optionen, mit denen Sie der Ansicht Analyseobjekte hinzufügen können. Beispielsweise finden sich Referenzlinien und Bänder im Menü "Analyse", um eine Achse, Trendlinien und Prognosen zu bearbeiten.

Der Bereich Analyse bietet Zugriff mittels Drag-and-drop für die verschiedenen Optionen.

Im Web sind die meisten Analyseobjekte über den Analysebereich verfügbar.

## Vergleichen von Markierungsdaten mit neu berechneten Zeilen

Wenn es in Ihrer Ansicht ein Analytikobjekt wie eine Mittelwertlinie, eine konstante Linie, eine Trendlinie, eine Referenzlinie oder eine Verteilungslinie bzw. ein Verteilungsband gibt, können Sie bei der Auswahl einer oder mehrerer Markierungen in der Ansicht sofort die Analysedaten für die ausgewählten Markierungen mit allen Daten in der Ansicht vergleichen.

Wenn Sie z. B. Markierungen in einer Ansicht auswählen, die eine Trendlinie enthält, wird eine zweite neu berechnete Trendlinie erstellt, deren Wert ausschließlich anhand der ausgewählten Markierungen bestimmt wird, sodass Sie diesen Trend mit dem Gesamttrend vergleichen können.

![Vergleich zweier Ansichten mit einer neu berechneten Trendlinie](/tableau/current/de-de/pro/desktop/de-de/Img/inspectdata_select_marks2.png)

Neu berechnete Linien werden standardmäßig angezeigt, wenn Sie Markierungen in einer Ansicht auswählen, die bereits Analytikobjekte enthält. Wenn Sie in Tableau Desktop nicht möchten, dass neu berechnete Linien erstellt werden, können Sie sie ausschalten.

**Ausschalten von neu berechneten Linien (nur Tableau Desktop):**

1. Wählen Sie eine Analyseobjekt in der Ansicht wie eine Trendlinie aus, und klicken Sie auf Bearbeiten.
2. Deaktivieren Sie im Dialogfeld **Bearbeiten** die Option Neu berechnete Linie für hervorgehobene oder ausgewählte Datenpunkte anzeigen.
    
    ![Auswahl des Dialogfelds "Bearbeiten"](/tableau/current/de-de/pro/desktop/de-de/Img/inspectdata_select_marks3.png)

Alternativ können Sie in der Ansicht mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf ein Analyseobjekt klicken und Neu berechnete Linie anzeigen deaktivieren.

Wenn Sie zu der Ansicht zurückkehren und Markierungen auswählen oder hervorheben, werden keine neu berechneten Linien angezeigt. Weitere Informationen finden Sie unter [Hervorhebungsaktionen](https://help.tableau.com/current/pro/desktop/de-de/actions_highlight.htm).

### Neu berechnete Linien und Hervorhebungsaktionen

Neu berechnete Linien können sowohl in Arbeitsblättern als auch in Dashboards zusammen mit Hervorhebungsaktionen verwendet werden.

Wenn Sie z. B. eine Hervorhebungsaktion in einem Dashboard erstellen, werden beim Auswählen von Markierungen in einem Blatt auch Markierungen in anderen Blättern im Dashboard hervorgehoben. Wenn diese anderen Blätter über Trendlinien, Referenzlinien oder sonstige Analytikobjekte verfügen, werden bei der nächsten Aktualisierung der Ansicht neu berechnete Linien angezeigt.

![Beispiel für neu berechnete Linien und Hervorhebungsaktionen](/tableau/current/de-de/pro/desktop/de-de/Img/inspectdata_select_marks4.png)

## Verwenden Sie Data Details, um Visualisierungsinformationen anzuzeigen

Ab 2019.3 ist Tableau Catalog als Teil des Datenmanagement\-Angebots für Tableau Server und Tableau Cloud erhältlich. Wenn Tableau Catalog in Ihrer Umgebung aktiviert ist, können Sie den Bereich "Datendetails" verwenden, um Visualisierungsinformationen anzuzeigen. Weitere Informationen zu Tableau Catalog finden Sie unter "Über Tableau Catalog" in der [Tableau Server](https://help.tableau.com/current/server/de-de/dm_catalog_overview.htm)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_catalog_overview.htm)\-Hilfe.

Wenn Sie sich eine veröffentlichte Ansicht ansehen und Tableau Catalog in Ihrer Umgebung aktiviert ist, können Sie Informationen über die in der Ansicht verwendeten Daten anzeigen, indem Sie in Arbeitsmappen und Dashboards in der Symbolleiste über der Ansicht Data Details auswählen. Die Details beinhalten Folgendes:

- Eine Sparkline, die anzeigt, wie oft ein Blatt oder Dashboard in den letzten 12 Wochen angezeigt wurde.
- Informationen zur Arbeitsmappe (Name, Projekt, Autor, Änderungsdatum, Datenqualitätswarnungen).
- Die im Blatt oder Dashboard verwendeten Datenquellen.
- Eine Liste der verwendeten Felder. Wählen Sie ein Feld aus, um die Feldmetadaten anzuzeigen, z. B. eine Beschreibung oder Berechnung.

![Beispiel für Bereich "Data Details"](/tableau/current/de-de/pro/desktop/de-de/Img/dm_data_details_sparkline.png)

Über die Links im Bereich Data Details gelangen Sie zu dem Element, das in einem separaten Fenster geöffnet wird.

Wenn für die Verzweigung der Daten, die in einer Ansicht, einer Arbeitsmappe oder einem Dashboard verwendet werden, eine Datenqualitätswarnung vorliegt, wird auf der Registerkarte Datendetails ein blauer Kreis mit einem weißen Ausrufezeichen angezeigt. Klicken Sie auf die Registerkarte Data Details und dann auf die Datenqualitätswarnung, um die Details der Warnung anzuzeigen.

![Details der Datenqualitätswarnung](/tableau/current/de-de/pro/desktop/de-de/Img/dm_data_details_dqw.png)

### Datenqualitätswarnungen mit hoher Sichtbarkeit

Wenn eine Datenqualitätswarnung beispielsweise vom Datenelementbesitzer oder einem Administrator als wichtig markiert wird:

- Es wird eine Benachrichtigung mit einem Link zum Bereich "Datendetails" angezeigt, wenn eine veröffentlichte Ansicht geöffnet wird, die das betroffene Datenelement verwendet:  
      
    ![Datenqualitätswarnungsmeldung wird in der Ansicht angezeigt](/tableau/current/de-de/pro/desktop/de-de/Img/dm_dqw_hv_alert.png)
- Wird im Bereich "Datendetails" (und an anderer Stelle in Tableau) die Sichtbarkeit der Warnung mithilfe eines gelben Warnsymbols erhöht:  
      
    ![Datenqualitätswarnung mit hoher Sichtbarkeit im Bereich "Datendetails"](/tableau/current/de-de/pro/desktop/de-de/Img/dm_dqw_hv_datadet.png)

### Felder können vorgelagerte Beschreibungen anzeigen

Wenn ein in einer Ansicht verwendetes Feld in der Arbeitsmappe keine Beschreibung aufweist, kann Catalog die Beschreibung aus dem vorgelagerten Feld oder der vorgelagerten Spalte abrufen und anzeigen, sofern vorhanden. Wenn eine veröffentlichte Datenquelle vorgelagert ist und eine Beschreibung für dieses Feld aufweist, wird im Bereich "Datendetails" diese Feldbeschreibung angezeigt. Falls dies nicht der Fall ist, wird im Feld die Beschreibung aus der Spalte angezeigt, auf die das Feld in der vorgelagerten Tabelle verweist.

Wenn ein Feld die zugehörige Beschreibung von einer vorgelagerten Quelle erhält, wird neben Beschreibung ein Informationssymbol angezeigt, das angibt, woher die Beschreibung stammt.

![Text des Informationssymbols mit Angabe, woher die Beschreibung stammt](/tableau/current/de-de/pro/desktop/de-de/Img/dm_data_details_description.png)

Von einigen Feldern, beispielsweise von einem berechneten Feld, Gruppenfeld oder Satzfeld, wird die Anzeige einer Beschreibung aus einer vorgelagerten Quelle nicht unterstützt. Außerdem unterstützen Arbeitsmappen und Datenquellen die Anzeige von Beschreibungen aus vorgelagerten Feldern oder Spalten nicht.

Informationen zum Hinzufügen von Beschreibungen finden Sie in [Verwalten von Webinhalten](https://help.tableau.com/current/pro/desktop/de-de/qs_content_page.htm#add-or-edit-descriptions) unter "Hinzufügen oder Bearbeiten von Beschreibungen".

## Andere Artikel in diesem Abschnitt