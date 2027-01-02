---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd06d9d575337fd1aeccc8c784a03fe85b29e8aa669184457fd2b0a66f91b6c1
title: Benachrichtigen von Benutzern zu erfolgreichen Schemaausführungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/prep_conductor_subscribe_to_flow.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/prep_conductor_subscribe_to_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7697652ca88fc5d4af6a571bdca198fcc01017c9bc072c9a920943527f399e7e
description: Configure email notifications for successful flow runs and subscriptions.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Benachrichtigen von Benutzern zu erfolgreichen Schemaausführungen

_Wird in Tableau Prep Builder ab Version 2021.4.1 und in Tableau Server und Tableau Cloud ab Version 2021.4 unterstützt. Datenmanagement ist erforderlich, um dieses Feature verwenden zu können._

Schemaeigentümer können E-Mail-Benachrichtigungen für sich selbst, einzelne Benutzer und Gruppen abonnieren, um Informationen zu geplanten Aufgaben für erfolgreiche Schemaausführungen zu erhalten. Die E-Mail enthält Links zu Daten innerhalb der Tableau-Umgebung. Und in Tableau Server können Sie optional auch die Details der Schemaausführung in angefügten Excel- und CSV-Dateien einfügen.

Schema-Subscriptions werden geplanten Aufgaben für Schemata hinzugefügt. Sie können Schema-Subscriptions einer vorhandenen Schemaaufgabe hinzufügen oder wenn Sie eine neue Schemaaufgabe erstellen. E-Mail-Benachrichtigungen werden gesendet, wenn die geplante Aufgabe erfolgreich abgeschlossen wurde.

## Konfigurieren der Site-Einstellungen für Schema-Subscriptions

Standardmäßig ist die Site-Einstellung Schema-Subscriptions für das Senden und Empfangen von E-Mail-Benachrichtigungen aktiviert.

![Die Site-Einstellung „Schema-Abonnements“ zeigt an, dass das Kontrollkästchen zum Senden und Empfangen von E-Mail-Benachrichtigungen aktiviert ist.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_subscribe_site.png)

- Die Option Benutzer dürfen E-Mails senden oder empfangen, die Schemaausgabedaten enthalten erlaubt es dem Schemaeigentümer, Benachrichtigungen zu erfolgreichen Schemaausführungen zu erhalten und für Benutzer und Gruppen zu abonnieren. Über die Benachrichtigungs-E-Mail können Benutzer auf die komplette Datenquelle zugreifen oder die Schemadetails in Tableau anzeigen.
- Nur Tableau Server (nicht empfohlen): Die Option CSV- und XLSX-Schemaausgabedateien anhängen ermöglicht es dem Schemaeigentümer, Dateien an Benachrichtigungs-E-Mails anzufügen. Die E-Mail-Empfänger müssen in Tableau-Server hinzugefügt werden; die Dateien enthalten jedoch die Datenquelle und können außerhalb des Tableau-Systems offen gelegt werden. Diese Option ist nur für On-Premise-Umgebungen verfügbar.

## Veröffentlichen des Schemas

Veröffentlichen Sie die Schemaausgabe entweder als Datei, Datenbanktabelle oder Datenquelle. Berücksichtigen Sie beim Speichern des Schemas die folgenden Punkte:

- (Nur On-Premise) Beim Veröffentlichen können Sie die Ausgabe als Datei oder als Datenbanktabelle speichern und als CSV- oder XLSX- Datei an die E-Mail anfügen lassen.
- Wenn Sie die Ausgabe als veröffentlichte Datenquelle veröffentlichen oder speichern, enthält die E-Mail-Benachrichtigung einen Link zu dem Schema in Tableau. Dateien können nicht an die E-Mail angefügt werden.
- Wenn Sie festlegen, dass die Ausgabe als Dateiausgabe gespeichert werden soll, müssen Sie eine Netzwerkfreigabe verwenden und der Ausgabe- und Eingabespeicherort müssen in einer Zulassungsliste eingetragen sein. Weitere Informationen finden Sie unter [Schritt 4: Liste der sicheren Eingabe- und Ausgabespeicherorte](https://help.tableau.com/current/server/de-de/prep_conductor_configure_network_shares.htm).
- Schema-Subscriptions werden unter Windows und Linux unterstützt. Die folgenden Einschränkungen gelten für Schemaabonnements unter Linux:
    
    - Dateiausgaben müssen an einen Windows-Server ausgegeben werden.
    - Verwenden Sie für Schemata, die in eine Datei ausgegeben werden, das UNC-Format für den Pfad: \\\\Server\\Pfad\\Dateiname. Verwenden Sie keinen lokalen Laufwerksbuchstaben.
    - Der bereitgestellte Pfad muss sich auf der Zulassungsliste befinden.
- Beim Anfügen von Dateien an eine E-Mail beträgt die Dateibeschränkung für Tableau Cloud ca. 25 MB. Wenn Sie einen vor Ort installierten Tableau Server verwenden, können Sie die Größe von Dateianhängen konfigurieren.

## Hinzufügen von Schema-Subscriptions

1. Wählen Sie als Besitzer des Schemas ein veröffentlichtes Schema in Tableau Server oder Tableau Cloud aus, dem Sie Subscriptions für E-Mail-Benachrichtigungen hinzufügen möchten.
2. Sie können einer neuen oder einer vorhandenen Aufgabe Subscriptions hinzufügen:
    - Wenn Sie einer neuen Aufgabe Subscriptions hinzufügen:
        1. Klicken Sie auf Geplante Aufgaben > Neue Aufgabe.
        2. Wählen Sie im Dialogfeld "Neue Aufgabe" in der Dropdown-Liste Zeitplan auswählen einen Zeitplan zum Ausführen des Schemas aus.
        3. Aktivieren Sie E-Mail senden, wenn fertig.

- Wenn Sie einer vorhandenen Aufgabe Subscriptions hinzufügen:
    1. Klicken Sie auf Subscriptions > Abonnieren.
    2. Wählen Sie im Dialogfeld Schema-Subscriptions hinzufügen in der Dropdown-Liste Häufigkeit einen Zeitplan aus.

4. Beginnen Sie mit der Eingabe des Namens des Benutzers bzw. der Gruppe im Feld Senden an, um das Feld aufzufüllen. Wählen Sie die Benutzer und Gruppen aus, denen eine Benachrichtigung gesendet werden soll.
    
    Benutzer und Gruppen müssen vom Administrator der Tableau-Umgebung hinzugefügt werden.
5. (Optional) Wenn Sie die Benachrichtigung ebenfalls erhalten möchten, aktivieren Sie das Kontrollkästchen An mich senden.
6. (Optional) Passen Sie im Feld Betreff die standardmäßige E-Mail-Betreffzeile für Benachrichtigungen zu Schemaausführungen an.
7. (Optional) Fügen Sie im Textfeld E-Mail-Nachricht Informationen über die Schemaausführung hinzu.
8. Klicken Sie auf Ausgabedaten einschließen und wählen Sie den Typ von Ausgabe aus, der in die E-Mail aufgenommen werden soll.

- In Tableau Server: Wenn Sie Ihr Schema als eine Datei- oder Datenbanktabellenausgabe veröffentlicht haben, können Sie festlegen, dass CSV- oder XLSX-Dateien, die die Datenquelle enthalten, an die E-Mail angefügt werden sollen. Dies wird nicht empfohlen, da Daten auf diese Weise außerhalb des Tableau-Systems offen gelegt werden können.
![Das Kontrollkästchen, um die Datenquelle als Anlage einzuschließen, wenn die Schemaausgabe als Datei oder in einer Datenbanktabelle veröffentlicht wird.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_subscribe_text_out.png)- Wenn Sie Ihr Schema als Datenquelle veröffentlicht haben, können Sie den Link zu der Datenquelle mit einschließen. Das Anfügen von Dateien an die E-Mail wird nicht unterstützt.
![Das Kontrollkästchen zum Einschließen des Links zur Datenquelle, wenn die Schemaausgabe als Datenquelle veröffentlicht wird.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_subscribe_pub_data.png)

10. Wenn Sie einer vorhandenen Aufgabe ein Subscription hinzufügen, klicken Sie auf "Abonnieren".

## Kündigen eines Schema-Subscriptions

Gehen Sie wie folgt vor, um E-Mail-Benachrichtigungen abzubestellen.

1. Klicken Sie unten in der automatisierten E-Mail auf Abbestellen.
2. Melden Sie sich als Schemaeigentümer in Tableau Server oder Tableau Cloud an. Klicken Sie oben auf der Seite auf das Symbol Benachrichtigungen.
3. Erweitern Sie das Menü … und wählen Sie dann Benachrichtigung entfernen aus.

Um das Subscription als Schemaeigentümer abzubestellen und zu entfernen, gehen Sie wie folgt vor.

1. Klicken Sie auf Subscriptions.
2. Öffnen Sie das veröffentlichte Schema in Tableau Server oder Tableau Cloud.
3. Klicken Sie in der Liste der Schema-Subscriptions auf das Auswahlfeld für das Schema, das Sie abbestellen möchten.
4. Wählen Sie Aktionen > Abbestellen aus.

![Das Aktionsmenü der Registerkarte „Abonnements“ zeigt die Option „Abonnement kündigen“.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_subscribe_unsbscribe.png)

## Anzeigen von Subscriptions

Sie können Ihre aktuellen Schema-Subscriptions in Tableau Server oder Tableau Cloud anzeigen.

- Eine Liste Ihrer aktuellen Subscriptions sehen Sie auf der Registerkarte Subscriptions auf der Seite Übersicht des Schemas.
- Auf der Registerkarte Subscriptions auf der Seite Aufgaben können Sie die Liste der Subscriptions zusammen mit den Subscriptions für Arbeitsmappen anzeigen.

## Wiederaufnehmen ausgesetzter Schema-Subscriptions

Manchmal schlagen Subscriptions aufgrund eines Problems mit dem Schema fehl. Wenn bei einem Subscription häufiger als fünfmal ein Fehler auftritt, werden Sie per E-Mail benachrichtigt, dass Ihre geplante Schemaaufgabe ausgesetzt wurde.

Wenn eine geplante Schemaaufgabe fehlschlägt, wird dies auf der Übersichtsseite des Schemas angezeigt.

![Die Schema-Übersichtsseite zeigt die Details zu einem Schema-Ausführungsvorgang an, einschließlich Ausgabeschritt, Ausgabename, Status, Zeitplan und Fehlern.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_subscribe_overview.png)

Es gibt mehrere Möglichkeiten, eine angehaltene Schemaaufgabe wieder fortzusetzen. Wenn Sie der Schemaeigentümer sind:

- Im Bereich "Eigene Inhalte" von Tableau-Webseiten wird in der Spalte "Letzte Aktualisierung" ein Symbol angezeigt, das darauf hinweist, dass das Subscription ausgesetzt wurde. Wählen Sie ... > Geplante Aufgaben fortsetzen aus, um den Vorgang wieder fortzusetzen.
    
    ![Die Menüoptionen zum Fortsetzen einer angehaltenen Schema-Aufgabe mit hervorgehobener Option „Geplante Aufgaben fortsetzen“.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_subscription_resume.png)
- Auf der Seite "Geplante Aufgaben" wird in der Spalte "Letzte Aktualisierung" ein Symbol angezeigt, das darauf hinweist, dass das Subscription ausgesetzt wurde. Wählen Sie das Schema aus und klicken Sie dann auf Aktionen > Fortsetzen.![Das Aktionsmenü der Registerkarte „Geplante Aufgaben“ zeigt die Option „Fortsetzen“.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_subscribe_resume_task.png)

## Zugreifen auf die Schemadaten in einer Benachrichtigungs-E-Mail

Je nachdem, wie die Schemabenachrichtigung konfiguriert wurde, können Sie auf die Datenquelle und Dateianhänge in der Benachrichtigungs-E-Mail zugreifen.

- Klicken Sie auf "Schema anzeigen", um das Schema in Tableau Server oder Tableau Cloud zu öffnen.
- Klicken Sie auf die angefügte Datei, um die Schemadaten anzuzeigen.

![Eine E-Mail-Benachrichtigung, die die erfolgreiche Ausführung eines Schemas bestätigt. Die E-Mail enthält Details zum Schema, seiner Datenquelle und dem Absender.](/tableau/current/de-de/server-linux/de-de/Img/prep_conductor_subscribe_email.png)

### Wer kann dies tun?

- Schemaeigentümer können für Schemata, die ihnen gehören, Subscriptions für Schemabenachrichtigungen erstellen.
- Um Benachrichtigungen zu erhalten, müssen Benutzer und Gruppen vom Administrator der Tableau-Umgebung hinzugefügt werden.

Weitere Informationen finden Sie in den folgenden Artikeln:

- Windows: [Festlegen der Site-Rollen von Benutzern](https://help.tableau.com/current/server/de-de/users_site_roles.htm) und [Inhaltsberechtigungen und Eigentum](https://help.tableau.com/current/server/de-de/permissions.htm).
- Linux: [Festlegen der Site-Rollen von Benutzern](https://help.tableau.com/current/server-linux/de-de/users_site_roles.htm) und [Inhaltsberechtigungen und Eigentum](https://help.tableau.com/current/server-linux/de-de/permissions.htm).