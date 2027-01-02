---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f4640d58178612bf279f7f65bd5a4c2a9641737fee494183491cb16819cae6b
title: "Migrationspläne: Arbeitsmappen"
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cmt-plan_workbooks.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cmt-plan_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11f3f8086e6d4c57ffbebd2b1e2bdd698390be02f151f1de516fb144c61bebbd
description: Select and map workbooks for migration in a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Migrationspläne: Arbeitsmappen

Sie haben sich erfolgreich bei Ihren Quell- und Ziel-Sites und ausgewählten Projekten angemeldet. Der nächste Schritt ist die Vorbereitung Ihrer Arbeitsmappen auf die Migration.

**Hinweis:** Wenn Ihre Arbeitsmappen oder Datenquellen Extrakte enthalten, lesen und verstehen Sie unbedingt die Informationen in [Migrieren von Arbeitsmappen und Datenquellen mit Extrakten](https://help.tableau.com/current/server-linux/de-de/cmt-migration_extracts.htm).

## Schritt 1: Auswahl der Arbeitsmappe

Alle Arbeitsmappen der Quell-Site und ausgewählten Projekte werden im Bildschirm Workbook Selection angezeigt.

![Arbeitsmappenauswahlfenster mit ausgewählter spezifischer Arbeitsmappenoption und sechs Vorschauen der ausgewählten Visualisierungen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-select.png)

Wenn Sie während dieses Schritts Änderungen an den Arbeitsmappen auf der Quellwebsite vornehmen, können Sie auf Refresh (Aktualisieren) klicken, um die Arbeitsmappenlisten zu aktualisieren. Es gibt verschiedene Möglichkeiten, diese Arbeitsmappen auszuwählen.

### Auswahl spezifischer Arbeitsmappen

Im Abschnitt Specific gibt es drei Schaltflächen. Jede Auswahl aus dem Bereich "Einfach" bezieht sofort die speziell ausgewählte Arbeitsmappe in den Migrationsplan ein. Alternativ können Sie einzelne Arbeitsmappen auswählen, indem Sie auf die einzelnen Arbeitsmappen klicken.

#### Alle auswählen

Mit der Schaltfläche Alle auswählen wird die Auswahl aller Arbeitsmappen auf der Website ausgewählt oder gelöscht. Wenn der Website nach dem Speichern des Plans weitere Arbeitsmappen hinzugefügt werden, werden diese bei der nächsten Verwendung des Plans nicht automatisch hinzugefügt.

#### Anzeige:

##### Miniaturansichten

In der Standardansicht werden Ihre Arbeitsmappen in Miniaturansichten angezeigt, damit Sie sie besser voneinander unterscheiden können. Wenn Sie in dieser Ansicht mit der Maus über die Miniaturansicht fahren, wird eine Vorschau der anderen Arbeitsblätter und Dashboards in dieser Arbeitsmappe angezeigt.

##### Liste

Die Listenansicht ist eine übersichtlichere Auflistung, die auch zusätzliche Informationen enthält, einschließlich Arbeitsmappenname, Projekt, Tableau-Version und letzte Änderung.

Wenn Sie auf eine der Spaltenüberschriften klicken, werden die Arbeitsmappen entsprechend sortiert. Wenn Sie mit der Maus über eine der Arbeitsmappen fahren, erhalten Sie auch eine schwebende Vorschau auf die Arbeitsblätter und Dashboards in dieser Arbeitsmappe. Die Listenansicht ist besonders nützlich, wenn Sie eine große Anzahl von Arbeitsmappen in einer Site haben.

### Regelbasierte Auswahl

Mit der Auswahl Rule Based können Sie Arbeitsmappen anhand bestimmter Kriterien auswählen. Regelbasierte Optionen erstellen Auswahlkriterien für Arbeitsmappen, die bei der Ausführung des Migrationsplans verwendet werden. Beachten Sie, dass sich die Auswahl von "Alle" in einer der Rule Based Optionen von der Auswahl von Specific Workbooks\> unterscheidet. Bei einer regelbasierten Auswahl "Alle" werden immer alle Arbeitsmappen berücksichtigt, sodass alle neu hinzugefügten Arbeitsmappen in zukünftigen Migrationen berücksichtigt werden.

![Schnittstelle zum Festlegen von Regeln basierend auf Projekt-Tags und dem Herausgeber für die Arbeitsmappenmigration.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-rulebased.png)

Mit dem Optionsfeld Rule Based können Sie Arbeitsmappen mit den folgenden Optionen auswählen:

#### Workbooks in projects

In diesem Menü können Sie Arbeitsmappen aus bestimmten Projekten auswählen.

#### Workbooks tagged with

In diesem Menü können Sie Arbeitsmappen nach deren Tags auswählen.

#### Workbooks published by

In diesem Menü können Sie Arbeitsmappen nach ihrem Autor auswählen.

Bei jeder Option können Sie einzelne oder mehrere Elemente auswählen, indem Sie auf die Option neben jedem Eintrag klicken. Alle ausgewählten Arbeitsmappen werden im Feld Selection Description angezeigt.

### Auswahl aller Arbeitsmappen

Die letzte Option besteht darin, das Optionsfeld All Workbooks zu aktivieren, wodurch alle Arbeitsmappen in allen Projekten der Site markiert werden.

Die Verwendung des Optionsfelds All Workbooks unterscheidet sich von der Auswahl aller Arbeitsmappen nach der Methode Specific Workbook, da sie bei jeder zukünftigen Verwendung des Migrationsplans jede Arbeitsmappe im Quell-Site verwendet.

![Optionen zur Arbeitsmappenauswahl mit allen ausgewählten Arbeitsmappen in allen Projekten.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-select-all.png)

Wenn Sie mit der Auswahl Ihrer Arbeitsmappe zufrieden sind, klicken Sie auf Next.

## Schritt 2: Arbeitsmappenzuordnung

Sie können nun Ihre ausgewählten Arbeitsmappen von der Quelldatei auf die Zieldatei abbilden. Mit der Zuordnung können Sie Quellarbeitsmappen bei der Migration umbenennen und verschiedene Ziele auswählen. Sie können auch eine Zuordnung hinzufügen, um das Projekt, das Präfix oder das Suffix für die Arbeitsmappen zu ändern. In diesem Abschnitt können Projekte zum Ziel hinzugefügt werden.

Wenn Sie hier keine Änderungen vornehmen, werden die ausgewählten Arbeitsmappen einfach mit dem gleichen Namen und im gleichen Projekt wie die Quelle migriert. Wenn Sie in Ihrer Ziel-Site keine definierten Projekte haben, werden diese in das Standardprojekt migriert. Um eine Arbeitsmappenzuordnung hinzuzufügen, klicken Sie auf die Schaltfläche Kartenerstellung hinzufügen . Die folgenden Optionen werden im Zuordnungs-Bereich angezeigt.

![Schnittstelle zum Hinzufügen neuer Arbeitsmappenzuordnungen mit Optionen zum Umbenennen und Ändern von Projekten.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-mapping.png)

### Arbeitsmappe umbenennen

![Schnittstelle zur Arbeitsmappenzuordnung mit Feldern für Quell- und Zielprojekt- und Arbeitsmappennamen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-mapping-rename.png)

Mit dieser Transformation können Sie nach dem Source \-Projekt filtern und die gewünschte(n) Arbeitsmappe(n) zum Umbenennen auswählen. Wählen Sie im Feld Destination das Projekt aus, an das die Arbeitsmappe weitergeleitet werden soll, und geben Sie den gewünschten Namen ein.

### Projekt ändern

![Schnittstelle zum Ändern des Arbeitsmappenpräfixes mit Optionen zum Entfernen oder Ersetzen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-mapping-chgproj.png)

Standardmäßig werden die Arbeitsmappen im Ziel in dasselbe Projekt migriert. Diese Kartenerstellung ermöglicht es Ihnen, das Zielprojekt für alle Arbeitsmappen eines Quellprojekts zu ändern.

### Projekt hinzufügen

Wenn Sie die Arbeitsmappe umbenennen oder das Projekt ändern, können Sie mit der Option Add New ein Zielprojekt erstellen, ohne dass Sie sich bei der Ziel-Site anmelden und das Projekt manuell erstellen müssen. Über das Dialogfeld Add New können Sie sowohl Projekte als auch verschachtelte Projekte erstellen.

![Ein Formular zum Erstellen eines neuen Projekts mit Feldern für Standort, Projektname, übergeordnetes Projekt und Beschreibung.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-mapping-chgproj-new.png)

### Präfix ändern

![Schnittstelle zum Ändern des Arbeitsmappenpräfixes mit Optionen zum Entfernen oder Ersetzen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-mapping-chgprefix.png)

Auf diese Weise können Sie das Präfix für Arbeitsmappen aus einem oder allen Quellprojekten entfernen oder ersetzen.

### Suffix ändern

Wie bei der Präfixzuordnung können Sie das Suffix für Arbeitsmappen aus einem oder allen Quellprojekten entfernen oder ersetzen.

## Schritt 3: Arbeitsmappentransformationen

Sie können Ihre Arbeitsmappen über den Schritt Transformation ändern und modifizieren.

![Eine Schaltfläche mit der Bezeichnung „Transformation hinzufügen“ mit einem Dropdown-Pfeil.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-add-transform-button.png)

Transformationen ändern Ihre Arbeitsmappen auf eine bestimmte Art und Weise. Zusätzliche Transformationen können über Plug-Ins eingebunden werden oder werden in zukünftigen Versionen der Anwendung hinzugefügt. Klicken Sie auf das Dropdown-Menü Transformation hinzufügen, um die Auswahl der derzeit verfügbaren Transformationen anzuzeigen.

![Ein Dropdown-Menü mit Optionen zur Arbeitsmappentransformation.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-add-transform-list.png)

Wenn Sie eine der Transformationen auswählen, wird das Fenster "Transformation bearbeiten" geöffnet, in dem Sie sie an die ausgewählten Arbeitsmappen anpassen können. Alle Transformationen werden in der Reihenfolge durchgeführt, in der sie von oben nach unten aufgelistet werden.

Für alle verschiedenen Arten von Transformationen gibt es zwei grundlegende Schritte. Der erste Schritt besteht darin, Ihre Auswahl für die Transformation zu treffen. Wählen Sie in diesem Fall die Arbeitsmappe(n) aus, die Sie transformieren möchten. Der Auswahlbereich ähnelt dem Abschnitt "Arbeitsmappenauswahl" der Planungsphase mit allen Funktionen des Auswahlknopfes zur Basisauswahl: Alle auswählen/deaktivieren, Aktualisieren, Miniaturansicht und Listenanzeige . Am Anfang der Liste können Sie Select All Arbeitsmappen auswählen. Mit dieser Option können Sie automatisch alle Arbeitsmappen für zukünftige Transformationen auswählen. Sie können auch das Anzeigefenster der Arbeitsmappe aktualisieren, um alle Änderungen oder Aktualisierungen der Quellsite anzuzeigen.

![Ein Fenster mit Auswahlmöglichkeiten zum Bearbeiten einer Transformation.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-edit-transform-workbook.png)

Der zweite Schritt besteht darin, auf der Registerkarte „Optionen“ die spezifischen Auswahlmöglichkeiten für die jeweilige Transformation einzugeben.

![Ein Formular zum Bearbeiten eines Parameterwerts, komplett mit Feldern für den Parameternamen, den Datentyp und den Wert.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-edit-transform-options.png)

Jede der Arbeitsmappentransformationen hat unterschiedliche Werte, die auf der Registerkarte „Optionen“ eingegeben werden müssen, und die Registerkarte hat je nach der Transformation, die Sie bearbeiten, unterschiedliche Bezeichnungen:

### Ersetzen der URL-Aktion

Ersetzen Sie einen Teil oder eine gesamte URL-Aktion innerhalb der Arbeitsmappe durch diese Transformation. Geben Sie auf der Registerkarte „Optionen“ den Text, der angepasst werden soll, und seinen Ersetzungswert ein. Die Ersetzungsfunktion ist für URL-Aktionen vorgesehen und überprüft nicht die gesamte Arbeitsmappen-XML.

![Zwei Textfelder mit den Beschriftungen „Übereinstimmung“ und „Ersatz“.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-action-url.png)

#### Beispiel:

URL: `www.exampledev.com`

Suchwert: `dev`

Ersetzungswert: `Prod`

Ergebnis: `www.exampleProd.com`

### Parameterwert festlegen

Definieren Sie einen neuen Parameter. Geben Sie auf der Registerkarte „Optionen“ den Namen des Parameters, den Datentyp aus dem Dropdown-Menü und den Wert ein.

![Ein Formular mit Feldern für einen Parameternamen, einen Datentyp und einen Wert.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-parameter.png)

### Bilder entfernen

Entfernen Sie alle Bilder (z.B. ein Wasserzeichen) in den ausgewählten Arbeitsmappen, indem Sie den Dateinamen auf der Registerkarte „Optionen“ eingeben. Es gibt ein zusätzliches Kontrollkästchen, um während der Migration eine Warnung zu erhalten, wenn kein Bild gefunden wird.

![Ein Textfeld mit der Bezeichnung „Dateiname“ und eine Warnmeldung, dass in der Arbeitsmappe keine passenden Bilder gefunden wurden.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-image-remove.png)

### QuickInfo-Befehle entfernen

Entfernen Sie alle QuickInfo-Befehle aus den ausgewählten Arbeitsmappen. Für diese Transformation gibt es keine zusätzlichen Optionen zu definieren.

### Bilder ersetzen

Ersetzen Sie Bilder, die in den ausgewählten Arbeitsmappen eingebettet sind. Geben Sie auf der Registerkarte "Optionen" den Dateinamen des aktuellen Bildes und den Dateinamen des Ersatzbildes ein. Sie können Bilder mithilfe eines lokalen Dateipfads oder einer URL ersetzen.

![Ein Textfeld mit der Bezeichnung „Dateiname“ und eine Warnmeldung, dass in der Arbeitsmappe keine passenden Bilder gefunden wurden.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-image-replace.png)

#### Beispiel:

Dateiname: `image.png`

URL des Ersatzbildes: `https://www.exampledev.com/replacementImage.png`

### Sichtbarkeit der Zoomsteuerung

Stellen Sie den Sichtbarkeitsmodus über das Dropdown-Menü ein: Automatisch, Beim Darüberfahren einblenden oder Ausblenden auf der Registerkarte „Optionen“.

![Ein Dropdown-Menü für den Sichtbarkeitsmodus mit der Auswahl „Automatisch“.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-zoom.png)

### Ersetzung einer Webseiten-URL

Ersetzen Sie einen Teil oder die gesamte URL einer Webseite, die in Dashboards verwendet wird, durch diese Transformation. Geben Sie auf der Registerkarte „Optionen“ den Text, der angepasst werden soll, und seinen Ersetzungswert ein.

![Zwei leere Textfelder mit den Beschriftungen „Match“ und „Replacement“](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-web-url-replace.png)

#### Beispiel:

URL: `www.exampledev.com`

Suchwert: `dev`

Ersetzungswert: `Prod`

Ergebnis: `www.exampleProd.com`

## Schritt 4: Datenquellentransformationen

Der nächste Schritt bei der Planung Ihrer Arbeitsmappen für die Unternehmensmigration sind Ihre Datenquellentransformationen. Er ist in seiner Funktion dem Schritt "Transformationen der Arbeitsmappe" ähnlich. Dies gilt für Datenquellen, die innerhalb der Arbeitsmappen verpackt sind. Veröffentlichte Datenquellen werden in einem anderen Prozessschritt behandelt.

![Eine Schaltfläche mit der Bezeichnung „Transformation hinzufügen“ mit einem Dropdown-Pfeil.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-transform-add-button.png)

Klicken Sie auf das Dropdown-Menü Transformation hinzufügen, und die folgenden Optionen werden angezeigt:

![Liste der Datenquellentransformationen einschließlich Ersetzung von Tabellennamen und Anpassungen der SQL-Einstellungen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-transform-datasource-add-list.png)

Wenn Sie eine der Datenquellen-Transformationen auswählen, wird das Fenster "Transformation bearbeiten" geöffnet, in dem Sie sie an die ausgewählten Datenquellen anpassen können. Alle Transformationen werden in der Reihenfolge durchgeführt, in der sie von oben nach unten aufgelistet werden.

Für alle verschiedenen Arten von Datenquellentransformationen gibt es zwei grundlegende Schritte. Der erste Schritt besteht darin, in den Abgleichskriterien für die gewünschte Datenquelle einzugeben. Je nachdem, welchen Verbindungstyp Sie auswählen, werden auf der Registerkarte Abgleichskriterien weitere Felder angezeigt.

![Schnittstelle zur Datenquellentransformation mit Feldern zum Festlegen neuer Verbindungswerte und Übereinstimmungskriterien.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-transform-datasource-edit-criteria.png)

Klicken Sie auf die Vorschau der Quellverbindungen, um alle Verbindungen zu finden, die den eingegebenen Kriterien entsprechen.

![Eine Tabelle, die eine Vorschau einer Datenquellentransformation anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-transform-preview.png)

Der zweite Schritt besteht darin, auf der Registerkarte „Optionen“ die spezifischen Auswahlmöglichkeiten für die jeweilige Transformation einzugeben.

![Benutzerdefinierte SQL-Einstellungsschnittstelle für Datenquellentransformationen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-transform-datasources-edit-options.png)

Jede der Transformationen der Datenquellen hat unterschiedliche Werte, die auf der Registerkarte „Optionen“ eingegeben werden müssen:

#### Berechnungsformel festlegen

Auf der Registerkarte "Optionen" können Sie die Berechnung für eine Spalte ersetzen.

![Ein Formular mit Feldern für einen Spaltennamen und eine Formel.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-transform-calc-set.png)

#### Verbindungsinformationen festlegen

Geben Sie auf der Registerkarte Neue Verbindungswerte die Authentifizierungsmethode und die Verbindungsdetails für die neue Datenquelle ein. Je nachdem, welchen Verbindungstyp Sie auswählen, erscheinen weitere Felder auf der Registerkarte.

**Veröffentlichte Datenquellen mit CMT ändern**

Wählen Sie ab Version 2022.1 den Verbindungstyp Tableau Server (Veröffentlichte Datenquelle) aus, um die veröffentlichte Datenquelle für eine Arbeitsmappe zu ändern. Dies kann die manuellen Schritte reduzieren, die beim Migrieren von Arbeitsmappen zwischen Tableau-Umgebungen erforderlich sind (z. B. das Heraufstufen von Inhalten von "Entwicklung" auf "Produktion").

Um die veröffentlichte Datenquelle zu ändern, wählen Sie eine Datenquelle aus dem Dropdown-Menü aus und geben Sie den Tableau-Benutzernamen zur Authentifizierung ein. Der Benutzer muss in der Ziel-Site vorhanden sein und über die Funktion zum Herstellen einer Verbindung für die veröffentlichte Datenquelle verfügen.

- Bei dateibasierten Datenquellen greifen Benutzer auf die Arbeitsmappe zu und sehen Daten basierend auf den Berechtigungen des jeweiligen Tableau-Benutzers.
- Bei allen anderen Datenquellen werden Benutzer beim Laden der Ansicht oder Arbeitsmappe zur Eingabe ihrer eigenen Datenbankanmeldeinformationen aufgefordert.

Wenn der Tableau-Benutzername nicht angegeben ist, können nur Benutzer mit der Connect-Funktion Daten in der Arbeitsmappe sehen.

![Ein Formular mit Feldern für die veröffentlichte Datenquelle und Ihren Tableau-Benutzernamen.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-transform-set-cx.png)

#### Benutzerdefinierte SQL festlegen

Geben Sie auf der Registerkarte Neue benutzerdefinierte SQL den Namen der benutzerdefinierten SQL-Abfrage, die Sie ändern möchten, bei Abfragenamen abgleichen ein. Der Abfragename muss mit dem benutzerdefinierten SQL-Abfragenamen aus der physischen Schicht der Datenquelle übereinstimmen. Wenn diese Namen nicht übereinstimmen, schlägt die Transformation fehl. Weitere Informationen über die Datenmodellierung und die physische Schicht finden Sie unter [Das Tableau-Datenmodell](https://help.tableau.com/current/server-linux/de-de/datasource_datamodel.htm).

Geben Sie nach Eingabe des Abfragenamens die gewünschte benutzerdefinierte SQL in das Textfeld ein. Beachten Sie, dass benutzerdefiniertes SQL bei unsachgemäßer Verwendung die Leistung Ihrer Arbeitsmappen negativ beeinflussen kann.

![Ein Textfeld mit der Beschriftung „Abfragename abgleichen“ und ein größeres Textfeld mit der Beschriftung „Benutzerdefiniertes SQL“.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-transform-set-custom-sql.png)

#### Extrakt entfernen

Es gibt keine Registerkarte „Optionen“ für diese Transformation. Geben Sie einfach in die Information Match Criteria ein, und der Extrakt wird während der Migration entfernt.

Darüber hinaus können Sie zu jeder der Transformationen Notizen im Abschnitt Comments auf der linken Seite des Fensters Edit Transformation eingeben.

#### Gespeicherte Anmeldeinformationen anwenden

Eingestellt in Version 2022.3. Verwenden Sie stattdessen die Datenquellentransformation "Verbindungsinformationen festlegen".

Geben Sie auf der Registerkarte "Optionen" den Tableau-Benutzernamen und den entsprechenden Benutzernamen der gespeicherten Anmeldeinformationen für die Datenverbindung ein. Sie können nur gespeicherte Anmeldeinformationen für vorhandene Datenverbindungen auf der Seite "Kontoeinstellungen" Ihrer Tableau-Site anwenden. Weitere Informationen finden Sie unter [Verwalten gespeicherter Anmeldeinformationen für Datenverbindungen](https://help.tableau.com/current/server-linux/de-de/manage_stored_credentials.htm).

![In zwei Textfeldern werden Sie nach einem Tableau-Benutzernamen und einem Benutzernamen für gespeicherte Anmeldeinformationen gefragt.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-datasource-transform-saved-credentials.png)

## Schritt 5: Veröffentlichungsoptionen

Der letzte Schritt in der Arbeitsmappenphase besteht darin, Veröffentlichungsoptionen auszuwählen und Transformationen für Tags, Extraktaktualisierungspläne und Berechtigungen zu erstellen.

![Veröffentlichungsoptionen für Arbeitsmappen, einschließlich Steuerelementen zum Überschreiben und Berechtigungseinstellungen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-publish-options.png)

#### Dashboard-Auswahlen zurücksetzen

Diese Option hebt die Auswahl aller Objekte auf Dashboards auf.

#### Neuere Arbeitsmappen überschreiben

Wenn dieses Kontrollkästchen aktiviert ist, wird eine Arbeitsmappe migriert, auch wenn sie eine Arbeitsmappe überschreibt, die gleichzeitig oder vor kürzerer Zeit erstellt wurde als die verschobene Arbeitsmappe.

#### Berechtigungen für Arbeitsmappen kopieren

Wenn diese Option ausgewählt ist, versucht das Migrationstool, die Berechtigungen für die Quellarbeitsmappe so genau wie möglich abzugleichen.

#### Extraktaktualisierungszeitpläne kopieren

Wenn diese Option ausgewählt ist, versucht das Migrationstool, die Aktualisierungszeitpläne für das Extrahieren der Zielarbeitsmappe so festzulegen, dass sie mit dem Namen der Quelle übereinstimmen.

**Hinweis:** Extraktaktualisierungszeitpläne können nicht in Tableau Cloud erstellt werden. Wenn das Ziel eine Tableau Cloud\-Site ist, steht diese Option nicht zur Verfügung. Weitere Informationen finden Sie unter [Migrationseinschränkungen](https://help.tableau.com/current/server-linux/de-de/cmt-migration_limitations.htm).

#### Eingebettete Anmeldeinformationen für Arbeitsmappen kopieren

Kopiert die eingebetteten Anmeldeinformationen für in Arbeitsmappen eingebettete Datenquellen. Nur verfügbar, wenn von Tableau Server- zu Tableau Cloud-Sites migriert wird. Weitere Informationen finden Sie unter [Migrieren von Arbeitsmappen und Datenquellen mit eingebetteten Anmeldeinformationen](https://help.tableau.com/current/server-linux/de-de/cmt-migration_embedded_credentials.htm).

**Hinweis:** Die Migration von eingebetteten Anmeldeinformationen für OAuth-Verbindungen wird vom CMT nicht unterstützt. Für das Migrieren von OAuth-Anmeldeinformationen auf die Ziel-Site verwenden Sie die Datenquellen-Transformation [Anmeldeinformationen festlegen](#plan_wkbk_data_trans).

#### Arbeitsmappenbesitzer kopieren

Kopiert die Einstellungen des Arbeitsmappenbesitzers vom Quellspeicherort, um den Arbeitsmappenbesitzer zuzuweisen. Wenn diese Option nicht ausgewählt ist, erhält der Benutzer des Content Migration Tools das Eigentum an der Arbeitsmappe am Zielspeicherort.

#### Benutzerzuordnungen anwenden

Wenden Sie Benutzerzuordnungen an, um das Eigentum an Inhalten zuzuweisen. Wählen Sie diese Option, wenn es Unterschiede in der Syntax des Benutzernamens am Zielspeicherorts gibt. Weitere Informationen finden Sie unter [Migrationspläne: Berechtigungen und Eigentum](https://help.tableau.com/current/server-linux/de-de/cmt-plan_users.htm).

### Option hinzufügen

Klicken Sie auf das Dropdown-Menü Add Option, um die verschiedenen Arten von Transformationen, die Sie hinzufügen können, anzuzeigen:

![Schnittstelle zum Hinzufügen von Veröffentlichungsoptionen für Arbeitsmappen, einschließlich Tag-Verwaltung und Berechtigungseinstellungen.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-pub-option-add.png)

Für alle verschiedenen Arten von Transformationen gibt es zwei grundlegende Schritte. Der erste Schritt besteht darin, Ihre Auswahl für die Transformation zu treffen. Wählen Sie in diesem Fall die Arbeitsmappe(n) aus, die Sie transformieren möchten. Der Auswahlbereich ähnelt dem Abschnitt Arbeitsmappenauswahl in der Planungsphase mit allen Funktionen des Optionsfelds Basisauswahl:Select/Unselect All, Refresh, Thumbnail Display, und List Display. Am Anfang der Liste können Sie Select All Arbeitsmappen auswählen. Mit dieser Option können Sie automatisch alle Arbeitsmappen für zukünftige Transformationen auswählen. Sie können auch das Anzeigefenster der Arbeitsmappe aktualisieren, um alle Änderungen oder Aktualisierungen der Quellsite anzuzeigen.

![Schnittstelle zum Hinzufügen von Tags für Arbeitsmappen mit Feldern zur Auswahl und Anwendung von Tags.](/tableau/current/de-de/server-linux/de-de/Img/cmt-plan-workbook-pub-option-add-tags.png)

Der zweite Schritt besteht darin, auf der Registerkarte „Optionen“ die spezifischen Auswahlmöglichkeiten für die jeweilige Transformation einzugeben. **Hinweis:** Die Registerkarte „Optionen“ hat unterschiedliche Bezeichnungen, je nachdem, welche Transformation Sie bearbeiten.

#### Tags hinzufügen

Dadurch können Sie der Arbeitsmappe einen oder mehrere Tags hinzufügen. Wenn Sie mit der Maus über ein zuvor eingegebenes Tag fahren, erscheint ein blaues "X", welches das Löschen ermöglicht.

![Ein Dialogfeld „Optionen bearbeiten“ mit Optionen zum Auswählen von Arbeitsmappen oder Hinzufügen eines Tags.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-tags-add.png)

#### Tags entfernen

Dadurch können Sie der Arbeitsmappe einen oder mehrere Tags hinzufügen. Wenn Sie mit der Maus über ein zuvor eingegebenes Tag fahren, erscheint ein blaues "X", welches das Löschen ermöglicht. Sie können das Tag auch aus den Quell- oder Zielarbeitsmappen entfernen.

![Ein Fenster zum Entfernen von Tags aus Arbeitsmappen.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-tags-remove.png)

#### Extraktaktualisierungszeitpläne anwenden

Hier können Sie die Aktualisierungszeitpläne für Zielextrakte auf die migrierten Arbeitsmappen anzuwenden. Die Liste der generierten Zeitpläne stammt vom Ziel.

**Hinweis:** Extraktaktualisierungszeitpläne können nicht in Tableau Cloud erstellt werden. Wenn das Ziel eine Tableau Cloud\-Site ist, steht diese Option nicht zur Verfügung. Weitere Informationen finden Sie unter [Migrationseinschränkungen](https://help.tableau.com/current/server-linux/de-de/cmt-migration_limitations.htm).

![Ein Dialogfeld mit Optionen zum Anwenden von Zeitplänen für die Extraktaktualisierung, einschließlich Monatsende, Samstag Nacht und frühmorgens an Wochentagen.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-sched-refresh.png)

#### Berechtigungen festlegen

Diese Transformation dient dazu, die Berechtigungen für die ausgewählten Arbeitsmappen zu bearbeiten. Geben Sie eine Gruppe oder einen Benutzer ein und klicken Sie dann auf Add. Passen Sie die Berechtigungen wie gewünscht an. Es gibt vier verschiedene Optionen: Sie können die Berechtigung zulassen (Allow ), die Berechtigung ablehnen (Deny ), die Berechtigung erben (Inherit) oder den Quellwert (Source Value) beibehalten.

![Ein Fenster, das Berechtigungen für eine Arbeitsmappe anzeigt.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-permissions-set.png)

#### Miniaturbild generieren als festlegen

Auf diese Weise können Sie den Benutzer oder die Gruppe festlegen, die nach der Migration zum Generieren benutzerspezifischer Daten in der Arbeitsmappen-Miniaturansicht verwendet werden sollen. Jede Option hat ein Dropdown-Menü, um den gewünschten Benutzer oder die gewünschte Gruppe auszuwählen.

![Ein Dialogfeld zum Generieren von Miniaturansichten als Benutzer oder Gruppe.](/tableau/current/de-de/server-linux/de-de/Img/ptd-plan-workbook-thumbnail-gen.png)

## Schritt 6: Weiter zum nächsten Schritt

Klicken Sie nach dem Auswählen Ihrer Arbeitsmappen und Einstellungen auf Next , um mit dem Abschnitt [Migrationspläne: Veröffentlichte Datenquellen](https://help.tableau.com/current/server-linux/de-de/cmt-plan_datasources.htm) der Planungsphase fortzufahren.

## Wer kann dies tun?

Tableau-Site-Benutzer mit einer Explorer-Rolle oder höher. Um Inhalte zu migrieren, müssen Sie über die Funktionen zum **Anzeigen** und **Herunterladen/Speichern einer Kopie** für Arbeitsmappen auf der Quellsite sowie zum **Anzeigen** und **Veröffentlichen** für Zielprojekte auf der Zielsite verfügen. Weitere Informationen finden Sie unter [Berechtigungen](https://help.tableau.com/current/server-linux/de-de/permissions.htm).