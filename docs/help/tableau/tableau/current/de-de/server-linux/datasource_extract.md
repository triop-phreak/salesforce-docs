---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf6225baa6aad811c50d97a2231c8e6fd0f6a31fd6d5c2e94d42b3902f175e45
title: Erstellen von Extrakten im Web
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/datasource_extract.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/datasource_extract.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96c038d771d6010d5455eaee4808c78d36b53512466eb01a6a82a2981a32a1f7
description: Create data source extracts on the web to improve performance and enable more analytical functions.
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Extrakten im Web

Sie können Ihre Datenquellen im Web extrahieren (ohne Tableau Desktop zu verwenden), um die Datenquellenleistung zu verbessern und zusätzliche Analysefunktionen zu unterstützen.Wenn Sie Ihre Datenquelle extrahieren, kopiert Tableau die Daten aus Ihrem Remote-Datenspeicher nach Tableau Server oder Tableau Cloud.Weitere Informationen zu den Vorteilen des Extrahierens Ihrer Daten finden Sie unter [Extrahieren Ihrer Daten](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm).Im Web können Sie während der Webdokumenterstellung oder über den Inhaltsserver extrahieren.

## Erstellen von Extrakten in der Webdokumenterstellung

Mithilfe der Standardextrakteinstellungen können Sie nun Extrakte direkt in der Webdokumenterstellung erstellen.

### Extrahieren einer eingebetteten Datenquelle in der Webdokumenterstellung

![Seite "Datenquelle“ mit dem Typ von Extraktverbindung](/tableau/current/de-de/server-linux/de-de/Img/datasource_extract1w_border.png)

Führen Sie die folgenden Schritte aus, um in der Webdokumenterstellung einen Extrakt zu erstellen.

> [!TIP]
> 
> **Tipp**: Es wird empfohlen, das Datenmodell fertigzustellen, bevor Sie den Extrakt erstellen.Die Extrakterstellung kann viel Zeit in Anspruch nehmen, und durch Änderungen am Datenmodell, z. B. durch das Hinzufügen neuer logischer Tabellen, wird den Extrakt ungültig.

1. Wählen Sie in der unteren linken Ecke des Bereichs für die Webdokumenterstellung die Registerkarte Datenquelle aus.Bei neuen Arbeitsmappen beginnen Sie auf der Registerkarte Datenquelle.
2. Ändern Sie in der rechten oberen Ecke den Verbindungstyp von Live in Extrakt.
3. Wählen Sie Extrakt erstellen aus.Das Dialogfeld Extrakt erstellen wird angezeigt.

Die Extrakterstellung kann viel Zeit in Anspruch nehmen, und Sie können die Dokumenterstellungssitzung schließen, während der Extrakt erstellt wird.Um sicherzustellen, dass die Extrakterstellung nicht verloren geht, wählen Sie im Dialogfeld Bei Abschluss benachrichtigen, um einen Speicherort für die extrahierte Arbeitsmappe anzugeben.Wenn ihr Extrakt erfolgreich ist, wird Ihre Arbeitsmappe an dem angegebenen Speicherort gespeichert, und Sie werden benachrichtigt, dass Sie die Webdokument-Erstellungssitzung fortsetzen können.

Wenn die Extrakterstellung fehlschlägt, werden Sie benachrichtigt, dass der Extrakt nicht erstellt werden konnte. Sie können dann die nicht gespeicherten Änderungen wiederherstellen, indem Sie die ursprüngliche Arbeitsmappe in der Webdokumenterstellung erneut öffnen.

### Definieren Ihrer Extrakteinstellungen

Sie können eine oder mehrere der folgenden Optionen konfigurieren, um Tableau anzuweisen, wie die Daten in Ihrem Extrakt gespeichert und wie Filter dafür definiert werden sollen und wie die Datenmenge darin begrenzt werden soll.

![Seite "Daten extrahieren" mit der Auswahl für logische oder physische Tabellen](/tableau/current/de-de/server-linux/de-de/Img/incremental_refresh_extract_data.png)

**Festlegen, wie Extraktdaten gespeichert werden sollen**

Sie können festlegen, dass Tableau die Daten mithilfe einer von zwei Strukturen (Schemata) in Ihrem Extrakt speichert: logischer Tabellen (denormalisiertes Schema) oder physischer Tabellen (normalisiertes Schema).Weitere Informationen zu logischen und physischen Tabellen finden Sie unter [Das Tableau-Datenmodell](https://help.tableau.com/current/pro/desktop/de-de/datasource_datamodel.htm).Die von Ihnen ausgewählte Option ist von den jeweiligen Anforderungen abhängig.

Logische Tabellen

Logische Tabellen speichern Daten mithilfe jeweils einer Extrakttabelle für jede logische Tabelle in der Datenquelle.Physische Tabellen, die eine logische Tabelle definieren, werden zusammengeführt und mit dieser logischen Tabelle gespeichert.Wenn z. B. eine Datenquelle aus einer einzelnen logischen Tabelle besteht, werden die Daten in einer einzelnen Tabelle gespeichert.

Wenn eine Datenquelle aus drei logischen Tabellen besteht (jede enthält mehrere physische Tabellen), werden die Extraktdaten in drei Tabellen gespeichert – eine für jede logische Tabelle.

Wählen Sie Logische Tabellen wenn Sie die Datenmenge in Ihrem Extrakt mit zusätzlichen Extrakteigenschaften wie Extraktfilter, Aggregation, "Oberste N" oder anderen Features begrenzen möchten, die denormalisierte Daten erfordern.Sie können dies auch verwenden, wenn Ihre Daten Pass-Through-Funktionen (RAWSQL) nutzen.Dies ist die Standardstruktur, die Tableau zum Speichern von Extraktdaten verwendet.

Wenn Sie diese Option verwenden und Ihr Extrakt Verknüpfungen enthält, werden die Verknüpfungen beim Erstellen des Extrakts angewendet.  

Physische Tabellen

Physische Tabellen speichern Daten mithilfe jeweils einer Extrakttabelle für jede physische Tabelle in der Datenquelle.

Wählen Sie Physische Tabellen, wenn Ihr Extrakt aus Tabellen besteht, die mit einer oder mehreren Gleichheitsverknüpfungen kombiniert sind, und die unten aufgeführten Bedingungen für die Verwendung der Option "Physische Tabellen" erfüllt.Bei Verwendung dieser Option erfolgen die Verknüpfungen zur Abfragezeit.

Mithilfe dieser Option können die Leistung optimiert und die Größe der Extraktdatei reduziert werden.Weitere Informationen darüber, wie Tableau Ihnen die Verwendung der Option "Physische Tabellen" empfiehlt, finden Sie unter [Tipps zur Verwendung der Option "Physische Tabellen“](https://help.tableau.com/current/pro/desktop/de-de/extracting_data.htm#noramlized_tips) in der Tableau Desktop\-Hilfe.

In einigen Fällen können Sie diese Option auch als Umgehung der Sicherheit auf Zeilenebene verwenden.Weitere Informationen zur Sicherheit auf Zeilenebene bei der Verwendung von Tableau finden Sie in the der Tableau Desktop\-Hilfe unter [Beschränken des Zugriffs auf Datenzeilenebene](https://help.tableau.com/current/pro/desktop/de-de/publish_userfilters.htm).  

### Bedingungen zum Verwenden der Option "Physische Tabellen"

Wenn Sie Ihren Extrakt mithilfe der Option "Physische Tabellen" speichern möchten, müssen die Daten in Ihrem Extrakt alle unten aufgeführten Bedingungen erfüllen.

- Alle Verknüpfungen zwischen physischen Tabellen sind Gleichheitsverknüpfungen (=).
- Die Datentypen der Spalten, die für Beziehungen und Verknüpfungen verwendet werden, sind identisch.
- Es werden keine Pass-Through-Funktionen (RAWSQL) verwendet.
- Es ist keine inkrementelle Aktualisierung konfiguriert.
- Es sind keine Extraktfilter konfiguriert.
- Es ist keine "Top N"- oder Stichproben-Konfiguration vorhanden.
- Wenn der Extrakt mit der Option „Physische Tabellen“ gespeichert wird, können keine Daten angehängt werden.
- Bei logischen Tabellen können Sie keine Daten an Extrakte anhängen, die mehr als eine logische Tabelle aufweisen.

**Hinweis:** Die Optionen "Logische Tabellen" und "Physische Tabellen" haben lediglich Einfluss darauf, wie die Daten in Ihrem Extrakt gespeichert werden.Sie haben aber keine Auswirkung darauf, wie die Tabellen in Ihrem Extrakt auf der Seite "Datenquelle" angezeigt werden.

**Festlegen, wie viele Daten extrahiert werden** 

Wählen Sie Hinzufügen aus, um einen oder mehrere Filter zu definieren und dadurch die extrahierte Datenmenge auf Basis der Felder und ihrer Werte zu begrenzen.

**Aggregieren der Daten im Extrakt** 

Wählen Sie Daten für sichtbare Dimensionen aggregieren aus, um die Kennzahlen anhand ihrer Standardaggregation zusammenzufassen.Durch Aggregieren der Daten werden Zeilen zusammengefasst, wodurch die Größe der Extraktdatei verringert und die Leistung gesteigert werden kann.

Wenn Sie sich für das Aggregieren der Daten entscheiden, können Sie auch die Option Rollup für Daten auswählen und eine Datumsebene wie Jahr, Monat usw. angeben. Die nachfolgenden Beispiele zeigen, wie die Daten bei den einzelnen Aggregationsoptionen, die Sie auswählen können, extrahiert werden.

<table class="TableStyle-Basic-Border" style="mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Originaldaten</span></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/aggregate1.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-family: Merriweather;">Jeder Datensatz wird als separate Zeile angezeigt.Ihre Daten enthalten sieben Zeilen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Aggregieren von Daten für sichtbare Dimensionen</span><p><i>(kein Rollup)</i></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/aggregate2.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="font-family: Merriweather;">Datensätze mit dem gleichen Datum und der gleichen Region wurden zu einer einzelnen Zeile aggregiert.Der Extrakt enthält fünf Zeilen.</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-family: Merriweather;"><span class="uicontrol">Aggregieren von Daten für sichtbare Dimensionen<br></span><i>(Rollup für Daten bis Monat)</i></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="font-family: Merriweather;"><img src="https://help.tableau.com/current/server-linux/de-de/Img/aggregate3.png" style="text-align: center;" alt=""></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="font-family: Merriweather;">Für die Datumswerte wurde ein Rollup auf die Monatsebene durchgeführt und Datensätze mit der gleichen Region wurden zu einer einzelnen Zeile aggregiert.Der Extrakt enthält drei Zeilen.</td></tr></tbody></table>

Auswählen der zu extrahierenden Zeilen

Wählen Sie die Anzahl der Zeilen aus, die extrahiert werden sollen.

Sie können alle Zeilen oder die obersten N Zeilen extrahieren.Tableau wendet zuerst alle Filter und Aggregationen an und extrahiert anschließend die Anzahl der Zeilen aus den gefilterten und aggregierten Ergebnissen.Welche Optionen zur Verfügung stehen, ist von der Art der Datenquelle abhängig, aus der der Extrakt erstellt wird.

**Hinweise:**

- Nicht alle Datenquellen unterstützen Stichproben.Daher kann es sein, dass Ihnen die Option „Stichproben“ im Dialogfeld „Daten extrahieren“ nicht angezeigt wird.
- Alle zuvor von Ihnen auf der Seite "Datenquelle" auf der Blattregisterkarte ausgeblendeten Felder werden aus dem Extrakt ausgeschlossen.

Konfigurieren von Einstellungen für inkrementelle Aktualisierung

Die meisten Datenquellen unterstützen inkrementelle Aktualisierungen.Anstatt den gesamten Extrakt zu aktualisieren, können Sie die Aktualisierung so konfigurieren, dass nur die Zeilen hinzugefügt werden, die seit der letzten Datenextraktion neu hinzugekommen sind.

Beispiel: Sie haben eine Datenquelle, die täglich mit neuen Verkaufstransaktionen aktualisiert wird.Anstatt jeden Tag den gesamten Extrakt neu zu erstellen, können Sie einfach die an diesem Tag neu hinzugekommenen Transaktionen hinzufügen.Damit die inkrementelle Aktualisierung beim Planen als Option angeboten wird, müssen Sie zunächst die Einstellungen definieren.

Sie können in regelmäßigen Abständen eine vollständige Aktualisierung durchführen, um sicherzustellen, dass Sie über die aktuellsten Daten verfügen.

**Hinweis:** Wenn sich die Datenstruktur der Quelldaten ändert (z. B. eine neue Spalte hinzugefügt wird), müssen Sie eine vollständige Extraktaktualisierung vornehmen, bevor Sie erneut mit inkrementellen Aktualisierungen beginnen können.

### Einrichten inkrementeller Aktualisierungen

Führen Sie folgende Schritte aus, um einen Extrakt für die inkrementelle Aktualisierung einzurichten.Stellen Sie sicher, dass Sie Alle Zeilen im Abschnitt Anzahl der Zeilen ausgewählt haben.

Inkrementelle Aktualisierungen können nur festgelegt werden, wenn alle Zeilen aus der Datenbank extrahiert werden.Ein Stichprobenextrakt kann nicht inkrementell aktualisiert werden.

1. Erweitern Sie den Abschnitt Inkrementelle Aktualisierung.
2. Überprüfen Sie das Feld **Inkrementelle Aktualisierung**.
3. Wählen Sie eine Tabelle zum Aktualisieren aus.
4. Wählen Sie eine Spalte aus, die zum Identifizieren neuer Zeilen verwendet werden soll.
5. (Optional) Geben Sie eine Zeitspanne und eine Zeiteinheit in die Felder Mindestdatumsbereich zum Aktualisieren ein, um neue Daten zu extrahieren, die seit der letzten Aktualisierung hinzugefügt wurden, und ersetzen Sie auch einen Teilbereich der vorhandenen Daten im Extrakt, um Änderungen zu erfassen, die möglicherweise in der Datenquelle aufgetreten sind.Sie haben die Möglichkeit, in diesem Feld die Zeitspanne auf verschiedene Weisen von Sekunden bis hin zu Jahren festzulegen.Sie können beispielsweise „2“ und „Monate“ eingeben, damit beim Aktualisieren des Extrakts alle neuen Zeilen abgerufen werden und außerdem die Daten der vorherigen zwei Monate aktualisiert werden.

**Hinweis**: Das Konfigurieren von Extraktaktualisierungen zusammen mit einem Mindestdatum für die Aktualisierung kann komplex und schwer zu verstehen sein.Weitere Informationen dazu finden Sie unter [Konfigurieren einer inkrementellen Extraktaktualisierung](https://help.tableau.com/current/pro/desktop/de-de/extracting_refresh.htm#konfigurieren-einer-inkrementellen-extraktaktualisierung).

![](/tableau/current/de-de/server-linux/de-de/Img/subrange_incremental_refresh.png)

### Verwenden der erweiterten Einstellungen

Erweitern Sie **Erweiterte Einstellungen**, um festzulegen, wie neue Zeilen abgerufen werden.

**Hinweis:** Wenn Sie einen Mindestdatumsbereich für die Aktualisierung festgelegt haben, ist der Zugriff auf die Funktion „Erweiterte Einstellungen“ nicht möglich.

Per „Erweiterte Einstellungen“ können Sie entweder die zuletzt hinzugefügten Zeilen ersetzen lassen, indem Werte aktualisiert werden, die gleich oder größer als der zuletzt aufgezeichnete Wert sind, oder die zuletzt hinzugefügten Zeilen beibehalten lassen, indem der Extrakt nur mit Werten aktualisiert wird, die größer als der zuletzt aufgezeichnete Wert sind.

Mit der erstgenannten Methode ermöglicht Tableau es Benutzern, Extrakte mit einer nicht eindeutigen Schlüsselspalte (wie Datum, Datum/Uhrzeit oder ID) inkrementell zu aktualisieren.

Diese Methode fügt beim Durchführen einer inkrementellen Aktualisierung einen neuen Schritt hinzu.Tableau löscht zunächst Zeilen in dem Extrakt, die gleich dem bislang höchsten gesehenen Wert sind.Dann fragt Tableau alle Zeilen ab, die größer oder gleich dem bisherigen Höchstwert sind, wodurch alle gelöschten und sämtliche neuen Zeilen erfasst werden.

Umgekehrt können Sie auch festlegen, dass die zuletzt hinzugefügten Zeilen nicht ersetzt und nur Zeilen hinzugefügt werden sollen, deren Werte größer als der zuletzt erfasste Wert sind.

Wählen Sie zum Abschluss **Extrakt erstellen** aus.

#### Überlegungen zum Aktualisieren von Extrakten

**Bearbeiten eines Extrakts:**

Wenn Sie einen bestehenden Extrakt bearbeiten, wird die letzte Aktualisierung angezeigt, damit Sie sichergehen können, dass Sie den Extrakt mit den richtigen Daten aktualisieren.

**Vollständige Aktualisierung:**

Bei einer vollständigen Aktualisierung werden bei jeder Aktualisierung des Extrakts alle Zeilen durch die Daten in der ursprünglichen Datenquelle ersetzt.Eine vollständige Aktualisierung kann länger dauern und die Datenbank stärker auslasten.

**Genauigkeit von Datum/Zeit und Auszüge:**

Die Daten-Engine (d. h. der zugrunde liegende Mechanismus, den Tableau nutzt, um Extrakte zu erstellen) speichert Zeitwerte mit einer Präzision von bis zu 3 Dezimalstellen.

Wenn Sie für „Neue Zeilen über Spalte identifizieren“ eine Spalte vom Typ „Datum/Uhrzeit“ oder „Zeitstempel“ angeben und in der Datenbank eine höhere Genauigkeit als in Tableau verwendet wird, kann das dazu führen, dass Zeilen nach einer inkrementellen Aktualisierung doppelt vorhanden sind.

Beispiel: Wenn in der Datenbank zwei Zeilen vorhanden sind – die eine mit dem Datum/Uhrzeit-Wert „2015-03-13 17:30:56.502352“ und die andere mit „2015-03-13 17:30:56.502852“, wird Tableau beide Zeilen unter Verwendung des Datum/Uhrzeit-Wertes „2015-03-13 17:30:56.502“ speichern, wodurch die Zeile doppelt vorhanden ist.

### Einschränkungen

- Sie können keine Extrakte für eingebettete Datenquellen erstellen, die auf veröffentlichte Datenquellen verweisen.Erstellen Sie den Extrakt als Problemumgehung direkt in der veröffentlichten Datenquelle.Weitere Informationen finden Sie unter „Extrahieren einer veröffentlichten Datenquelle auf dem Inhaltsserver“.
- Für dateibasierte Datenquellen können keine Extrakte erstellt werden.Dateibasierte Datenquellen verfügen bereits über spezielle Leistungsmerkmale, und das Hinzufügen der Extraktion hat keinen Leistungsvorteil.
- Diese Funktion gilt nicht für auf Bridge basierende Datenquellen in Tableau Cloud.
- Einschränkung bezüglich benutzerdefinierter SQL: Benutzerdefinierte SQL-Abfragen werden bei erweiterten Einstellungen nicht unterstützt.Benutzer, die auf benutzerdefinierte SQL angewiesen sind, müssen ihre Vorgehensweise anpassen, wenn sie die erweiterten Einstellungen für inkrementelle Aktualisierung verwenden möchten.

## Erstellen von Extrakten auf dem Inhaltsserver

### Extrahieren einer veröffentlichten Datenquelle auf dem Inhaltsserver

![Seite "Datenquelle“ mit der Extrakt-Option im Menü](/tableau/current/de-de/server-linux/de-de/Img/datasource_extract2_wborder.png)

Führen Sie die folgenden Schritte aus, um eine veröffentlichte Datenquelle zu extrahieren.

1. Melden Sie sich als Administrator oder als Besitzer der Datenquelle an.
2. Wählen Sie auf der Registerkarte „Inhalt“ die Optionen Erkunden und dann Datenquellen aus.
3. Wählen Sie eine Datenquelle aus, indem Sie auf den Namen der Datenquelle klicken.
4. Wählen Sie am oberen Rand des Bildschirms unter dem Namen der Datenquelle das Dropdown-Menü mit der Angabe **Live** aus.
5. Ändern Sie den Verbindungstyp von **Direkt** zu **Extrakt**.Wenn die Funktion "Extrahieren der Verschlüsselung im Ruhezustand" auf der Site aktiviert ist, wählen Sie entweder **Verschlüsselt** oder **Unverschlüsselt**aus.
6. Wenn eine Fehlermeldung zu eingebetteten Anmeldeinformationen angezeigt wird, betten Sie Ihre Anmeldeinformationen in die Datenquelle ein.Wählen Sie dazu **Verbindung bearbeiten** aus.Wählen Sie „Eingebettetes Kennwort in der Verbindung“ und dann **Speichern** aus.

### Extrahieren einer eingebetteten Datenquelle auf dem Inhaltsserver

![Die Extrakt-Option im Aktionsmenü auf der Seite "Datenquelle"](/tableau/current/de-de/server-linux/de-de/Img/datasource_extract3w_border.png)

Führen Sie die folgenden Schritte aus, um eine oder mehrere Datenquellen zu extrahieren, die in eine veröffentlichte Arbeitsmappe eingebettet sind.

1. Melden Sie sich als Administrator oder als Besitzer der Datenquelle an.
2. Navigieren Sie zur veröffentlichten Arbeitsmappe.
3. Navigieren Sie zur Registerkarte "Datenquellen".
4. Wählen Sie eine oder mehrere Datenquellen aus.
5. Wählen Sie die Schaltfläche **Aktion** aus.
6. Wählen Sie **Extrakt** aus.Wenn die Funktion "Extrahieren der Verschlüsselung im Ruhezustand" auf der Site aktiviert ist, wählen Sie entweder **Verschlüsselt** oder **Unverschlüsselt**aus.

### Einschränkungen

- Ihre Anmeldeinformationen für die Verbindung müssen in die Datenquelle eingebettet sein.
- Sie können keine Extrakte für eingebettete Datenquellen erstellen, die auf veröffentlichte Datenquellen verweisen.[Erstellen Sie den Extrakt als Problemumgehung direkt in der veröffentlichten](#extract-published-data-source) Datenquelle.
- Für dateibasierte Datenquellen können keine Extrakte erstellt werden.Dateibasierte Datenquellen verfügen bereits über spezielle Leistungsmerkmale, und das Hinzufügen der Extraktion hat keinen Leistungsvorteil.
- Ab Version 2023.1 werden beim Ändern einer Direktverbindung zu einem Extrakt auf Content Server alle Extraktfilter entfernt, die zuvor in Tableau Desktop oder der Webdokumenterstellung erstellt wurden.
- Diese Funktion gilt nicht für auf Bridge basierende Datenquellen in Tableau Cloud.

## Aktuellhalten von extrahierten Daten

Nach dem Extrahieren von Daten können Sie optional einen Zeitplan für die Extraktaktualisierung einrichten, um die Daten aktuell zu halten.Weitere Informationen finden Sie unter [Aktualisieren von Daten gemäß Zeitplan](https://help.tableau.com/current/server-linux/de-de/schedule_add.htm).

## Überwachen und Verwalten von Extrakten

Serveradministratoren können die Extrakterstellung in der Administratoransicht **Hintergrundaufgaben für Extrakte** überwachen.Weitere Informationen finden Sie unter [Hintergrundaufgaben für Extrakte](https://help.tableau.com/current/server-linux/de-de/adminview_backgrnd.htm).

Serveradministratoren können Extrakte auf der Seite "Aufträge" verwalten.Weitere Informationen finden Sie unter [Verwalten von Hintergrundaufträgen in Tableau Server](https://help.tableau.com/current/server-linux/de-de/server_backgrounder_job_management.htm).

Für Extrakterstellungsaufträge sowie Extraktaktualisierungsaufträge gilt ein maximales Abfragelimit, bevor ein Timeout erfolgt.Dadurch wird verhindert, dass Aufträge für immer ausgeführt werden und eine uneingeschränkte Menge an Serverressourcen verwendet wird.Das Timeout zur Beschränkung von Extraktabfragen kann von Serveradministratoren mithilfe der Konfigurationseinstellung für die TSM-Befehlszeilenschnittstelle `backgrounder.querylimit` konfiguriert werden. Weitere Informationen finden Sie unter [tsm configuration set-Optionen](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm).

Serveradministratoren können die Webdokumenterstellung verwalten.Für weitere Informationen, siehe [Festlegen des Zugriffs/der Funktionen für die Webdokumenterstellung einer Site](https://help.tableau.com/current/server-linux/de-de/web_author_enable.htm).