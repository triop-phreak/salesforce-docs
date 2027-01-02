---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6db79620e10e1bc9b005a420884f0e8fe091cdbdb3ea15ba03ac3aa00b8d258b
title: Excel
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/examples_excel.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/examples_excel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73c44816ee4cc295907c813726580f18cf6630864128c2dd40f9c1129f8ceae8
description: Connect Tableau to Microsoft Excel file data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Excel

In diesem Abschnitt wird beschrieben, wie von Tableau aus eine Verbindung mit Microsoft Excel-Daten hergestellt und die Datenquelle eingerichtet wird. Der Excel-Connector ist für XLS- und XLSX-Dateien.

Verwenden Sie den Textdateien-Connector, um eine Verbindung mit einer CSV-Datei herzustellen.

## Herstellen der Verbindung und Einrichten der Datenquelle

1. Klicken Sie nach dem Öffnen von Tableau unter Verbinden auf Microsoft Excel.
2. Wählen Sie die Excel-Arbeitsmappe aus, zu der Sie eine Verbindung herstellen möchten, und klicken Sie anschließend auf Öffnen.
3. Gehen Sie auf der Datenquellenseite wie folgt vor:
    
    1. (Optional) Wählen Sie den Standard-Datenquellennamen oben auf der Seite aus, und geben Sie dann einen eindeutigen Datenquellennamen für die Verwendung in Tableau ein. Beispielsweise können Sie eine Benennungskonvention für die Datenquelle verwenden, die anderen Benutzern hilft, daraus abzuleiten, welche Datenquelle verbunden werden soll.
    2. Wenn die Excel-Datei eine Tabelle enthält, klicken Sie auf die Registerkarte Blatt, um die Analyse zu starten.
        
        Verwenden Sie benutzerdefinierte SQL, um eine Verbindung zu einer bestimmten Abfrage herzustellen anstatt zur gesamten Datenquelle. Weitere Informationen finden Sie unter [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/public/desktop/de-de/customsql.htm).
        
        Sie können auch eine Verbindung zu einem benannten Bereich oder einer Excel-Tabelle (auch als Excel-Liste bezeichnet) auf die gleiche Weise wie zu einem Arbeitsblatt herstellen. Der benannte Bereich und die Excel-Tabelle fungieren als Tabelle in Tableau. Wenn Sie eine Verbindung zu einem benannten Bereich oder einer Excel-Tabelle in Tableau herstellen, wird neben dem Blatt auf der Datenquellenseite ein Symbol eingeblendet.
        
        ![Eine Liste von Arbeitsblättern: Bestellungen, Rücksendungen, Benutzer und Highlights.](/tableau/current/de-de/public/desktop/de-de/Img/named_range.png)
    
    Sie können gleichzeitig eine Verbindung zu mehreren Excel-Arbeitsmappen herstellen, solange jede Verbindung in der Datenquelle über einen eindeutigen Namen verfügt.
    
    **Hinweis:** Tableau unterstützt keine Pivottabellen in Excel.

### Beispiel für Microsoft Excel-Datenquelle

Es folgt ein Beispiel für eine Microsoft Excel-Datenquelle.

![Beispiel einer Microsoft Excel-Datenquelle.](/tableau/current/de-de/public/desktop/de-de/Img/example_excel1_public.png)

## Abrufen weiterer Daten

Fügen Sie Ihrer Datenquelle weitere Daten hinzu, indem Sie weitere Tabellen hinzufügen oder eine Verbindung zu Daten herstellen, die sich in einer anderen Datenbank befinden.

- **Hinzufügen von mehr Daten aus der aktuellen Datei:** Ziehen Sie im linken Bereich die zusätzlichen Tabellen in den Arbeitsbereich, um die Daten mithilfe von „Verknüpfen“ oder „Vereinigen“ zu kombinieren.
- **Hinzufügen weiterer Daten aus diversen Datenbanken:** Klicken Sie im linken Bereich auf Hinzufügen neben "Verbindungen". Hiermit können Sie eine Verbindung zu einer anderen Datenbank oder Datei herstellen.

Die Standardmethode zum Kombinieren mehrerer Tabellen in Tableau ist die Verwendung von Beziehungen. Weitere Informationen finden Sie unter [Verwenden von Beziehungen für die Datenanalyse mit mehreren Tabellen](https://help.tableau.com/current/public/desktop/de-de/datasource_multitable_normalized.htm). Sie können Tabellen auch verknüpfen oder vereinigen. Weitere Informationen finden Sie unter [Planen der Datenquelle](https://help.tableau.com/current/public/desktop/de-de/datasource_plan.htm#Methods).

## Festlegen der Excel-Tabellenoptionen

Excel-Tabellenoptionen sind von der Verbindung abhängig. Wenn Sie die Tabellenoptionen ändern möchten, klicken Sie im Arbeitsbereich auf den Tabellen-Dropdown-Pfeil und geben Sie dann an, ob die Daten in der ersten Zeile Feldnamen enthalten. Diese Namen werden zu den Feldnamen in Tableau. Falls keine Feldnamen vorhanden sind, werden sie automatisch in Tableau erzeugt. Sie können die Felder später umbenennen.

## Bereinigen von Daten mit dem Data Interpreter

Wenn Tableau feststellt, dass Ihre Datenquelle für die Analyse optimiert werden kann, werden Sie aufgefordert, den Data Interpreter zu verwenden. Der Dateninterpreter kann Untertabellen ermitteln, die Sie verwenden können, und singuläre Formatierungen entfernen, die möglicherweise später in Ihrer Analyse zu Problemen führen. Weitere Informationen finden Sie unter [Bereinigen von Daten aus Excel, CSV, PDF und Google Tabellen mit dem Data Interpreter](https://help.tableau.com/current/public/desktop/de-de/data_interpreter.htm).

## Informationen zu .ttde- und .hhyper-Dateien

Möglicherweise sehen Sie .ttde- oder .hhyper-Dateien, wenn Sie im Computerverzeichnis navigieren. Falls Sie eine Tableau-Datenquelle erstellen, die mit Ihren Daten verbunden wird, erstellt Tableau eine .ttde- oder .hyper-Datei. Diese Datei (die auch als „Schattenextrakt“ bezeichnet wird) soll helfen, dass Ihre Datenquelle schneller in Tableau Desktop geladen wird. Schattenextrakte enthalten wie Tableau-Standardextrakte zugrunde liegende Daten und andere Informationen, sie werden jedoch in einem anderen Format gespeichert und können daher nicht zur Wiederherstellung von Daten verwendet werden.

**Hinweis**: .tde-Dateien werden für Tableau-Versionen nach 2024.2 nicht mehr unterstützt. Alle Auszüge liegen jetzt im .hyper-Format vor.

## Ändern der Art, wie Werte berechnet werden

Möglicherweise stellen Sie zwischen den Daten und den Markierungen in Ihrer Ansicht Unterschiede fest, beispielsweise hinsichtlich der Groß-/Kleinschreibung. Beim Sortieren und Vergleichen von Werten wird nicht zwischen Groß- und Kleinschreibung unterschieden. Beim Speichern wird die Groß-/Kleinschreibung der Werte hingegen beachtet. Ersichtlich wird dies auf der Seite "Datenquelle".

Nehmen wir beispielsweise an, Sie haben eine Spalte in Ihren Daten, die die Werte „Haus“, „HAUS“ und „hauS“ beinhaltet.

Wenn beim Ausführen einer Verknüpfung die Groß-/Kleinschreibung für die Daten beibehalten werden muss, können Sie im Menü „Daten“ die Option Groß-/Kleinschreibung beibehalten aktivieren.

## Siehe auch

- [Einrichten von Datenquellen](https://help.tableau.com/current/public/desktop/de-de/datasource_prepare.htm) – fügen Sie dieser Datenquelle weitere Daten hinzu oder bereiten Sie Ihre Daten vor der Analyse vor.
- [Erstellen von Diagrammen und Analysieren von Daten](https://help.tableau.com/current/public/desktop/de-de/design_and_analyze.htm) – Beginnen Sie mit Ihrer Datenanalyse.

## Andere Artikel in diesem Abschnitt