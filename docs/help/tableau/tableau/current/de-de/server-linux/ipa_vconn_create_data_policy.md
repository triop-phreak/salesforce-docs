---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cef645f041bb69753c7f99b195bd94ea3f707f24a55d26c39e92d1aa82897fd6
title: Erstellen und Testen von Datenrichtlinien
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/ipa_vconn_create_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/ipa_vconn_create_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f927b98f9ef2a73b7525d92779e4dc7dbf4e1e15494b02f363899c99bdff25db
description: Quick help on creating and testing data policies in a virtual connection.
products:
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen und Testen von Datenrichtlinien

Verwenden Sie eine Datenrichtlinie, um Daten in jeder Ansicht, Datenquelle oder jedem Schema zu filtern, die bzw. das die virtuelle Verbindung verwendet. Verwenden Sie eine Spalte in einer Richtlinientabelle oder einer Berechtigungstabelle, um die Daten so zu filtern, dass nur die Daten angezeigt werden, die ein Benutzer sehen soll.

- **Richtlinientabelle** – die gefilterten Tabellen.
- **Richtlinienspalte** – Spalte, die zum Filtern der Daten verwendet wird.
- **Berechtigungstabelle** – eine Tabelle mit einer Spalte, die Sie zum Filtern der Daten verwenden können. Wird verwendet, wenn Richtlinientabellen keine Richtlinienspalte enthalten.

Hinzufügen von Tabellen zur Richtlinie

So erstellen Sie eine Datenrichtlinie:

1. Klicken ![die Schaltfläche "Neue Richtlinie erstellen"](/tableau/current/de-de/server-linux/de-de/Img/ipa_Create_New_Policy_btn.png)
2. Klicken Sie auf der Registerkarte auf den Standardnamen, um die Richtlinie umzubenennen.
3. Doppelklicken Sie auf den Tabellennamen im linken Fensterbereich, um der Datenrichtlinie Tabellen hinzuzufügen.

[Gesamtes Thema lesen](https://help.tableau.com/current/server-linux/de-de/dm_vconn_create_conn.htm#select-tables-to-include-in-the-connection)

Zuordnen von Tabellenspalten

Ordnen Sie für jede Richtlinientabelle eine Spalte in der Richtlinientabelle entweder einer Richtlinienspalte oder einer Berechtigungstabelle zu.

### Zuordnen zu einer Richtlinienspalte

1. Klicken Sie auf ![Die Schaltfläche "Spalte zur Karte hinzufügen".](/tableau/current/de-de/server-linux/de-de/Img/ipa_vconn_add_col_map_btn.png), um eine oder mehrere Spalten hinzuzufügen, die zum Filtern von Daten verwendet werden sollen.
2. Legen Sie einen Namen für die Richtlinienspalte fest. Diesen Namen werden Sie in der Richtlinienbedingung verwenden.
3. Verwenden Sie für jede Richtlinientabelle das Dropdown-Menü, um die Tabellenspalte auszuwählen, die der Richtlinienspalte zugeordnet ist.
4. Wiederholen Sie diesen Vorgang für alle Richtlinienspalten, die Sie in der Richtlinienbedingung verwenden möchten.

**Schneller Clip:** Ordnen Sie eine Tabellenspalte einer Richtlinienspalte zu und schreiben Sie eine Richtlinienbedingung für eine Datenrichtlinie, die Rechnungen nach Verkäufer filtert.

Your browser does not support the video tag.

[Gesamtes Thema lesen](https://help.tableau.com/current/server-linux/de-de/dm_vconn_create_rlspolicy.htm#filter-with-a-policy-column-from-a-policy-table)

### Zuordnen zu einer Berechtigungstabelle

1. Wählen Sie die Berechtigungstabelle aus, ziehen Sie sie nach rechts und legen Sie sie auf Als Berechtigungstabelle hinzufügen ab. Sie können eine Tabelle aus einer beliebigen Verbindung oder Datenbank als zentrale Berechtigungstabelle verwenden, die Tabellen in vielen anderen Datenbanken absichert.
2. Klicken Sie für jede Richtlinientabelle auf das Dropdown-Menü und wählen Sie die Spalten aus, um die Richtlinientabelle der Berechtigungstabelle zuzuordnen.

**Schneller Clip:** Ordnen Sie eine Berechtigungstabelle (mit den Spalten "EmployeeId" und "Full Name") den Spalten der Richtlinientabelle zu und schreiben Sie eine Richtlinienbedingung für die Datenrichtlinie.

Your browser does not support the video tag.

[Gesamtes Thema lesen](https://help.tableau.com/current/server-linux/de-de/dm_vconn_create_rlspolicy.htm#filter-with-policy-column-from-an-entitlement-table)

Schreiben einer Richtlinienbedingung

Eine Richtlinienbedingung ist eine Berechnung, die häufig eine Benutzerfunktion verwendet, um den Zugriff auf Zeilenebene zu definieren. Weitere Informationen zu [Benutzerfunktionen](https://help.tableau.com/current/pro/desktop/de-de/functions_functions_user.htm) finden Sie in der Online-Hilfe.

Eine Richtlinienbedingung:

- Ist in einer Datenrichtlinie erforderlich.
- Muss als wahr oder falsch ausgewertet werden.
- Zeigt Zeilen an, wenn die Richtlinienbedingung erfüllt ist.

Beispiel:

`FULLNAME() = [EmployeeName]`

[Gesamtes Thema lesen](https://help.tableau.com/current/server-linux/de-de/dm_vconn_create_rlspolicy.htm#write-a-policy-condition)

Testen einer Datenrichtlinie mithilfe der Funktion "Vorschau als Benutzer"

Testen Sie Ihre Richtlinie, um die Daten so zu sehen, wie der Benutzer sie sieht, und um sicherzustellen, dass Ihre Richtlinie wie erwartet funktioniert.

1. Wählen Sie eine Tabelle aus.
2. Wählen Sie im Abschnitt Tabellendetails die Option ![Ein Kontrollkästchen mit der Bezeichnung "Mit angewendeter Richtlinie".](/tableau/current/de-de/server-linux/de-de/Img/ipa_vconns_with_policy_applied.png)
3. Klicken Sie auf Vorschau als Benutzer, wählen Sie eine Gruppe (optional) und einen Benutzer aus.
4. Überprüfen Sie, ob die Richtlinie die richtigen Daten für diesen Benutzer in den Tabellendetails anzeigt.
5. Wiederholen Sie diesen Vorgang bei Bedarf für weitere Benutzer.

[Gesamtes Thema lesen](https://help.tableau.com/current/server-linux/de-de/dm_vconn_test_preview.htm)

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

## Zugehörige Aufgaben

[Über den Editor für virtuelle Verbindungen](https://help.tableau.com/current/server-linux/de-de/ipa_vconn_about_editor.htm)

[Hinzufügen von Tabellen zu der Verbindung](https://help.tableau.com/current/server-linux/de-de/ipa_vconn_add_tables.htm)

[Über Datenrichtlinien](https://help.tableau.com/current/server-linux/de-de/ipa_vconn_about_data_policy.htm)

Sie finden nicht, was Sie suchen?

Sehen Sie sich online die [gesamte Tableau-Hilfe](https://www.tableau.com/de-de/support/help) an.