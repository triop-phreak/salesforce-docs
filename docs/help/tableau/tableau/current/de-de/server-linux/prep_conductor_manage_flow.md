---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cb2df63efbb836f04083396273563990382c37806e7d0b7acf254810f9c91108
title: Verwalten eines Schemas
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/prep_conductor_manage_flow.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/prep_conductor_manage_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 982e2f4964d6aa846206ca8da41087e708ad3f8a47884eb796c232feff284eda
description: Manage published flows on Tableau Server or Tableau Cloud.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten eines Schemas

Die in Tableau Server oder Tableau Cloud veröffentlichten Schemata können Sie verwalten und nach Bedarf ändern. In diesem Thema werden die verschiedenen Verwaltungsaktionen für Schemata beschrieben.

**Hinweis**: Der Inhalt in diesem Thema gilt sowohl für Tableau Server als auch für Tableau Cloud, Ausnahmen werden speziell erwähnt.

## Verwalten Ihrer Schemata

**Zur Verwaltung Ihrer Schemata können Sie die nachfolgenden Aktionen ausführen:**

- **Schemata erstellen:** Seit Version 2020.4 können Sie als Creator Schemata direkt im Web erstellen. Klicken Sie auf der Startseite auf Erstellen > Schema oder auf der Seite Erkunden auf Neu > Schema. Weitere Informationen finden Sie unter [Tableau Prep im Web](https://help.tableau.com/current/server-linux/de-de/prep_web_auth.htm).
- **Schemata bearbeiten:** Seit Version 2020.4 können Sie als Creator Schemata direkt im Web bearbeiten. Navigieren Sie zur Liste der Schemata, wählen Sie Aktionen aus und klicken Sie auf Schema bearbeiten, oder öffnen Sie ein Schema und klicken Sie auf die Schaltfläche Bearbeiten.
    
    Wenn Sie ein Schema bearbeiten, werden die Änderungen in einen Entwurfszustand versetzt. Wenn Sie fertig sind, veröffentlichen Sie Ihr Schema, um Ihre Änderungen zu übernehmen, und erstellen Sie eine neue Version des Schemas. Weitere Informationen finden Sie unter [Automatisches Speichern und Arbeiten mit Entwürfen](https://help.tableau.com/current/server-linux/de-de/prep_web_auth.htm#autosave).
    
    Sie können die Datenverbindung bearbeiten, indem Sie die Menüoption Verbindung bearbeiten aus der Ansicht Verbindungen und dann das Menü Aktionen (…) für die Datenquelle verwenden. Die neue Verbindung wird gespeichert und beim nächsten Ausführen des Schemas in Tableau Prep Conductor verwendet. Wenn Sie das Schema jedoch zum Anzeigen öffnen, bleibt die ursprüngliche Verbindung bestehen und wird nicht aktualisiert, bis Sie das Schema bearbeiten, den Connector aktualisieren und ihn erneut veröffentlichen.
    
    Wenn Sie das Schema öffnen, bearbeiten und erneut veröffentlichen, ohne die ursprüngliche Verbindung zu ändern, werden alle Verbindungsänderungen, die mit dem Menü Verbindung bearbeiten durchgeführt wurden, überschrieben und durch die ursprüngliche Verbindung ersetzt.
- **Hochladen von Schemas** (Version 2026.2.4 und höher): Als Creator können Sie eine Schemadatei von der Startseite oder der Erkunden-Seite in Tableau Cloud hochladen, genau wie Tableau-Arbeitsmappen. Die Einbettung von Anmeldeinformationen wird derzeit nicht unterstützt. Nachdem das Schema hochgeladen wurde, können Sie entweder die Verbindung oder das Schema bearbeiten und mit den eingebetteten Anmeldeinformationen erneut veröffentlichen.
    
    Wenn Sie ein Schema hochladen, dessen Ausgabe für einen anderen Server konfiguriert ist, müssen Sie nach dem Hochladen die Ausgabeeinstellungen so anpassen, dass sie auf das richtige Projekt auf dem neuen Server verweisen, bevor Sie das Schema ausführen.
- **Schemata ausführen:** Als Creator können Sie – zusätzlich zur Erstellung von geplanten Schemaaufgaben, die zu einem bestimmten Zeitpunkt ausgeführt werden – ein Schema auch manuell ausführen. Explorer-Benutzer (kann veröffentlichen) können ebenfalls Schemata ausführen, wenn der Serveradministrator diese Berechtigung erteilt hat.
- **Hinweis**: Datenmanagement ist nicht erforderlich, um Schemata manuell auszuführen, sondern zum Planen der Ausführung von Schemata.
- Navigieren Sie zur Liste der Schemata, wählen Sie die Schemata aus, die Sie ausführen möchten, wählen Sie Aktionen aus und klicken Sie auf Jetzt ausführen.
- **Tag:** Tags sind Schlüsselwörter für Schemata zur Erleichterung der Suche, Filterung und Kategorisierung von Inhalten. Autoren können einem Schema bei dessen Veröffentlichung Tags hinzufügen. Aber Sie können auch jeder Arbeitsmappe, Ansicht oder Datenquelle, auf die Sie Zugriff haben, Tags hinzufügen und Sie können jedes von Ihnen hinzugefügte Tag auch wieder löschen. Auch einer Schemataliste können Sie Tags hinzufügen.
    
    Navigieren Sie zur Liste der Schemata, wählen Sie die Elemente aus, die Sie taggen möchten, wählen Sie Aktionen aus und klicken Sie auf Tag. Auf diese Weise können Sie auch ein einzelnes Schema taggen. Öffnen Sie das Schema von der Registerkarte "Übersicht", wählen Sie Aktionen aus und klicken Sie auf Tag.
- **Besitzer ändern:** Administratoren und Schemabesitzer können Besitzer in jeden beliebigen Creator auf ihrer Site ändern. Bis Version 2025.1 konnten sie den Besitzer nur auf sich selbst ändern. Weitere Informationen finden Sie unter [Verwalten des Inhaltsbesitzrechts](https://help.tableau.com/current/online/de-de/owner.htm?).
- **Berechtigungen:** Sie können Berechtigungen für Benutzer festlegen, beispielsweise, ob Benutzer Bearbeitungsaktionen wie Speichern, Herunterladen, Verschieben in ein anderes Projekt und Löschen ausführen dürfen. Außerdem können Sie angeben, wer ein Schema anzeigen und ausführen darf.
- **Herunterladen:** Sie können ein Schema herunterladen, um es in Tableau Prep Builder anzuzeigen oder zu ändern. Zum Herunterladen eines Schemas benötigen Sie die Berechtigung zum Herunterladen. Als Eigner verfügen Sie standardmäßig über diese Berechtigung, aber eventuell möchten Sie diese Berechtigung auch anderen Benutzern zuweisen.
- **Revisionsverlauf:** Wenn Sie ein Schema bearbeiten und es mit demselben Namen erneut im gleichen Projekt veröffentlichen, wird eine neue Version des Schemas erstellt. Den Revisionsverlauf können Sie über das Menü "Aktionen" anzeigen. Schemaeigner verfügen über die Berechtigung, eine frühere Version ihres Schemas wiederherzustellen.
- **Verschieben:** Sie können Schemata zwischen Projekten verschieben. Benutzer benötigen hierzu die Berechtigung zum Verschieben. Als Schemaeigner verfügen Sie standardmäßig über diese Berechtigung. Sie können sie aber auch anderen Benutzern zuweisen.
- **Umbenennen:** Sie können ein Schema umbenennen. Benutzer benötigen hierzu die Berechtigung zum Speichern. Als Schemaeigner verfügen Sie standardmäßig über diese Berechtigung. Sie können sie aber auch anderen Benutzern zuweisen.
- **Löschen:** Sie können ein Schema löschen. Benutzer benötigen hierzu die Berechtigung zum Löschen. Als Schemaeigner verfügen Sie standardmäßig über diese Berechtigung. Sie können sie aber auch anderen Benutzern zuweisen. Seit Version 2025.3 können Sie gelöschte Schemata wieder aus dem Papierkorb holen. Weitere Informationen finden Sie unter [Wiederherstellen gelöschter Schemata](https://help.tableau.com/current/prep/de-de/prep_save_share.htm#recover-deleted-flows).

### Wer kann dies tun?

Tableau Server-Administrator

**Kann folgende Aufgaben für alle Sites ausführen:**

- Erstellen von Schemata
- Bearbeiten veröffentlichter Schemata
- Hochladen von Schemas
- Anzeigen einer Liste aller Entwurfsschemata
- Schemata ausführen
- Schemata löschen
- Papierkorb aktivieren und konfigurieren
- Wiederherstellen gelöschter Schemata
- Schemata herunterladen
- Eigner ändern
- Berechtigungen ändern
- Projekt ändern
- Tags hinzufügen/entfernen
- Beschreibung ändern
- Namen ändern
- Schemaaufgabe aktualisieren
- Schemaaufgabe löschen
- Schemaaufgabe erstellen\*
- Versionsverwaltung\*

\* Für diese Aktionen gelten einige zusätzliche Bedingungen:

- Für die Erstellung einer Schemaaufgabe:
    
    - Ein Schematazeitplan muss vorhanden sein. In Tableau Server können nur Serveradministratoren einen Zeitplan erstellen. In Tableau Cloud können Benutzer, die über Berechtigungen zum Planen von Schemaaufgaben verfügen, einen benutzerdefinierten Zeitplan erstellen. Weitere Informationen finden Sie unter [Planen von Schemaaufgaben](https://help.tableau.com/current/online/de-de/prep_conductor_schedule_flow_task.htm).
    - Das Schema muss mindestens einen Ausgabeschritt enthalten.
    - Die Schemaversion muss mit der Tableau Server-Version kompatibel sein.
- Versionsverwaltung:
    
    - Auf der Site muss der Versionsverlauf aktiviert sein.
    - Die Benutzerrolle darf in das Projekt veröffentlichen.

Tableau Site-Administrator

**Kann folgende Aufgaben für Schemata ausführen, die auf Sites veröffentlicht sind, deren Site-Administrator er ist:**

- Erstellen von Schemata
- Bearbeiten veröffentlichter Schemata
- Hochladen von Schemas
- Anzeigen einer Liste aller Entwurfsschemata
- Schemata ausführen
- Schemata löschen
- Papierkorb aktivieren und konfigurieren
- Wiederherstellen gelöschter Schemata
- Schemata herunterladen
- Eigner ändern
- Berechtigungen ändern
- Projekt ändern
- Tags hinzufügen/entfernen
- Beschreibung ändern
- Namen ändern
- Schemaaufgabe aktualisieren
- Schemaaufgabe löschen
- Schemaaufgabe erstellen\*
- Versionsverwaltung\*

\* Für diese Aktionen gelten einige zusätzliche Bedingungen:

- Für die Erstellung einer Schemaaufgabe:
    
    - Ein Schematazeitplan muss vorhanden sein. In Tableau Server können nur Serveradministratoren einen Zeitplan erstellen. In Tableau Cloud können Benutzer, die über Berechtigungen zum Planen von Schemaaufgaben verfügen, einen benutzerdefinierten Zeitplan erstellen. Weitere Informationen finden Sie unter [Planen von Schemaaufgaben](https://help.tableau.com/current/online/de-de/prep_conductor_schedule_flow_task.htm).
    - Das Schema muss mindestens einen Ausgabeschritt enthalten.
    - Die Schemaversion muss mit der Tableau Server-Version kompatibel sein.
- Versionsverwaltung:
    
    - Auf der Site muss der Versionsverlauf aktiviert sein.
    - Die Benutzerrolle darf in das Projekt veröffentlichen.

Projektleiter

**Kann folgende Aufgaben für Schemata ausführen, die in Projekten veröffentlicht sind, für die er über Projektleiterberechtigungen verfügt:**

- Erstellen von Schemata
- Bearbeiten veröffentlichter Schemata
- Hochladen von Schemas
- Schemata ausführen
- Löschen
- Herunterladen
- Berechtigungen ändern
- Projekt ändern
- Tags hinzufügen/entfernen
- Beschreibung ändern
- Namen ändern
- Schemaaufgabe aktualisieren
- Schemaaufgabe löschen
- Schemaaufgabe erstellen\*
- Versionsverwaltung\*

\* Für diese Aktionen gelten einige zusätzliche Bedingungen:

- Für die Erstellung einer Schemaaufgabe:
    
    - Ein Schematazeitplan muss vorhanden sein. In Tableau Server können nur Serveradministratoren einen Zeitplan erstellen. In Tableau Cloud können Benutzer, die über Berechtigungen zum Planen von Schemaaufgaben verfügen, einen benutzerdefinierten Zeitplan erstellen. Weitere Informationen finden Sie unter [Planen von Schemaaufgaben](https://help.tableau.com/current/online/de-de/prep_conductor_schedule_flow_task.htm).
    - Das Schema muss mindestens einen Ausgabeschritt enthalten.
    - Die Schemaversion muss mit der Tableau Server-Version kompatibel sein.
- Versionsverwaltung:
    
    - Auf der Site muss der Versionsverlauf aktiviert sein.
    - Die Benutzerrolle darf in das Projekt veröffentlichen.

Projekteigner

**Kann folgende Aufgaben für Schemata ausführen, die in Projekten veröffentlicht sind, deren Eigner er ist:**

- Erstellen von Schemata
- Bearbeiten veröffentlichter Schemata
- Hochladen von Schemas
- Schemata ausführen
- Löschen
- Herunterladen
- Berechtigungen ändern
- Projekt ändern
- Tags hinzufügen/entfernen
- Beschreibung ändern
- Namen ändern
- Schemaaufgabe aktualisieren
- Schemaaufgabe löschen
- Schemaaufgabe erstellen\*
- Versionsverwaltung\*

\* Für diese Aktionen gelten einige zusätzliche Bedingungen:

- Für die Erstellung einer Schemaaufgabe:
    
    - Ein Schematazeitplan muss vorhanden sein. In Tableau Server können nur Serveradministratoren einen Zeitplan erstellen. In Tableau Cloud können Benutzer, die über Berechtigungen zum Planen von Schemaaufgaben verfügen, einen benutzerdefinierten Zeitplan erstellen. Weitere Informationen finden Sie unter [Planen von Schemaaufgaben](https://help.tableau.com/current/online/de-de/prep_conductor_schedule_flow_task.htm).
    - Das Schema muss mindestens einen Ausgabeschritt enthalten.
    - Die Schemaversion muss mit der Tableau Server-Version kompatibel sein.
- Versionsverwaltung:
    
    - Auf der Site muss der Versionsverlauf aktiviert sein.
    - Die Benutzerrolle darf in das Projekt veröffentlichen.

Schemaeigner

**Kann folgende Aufgaben für Schemata ausführen, deren Eigner er ist:**

- Erstellen von Schemata
- Bearbeiten eines Entwurfs (Schemata, die sie besitzen) und veröffentlichte Schemata
- Hochladen von Schemas
- Schemata ausführen
- Schemata löschen
- Gelöschte Schemata wiederherstellen (nachdem der Papierkorb vom Administrator aktiviert wurde)
- Schemata herunterladen
- Eigner ändern
- Berechtigungen ändern
- Projekt ändern
- Tags hinzufügen/entfernen
- Beschreibung ändern
- Namen ändern
- Schemaaufgabe aktualisieren
- Schemaaufgabe löschen
- Schemaaufgabe erstellen\*
- Versionsverwaltung\*

\* Für diese Aktionen gelten einige zusätzliche Bedingungen:

- Für die Erstellung einer Schemaaufgabe:
    
    - Ein Schematazeitplan muss vorhanden sein. In Tableau Server können nur Serveradministratoren einen Zeitplan erstellen. In Tableau Cloud können Benutzer, die über Berechtigungen zum Planen von Schemaaufgaben verfügen, einen benutzerdefinierten Zeitplan erstellen. Weitere Informationen finden Sie unter [Planen von Schemaaufgaben](https://help.tableau.com/current/online/de-de/prep_conductor_schedule_flow_task.htm).
    - Das Schema muss mindestens einen Ausgabeschritt enthalten.
    - Die Schemaversion muss mit der Tableau Server-Version kompatibel sein.
- Versionsverwaltung:
    
    - Auf der Site muss der Versionsverlauf aktiviert sein.
    - Die Benutzerrolle darf in das Projekt veröffentlichen.

Benutzer mit Creator-Lizenz

**Kann folgende Aufgaben ausführen:**

- Erstellen von Schemata
- Bearbeiten eines Entwurfs (Schemata, die sie besitzen) und veröffentlichte Schemata
- Hochladen von Schemas
- Ausführen von Schemata (mit Berechtigung zum Ausführen von Schemata)
- Löschen (mit Löschberechtigung)
- Gelöschte Schemata wiederherstellen (nachdem der Papierkorb vom Administrator aktiviert wurde)
- Herunterladen (mit Berechtigung zum Herunterladen oder Berechtigung zum Speichern unter und Lesen)
- Berechtigungen ändern (mit Berechtigung zum Ändern)
- Projekt ändern (mit Berechtigung zum Verschieben und Schreibberechtigung für das Zielprojekt)
- Tags hinzufügen/entfernen (mit Leseberechtigung)
- Beschreibung ändern (mit Speicherberechtigung)
- Name ändern (mit Speicherberechtigung)
- Schemaaufgabe aktualisieren (mit Ausführungsberechtigung)
- Schemaaufgabe löschen (mit Ausführungsberechtigung)
- Schemaaufgabe erstellen\* (mit Ausführungsberechtigung)
- Versionsverwaltung\* (mit Berechtigungen zum Anzeigen, Lesen, Speichern unter und Herunterladen)

\* Für diese Aktionen gelten einige zusätzliche Bedingungen:

- Für die Erstellung einer Schemaaufgabe:
    
    - Ein Schematazeitplan muss vorhanden sein. In Tableau Server können nur Serveradministratoren einen Zeitplan erstellen. In Tableau Cloud können Benutzer, die über Berechtigungen zum Planen von Schemaaufgaben verfügen, einen benutzerdefinierten Zeitplan erstellen. Weitere Informationen finden Sie unter [Planen von Schemaaufgaben](https://help.tableau.com/current/online/de-de/prep_conductor_schedule_flow_task.htm).
    - Das Schema muss mindestens einen Ausgabeschritt enthalten.
    - Die Schemaversion muss mit der Tableau Server-Version kompatibel sein.
- Versionsverwaltung:
    
    - Auf der Site muss der Versionsverlauf aktiviert sein.
    - Die Benutzerrolle darf in das Projekt veröffentlichen.

Benutzer mit Explorer-Lizenz

**Kann folgende Aufgaben ausführen:**

**Hinweis**: Seit Version 2020.4 können Benutzer mit Explorer-Lizenz keine Schemata mehr auf Tableau Server ausführen, selbst wenn der Serveradministrator die Berechtigungen Schema ausführen: Zulässig erteilt.

- Benutzer mit einer Lizenz Explorer (kann veröffentlichen) und den Berechtigungen Schema ausführen: Zulässig können Schemata in Tableau Server und Tableau Cloud ausführen.
- Löschen (mit Löschberechtigung)
- Gelöschte Schemata wiederherstellen (mit Berechtigungen Explorer (kann veröffentlichen) und vom Administrator aktiviertem Papierkorb)
- Herunterladen (mit Berechtigung zum Herunterladen oder Berechtigung zum Speichern unter und Lesen)
- Berechtigungen ändern (mit Berechtigung zum Ändern)
- Projekt ändern (mit Berechtigung zum Verschieben und Schreibberechtigung für das Zielprojekt)
- Tags hinzufügen/entfernen (mit Leseberechtigung)
- Beschreibung ändern (mit Speicherberechtigung)
- Name ändern (mit Speicherberechtigung)
- Schemaaufgabe aktualisieren (mit Ausführungsberechtigung)
- Schemaaufgabe löschen (mit Ausführungsberechtigung)
- Schemaaufgabe erstellen\* (mit Ausführungsberechtigung)
- Versionsverwaltung\* (mit Berechtigungen zum Anzeigen, Lesen, Speichern unter und Herunterladen)

\* Für diese Aktionen gelten einige zusätzliche Bedingungen:

- Für die Erstellung einer Schemaaufgabe:
    
    - Ein Schematazeitplan muss vorhanden sein. In Tableau Server können nur Serveradministratoren einen Zeitplan erstellen. In Tableau Cloud können Benutzer, die über Berechtigungen zum Planen von Schemaaufgaben verfügen, einen benutzerdefinierten Zeitplan erstellen. Weitere Informationen finden Sie unter [Planen von Schemaaufgaben](https://help.tableau.com/current/online/de-de/prep_conductor_schedule_flow_task.htm).
    - Das Schema muss mindestens einen Ausgabeschritt enthalten.
    - Die Schemaversion muss mit der Tableau Server-Version kompatibel sein.
- Versionsverwaltung:
    
    - Auf der Site muss der Versionsverlauf aktiviert sein.
    - Die Benutzerrolle darf in das Projekt veröffentlichen.

Benutzer mit Viewer-Lizenz

Betrachter können keine Schemata verwalten. Sie können Schemata und ihre Versionen lediglich anzeigen.

Weitere Informationen über die vollständigen Funktionen, die Sie für Schemata festlegen können, finden Sie unter [Berechtigungsfunktionen](https://help.tableau.com/current/server/de-de/permissions.htm).