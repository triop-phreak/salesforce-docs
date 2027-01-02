---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1da8b5c560c3cef55f21b4f9c2c7b304af80ea73366ccd7ccaced13d47805de2
title: Aktualisieren von Schemadaten mithilfe der inkrementellen Aktualisierung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_incremental_refresh.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e95ffcfb7f0c3061b13fd815ba3c438278aedba5c12fa6c009ab01c20a3472a
description: Refresh flow data using incremental refresh in Tableau Prep.
---
[Zum Hauptinhalt springen](#main-content)

# Aktualisieren von Schemadaten mithilfe der inkrementellen Aktualisierung

**Hinweis:** Ab Version 2020.4.1 können Sie Schemata jetzt in Tableau Server und Tableau Cloud erstellen und bearbeiten. Der Inhalt in diesem Thema gilt für alle Plattformen, sofern nicht ausdrücklich anders angegeben. Weitere Informationen zum Erstellen von Schemata im Web finden Sie unter [Tableau Prep im Web](https://help.tableau.com/current/server/de-de/prep_web_auth.htm) in der Tableau Server-Hilfe.

Ab Tableau Prep Builder\-Version 2020.2.1 und im Web können Sie Ihre Schema-Ein- und Ausgaben so konfigurieren, dass sie inkrementell aktualisiert werden. Dabei werden bei der Schema-Ausführung nur die neuen Zeilen abgerufen und verarbeitet. So sparen Sie Zeit und Ressourcen.

Wenn ein Schema z. B. Transaktionsdaten enthält, die täglich aktualisiert werden, können Sie die inkrementelle Aktualisierung einrichten, um nur die neuen Transaktionen täglich abzurufen und zu verarbeiten, und dann wöchentlich oder monatlich eine vollständige Aktualisierung ausführen, um alle Schemadaten zu aktualisieren.

## Anforderungen und Einschränkungen für inkrementelle Aktualisierungen

### Anforderungen

Tableau Prep benötigt für die Ausführung eines Schemas mit inkrementeller Aktualisierung folgende Informationen:

- Das Feld, das neue Zeilen in der Eingabetabelle erkennt.
- Das Feld, das für den Vergleich der zuletzt verarbeiteten Werte in der Schemaausgabe mit den Werten in der Eingabe verwendet wird, um die neuen Zeilen zu ermitteln. Weitere Informationen finden Sie unter [Inkrementelle Aktualisierung mit Anfügen](#refreshAppend).
- Die Angabe, wie die neuen Daten in Tabellen geschrieben werden sollen. Sie können entweder neue Daten zu vorhandenen Tabellen hinzufügen oder ab Tableau Prep Builder-Version 2020.3.1 und im Web Daten in vorhandenen Tabellen ersetzen.

### Einschränkungen

- Beim Ausführen einer inkrementellen Aktualisierung für Schemaeingaben mit dem Salesforce-Connector ist Tableau Prep der Version 2021.1.2 oder höher erforderlich.
- Die inkrementelle Aktualisierung wird derzeit nicht unterstützt, wenn Schemaausgaben nach Microsoft Excel, Amazon S3, CRM Analytics oder Databricks schreiben sollen.
- Ausgaben in CSV-Dateien unterstützen nur die Option „Tabelle erstellen“.
- Ausgaben in lokale oder veröffentlichte .hyper-Extrakte unterstützen nur die Option „An Tabelle anhängen“.

## Optionen zur Schemaaktualisierung

Mit Tableau Prep können Sie auswählen, wie Ihre Daten aktualisiert und Tabellen mit der Schemaausgabe aktualisiert werden. In der folgenden Tabelle werden die verschiedenen Optionen und ihre Vorteile beschrieben.

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Aktualisierungskombination</th><th>Verarbeitete Daten</th><th>Tabellenaktualisierung</th><th>Vorteile</th></tr><tr><td><span class="uicontrol">Vollständige Aktualisierung</span> + <span class="uicontrol">Tabelle erstellen</span></td><td>Alle</td><td>Erstellen Sie eine Tabelle oder überschreiben Sie eine vorhandene Tabelle mit dem vollständigen Datensatz.</td><td><p>Aktualisieren Sie alle Daten bei jeder Schema-Ausführung.</p></td></tr><tr><td><span class="uicontrol">Vollständige Aktualisierung</span> + <span class="uicontrol">An Tabelle anhängen</span></td><td>Alle</td><td>Fügen Sie neue Zeilen zu einer vorhandenen Tabelle hinzu.</td><td>Verfolgen Sie sowohl neue als auch vorhandene Daten bei jeder Schemaausführung nach. Die Option <span class="uicontrol">An Tabelle anhängen</span> ist für Ausgabedateien vom Typ CSV nicht verfügbar.</td></tr><tr><td><span class="uicontrol">Vollständige Aktualisierung</span> + <span class="uicontrol">Ersetzen von Daten</span></td><td>Alle</td><td>Ersetzen Sie Zeilen in der vorhandenen Tabelle.</td><td>Verwalten Sie die vorhandene Tabellenschemastruktur, ersetzen Sie jedoch alle Daten bei jeder Schema-Ausführung.</td></tr><tr><td><span class="uicontrol">Inkrementelle Aktualisierung</span> + <span class="uicontrol">Tabelle erstellen</span></td><td>Nur neue Zeilen</td><td>Erstellen Sie eine Tabelle oder überschreiben Sie die vorhandene Tabelle nur mit den neuen Zeilen.</td><td>Erstellen Sie eine neue Tabelle, die nur die neuen Zeilen als vollständigen Datensatz enthält.<p>Wenn die Ausgabedatenquelle nicht vorhanden ist oder wenn beim Ausführen des Schemas keine Verbindung zu ihr hergestellt werden kann, schlägt das Schema fehl. Um die Ausgabe zu erstellen, ist eine vollständige Aktualisierung erforderlich, bevor sie inkrementell verwendet werden kann.</p></td></tr><tr><td><span class="uicontrol">Inkrementelle Aktualisierung</span> + <span class="uicontrol">An Tabelle anhängen</span></td><td>Nur neue Zeilen</td><td>Fügen Sie neue Zeilen zu einer vorhandenen Tabelle hinzu.</td><td><p>Fügen Sie nur die neuen Zeilen zur vorhandenen Tabelle hinzu. Die Option <span class="uicontrol">An Tabelle anhängen</span> ist für Ausgabedateien vom Typ CSV nicht verfügbar. Siehe <a href="#refreshAppend" class="xref">Inkrementelle Aktualisierung mit Anfügen</a>.</p></td></tr><tr><td><span class="uicontrol">Inkrementelle Aktualisierung</span> + <span class="uicontrol">Ersetzen von Daten</span></td><td>Nur neue Zeilen</td><td>Ersetzen Sie alle Zeilen in der vorhandenen Tabelle nur mit den neuen Zeilen.</td><td>Behalten Sie Ihre vorhandene Tabellenschemastruktur bei, ersetzen Sie jedoch alle Daten nur mit den neuen Zeilen, sodass dies ihr vollständiger Datensatz wird.</td></tr></tbody></table>

## Konfigurieren der inkrementellen Aktualisierung

Wenn Sie das Schema für die Verwendung der inkrementellen Aktualisierung konfigurieren, ist es erforderlich, Einstellungen für die Eingabeschritte und auch die Ausgabeschritte anzugeben, bei denen diese Option zum Einsatz kommen soll. Geben Sie für den Eingabeschritt an, wie Tableau Prep Ihre neuen Zeilen finden kann. Geben Sie für den Ausgabeschritt an, wie die neuen Zeilen in die Tabelle geschrieben werden. Beim Ausführen des Schemas können Sie dann zwischen der vollständigen oder der inkrementellen Aktualisierung auswählen.

> [!TIP]
> 
> **Tipp**: Nachdem Sie die Eingabe- und Ausgabeschritte für die inkrementelle Aktualisierung konfiguriert haben, können Sie Ihre Konfigurationen beibehalten und wiederverwenden. Kopieren Sie die Schritte, um sie an anderer Stelle in Ihrem aktuellen Schema oder in Tableau Prep Builder zu verwenden, oder verwenden Sie Schritte als Schema speichern, um die ausgewählten Schritte in einer lokalen Datei oder auf dem Server zu speichern und die Schritte in anderen Schemata wiederzuverwenden. Weitere Informationen zum Kopieren, Einfügen und Wiederverwenden von Schritten finden Sie unter [Kopieren von Schritten, Aktionen und Feldern](https://help.tableau.com/current/prep/de-de/prep_copy_reuse_steps.htm).

1. Wählen Sie im Schemabereich den Eingabeschritt aus, den Sie für die inkrementelle Aktualisierung konfigurieren möchten.
2. Legen Sie im Eingabebereich auf der Registerkarte Einstellungen im Bereich Inkrementelle Aktualisierung (Inkrementelle Aktualisierung einrichten in Vorversionen) die folgenden Optionen fest:
    
    - Wählen Sie Inkrementelle Aktualisierung aktivieren (Aktivieren in Vorversionen).
    - Eingabefeld (Neue Zeilen mithilfe des Felds identifizieren in Vorversionen): Wählen Sie das Feld aus, das Sie in den Eingabedaten aktualisieren möchten. Für dieses Feld muss der Datentyp Zahl (ganz), Datum oder Datum und Uhrzeit festgelegt sein. Derzeit können Sie nur ein einzelnes Feld auswählen.
        
        **Hinweis**: Sie können dieses Feld später im Schema entfernen oder umbenennen, solange das Feld, das Sie im Ausgabefeld (Feldname in Ausgabe in Vorversionen) angeben, für den Vergleich dieses Felds mit der neuesten Ausgabe genutzt werden kann, um neue Zeilen zu finden.
    - Ausgabe: Wählen Sie die Ausgabe aus, die sich auf Ihre Eingabe bezieht und das Feld enthält, das für den Vergleich von Zeilen verwendet wird.
    - Ausgabefeld (Feldname in Ausgabe in Vorversionen): Wählen Sie das Feld aus, das verwendet werden soll, um die zuletzt verarbeiteten Werte in der Schema-Ausgabe mit den Werten in der Eingabe zu vergleichen, um neue Zeilen zu finden. Dieses Feld muss vom selben Datentyp wie das Feld sein, das Sie in dem Eingabefeld (in früheren Versionen: Neue Zeilen anhand von Feld identifizieren) angegeben haben.
        
        ![Geben Sie die Schritteinstellungen mit hervorgehobenem Abschnitt „Inkrementelle Aktualisierung“ ein. ](/tableau/current/de-de/prep/de-de/Img/prep_incremental_input.png)
    
    ### Inkrementelle Aktualisierung mit Anfügen
    
    Eine inkrementelle Aktualisierung sucht zunächst nach dem vorhandenen Maximalwert des inkrementellen Felds in der Ausgabe. Anschließend werden die Zeilen aus der Eingabe gefiltert, damit nur Zeilen hinzugefügt werden, die einen größeren Wert im inkrementellen Feld haben. Beispiel:
    
    Vorhandene Tabelle:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col style="width: 297px;"><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID&nbsp;5</td><td>Zeile&nbsp;5</td></tr></tbody></table>
    
    Anfügen neuer Zeilen an die Tabelle basierend auf Spalte 1:
    
    <table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td>Col1</td><td>Col2</td></tr><tr><td>ID&nbsp;1</td><td>NewRow1</td></tr><tr><td>ID&nbsp;6</td><td>NewRow6</td></tr></tbody></table>
    
    - NewRow1 wird nicht hinzugefügt.
    - NewRow6 wird hinzugefügt.

## Konfigurieren von Schreiboptionen

Um die inkrementelle Aktualisierung abzuschließen, legen Sie die Schreiboptionen für die Ausgabe fest. Damit geben Sie an, wie die neuen Zeilen in Tabellen geschrieben werden. Für alle Ausgaben, die sich auf den konfigurierten Eingabeschritt beziehen, ist eine Standardschreiboption ausgewählt. Sie können das jedoch in eine unterstützte Option ändern.

Sie können Ihre Zeilen in einer Datei (nur Tableau Prep Builder), einer veröffentlichten Datenquelle oder einer Datenbank ausgeben. Einige Datenbanken weisen Dateneinschränkungen oder -anforderungen auf. Weitere Informationen über Datenbankeinschränkungen und -anforderungen finden Sie unter [Speichern von Schema-Ausgabedaten in externen Datenbanken](https://help.tableau.com/current/prep/de-de/prep_save_share.htm#save-flow-output-data--to-external-databases).

Standardmäßig ist für Ausgaben in lokalen oder veröffentlichten .hyper-Extrakten die Option An Tabelle anhängen festgelegt. Ausgaben für den Dateityp CSV werden auf Tabelle erstellen festgelegt.

1. Wählen Sie im Schemabereich den Ausgabeschritt aus, den Sie für die inkrementelle Aktualisierung konfigurieren möchten.
2. Zeigen Sie im Ausgabebereich im Abschnitt Schreiboptionen die Standardschreiboption an und nehmen Sie bei Bedarf Änderungen vor.
    
    - Tabelle erstellen: Über diese Option erstellen Sie eine neue Tabelle oder ersetzen die vorhandene Tabelle durch die neue Ausgabe.
    - An Tabelle anhängen: Mit dieser Option werden die neuen Daten zu der vorhandenen Tabelle hinzugefügt. Wenn die Tabelle noch nicht vorhanden ist, wird bei der ersten Schemaausführung eine neue Tabelle erstellt, und in nachfolgenden Durchläufen werden neue Zeilen zu dieser Tabelle hinzugefügt. Nicht verfügbar für CSV-Ausgabetypen. Weitere Informationen zu unterstützten Aktualisierungskombinationen finden Sie unter [Optionen zur Schemaaktualisierung](#refresh-options).
    - Daten ersetzen (Tableau Prep Builder-Version 2020.3.1 und höher und im Web): Diese Option ist verfügbar, wenn Sie die Ausgabe in eine vorhandene Tabelle in einer Datenbank zurückschreiben möchten. Sie ersetzt die Daten in der Datenbanktabelle durch die Schemadaten, behält jedoch die Tabellenschemastruktur bei.
    
    ![Speichern Sie die Ausgabe im Menü mit der ausgewählten Option „An Tabelle anhängen“. ](/tableau/current/de-de/prep/de-de/Img/prep_incremental_output4.png)

## Ausführen des Schemas

Sie können einzelne Schemata mithilfe der inkrementellen Aktualisierung in Tableau Prep Builder, im Web oder über die Befehlszeile ausführen. Informationen zum Ausführen von Schemata über die Befehlszeile finden Sie unter [Ausführen des Schemas mit aktivierter inkrementeller Aktualisierung](https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm#incremental-refresh).

Wenn Sie Datenmanagement haben und Tableau Prep Conductor aktiviert ist, können Sie Ihr Schema mithilfe einer inkrementellen Aktualisierung über einen Zeitplan in Tableau Server oder Tableau Cloud ausführen.

**Hinweis**: Schreiboptionen werden in früheren Versionen in Tableau Prep Builder festgelegt und können nicht geändert werden, wenn Sie ein Schema in Tableau Server oder Tableau Cloud ausführen. Ab Tableau Server\- und Tableau Cloud\-Version 2020.4 können Sie das Schema direkt im Web bearbeiten. Weitere Informationen zum Nutzen von Tableau Prep im Web finden Sie unter [Tableau Prep im Web](https://help.tableau.com/current/server/de-de/prep_web_auth.htm) in der Tableau Server-Hilfe.

Bevor Sie Ihr Schema mittels inkrementeller Aktualisierung ausführen können, müssen Sie zunächst eine vollständige Aktualisierung durchführen, um die Ausgabedatenquelle an Ihrem Ausgabespeicherort zu erstellen. Nachfolgende Schemaausführungen verwenden den inkrementellen Aktualisierungsprozess und rufen nur die neuen Zeilen ab und verarbeiten sie – es sei denn, die Konfigurationsdaten für die inkrementelle Aktualisierung fehlen oder die bestehende Ausgabe wird entfernt.

Um eine vollständige Aktualisierung auszuführen, wählen Sie „Vollständige Aktualisierung“ aus der Dropdown-Schaltfläche im oberen Menü oder im Ausgabebereich aus oder klicken Sie im Schema auf Schema ausführen.

- Um das Schema in Tableau Prep mit inkrementeller Aktualisierung auszuführen, wählen Sie Inkrementelle Aktualisierung von einem der folgenden Speicherorte aus:
    - Klicken Sie im oberen Menü auf die Dropdown-Option für die Schaltfläche Ausführen.
        
        ![Ein Fenster, in dem Sie zwischen einer vollständigen oder inkrementellen Aktualisierung wählen können, wobei die inkrementelle Aktualisierung hervorgehoben ist.](/tableau/current/de-de/prep/de-de/Img/prep_incremental_run_menu.png)
    - Klicken Sie im Ausgabebereich auf die Dropdown-Option für die Schaltfläche Schema ausführen.
        
        ![Ein Dialogfeld mit den Optionen „Vollständige Aktualisierung“ und „Inkrementelle Aktualisierung“ zum Ausführen eines Datenflusses.](/tableau/current/de-de/prep/de-de/Img/prep_incremental_run_button.png)
    - Klicken Sie im Schemabereich neben dem Ausgabeschritt auf die Dropdown-Option für die Schaltfläche „Ausführen“.
        
        ![Ein Dialogfeld mit Optionen zum Erstellen einer Tabelle mithilfe der vollständigen oder inkrementellen Aktualisierung.](/tableau/current/de-de/prep/de-de/Img/prep_incremental_run_menu_flow.png)
    
    Wenn eine Eingabe für die Verwendung der inkrementellen Aktualisierung konfiguriert und mehreren Ausgaben zugeordnet ist, müssen diese Ausgaben gemeinsam ausgeführt werden und denselben Aktualisierungstyp verwenden. Wenn Sie eine Aktualisierung in Tableau Prep ausführen, werden Sie in einem Dialogfeld darüber informiert, dass beide Ausgaben gemeinsam ausgeführt werden müssen.
    
    ![Dialogfeld „Schema ausführen (inkrementelle Aktualisierung)“ mit einer Tabelle, die Ausgabe- und Aktualisierungstyp sowie die Schaltfläche „Schema ausführen“ enthält.](/tableau/current/de-de/prep/de-de/Img/prep_incremental_warning1.png)