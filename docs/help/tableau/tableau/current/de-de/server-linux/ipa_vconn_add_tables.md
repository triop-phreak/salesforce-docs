---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58f4c0e17d71e39e13ee10c299213ee6bf83f91c09e9613608ff158cab8cb238
title: Hinzufügen von Tabellen zu der Verbindung
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e7ee183a6a42c4ef4ca90a9ab045648bb369d0389be12409c6d41edb9efc0f0
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Hinzufügen von Tabellen zu der Verbindung

Führen Sie auf der Registerkarte Tabellen Folgendes durch:

Hinzufügen von Tabellen zu der Verbindung

**Hinzufügen von Tabellen**

Wählen Sie eine Option:

- Wählen Sie die gewünschten Tabellen auf der linken Seite unter **Tabellen** aus und ziehen Sie sie auf die Registerkarte **Tabellen** auf der rechten Seite, oder doppelklicken Sie auf ihre Namen . Fügen Sie eine Berechtigungstabelle hinzu, falls Sie eine verwenden.
- Wählen Sie ![Schaltfläche "Neue benutzerdefinierte SQL"](/tableau/current/de-de/server-linux/de-de/Img/ipa_New_Custom_SQL_btn.png), um ein benutzerdefiniertes Tabellenschema zu erstellen, oder wählen Sie für eine vorhandene Tabelle In benutzerdefiniertes SQL konvertieren und verwenden Sie sie als Ausgangspunkt für benutzerdefiniertes SQL.

Wählen Sie ![Das Symbol "Daten aktualisieren" in der Symbolleiste des Editors für virtuelle Verbindungen](/tableau/current/de-de/server-linux/de-de/Img/ipa_vconns_refresh_icon.png), um die neuesten Daten aus der Datenbank für alle Verbindungen abzurufen.

**Anzeigen und Bearbeiten von Tabellendetails**

1. Wählen Sie auf der Registerkarte Tabellen eine Tabelle aus.
2. Wählen Sie im Abschnitt Tabellendetails einen Spaltenwert aus, um Änderungen wie das Ausblenden oder Umbenennen einer Spalte vorzunehmen oder den Datentyp zu ändern.

Auswählen von Live- oder Extrakt-Modus für Tabellen

Setzen einzelner Tabellen in den Live- oder den Extrakt-Modus:

- Nur live – Wird direkt aus der Datenbank abgefragt. ("Live" ist die Standardeinstellung).
- Nur Extrakt – Extrahiert und in Tableau gespeichert.

Wählen Sie unter "Tabellen" die Tabelle(n) aus, deren Modus Sie ändern möchten, und wählen Sie Aktionen und dann Zu Live wechseln oder Zu Extrakt wechseln aus.

- Wählen Sie Ausstehende Extrakte erstellen, um Extrakte zu erstellen, oder Alle Extrakte aktualisieren, um sie nach der Erstellung zu aktualisieren.
- Wählen Sie für eine Tabelle das Aktionsmenü (...) > Einstellungen extrahieren aus, um den Extrakt für die inkrementelle Aktualisierung zu konfigurieren.
- Planen Sie Extraktaktualisierungen auf der Seite für die virtuelle Verbindung ein, nachdem Sie die Verbindung veröffentlicht haben.  
    [Thema zum Planen von Extrakten lesen](https://help.tableau.com/current/server-linux/de-de/dm_vconn_extract.htm)

Festlegen des Sichtbarkeitsstatus einer Tabelle

Verwenden Sie den Schalter Sichtbarkeit, um Tabellen für Benutzer anzuzeigen oder auszublenden.

![Häkchen bedeutet Einblenden](/tableau/current/de-de/server-linux/de-de/Img/ipa_vconn_check_mark_show.png) Benutzer können Tabellendaten sehen. Erstellen Sie eine Richtlinie, um zu steuern, welche Daten Benutzer sehen können. ("Sichtbar" ist die Standardeinstellung).

![X bedeutet Ausblenden](/tableau/current/de-de/server-linux/de-de/Img/ipa_vconn_x_hide.png) Benutzer können keine Tabellendaten sehen. Sie können ausgeblendete Tabellen in einer Datenrichtlinie und als Berechtigungstabelle verwenden.

Anzeigen von Tabellendetails

Wâhlen Sie oben auf der Registerkarte Tabellen eine Tabelle, um deren Details unten anzuzeigen.

Legen Sie mithilfe der folgenden Symbole fest, welche Tabelleninformationen angezeigt werden sollen:

![Das Tag-Symbol steht für den Spaltendatentyp.](/tableau/current/de-de/server-linux/de-de/Img/ipa_Tag_16px_medium.png) Datentyp für jede Spalte.

![Das Tabellensymbol stellt Spaltenbeispieldaten dar.](/tableau/current/de-de/server-linux/de-de/Img/ipa_Table_16px_medium.png) Beispieldaten für jede Spalte.

![Das Profilsymbol repräsentiert den Spaltenwertebereich.](/tableau/current/de-de/server-linux/de-de/Img/ipa_Panes_show_16px_medium.png) Bereich der Werte in einem Histogramm für jede ausgewählte Spalte.

**Schneller Clip**: Zeigen Sie Ihre Tabellendetails an.

Your browser does not support the video tag.

Zeigen Sie Verknüpfte Schlüssel an, indem Sie ![Tabellensymbol](/tableau/current/de-de/server-linux/de-de/Img/ipa_Table_16px_medium.png) auswählen. Dann können Sie sehen, welche Spalten mit anderen Tabellen verknüpft sind. Verknüpfte Schlüssel sind nur sichtbar, wenn Datenbanken über Primär- und Fremdschlüsselinformationen verfügen.

Veröffentlichen der Verbindung und Festlegen von Berechtigungen

### Speichern eines Entwurfs oder Veröffentlichen einer Verbindung

Ihre Verbindung wird während der Arbeit automatisch als Entwurf gespeichert. Speichern Sie den Entwurf manuell, indem Sie auf ![Symbol "Speichern"](/tableau/current/de-de/server-linux/de-de/Img/ipa_Save_16px_medium.png) klicken.

Um eine neue virtuelle Verbindung mit anderen Benutzern zu teilen, müssen Sie sie veröffentlichen.

1. Klicken Sie auf ![Schaltfläche "Veröffentlichen“](/tableau/current/de-de/server-linux/de-de/Img/ipa_vconn_publish_btn.png) rechts oben im Editor.
2. Geben Sie einen Namen für die Verbindung in das Feld Name ein.
3. Wählen Sie ein Projekt aus, in dem die Verbindung gespeichert werden soll.
4. Klicken ![Schaltfläche "Veröffentlichen“](/tableau/current/de-de/server-linux/de-de/Img/ipa_vconn_publish_btn.png)

Wenn Sie eine vorhandene Verbindung bearbeiten, bleibt diese in ihrem aktuellen veröffentlichten Status für Benutzer verfügbar.

- Um Aktualisierungen in einem Entwurf zu speichern, klicken Sie auf ![Symbol "Speichern"](/tableau/current/de-de/server-linux/de-de/Img/ipa_Save_16px_medium.png).
- Um die aktualisierte Verbindung für Benutzer verfügbar zu machen, klicken Sie auf ![Schaltfläche "Veröffentlichen“](/tableau/current/de-de/server-linux/de-de/Img/ipa_vconn_publish_btn.png)

### Festlegen von Berechtigungen, damit andere die Verbindung verwenden können

Sie haben die Verbindung veröffentlicht und sind nun bereit, dass diese von anderen verwendet werden kann. Setzen Sie dazu die Funktion Verbinden auf Erlaubt.

1. Navigieren Sie zu der virtuellen Verbindung.
2. Öffnen Sie das Menü "Aktionen" (...) und klicken Sie auf Berechtigungen.
3. Aktivieren Sie das Kontrollkästchen unter dem Symbol "Verbinden", damit allen Benutzern das Herstellen einer Verbindung erlaubt ist.
    
    ![Kontrollkästchen für die Funktion "Verbinden" unterhalb von "Berechtigungsregeln"](/tableau/current/de-de/server-linux/de-de/Img/ipa_vconn_connect_capability.png)
4. Klicken Sie auf Speichern.

[Thema zu Veröffentlichen und Berechtigungen lesen](https://help.tableau.com/current/server-linux/de-de/dm_vconn_publish_save.htm)

[Thema zu virtuellen Verbindungen lesen](https://help.tableau.com/current/server-linux/de-de/dm_vconn_create_conn.htm)

## Zugehörige Aufgaben

[Über den Editor für virtuelle Verbindungen](https://help.tableau.com/current/server-linux/de-de/ipa_vconn_about_editor.htm)

[Über Datenrichtlinien](https://help.tableau.com/current/server-linux/de-de/ipa_vconn_about_data_policy.htm)

[Erstellen und Testen von Datenrichtlinien](https://help.tableau.com/current/server-linux/de-de/ipa_vconn_create_data_policy.htm)

Nicht gefunden, was Sie brauchen?

Sehen Sie sich online die [gesamte Tableau-Hilfe](https://www.tableau.com/de-de/support/help) an.