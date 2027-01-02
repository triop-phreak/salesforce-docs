---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 40751e486b3c0cccbc9ea510946c23175d834f6e3664ac3d523c0863a2f4059f
title: Arbeiten mit Inhaltsrevisionen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/qs_revision_history.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/qs_revision_history.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26e83857b154fc25442b761417ccfb60faad2d80e7eb85858e0c8acbe90609d8
description: Work with content revisions to view and restore previous versions.
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Arbeiten mit Inhaltsrevisionen

Wenn Sie eine Arbeitsmappe oder Datenquelle veröffentlichen, wird eine Version davon im Leistungsverlauf für Tableau Server und Tableau Cloud gespeichert.Sie können eine vorherige Version jederzeit wiederherstellen.

## Erforderliche Berechtigungen für den Revisionsverlauf

Für den Zugriff auf den Revisionsverlauf benötigen Sie die Site-Rolle Creator oder Explorer (kann veröffentlichen) und je nach Inhaltstyp zudem die folgenden Berechtigungen: 

- Projekt: Ansicht und Speichern
- Arbeitsmappen im Projekt:Ansicht, Speichern und Arbeitsmappe herunterladen/Speichern unter
- Datenquellen im Projekt: Ansicht, Speichern und Datenquelle herunterladen

Für virtuelle Verbindungen im Projekt müssen Sie über die Site-spezifische Rolle Creator sowie die Berechtigungen zum Anzeigen und Überschreiben verfügen.Einzelheiten finden Sie in der [Tableau Cloud](https://help.tableau.com/current/online/de-de/dm_vconn_use.htm)\- oder [Tableau Server](https://help.tableau.com/current/server/de-de/dm_vconn_use.htm)\-Hilfe unter "Verwenden einer virtuellen Verbindung".(Für virtuelle Verbindungen ist Data Management erforderlich.Einzelheiten finden Sie unter [Über Data Management](https://help.tableau.com/current/online/de-de/dm_overview.htm) .)

## Veröffentlichen der Inhalte

Klicken Sie in Tableau Desktop auf Server > Arbeitsmappe veröffentlichen oder Server > Datenquelle veröffentlichen.Ändern Sie die Arbeitsmappe oder Datenquelle, und veröffentlichen Sie sie dann erneut mit demselben Namen unter demselben Projekt.(Sie müssen bestätigen, dass Sie den vorhandenen Inhalt überschreiben möchten.)

Sie können auch Arbeitsmappenrevisionen speichern, indem Sie eine Arbeitsmappe auf der Webdokumenterstellungsoberfläche von Tableau Server und Tableau Cloud bearbeiten und speichern.

![Tableau-Serverpfad zum Veröffentlichen der Arbeitsmappe.](/tableau/current/de-de/pro/desktop/de-de/Img/revhistory_publish.png)

## Änderungsverzeichnis anzeigen

- Klicken Sie auf das Menü "Aktionen" (**...**) für eine Arbeitsmappe oder Datenquelle, dann auf Revisionsverlauf.
    
    Das folgende Bild zeigt den Revisionsverlauf einer Arbeitsmappe.
    
    ![Eine Tabelle mit dem Revisionsverlauf, einschließlich Revisionsnummer, Herausgeber und Veröffentlichungsdatum.](/tableau/current/de-de/pro/desktop/de-de/Img/revhistory_action.png)

## Verwalten von Änderungen

### Vorschau einer Arbeitsmappenrevision

- Klicken Sie im Aktionsmenü einer Revision (**...**) die Option Vorschau aus.
    
    ![Kontextmenü für eine Revision mit der Option zur Vorschau.](/tableau/current/de-de/pro/desktop/de-de/Img/revhistory_preview.png)
    
    Wenn eine Vorschau verfügbar ist, wird sie auf einer neuen Registerkarte im Browser geöffnet.Bei Arbeitsmappen, für die Sie keine Vorschau auf dem Server anzeigen können, beispielsweise bei Arbeitsmappen mit OAuth-Datenverbindungen, können Sie die Revision herunterladen und in Tableau Desktop öffnen.

### Herunterladen einer Revision einer Arbeitsmappe oder Datenquelle

1. Klicken Sie im Aktionsmenü einer Revision (**...**) die Option Herunterladen aus.
    
    ![Kontextmenü für eine Revision mit der Option zum Herunterladen.](/tableau/current/de-de/pro/desktop/de-de/Img/revhistory_download.png)
2. Öffnen Sie die heruntergeladene Datei in Tableau Desktop.

### Hinzufügen von Hinweisen zu einer Revision einer Arbeitsmappe oder Datenquelle

Helfen Sie anderen, die an einer Arbeitsmappe oder Datenquelle vorgenommenen Änderungen nachzuvollziehen, indem Sie einer Revision Hinweise hinzufügen.Jeder Benutzer mit Zugriff auf den Revisionsverlauf kann einer Revision Hinweise hinzufügen.Sie müssen nicht der Eigentümer der Arbeitsmappe oder Datenquelle sein, um Hinweise hinzufügen zu können.

1. Klicken Sie im Aktionsmenü einer Revision (**.****.****.**), auf Hinweise aktualisieren.
    
    ![Kontextmenü für eine Revision mit der Option zum Aktualisieren von Hinweisen.](/tableau/current/de-de/pro/desktop/de-de/Img/revhistory_notes.png)
2. Geben Sie Ihre Hinweise zu dieser Revision ein.
3. Wählen Sie Aktualisieren aus.

### Wiederherstellen einer Arbeitsmappenrevision

- Wählen Sie im Revisionsverlauf eine Revision aus, und klicken Sie dann auf Wiederherstellen.
    
    ![Option zum Wiederherstellen einer vorherigen Arbeitsmappenrevision.](/tableau/current/de-de/pro/desktop/de-de/Img/revihistory_restore.png)
    
    Die wiederhergestellte Version wird zur aktuellen Version.
    
    **Hinweis**: Wenn eine Revision nicht direkt auf dem Server wiederhergestellt werden kann, laden Sie die Revision herunter, öffnen Sie sie in Tableau Desktop und veröffentlichen Sie sie erneut.

### Wiederherstellen von Datenbankanmeldeinformationen erfordernden Arbeitsmappen

Wenn eine Arbeitsmappe eine Livedatenverbindung verwendet, in der eine Aufforderung zum Eingeben des Benutzernamens und Kennworts angezeigt wird, haben Sie die Möglichkeit, Anmeldeinformationen für die Verbindung einzubetten.Wenn die Arbeitsmappe eine Datenquelle mit mehreren Verbindungen verwendet, müssen Sie ggf. für jede Verbindung Anmeldeinformationen bereitstellen.

Wenn eine Arbeitsmappe Datenextrakte mit geplanten Aktualisierungen und eingebetteten Anmeldeinformationen verwendet, müssen Sie die Datenverbindung bearbeiten, um die Anmeldeinformationen bereitzustellen.

### Wiederherstellen einer Datenquellenrevision

Eine vorherige Revision einer Datenquelle enthält aus diversen Gründen nicht den Extrakt, wie er zu dem Zeitpunkt veröffentlicht wurde. Eine Ursache dafür ist, dass dafür generell Aktualisierungszeitpläne existieren.Wenn Sie den Extrakt wiederherstellen möchten, können Sie die vorherige Revision der Datenquelle herunterladen (im TDSX-Format), sie in Tableau Desktop öffnen und den Extrakt erneut veröffentlichen.

Weitere Informationen finden Sie unter [Datenänderungen und -löschungen](#data-changes) unter [Mögliche Probleme mit dem Leistungsverlauf](#more-notes).

1. Melden Sie sich bei der Webbearbeitungsumgebung von Tableau Server oder Tableau Cloud an, navigieren Sie zu der Datenquelle und öffnen Sie den zugehörigen Revisionsverlauf.
2. Klicken Sie im Aktionsmenü einer Revision (**...**) auf Herunterladen .
    
    ![Screenshot des Download-Menüs](/tableau/current/de-de/pro/desktop/de-de/Img/revhistory_download.png)
3. Öffnen Sie die heruntergeladene Datei in Tableau Desktop und veröffentlichen Sie sie dann mit demselben Namen erneut am selben Speicherort auf der Tableau Server- oder Tableau Cloud-Site (bestätigen Sie, dass Sie die vorhandene Version überschreiben möchten).
    
    Die hochgeladene Version wird zur aktuellen Version.

### Löschen der Revision einer Arbeitsmappe oder Datenquelle aus dem Verlauf

1. Klicken Sie im Aktionsmenü einer Revision (**...**) auf Löschen.
    
    Die Liste des Änderungsverzeichnisses wird aktualisiert und gibt an, dass eine Änderung gelöscht wurde.
    
    ![Eine Revisionsverlaufstabelle für eine Arbeitsmappe mit dem Namen „Prognose“.](/tableau/current/de-de/pro/desktop/de-de/Img/revhistory_deleted.png)

## Mögliche Probleme mit dem Leistungsverlauf

### Überschreiben von Inhalt mit demselben Namen

Wenn ein anderer Autor eine Arbeitsmappe oder Datenquelle mit demselben Namen veröffentlicht, dann wird der letzte Autor der Eigentümer des Inhalts und kann dessen gesamtes Änderungsverzeichnis sehen.

### Datenänderungen und -löschungen

- Arbeitsmappen und Datenquellen werden mit der letzten Konfiguration ihres Extrakts oder ihrer Datenverbindung heruntergeladen.Wenn sich das Datenmodell oder die Datenverbindung zwischen verschiedenen Versionen geändert hat, müssen Sie eventuell die heruntergeladene Arbeitsmappe oder Datenquelle aktualisieren.
- Versionen von Arbeitsmappen und Datenquellen, die .xls- oder .csv-Dateien verwenden, werden mit einem Extrakt dieser Daten gespeichert.
- Revisionen werden für .hyper-Dateien mit einer direkten Verbindung gespeichert.Revisionen werden nicht für Extrakte gespeichert.
- Beim Löschen einer Arbeitsmappe oder Datenquelle von einer Site werden auch alle Revisionen gelöscht.

### Aktivieren und Deaktivieren des Revisionsverlaufs

Unter Tableau Server können Serveradministratoren das Änderungsverzeichnis für spezifische Sites deaktivieren.

Wenn der Revisionsverlauf aktiviert und dann deaktiviert wird, werden gespeicherte Revisionen beibehalten und die neuen Versionen überschreiben die neueste Version.Wenn der Revisionsverlauf reaktiviert wird, beginnt die Versionsnummerierung bei der letzten gespeicherten Änderung.

Wenn Sie Tableau Server-Administrator sind, finden Sie unter [Ermöglichen des Speicherns des Revisionsverlaufs durch Benutzer](https://help.tableau.com/current/server/de-de/revision_history_maintain.htm "Der verknüpfte Artikel wird auf einer neuen Browserregisterkarte geöffnet.") weitere Informationen zu den Einstellungen des Revisionsverlaufs.