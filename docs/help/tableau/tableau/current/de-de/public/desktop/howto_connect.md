---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 722cb72740bb76e310c909a2fb418842417bfbd9827bd9707ebc6684e41d0bad
title: Bearbeiten von Datenquellen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/howto_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/howto_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed528be67d5f1802271e2c8766c95d3daebd168c9d3dc471df23f5149ce238f3
description: Edit data sources, including joining tables, creating calculations, and renaming fields.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Bearbeiten von Datenquellen

Um die Funktionalität Ihrer Arbeitsmappe auszubauen, ändern Sie die Datenquelle, auf der sie basiert.Durch Bearbeiten Ihrer Datenquelle können Sie verschiedene Aufgaben ausführen, beispielsweise über eine Verknüpfung Tabellen hinzufügen.Eine detaillierte Anleitung für häufige Bearbeitungsaufgaben finden Sie in den folgenden Ressourcen:

- **Hinzufügen von Tabellen zu Ihren Daten**: Erfahren Sie, wie Sie [mehrere Tabellen in Ihrer Datenquelle kombinieren](https://help.tableau.com/current/pro/desktop/de-de/relate_tables.htm), um umfassende Erkenntnisse zu gewinnen und fundiertere Analysen durchzuführen.
- **Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage (Tableau Desktop)**: Erfahren Sie, wie Sie zum [Herstellen einer Verbindung zu einer benutzerdefinierten SQL-Abfrage](https://help.tableau.com/current/public/desktop/de-de/customsql.htm) vorgehen müssen, damit Sie die Leistungsfähigkeit von SQL nutzen können, um Daten gemäß Ihren spezifischen Anforderungen zu extrahieren und zu bearbeiten.
- **Verwenden einer gespeicherten Prozedur (Tableau Desktop)**: Gewinnen Sie Erkenntnisse beim [Verwenden eines gespeicherten Verfahrens](https://help.tableau.com/current/public/desktop/de-de/connect_basic_stored_procedures.htm), was es Ihnen erlaubt, vordefinierte Sätze von Aktionen oder Berechnungen an Ihren Daten auszuführen.

## Bearbeiten der Datenquelle

1. Wählen Sie ein einem Arbeitsblatt im Menü Daten eine Datenquelle aus.
2. Wählen Sie Datenquellen bearbeiten aus.
3. Nehmen Sie auf der Datenquellenseite Änderungen an der Datenquelle vor.Die Datentabelle wird mit den Daten aus der neuen Datenquelle aktualisiert.

![Verbinden mit einer Datenquelle in Tableau.](/tableau/current/de-de/public/desktop/de-de/Img/howto_connect_img_1.01.png)

  

## Navigieren im Datenraster

Auf der Datenquellenseite stehen Ihnen Optionen zum Analysieren und Visualisieren Ihrer Daten zur Verfügung.Eine dieser Möglichkeiten ist die Sortierung, die es Ihnen ermöglicht, Ihre Daten strukturiert anzuordnen.Durch das Sortieren von Spalten und Zeilen können Sie die verfügbaren Daten einfacher organisieren und sinnvoll nutzen.

### Sortieren von Spalten

Das Sortieren von Spalten ist eine einfache und effiziente Möglichkeit, Ordnung in Ihre Daten zu bringen.Unabhängig davon, ob Sie sie lieber nach Tabelle oder Datenquelle sortieren möchten, ist dieser Vorgang sehr simpel.Im Raster können Sie Spalten sortieren, indem Sie in der Dropdown-Liste "Felder sortieren" die gewünschte Sortieroption auswählen.

![Ein Dropdown-Menü, das Sortieroptionen für eine Datenquelle anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/grid_sort_columns.png)

**Anmerkung:**: Ein geänderter Sortierstatus kann auftreten, wenn wegen bestimmter Aufgaben neue Spalten zum Raster hinzugefügt werden.

### Sortieren von Zeilen

Um Zeilen in einer bestimmten Reihenfolge anzuordnen, verwenden Sie einfach die Schaltfläche „Sortieren“.Klicken Sie darauf, um die Zeilen in aufsteigender Reihenfolge zu sortieren.Für eine absteigende Reihenfolge klicken Sie erneut auf die Schaltfläche "Sortieren".Um die Auswahl zu entfernen, klicken Sie nochmals auf die Schaltfläche "Sortieren".

![Eine Dropdown-Liste mit Kundennamen, alphabetisch aufsteigend sortiert.](/tableau/current/de-de/public/desktop/de-de/Img/grid_sort_rows.png)

## Ändern und Zurücksetzen von Feldnamen

In Tableau ist es wichtig, verständliche und aussagekräftige Spaltennamen (Feldnamen) zu haben, um effektive Datenanalysen und -visualisierungen durchführen zu können.

### Umbenennen eines Feldes

So benennen Sie ein Feld in Tableau um:

1. Suchen Sie das Feld, dessen Namen Sie ändern möchten.
2. Doppelklicken Sie auf den aktuellen Namen.
3. Geben Sie den neuen Namen für das Feld ein.
4. Drücken Sie die Eingabetaste oder klicken Sie auf eine Stelle außerhalb des Feldes, um die Änderungen zu speichern.

![Kundenname aufsteigend sortiert.](/tableau/current/de-de/public/desktop/de-de/Img/grid_rename_column.png)

### Zurücksetzen des Namens

Wenn Sie Änderungen an einem Feldnamen vorgenommen haben und den ursprünglichen Namen wiederherstellen möchten, bietet Tableau eine Möglichkeit zum Zurücksetzen an:

1. Klicken Sie auf das Dropdown-Menü des Feldes.
2. Wählen Sie **Name zurücksetzen** aus.

Der Name wird auf den ursprünglichen Namen zurückgesetzt, wie in den zugrunde liegenden Daten spezifiziert.

![Ein Dropdown-Menü mit der ausgewählten Option „Name zurücksetzen“.](/tableau/current/de-de/public/desktop/de-de/Img/grid_reset_name.png)

### Rückgängigmachen von automatischen Namensänderungen

Der Befehl „Wiederherstellen“ setzt alle Feldnamen zurück, die durch die Benennungsverbesserungen von Tableau automatisch geändert wurden.Weitere Informationen dazu finden Sie unter [Grundlegendes zu Feldtypermittlungs- und Benennungsverbesserungen](https://help.tableau.com/current/public/desktop/de-de/data_clean_adm.htm).

### Erstellen von Berechnungen

Mithilfe von Berechnungen können Sie komplexe Datenmanipulationen durchführen und neue Erkenntnisse aus Ihrem vorhandenen Datensatz gewinnen.Tableau bietet drei Haupttypen von Berechnungen:

- Grundlegende Ausdrücke
- Detailgenauigkeitsausdrücke (Level of Detail, LOD)
- Tabellenberechnungen

Hilfe bei der Auswahl der zu verwendenden Berechnung finden Sie unter [Auswählen des richtigen Berechnungstyps](https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_understand_which.htm).

Sie können Berechnungen, Gruppen oder Partitionen auf der Basis der vorhandenen Felder in der Datenquelle erstellen.Klicken Sie zuerst auf den Dropdown-Pfeil, und wählen Sie eine der Optionen aus.

**Hinweis:** Wenn Sie eine aggregierte Berechnung erstellen, sind die im Raster angezeigten Werte erst dann aussagekräftig, wenn die Berechnung im Kontext der Detailgenauigkeit der Ansicht verwendet wird.

![Ein Dropdown-Menü zeigt die ausgewählte Option zum Erstellen eines berechneten Feldes an.](/tableau/current/de-de/public/desktop/de-de/Img/grid_calcs_groups_bins.png)

### Anzeigen von extrahierten Daten

Wenn Sie den Web Data Connector verwenden, können Sie die extrahierten Daten im Raster anzeigen.Dazu gehören reine Extraktberechnungen wie MEDIAN.Es ist wichtig zu beachten, dass im Extraktmodus die Reihenfolge der Zeilen in der Datenquelle von der Reihenfolge der Zeilen im Live-Modus abweichen kann.

![Ansicht mit Auszugsberechnungen für MEDIAN-Verkäufe.](/tableau/current/de-de/public/desktop/de-de/Img/grid_extract.png)

### Kopieren von Werten

Führen Sie die folgenden Schritte aus, um Werte im Raster zu kopieren.

1. Wählen Sie die gewünschten Werte aus.
2. Klicken Sie mit der rechten Maustaste auf die ausgewählten Werte.
3. Wählen Sie **Kopieren** im Menü aus.

## Untersuchen Ihrer Semantik

Verwenden Sie das Metadatenraster in Tableau, um die Semantik Ihrer Datenquelle zu analysieren und zu ändern.Das Raster bietet eine Möglichkeit, die Spalten in Ihren Daten und deren jeweilige Datentypen zu bewerten.Sie können routinemäßige Verwaltungsaufgaben ausführen, z. B. Spalten umbenennen, ausblenden, Datentypen ändern und die geografische Rolle einer Spalte ändern.

**Hinweis:** Bei der Arbeit mit Cube-Datenquellen können die spezifischen Semantikverwaltungsaufgaben anders aussehen.

### Standardmäßige Semantikansicht

Nachdem Sie Ihre Datenquelle erfolgreich konfiguriert haben, werden die Informationen im Raster angezeigt.Beim Herstellen einer Verbindung zu einer (mehrdimensionalen) Cube-Datenquelle werden die Daten automatisch angezeigt.Die Standardansicht kann für alternative Datenquellentypen wie Salesforce- oder Tableau-Datenextrakte unterschiedlich sein.

### Überprüfen der Semantik

Das Metadatenraster zeigt die Spalten aus Ihrer Datenquelle als Zeilen an und stellt grundlegende Informationen zu jeder Spalte bereit.Dazu gehören der Datentyp der Spalte, der Feldname in Tableau und der remote Feldname.

### Verwalten der Semantik

Je nach dem Typ der Daten, zu dem eine Verbindung besteht, können Sie Aufgaben ausführen, wie beispielsweise mehrere Spalten gleichzeitig ausblenden oder Spalten schnell umbenennen.

## Ändern des Speicherorts Ihrer Datenquelle in einer Arbeitsmappe

Wenn Sie mit Daten in Ihrer Arbeitsmappe arbeiten, kann es vorkommen, dass Sie den Speicherort Ihrer Datenquelle ändern müssen.In diesem Abschnitt finden Sie eine Anleitung zum Bewegen Ihrer Arbeitsmappe an den richtigen Speicherort, ohne dass Ihre Arbeit verloren geht. Sie können diesen Vorgang beispielsweise verwenden, wenn sich der Name oder der Speicherort der Datenquelle geändert hat oder Sie Ihre Analyse auf eine ähnliche Datenquelle anwenden möchten.

### Ändern des Speicherorts einer Datenquelle

1. Klicken Sie im Datenbereich mit der rechten Maustaste auf die Datenquelle, die Sie bearbeiten möchten.
2. Wählen Sie im Menü die Option **Verbindung bearbeiten** aus.
3. Im Dialogfeld "Verbindung bearbeiten" haben Sie zwei Möglichkeiten:
    - Navigieren Sie zu dem neuen Speicherort der Datenquelle, indem Sie das Dateisystem Ihres Computers durchsuchen.
    - Wählen Sie eine neue Datenquelle aus, indem Sie auf die Schaltfläche **Durchsuchen** klicken und eine andere Datei auswählen.
4. Nachdem Sie den neuen Speicherort oder die neue Datenquelle ausgewählt haben, klicken Sie auf **OK**, um die Änderungen zu speichern.

![Ein Tableau-Fenster, das eine Verbindung zu einer Microsoft Excel-Datei anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/howto_connect_img_201.png)

## Ersetzen von Feldverweisen

Wenn Sie eine Datenquelle ersetzen, werden alle Arbeitsblätter in der Arbeitsmappe, die vorher die ursprüngliche Datenquelle verwendet haben, auf die neue Datenquelle aktualisiert.Wenn jedoch die neue Datenquelle nicht über die gleichen Feldnamen verfügt wie die ursprüngliche, werden die ungültigen Felder mit einem Ausrufezeichen gekennzeichnet.Um dieses Problem zu beheben, ersetzen Sie die Verweise dieser Felder.

Angenommen, Ihre Arbeitsmappe ist mit einer Datenquelle verbunden, die ein Feld namens „Kundenname“ enthält.Sie ersetzen die Datenquelle durch eine andere, und einer von deren Feldnamen lautet „Name“.In diesem Fall wird das Feld „Kundenname“ zwar weiterhin im Datenbereich angezeigt, ist aber als ungültig gekennzeichnet.

Um das Feld wieder gültig zu machen, können Sie seine Verweise ersetzen.Zu diesem Zweck müssen Sie in der neuen Datenquelle das ungültige Feld einem gültigen Feld zuordnen.Ordnen Sie hier „Kundenname“ zu „Name“ zu.

![Datenquellenfelder.](/tableau/current/de-de/public/desktop/de-de/Img/howto_connect_img_501.png)

### Ersetzen von Feldverweisen

1. Klicken Sie mit der rechten Maustaste (Ctrl+Klick auf einem a Mac) auf das ungültige Feld im Bereich "Daten".
2. Wählen Sie **Verweise ersetzen** aus.
3. Wählen Sie im Dialogfeld "Verweise ersetzen" ein Feld der neuen Datenquelle aus, das dem ungültigen Feld entspricht.

![Feldkontextmenü mit Option zum Ersetzen von Referenzen.](/tableau/current/de-de/public/desktop/de-de/Img/howto_connect_img_502.png)

## Umbenennen der Datenquelle

Wenn Sie eine Verbindung zu einer Datenquelle in Tableau Desktop herstellen, werden Sie aufgefordert, ihr einen Namen zu geben.Dieser Name wird verwendet, um die Datenquelle in Tableau zu identifizieren, und kann hilfreich sein, wenn mehrere Datenquellen in einer einzelnen Arbeitsmappe vorhanden sind.Damit können Sie die spezifischen Details jeder Verbindung im Auge behalten.

### Umbenennen einer Datenquelle

1. Gehen Sie zum Datenmenü.
2. Wählen Sie **Umbenennen** aus.

Durch die entsprechende Benennung Ihrer Verbindungen können Sie problemlos zwischen verschiedenen Datenquellen unterscheiden und diese effizient verwalten.Sie können auch die Eigenschaften einer Verbindung überprüfen, indem Sie die Datenquelle im Menü „Daten“ auswählen und anschließend die Option **Eigenschaften** auswählen.

![Bearbeiten Sie die Verbindungsoptionen im Datenquellenbereich.](/tableau/current/de-de/public/desktop/de-de/Img/howto_connect_img_401.png)

## Duplizieren der Datenquelle (Tableau Desktop)

Es kann vorkommen, dass Sie Änderungen an einer Datenquelle vornehmen möchten, z. B. weitere Tabellen hinzufügen, Felder ein- und ausblenden oder Standardwerte für Felder festlegen.Wenn Sie diese Änderungen vornehmen, wirkt sich dies auf alle Blätter aus, die die jeweilige Datenquelle verwenden.Sie haben die Möglichkeit, die Datenquelle zu duplizieren, damit Sie die Änderungen durchführen können, ohne dass sich dies auf die vorhandenen Blätter auswirkt.Um eine Datenquelle in Tableau Desktop zu duplizieren, führen Sie die folgenden Schritte aus:

1. Öffnen Sie Ihre Arbeitsmappe in Tableau Desktop.
2. Gehen Sie zum Datenmenü oben auf dem Bildschirm.
3. Wählen Sie die Datenquelle aus, die Sie duplizieren möchten.
4. Wählen Sie im Dropdown-Menü **Duplizieren** aus.

**Anmerkung:** Nachdem Sie eine Datenquelle dupliziert haben, wird an den Namen des Duplikats "Kopie" angehängt.Dadurch wird sichergestellt, dass Sie zwischen dem Original und dem Duplikat unterscheiden können.

![Hier wird eine Datenquelle dupliziert und auf eine Arbeitsfläche gezogen.](/tableau/current/de-de/public/desktop/de-de/Img/howto_connect_img_301.png)