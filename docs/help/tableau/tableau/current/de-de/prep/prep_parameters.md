---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 76b7bfaec0289c2c90ff2aaf69163ab912e410564748f0bd55ed28e8e8aed1fb
title: Erstellen und Verwenden von Parametern in Schemata
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/prep/prep_parameters.md
canonical_url: https://help.tableau.com/current/prep/de-de/prep_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5e2f2e3d6e68ba86d9feea664c4d9e48b654d7a7703ea0066c8d48d711200ff8
description: Create and use parameters in Tableau Prep flows.
products:
  - Tableau Prep
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen und Verwenden von Parametern in Schemata

_Wird in Tableau Prep Builder ab der Version 2021.4.1 sowie im Web in Tableau Server und Tableau Cloud ab der Version 2021.4.0 unterstützt._

**Hinweis**: Der Inhalt dieses Themas gilt für das Erstellen von Schemata in Tableau Prep Builder und im Internet, sofern nicht ausdrücklich anders angegeben. Weitere Informationen zum Erstellen von Schemata im Internet finden Sie unter "Tableau Prep im Internet" in der [Tableau Server](https://help.tableau.com/current/server/de-de/prep_web_auth.htm)\- und [Tableau Cloud](https://help.tableau.com/current/online/de-de/prep_web_auth.htm)\-Hilfe.

Wenn Sie Schemata mit unterschiedlichen Daten und der gleichen Struktur häufig wiederverwenden, können Sie Benutzerparameter erstellen und auf Ihre Schemata anwenden, um einen einfachen Wechsel zwischen Szenarien zu ermöglichen. Ein Parameter ist ein globaler Platzhalterwert, z. B. eine Zahl, eine Zeichenfolge oder ein boolescher Wert, der einen konstanten Wert in einer Berechnung, einem Schema ersetzen kann.

Anstatt mehrere Schemata zu erstellen und zu verwalten, können Sie jetzt ein Schema erstellen und Parameter verwenden, um das Schema mit unterschiedlichen Datensätzen auszuführen. So können Sie beispielsweise einen Parameter für verschiedene Verkaufsregionen erstellen und dann einen Parameterwert auf den Eingabedateipfad anwenden, um das Schema nur mit den Daten dieser Region auszuführen.

![Tableau Prep Builder mit geöffnetem Dialogfeld „Parameter erstellen“. Es wird ein Parameter namens „Regionen“ erstellt.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_add.png)

Ab Tableau Prep Builder und Tableau Cloud Version 2023.2 können Sie auch Systemparameter zum Ausgabenamen der Datei oder der veröffentlichten Datenquelle hinzufügen, um bei jeder Ausführung des Schemas automatisch einen Zeitstempel zu erstellen.

![Sie können Systemparameter zum Ausgabenamen der Datei oder der veröffentlichten Datenquelle hinzufügen, um bei jeder Ausführung des Schemas automatisch einen Zeitstempel zu erstellen.](/tableau/current/de-de/prep/de-de/Img/prep_system_parameters.png)

## Wo kann ich Parameter anwenden?

Benutzerparameter können je nach Schritttyp auf Dateinamen, Pfade, Tabellennamen, Filterausdrücke und berechnete Felder angewendet werden. Ab Version 2022.1.1 können Sie beim Ausführen von Schemata mithilfe der REST-API sogar Parameterüberschreibungswerte einbeziehen. Weitere Informationen finden Sie in der Tableau-Hilfe zur REST-API unter [Schemamethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_flow.htm).

Sie können Systemparameter (Version 2023.2 und höher) auf Ausgabenamen für die Ausgabetypen "Datei" und "veröffentlichte Datenquellen" anwenden.

In der folgenden Tabelle sind die Stellen aufgeführt, an denen Sie für den jeweiligen Schritttyp Parameter anwenden können.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Typ von Schritt</th><th>Stelle des Parameters</th></tr><tr><td>Eingabe</td><td><p>Benutzerparameter:</p><ul><li>Mit Datei verbinden: Parameter im Dateinamen oder Dateipfad verwenden</li><li>Mit Datenbank verbinden: Parameter für den Tabellennamen und in benutzerdefinierter SQL verwenden</li><li>Ausdruckseditor: Filter</li></ul></td></tr><tr><td>Ausgabe</td><td><p>Benutzer- oder Systemparameter:</p><ul><li>Ausgabe an Datei: Wenden Sie Benutzerparameter auf den Dateinamen oder Dateipfad und ab Version&nbsp;2022.1.1 auf den Namen des Microsoft Excel-Arbeitsblattes an. Wenden Sie Systemparameter auf den Dateinamen an.</li><li>Ausgabe an Server: Wenden Sie Benutzer- oder Systemparameter auf den veröffentlichten Datenquellennamen an.</li><li>Ausgabe an Datenbank: Wenden Sie Benutzerparameter auf den Tabellennamen und ab Version&nbsp;2022.1.1 auf SQL-Skripts an, die Sie vor oder nach dem Schreiben der Schemaausgabe in eine Datenbank ausführen.</li></ul></td></tr><tr><td>Aufbereiten, Neue Zeilen, Pivot, Verknüpfen, Vereinigen</td><td><p>Benutzerparameter:</p><ul><li>Ausdruckseditor: Filter und berechnete Feldwerte</li></ul></td></tr><tr><td>Aggregieren</td><td><p>Benutzerparameter:</p><ul><li>Ausdruckseditor: Filter</li></ul></td></tr><tr><td>Skript</td><td><p>Benutzerparameter:</p><ul><li>Ausdruckseditor: Filter und berechnete Feldwerte</li></ul></td></tr><tr><td>Vorhersage</td><td><p>Benutzerparameter:</p><ul><li>Ausdruckseditor: Filter und berechnete Feldwerte</li></ul></td></tr></tbody></table>

## Erstellen von Benutzerparametern

Benutzerparameter sind spezifisch für das Schema, in dem sie verwendet werden. Erstellen Sie Parameter aus dem oberen Menü und definieren Sie dann die Werte, die für sie gelten. Sie können auch Parameter definieren, die alle Werte akzeptieren, was bedeutet, dass Schemabenutzer beim Ausführen des Schemas jeden beliebigen Wert eingeben können.

Sie können Schemaparameterwerte als erforderlich oder als optional festlegen. Beim Ausführen des Schemas werden Benutzer aufgefordert, die Parameterwerte einzugeben. Erforderliche Parameterwerte müssen eingegeben werden, bevor der Benutzer das Schema ausführen kann. Optionale Parameterwerte können eingegeben werden oder Sie können den aktuellen (standardmäßigen) Wert übernehmen. Die Parameterwerte werden dann an allen Stellen in der Schemaausführung angewendet, an denen dieser Parameter verwendet wird.

**Hinweis**: Um Schemata, die Parameter enthalten, in Tableau Server oder Tableau Cloud auszuführen oder einzuplanen, muss Ihr Administrator die Schemaparameter\-Einstellungen auf Ihrem Server aktivieren. Weitere Informationen finden Sie unter **Erstellen von und Interagieren mit Schemata im Internet** in der [Tableau Server](https://help.tableau.com/current/server/de-de/web_author_flows.htm#flow-parameters)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/web_author_flows.htm#flow-parameters)\-Hilfe.

1. Klicken Sie im oberen Menü auf das Parameter\-Symbol ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png), und klicken Sie dann auf Parameter erstellen.
    
    ![Das Dialogfeld „Parameter erstellen“ mit der Beschreibung „Definieren Sie Variablen, die Benutzer beim Ausführen von Schemata in Tableau Prep Builder oder im Web angeben können.“ Die Schaltfläche „Parameter erstellen“ ist ausgewählt.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_create.png)
2. Geben Sie im Dialogfeld Parameter erstellen einen Namen und eine Beschreibung (optional) ein. Der Parametername muss eindeutig sein. Dies ist der Wert, der in der Benutzeroberfläche angezeigt wird, wenn Sie einen Parameter hinzufügen.
    
    Wenn Sie eine Beschreibung hinzufügen, werden diese Informationen in der Parameterliste angezeigt, wenn der Benutzer den Mauszeiger darüber hält (ab Version 2022.1.1), und dort, wo Parameter verwendet werden.
    
    ![Das Dialogfeld „Parameter erstellen“ ist geöffnet und ein Parameter namens „Regionen“ wird erstellt. Die Beschreibung lautet „Verkaufsregionen“, der Datentyp ist „String“ und der aktuelle Wert ist „Süd“. Die zulässigen Werte sind auf „Liste“ eingestellt. Das Kontrollkästchen „Auswahl zur Laufzeit erforderlich“ ist aktiviert. ](/tableau/current/de-de/prep/de-de/Img/prep_parameters_create2.png)
3. Wählen Sie einen der folgenden Datentypen aus: Parameterwerte müssen mit dem von Ihnen ausgewählten Datentyp übereinstimmen.
    - Zahl (ganz oder dezimal)
    - Zeichenfolge
    - Boolesch
4. Geben Sie die Zulässigen Werte an. Dies sind die Werte, die Benutzer in den Parameter eingeben können.
    - Alle: Diese Option erlaubt es Benutzern, einen beliebigen Wert für den Parameter einzugeben, sogar wenn das Schema ausgeführt wird.
        
        **Hinweis**: Die Verwendung dieser Option für Parameter, die in Eingabe- und Ausgabeschritten verwendet werden können, kann ein Sicherheitsrisiko darstellen. So können zum Beispiel benutzerdefinierte SQL-Abfragen, die die Eingabe beliebiger Werte zulassen, die Gefahr von SQL-Injection-Angriffen auf Ihre Daten mit sich bringen.
    - Liste: Geben Sie eine Liste mit Werten ein, aus denen Benutzer beim Anwenden des Parameters wählen können. Um mehrere Werte einzugeben, drücken Sie nach jedem Eintrag die **Eingabetaste**.
5. (Optional) Wählen Sie Auswahl zur Laufzeit erforderlich aus (bzw. in früheren Versionen Zur Eingabe des Werts zur Laufzeit auffordern). Dies macht den Parameter erforderlich. Der Benutzer muss beim Ausführen oder Planen des Schemas einen Wert eingeben.
6. Geben Sie einen Aktuellen Wert ein. Dies ist ein erforderlicher Wert und dient als Standardwert für den Parameter.
    - Alle: Geben Sie einen Wert ein.
    - Liste: Tableau verwendet den ersten Wert aus Ihrer Liste. Verwenden Sie die Dropdown-Option, um diesen zu ändern.
    - Boolesch: Wählen Sie Wahr oder Falsch aus.
7. Klicken Sie auf OK, um den Parameter zu speichern.

### Ändern des Standardwerts von Benutzerparametern

Wenn Sie einen Benutzerparameter erstellen, müssen Sie einen aktuellen (standardmäßigen) Wert angeben. Wenn ein Parameter in einem Schema enthalten ist, wird dieser Wert für Folgendes verwendet:

- Zum Ausführen benutzerdefinierter SQL-Abfragen, die in einem Eingabeschritt definiert sind.
- Zum Auffüllen optionaler Parameter, die zur Laufzeit nicht angegeben werden.
- Zum Ersetzen des Parameters als statischen Wert in gespeicherten Schritten (ab Version 2022.1.1).
- Zum Ersetzen des Parameters als statischen Wert in Dateipfaden, wenn Schemata mit gepackten Datensätzen veröffentlicht werden.

Sie können den Wert jederzeit ändern. Sie können den Parameter mithilfe des oberen Menüs bearbeiten oder die Schaltfläche Festlegen in der Parameterliste verwenden. Innerhalb des Schemas können Sie die Schaltfläche Festlegen an sämtlichen Stellen verwenden, an denen der Parameter angewendet wird. Wenn Sie dies tun, wird der aktuelle (standardmäßige) Wert des Parameters an sämtlichen Stellen zurückgesetzt, an denen dieser Parameter verwendet wird – sogar in benutzerdefinierten SQL-Abfragen.

#### Bearbeiten von Benutzerparametern

1. Klicken Sie im oberen Menü auf das Symbol Parameter ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png).
2. Klicken Sie auf Parameter bearbeiten.
3. Nehmen Sie im Dialogfeld Parameter bearbeiten die gewünschten Änderungen vor und klicken Sie dann auf OK.
    
    ![Das Dialogfeld „Parameter bearbeiten“ ist geöffnet und ein Parameter namens „Regionen“ wird bearbeitet. Die Beschreibung lautet „Verkaufsregionen“, der Datentyp ist „String“ und der aktuelle Wert ist „Zentral“. Die zulässigen Werte sind auf „Liste“ eingestellt. Das Kontrollkästchen „Auswahl zur Laufzeit erforderlich“ ist aktiviert.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_edit2.jpg)

#### Zurücksetzen von Standardwerten von Benutzerparametern

Mithilfe der Schaltfläche Festlegen können Sie den Standardwert eines Parameters schnell zurücksetzen. Die Schaltfläche zeigt Ihnen einen Zähler an, der die Anzahl der Stellen in dem Schema angibt, an denen der Parameter verwendet wird.

Um die Schritte in dem Schema zu markieren, in denen der Parameter verwendet wird, klicken Sie im Parameterdialogfeld auf Im Schema anzeigen. Wenn der Parameter nur an einer Stelle verwendet wird, gelangen Sie mit geöffnetem Profilbereich direkt zu diesem Schritt.

1. Führen Sie einen der folgenden Schritte aus:
    - Wählen Sie im oberen Menü das Symbol Parameter ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png) aus. Verwenden Sie diese Option, um Parameterwerte zurückzusetzen, die an beliebiger Stelle in dem Schema oder in Filtern und berechneten Feldern verwendet werden.
        
        ![Das Dialogfeld „Parameter“ ist geöffnet und die Beschreibung von „String Any“ lautet „CoffeeChain“. Die Option „Im Schema anzeigen“ zeigt, dass es in 4 Schemata vorhanden ist. Die Beschreibung der „Stringliste“ lautet „Norden“ und die Option „Im Schema anzeigen“ zeigt, dass sie in 5 Schemata vorhanden ist.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_edit3.jpg)
    - Wählen Sie den Parameter an der Stelle aus, an der er im Schema angewendet wird. Sie können diese Option für Parameter verwenden, die in Dateinamen, Dateipfaden, Tabellennamen, benutzerdefiniertem SQL sowie Pre- und Post-SQL-Skripten verwendet werden.
        
        ![Ein Dialogfeld, bei dem die Region auf „Zentral“ eingestellt ist.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_set2.png)
2. Wählen Sie den Parameterwert aus oder geben Sie ihn ein.
3. Wählen Sie Festlegen aus, um die Änderung zu übernehmen.

## Anwenden von Parametern auf Ihr Schema

Nach dem Erstellen von Benutzerparametern können Sie diese je nach Schritttyp an verschiedenen Stellen in Ihrem Schema anwenden. Wenn das Schema ausgeführt wird, werden die Parameterwerte auf diese Schemaausführung angewendet, um die Ausgabe für das spezifische Datenszenario zu erzeugen.

Systemparameter (Version 2023.2 und höher) werden automatisch generiert, wenn Sie das Schema ausführen. Wenden Sie sie einfach auf den Namen Ihres Ausgabeschritts an. Daraufhin wird jedes Mal, wenn das Schema ausgeführt wird, der Parameter dynamisch mit dem Startdatum oder der Startzeit der Schemaausführung aktualisiert.

### Anwenden von Parametern auf Eingabeschritte

In einem Eingabeschritt können Sie Benutzerparameter verwenden, um einen Dateinamen, Abschnitte eines Dateipfads oder den Namen einer Datenbanktabelle zu ersetzen bzw. bei Verwendung von benutzerdefiniertem SQL.

#### Dateiname oder Dateipfad

_Beim Erstellen oder Bearbeiten von Schemata im Internet ist diese Option nicht verfügbar._

Sie können Benutzerparameter in Ihren Dateipfad einfügen – mit einigen Ausnahmen. Ab Version 2022.1.1 können Sie auch eine Vorschau der Parameterwerte anzeigen.

**Ausnahmen**

- Seit Version 2022.1.1 können Sie Schemas, die Parameter im Eingabedateipfad enthalten, im Web planen und ausführen. Wenn Sie eine frühere Version verwenden, führen Sie Schemata in Tableau Prep Builder oder über die Befehlszeile aus.
- Wenn Sie beim Veröffentlichen von Schemata im Web Parameter in den Dateipfad einfügen, ist eine direkte Dateiverbindung erforderlich. Andernfalls wird der Parameter mithilfe von Aktueller Wert in einen statischen Wert umgewandelt.
    
    **Hinweis**: Direkte Dateiverbindungen erfordern, dass die Dateispeicherorte in der Zulassungsliste Ihres Unternehmens aufgeführt sind. Weitere Informationen finden Sie unter [Liste der sicheren Eingabe- und Ausgabespeicherorte](https://help.tableau.com/current/server/de-de/prep_conductor_configure_network_shares.htm) in der Tableau Server-Hilfe.

**Anwenden eines Benutzerparameters auf einen Dateinamen oder Pfad**

1. Platzieren Sie auf der Registerkarte Einstellungen den Cursor an die Stelle im Dateipfad, an der Sie den Parameter hinzufügen möchten.
2. Wählen Sie das Parametersymbol ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png) und dann Ihren Parameter aus.
    
    ![Die Registerkarte „Einstellungen“ wird ausgewählt und das Symbol „Parameter“ wird ausgewählt. Die aufgeführten Optionen sind „Regionen“ und „Verkaufsjahr“.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_file2.png)
3. Zeigen Sie eine Vorschau des Parameterwerts an. Der aktuelle (standardmäßige) Wert wird in der Vorschau angezeigt. Beim Ausführen des Schemas werden Sie aufgefordert, den Parameterwert auszuwählen oder einzugeben.
    
    ![Die Registerkarte „Einstellungen“ wird ausgewählt und die Verbindungsdetails, einschließlich des Dateispeicherorts, werden angezeigt.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_file_preview.jpg)

#### Datenbanktabelle

Bei Verwendung von Benutzerparametern in Tabellennamen muss der gesamte Tabellenname der Parameter sein. Die Verwendung von Parametern für Teile eines Tabellennamens wird derzeit nicht unterstützt.

**Hinweis**: Die Verwendung eines Parameters für einen Tabellennamen in einer Google BigQuery-Eingangsverbindung wird noch nicht unterstützt.

1. Klicken Sie auf der Registerkarte Einstellungen im Feld Tabelle auf das Dropdown-Menü.
2. Wählen Sie Parameter verwenden aus, und wählen Sie dann den Parameter aus der Liste aus.
    
    ![Im Tabellenfeld sind mögliche Rückgaben aufgeführt.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_table.png)

#### Benutzerdefinierte SQL

1. Klicken Sie im Bereich Verbindungen auf Benutzerdefiniertes SQL.
2. Geben Sie die Abfrage in das Textfeld auf der Registerkarte Benutzerdefiniertes SQL ein bzw. fügen Sie diese dort ein.
3. Wählen Sie das Parametersymbol ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png) und dann Ihren Parameter aus.
    
    ![Die Registerkarte „Benutzerdefiniertes SQL“ ist ausgewählt und zeigt einen SQL-Abfrage-Editor mit der Abfrage „SELECT \* FROM \[dbo\]. \[Bestellungen\] WHERE \[Bestellungen\].“ ](Img/prep_parameters_CustomSQL.png)
4. Wählen Sie Ausführen aus, um Ihre Abfrage auszuführen. Erst bei Ausführung des Schemas werden Sie zur Eingabe eines Parameterwerts aufgefordert. Zunächst wird die Abfrage stattdessen mit dem aktuellen Wert des Parameters ausgeführt.
    
    **Hinweis**: Wenn der Parameter irgendwo in dem Schema verwendet wird und der aktuelle Wert zurückgesetzt wird, kann sich diese Änderung auf Ihre Abfrage auswirken.

### Anwenden von Benutzerparametern auf Ausgabeschritte

In einem Ausgabeschritt können Sie Benutzerparameter an den folgenden Stellen verwenden:

- Im Dateinamen
- In Abschnitten von Dateipfaden
- Im Namen einer veröffentlichten Datenquelle
- In Namen von Datenbanktabellen
- In Namen von Microsoft Excel-Arbeitsblättern (ab Version 2022.1.1)
- In benutzerdefinierten SQL-Skripts, die ausgeführt werden, bevor oder nachdem die Schemaausgabe Daten in eine Datenbank schreibt (ab Version 2022.1.1)

#### Dateiname oder Dateipfad

_Diese Ausgabeoption ist beim Erstellen oder Bearbeiten von Schemata im Web nicht verfügbar._

1. Wählen Sie im Bereich Ausgabe den Eintrag Datei aus der Dropdown-Liste Ausgabe speichern in aus.
2. Klicken Sie im Feld Name oder Speicherort auf das Parametersymbol ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png) und wählen Sie Ihren Parameter aus.
    
    Platzieren Sie – für den Dateipfad – den Cursor an der Stelle, an der Sie den Parameter hinzufügen möchten.
    
    ![Das Dialogfeld „Ausgabe speichern unter“ ist auf „Datei“ eingestellt.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_output_file_name2.png)
    
    Bei Ausführung des Schemas werden Sie aufgefordert, Ihre Parameterwerte einzugeben.

#### Name einer veröffentlichten Datenquelle

1. Wählen Sie im Bereich Ausgabe in der Dropdown-Liste Ausgabe speichern in den Eintrag Veröffentlichte Datenquelle aus.
2. Klicken Sie im Feld Name auf das Parametersymbol ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png) und wählen Sie Ihren Parameter aus.
    
    ![Der Dialog „Ausgabe speichern unter“ ist geöffnet. Das Symbol „Parameter“ wurde ausgewählt und ein Menü zur Auswahl des Parameters wird geöffnet. ](/tableau/current/de-de/prep/de-de/Img/prep_parameters_output_pds_name.png)
    
    Bei Ausführung des Schemas werden Sie aufgefordert, Ihre Parameterwerte einzugeben.

#### Datenbanktabelle sowie vor oder nach benutzerdefiniertem SQL

1. Wählen Sie im Bereich Ausgabe in der Dropdown-Liste Ausgabe speichern in den Eintrag Datenbanktabelle aus.
2. Wählen Sie im Feld Tabelle den Punkt Parameter verwenden aus und wählen Sie dann den Parameter aus der Liste aus.
    
    ![Der Dialog „Ausgabe speichern unter“ ist auf „Datenbanktabelle“ eingestellt. Die Option „Tabelle“ ist geöffnet und „Parameter verwenden“ ist ausgewählt.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_output_table_name.png)
3. (Optional) Klicken Sie auf die Registerkarte Benutzerdefiniertes SQL. Ab Version 2022.1.1 können Sie ein SQL-Skript mit Parametern eingeben, das ausgeführt werden soll, bevor und nachdem die Daten in die Tabelle geschrieben werden. Um einen Parameter einzufügen, klicken Sie auf Parameter einfügen und wählen Sie Ihren Parameter aus.
    
    Weitere Informationen zur Verwendung von SQL-Skripts beim Schreiben von Ausgaben in eine Datenbank finden Sie unter [Speichern von Schema-Ausgabedaten in externen Datenbanken](https://help.tableau.com/current/prep/de-de/prep_save_share.htm#write_to_DB).
    
    **Hinweis**: Parameter, die in SQL-Skripten verwendet werden, müssen manuell gelöscht werden. Weitere Informationen finden Sie unter [Manuelles Löschen von Benutzerparametern](#delete_earlier_version).
    
    ![Die Option „Ausgabe speichern unter“ ist auf „Datenbanktabelle“ festgelegt. Die Registerkarte „Benutzerdefiniertes SQL“ wird ausgewählt und ein Parameter eingefügt.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_before_after_sql.jpg)
    
    Bei Ausführung des Schemas werden Sie aufgefordert, Ihre Parameterwerte einzugeben.

### Anwenden von Systemparametern auf Ausgabeschritte

In einem Ausgabeschritt können Sie Systemparameter für Datum und Uhrzeit an den folgenden Stellen verwenden:

- Im Dateinamen
- Name einer veröffentlichten Datenquelle

#### Im Dateinamen

_Diese Ausgabeoption ist beim Erstellen oder Bearbeiten von Schemata im Web nicht verfügbar._

1. Wählen Sie im Bereich Ausgabe den Eintrag Datei aus der Dropdown-Liste Ausgabe speichern in aus.
2. Klicken Sie im Feld Name auf das Parametersymbol ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png), und wählen Sie aus den folgenden Ausfürungs-Datums- oder -Uhrzeitparametern aus. Sie können mehrere Systemparameter zu einem beliebigen Zeitstempel kombinieren.
    
    **Ausführungsdatum**
    
    - Datum: JJJJ-MM-TT, JJJJMMTT, TT-MM-JJJJ
    - Monat: Monatsname, Monatsnummer
    - Wochennummer
    - Quartalsnummer
    - Jahreszahl
    
    Ausführung
    
    - JJJJ-MM-TT\_HH-MM-SS (24 Stunden)
    - JJJJMMTT\_HHMMSS (24 Stunden)
    
    Wenn Sie das Schema ausführen, wendet Tableau Prep die Schema-Startlaufzeit entsprechend Ihrer lokalen Zeitzone oder der Serverzeitzone an.

#### Name einer veröffentlichten Datenquelle

1. Wählen Sie im Bereich Ausgabe in der Dropdown-Liste Ausgabe speichern in den Eintrag Veröffentlichte Datenquelle aus.
2. Klicken Sie im Feld Name auf das Parametersymbol ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png), und wählen Sie aus den folgenden Ausfürungs-Datums- oder -Uhrzeitparametern aus. Sie können mehrere Systemparameter zu einem beliebigen Zeitstempel kombinieren.
    
    **Ausführungsdatum**
    
    - Datum: JJJJ-MM-TT, JJJJMMTT, TT-MM-JJJJ
    - Monat: Monatsname, Monatsnummer
    - Wochennummer
    - Quartalsnummer
    - Jahreszahl
    
    Ausführung
    
    - JJJJ-MM-TT\_HH-MM-SS (24 Stunden)
    - JJJJMMTT\_HHMMSS (24 Stunden)
    
    Wenn Sie das Schema ausführen, wendet Tableau Prep die Schema-Startlaufzeit entsprechend Ihrer lokalen Zeitzone oder der Serverzeitzone an.

### Anwenden von Benutzerparametern auf Filterberechnungen

Verwenden Sie Benutzerparameter, um Daten in Ihrem gesamten Schema zu filtern. Filtern Sie Ihren Datensatz im Eingabeschritt oder wenden Sie Filterparameter auf Schritt- oder Feldwertebene an. So können Sie beispielsweise einen Filterparameter verwenden, um nur Daten für eine bestimmte Region einzugeben oder um Daten in einem Schritt für eine bestimmte Abteilung zu filtern.

**Hinweis**: Ab Version 2022.1 können Sie Kopieren und Einfügen verwenden, um Filterberechnungen mit Parametern in anderen Schemata wiederzuverwenden, wenn derselbe Parameter mit demselben Namen und Datentyp vorhanden ist.

1. Klicken Sie in dem Eingabeschritt oder in der Symbolleiste für den Profilbereich auf Werte filtern. Um einem Feld einen Parameterfilter hinzuzufügen, klicken Sie im Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) auf Filter > Berechnung.
2. Geben Sie im Berechnungs-Editor Filter hinzufügen den Namen des Parameters ein, um ihn aus der Liste auszuwählen (der Parameter wird violett angezeigt), und klicken Sie dann auf Speichern, um Ihren Filter zu speichern.
    
    ![Das Dialogfeld „Filter hinzufügen“ mit der Berechnung „\[Region\]=\[Regionen\]“.](Img/prep_parameters_filter.png)
    
    Bei Ausführung des Schemas werden Sie aufgefordert, Ihre Parameterwerte einzugeben.

### Anwenden von Benutzerparametern auf berechnete Felder

Verwenden Sie Benutzerparameter, um konstante Werte in Berechnungen zu ersetzen, die Sie in Ihrem gesamten Schema verwenden. Sie können Berechnungsparameter auf Schritt- oder Feldwertebene anwenden.

**Hinweis**: Ab Version 2022.1 können Sie Kopieren und Einfügen verwenden, um Berechnungen mit Parametern in anderen Schemata wiederzuverwenden, wenn derselbe Parameter mit demselben Namen und Datentyp vorhanden ist.

1. Klicken Sie in der Symbolleiste für den Profilbereich auf Berechnetes Feld erstellen. Um einer Berechnung in einem Feld einen Parameter hinzuzufügen, klicken Sie in dem Menü Weitere Optionen![Das Menü „Weitere Optionen“ wird durch drei Punkte dargestellt.](/tableau/current/de-de/prep/de-de/Img/prep_moreoptions_icon.png) auf Berechnetes Feld erstellen > Benutzerdefinierte Berechnung.
2. Geben Sie im Berechnungseditor Feld hinzufügen Ihre Berechnung ein, geben Sie den Namen des Parameters ein, um ihn in der Liste auszuwählen, und klicken Sie dann auf Speichern, um Ihre Berechnung zu speichern.
    
    ![Der Dialog „Feld hinzufügen“ ist geöffnet. Der „Feldname“ lautet „Im Verkaufsjahr?“ Der Berechnungsbereich zeigt die Formel YEAR(\[Bestelldatum\]) = \[Verkaufsjahr\]. Der Dialog bestätigt die Gültigkeit der Berechnung und gibt das Jahr eines bestimmten Datums als Ganzzahl zurück. ](Img/prep_parameters_calc.png)
    
    Bei Ausführung des Schemas werden Sie aufgefordert, Ihre Parameterwerte einzugeben.

## Löschen von Benutzerparametern

Wenn Sie nicht mehr benötigte Benutzerparameter löschen möchten, klicken Sie im Dialogfeld Parameter bearbeiten auf Parameter löschen. Dadurch werden alle Instanzen des Parameters entfernt, die irgendwo in dem Schema verwendet werden, und durch den aktuellen Wert des Parameters ersetzt. Diese Aktion kann nicht rückgängig gemacht werden.

**Hinweis**: Die Optionen zum Löschen von Parametern in einem Schema variieren je nach Ihrer Version. Folgen Sie den nachfolgend aufgeführten Anweisungen für Version 2022.1 und höher. Wenn Sie eine frühere Version verwenden oder wenn Sie Parameter löschen möchten, die in benutzerdefinierten SQL-Skripts verwendet werden, die ausgeführt werden, bevor oder nachdem die Ausgabe in eine Datenbank geschrieben wird, folgen Sie den Anweisungen unter [Manuelles Löschen von Benutzerparametern](#delete_earlier_version).

1. Klicken Sie im oberen Menü auf das Dropdown-Menü mit dem Parametersymbol ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png), und klicken Sie dann für den Parameter, den Sie löschen möchten, auf Parameter bearbeiten.
2. Klicken Sie im Dialogfeld Parameter bearbeiten auf Parameter löschen.
    
    ![Der Dialog „Parameter bearbeiten“ ist geöffnet und die Schaltfläche „Parameter löschen“ ist ausgewählt. ](/tableau/current/de-de/prep/de-de/Img/prep_parameters_delete.png)
3. Klicken Sie im Bestätigungsdialogfeld erneut auf Parameter löschen. Sie können auf Im Schema anzeigen klicken, um die Schritte hervorzuheben, in denen der Parameter verwendet wird. Dann können Sie diese näher untersuchen, bevor Sie den Parameter löschen.
    
    ![Der Bestätigungsdialog „Parameter löschen“ ist geöffnet und die Beschreibung lautet „Möchten Sie den Parameter wirklich löschen?“ 2 Instanzen des Parameters werden aus dem Schema entfernt und durch den aktuellen Wert ‚Süd‘ ersetzt.“ Im Dialogfeld wird der Parametername „Region“ angezeigt und die Option zum Anzeigen der beiden Instanzen des Parameters ist ausgewählt.](/tableau/current/de-de/prep/de-de/Img/prep_parameters_delete3.jpg)

Manuelles Löschen von Benutzerparametern

_Gilt für Versionen bis 2021.4.4 sowie für Parameter, die in benutzerdefinierten Pre- und Post-SQL-Skripten verwendet werden._

Bevor Sie einen Benutzerparameter in Ihrer Parameterliste löschen können, müssen Sie zunächst alle Instanzen der Parameter in Ihrem Schema suchen und entfernen. Dazu gehört auch der Bereich Änderungen.

1. Klicken Sie im oberen Menü auf das Dropdown-Menü mit dem Parametersymbol ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png).
2. Klicken Sie für den Parameter, den Sie löschen möchten, auf Im Schema anzeigen, um alle Stellen zu finden, an denen der Parameter im Schema verwendet wird.
    
    Wenn der Parameter nirgendwo im Schema verwendet wird, fahren Sie mit Schritt 4 fort.
3. Entfernen Sie den Parameter für jeden Schritt, in dem der Parameter verwendet wird. Dazu gehört auch, sämtliche Änderungen zu löschen, die im Anpassungsbereich aufgelistet sind.
4. Klicken Sie im oberen Menü auf das Dropdown-Menü mit dem Parametersymbol ![Das Tableau Prep-Parametersymbol.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_icon.png), und klicken Sie dann für den Parameter, den Sie löschen möchten, auf Parameter bearbeiten.
5. Klicken Sie im Dialogfeld Parameter bearbeiten auf Parameter löschen.
    
    ![Der Dialog „Parameter bearbeiten“ ist geöffnet und die Schaltfläche „Parameter löschen“ ist ausgewählt. ](/tableau/current/de-de/prep/de-de/Img/prep_parameters_delete.png)
    
    Der Parameter wird durch den aktuellen Wert des Parameters ersetzt.

## Ausführen von Schemata mit Parametern

Schemata, die Parameter enthalten, werden auf die gleiche Weise ausgeführt wie Schemata ohne Parameter. Der einzige Unterschied besteht darin, dass Benutzer zur Laufzeit oder beim Hinzufügen des Schemas zu einem Zeitplan in Tableau Server oder Tableau Cloud aufgefordert werden, Benutzerparameterwerte einzugeben.

Systemparameter werden beim Ausführen des Schemas automatisch angewendet.

Wenn ein Benutzerparameter als erforderlich gekennzeichnet ist, müssen Benutzer einen Wert eingeben, bevor sie das Schema ausführen können. Wenn ein Parameter optional ist, können Benutzer einen Wert eingeben oder standardmäßig den aktuellen Wert des Parameters akzeptieren.

Erforderliche Parameter sind diejenigen, bei denen das Kontrollkästchen Auswahl zur Laufzeit erforderlich (bzw. in früheren Versionen Zur Eingabe des Werts zur Laufzeit auffordern) aktiviert ist.

![Das Tableau-Dialogfeld „Parameter bearbeiten“ mit Optionen zum Definieren des Parameters „Region“. Das Kontrollkästchen „Auswahl zur Laufzeit erforderlich“ ist aktiviert.](/tableau/current/de-de/prep/de-de/Img/prep_parameter_required.png)

Wenn Sie Schemata über die Kommandozeile ausführen und die aktuellen (standardmäßigen) Parameterwerte überschreiben möchten, erstellen Sie eine JSON-Datei zum Überschreiben von Parametern und fügen Sie die Syntax "-p --parameters" in Ihre Befehlszeile ein. Weitere Informationen finden Sie unter [Aktualisieren von Schema-Ausgabedateien über die Befehlszeile](https://help.tableau.com/current/prep/de-de/prep_run_commandline.htm).

### Manuelles Ausführen von Schemata

Wenn Sie ein Schema in Tableau Prep Builder oder manuell in Tableau Server oder Tableau Cloud ausführen, wird das Dialogfeld Parameter geöffnet, wenn Sie auf Ausführen klicken.

1. Geben Sie die Benutzerparameterwerte ein oder wählen Sie sie aus. Wenn das Schema optionale Parameter enthält, können Sie die Werte zu diesem Zeitpunkt eingeben oder den aktuellen (standardmäßigen) Parameterwert übernehmen.
2. Klicken Sie auf Schema ausführen, um das Schema auszuführen.

![Der Dialog „Parameter“ mit zwei erforderlichen Parametern: Regionen und Jahre](/tableau/current/de-de/prep/de-de/Img/prep_parameters_required_run.png)

Weitere Informationen zum Ausführen von Schemata finden Sie unter [Veröffentlichen eines Schemas in Tableau Server oder Tableau Cloud](https://help.tableau.com/current/prep/de-de/prep_conductor_publish_flow.htm#run_flows).

### Ausführen von Schemata nach einem Zeitplan

Bei der Planung von Schemata zur Ausführung in Tableau Server oder Tableau Cloud müssen Sie alle erforderlichen Benutzerparameterwerte eingeben.

1. Geben Sie die Parameterwerte auf der Registerkarte Neue Aufgaben oder Verknüpfte Aufgaben im Abschnitt Parameter festlegen ein oder wählen Sie sie aus. Wenn das Schema optionale Parameter enthält, können Sie die Werte jetzt eingeben oder das Feld leer lassen, um den aktuellen (standardmäßigen) Parameterwert zu verwenden.
2. Klicken Sie auf Aufgaben erstellen, um Ihr Schema zu planen.