---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: defc76e7f1fc4477bc6c3a07be6c3452305366019284c8c2a593e8b9f0aaa022
title: "Schritt 2: Erster Überblick per Drag & Drop"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/get-started-tutorial/get-started-tutorial-drag.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-drag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: def836c0110b0f7c9a5d80d9302638e66fea1f001a7af2cc8035f46dcae8d513
description: "Tutorial step 2: drag and drop fields to build visualizations and take a first look at your data."
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 2: Erster Überblick per Drag & Drop

## Erstellen einer Ansicht

Sie sollen wichtige Bereiche mit Verbesserungspotenzial ermitteln, doch wo sollen Sie anfangen?Sie haben Daten aus vier Jahren, daher beschließen Sie, einen Drilldown in die Gesamtumsatzdaten vorzunehmen.Erstellen Sie zunächst ein einfaches Diagramm.

Zugehörige Ressourcen und Videos finden Sie unter [Navigieren im Arbeitsbereich in Tableau Desktop](https://www.tableau.com/de-de/learn/tutorials/on-demand/navigating-workspace-tableau-desktop).

Weitere Informationen: Begriffe in diesem Abschnitt

<table class="table--plain"><colgroup><col style="width: 194px;"><col style="width: 677px;"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Begriff</b></td><td class="BodyD-Column1-Body1"><b>Beschreibung</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Unterschied zwischen Aggregation und Granularität</td><td class="BodyD-Column1-Body2"><p>Aggregation bedeutet, wie Daten auf Zeilenebene zu einer höheren Kategorie zusammengefasst sind (z.&nbsp;B. <i>Summe</i> der Umsätze oder <i>Durchschnitt</i> des Gewinns).Dies wird automatisch in Tableau ausgeführt, sodass Sie die Daten mit der gewünschten Detailtiefe aufschlüsseln können.</p><p>Granularität bedeutet, wie detailliert die Daten sind. So können beispielsweise Datumsangaben eine Granularität von Tagen, Monaten, Jahren usw. haben.</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Dimensionen im Vergleich zu Kennzahlen</td><td class="BodyD-Column1-Body1"><p>Dimensionen sind qualitative Daten, beispielsweise ein Name oder ein Datum.In der Standardeinstellung werden Daten, die qualitative oder kategorische Informationen enthalten (z.&nbsp;B. Felder mit Text- oder booleschen Werten), von Tableau automatisch als Dimension klassifiziert.Diese Felder fungieren im Allgemeinen als Spaltenköpfe für Datenzeilen, z. B. Kundenname oder Bestelldatum, und definieren die in der Ansicht angezeigte Granularitätsebene.</p><p>Kennzahlen sind quantitative, numerische Daten.Standardmäßig werden alle Felder mit dieser Art von Daten in Tableau als Kennzahl behandelt, z. B. Verkaufstransaktionen oder Gewinn.Daten, die als eine Kennzahl klassifiziert sind, können nach einer bestimmten Dimension aggregiert werden (z.&nbsp;B. <i>Gesamtumsatz nach Region</i>, wobei <i>Umsatz</i> die Kennzahl, <i>Gesamtwert</i> (oder Summe) die Aggregation und <i>Region</i> die Dimension ist).</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Vergleich von "Fortlaufend" und "Diskret"</td><td class="BodyA-Column1-Body2"><p>Fortlaufende Fälle können beliebig viele Werte enthalten.Dies ist beispielsweise ein Wertebereich, z. B. der Umsatz in einem bestimmten Zeitraum oder auch verschiedene Mengen.Fortlaufende Felder sind in Tableau grün gekennzeichnet.</p><p>Diskrete Felder enthalten eine begrenzte Anzahl an Werten, beispielsweise Land, Bundesland oder Kundenname.Diskrete Felder sind in Tableau blau gekennzeichnet.</p></td></tr></tbody></table>

**Weitere Informationen zu Dimensionen und Kennzahlen** finden Sie in der [Lernbibliothek](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-next.htm).

Weitere Informationen: Steuerelemente und andere Bestandteile des Tableau-Arbeitsbereichs

In diesem Abschnitt ziehen Sie Felder in die Container "Spalten" und "Zeilen", und Sie arbeiten mit der Karte "Markierungen".Die nachfolgende Abbildung zeigt einige Steuerelemente und andere Bestandteile im Arbeitsbereich, die Sie hierfür nutzen.

![Eine Übersicht der Arbeitsbereichselemente](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag28.png)

<table class="table--plain"><colgroup><col style="width: 306px;"><col></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Element</b></td><td class="BodyD-Column1-Body1"><b>Beschreibung</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p style="font-weight: normal;"><b>A</b>Rückgängig</p></td><td class="BodyD-Column1-Body2"><p>In Tableau können Sie umfassend mit Ihren Daten experimentieren.Mit der Schaltfläche <span class="uicontrol">Rückgängig</span> gelangen Sie stets zu Ihrem Ausgangspunkt zurück.Mit dieser Schaltfläche machen Sie die letzte Aktion in der Arbeitsmappe rückgängig.</p><p>Sie können beliebig viele Aktionen bis zu dem Zeitpunkt, als Sie die Arbeitsmappe zuletzt geöffnet haben, rückgängig machen, auch wenn Sie Ihre Arbeit bereits gespeichert haben.<br></p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p><b>B</b>Datenbereich</p></td><td class="BodyD-Column1-Body1"><p>Zeigt den Namen der Datenquelle an, die in der Ansicht enthalten ist, sowie die Felder, die verfügbar sind.Felder können basierend auf der übergeordneten Quelltabelle oder nach Ordner gruppiert werden.</p><p><b>Weitere Informationen zum Bereich "Daten"</b> finden Sie in der <a href="https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-next.htm">Lernbibliothek</a>.</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p><b>C</b> and <b>D</b>Karten und Container</p></td><td class="BodyD-Column1-Body2"><p>Karten sind Container für die verschiedenen Steuerelemente in&nbsp;Tableau.Die Container bilden eine bestimmte Form der Kartensteuerung.Wenn Sie Felder aus dem Bereich "Daten" in den Container "Spalten" oder "Zeilen" ziehen, werden die Daten als Spalte bzw. als Zeile an den Achsen in der Ansicht eingefügt.</p><p>Wenn Sie Felder aus dem Bereich "Daten" auf die Karte "Markierungen" ziehen, können Sie die visuellen Eigenschaften wie Typ, Farbe, Größe, Form u. v. m. steuern.Diese Aktion wirkt sich ausschließlich auf die Markierungen in der Ansicht aus; die Achsen verändern sich nicht.</p><p><b>Weitere Informationen zu Karten und Containern</b> finden Sie in der <a href="https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-next.htm">Lernbibliothek</a>.</p></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p><b>E</b>Karten ein-/ausblenden</p></td><td class="BodyA-Column1-Body1"><p>Haben Sie versehentlich eine Karte ausgeblendet, die Sie nun benötigen?Kein Problem!Sie können nahezu alle Bestandteile des Tableau-Arbeitsbereichs nach Belieben ein- und ausblenden und damit den größtmöglichen Raum für Ihre Visualisierungen schaffen.</p><p>Zum Ein- oder Ausblenden von Karten wie <span class="uicontrol">Seiten</span>, <span class="uicontrol">Filter</span> oder <span class="uicontrol">Legenden</span> klicken Sie in der Symbolleiste auf den Dropdown-Pfeil neben der Schaltfläche <span class="uicontrol">Karten ein-/ausblenden</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/de-de/Img/gs_Drag30.png" alt="Symbol &quot;Karten ein-/ausblenden&quot;"> und aktivieren bzw. deaktivieren Sie das Häkchen für die gewünschte Karte.</p><p>Mit der Schaltfläche <span class="uicontrol">Minimieren</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/de-de/Img/gs_Drag29.png" alt="Bereich &quot;Minimieren > Daten und Analyse&quot;"> oben rechts im Bereich können Sie sogar die Bereiche <b>Daten und Analyse</b> auf die linke untere Ecke des Arbeitsbereichs minimieren.Klicken Sie erneut auf diese Schaltfläche, um den Bereich wiederherzustellen.</p></td></tr></tbody></table>

1. Ziehen Sie das Feld **Bestelldatum** aus dem Bereich **Daten** in den **Spalten**\-Container.
    
    **Hinweis:** Wenn Sie das Feld Bestelldatum in den **Spalten**\-Container ziehen, erstellt Tableau je eine Spalte pro Jahr im Datenset.Unter jeder Spalte befindet sich der Indikator Abc.Dies bedeutet, dass Sie Text oder numerische Daten per Drag & Drop an diese Stelle ziehen können, ähnlich wie in einem Excel-Arbeitsblatt.Wenn Sie das Feld Umsatz in diesen Bereich ziehen, wird eine Kreuztabelle (ähnlich einem Arbeitsblatt) in Tableau erstellt, und der Gesamtumsatz für die einzelnen Jahre wird angezeigt.
2. Ziehen Sie den Wert **Umsatz** aus dem Bereich "Daten" in den **Zeilen**\-Container.
    
    In Tableau wird das nachfolgende Diagramm erzeugt, in dem der Umsatz per Rollup als Summe dargestellt (aggregiert) wird.Für jedes Jahr wird der aggregierte Gesamtumsatz nach Bestelldatum angezeigt.

![Liniendiagramm mit "Bestelldatum" für den Spalten-Container und "Summe(Umsatz)" für den Zeilen-Container](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag1.png)

_Wenn Sie zum ersten Mal eine Ansicht mit einem Zeitpunkt oder Zeitraum erstellen, wird automatisch ein Liniendiagramm in Tableau generiert._

Dieses Liniendiagramm zeigt, dass die Umsatzzahlen recht gut sind und im Laufe der Zeit noch zu steigen scheinen.Das sind gute Nachrichten, sagt jedoch nicht viel darüber aus, welche Produkte die stärksten Umsätze erzeugen und ob bestimmte Produkte höhere Umsätze liefern als andere.Sie stehen noch ganz am Anfang, weshalb Sie sich entschließen, die Daten weiter zu untersuchen und noch weitere Zusammenhänge herauszufinden.

Weitere Informationen: Erkunden Sie Ihre Optionen.

Mit dem Dropdown-Menü auf der Karte **Markierungen** wechseln Sie schnell und einfach zu einem anderen Diagrammtyp.

Die Option **Fläche** ergibt beispielsweise ein Flächendiagramm.

![Im Menü "Markierungen" aufgeführte Diagrammtypen](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag2.png)

Tableau unterstützt viele verschiedene Diagrammtypen, die als Markierungstypen bezeichnet werden.Weitere Informationen finden Sie unter **Mehr zu Markierungstypen** in der [Lernbibliothek](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-next.htm).

**Hinweis:** Bevor Sie das Tutorial fortsetzen, setzen Sie den Diagrammtyp wieder auf **Automatisch** zurück.

Kontrollieren Sie Ihre Arbeit! Sehen Sie "Erstellen einer Ansicht" in Aktion.

_Klicken Sie zur erneuten Wiedergabe auf das Bild._  

**Hinweis**: Die Details in diesem GIF stimmen möglicherweise nicht genau mit dem überein, was auf Ihrem Bildschirm zu sehen ist.

## Verfeinern der Ansicht

Ermitteln Sie, welche Produkte den Gesamtumsatz voranbringen; erweitern Sie hierzu die verfügbare Datenmenge.Fügen Sie zunächst die Produktkategorien hinzu, damit Sie den Gesamtumsatz aus einem anderen Blickwinkel betrachten können.

1. Ziehen Sie das Feld **Kategorie** aus dem Datenbereich in den **Spalten**\-Container und legen Sie es rechts neben "YEAR(Order Date)" ab.Möglicherweise müssen Sie die Hierarchie „Produkt“ erweitern, damit das Feld Kategorie zu sehen ist.

Die Ansicht wird aktualisiert, und es wird ein Balkendiagramm angezeigt.Wenn Sie eine zweite diskrete Dimension in die Ansicht aufnehmen, können Sie die Daten in diskrete Blöcke kategorisieren, anstatt sie fortlaufend im Lauf der Zeit zu betrachten.Hiermit wird ein Balkendiagramm erstellt, in dem der Gesamtumsatz für die einzelnen Produktkategorien nach Jahr dargestellt wird.

![In diesem Balkendiagramm befinden sich "Jahr(Bestelldatum)" und "Kategorie" im Spalten-Container und "Summe(Umsatz) im Zeilen-Container](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag4.png)

Weitere Informationen: Wechseln Sie die Perspektive.

Wenn Sie das Balkendiagramm nicht vertikal, sondern horizontal anzeigen möchten, klicken Sie auf der Symbolleiste auf **Zeilen und Spalten tauschen**.

**Hinweis:** Machen Sie diese Aktion rückgängig, bevor Sie das Tutorial zu den ersten Schritten fortsetzen.

![Ein Balkendiagramm mit hervorgehobenem Symbol "Zeilen und Spalten tauschen"](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag7.png)

Weitere Informationen: Zahlen anzeigen

Sie können Datenpunktinformationen abrufen oder in die Ansicht aufnehmen.In diesem Beispiel wird der genaue Gesamtumsatz nach Kategorie angezeigt.

Zum Abrufen von Informationen zu den einzelnen Datenpunkten (also Markierungen) in der Ansicht zeigen Sie mit der Maus auf einen der Balken, sodass eine QuickInfo eingeblendet wird.Die QuickInfo zeigt den Gesamtumsatz für die betreffende Kategorie.Für die Kategorie „Büromaterial“ für das Jahr 2025 wird die folgende Quickinfo angezeigt:

![Eine Quickinfo, die den Umsatz von Büromaterial im Jahr 2021 anzeigt](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag5.png)

Mit der Schaltfläche **Markierungsbeschriftungen anzeigen** in der Symbolleiste nehmen Sie Datenpunktinformationen als Beschriftungen in die Ansicht auf.Im Folgenden sehen Sie den Gesamtumsatz pro Kategorie und Jahr.

**Hinweis:** Machen Sie diese Aktion rückgängig, bevor Sie das Tutorial zu den ersten Schritten fortsetzen.

![Ein Balkendiagramm mit hervorgehobenem Symbol "Markierungsbeschriftungen anzeigen"](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag6.png)

Ihre Ansicht zeigt den Umsatz ganz fantastisch nach Kategorie – Möbel, Bürobedarf und Technologie.Interessante Einblicke zeichnen sich ab!

In dieser Ansicht sehen Sie, dass der Umsatz von Möbeln schneller steigt als der Umsatz von Bürobedarf, obwohl der Umsatz für Bürobedarf 2025 relativ hoch war.Vielleicht könnten Sie empfehlen, dass sich Ihr Unternehmen anstelle von Bürobedarf auf den Vertrieb von Möbeln konzentriert?Ihr Unternehmen verkauft viele verschiedene Produkte in diesen Kategorien, sodass Sie mehr Informationen benötigen, bevor Sie eine Empfehlung aussprechen können.

Deshalb beschließen Sie, die Produkte nach Unterkategorie zu betrachten, um herauszufinden, welche Artikel den größten Umsatz erzielen.In der Kategorie "Möbel" betrachten Sie also beispielsweise die Details zu Bücherregalen, Stühlen, Mobiliar und Tischen.Diese Daten können Ihnen Einblicke in den Umsatz und später in die Gesamtrentabilität eröffnen; Sie ergänzen Ihr Balkendiagramm daher mit Unterkategorien.

1. Doppelklicken Sie auf **Unterkategorie** oder ziehen Sie sie auf den **Spalten**\-Container.

**Hinweis:** Sie können Felder per Drag & Drop oder per Doppelklick in die Ansicht einfügen, allerdings ist hierbei Vorsicht geboten.Tableau stellt bestimmte Annahmen zur Position auf, an der die Daten eingefügt werden sollen. Die Daten kommen daher nicht in jedem Fall an die Stelle, die Sie erwartet haben.Sie können das Feld jederzeit mit Rückgängig wieder entfernen oder von der Position wegziehen, an der Tableau das Feld eingefügt hat, und den Vorgang erneut beginnen.

"Unterkategorie" ist ebenfalls ein diskretes Feld.Hiermit wird eine weitere Überschrift in der Ansicht erstellt, und es wird je ein Balken pro Unterkategorie (68 Markierungen) eingeblendet, nach Kategorie und Jahr aufgeschlüsselt.

![Ein Balkendiagramm, das "Bestelldatum", "Kategorie" und "Unterkategorie" im Spalten-Container und "Summe(Umsatz)" im Zeilen-Container anzeigt](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag9.png)

Sie nähern sich nun den Dingen, doch die zu sichtende Datenmenge ist immer noch sehr groß.Im nächsten Abschnitt erfahren Sie, wie Sie sich mithilfe von Farben, Filtern und anderen Elementen auf bestimmte Ergebnisse konzentrieren.

Weitere Informationen: Vergleichen Sie die Produktumsätze in einer anderen Ansicht miteinander.

Wenn Sie erfahren möchten, wie Ihre Produkte zum Gesamtumsatz nach Kategorie beitragen, bietet Tableau eine weitere Option.

Wenn Sie die **Unterkategorie** auf der Karte "Markierungen" auf **Farbe** ziehen, erhalten Sie ein gestapeltes Balkendiagramm mit zusätzlichen Markierungen für die einzelnen Unterkategorien, die jeweils mit einer eindeutigen Farbe gekennzeichnet sind.Tableau zeigt automatisch eine Legendenkarte auf der rechten Seite für die Unterkategoriewerte an.

**Hinweis:** Machen Sie diese Aktion rückgängig, bevor Sie das Tutorial zu den ersten Schritten fortsetzen.

![Ein Balkendiagramm, welches "Bestelldatum" und "Kategorie" im Spalten-Container, "Summe(Umsatz)" im Zeilen-Container und "Unterkategorie" für "Farbe" auf der Karte "Markierungen" anzeigt](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Drag8.png)

Hier sehen Sie schnell und einfach, inwieweit der Umsatz der einzelnen Produkte zum Gesamtumsatz der verschiedenen Kategorien und Jahre beiträgt. Auch die starken bzw. weniger starken Faktoren werden auf einen Blick ersichtlich.

Die Unterkategorien werden als gestaffelte Balken in der Reihenfolge angezeigt, in der sie in der Legende aufgeführt sind, also nicht nach ihrer Position auf der Achse "Umsatz".

Beispiel: In der oben gezeigten Ansicht steht über jedem „Möbel“-Balken das Element „Bücherregale“, weil „Bücherregale“ in der Legende über „Stühlen“, „Möbeln“ und „Tischen“ aufgelistet ist.Die Unterkategorien werden in der Legende angezeigt, sodass Sie sie je nach Bedarf verschieben und Ihre Daten untersuchen können.

Je nach der gewünschten Analyse ist das gestaffelte Balkendiagramm für Sie gut oder weniger gut geeignet.

Kontrollieren Sie Ihre Arbeit! Sehen Sie "Verfeinern der Ansicht" in Aktion.

_Klicken Sie zur erneuten Wiedergabe auf das Bild._  

**Hinweis**: Die Details in diesem GIF stimmen möglicherweise nicht genau mit dem überein, was auf Ihrem Bildschirm zu sehen ist.

## Überblick über diesen Schritt

In diesem Schritt haben Sie Ihre Daten kennengelernt und die ersten Fragen zu den Daten gestellt, die zu aussagekräftigen Erkenntnissen führen sollen.Sie haben Folgendes erlernt:

- Ein geeignetes Diagramm in einer Ansicht erstellen
- Felder in die Ansicht aufnehmen und so die richtige Detailtiefe erzielen

Nun können Sie sich auf Ihre Ergebnisse konzentrieren und so die Bereiche mit Verbesserungspotenzial näher eingrenzen.Im nächsten Abschnitt erfahren Sie, wie Sie Ihre Daten mithilfe von Filtern und Farben visuell untersuchen.

Weiter mit [Schritt 3: Ergebnisse fokussieren](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-focus.htm)