---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dfa11a6d3c363901e9f08b71282ab60b945b7006df5b10b248ce5591b66e8188
title: Überprüfen von Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_explore.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_explore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 063c25c27064e570763622e49cb04acbf7f5acc1f2965dc6cb683e972669c09c
description: Examine your data in Tableau Prep by reviewing data types, distributions, and values.
---
[Zum Hauptinhalt springen](#main-content)

# Überprüfen von Daten

**Hinweis:** Ab Version 2020.4.1 können Sie Schemata jetzt in Tableau Server und Tableau Cloud erstellen und bearbeiten.Der Inhalt in diesem Thema gilt für alle Plattformen, sofern nicht ausdrücklich anders angegeben.Weitere Informationen zum Erstellen von Schemata im Internet finden Sie unter **Tableau Prep im Internet** in der [Tableau Server](https://help.tableau.com/current/server/de-de/prep_web_auth.htm)\- und [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_web_auth.htm)\-Hilfe.

Verwenden Sie die Optionen in diesem Thema, um sich mit der Zusammenstellung Ihrer Daten vertraut zu machen und nötige Änderungen und die Auswirkung der in das Schema einbezogenen Vorgänge besser zu verstehen.

## Überprüfen der Ihren Daten zugeordneten Datentypen

Wie Tableau Desktop interpretiert auch Tableau Prep die Daten in den Feldern, wenn Sie eine Verbindung in den Bereich Schema ziehen. Zudem wird automatisch ein Datentyp zugeordnet.Da verschiedene Datenbanken die Daten auf verschiedene Art und Weise verarbeiten können, ist die Interpretation von Tableau Prep möglicherweise nicht immer korrekt.

Wenn Sie einen Datentyp ändern möchten, klicken Sie auf das Datentypsymbol, und wählen Sie im Kontextmenü den korrekten Datentyp aus.Sie können Zeichenfolgen- oder Ganzzahldatentypen in Datum oder Datum und Uhrzeit ändern und Tableau Prep löst den automatischen DateParse-Vorgang aus, um diese Datentypen zu ändern.Wenn die Änderung nicht erfolgreich verläuft, werden wie in Tableau Desktop in den Feldern stattdessen Nullwerte angezeigt, und Sie können eine Berechnung erstellen, um die Änderung vorzunehmen.

Weitere Informationen zur DateParse-Verwendung finden Sie unter [Konvertieren eines Feldes in ein Datumsfeld](https://help.tableau.com/current/pro/desktop/de-de/data_dateparse.htm) in der Hilfe zu Tableau Desktop und zur Webdokumenterstellung.

![Ein Datentypmenü, das die verfügbaren Datenrollen anzeigt.](/tableau/current/de-de/prep/de-de/Img/prep_profiledatatype.png)

Sie können den Datentyp in Ihrem Eingabeschritt ändern, nachdem Sie eine Verbindung mit Daten aus den folgenden Datenquellen hergestellt haben:

- Microsoft Excel
- Textdateien
- PDF-Dateien
- Box
- Dropbox
- Google Drive
- OneDrive

Fügen Sie für alle anderen Datenquellen einen Bereinigungsschritt oder einen anderen Schritttyp hinzu, um diese Änderung vorzunehmen.Eine Liste der in den verschiedenen Schritttypen verfügbaren Bereinigungsoptionen finden Sie unter [Info zu Bereinigungsvorgängen](https://help.tableau.com/current/prep/de-de/prep_clean.htm#Edit).

## Anzeigen von Größendetails für Ihre Daten

Nachdem Sie eine Verbindung zu Ihren Daten hergestellt haben, fügen Sie dem Schema eine Tabelle hinzu und fügen Sie dann einen Schritt hinzu.Im Profilbereich können Sie den aktuellen Status und die Struktur Ihrer Daten anzeigen und Nullen und Ausreißer ausfindig machen.

- **Anzahl Felder und Zeilen**: In der oberen linken Ecke des Bereichs Profil finden Sie zusammenfassende Informationen bezüglich der Anzahl Felder und Zeilen in den Daten an einem bestimmten Punkt im Schema.Tableau Prep rundet dabei auf den nächsten Tausender.In dem Beispiel unten enthält der Datensatz 21 Felder und 3.000 Zeilen.
    
    ![Der obere Teil des Profilbereichs zeigt die Gesamtanzahl der Felder und Zeilen in den Daten an einem bestimmten Punkt im Schema.](/tableau/current/de-de/prep/de-de/Img/prep_fields.png)
    
    Wenn Sie mit der Maus auf die Anzahl Felder und Zeilen zeigen, können Sie die exakte Anzahl Zeilen sehen (in diesem Beispiel 2.848).
    
    ![Der Hover-Status oben im Profilbereich zeigt die genaue Zeilenanzahl an.](/tableau/current/de-de/prep/de-de/Img/prep_fields_exact.png)
- **Datensatzgröße**: Arbeiten Sie mit einer Teilmenge Ihrer Daten, indem Sie die Anzahl Zeilen angeben, die auf der Registerkarte Datenbeispiel im Bereich Eingabe einbezogen werden sollen.
- **Stichprobe**: Damit Sie direkt mit Ihren Daten interagieren können, arbeitet Tableau Prep mit einer Teilmenge Ihrer Rohdaten.Die Anzahl an Zeilen wird durch die Datentypen und Anzahl der gerenderten Felder bestimmt.Felder mit Zeichenfolgen nehmen mehr Speicherplatz ein als Ganzzahlen. Wenn Ihr Datensatz also 10 Felder mit Zeichenfolgen enthält, erhalten Sie also möglicherweise weniger Zeilen als bei 10 Feldern mit Ganzzahlen.
    
    Das Badge Stichprobe (![Ein Stempel mit der Aufschrift „Abgetastet“, der angibt, dass der Schemadatensatz nur eine Stichprobe des gesamten Datensatzes ist.](/tableau/current/de-de/prep/de-de/Img/prep_sampledbadge.png)) wird neben den Größendetails im Bereich Profil angezeigt und gibt an, dass es sich hierbei um eine Teilmenge Ihres Datensatzes handelt.Sie können die Datenmenge ändern, die Sie in Ihr Schema einbeziehen.Beim Erstellen oder Bearbeiten von Schemata im Web gelten zusätzliche Datenlimits.Weitere Informationen finden Sie unter [Festlegen der Stichprobengröße](https://help.tableau.com/current/prep/de-de/prep_configure_dastaset.htm#sample).
- **Anzahl eindeutiger Werte**: Die Zahl neben den einzelnen Feldern repräsentiert die eindeutigen Werte, die in dem jeweiligen Feld enthalten sind.Tableau Prep rundet dabei auf den nächsten Tausender.In dem Beispiel unten gibt es 3.000 eindeutige Werte, die im Feld "Beschreibung" angezeigt werden. Wenn Sie jedoch mit der Maus auf die Zahl zeigen, wird die exakte Anzahl eindeutiger Werte angezeigt.
    
    ![Der Hover-Status auf einer Profilkarte zeigt die genaue Anzahl der Werte für ein Feld im Schema an.](/tableau/current/de-de/prep/de-de/Img/prep_fields2.png)

## Anzeigen der Verteilung von Werten oder eindeutigen Werten

Tableau Prep gruppiert numerische Werte, Datumswerte und Datums-/Uhrzeitwerte in einem Feld standardmäßig in Buckets.Diese Buckets werden auch als bin-Verzeichnisse bezeichnet.Durch die bin-Verzeichnisse wird sichergestellt, dass Sie die Verteilung der Werte als Ganzes anzeigen und Ausreißer und Nullwerte schnell identifizieren können.Die bin-Größe wird basierend auf den minimalen und maximalen Werten im Feld berechnet, und die Nullwerte werden immer oben in der Verteilung angezeigt.

Bestell- und Liefertermine werden beispielsweise nach Jahr zusammengefasst oder in Partitionen angeordnet.Jede Partition repräsentiert ein Jahr vom Januar des ersten Jahres bis zum Januar des Folgejahres und ist entsprechend beschriftet.Da einige Bestell- und Liefertermine in den späteren Abschnitt der Jahre 2018 und 2019 fallen, wird für diese Werte eine Partition für das Folgejahr erstellt.

![Drei Balkendiagramme zeigen Bestelldatum, Versanddatum und Region.Es wird ein Tooltip mit Daten und Felddetails angezeigt.](/tableau/current/de-de/prep/de-de/Img/prep_profiletooltip.png)

Wenn ein diskretes (oder kategorisches) Datenfeld viele Zeilen oder eine Verteilung enthält, die aufgrund ihrer Größe im Feld nur mit Bildlauf angezeigt werden kann, können Sie rechts neben dem Feld eine zusammengefasste Verteilung anzeigen.Sie können per Klick und Bildlauf durch die Verteilung zu bestimmten Werten navigieren.

![Eine Liste von Kundennamen, alphabetisch geordnet mit einem kleinen horizontalen Balkendiagramm.](/tableau/current/de-de/prep/de-de/Img/prep_minimap.png)

Wenn Ihre Daten numerische Felder oder Datumsfelder enthalten, können Sie die Ansicht wechseln, um die detaillierte (diskrete) Version der Werte oder eine zusammengefasste (fortlaufende) Version der Werte anzuzeigen.In der zusammengefassten Ansicht werden der Wertebereich in einem Feld und die Häufigkeit angezeigt, mit der bestimmte Werte auftreten.

Dieser Wechsel der Ansicht kann hilfreich sein, um eindeutige Werte (wie die Zahl "3" für die Datensätze in einem Feld) oder die Verteilung von Werten (wie die Summe aller "3" Datensätze in einem Feld) zu isolieren.

So wechseln Sie die Ansicht:

1. Klicken Sie im Bereich "Profil" oder "Ergebnisse" oder im Datenraster auf das Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) für ein numerisches Feld oder ein Datumsfeld.
    
    ![Im Profilbereich gibt es im Menü „Weitere Optionen“ die Möglichkeit, den Anzeigestatus von „Detail“ in „Zusammenfassung“ zu ändern.](/tableau/current/de-de/prep/de-de/Img/prep_fieldcontextmenu.png)
2. Wählen Sie im Kontextmenü die Option Detail aus, um die detaillierte Version der Werte anzuzeigen, oder wählen Sie Zusammenfassung aus, um die verteilte Version der Werte anzuzeigen.

## Suchen Ihres Schemas

Beim Arbeiten mit Ihren Schema können Sie mehrere Optionen für die Suche verwenden, um bestimmte Schritte, Felder oder Berechnungen schnell zu finden, die Sie überprüfen oder an denen Sie Aktionen ausführen möchten.

### Suchen in Ihrem Schema

_Wird in Tableau Prep Builder, Tableau Cloud und Tableau Server ab Version 2026.3 unterstützt._

Im oberen Menü können Sie Keywords verwenden, um in Ihrem gesamten Schema nach Schritten, Namen berechneter Felder, Beschreibungen und Formelausdrücken zu suchen.Übereinstimmungen werden mit fett formatierten Suchbegriffen angezeigt, wobei Details in einer sekundären Zeile angezeigt werden.

![in Tableau Prep, Ergebnisse einer Suche nach Keywords in einem Schema.](/tableau/current/de-de/prep/de-de/Img/prep_search_flow.png)

1. Öffnen Sie ein Schema.
2. Klicken Sie im oberen Menü auf das Suchsymbol ![Symbol mit einem Vergrößerungsglas, das für „Suchen“ steht.](/tableau/current/de-de/prep/de-de/Img/prep_searchicon.png) oder drücken Sie Strg+K bzw. Command+K (MacOS).
3. Geben Sie im Suchfeld einen Suchbegriff ein, nach dem im gesamten Schema gesucht werden soll.
4. Klicken Sie auf das Suchergebnis, und Tableau Prep navigiert Sie zu diesem Eintrag in Ihrem Schema.

### Suchen nach Feldern und Werten in einem Schritt

Im Profil\- oder Ergebnisbereich können Sie nach Feldern oder Werten suchen, die für Sie von besonderem Interesse sind, und die Suchergebnisse verwenden, um Ihre Daten zu filtern.

Ab Version 2021.1.1 wird bei der Suche nach Feldern ein neuer Indikator angezeigt, der Ihnen die Anzahl gefundener Felder mitteilt, damit Sie Ihre Suchergebnisse besser nachvollziehen können.Wenn keine Felder gefunden werden, erscheinen zusätzliche Nachrichten.

Geben Sie zum Suchen nach Feldern einen vollständigen oder unvollständigen Suchbegriff in das Suchfeld auf der Symbolleiste ein.

![Suchfelder in Tableau Prep.](/tableau/current/de-de/prep/de-de/Img/prep_searchfields.png)

So suchen Sie einen Wert in einem Feld:

1. Klicken Sie auf das Suchsymbol ![Suchsymbol.](/tableau/current/de-de/prep/de-de/Img/prep_searchicon.png) für ein Feld und geben Sie einen Wert ein.
    
    ![Ein Suchoptionenfilter mit ausgewähltem „Enthält“.](/tableau/current/de-de/prep/de-de/Img/prep_highlighting2.png)
2. Wenn Sie erweiterte Suchoptionen verwenden möchten, klicken Sie auf die Schaltfläche Suchoptionen....
    
    ![Eine Liste mit Suchoptionen und Schaltflächen zum Erstellen eines Filters aus der Suche.](/tableau/current/de-de/prep/de-de/Img/prep_searchoptions.png)
3. Wenn Sie die Daten mithilfe der Suchkriterien filtern möchten, wählen Sie Nur beibehalten oder Ausschließen aus.
    
    Im Bereich Schema wird über den betroffenen Schritten ein Filtersymbol angezeigt.

## Kopieren von Werten in einem Datenraster

_Unterstützt in Tableau Prep Builder und Tableau Server, Version 2022.3 und höher, sowie in Tableau Cloud, Version 2022.2 (August) und höher._

Kopieren Sie ausgewählte Werte aus dem Datenraster und fügen Sie sie in beliebige Dokumente wie Microsoft Excel, Textdateien (.csv), E-Mails usw. ein.Sie können sie sogar kopieren und in den SQL-Editor einfügen, um schnell eine SQL-Abfrage auszuführen.

1. Wählen Sie im Datenraster einen oder mehrere zu kopierende Feldwerte aus.
2. Klicken Sie mit der rechten Maustaste bzw. Befehlstaste-Klick (macOS) auf die ausgewählten Feldwerte und wählen Sie Kopieren aus dem Menü aus.Sie können auch die Tastenkombinationen Strg+C oder Befehlstaste+C (macOS) verwenden oder Kopieren aus dem Symbolleistenmenü ... auswählen.
    
    ![Das Rechtsklickmenü im Datenraster; das die Option „Kopieren“ zeigt.](/tableau/current/de-de/prep/de-de/Img/prep_datagrid_copy.png)
3. Fügen Sie die kopierten Felder in Ihr Dokument oder Ihren Speicherort ein.
    
    **Hinweis**: Bearbeiten > Kopieren kopiert derzeit keine Feldwerte aus der Datentabelle.

## Sortieren von Werten und Feldern

**Profilbereich**

Mithilfe von Sortieroptionen auf einer Profilkarte können Sie die Partitionen (die Anzahl der Werte, die durch die Verteilungsbalken dargestellt werden) in aufsteigender oder absteigender Reihenfolge bzw. die individuellen Feldwerte in alphabetischer Reihenfolge sortieren.

![Ein Sortiermenü mit den Sortieroptionen absteigend, aufsteigend, A bis Z oder Z bis A.](/tableau/current/de-de/prep/de-de/Img/prep_sort.png)

**Datenraster**

Sortieren Sie die Details auf Zeilenebene für Ihre Felder in aufsteigender oder absteigender Reihenfolge.

![](/tableau/current/de-de/prep/de-de/Img/prep_grid_sort_asc.png)![](/tableau/current/de-de/prep/de-de/Img/prep_grid_sort_desc.png)

### Neuanordnen von Feldern

_Das Ändern der Reihenfolge von Feldern mithilfe der Listenansicht wird in Version 2022.2.1 und höher unterstützt._

Sie können die Reihenfolge der Felder im Profilbereich, in der Datentabelle oder in der Listenansicht ändern, indem Sie sie durch Ziehen und Ablegen an einer neuen Position platzieren.

So ordnen Sie die Reihenfolge Ihrer Felder neu:

1. Wählen Sie im Profilbereich, im Ergebnisbereich, im Datenraster oder in der **Listenansicht** eine oder mehrere Profilkarten oder Felder aus.
2. Ziehen Sie die Profilkarte oder das Feld, bis die schwarze Ziellinie angezeigt wird.
3. Legen Sie die Profilkarte oder das Feld ab.  
    Der Profilbereich, die Datentabelle und die Listenansicht werden synchronisiert, sodass die Felder überall in der gleichen Reihenfolge angezeigt werden.Die neue Reihenfolge der Felder bleibt beim Ausführen und Planen von Schemata in allen Tableau-Produkten erhalten.

**Neuanordnen des Datenrasters**

<table><colgroup><col style="width: 814px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/prep/de-de/Img/prep_reorder1.png" alt="Ordnen Sie die Felder mit der Datenraster-Neuanordnung neu an."></td><td><img src="https://help.tableau.com/current/prep/de-de/Img/prep_reorder2.png" alt="Die Felder wurden mit der Neuanordnung des Datenrasters neu angeordnet."></td></tr></tbody></table>

**Neuanordnen der Listenansicht**

<table><tbody><tr><td><img src="https://help.tableau.com/current/prep/de-de/Img/prep_list_view_move.png" alt="Der Profilbereich in der Listenansicht zeigt, wie Sie die Reihenfolge eines Felds per Drag &amp; Drop ändern können."></td><td><img src="https://help.tableau.com/current/prep/de-de/Img/prep_list_view_move2.png" alt="Der Profilbereich in der Listenansicht zeigt die Ergebnisse der Neuanordnung eines Felds durch Ziehen."></td></tr></tbody></table>

## Markieren von Feldern und Werten in einem Schema

In Tableau Prep können Felder und Werte in Ihren Schemadaten leicht gefunden werden.Im Schemabereich können Sie nachvollziehen, woher ein Feld stammt und wo es im Schema verwendet wird, oder Sie können in einer Profilkarte oder im Datenraster auf einzelne Werte klicken, um zugehörige oder identische Werte zu markieren.

### Verfolgen von Feldern in einem Schema

In Tableau Prep und höher können Sie alle Stellen markieren, an denen ein Feld in einem Schema verwendet wird, und nachvollziehen, woher es stammt. Dies hilft Ihnen bei der Ermittlung fehlender Werte oder bei der Problembehandlung für ein Schema, wenn nicht die erwarteten Ergebnisse angezeigt werden.

Klicken Sie in einem Bereinigungsschritt im Bereich Profil oder in einem anderen Schritt im Bereich Ergebnisse auf ein Feld. Daraufhin wird im Schemabereich der Pfad markiert, unter dem das Feld verwendet wird.

**Hinweis**: Diese Option ist nicht für Eingabe- oder Ausgabeschritttypen verfügbar.

![Ein Workflow-Diagramm, das den Vorgang der Zusammenführung von Bestell- und Retourendaten zeigt.](/tableau/current/de-de/prep/de-de/Img/prep_lineage.png)

### Anzeigen zugehöriger Werte

Mithilfe von Hervorhebungen können Sie zugehörige Werte feldübergreifend suchen.Wenn Sie im Bereich "Profil" oder "Ergebnisse" auf der Karte Profil auf einen Wert klicken, werden alle zugehörigen Werte in den anderen Feldern blau hervorgehoben.Die blaue Farbe zeigt die Beziehungsverteilung zwischen dem von Ihnen ausgewählten Wert und den Werten in den anderen Feldern an.

Wenn Sie beispielsweise zugehörige Werte hervorheben möchten, klicken Sie im Bereich Profil auf einen Wert in einem Feld.Die zugehörigen Werte in anderen Feldern werden blau, und der Anteil des blau hervorgehobenen Balkens stellt den Grad der Zuordnung dar.

![Datentabelle mit verschiedenen hervorgehobenen Zellen.](/tableau/current/de-de/prep/de-de/Img/prep_highlighting.png)

### Hervorheben von identischen Werten

Wenn Sie im Datenraster einen Wert auswählen, werden alle identischen Werte ebenfalls hervorgehoben.Diese Hervorhebungen helfen Ihnen beim Identifizieren von Mustern oder Unregelmäßigkeiten in Ihren Daten.

![Eine Datentabelle, die Kundenkäufe auflistet, wobei Zellen mit demselben Wert hervorgehoben sind.](/tableau/current/de-de/prep/de-de/Img/prep_highlighting3.png)

## Andere Artikel in diesem Abschnitt