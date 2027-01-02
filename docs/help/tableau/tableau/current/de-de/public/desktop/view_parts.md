---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39fdedc3b05f6358b000fccee65ea6bb5ce85643437b1b3c551cb40c083d827c
title: Teile der Ansicht
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/view_parts.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/view_parts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 318fc837c96f47aecf8b93d4b488dfbc2b74e013a45b78fbd2786f2d7c4a9d41
description: Understand the basic parts of a Tableau view.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Teile der Ansicht

In diesem Abschnitt werden die grundlegenden Elemente von Ansichten beschrieben, die Sie in Tableau erstellen können.Sie können die Ansicht nach Bedarf teilweise ein- bzw. ausblenden (siehe unten).Jede Ansicht enthält eine Art Tabelle, die Zeilen, Spalten, Kopfzeilen, Achsen, Fenster, Zellen und Markierungen umfassen kann.Ansichten können optional QuickInfos, Titel, Bildunterschriften, Feldbeschriftungen und Legenden enthalten.

## Der Ansichtenbereich

Datenansichten werden in jedem Arbeitsblatt in einer Tabelle angezeigt.Eine Tabelle besteht aus Zeilen und Spalten sowie den folgenden Komponenten: Kopfzeilen, Achsen, Bereiche, Zellen und Markierungen.Darüber hinaus können auch Titel, Überschriften, Feldbeschriftungen und Legenden angezeigt oder ausgeblendet werden.

![Die Komponenten einer Visualisierung mit Beschriftungen, die den folgenden Textbeschreibungen entsprechen.](/tableau/current/de-de/public/desktop/de-de/Img/view_parts3.png)

**A.**[Feldbeschriftungen](#FieldLabels): Die Beschriftung eines diskreten Felds, das dem Zeilen- oder Spalten-Container zum Beschreiben der Mitglieder des jeweiligen Felds hinzugefügt wurde.Beispielsweise ist "Category" (Kategorie) ein diskretes Feld, das drei Elemente, nämlich "Furniture" (Möbel), "Office Supplies" (Bürobedarf) und "Technology" (Technologie), enthält.

**B.**[Titel](#Titles): Der Name, den Sie Ihrem Arbeitsblatt, Dashboard oder Ihrer Story geben.Titel werden für Arbeitsblätter und Storys automatisch angezeigt und können auch für Dashboards aktiviert werden.

**C.**[Markierungen](#Marks): Die Daten, die der Überschneidung der in Ihrer Ansicht dargestellten Felder (Dimensionen und Kennzahlen) entsprechen.Markierungen können als Linien, Balken, Formen, Karten usw. angezeigt werden.

**D.**[Legenden](#Legends): Ein Schlüssel, der die Codierung der Daten in Ihrer Ansicht erläutert.Wenn Sie beispielsweise Formen oder Farben in Ihrer Ansicht verwenden, beschreibt die Legende, was die einzelnen Formen oder Farben darstellen.

**E.**[Achsen](#Axes): Wird erstellt, wenn Sie der Ansicht eine Kennzahl hinzufügen (Felder, die quantitative, numerische Informationen enthalten).Standardmäßig generiert Tableau eine fortlaufende Achse für diese Daten.

**F.**[Kopfzeilen](#Headers) – Der Name der Elemente eines Felds.

**G.**[Überschriften](#Captions): Text, der die Daten in der Ansicht beschreibt.Überschriften können automatisch generiert und ein- und ausgeblendet werden.

Schlagen Sie auch unter den Informationen zu [Zellen](#Cells) und [Bereiche](#Panes) nach.

## Kopfzeilen

Kopfzeilen werden erstellt, wenn Sie eine Dimension oder ein diskretes Feld im Container Zeilen oder Spalten anordnen.Die Kopfzeilen zeigen die Elementnamen der einzelnen Felder in den Containern an.In der Ansicht zeigen die Spaltenköpfe z. B. die Elemente des Felds Bestelldatum und die Zeilenköpfe die Elemente des Felds Unterkategorie an.

![Ansicht mit Spaltenüberschriften, in denen die Mitglieder des Felds „Bestelldatum“ angezeigt werden, und Zeilenüberschriften, in denen die Mitglieder des Felds „Unterkategorie“ angezeigt werden.](/tableau/current/de-de/public/desktop/de-de/Img/headers1.png)

Sie können Zeilen- und Spaltenköpfe jederzeit ein- und ausblenden.

**So blenden Sie Kopfzeilen aus:**

- Klicken Sie mit der rechten Maustaste auf die Kopfzeilen in der Ansicht (Ctrl+Klick bei einem Mac) und wählen Sie die Option Kopfzeile anzeigen.
    
    ![Ein Kontextmenü mit ausgewählter Option „Kopfzeile anzeigen“.](/tableau/current/de-de/public/desktop/de-de/Img/headers4.png)

**So blenden Sie Kopfzeilen ein:**

- Wählen Sie das Feld in der Ansicht aus, dessen Kopfzeilen Sie anzeigen möchten, und wählen Sie im Feldmenü die Option Kopfzeile anzeigen.
    
    ![Ein Dropdown-Menü mit ausgewählter Option „Kopfzeile anzeigen“.](/tableau/current/de-de/public/desktop/de-de/Img/headers5.png)

Das Ausblenden von Kopfzeilen kann nützlich sein, wenn Sie mit mehreren Kennzahlen arbeiten.In der folgenden Ansicht wird beispielsweise sowohl der Umsatz als auch der Gewinn nach Region auf einer einzelnen Achse angezeigt.Es ist zu erkennen, dass die Ansicht bei eingeblendeten Kennzahlnamen-Kopfzeilen unübersichtlich wird.Da die Kennzahlnamen auch anhand der Markierungsfarbe angegeben werden, können Sie die überschüssigen Kopfzeilen ausblenden und die Ansicht so übersichtlicher gestalten.

![Eine Kopfzeile anzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/headers6.gif)

## Achsen

Achsen werden erstellt, wenn Sie eine Kennzahl oder ein fortlaufendes Feld in den Containern Zeilen oder Spalten platzieren.Standardmäßig werden die Werte des Kennzahlfelds entlang einer fortlaufenden Achse angezeigt.

![Gestapeltes Säulendiagramm, das den Umsatz nach Region und Segment anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/axes1.png)

Sie können Achsen jederzeit ein- und ausblenden.

**So blenden Sie Achsen aus:**

- Klicken Sie mit der rechten Maustaste (mit gedrückter Ctrl-Taste bei einem Mac) auf die Achse in der Ansicht, und wählen Sie Kopfzeile anzeigen, um das Häkchen im Kontrollkästchen neben dieser Option zu entfernen.
    
    ![Gestapeltes Säulendiagramm mit den Verkaufszahlen nach Region.Kontextmenü mit der hervorgehobenen Option „Kopfzeile anzeigen“.](/tableau/current/de-de/public/desktop/de-de/Img/axes2.png)

**So blenden Sie Achsen ein:**

- Klicken Sie mit der rechten Maustaste auf die Kennzahl in der Ansicht aus, deren Achse Sie anzeigen möchten (Ctrl+Klick bei einem Mac), und wählen Sie im Feldmenü die Option Kopfzeile anzeigen aus.
    
    ![Gestapeltes Säulendiagramm mit den Verkaufszahlen nach Region.In einem Kontextmenü werden die Optionen „Ausgewählte Kopfzeile anzeigen“ und „In Tooltip und Kennzahl einschließen“ angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/axes3.png)

## Bereiche

Ein Bereich wird durch den Schnittpunkt von Feldern in den Zeilen- und Spaltencontainern definiert.

In einer Tabellenberechnung wird dies als eine oder mehrere Zellen betrachtet, die zum gleichen Feld gehören und die gemäß der Berechnung nach unten oder quer berechnet werden, wie im folgenden Beispiel:

![](/tableau/current/de-de/public/desktop/de-de/Img/table_calculations5.png)

Weitere Informationen finden Sie unter [Umwandeln von Werten mit Tabellenberechnungen](https://help.tableau.com/current/public/desktop/de-de/calculations_tablecalculations.htm).

## Zellen

Zellen sind die grundlegenden Komponenten von Tabellen, die Sie in Tableau erstellen können, definiert durch den Schnittpunkt einer Zeile und einer Spalte.In einer Texttabelle ist eine Zelle beispielsweise der Ort, an dem der Text angezeigt wird, wie in der folgenden Ansicht dargestellt:

![Eine Tabelle mit den Umsätzen nach Unterkategorie und Quartal, wobei die Zelle für die Zubehörumsätze im ersten Quartal hervorgehoben ist.](/tableau/current/de-de/public/desktop/de-de/Img/cells1.png)

## Markierungen

Wenn Sie Felder in die Ansicht ziehen, werden die Daten mit Markierungen angezeigt.Jede Markierung stellt eine Schnittmenge aller Dimensionen in der Ansicht dar.

Beispielsweise enthält eine Ansicht mit den Dimensionen Region und Year Markierungen für jede Kombination dieser zwei Dimensionen (East 2011, East 2012, West 2011, West 2012 usw.).In diesem Fall ist der Markierungstyp auf "Text" festgelegt, also stellt **Abc** den Ort dar, an dem der Wert der Textmarkierung angezeigt wird – nachdem eine Kennzahl wie **Sales** zur Ansicht hinzugefügt wird.

![Eine Tabelle mit Spalten für das Bestelldatum nach Jahr und Zeilen für Regionen.](/tableau/current/de-de/public/desktop/de-de/Img/viewparts_marks1_9.2.png)

Weitere Informationen zum Erstellen und Bearbeiten von Markierungen finden Sie unter [Karte "Markierungen"](https://help.tableau.com/current/public/desktop/de-de/buildmanual_shelves.htm#Marks), [Steuern der Darstellung von Markierungen in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_markproperties.htm), [Ändern des Markierungstyps in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_marktypes.htm), [Stapeln von Markierungen](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_stacking.htm)

Markierungen können auf viele verschiedene Arten angezeigt werden, wie Linien, Formen, Balken, Karten usw.Mit Hilfe von Markierungseigenschaften wie Farbe, Größe, Form, Beschriftungen usw. können Sie zusätzliche Informationen zu den Daten anzeigen. Die verwendete Art der Markierung und die Markierungseigenschaften werden über die Karte "Markierungen" gesteuert.Ziehen Sie Felder auf die Karte "Markierungen", um weitere Daten anzuzeigen.Beispielsweise wird die oben dargestellte Ansicht unten noch einmal dargestellt, wobei sich hier jedoch Profit auf "Farbe" befindet.Mit diesen zusätzlichen Informationen wird deutlich, dass die Region "West" im Jahr 2014 den höchsten Profit erzielte.

![Eine Tabelle, die den Gewinn nach Regionen für die Jahre 2011 bis 2014 anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/viewparts_marks2_9.2.png)

Steuern Sie über die Karte "Markierungen" die Markierungen in der Ansicht.Verwenden Sie das Dropdown-Menü, um die Art der anzuzeigenden Markierung festzulegen.Ziehen Sie Felder auf die Karte "Markierungen", und verwenden Sie die Dropdown-Steuerelemente, um der Ansicht weitere Informationen hinzuzufügen und Farbe, Form, Größe, Beschriftungen und Anzahl der Markierung in der Ansicht zu steuern.

## QuickInfos

QuickInfos sind zusätzliche Datendetails, die angezeigt werden, wenn Sie in der Ansicht mit dem Mauszeiger auf eine oder mehrere Markierungen zeigen.Wenn Sie eine oder mehrere Markierungen auswählen und mit der Maus darauf zeigen, enthalten die daraufhin angezeigten QuickInfos auch Optionen zum Filtern der Markierungen ("Ausschließen" und "Nur beibehalten"), Anzeigen von Markierungen mit denselben Werten, Erstellen von Gruppen, Erstellen von Datensätzen oder Anzeigen der zugrunde liegenden Daten.Wenn Sie nicht möchten, dass Benutzer auf diese QuickInfo-Befehle zugreifen können, können Sie sie deaktivieren.

![Ein Tooltip, der zusätzliche Informationen zu den in der Ansicht ausgewählten Markierungen anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/environ_workspace_tooltips1.png)

Details zum Formatieren von QuickInfos und anderen Einstellungen für QuickInfos finden Sie unter [Formatieren von einzelnen Teilen der Ansicht](https://help.tableau.com/current/public/desktop/de-de/formatting_specific_titlecaption.htm), [Hinzufügen von Quickinfos zu Markierungen](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_markproperties.htm#TooltipProp) und [Erstellen von Ansichten in QuickInfos (Visualisierung in einer QuickInfo)](https://help.tableau.com/current/public/desktop/de-de/viz_in_tooltip.htm).Details zu Analyseoptionen in QuickInfos finden Sie unter [Untersuchen von Daten in einer Ansicht](https://help.tableau.com/current/public/desktop/de-de/data_explore_analyze_interact.htm).

### QuickInfo-Befehlsschaltflächen zum Untersuchen von Daten in einer Visualisierung

Oben in der QuickInfo werden Befehle zum Filtern von Daten, Erstellen einer Gruppe, Sortieren der ausgewählten Elemente und zum Anzeigen der zugrunde liegenden Daten aufgeführt.Sie können die QuickInfo beispielsweise nutzen, um einen Ausreißer in einem Streudiagramm schnell zu entfernen.Die einzelnen Befehle sind im Folgenden beschrieben.

Um die QuickInfo-Befehle anzuzeigen, müssen Sie mit der Maus auf eine Markierung zeigen und den Cursor still halten.Der Befehl

- Nur beibehalten: Erstellt einen Filter, der alle anderen Daten entfernt.Weitere Informationen hierzu finden Sie im Abschnitt [Festlegen, ob Datenpunkte in der Ansicht ein- oder ausgeschlossen werden sollen](https://help.tableau.com/current/public/desktop/de-de/filtering.htm#SelectData).
- Ausschließen: Erstellt einen Filter, der die ausgewählten Daten entfernt.Weitere Informationen hierzu finden Sie im Abschnitt [Festlegen, ob Datenpunkte in der Ansicht ein- oder ausgeschlossen werden sollen](https://help.tableau.com/current/public/desktop/de-de/filtering.htm#SelectData).
- Elemente gruppieren: Erstellt basierend auf der Auswahl eine Gruppe.Wenn die Auswahl mehrere Dimensionen enthält, können Sie die Gruppierung über eine bestimmte Dimension oder über alle Dimensionen vornehmen.Weitere Informationen hierzu finden Sie unter [Korrigieren von Datenfehlern und Kombinieren von Dimensionselementen durch Gruppierung Ihrer Daten](https://help.tableau.com/current/public/desktop/de-de/sortgroup_groups.htm).
- Satz erstellen (nur Tableau Desktop): Erstellt einen neuen Satz, der die ausgewählten Elemente enthält.Sie können einen neuen Satz erstellen oder einem vorhandenen Satz Elemente hinzufügen.Weitere Informationen finden Sie unter [Erstellen von Sätzen](https://help.tableau.com/current/public/desktop/de-de/sortgroup_sets_create.htm).
- Daten anzeigen: Öffnet ein Fenster, in dem die Daten angezeigt werden.Sie können die zusammengefassten Daten oder die zugrunde liegenden Daten anzeigen.Weitere Informationen hierzu finden Sie im Abschnitt [Anzeigen von zugrunde liegenden Daten](https://help.tableau.com/current/public/desktop/de-de/inspectdata_viewdata.htm).

Diese Befehle werden standardmäßig angezeigt.Sie können die Befehle im Dialogfeld QuickInfo bearbeiten deaktivieren, indem Sie **Befehlstasten einbinden** abwählen.Dadurch wird auch die Aggregationszusammenfassung ausgeblendet, sofern mehrere Markierungen ausgewählt sind.

### Deaktivieren von QuickInfo-Befehlen

Wenn Sie nicht möchten, dass Benutzer auf diese QuickInfo-Befehle zugreifen können, können Sie sie deaktivieren.

1. Klicken Sie auf der Karte "Markierungen" auf die Option "QuickInfo", oder wählen Sie die Option Arbeitsblatt \>QuickInfo aus.
2. Deaktivieren Sie im Dialogfeld "QuickInfo bearbeiten" das Kontrollkästchen Befehlstasten einbinden.

Die Einstellungen für die QuickInfo gelten für das aktive Arbeitsblatt und können für jedes Blatt in der Arbeitsmappe unterschiedlich sein.

### Textkörper und Markup in QuickInfos

Die Textfläche eines QuickInfo-Elements enthält Details zu einer bestimmten Markierung oder zu einer Auswahl an mehreren Markierungen.Bei einem Balkendiagramm, das die Umsatzzahlen nach Region anzeigt, kann das QuickInfo-Element beispielsweise den tatsächlichen Umsatz sowie den Namen der Region umfassen.Die Standard-QuickInfo basiert auf den Feldern, die in der Ansicht verwendet werden.Sie können die im QuickInfo-Element angezeigten Informationen anpassen, indem Sie auf der Karte "Markierungen" Felder auf QuickInfo ziehen.

Klicken Sie zum Anpassen einer QuickInfo und ihrer Formatierung auf der Karte "Markierungen" auf QuickInfo.

Alternativ dazu können Sie Arbeitsblatt > QuickInfo auswählen.

### Aktionslinks

Wenn das Blatt über Aktionen verfügt, werden die Aktionslinks unter der Textfläche der QuickInfo aufgeführt.Mit einer Aktion werden Ihren Daten über Filter, Hervorhebungen und Links auf externe Ressourcen Kontext und Interaktivität hinzugefügt.Unter [Aktionen](https://help.tableau.com/current/public/desktop/de-de/actions.htm) finden Sie weitere Informationen zum Hinzufügen von Aktionen zu einer Arbeitsmappe.

## Titel

Sie können für jedes Arbeitsblatt, Dashboard und jede Story einen Titel anzeigen.Bei Arbeitsblättern und Storys wird standardmäßig ein Titel angezeigt, den Sie jedoch entfernen können.Bei Dashboards können Sie einen Titel hinzufügen.Standardmäßig ist der Titel der Name des Blatts. Sie können den Text des Titels jedoch ändern und dynamische Werte einbinden, z. B. die Seitenzahl und den Blattnamen.Weitere Informationen über das Formatieren von Titeln finden Sie unter [Formatieren von einzelnen Teilen der Ansicht](https://help.tableau.com/current/public/desktop/de-de/formatting_specific_titlecaption.htm).

### Ein- und Ausblenden von Titeln in Arbeitsblättern

Titel werden standardmäßig für Arbeitsblätter angezeigt und sind einer der Bestandteile eines Arbeitsblatts. Sie werden oben in der Ansicht angezeigt.Sie können den Titel in der Ansicht an die Seite oder nach unten verschieben.Wenn Sie den Titel aus seiner Position oben im Arbeitsblatt verschieben, wird er zur Titelkarte und wird wie jede andere Karte in der Ansicht angezeigt.

**Hinweis:** Wenn Sie einen Titel aus der Position oben im Arbeitsblatt verschieben und dann ausblenden, wird er, sobald Sie den Titel wieder einblenden, erneut an seiner Standardposition angezeigt.

![Beispiel für nahtlose Titel.](/tableau/current/de-de/public/desktop/de-de/Img/SeamlessTitles.png)

**So blenden Sie Titel in einem Arbeitsblatt ein bzw. aus**

- Klicken Sie im Symbolleistenmenü auf Arbeitsblatt > Titel anzeigen.
- Klicken Sie in der Symbolleiste auf den Dropdown-Pfeil der Schaltfläche Karten ein-/ausblenden, und wählen Sie im Kontextmenü dann Titel aus.
    
    Aktivieren bzw. deaktivieren Sie das Häkchen, um den Titel ein- oder auszublenden.

### Ein- und Ausblenden von Titeln in Dashboards

Sie können Titel für Dashboards aktivieren.Der Titel wird als Bestandteil des Dashboards angezeigt.

Um Titel in einem Dashboard ein- oder auszublenden, wählen Sie im Symbolleistenmenü Dashboard > Titel anzeigen.

![Ein Balkendiagramm zeigt die Verkaufszahlen für 2013 nach Regionen, daneben gibt es eine Choroplethenkarte der USA, die die Verkaufsentwicklung nach Bundesstaaten zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/title2.png)

Wenn Sie dem Dashboard ein Arbeitsblatt hinzufügen, wird der Titel des Arbeitsblatts automatisch angezeigt, auch wenn Sie ihn im Arbeitsblatt selbst deaktiviert haben.Um den Titel des Arbeitsblatts im Dashboard zu deaktivieren, führen Sie folgende Schritte aus:

1. Wählen Sie das Arbeitsblatt im Dashboard aus, um es hervorzuheben.
2. In der oberen rechten Ecke des hervorgehobenen Arbeitsblatts klicken Sie auf den Dropdown-Pfeil und wählen im Kontextmenü Titel aus, um das Häkchen zu entfernen.

### Ein- und Ausblenden von Titeln in Storys

Story-Titel werden standardmäßig angezeigt.Um den Titel für eine Story ein- oder auszublenden, wählen Sie Story > Titel anzeigen, um das Häkchen hinzuzufügen oder zu entfernen.

## Überschriften

Alle Ansichten verfügen über eine Überschrift, die entweder automatisch generiert oder manuell erstellt wird.Die Überschrift wird auf der Karte "Überschrift" angezeigt.

Zum Anzeigen einer Überschrift wählen Sie sie im Symbolleistenmenü Karten ein-/ausblenden![Das Symbol „Karten ein-/ausblenden“.](/tableau/current/de-de/public/desktop/de-de/Img/worksheet_windows.png), oder wählen Sie Arbeitsblatt > Überschrift anzeigen.

![In einem Überschriftenfeld steht „Summe der Verkäufe für jede Kategorie.“Farben zeigen Details zur Region.Die Ansicht wird nach Region gefiltert, sodass Mitte, Osten und Süden erhalten bleiben."](/tableau/current/de-de/public/desktop/de-de/Img/caption_1.png)

Die Überschrift wird in der Standardeinstellung automatisch generiert.

Doppelklicken Sie auf den Überschriftenbereich in der Ansicht, um die Überschrift zu bearbeiten.Im Dialogfeld Überschrift bearbeiten können Sie Schriftart, Größe, Farbe, Ausrichtung und Stil ändern.

![Im Dialogfeld „Beschriftung bearbeiten“ wird ein Textfeld zum Bearbeiten der Beschriftung angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/caption_2.png)

Klicken Sie auf das Menü Einfügen, um automatisch Text hinzuzufügen, z. B. Seitennummer, Blattname, Feld- und Parameterwerte.

Die Überschrift kann optional beim Drucken, bei der Ausgabe in eine PDF-Datei und beim Veröffentlichen auf Tableau Server eingebunden werden.Wenn Sie die Ansicht als Bild in eine andere Anwendung wie Microsoft PowerPoint exportieren, können Sie wahlweise angeben, ob die Überschrift eingebunden werden soll.

## Feldbeschriftungen

Wenn Sie diskrete Felder in den Zeilen- und Spaltencontainern anordnen, werden Kopfzeilen in der Ansicht erstellt, in denen die Elemente des Felds angezeigt werden.Falls Sie z. B. ein Feld mit Produkten im Zeilencontainer anordnen, wird jeder Produktname als Zeilenkopf angezeigt.

Zusätzlich zu diesen Kopfzeilen können Sie Feldbeschriftungen anzeigen, wobei es sich um Beschriftungen für die Kopfzeilen handelt.In diesem Beispiel sind die Zeilen mit Kategorie beschriftet. Dies deutet darauf hin, dass es sich bei den diskreten Kategorienamen um Elemente des Felds Kategorie handelt.

![In einer Visualisierung sind die Feldbeschriftungen für „Kategorie“ und „Region/Bestelldatum“ hervorgehoben.](/tableau/current/de-de/public/desktop/de-de/Img/field_label1.png)

Feldbeschriftungen gelten nur für diskrete Felder.Wenn Sie der Ansicht fortlaufende Felder hinzufügen, erstellt Tableau eine Achse.Die Achse verfügt über eine Kopfzeile als Beschriftung.

Standardmäßig werden Feldbeschriftungen angezeigt.

Um Feldbeschriftungen ein- oder auszublenden, wählen Sie Analyse > Tabellenlayout > Feldbeschriftungen für Zeilen einblenden oder Feldbeschriftungen für Spalten einblenden aus.

![Erweitertes Analysemenü mit den ausgewählten Optionen „Tabellenlayout“ und „Feldbeschriftungen für Zeilen anzeigen“.](/tableau/current/de-de/public/desktop/de-de/Img/field_labels2.png)

Sie können Schriftarten, Ausrichtung, Schattierung und Trennzeichen für Feldbeschriftungen formatieren.

## Legenden

Wenn Sie auf der Karte "Markierungen" Felder zu "Farbe", "Form" und "Größe" hinzufügen, wird eine Legende mit den Informationen angezeigt, wie die Ansicht in Bezug auf Ihre Daten codiert wird.

**Farblegende**

![Farblegende mit unterschiedlichen Farben für jede der vier separaten Regionen.](/tableau/current/de-de/public/desktop/de-de/Img/legend4.png)

**Größenlegende**

![Größenlegende mit unterschiedlich großen Kreisen für die Summe der Verkaufswerte, wobei die Größe jedes Kreises mit den Verkaufswerten korreliert.](/tableau/current/de-de/public/desktop/de-de/Img/legend6.png)

**Formenlegende**

![Formlegende mit unterschiedlichen Formen für drei Produktkategorien.](/tableau/current/de-de/public/desktop/de-de/Img/legend5.png)

Legenden tragen nicht nur zum Verständnis von Codierungen bei, sondern Sie können Legenden auch verwenden, um bestimmte Sätze von Daten zu sortieren, zu filtern und hervorzuheben.Weitere Informationen finden Sie unter [Legendenhervorhebung](https://help.tableau.com/current/public/desktop/de-de/actions_highlight_colorlegend.htm).

## Kennzahlwerte und Farblegenden

Wenn Sie die Felder Kennzahlwerte und Kennzahlnamen in Ihre Ansichten einbeziehen, können Sie entweder eine einzelne kombinierte Farblegende erstellen oder Farblegenden für Ihre Kennzahlen separieren.Wenn Sie das Feld Kennzahlwerte zu "Farbe" auf der Karte "Markierungen" ziehen, erstellt Tableau standardmäßig eine einzelne Farblegende, die eine Farbpalette auf alle Markierungen in der Ansicht anwendet.Wenn Sie zwischen bestimmten Kennzahlen in der Ansicht unterscheiden möchten, können Sie für die Kennzahlen separate Farblegenden erstellen und jeder Legende eine eindeutige Farbpalette zuweisen.

Weitere Informationen zu Kennzahlenwerten und -namen finden Sie unter [Kennzahlwerte und Kennzahlnamen](https://help.tableau.com/current/public/desktop/de-de/datafields_understanddatawindow_meavalues.htm).

Das folgende Beispiel zeigt die Erstellung separater Farblegenden.In diesem Beispiel wird der Datensatz "Sample - Superstore" verwendet.

1. Stellen Sie eine Verbindung zum Datensatz "Sample - Superstore" her.
2. Im Datenbereich:
    
    - Ziehen Sie das Bestelldatum in den Container "Spalten", und ziehen Sie dann die Kategorie und die Unterkategorie in den Container "Zeilen".
    - Ziehen Sie Kennzahlnamen auf den Container "Spalten", und legen Sie sie rechts neben Bestelldatum ab.
    - Ziehen Sie Kennzahlwerte auf "Farbe" auf der Karte "Markierungen":
3. Ziehen Sie auf der Karte "Kennzahlwerte" die Kennzahlen von der Karte, sodass Sie nur die Werte SUM(Sales), SUM(Umsatz) und SUM(Profit), SUM(Ertrag) behalten.
4. Klicken Sie auf der Karte "Markierungen" auf die Option Beschriftung, und wählen Sie dann die Option Markierungsbeschriftungen einblenden aus, um die Kennzahlwerte in der Ansicht anzuzeigen.
    
    Wenn Sie das Feld Kennzahlwerte zu "Farbe" auf der Karte "Markierungen" ziehen, erstellt Tableau eine einzelne Farblegende und fügt sie der Ansicht hinzu.Ihre Ansicht sollte in etwa wie folgt aussehen.
    
    ![Visualisierung, bei der Maßwerte auf „Farbe“ auf der Markierungskarte gezogen wurden, was zu einer einfarbigen Legende führte.](/tableau/current/de-de/public/desktop/de-de/Img/legends_permeasure_combined1.png)
5. Wenn Sie für jede Kennzahl in der Ansicht separate Legenden erstellen möchten, klicken Sie im Feld Kennzahlwerte auf der Karte "Markierungen" auf den Dropdown-Pfeil, und wählen Sie im Kontextmenü die Option Separate Legenden verwenden.
    
    <table style="width: 100%;"><colgroup><col style="width: 347px;"><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Version</b></td><td><b>Webversion</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/legends_permeasure_separateoption.png" style="text-align: center;" alt="Tableau Desktop-Ansicht zum Auswählen der Option „Separate Legenden verwenden“ aus dem Feld „Kennzahlenwerte“ auf der Karte „Markierungen“."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/legends_permeasure_separateoption_web.png" alt="Webversionsansicht der Auswahl der Option „Separate Legenden verwenden“ aus dem Feld „Kennzahlenwerte“ auf der Karte „Markierungen“."></p></td></tr></tbody></table>
    
    Tableau erstellt anhand der Standardfarbpalette eine individuelle Farblegende für jede Kennzahl in der Ansicht.
    
    ![Visualisierung mit separaten Farblegenden für jeden der beiden Messwerte unter Verwendung der Standardfarbpalette.](/tableau/current/de-de/public/desktop/de-de/Img/legends_permeasure_separate2.png)
    
    Um der Farblegende eine andere Farbpalette zuzuordnen, führen Sie einen der folgenden Schritte aus:
    
    - Klicken Sie in Tableau Desktop auf den Dropdown-Pfeil in der oberen rechten Ecke für jede Farblegende, und wählen Sie dann die Option Farben bearbeiten.Wählen Sie dann in der Dropdown-Liste eine Farbe aus.
    - Klicken Sie in Tableau Server oder Tableau Cloud für jede Farblegende in der rechten oberen Ecke auf den Dropdown-Pfeil.Wählen Sie dann in der Dropdown-Liste eine Farbe aus.
    
    Ihre Ansicht kann dem folgenden Beispiel ähneln:
    
    ![Visualisierung mit separaten Farblegenden für jeden der beiden Messwerte unter Verwendung einer benutzerdefinierten Farbpalette.](/tableau/current/de-de/public/desktop/de-de/Img/legends_permeasure_separate1.png)
6. Wenn Sie die separaten Legenden wieder in einer einzelnen Legende kombinieren möchten, klicken Sie im Feld Kennzahlwerte auf der Karte "Markierungen" auf den Dropdown-Pfeil, und wählen Sie im Kontextmenü die Option Legenden kombinieren.
    
    <table style="width: 100%;"><colgroup><col style="width: 347px;"><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>-Version</b></td><td><b>Webversion</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/legends_permeasure_combinedoption.png" style="text-align: center;" alt="Tableau Desktop-Ansicht zum Auswählen der Option „Legenden kombinieren“ aus dem Kontextmenü des Felds „Kennzahlen“."></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/de-de/Img/legends_permeasure_combinedoption_web.png" alt="Webversion-Ansicht der Auswahl der Option „Legenden kombinieren“ aus dem Kontextmenü des Felds „Kennzahlen“."></p></td></tr></tbody></table>