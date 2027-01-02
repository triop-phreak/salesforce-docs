---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9776a89696dba0838dd1f5f746ced1e3684a70d207cec2194fddc3e5eda52ac
title: Hinzufügen weiterer Daten im Eingabeschritt
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_add_input_data.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_add_input_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c33c1e4964adec5fca5f7157f16ac9a04b61bdb7e232717f0370b036c45ccfc7
description: Add, refresh, replace, and union data in the input step of a Tableau Prep flow.
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen weiterer Daten im Eingabeschritt

**Hinweis:** Ab Version 2020.4.1 können Sie Schemata jetzt in Tableau Server und Tableau Cloud erstellen und bearbeiten. Der Inhalt in diesem Thema gilt für alle Plattformen, sofern nicht ausdrücklich anders angegeben. Weitere Informationen zum Erstellen von Schemata im Internet finden Sie unter **Tableau Prep im Internet** in der [Tableau Server](https://help.tableau.com/current/server/de-de/prep_web_auth.htm)\- und [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_web_auth.htm)\-Hilfe.

Nachdem Sie sich mit Ihren Datenquellen verbunden und damit begonnen haben, Ihr Schema zu erstellen, sollten Sie Ihre Datenverbindungen aktualisieren, wenn neue Daten hereinkommen. Sie können auch Datensätze im Eingabeschritt vereinigen oder verknüpfen, um die Arbeit mit größeren Datenquellen effizienter zu gestalten.

## Aktualisieren von Daten für den Eingabeschritt oder Ändern Ihrer Verbindung

Wenn sich in Ihren Eingabedateien oder Tabellen Daten ändern, nachdem Sie mit der Arbeit an Ihrem Schema begonnen haben, können Sie den Eingabeschritt aktualisieren, um die neuen Daten einfließen zu lassen. Sie können auch einzelne Eingabeschritt-Verbindungen einfach ändern und aktualisieren, ohne Ihr Schema zu unterbrechen.

### Aktualisieren Ihrer Datenquelle

In einer Tableau Prep-Sitzung gibt es verschiedene Möglichkeiten, um die Daten in Ihrem Schema zu aktualisieren. Die meisten Datentypen können mithilfe der in diesem Abschnitt beschriebenen Optionen aktualisiert werden, es gibt jedoch einige Einschränkungen.

- **Dateieingabe**: Sie können diese Datentypen in Tableau Prep Builder und Tableau Server aktualisieren. Doch in Tableau Cloud kann dieser Datentyp nicht aktualisiert werden. Stattdessen können Sie die Dateidaten in Tableau Prep Builder aktualisieren und das Schema dann erneut in Tableau Cloud veröffentlichen.
- **Google Drive-, One Drive-, Dropbox- und Box-Eingaben**: Um diese Datenquellentypen zu aktualisieren, bearbeiten und ersetzen Sie die Verbindung.

#### Aktualisieren der Datenquelle im Schemabereich

Klicken Sie im Bereich Schema mit der rechten Maustaste auf den zu aktualisierenden Eingabeschritt und wählen Sie im Menü die Option Aktualisieren aus.

![Ein Dropdown-Menü mit der Option zum Aktualisieren einer Auswahl.](/tableau/current/de-de/prep/de-de/Img/prep_refresh_data.png)

#### Aktualisieren der Datenquelle über das obere Menü

Ab Version 2026.1 wird angezeigt, wann eine Datenquelle zuletzt in einer Schemasitzung aktualisiert wurde. Wenn die Datenquelle in der Schemasitzung nicht aktualisiert wurde, wird als Status der Aktualisierung Nie angezeigt. Wenn Sie das Schema zum ersten Mal öffnen, wird für alle Datenquellen in der Liste ebenfalls der Status Nie angezeigt. Dieser Status wird auch nicht durch das Ausführen von Schemata nach einem Zeitplan aktualisiert.

![In Tableau Prep werden die Liste der Datenquellen, die sich im Schema befinden, und der Zeitpunkt ihrer letzten Aktualisierung angezeigt.](/tableau/current/de-de/prep/de-de/Img/prep_refresh_data_list.png)

Wählen Sie eine einzelne Datenquelle in der Liste aus, um sie zu aktualisieren, oder aktualisieren Sie alle Datenquellen im Schema, indem Sie auf die Schaltfläche „Aktualisieren“ klicken. Datenquellen, die mit dieser Methode nicht aktualisiert werden können, werden zwar aufgeführt, aber ausgegraut dargestellt.

Um eine Datenquelle über das Menü „Aktualisieren“ zu aktualisieren, führen Sie eine der folgenden Aktionen aus:

- Klicken Sie im Bereich Schema im oberen Menü auf die Schaltfläche Aktualisieren, um die Daten für alle Eingabeschritte zu aktualisieren. Es werden nur Datenquellen aktualisiert, die mit dieser Methode aktualisiert werden können.
    
    ![Das Aktualisierungssymbol.](/tableau/current/de-de/prep/de-de/Img/prep_refresh_top_menu.png)
- Klicken Sie zum Aktualisieren der Datenquelle eines einzelnen Eingabeschritts auf den Dropdown-Pfeil neben der Aktualisierungsschaltfläche, und wählen Sie in der Liste den Eingabeschritt aus.

### Ersetzen Ihrer Datenquelle

_Gilt für Dateitypen, Datenquellen und Extrakte in Tableau Prep Builder und im Web._

Aktualisieren Sie Ihre Datenquelle, indem Sie einzelne Eingangsverbindungen bearbeiten oder einzelne Schemadatenquellen durch eine andere Datenquelle ersetzen.

#### Bearbeiten der Verbindung

Verwenden Sie diese Option, um Ihre Anmeldeinformationen zu aktualisieren oder die Datenquelle durch eine Datenquelle desselben Typs zu ersetzen.

**Hinweis**: Um die Leistung aufrechtzuerhalten, erfasst Tableau Prep große Datensätze. Wenn Ihre Daten erfasst werden, werden Ihre neuen Daten möglicherweise im Profilfenster angezeigt oder nicht. Sie können die Einstellungen für die Art und Weise, wie Ihre Daten abgetastet werden, auf der Registerkarte Datenabtastung im Eingabeschritt ändern, was sich jedoch auf die Leistung auswirken kann. Für weitere Informationen zum Einstellen der Daten-Stichprobengröße, siehe [Festlegen der Stichprobengröße](https://help.tableau.com/current/prep/de-de/prep_configure_dastaset.htm#sample).

1. Klicken Sie im Bereich Verbindungen mit der rechten Maustaste oder mit Strg-Klick (MacOS) auf die Datenquelle und wählen Sie Bearbeiten.
    
    ![Das Rechtsklickmenü auf einer Verbindung im Datenbereich mit hervorgehobener Option „Bearbeiten“.](/tableau/current/de-de/prep/de-de/Img/prep_edit_connection.png)
2. Stellen Sie Ihre Verbindung erneut her, indem Sie sich in der Datenbank anmelden oder die Datei oder den Tableau-Extrakt erneut auswählen.

#### Ersetzen der Eingangsverbindung

Ersetzen Sie eine vorhandene Datenquelle in Ihrem Schema einfach durch eine beliebige neue Datenquelle, ohne die Schemaverbindung zu unterbrechen. Je nach Ihrer Tableau Prep-Version können Sie eine neue Datenquelle per Drag-and-Drop über Ihre alte Datenquelle ziehen oder Ihre Datenquelle manuell trennen und neu zu verbinden.

**Ersetzen der Eingangsverbindung mittels Drag-and-Drop** (ab Version 2022.4)

1. Ziehen Sie die neue Tabelle aus dem Bereich Verbindungen in den Schemabereich oberhalb des Eingabeschritts und legen Sie sie auf der Option Ersetzen ab.
    
    ![Ersetzen Sie ein Feld in Tableau Prep.](/tableau/current/de-de/prep/de-de/Img/prep_input_replace.png)
2. Konfigurieren Sie Einstellungen neu und beheben Sie gegebenenfalls gemeldete Fehler.
    
    ![Ziehen Sie neue Tabellen per Drag-and-Drop in den Schemabereich, um die Eingabeverbindung zu ersetzen.](/tableau/current/de-de/prep/de-de/Img/prep_replace_input_settings.png)

Manuelles Trennen und erneutes Verbinden einer Eingabedatenquelle (bis Version 2022.3)

1. Klicken Sie im Bereich Schema mit der rechten Maustaste auf den zu aktualisierenden Eingabeschritt und wählen Sie im Menü die Option Entfernen aus.
    
    ![Das Rechtsklickmenü des Eingabeschritts eines Tableau Prep-Schemas mit hervorgehobener Option „Entfernen“.](/tableau/current/de-de/prep/de-de/Img/prep_refresh1.png)
    
    Dadurch wird Ihr Schema vorübergehend in einen Fehlerzustand versetzt.
    
    ![Ein Schema ohne Eingabeschritt zeigt einen Fehlerzustand an.](/tableau/current/de-de/prep/de-de/Img/prep_refresh2.png)
2. Stellen Sie eine Verbindung zu der neuen oder aktualisierten Datenquelle her.
3. Ziehen Sie die Tabelle in den Bereich Schema über dem zweiten Schritt in dem Schema, in dem Sie den Eingabeschritt hinzufügen möchten. Legen Sie sie auf der Option Hinzufügen ab, um sie erneut mit dem Schema zu verbinden.
    
    ![Ziehen Sie eine Verbindung auf die Tableau Prep-Arbeitsfläche und legen Sie sie dort ab, um dem Schema manuell einen Eingabeschritt hinzuzufügen.](/tableau/current/de-de/prep/de-de/Img/prep_refresh_remove.png)

## Vereinigen von Dateien und Datenbanktabellen im Schritt "Eingabe"

_Eingabevereinigungen können in Tableau Prep Builder nur erstellt und bearbeitet werden, können jedoch für die Ausführung im Web geplant werden._

Wenn Sie mit mehreren Dateien oder Datenbanktabellen aus einer einzigen Datenquelle arbeiten, können Sie nach Dateien oder Tabellen suchen, indem Sie Filter anwenden oder mithilfe von Platzhalterzeichen suchen, und anschließend die Daten vereinigen, um alle Datei- oder Tabellendaten in den Eingabeschritt einzubeziehen. Zum Vereinigen von Dateien müssen sich die Dateien in dem selben Verzeichnis oder Unterverzeichnis befinden.

**Hinweis**: Diese Option ist für Tableau-Extrakte nicht verfügbar.

Neue Dateien, die dem selben Ordner hinzugefügt werden, der mit den Filterkriterien übereinstimmt, werden beim nächsten Öffnen des Schemas oder bei der nächsten Ausführung des Schemas über die Befehlszeile automatisch in die Vereinigung mit einbezogen.

In gepackten Schemadateien (.tflx) werden neue Dateien nicht automatisch aufgenommen, weil die Dateien bereits mit dem Schema gepackt werden. Um neue Dateien für verpackte Schemata mit einzufügen, öffnen Sie die Schemadatei (TFL) in Tableau Prep Builder, um die neuen Dateien auszuwählen. Packen Sie das Schema dann neu, damit es die neuen Dateidaten enthält.

Um Datenbanktabellen zu vereinigen, müssen sich die Tabellen in derselben Datenbank befinden und die Datenbankverbindung muss die Verwendung einer Platzhaltersuche unterstützen. Dieser Vereinigungstyp wird von den folgenden Datenbanken unterstützt:

- Amazon Redshift
- Microsoft SQL Server
- MySQL
- Oracle
- PostgreSQL

Wenn Sie nach dem Erstellen der Vereinigung Dateien oder Tabellen hinzufügen oder entfernen, können Sie den Eingabeschritt aktualisieren, um Ihr Schema mit den neuen oder geänderten Daten zu aktualisieren.

Wenn Sie Daten aus unterschiedlichen Datenquellen vereinigen müssen, können Sie dies in einem Vereinigungsschritt tun. Weitere Informationen zum Erstellen von Vereinigungsschritten finden Sie unter [Vereinigen von Daten](https://help.tableau.com/current/prep/de-de/prep_combine.htm#Union).

### Vereinigen von Dateien

Standardmäßig vereinigt Tableau Prep Builder alle CSV-Dateien in demselben Verzeichnis wie die CSV-Datei, zu der Sie eine Verbindung hergestellt haben, bzw. alle Arbeitsblätter in der Excel-Datei, zu der Sie eine Verbindung hergestellt haben.

Wenn Sie die Standardvereinigung ändern möchten, können Sie zusätzliche Filterkriterien angeben, um Dateien oder Arbeitsblätter zu suchen, die Sie in die Vereinigung mit einbeziehen möchten.

#### Wichtige Filterkriterien

In Tableau Prep Builder, Version 2022.1.1 und früher, können Sie aus den folgenden Kriterien auswählen:

- Suchen in: Wählen Sie das Verzeichnis aus, das für die Suche nach Dateien verwendet werden soll. Aktivieren Sie das Kontrollkästchen Unterordner einbeziehen, um Dateien im Unterverzeichnis des übergeordneten Ordners einzubeziehen.
- Dateien: Wählen Sie aus, ob die mit den Platzhaltersuchkriterien übereinstimmenden Dateien einbezogen oder ausgeschlossen werden sollen.
- Übereinstimmung mit Muster (xxx\*): Geben Sie ein Muster für die Platzhaltersuche ein, um Dateien zu finden, deren Dateiname diese Zeichen enthält. Wenn Sie zum Beispiel "order\*" eingeben, werden alle Dateien zurückgegeben, die die Zeichenfolge "oder" in ihrem Dateinamen enthalten. Lassen Sie dieses Feld leer, um alle Dateien in das angegebene Verzeichnis einzubeziehen.

#### Zusätzliche Filter

_Werden unterstützt in Tableau Prep Builder, Version 2022.2.1 und höher, sowie für Schemata, die in Tableau Cloud veröffentlicht sind._

**Hinweis**: Wenn Sie in Ihrem Schema zusätzliche Filter verwenden, ist die Schemaplanung derzeit nur mittels Tableau Cloud verfügbar. Sie können das Schema manuell in Tableau Prep Builder oder über die Befehlszeilenschnittstelle ausführen. Diese Funktion ist nicht mit Tableau Server, Version 2022.1 und früher kompatibel.

Ab Version 2022.2.1 von Tableau Prep Builder wurden die Filteroptionen bei der Suche nach zu vereinigenden Dateien geändert. Sie können immer noch ein Verzeichnis und Unterverzeichnis angeben, in dem gesucht werden soll, aber jetzt können Sie mehrere Filter festlegen, um eine genauere Suche durchzuführen.

Diese Filteroptionen gelten für Text-, Microsoft Excel- und statistische Dateitypen. Sie können mehrere Filter auswählen. Jeder Filter wird separat angewendet, in der Reihenfolge, in der Sie die Filter auswählen, von oben nach unten. Filter können derzeit nicht verschoben werden, nachdem sie hinzugefügt wurden, aber Sie können Filter je nach Bedarf löschen und hinzufügen.

![Zusätzliche Filter in Tableau Prep.](/tableau/current/de-de/prep/de-de/Img/prep_wildcard_union_filters.png)

Sie können unter den folgenden Filtern wählen:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Filter</th><th>Beschreibung</th></tr><tr><td>Dateiname</td><td>Wählen Sie <span class="uicontrol">Stimmt überein</span> oder <span class="uicontrol">Stimmt nicht überein</span> für ein Dateinamenmuster aus. Zum Beispiel "Bestellungen*".</td></tr><tr><td>Dateigröße</td><td><p>Filtern Sie Dateien, indem Sie einen <span class="uicontrol">Größenbereich</span> oder <span class="uicontrol">Nach Größe sortiert</span> auswählen.</p><p><span class="uicontrol">Größenbereich</span>: Sie können aus den folgenden Optionen auswählen:</p><ul><li>Geben Sie einen Bereich von Werten an.</li><li>Wählen Sie einen Operator (<span class="uicontrol">Kleiner als</span>, <span class="uicontrol">Kleiner oder gleich</span>, <span class="uicontrol">Größer oder gleich</span> oder <span class="uicontrol">Größer als</span>) aus und wenden Sie ihn auf einen einzelnen Wert an.</li></ul><p><span class="uicontrol">Nach Größe sortiert</span>: Schließen Sie eine bestimmte Anzahl ("N") der größten oder kleinsten Dateien ein oder aus.</p></td></tr><tr><td>Erstellungsdatum</td><td><p>Filtern Sie Dateien, indem Sie einen <span class="uicontrol">Datumsbereich</span>, ein <span class="uicontrol">Relatives Datum</span> oder <span class="uicontrol">Nach Datum sortiert</span> auswählen.</p><p><span class="uicontrol">Datumsbereich</span>: Sie können aus den folgenden Optionen auswählen:</p><ul><li>Geben Sie einen zeitlichen Bereich (Datum und Uhrzeit) an.</li><li>Wählen Sie einen Operator aus (<span class="uicontrol">Vor dem</span>, <span class="uicontrol">Vor dem oder am</span>, <span class="uicontrol">Nach dem oder am</span> oder <span class="uicontrol">Nach dem</span>) und wenden Sie ihn auf einen einzelnen Wert an.</li></ul><p><span class="uicontrol">Relatives Datum</span>: Schließen Sie einen exakten Bereich von Jahren, Quartalen, Monaten, Wochen oder Tagen ein oder aus. Sie können auch einen Anker konfigurieren, der relativ zu einem bestimmten Datum liegt.</p><p class="note"><b>Hinweis:</b> Datumsperioden vom Typ "Letzte(s)" umfassen die komplette aktuelle Zeiteinheit, auch wenn einige Datumszeitpunkte noch nicht eingetreten sind. Wenn Sie beispielsweise den letzten Monat auswählen und das aktuelle Datum der 7.&nbsp;Januar ist, zeigt Tableau alle Daten vom 1. bis 31.&nbsp;Januar an.</p><p><span class="uicontrol">Nach Datum sortiert</span>: Schließen Sie die N neuesten oder ältesten Dateien ein oder aus.</p></td></tr><tr><td>Änderungsdatum</td><td><p>Filtern Sie Dateien, indem Sie einen <span class="uicontrol">Datumsbereich</span>, ein <span class="uicontrol">Relatives Datum</span> oder <span class="uicontrol">Nach Datum sortiert</span> auswählen.</p><p><span class="uicontrol">Datumsbereich</span>: Sie können aus den folgenden Optionen auswählen:</p><ul><li>Geben Sie einen zeitlichen Bereich (Datum und Uhrzeit) an.</li><li>Wählen Sie einen Operator aus (<span class="uicontrol">Vor dem</span>, <span class="uicontrol">Vor dem oder am</span>, <span class="uicontrol">Nach dem oder am</span> oder <span class="uicontrol">Nach dem</span>) und wenden Sie ihn auf einen einzelnen Wert an.</li></ul><p><span class="uicontrol">Relatives Datum</span>: Schließen Sie einen exakten Bereich von Jahren, Quartalen, Monaten, Wochen oder Tagen ein oder aus. Sie können auch einen Anker konfigurieren, der relativ zu einem bestimmten Datum liegt.</p><p class="note"><b>Hinweis:</b> Datumsperioden vom Typ "Letzte(s)" umfassen die komplette aktuelle Zeiteinheit, auch wenn einige Datumszeitpunkte noch nicht eingetreten sind. Wenn Sie beispielsweise den letzten Monat auswählen und das aktuelle Datum der 7.&nbsp;Januar ist, zeigt Tableau alle Daten vom 1. bis 31.&nbsp;Januar an.</p><p><span class="uicontrol">Nach Datum sortiert</span>: Schließen Sie die N neuesten oder ältesten Dateien ein oder aus.</p></td></tr></tbody></table>

**Hinweis**: Die folgenden Anweisungen variieren je nach Ihrer Tableau Prep Builder\-Version.

#### Erstellen einer Eingabevereinigung

_Gilt für Tableau Prep Builder ab Version 2022.2.1_

1. Klicken Sie auf die Schaltfläche Verbindung hinzufügen ![Eine Schaltfläche zum Hinzufügen einer Datenverbindung.](/tableau/current/de-de/prep/de-de/Img/prep_addconnection.png) und klicken Sie unter Verbinden auf Textdatei für CSV-Dateien, auf Microsoft Excel für Excel-Dateien oder auf Statistische Datei für statistische Dateien. Wählen Sie anschließend eine Datei zum Öffnen aus.
2. Wählen Sie im Bereich Eingabe die Registerkarte Tabellen aus und wählen Sie dann Mehrere Tabellen vereinigen aus.
    
    ![Eingabetabelle mit der als Quelle ausgewählten Option „Vereinigung mehrerer Tabellen“.](/tableau/current/de-de/prep/de-de/Img/prep_inputunion1.png)
3. Wählen Sie einen Ordner aus, in dem gesucht werden soll. Sie können auch alle Unterordner mit einbeziehen, die unter einem bestimmten Verzeichnis aufgelistet sind, um Ihre Suche auszuweiten.
4. Klicken Sie auf Dateifilter hinzufügen und wählen Sie aus den folgenden Optionen:
    
    - Dateiname: Geben Sie ein Namensmuster ein, nach dem gesucht werden soll.
    - Dateigröße: Lassen Sie nach einem Größenbereich suchen oder nach der Größe sortieren.
    - Erstellungsdatum: Suchen Sie nach einem Datumsbereich, einem relativen Datum oder nach dem Datum sortiert.
    - Änderungsdatum: Suchen Sie nach einem Datumsbereich, einem relativen Datum oder nach dem Datum sortiert.
5. Wenn Sie weitere Filter hinzufügen möchten, klicken Sie erneut auf Dateifilter hinzufügen.
    
    Die Filterergebnisse werden im Abschnitt Enthaltene Tabellen angezeigt.
    
    ![Eingabetabelle mit zwei eingebundenen Tabellen.](/tableau/current/de-de/prep/de-de/Img/prep_inputunion2.png)
6. Klicken Sie auf Übernehmen, um die Dateien zu vereinigen.

Wenn Sie dem Schema einen neuen Schritt hinzufügen, können Sie im Feld Dateipfade im Profilbereich alle Dateien anzeigen, die dem Datensatz hinzugefügt wurden. Dieses Feld wird automatisch hinzugefügt.

![Wenn Sie dem Schema einen neuen Schritt hinzufügen, können Sie im Feld „Dateipfade“ im Profilbereich alle Dateien anzeigen, die dem Datensatz hinzugefügt wurden.](/tableau/current/de-de/prep/de-de/Img/prep_inputunion3.png)

Erstellen einer Eingabevereinigung (Version 2022.1.1 und früher)

1. Klicken Sie auf die Schaltfläche Verbindung hinzufügen ![Eine Schaltfläche zum Hinzufügen einer Datenverbindung.](/tableau/current/de-de/prep/de-de/Img/prep_addconnection.png) und klicken Sie unter Verbinden auf Textdatei, wenn es sich um CSV-Dateien handelt, bzw. auf Microsoft Excel, wenn es sich um Excel-Dateien handelt. Wählen Sie dann eine Datei aus, die geöffnet werden soll.
2. Wählen Sie im Bereich Eingabe die Registerkarte Mehrere Dateien aus, und wählen Sie dann Platzhaltervereinigung aus.
    
    ![Eine Eingabevereinigung unter Verwendung eines übereinstimmenden Musters.](/tableau/current/de-de/prep/de-de/Img/prep_wildcard.png)
    
    Das folgende Beispiel zeigt eine Eingabevereinigung anhand eines Übereinstimmungsmusters. Das Pluszeichen auf dem Dateisymbol im Eingabeschritt "Orders\_Central" im Bereich Schema gibt an, dass dieser Schritt eine Eingabevereinigung beinhaltet. Die Dateien in der Vereinigung werden unter Enthaltene Dateien aufgelistet.
    
    ![Eine Eingabevereinigung unter Verwendung eines übereinstimmenden Musters.](/tableau/current/de-de/prep/de-de/Img/prep_wildcard_apply.png)
3. Verwenden Sie die Such-, Datei- und Übereinstimmungsmuster-Optionen, um die zu vereinigenden Dateien zu suchen.
4. Klicken Sie auf Übernehmen, um die Dateien zu vereinigen.

Wenn Sie dem Schema einen neuen Schritt hinzufügen, können Sie im Feld Dateipfade im Profilbereich alle Dateien anzeigen, die dem Datensatz hinzugefügt wurden. Dieses Feld wird automatisch hinzugefügt.

![Alle dem Datensatz im Feld „Dateipfade“ im Profilbereich hinzugefügten Dateien.](/tableau/current/de-de/prep/de-de/Img/prep_wildcard2.png)

### Vereinigen von Datenbanktabellen

_Wird in Tableau Prep Builder Version 2018.3.1 und höher unterstützt._

**Hinweis**: Die Benutzeroberfläche für Eingabevereinigungen für Datenbanktabellen wurde in Tableau Prep Builder Version 2022.2.1 aktualisiert. Je nach Ihrer Version werden Ihnen möglicherweise andere Optionen angezeigt.

1. Klicken Sie auf die Schaltfläche Verbindung hinzufügen ![Eine Schaltfläche zum Hinzufügen einer Datenverbindung.](/tableau/current/de-de/prep/de-de/Img/prep_addconnection.png) und stellen Sie unter Verbinden eine Verbindung zu einer Datenbank her, die Eingabevereinigungen unterstützt.
2. Ziehen Sie eine Tabelle in den Bereich Schema.
3. Wählen Sie im Bereich Eingabe die Registerkarte Tabellen aus und wählen Sie dann Mehrere Tabellen vereinigen aus.
    
    _In vorherigen Versionen wählen Sie die Registerkarte Mehrere Tabellen und dann Platzhaltervereinigung aus._
    
    ![Die Registerkarte „Tabellen“ im Eingabebereich in einem Tableau Prep-Schema.](/tableau/current/de-de/prep/de-de/Img/prep_databaseunion_2022.2.png)
4. Wählen Sie im Feld Tabellen die Option Einschließen oder Ausschließen aus der Dropdown-Liste aus und geben Sie dann ein Übereinstimmungsmuster ein, um die Tabellen zu finden, die vereinigt werden sollen.
    
    _In früheren Versionen verwenden Sie die Optionen "Suchen", Tabellen und Übereinstimmungsmuster aus._
    
    In die Vereinigung können nur Tabellen einbezogen werden, die im Bereich Verbindungen im Abschnitt Tabellen angezeigt werden. Die Eingabevereinigungssuche nach Tabellen erfolgt nicht übergreifend über Schemata oder Datenbankverbindungen.
5. Klicken Sie auf Übernehmen, um die Tabellendaten zu vereinigen.
    
    Wenn Sie dem Schema einen neuen Schritt hinzufügen, können Sie im Feld Tabellennamen im Profilbereich alle Tabellen anzeigen, die dem Datensatz hinzugefügt wurden. Dieses Feld wird automatisch hinzugefügt.
    
    ![Ein Tableau Prep-Schema, das das Feld „Tabellennamen“ zeigt, das nach der Vereinigung mehrerer Tabellen im Eingabeschritt hinzugefügt wurde.](/tableau/current/de-de/prep/de-de/Img/prep_database_tables_2022.2.png)

### Zusammenführen von Feldern nach einer Vereinigung

Nachdem Sie eine Vereinigung im Eingabeschritt erstellt haben, sollten Sie Felder zusammenführen. Dies können Sie mit Ausnahme der Ein- oder Ausgabeschritte in einem beliebigen nachfolgenden Schritt tun. Weitere Informationen finden Sie unter [Zusätzliche Optionen zum Zusammenführen von Feldern](https://help.tableau.com/current/prep/de-de/prep_combine.htm#merge_fields).

## Daten im Eingabeschritt verknüpfen

Wenn Sie in Tableau Prep Builder (Version 2019.3.1 und höher) und im Web eine Verbindung zu Datenbanken herstellen, die Tabellen mit Relationship-Daten einschließen, kann Tableau Prep jetzt erkennen und zeigen, welche Felder in einer Tabelle als eindeutige Kennung und welche als verwandtes Feld identifiziert wurden, ebenso können die verwandten Tabellennamen für diese Felder gezeigt werden.

Im Eingabebereich wird die neue Spalte Verknüpfte Schlüssel mit den folgenden Beziehungen angezeigt, sofern vorhanden:

- ![Ein Symbol in Form eines Hausschlüssels. ](/tableau/current/de-de/prep/de-de/Img/prep_pirmary_key_icon.png) Eindeutiger Bezeichner. Dieses Feld identifiziert die einzelnen Zeilen in der Tabelle eindeutig. In einer Tabelle können mehrere eindeutige Bezeichner vorhanden sein. Die Werte in den Feldern müssen eindeutig sein und dürfen nicht leer oder Null sein.
- ![Das Symbol für den zugehörigen Schlüssel.](/tableau/current/de-de/prep/de-de/Img/prep_related_key_icon.png) Verwandtes Feld. Dieses Feld setzt die Tabelle mit einer anderen Tabelle in der Datenbank in Beziehung. In einer Tabelle können mehrere zugehörige Felder vorhanden sein.
- ![Das Feld ist ein eindeutiger Bezeichner in dieser Tabelle und setzt außerdem die Tabelle mit einer anderen Tabelle in der Datenbank in Beziehung.](/tableau/current/de-de/prep/de-de/Img/prep_combo_key_icon.png) Sowohl eindeutiger Bezeichner als auch zugehöriges Feld. Das Feld ist ein eindeutiger Bezeichner in dieser Tabelle und setzt außerdem die Tabelle mit einer anderen Tabelle in der Datenbank in Beziehung.

![Beschreibungen verknüpfter Schlüssel in einer Beispieltabelle.](/tableau/current/de-de/prep/de-de/Img/prep_linked_keys1.png)

Sie können diese Beziehungen nutzen, um die entsprechenden Tabellen schnell zu finden und Ihrem Schema hinzuzufügen oder um Verknüpfungen im Eingabeschritt zu erstellen. Diese Funktion ist für alle unterstützten Datenbank-Connectors verfügbar, in denen Tabellenbeziehungen definiert sind.

1. Stellen Sie eine Verbindung zu einer Datenbank (z. B. Microsoft SQL Server) her, die Beziehungsdaten für Felder enthält, z. B. eindeutige Bezeichner oder zugehörige Felder (Fremdschlüssel).
2. Klicken Sie im Eingabebereich auf ein Feld, das als ![Das Symbol für den zugehörigen Schlüssel.](/tableau/current/de-de/prep/de-de/Img/prep_related_key_icon.png) zugehöriges Feld oder als ![Das Feld ist ein eindeutiger Bezeichner in dieser Tabelle und setzt außerdem die Tabelle mit einer anderen Tabelle in der Datenbank in Beziehung.](/tableau/current/de-de/prep/de-de/Img/prep_combo_key_icon.png) eindeutiger Bezeichner und zugehöriges Feld markiert ist.
    
    Es wird ein Dialogfeld mit einer Liste zugehöriger Tabellen geöffnet.
3. Zeigen Sie auf die Tabelle, die Sie hinzufügen oder verknüpfen möchten, und klicken Sie auf die Plus-Schaltfläche, um die Tabelle Ihrem Schema hinzuzufügen. Alternativ können Sie auf die Schaltfläche "Verknüpfen" klicken, um eine Verknüpfung mit der ausgewählten Tabelle zu erstellen.
    
    ![Das Menüelement, das die zugehörigen Tabellen zeigt.](/tableau/current/de-de/prep/de-de/Img/prep_linked_keys2.png)
    
    Wenn Sie eine Verknüpfung erstellen, verwendet Tableau Prep die definierte Feldbeziehung zum Verknüpfen der Tabellen. Darüber hinaus wird eine Vorschau der Join-Klauseln angezeigt, die zum Erstellen der Verknüpfung verwendet werden.
    
    ![Ein Beispiel für verknüpfte Schlüssel aus zwei Tabellen.](/tableau/current/de-de/prep/de-de/Img/prep_linked_keys3.png)
4. Alternativ können Sie zugehörige Tabellen aus dem Menü im Bereich Schema verknüpfen. Klicken Sie auf das Pluszeichen (![Eine Schaltfläche mit einem Pluszeichen.](/tableau/current/de-de/prep/de-de/Img/prep_addicon.png)), wählen Sie dann Verknüpfung hinzufügen aus, um eine Liste mit zugehörigen Tabellen anzuzeigen. Tableau Prep erstellt die Verknüpfung basierend auf den Feldern, aus denen die Beziehung zwischen den beiden Tabellen besteht.
    
    **Hinweis**: Wenn für die Tabelle keine Tabellenbeziehungen definiert sind, ist diese Option nicht verfügbar.
    
    ![Menüpunkt, der mit Beispieltabellen zeigt, wie man eine Verknüpfung hinzufügt.](/tableau/current/de-de/prep/de-de/Img/prep_linked_keys4.png)

Weitere Informationen zum Arbeiten mit Verknüpfungen finden Sie unter [Verknüpfen von Daten](https://help.tableau.com/current/prep/de-de/prep_combine.htm#Join).