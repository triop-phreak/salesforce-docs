---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 828be251a7c0acf9c407cae225778c3fac7a5a19d5a487b9198be5b0db09d7ee
title: JSON-Datei
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/examples_json.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/examples_json.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 71ceb0b3fa4cbd6b72d593e89eebf356b1004740e3d234f493b4f2331da3a014
description: Connect Tableau to a local JSON file, select schema levels, and set up the data source.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# JSON-Datei

In diesem Artikel werden das Herstellen einer Verbindung zwischen Tableau und einer lokalen JSON-Datei und das Einrichten der Datenquelle beschrieben.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Starten Sie Tableau, und wählen Sie unter Verbinden die Option JSON-Datei aus. Gehen Sie dann wie folgt vor:
    
    1. Wählen Sie die Datei, zu der Sie eine Verbindung herstellen möchten, und anschließend die Option Öffnen aus.
    2. Wählen Sie im Dialogfeld "Schemaebenen auswählen" die Schemaebenen, die Sie in Tableau anzeigen und analysieren möchten, und dann OK aus. Weitere Informationen finden Sie im Abschnitt [Auswählen von Schemaebenen](#select-schema-level).
2. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wählen Sie die Blattregisterkarte aus, um Ihre Analyse zu starten.

### Beispiel für eine JSON-Dateidatenquelle

Es folgt ein Beispiel für eine JSON-Dateidatenquelle mit Tableau Desktop auf einem Windows-Computer:

![Beispiel einer JSON-Datei als Datenquelle.](/tableau/current/de-de/public/desktop/de-de/Img/example_json.png)

## Auswählen von Schemaebenen

Beim Verbinden von Tableau mit einer JSON-Datei prüft Tableau die Daten in den ersten 10.000 Zeilen der JSON-Datei und leitet das Schema aus diesem Prozess ab. Tableau vereinfacht die Daten mithilfe dieses abgeleiteteten Schemas. Die JSON-Dateischemaebenen sind im Dialogfeld "Schemaebenen auswählen" aufgeführt. Wenn Ihre JSON-Datei in Tableau Desktop mehr als 10.000 Zeilen enthält, können Sie die Option "Gesamtes Dokument durchsuchen" verwenden, um ein Schema zu erstellen.

**Hinweis:** Die Option "Gesamtes Dokument durchsuchen" wird nur für JSON-Dateien mit mehr als 10.000 Zeilen angezeigt. Diese Option ist im Web nicht verfügbar.

Anhand der von Ihnen im Dialogfeld ausgewählten Schemaebenen wird bestimmt, welche Dimensionen und Kennzahlen für Sie zur Verfügung stehen, um sie in Tableau anzuzeigen und zu analysieren. Sie bestimmen auch, welche Daten veröffentlicht werden.

**Hinweis:** Sollten Sie eine Arbeitsmappe im Web veröffentlichen, stehen keine Schemaaktualisierungen für die Webversion der Visualisierung zur Verfügung und können Fehler verursachen, wenn die Visualisierung anschließend aktualisiert wird.

Wenn Sie eine untergeordnete Schemaebene verwenden, wird auch die übergeordnete Schemaebene ausgewählt.

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>Beispielsweise finden Sie im Folgenden einen Ausschnitt aus einer JSON-Datei:</td><td>Die JSON-Datei generiert die folgenden Schemaebenen:</td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/json-snippet.png" alt="JSON-Codeausschnitt, der ein Quiz mit Fragen zu Sport und Mathematik anzeigt."></td><td><img src="https://help.tableau.com/current/public/desktop/de-de/Img/json-select-schema-level.png" alt="Das Dialogfeld „Schemaebenen auswählen“ mit zehn ausgewählten Schemaebenen."></td></tr></tbody></table>

### Erkennen neuer Felder

Manchmal existieren mehr Felder in Zeilen, die nicht gescannt wurden, um das abgeleitete Schema zu erstellen. Wenn Sie feststellen, dass unter Schema ein Feld fehlt, können Sie eines der folgenden Verfahren anwenden:

- Durchsuchen Sie das gesamte JSON-Dokument. Das Durchsuchen des gesamten Dokuments kann unter Umständen sehr viel Zeit in Anspruch nehmen.
- Wählen Sie Schemaebenen aus dem aufgeführten Schema und anschließend OK aus. Tableau liest das gesamte Dokument und führt die Felder im Dialogfeld "Schemaebenen auswählen" auf, sofern weitere Felder ermittelt werden.

Immer wenn Tableau neue verfügbare Felder ermittelt, beispielsweise während einer Extraktaktualisierung oder wenn Tableau einen Extrakt erstellt, nachdem Sie die Schemaebenen ausgewählt haben, wird durch ein Informationssymbol neben dem Dateinamen oder eine Benachrichtigung im Dialogfeld "Schemaebenen auswählen" angegeben, dass weitere Felder ermittelt wurden.

## Ändern von Schemaebenen

Sie können die von Ihnen ausgewählten Schemaebenen ändern, indem Sie zur Datenquellenseite navigieren und Daten > \[JSON-Dateiname\] > Schemaebene auswählen auswählen. Alternativ können Sie auch im Arbeitsbereich mit der Maus auf den Dateinamen zeigen und im Dropdown-Menü die Option Schemaebenen auswählen auswählen.

## Vereinen von JSON-Dateien

Sie können JSON-Daten vereinigen. Um eine JSON-Datei vereinen zu können, muss sie die Erweiterung ".json", ".txt" oder ".log" aufweisen. Weitere Informationen zur Vereinigung finden Sie unter [Vereinigen von Daten](https://help.tableau.com/current/public/desktop/de-de/union.htm).

Wenn Sie JSON-Dateien vereinigen, wird das Schema aus den ersten 10.000 Zeilen in jeder Datei der Vereinigung abgeleitet.

Sie können die Schemaebenen nach der Vereinigung von Dateien ändern. Weitere Informationen finden Sie unter [Ändern von Schemaebenen](#Change).

## Organisation von Dimensionsordnern für hierarchische JSON-Dateien

Nachdem Sie die Blattregisterkarte ausgewählt haben, werden die ausgewählten Schemaebenen Ihrer JSON-Datei unter Dimensionen im Bereich Daten angezeigt. Jeder Ordner entspricht der von Ihnen ausgewählten Schemaebene, und die mit dieser Schemaebene verknüpften Attribute werden als untergeordnete Elemente des Ordners aufgeführt.

Beispielsweise ist Address in der folgenden Abbildung eine Dimension unter dem Schemaebenenordner Businesses. Bei Categories handelt es sich ebenfalls um eine Schemaebene. Da es sich dabei jedoch um eine Werteliste und nicht um eine Datenhierarchie handelt, ist dafür kein eigener Ordner erforderlich. Die Ebene wird stattdessen unter einem übergeordneten Ordner gruppiert. Beachten Sie, dass Schemaebenen im Dialogfeld "Schemaebenen auswählen" nicht direkt der Ordnerstruktur im Bereich Daten zugeordnet sind. Die Ordner im Bereich Daten werden nach Objekt gruppiert, sodass Sie einfach zu Feldern navigieren können und trotzdem über Kontext zum Ursprung der Felder verfügen.

![Datenbereich mit einer Ordnerliste und dem erweiterten Ordner „Unternehmen“, um die Dimensionen in diesem Ordner anzuzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/json_folder_ex_155x330.png)

Für jedes Dokument wird ein eindeutiger Index generiert und in der vereinfachten Datendarstellung gespeichert. Ein Index wird zudem für jede Ebene im Schema generiert.

Beispielsweise verfügen in der obigen Abbildung die Schemaebenen Attribute und Hours zusätzlich zum Eintrag Document Index (generated) allesamt über generierte Indizes.

## Gründe für das Berechnen von Kennzahlen in hierarchischen JSON-Dateien

Beim Vereinfachen einer hierarchischen JSON-Datei werden die Daten möglicherweise dupliziert. Um die Kennzahlen mit ihren Schemaebenen konsistent zu halten, erstellt Tableau Detailgenauigkeitsberechngungen, um die Daten auf der Schemaebene exakt darzustellen. Die ursprünglichen Kennzahlen befinden sich im Ordner Source Measures, und Sie können sie verwenden. Sie sollten jedoch die berechneten Kennzahlen verwenden.

Im Bereich Daten werden die berechneten Kennzahlen mit Anzahl an <Kennzahlnamen> pro <übergeordnetem Namen> beschriftet.

![Eine Liste der Kennzahlen im Quellkennzahlenordner.](/tableau/current/de-de/public/desktop/de-de/Img/json_measures_ex_211x192.png)

Befolgen Sie zum Anzeigen der Detailgenauigkeitsberechnung für eine Kennzahl die folgenden Schritte:

1. Wählen Sie die Kennzahl aus.
2. Wählen Sie den Dropdown-Pfeil und dann Bearbeiten aus.

Im folgenden Beispiel wird die Detailgenauigkeitsberechnung für Revenue per Document gezeigt. Die Formel wählt den maximalen Umsatz für jeden Dokumentindexwert aus.

![Dialogfeld zur Berechnung des Detaillierungsgrads mit einer Formel für den Umsatz pro Dokument.](/tableau/current/de-de/public/desktop/de-de/Img/json-lod-calc.png)

Durch die Verwendung von Detailgenauigkeitsberechnungen können Sie mehrere Schemaebenen verwenden und sicher sein, dass die Kennzahlen nicht überzählt sind.

## Tipps für das Arbeiten mit JSON-Daten

Diese Tipps können Ihnen bei der Arbeit mit JSON-Daten in Tableau helfen.

- Überschreiten Sie nicht den 10-x-10-Grenzwert für verschachtelte Arrays.
    
    Eine Vielzahl von verschachtelten Arrays bedeutet viele Zeilen. Beispielsweise führen 10x10 verschachtelte Arrays zu 10 Milliarden Zeilen. Wenn die Anzahl der Zeilen überschritten wird, die Tableau in den Arbeitsspeicher laden kann, wird ein Fehler angezeigt. Verwenden Sie in diesem Fall das Dialogfeld "Schemaebenen auswählen", um die Anzahl der ausgewählten Schemaebenen zu reduzieren.
- Das Laden einer Datenquelle mit mehr als 100 JSON-Objektebenen kann lange Zeit in Anspruch nehmen.
    
    Eine große Anzahl an Ebenen führt zu vielen Spalten, die wiederum eine lange Verarbeitungszeit bedeuten können. Beispielsweise kann das Laden von Daten bei 100 Ebenen länger dauern als zwei Minuten. Reduzieren Sie als bewährte Methode die Anzahl der Schemaebenen auf die Ebenen, die Sie für die Analyse benötigen.
- Ein einzelnes JSON-Objekt kann 128 MB nicht überschreiten.
    
    Wenn ein einzelnes Array auf oberster Ebene 128 MB überschreitet, müssen Sie es in eine Datei umwandeln, in der die JSON-Objekte zeilenbasiert definiert sind.
- Die Pivot-Option wird nicht unterstützt.

## Informationen zu .ttde- und .hhyper-Dateien

Möglicherweise sehen Sie .ttde- oder .hhyper-Dateien, wenn Sie im Computerverzeichnis navigieren. Falls Sie eine Tableau-Datenquelle erstellen, die mit Ihren Daten verbunden wird, erstellt Tableau eine .ttde- oder .hyper-Datei. Diese Datei (die auch als „Schattenextrakt“ bezeichnet wird) soll helfen, dass Ihre Datenquelle schneller in Tableau Desktop geladen wird. Schattenextrakte enthalten wie Tableau-Standardextrakte zugrunde liegende Daten und andere Informationen, sie werden jedoch in einem anderen Format gespeichert und können daher nicht zur Wiederherstellung von Daten verwendet werden.

**Hinweis**: .tde-Dateien werden für Tableau-Versionen nach 2024.2 nicht mehr unterstützt. Alle Auszüge liegen jetzt im .hyper-Format vor.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/public/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/public/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.