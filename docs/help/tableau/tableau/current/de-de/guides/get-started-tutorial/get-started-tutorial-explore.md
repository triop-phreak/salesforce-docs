---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 438cff6b197f0e6cad36056bc8e46d93c26444f27c0d77ae2f71b90c8eec9f24
title: "Schritt 4: Daten geografisch untersuchen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/get-started-tutorial/get-started-tutorial-explore.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 234946197d838aabf0a2a488f20e00ad0a86ad1b99cf6c211758371867fbf683
description: "Tutorial step 4: explore your data geographically by building a map view."
---
[Zum Hauptinhalt springen](#main-content)

# Schritt 4: Daten geografisch untersuchen

Sie haben eine fantastische Ansicht aufgebaut, mit der Sie die Umsätze und Gewinne nach Produkt über mehrere Jahre hinweg überprüfen können. Und nachdem Sie die Umsätze und Rentabilität der Produkte im US-amerikanischen Süden betrachtet haben, beschließen Sie, nach Trends oder Mustern in dieser Region zu suchen.

Da Sie geografische Daten (das Feld "Region") untersuchen, können Sie eine Kartenansicht erstellen. In Kartenansichten lassen sich diese Arten von Daten hervorragend darstellen und analysieren. Und sie sind einfach cool!

Für dieses Beispiel hat Tableau den Feldern „Land“, „Bundesland/Kanton“, „Stadt“ und „Postleitzahl“ bereits die entsprechenden geografischen Rollen zugewiesen. Das Programm hatte bereits erkannt, dass diese Felder jeweils geografische Daten enthalten. Sie können sich gleich an das Erstellen der Kartenansicht machen.

Weitere Informationen: Einführung in geografische Rollen

Tableau erkennt zahlreiche häufig verwendete geografische Daten, z. B. Namen von Bundesstaaten und Städten. Wenn diese Art von Daten in Tableau erkannt wird, weist das Programm den Feldern automatisch eine geeignete geografische Rolle zu, und die Felder werden zu geografischen Feldern.

Geografische Felder sind im Bereich **Daten** mit einem Weltkugelsymbol ![Weltkugelsymbol, das Felder mit geografischen Daten kennzeichnet](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Explore16_24x13.png) gekennzeichnet. Wenn einem Feld eine geografische Rolle zugewiesen ist, erstellt Tableau automatisch eine Kartenansicht, sobald Sie dieses Feld auf der Karte "Markierungen" in das Ziel **Detail** ziehen. Weitere Informationen hierzu später

Wenn Tableau die Daten nicht als geografische Daten erkennt, können Sie den relevanten Feldern jeweils manuell eine geografische Rolle zuweisen.

Es stehen mehrere geografische Rollen zur Auswahl:

- Flughafen
- Ortskennzahl (USA)
- CBSA/MSA (USA)
- Stadt
- Kongressbezirk (USA)
- Land/Region
- Kreis
- NUTS Europa
- Bundesland/Kanton
- ZIP-Code/Postleitzahl

  
![Ein Bild, in dem das manuelle Zuweisen von geografischen Rollen zu Feldern gezeigt wird](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Explore1.png)

## Erstellen einer Kartenansicht

Beginnen Sie mit einem neuen, leeren Arbeitsblatt.

1. Klicken Sie unten im Arbeitsbereich auf das Symbol **Neues Arbeitsblatt**.

![Hervorhebung des Symbols "Neues Arbeitsblatt"](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_explore17.png)

Tableau behält das letzte Arbeitsblatt bei und legt ein neues Arbeitsblatt an, sodass Sie Ihre Daten weiter untersuchen können, ohne Ihre bisherige Arbeit zu verlieren.

4. Doppelklicken Sie im Bereich **Daten** auf **Bundesland/Kanton**, um es zu **Details** auf der Markierungskarte hinzuzufügen.

Jetzt haben Sie eine Kartenansicht!

![Eine Symbolkarte von Kanada und den kontinentalen USA](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_explore3.png)

Weitere Informationen: Geografische Felder per Doppelklick hinzufügen

Wenn Sie auf Felder doppelklicken, werden diese schnell und einfach in die Ansicht eingefügt. Wenn Sie auf ein geografisches Feld doppelklicken, wird es automatisch auf der Karte "Markierungen" unter "Details" eingefügt. Außerdem wird eine Kartenansicht erstellt, die mit Markierungen für die einzelnen im Feld aufgeführten Orte versehen ist.

Da Tableau bereits weiß, dass die Namen von Bundesstaaten als geografische Daten zu behandeln sind, und die Provinz **Bundesland/Kanton** der geografischen Rolle „Bundesland/Kanton“ zugewiesen ist, erstellt Tableau automatisch eine Karte.

Für jedes der 48 angrenzenden Bundesstaaten und die kanadische Provinzen in der Datenquelle gibt es eine Markierung. (Alaska und Hawaii befinden sich leider nicht in der Datenquelle und werden daher nicht auf der Karte gezeigt.)

Beachten Sie, dass auch das Feld **Land** der Ansicht hinzugefügt ist. Der Grund hierfür ist, dass die geografischen Felder in Beispiel ‒ Superstore jeweils Teil einer Hierarchie sind. Höhere Ebenen in der Hierarchie können automatisch als eine Detailgenauigkeit (LOD) hinzugefügt werden.

Außerdem werden generierte Felder vom Typ „Breitengrad“ und „Längengrad“ in die Spalten- und Zeilencontainer eingefügt. Diese Felder fungieren quasi als x- und y-Koordinaten. Die Felder sind bei jedem Erstellen einer Kartenansicht unverzichtbar, da jedem Ort in den Daten bereits ein Breitengrad und ein Längengrad zugewiesen ist. Manchmal werden diese Felder von Tableau aus geografischen Feldern in Ihren Daten generiert. Oder Ihre Daten enthalten möglicherweise eigene Breiten- und Längengradwerte. Weitere Ressourcen mit weiterführenden Informationen finden Sie in der Lernbibliothek.

Nun haben wir schöne Karte der kontinentalen US-Bundesstaaten und Kanada – nicht schlecht, oder? Doch eigentlich wollten Sie wissen, was im Süden passiert, nicht wahr?

13. Ziehen Sie das Feld **Region** auf den Container **Filter**, und filtern Sie dann die Ansicht nur auf den **Süden** herunter. Die Kartenansicht wird auf die südliche Region vergrößert, und jeder Bundesstaat erhält eine Markierung (insgesamt 11).

Nun möchten Sie detailliertere Daten für diese Region sehen. Sie ziehen also weitere Felder auf die Karte "Markierungen":

15. Ziehen Sie die Kennzahl **Sales** auf der Karte "Markierungen" auf **Farbe**.
    
    ![Eine Karte mit 11 Südstaaten der USA in verschiedenen Blautönen](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_explore2.png)

Die Ansicht wird automatisch aktualisiert und zeigt nun eine ausgefüllte Karte, in der die einzelnen Bundesstaaten jeweils gemäß dem Gesamtumsatz eingefärbt sind. Da Sie den Produktumsatz untersuchen, möchten Sie, dass der Umsatz in US-Dollar angezeigt wird. Klicken Sie auf das Feld **SUM(Umsatz)** auf der **Markierungskarte**, und wählen Sie **Format** aus. Wählen Sie für Zahlen **Währung** aus.

Wenn Sie eine fortlaufende Kennzahl mit positiven Zahlen (z. B. den Umsatz (Sales)) auf der Karte "Markierungen" auf "Farben" ziehen, ist die ausgefüllte Karte blau eingefärbt. Negative Werte erhalten die Farbe Orange.

Unter Umständen ist die Farbe Blau auf der Karte nicht erwünscht. Sie ziehen beispielsweise die Farbe Grün vor, oder Ihre Daten sollten nicht unbedingt blau dargestellt werden, wie beispielsweise Waldbrände oder Verkehrsstaus. Das würde nur verwirren!

Keine Sorge, Sie können die Farbpalette wie zuvor ändern.

20. Klicken Sie auf der Karte "Markierungen" auf **Farbe**, und wählen Sie **Farben bearbeiten**.

In diesem Beispiel möchten Sie erfahren, welche Bundesstaaten hohe bzw. niedrige Umsätze liefern.

22. Wählen Sie in der Dropdown-Liste „Palette“ den Eintrag **Orange-Blau auseinanderlaufend** aus, und schließen Sie das Dialogfeld. Dadurch können Sie schnell erkennen, wo hohe und wo niedrige Umsätze erzielt wurden.

Die aktualisierte Ansicht sieht folgendermaßen aus:

![Eine Karte mit Orange-Blau auseinanderlaufenden Farben gemäß den Gesamtumsätzen des jeweiligen Bundesstaates](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Explore5.png)

Aber Moment mal. Es gibt so viel Orange! Was ist passiert?

Die Daten sind richtig, und _technisch gesehen_ können Sie Elemente mit niedriger Leistung durchaus mit Elementen mit hoher Leistung vergleichen, aber ist das wirklich schon alles?

Sind die Umsätze in diesen Bundesstaaten wirklich so miserabel, oder gibt es in Florida einfach mehr Menschen, die Ihre Produkte kaufen? Vielleicht unterhalten Sie in den orange eingefärbten Bundesstaaten nur weniger oder kleinere Ladengeschäfte. Oder möglicherweise ist die Bevölkerungsdichte in den blau eingefärbten Bundesstaaten auch höher, sodass es schlichtweg mehr Menschen gibt, die Ihre Waren kaufen.

Wie man es dreht und wendet: Diese Ansicht möchten Sie auf keinen Fall Ihrer Vorgesetzten zeigen, weil Sie daran zweifeln, dass die Daten eine wirklich aussagekräftige Story erzählen.

29. Klicken Sie in der Symbolleiste auf das Symbol **Rückgängig** ![Nach links zeigendes Pfeilsymbol.](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Explore22.png), und kehren Sie wieder zu dieser hübschen blauen Ansicht zurück.

Es gibt immer noch ein Farbproblem. Alles sieht einfach hervorragend aus – das ist das Problem!

Auf den ersten Blick hat scheinbar Florida die besten Leistungen vorzuweisen. Wenn Sie mit der Maus auf die Markierung zeigen, sehen Sie einen Umsatz von insgesamt 89.474 US-Dollar, verglichen beispielsweise mit South Carolina mit mageren 8.482 US-Dollar Umsatz. Aber war überhaupt einer der Bundesstaaten im Süden _profitabel_?

32. Ziehen Sie das Feld **Gewinn** auf der Karte "Markierungen" auf **Farbe**, und versuchen Sie, diese Frage zu beantworten.

![Karte, in der Bundesstaaten abhängig von ihrem Gesamtgewinn blau oder orange gefärbt sind](/tableau/current/de-de/guides/get-started-tutorial/de-de/Img/gs_Explore6.png)

Das ist schon besser! Der Gewinn setzt sich häufig sowohl aus positiven als auch aus negativen Werten zusammen. In Tableau wird daher automatisch die Farbpalette "Orange-Blau auseinanderlaufend" ausgewählt, mit der sich die Bundesstaaten mit negativen Gewinnen und die Bundesstaaten mit positiven Gewinnen leicht unterscheiden lassen.

Jetzt wird ersichtlich, dass Tennessee, North Carolina und Florida negative Gewinne erzielen, obwohl sie mit Blick auf den Umsatz gute – sogar hervorragende – Ergebnisse liefern. Aber warum? Das werden Sie im nächsten Schritt beantworten.

Kontrollieren Sie Ihre Arbeit! Sehen Sie "Erstellen einer Kartenansicht" in Aktion.

_Klicken Sie zur erneuten Wiedergabe auf das Bild._  

**Hinweis**: Die Details in diesem GIF stimmen möglicherweise nicht genau mit dem überein, was auf Ihrem Bildschirm zu sehen ist.

Weiter mit [Schritt 5: Drilldown in die Details](https://help.tableau.com/current/guides/get-started-tutorial/de-de/get-started-tutorial-drilldown.htm)