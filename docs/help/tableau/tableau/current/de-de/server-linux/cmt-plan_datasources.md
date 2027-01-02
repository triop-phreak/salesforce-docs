---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de79d38e73dbf57cec3a989d7cebe0501b4727653788c5cbc39b7a8eb159816a
title: "Migrationspläne: Veröffentlichte Datenquellen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cmt-plan_datasources.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cmt-plan_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0356fdcd3f9367fde22d16f06e7b91416065891e5b5b0c947027bbea40bd942f
description: Select, map, and transform published data sources when building a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Migrationspläne: Veröffentlichte Datenquellen

Der nächste Schritt zum Erstellen eines Migrationsplans in Content Migration Tool von Tableau ist das Auswählen, Zuordnen und Hinzufügen von Transformationen zu Ihren veröffentlichten Datenquellen. Der Prozess ist dem Schritt Arbeitsmappen der Planungsphase sehr ähnlich, insbesondere dem Schritt zum Mapping der Datenquelle.

**Hinweis:** Wenn Ihre Arbeitsmappen oder Datenquellen Extrakte enthalten, lesen und verstehen Sie unbedingt die Informationen in [Migrieren von Arbeitsmappen und Datenquellen mit Extrakten](https://help.tableau.com/current/server-linux/de-de/cmt-migration_extracts.htm).

## Schritt 1: Auswahl

Wenn Sie die Phase "Veröffentlichte Datenquellen" des Migrationsplans starten, wählen Sie alle Datenquellen aus, die Sie in den Migrationsplan aufnehmen möchten:

![Datenquellenauswahl für die Datenzuordnung.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-datasource-selection.png)

Die Datenquellen werden nur zum Zeitpunkt der Migration ausgewählt. Sie haben zwei Auswahlmöglichkeiten. Verwenden Sie Specific Data Sources, um eine oder mehrere veröffentlichte Datenquellen auszuwählen. Klicken Sie auf Refresh , um die Liste der verfügbaren veröffentlichten Datenquellen neu zu laden.

Die zweite Option wäre All Data Sources, bei der jede Datenquelle in der Quellsite ausgewählt wird.

## Schritt 2: Zuordnung

Der nächste Schritt ist die Zuordnung Ihrer Quelldatenquellen zum neuen Ziel. Dies ist in der Funktionalität ähnlich wie bei Mapping-Arbeitsmappen.

![Datenquellenzuordnungsseite mit Dropdown-Menü zum Hinzufügen einer Zuordnung.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-datasource-mapping.png)

Wenn Sie hier keine Änderungen vornehmen, werden die ausgewählten Datenquellen einfach mit dem gleichen Namen und Projekt wie die Quelle bereitgestellt. Um eine Datenquellen-Kartenerstellung hinzuzufügen, klicken Sie auf Add Mapping. Die folgenden Optionen werden im Zuordnungs-Bereich angezeigt.

![Ein Formular mit Feldern für Name, Projekt, Zielname und Zielprojekt.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-datasource-mapping-options.png)

Der Eintrag hat folgende Optionen:

### Löschen

Durch Anklicken der Verknüpfung Delete wird dieser Kartenerstellungseintrag gelöscht.

### Name

Verwenden Sie das Menü Name , um die Datenquelle auszuwählen, die Sie zuordnen möchten. Sie können (All Selected Data Sources) auswählen, um alle Datenquellen auszuwählen.

### Projekt

Das Project ist das Projekt der zugehörigen Datenquellennamen.

### Name des Ziels

Standardmäßig verwendet Content Migration Tool denselben Destination Name(Same As Source), wobei der ursprüngliche Name in der Quelldatei beibehalten wird. Sie können hier jedoch einen neuen Namen für den Zielordner eingeben.

### Zielprojekt

Wenn Ihre Zielprojekte bereits auf Ihrer Site erstellt wurden, können Sie wählen, in welchem Projekt Ihre migrierten Arbeitsmappen abgelegt werden sollen, oder auf Add New klicken, um ein neues Projekt zu erstellen. Sie können für einzelne Datenquellen verschiedene Projektziele anlegen.

![Ein Formular zum Hinzufügen oder Ändern von Datenquellen mit Feldern für Name, Projekt, Zielname und Zielprozess.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-datasource-mapping-dest-proj.png)

In den meisten Situationen, in denen mehrere Mapping-Einträge für eine einzelne Datenquelle vorhanden sind, wird ein Validierungsfehler angezeigt, der behoben werden muss, um fortzufahren. Es gibt eine wichtige Ausnahme - eine Datenquelle kann sowohl einer bestimmten Auswahl als auch einem projektweiten Kartenerstellungseintrag entsprechen. In diesem Fall wird der spezifischere Eintrag verwendet.

Wenn Sie alle erforderlichen Datenquellenzuordnungen abgeschlossen haben, klicken Sie auf Next , um fortzufahren.

![Ein „Weiter“-Symbol.](/tableau/current/de-de/server-linux/de-de/Img/cmt-icon-next.png)

## Schritt 3: Datenquellentransformationen

Sie können Ihre Datenquellen ändern, indem Sie die Transformationsoption verwenden. Klicken Sie auf Add Transformation, um die Liste der verfügbaren Transformationen anzuzeigen.

![Ein Dropdown-Menü zum Hinzufügen einer Transformation.](/tableau/current/de-de/server-linux/de-de/Img/cmt-datasource-transform-add-list.png)

Bei der Auswahl von Datenquellentransformationen öffnet sich das Fenster Edit Transformation. Verwenden Sie diese Option, um Ihre ausgewählten Datenquellen anzupassen. Transformationen werden in der angegebenen Reihenfolge von oben nach unten ausgeführt.

Für die meisten Datenquellentransformationen gibt es zwei grundlegende Schritte. Der erste Schritt besteht darin, dieMatch Criteria für die gewünschte Datenquelle einzutragen. Je nachdem, welchen Verbindungstyp Sie auswählen, erscheinen weitere Felder auf der Registerkarte Match Criteria.

![Ein Dialog zum Bearbeiten einer Transformation.](/tableau/current/de-de/server-linux/de-de/Img/cmt-datasource-transform-edit-match.png)

Der zweite Schritt hängt davon ab, welche Transformationsart Sie hinzufügen. Jede der Datenquellentransformationen weist unterschiedliche Werte auf, die auf der zweiten Registerkarte eingegeben werden müssen.

Sie können Notizen im Abschnitt Comments auf der linken Seite des Fensters Edit Transformation für jede der von Ihnen hinzugefügten Transformationen hinzufügen.

### Ersetzen der Tabellen-/Schemabezeichnung

Auf der Registerkarte Options können Sie eine Tabellen- oder Schembezeichnung ganz oder teilweise ersetzen.

### Berechnungsformel festlegen

Auf der Registerkarte New Calculation Formula können Sie die Berechnung für eine Spalte ersetzen.

![Schnittstelle zum Definieren einer Formel in einer Spaltentransformationseinstellung.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-datasource-transform-set-calc.png)

### Verbindungsinformationen festlegen

Geben Sie auf der Registerkarte Neue Verbindungswerte die Authentifizierungsmethode und die Verbindungsdetails für die neue Datenquelle ein. Je nachdem, welchen Verbindungstyp Sie auswählen, erscheinen weitere Felder auf der Registerkarte.

![Ein Textfeld mit der Beschriftung „Dateipfad“.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-datasource-transform-set-cx.png)

### Benutzerdefinierte SQL festlegen

Geben Sie auf der Registerkarte Neue benutzerdefinierte SQL den Namen der benutzerdefinierten SQL-Abfrage, die Sie ändern möchten, bei Abfragenamen abgleichen ein. Der Abfragename muss mit dem benutzerdefinierten SQL-Abfragenamen aus der physischen Schicht der Datenquelle übereinstimmen. Wenn diese Namen nicht übereinstimmen, schlägt die Transformation fehl. Weitere Informationen über die Datenmodellierung und die physische Schicht finden Sie unter [Das Tableau-Datenmodell](https://help.tableau.com/current/server-linux/de-de/datasource_datamodel.htm).

Geben Sie nach Eingabe des Abfragenamens die gewünschte benutzerdefinierte SQL in das Textfeld ein. Beachten Sie, dass benutzerdefiniertes SQL bei unsachgemäßer Verwendung die Leistung Ihrer Arbeitsmappen negativ beeinflussen kann.

![Ein Textfeld mit der Beschriftung „Abfragename abgleichen“ und ein größeres Textfeld mit der Beschriftung „Benutzerdefiniertes SQL“.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-transform-set-custom-sql.png)

### Extrakt entfernen

Es gibt keine Options\-Registerkarte für diese Transformation. Geben Sie die Match Criteria\-Information ein, und der Extrakt wird während der Migration entfernt.

### Verwenden von Tableau Bridge

Es gibt keine Options\-Registerkarte für diese Transformation. Geben Sie die Match Criteria für Informationen und Datenquellen ein, die sich in einem privaten (für das öffentliche Internet unzugänglichen) Netzwerk befinden und die über Tableau Bridge aktualisiert werde können.

Die Ziel-Tableau Cloud\-Site muss über ein konfiguriertes Tableau Bridge verfügen, bevor Datenquellen migriert werden können. Informationen zu Tableau Bridge finden Sie unter [Verwenden von Tableau Bridge](https://help.tableau.com/current/online/de-de/data_fresh_sync_section.htm) in der Tableau Cloud\-Hilfe. Nach der Migration muss den Datenquellen über Tableau Cloud ein Aktualisierungszeitplan zugewiesen werden.

### Anwenden von gespeicherten Anmeldeinformationen

Eingestellt in Version 2022.3. Verwenden Sie stattdessen die Datenquellentransformation "Verbindungsinformationen festlegen".

Geben Sie auf der Registerkarte "Optionen" den Tableau-Benutzernamen und den entsprechenden Benutzernamen der gespeicherten Anmeldeinformationen für die Datenverbindung ein. Sie können nur gespeicherte Anmeldeinformationen für vorhandene Datenverbindungen auf der Seite "Kontoeinstellungen" Ihrer Tableau-Site anwenden. Weitere Informationen finden Sie unter [Verwalten gespeicherter Anmeldeinformationen für Datenverbindungen](https://help.tableau.com/current/server-linux/de-de/manage_stored_credentials.htm).

![In zwei Textfeldern werden Sie nach einem Tableau-Benutzernamen und einem Benutzernamen für gespeicherte Anmeldeinformationen gefragt.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-datasource-transform-saved-credentials.png)

## Schritt 4: Veröffentlichungsoptionen

Der letzte Schritt in der Phase "Veröffentlichte Datenquelle" besteht darin, Transformationen für Berechtigungen und Tags zu erstellen und die für die Datenquellen spezifischen Veröffentlichungsoptionen zu finalisieren.

![Das Dialogfeld „Veröffentlichungsoptionen für Datenquellen“.](/tableau/current/de-de/server-linux/de-de/Img/cmt-datasource-pub-options.png)

#### Neuere Datenquellen überschreiben

Wenn diese Option aktiviert ist, wird eine Datenquelle auch dann veröffentlicht, wenn sie dadurch eine Datenquelle überschreibt, die auf einem aktuelleren Stand ist.

#### Datenquellenberechtigungen kopieren

Wenn diese Option ausgewählt ist, wird das Migrationstool versuchen, aus der Quelle veröffentlichte Datenquellenberechtigungen so genau wie möglich abzugleichen.

#### Extraktaktualisierungszeitpläne kopieren

Wenn diese Option ausgewählt ist, wird das Migrationstool versuchen, die Aktualisierungszeitpläne für Extrakte der Zieldatenquelle auf Zeitpläne festzulegen, die mit dem Namen der Quelle übereinstimmen.

**Hinweis:** Extraktaktualisierungszeitpläne können nicht in Tableau Cloud erstellt werden. Wenn das Ziel eine Tableau Cloud\-Site ist, steht diese Option nicht zur Verfügung. Weitere Informationen finden Sie unter [Migrationseinschränkungen](https://help.tableau.com/current/server-linux/de-de/cmt-migration_limitations.htm).

#### Eingebettete Anmeldeinformationen für Datenquellen kopieren

Kopieren Sie die eingebetteten Anmeldeinformationen für veröffentlichte Datenquellen. Nur verfügbar, wenn von Tableau Server- zu Tableau Cloud-Sites migriert wird. Weitere Informationen finden Sie unter [Migrieren von Arbeitsmappen und Datenquellen mit eingebetteten Anmeldeinformationen](https://help.tableau.com/current/server-linux/de-de/cmt-migration_embedded_credentials.htm).

**Hinweis:** Die Migration von eingebetteten Anmeldeinformationen für OAuth-Verbindungen wird vom CMT nicht unterstützt. Für das Migrieren von OAuth-Anmeldeinformationen auf die Ziel-Site verwenden Sie die Datenquellen-Transformation [Anmeldeinformationen festlegen](#plan_datasrc_trans).

#### Datenquellenbesitzer kopieren

Kopieren Sie Einstellungen für den Datenquellenbesitzer aus dem Quellspeicherort, um den Datenquellenbesitzer zuzuweisen. Ist die Option nicht ausgewählt, erhält der Content Migration Tool\-Benutzer das Eigentum an der Datenquelle am Zielspeicherort.

#### Anwenden von Benutzerzuordnungen

Wenden Sie Benutzerzuordnungen an, um das Eigentum an Inhalten zuzuweisen. Wählen Sie diese Option, wenn es Unterschiede in der Syntax des Benutzernamens am Zielspeicherorts gibt. Weitere Informationen finden Sie unter [Migrationspläne: Berechtigungen und Eigentum](https://help.tableau.com/current/server-linux/de-de/cmt-plan_users.htm).

### Optionen hinzufügen

Klicken Sie auf das Dropdown-Menü Add Option, um die verschiedenen Arten von Transformationen, die Sie hinzufügen können, anzuzeigen:

![Ein Dropdown-Menü zum Hinzufügen oder Entfernen von Tags, Anwenden von Extraktaktualisierungsplänen oder Festlegen von Berechtigungen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-datasource-pub-options-add.png)

Für alle verschiedenen Arten von Transformationen gibt es zwei grundlegende Schritte. Der erste Schritt besteht darin, Ihre Auswahl für die Transformation zu treffen. Wählen Sie in diesem Fall die Datenquelle(n) aus, die Sie transformieren möchten. Oben in der Liste können Sie Apply to all published data sources auswählen, was eine Option zur automatischen Auswahl aller Datenquellen für zukünftige Transformationen darstellt. Sie können auch Refresh das Anzeigefenster der Datenquelle aufrufen, um alle Änderungen oder Aktualisierungen der Quellseite anzuzeigen.

![Ein Dialogfeld zum Festlegen der Berechtigungen auf Ebene der veröffentlichten Datenquellen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-datasource-pub-perms.png)

Der zweite Schritt besteht darin, die spezifischen Auswahlmöglichkeiten für die von Ihnen ausgewählte Transformation einzugeben.

### Tags entfernen

Sobald die Datenquellen, aus denen Sie die Tags entfernen möchten, ausgewählt sind, geben Sie alle Tags, die Sie entfernen möchten, ein, indem Sie sie in das Feld unten eingeben und auf Add klicken. In diesem Bildschirm können Sie auch auswählen, ob Sie die Daten aus der Quell- oder Zieldatenquelle entfernen möchten. Wenn Sie ein zuvor eingegebenes Tag entfernen möchten, klicken Sie darauf und drücken Sie die Löschtaste.

![Ein Dialogfeld zum Entfernen von Tags aus veröffentlichten Datenquellen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-datasource-pub-tags-remove.png)

### Hinzufügen von Tags

Nachdem Sie die gewünschten Datenquellen ausgewählt haben, geben Sie die gewünschten Tags ein, indem Sie sie in das untere Feld eingeben und auf Add klicken. Wenn Sie ein Tag entfernen möchten, klicken Sie darauf und drücken Sie die Löschtaste.

![Ein Dialogfeld zum Hinzufügen von Tags zu einer Datenquelle.](/tableau/current/de-de/server-linux/de-de/Img/cmt-datasource-pub-tags-add.png)

Darüber hinaus können Sie zu jeder der Transformationen Notizen im Abschnitt Comments auf der linken Seite des Fensters "Transformation bearbeiten" eingeben.

### Extraktaktualisierungszeitpläne anwenden

Diese Transformation wendet Aktualisierungszeitpläne für Zielextrakte auf migrierte Datenquellen an. Die Liste der generierten Zeitpläne stammt vom Ziel.

**Hinweis:** Extraktaktualisierungszeitpläne können nicht in Tableau Cloud erstellt werden. Wenn das Ziel eine Tableau Cloud\-Site ist, steht diese Option nicht zur Verfügung. Weitere Informationen finden Sie unter [Migrationseinschränkungen](https://help.tableau.com/current/server-linux/de-de/cmt-migration_limitations.htm).

![Ein Dialogfeld zum Anwenden eines Zeitplans zur Extraktaktualisierung.](/tableau/current/de-de/server-linux/de-de/Img/cmt-datasource-pub-extract-sched.png)

### Berechtigungen festlegen

Die letzte Art der Transformation ist die Bearbeitung der Berechtigungen für die ausgewählten Datenquellen. Geben Sie in eine Gruppe oder einen Benutzer ein und klicken Sie auf Add. Passen Sie die Berechtigungen wie gewünscht an. Es gibt vier verschiedene Optionen: Sie können die Berechtigung zulassen (Allow ), die Berechtigung ablehnen (Deny ), die Berechtigung erben (Inherit) oder den Quellwert (Source Value) beibehalten.

![Ein Dialogfeld zum Festlegen der Berechtigungen auf Ebene der veröffentlichten Datenquellen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-datasource-pub-perms-new.png)

## Schritt 5: Weiter zum nächsten Schritt

Wenn Sie bereit sind, klicken Sie auf Next, um zum Abschnitt [Migrationspläne: Berechtigungen und Eigentum](https://help.tableau.com/current/server-linux/de-de/cmt-plan_users.htm) der Planungsphase zu gelangen.

## Wer kann dies tun?

Tableau-Site-Benutzer mit einer Explorer-Rolle oder höher. Um Inhalte zu migrieren, müssen Sie über die Funktionen zum **Anzeigen** und **Herunterladen/Speichern einer Kopie** für Arbeitsmappen auf der Quellsite sowie zum **Anzeigen** und **Veröffentlichen** für Zielprojekte auf der Zielsite verfügen. Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm).