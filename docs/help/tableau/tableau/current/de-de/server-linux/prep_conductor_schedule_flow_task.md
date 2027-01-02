---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: defe2733e6cd94778111929353f8913d5b615593e8ebd4179780c12e28eaf82c
title: Planen von Schemaaufgaben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/prep_conductor_schedule_flow_task.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/prep_conductor_schedule_flow_task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4deecd0961d62a93a53f0908764073b05fe4dca7d1b5e798d0962816a6147f9d
description: Schedule flow tasks and linked tasks on Tableau Cloud or Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Planen von Schemaaufgaben

**Hinweis**: Schemata können so geplant werden, dass sie in Tableau Cloud oder Tableau Server mit Tableau Prep Conductor ausgeführt werden. Prep Conductor wird über Datenmanagement pro Bereitstellung lizenziert. Nachdem Sie Datenmanagement erworben und lizenziert haben, müssen Sie Prep Conductor aktivieren.  
Hinweis: Seit Version 2020.4.1 benötigen Sie die Datenmanagement\-Lizenz nicht mehr, um Schemata im Web zu veröffentlichen. Als Creator können Sie Schemata auch direkt auf Ihrem Server erstellen und bearbeiten. Weitere Informationen zum Erstellen von Schemata im Web finden Sie unter [Tableau Prep im Web](https://help.tableau.com/current/server-linux/de-de/prep_web_auth.htm).  

> [!IMPORTANT]
> 
> **Hinweis**: Mit der Version 2024.1 wurden Änderungen für Schemapläne in Tableau Cloud eingeführt. Die Registerkarte „Zeitpläne“ im linken Navigationsbereich wurde entfernt. Benutzer mit Berechtigungen zum Planen von Schemaaufgaben können jetzt benutzerdefinierte Zeitpläne direkt in der Registerkarte „Geplante Aufgaben“ des Schemas erstellen.

Wenn Sie die Ausführung von Schemata zu einem bestimmten Zeitpunkt oder deren wiederholte Ausführung planen möchten, können Sie geplante Aufgaben erstellen. Geplante Aufgaben basieren auf vorkonfigurierten Zeitplänen. Zeitpläne werden vom Systemadministrator erstellt. Informationen zum Erstellen von Zeitplänen auf Tableau Server finden Sie unter [Schritt 3: Erstellen von Zeitplänen für Schemaaufgaben](https://help.tableau.com/current/server/de-de/prep_conductor_create_schedule_definitions.htm) in der Tableau Server-Hilfe. Geplante Aufgaben werden basierend auf der im Zeitplan angegebenen Priorität ausgeführt. Nur Administratoren können eine Zeitplanpriorität ändern. Weitere Informationen finden Sie unter [Priorisierung von geplanten Serveraufträgen](https://help.tableau.com/current/server/de-de/task_prioritization.htm).

Seit Version 2021.3 können Sie Schemaausführungen miteinander verknüpfen, wenn Sie Aufgaben zur Ausführung von Schemata nacheinander planen. Weitere Informationen dazu finden Sie in diesem Thema unter [Planen von verknüpften Aufgaben](#linked_tasks).

Ab Version 2022.1 können Sie verknüpfte Aufgaben auch über die REST-API ausführen, indem Sie die neuen Schemamethoden Query Linked Tasks (Verknüpfte Aufgaben abfragen), Query Single Linked Tasks (Einzelne verknüpfte Aufgaben abfragen) und Run Linked Task Now (Verknüpfte Aufgaben jetzt ausführen) verwenden. Weitere Informationen finden Sie in der Tableau-Hilfe zur REST-API unter [Schemamethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_flow.htm).

**Ausführen von Schemata, die Parameter enthalten**

Seit Version 2021.4 können Sie Benutzerparameter in Ihre Schemata aufnehmen, damit Schemata dynamischer werden. Wenn das Schema ausgeführt wird, werden Sie aufgefordert, Ihre Parameterwerte einzugeben. Wenn Sie Schemata nach einem Zeitplan einrichten, geben Sie zu diesem Zeitpunkt Parameterwerte an.

Für alle erforderlichen Parameter müssen Sie Werte angeben. Für optionale Parameter können Sie diese Werte ebenfalls eingeben oder den aktuellen (standardmäßigen) Wert für den Parameter übernehmen. Weitere Informationen finden Sie unter [Ausführen von Schemata nach einem Zeitplan](https://help.tableau.com/current/prep/de-de/prep_parameters.htm#ausf%C3%BChren-von-schemata-nach-einem-zeitplan) in der Tableau Prep-Hilfe.

Ab Tableau Prep Builder und Tableau Cloud Version 2023.2 können Sie Datums- oder Uhrzeit-Systemparameter auf Schemaausgabenamen für Ausgaben vom Typ Datei und veröffentlichte Datenquelle anwenden. Der Startzeitpunkt wird automatisch dem Schemaausgabenamen hinzugefügt.

**Hinweis**: Ihr Administrator muss auf Ihrem Server den Schemaparameter\-Server und die -Siteeinstellungen aktivieren, bevor Sie in Tableau Server oder Tableau Cloud Schemata ausführen können, die Parameter enthalten. Weitere Informationen finden Sie unter **Erstellen von und Interagieren mit Schemata im Internet** in der [Tableau Server](https://help.tableau.com/current/server/de-de/web_author_flows.htm#flow-parameters)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/web_author_flows.htm#flow-parameters)\-Hilfe.

## Planen einer Schemaaufgabe

1. Führen Sie einen der folgenden Schritte aus:
    - (Ab Version 2022.1) Wählen Sie auf der Seite Erkunden in der Ansicht Liste im Menü Aktionen die Einträge Schema planen > Einzelne Aufgabe aus. Wenn Sie in der Liste ein Schema auswählen, können Sie auch das obere Menü Aktionen verwenden.
        
        ![Planen Sie ein Schema für eine einzelne Aufgabe auf der Registerkarte „Erkunden“.](/tableau/current/de-de/server-linux/de-de/Img/prep_schedule_tasks_explore.jpg)
    - Klicken Sie auf der Übersichtsseite für das Schema auf der Registerkarte **Geplante Aufgaben** auf **Neue Aufgabe** oder klicken Sie auf das Dropdown-Menü und wählen Sie Einzelne Aufgabe aus.
        
        ![Planen Sie auf der Registerkarte „Geplante Aufgaben“ ein Schema für eine einzelne Aufgabe.](/tableau/current/de-de/server-linux/de-de/Img/prep_schedule_tasks_overview.jpg)
        
        Wenn der Ausgabeschritt keiner Aufgabe zugeordnet ist, können Sie auf der Seite Übersicht auch eine neue Aufgabe erstellen. Klicken Sie auf dieser Seite im Feld Zeitpläne auf Neue Aufgabe erstellen.
2. Wählen Sie im Dialogfeld **Neue Aufgabe** auf der Registerkarte Einzelne Aufgabe (bzw. Neue Aufgabe in vorherigen Versionen) einen Zeitplan aus der Dropdown-Liste aus.
    
    ![Ein Dropdown-Menü mit Planungsoptionen für eine neue Aufgabe.](/tableau/current/de-de/server-linux/de-de/Img/prep_server_newtask2.png)
3. Wählen Sie eine der folgenden Optionen aus:
    
    - Automatisch alle Ausgabeschritte für dieses Schema einschließen:(Standardeinstellung) Wählen Sie diese Option aus, um alle aktuellen und zukünftigen Ausgabeschritte für dieses Schema in die geplante Aufgabe einzubeziehen. Während dem Schema im Laufe der Zeit neue Ausgabeschritte hinzugefügt werden, werden diese bei der Ausführung automatisch in den Zeitplan einbezogen.
    - In diese Aufgabe einzubeziehende Ausgabeschritte auswählen: Aktivieren Sie diese Option und wählen Sie manuell die Ausgabeschritte aus, die in diese geplante Aufgabe einbezogen werden sollen. 
        
        Wenn Sie alle Ausgabeschritte in die Schemaaufgabe einbeziehen möchten, aktivieren Sie das Kontrollkästchen neben Ausgabeschritte. Dieser Bereich kann nicht bearbeitet werden, wenn das Optionsfeld Automatisch alle Ausgabeschritte für dieses Schema einschließen aktiviert ist. Wählen Sie das andere Optionsfeld aus, um diesen Bereich zu aktivieren.
    
    ![Ein Formular zum Erstellen einer Aufgabe, das Ausgabeschritte, Namen, Speicherorte und Aktualisierungstypen auflistet.](/tableau/current/de-de/server-linux/de-de/Img/prep_server_newtask.png)
4. (Version 2020.2.1 und höher) Wählen Sie den Aktualisierungstyp aus. Weitere Informationen zu diesen Einstellungen finden Sie unter [Aktualisieren von Schemadaten mithilfe der inkrementellen Aktualisierung](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm).
    
    **Hinweis:** Ab Version 2020.2.1 gilt, wenn eine Eingabe für die Verwendung der inkrementellen Aktualisierung konfiguriert und mehreren Ausgaben zugeordnet ist, müssen diese Ausgaben gemeinsam ausgeführt werden und denselben Aktualisierungstyp verwenden. Andernfalls schlägt das Schema fehl.
    
    - Vollständige Aktualisierung (Standard): Aktualisieren Sie alle Daten und erstellen Sie Daten für Ihre Tabelle bzw. hängen Sie Daten an die Tabelle an, je nach der Einstellung "Schemaausgabe".
    - Inkrementelle Aktualisierung: Aktualisieren Sie nur die neuen Zeilen und erstellen Sie Daten für Ihre Tabelle bzw. hängen Sie Daten an die Tabelle an, je nach der Einstellung für die Schemaausgabe. Die Option "Inkrementelle Aktualisierung" ist nur dann verfügbar, wenn das Schema für die Verwendung dieses Aktualisierungstyps konfiguriert ist.
        
        **Hinweis:** Tableau Prep Conductor führt eine vollständige Aktualisierung für alle Ausgaben aus, unabhängig von der von Ihnen gewählten Ausführungsoption, wenn keine bestehende Ausgabe gefunden wird. Nachfolgende Schemaausführungen verwenden den inkrementellen Aktualisierungsprozess und rufen nur die neuen Zeilen ab und verarbeiten sie – es sei denn, die Konfigurationsdaten für die inkrementelle Aktualisierung fehlen oder die bestehende Ausgabe wird entfernt.
        
        ![Neues Aufgabenmenü mit der aus der Dropdown-Liste „Aktualisierungstyp“ ausgewählten Option „Vollständige Aktualisierung“. ](/tableau/current/de-de/server-linux/de-de/Img/prep_incremental_server_task.png)
5. (optional) Wenn Sie der Schemaeigentümer sind, aktivieren Sie E-Mail senden, wenn fertig, damit Benutzer nach erfolgreicher Ausführung des Schemas benachrichtigt werden. Weitere Informationen zum Senden von E-Mail-Benachrichtigungen bei Schemaausführungen finden Sie unter [Benachrichtigen von Benutzern zu erfolgreichen Schemaausführungen](https://help.tableau.com/current/server-linux/de-de/prep_conductor_subscribe_to_flow.htm).
6. (Version 2021.4 und später) Wenn Ihre Schemata Parameter enthalten, geben Sie alle erforderlichen oder optionalen Parameterwerte ein. Damit das Schema ausgeführt werden kann, müssen Sie die erforderlichen Werte eingeben.
    
    ![Das Dialogfeld „Neue Aufgabe“ ist geöffnet und die erforderlichen Parameter werden ausgewählt.](/tableau/current/de-de/server-linux/de-de/Img/prep_parameters_schedule_task.png)
7. Klicken Sie auf **Aufgabe erstellen**, um die geplante Aufgabe zu erstellen.

## Planen von verknüpften Aufgaben

_Wird in Tableau Server und Tableau Cloud ab Version 2021.3.0 unterstützt._

**Hinweis**: Ab Version 2022.1 ist die Funktion für verknüpfte Aufgaben standardmäßig aktiviert. Server- und Site-Administratoren können diese Funktion auf der Seite Einstellungen und für Schemazeitpläne im Dialogfeld Zeitpläne deaktivieren. In früheren Versionen müssen Serveradministratoren diese Funktion zuerst aktivieren, um sie verwenden und verwalten zu können. Weitere Informationen finden Sie unter [Schritt 2: Konfigurieren von Schemaeinstellungen für Tableau Server](https://help.tableau.com/current/server-linux/de-de/prep_conductor_configure_server_site_settings.htm) und [Schritt 3: Erstellen von Zeitplänen für Schemaaufgaben](https://help.tableau.com/current/server-linux/de-de/prep_conductor_create_schedule_definitions.htm).

Mithilfe der Option Verknüpfte Aufgaben können Sie bis zu 50 Schemata so planen, dass sie nacheinander ausgeführt werden. Richten Sie Ihre Schemaliste ganz einfach ein, indem Sie einen Zeitplan auswählen und dann nachgelagerte Schemata auswählen, die in der von Ihnen gewählten Reihenfolge ausgeführt werden sollen.

Schemata werden in der Reihenfolge ausgeführt, die in der Liste festgelegt ist. Mithilfe des Menüs können Sie Schemata in Ihrer Liste verschieben und jederzeit neue vor- oder nachgelagerte Schemata hinzuzufügen.

Wählen Sie die Ausgaben aus, die in der Schemaausführung enthalten sein sollen, und konfigurieren Sie die Einstellungen, die Tableau mitteilen, was mit den in dem Zeitplan verbleibenden Schemata geschehen soll, wenn die Ausführung eines vorherigen Schemas fehlschlägt.

![Die Registerkarte „Verknüpfte Aufgaben“ zum Planen und Automatisieren von Tableau Prep-Schema-Ausführungen.](/tableau/current/de-de/server-linux/de-de/Img/prep_linked_tasks2.png)

1. Führen Sie einen der folgenden Schritte aus:
    - (Ab Version 2022.1) Wählen Sie auf der Seite Erkunden in der Listenansicht im Menü Aktionen die Einträge Schema planen > Verknüpfte Aufgabe aus. Wenn Sie in der Liste mehrere Schemata auswählen, können Sie auch das obere Menü Aktionen verwenden.
        
        ![Planen Sie ein Schema für eine einzelne Aufgabe auf der Registerkarte „Erkunden“.](/tableau/current/de-de/server-linux/de-de/Img/prep_schedule_tasks_explore.jpg)
    - Klicken Sie auf der Übersichtsseite für das Schema auf der Registerkarte **Geplante Aufgaben** auf **Neue Aufgabe** und wählen Sie die Registerkarte Verknüpfte Aufgabe aus, oder klicken Sie auf das Dropdown-Menü und wählen Sie Verknüpfte Aufgabe aus.
        
        ![Planen Sie auf der Registerkarte „Geplante Aufgaben“ ein Schema für eine einzelne Aufgabe.](/tableau/current/de-de/server-linux/de-de/Img/prep_schedule_tasks_overview.jpg)
        
        Wenn der Ausgabeschritt keiner Aufgabe zugeordnet ist, können Sie auf der Seite Übersicht auch eine neue Aufgabe erstellen. Klicken Sie auf dieser Seite im Feld Zeitpläne auf Neue Aufgabe erstellen.
2. Wählen Sie im Dialogfeld **Neue Aufgabe** auf der Registerkarte Neue Aufgabe einen Zeitplan aus der Dropdown-Liste aus. Es werden nur Zeitpläne angezeigt, die für verknüpfte Aufgaben aktiviert sind.
    
    ![Eine Liste möglicher Zeitpläne für Aufgaben.](/tableau/current/de-de/server-linux/de-de/Img/prep_linked_tasks_schedule.png)
3. Klicken Sie auf die Dropdown-Liste Ausgabeschritte auswählen, um die Schemaausgaben auszuwählen, die ausgeführt werden sollen. Standardmäßig sind alle Schemaausgaben enthalten. Um bestimmte Ausgaben auszuwählen, deaktivieren Sie das Kontrollkästchen Alle aktuellen und zukünftigen Ausgabeschritte für dieses Schema einschließen.
    
    Das Schema, in dem die Aufgabe initiiert wird, wird automatisch als erstes auszuführendes Schema festgelegt. Sie können jedoch das Menü verwenden, um die Ausführungsreihenfolge zu ändern, nachdem Sie Ihrer Liste andere Schemata hinzugefügt haben.
    
    ![Die Registerkarte „Verknüpfte Aufgaben“ zeigt, wie Sie Ihre Schema-Ausführungen neu anordnen und Ihren Aktualisierungstyp festlegen können.](/tableau/current/de-de/server-linux/de-de/Img/prep_linked_tasks3.png)
4. Wählen Sie einen Aktualisierungstyp aus den folgenden Optionen aus:
    
    **Hinweis:** Wenn eine Eingabe für inkrementelle Aktualisierung konfiguriert und mehreren Ausgaben zugeordnet ist, müssen diese Ausgaben gemeinsam ausgeführt werden und denselben Aktualisierungstyp verwenden. Andernfalls schlägt das Schema fehl.
    
    - Vollständige Aktualisierung (Standard): Aktualisieren Sie alle Daten und erstellen Sie Daten für Ihre Tabelle bzw. hängen Sie Daten an die Tabelle an, je nach der Einstellung "Schemaausgabe".
    - Inkrementelle Aktualisierung: Aktualisieren Sie nur die neuen Zeilen und erstellen Sie Daten für Ihre Tabelle bzw. hängen Sie Daten an die Tabelle an, je nach der Einstellung für die Schemaausgabe. Die Option "Inkrementelle Aktualisierung" ist nur dann verfügbar, wenn das Schema für die Verwendung dieses Aktualisierungstyps konfiguriert ist. Weitere Informationen finden Sie unter [Aktualisieren von Schemadaten mithilfe der inkrementellen Aktualisierung](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm).
        
        **Hinweis:** Tableau Prep Conductor führt eine vollständige Aktualisierung für alle Ausgaben aus, unabhängig von der von Ihnen gewählten Ausführungsoption, wenn keine bestehende Ausgabe gefunden wird. Nachfolgende Schemaausführungen verwenden den inkrementellen Aktualisierungsprozess und rufen nur die neuen Zeilen ab und verarbeiten sie – es sei denn, die Konfigurationsdaten für die inkrementelle Aktualisierung fehlen oder die bestehende Ausgabe wird entfernt.
5. (optional) Wenn Sie der Schemaeigentümer sind, aktivieren Sie E-Mail senden, wenn fertig, damit Benutzer nach erfolgreicher Ausführung des Schemas benachrichtigt werden. Weitere Informationen zum Senden von E-Mail-Benachrichtigungen bei Schemaausführungen finden Sie unter [Benachrichtigen von Benutzern zu erfolgreichen Schemaausführungen](https://help.tableau.com/current/server-linux/de-de/prep_conductor_subscribe_to_flow.htm).
6. Fügen Sie eine Datenqualitätswarnung hinzu. Sie können die Überwachung der Schemaausführung auf der Schemaebene aktivieren oder deaktivieren, um eine Datenqualitätswarnung zu generieren, die in dem Schema angezeigt wird, wenn die Schemaausführung fehlschlägt. Weitere Informationen über das Aktivieren von Datenqualitätswarnungen finden Sie unter [Vorgehensweise zum Aktivieren einer Datenqualitätswarnung](https://help.tableau.com/current/online/de-de/dm_dqw.htm?source=productlink#how-to-turn-on-a-monitoring-quality-warning).
    
    - Wählen Sie im Menü Weitere Aktionen ![Symbol für das Menü „Weitere Aktionen“.](/tableau/current/de-de/server-linux/de-de/Img/prep_moreoptions_icon.png "Prep") neben dem Schemanamen Datenbeschriftungen > Überwachung der Schemaausführung aus.
    - Aktivieren oder deaktivieren Sie im Dialogfeld „Überwachung der Schemaausführung“ die Überwachung der Schemaausführung, und geben Sie optional eine Warnmeldung ein, damit Benutzer der Daten auf Probleme aufmerksam gemacht werden. Die Nachricht verschwindet erst, wenn das Schema erfolgreich ausgeführt wurde.
    
    ![Menü zum Festlegen einer Datenqualitätswarnung für ein Schema.](/tableau/current/de-de/server-linux/de-de/Img/prep_linked_tasks_dqw_menu.png)
    
    ![Dialogfeld „Überwachung der Schemaausführung“.](/tableau/current/de-de/server-linux/de-de/Img/prep_linked_tasks_dqw_flow_run_monitoring_page.png)
7. Legen Sie die verbleibenden Optionen für den Fall fest, dass ein Schema fehlschlägt:
    - Verbleibende Aufgaben stoppen: Wählen Sie diese Option aus, um zu verhindern, dass die in der Liste nachgelagerten Aufgaben zur Ausführung in die Warteschlange gestellt werden.
    - E-Mail an mich: E-Mail-Benachrichtigungen werden automatisch an den Schemaeigentümer gesendet, wenn das Schema fehlschlägt, angehalten oder abgebrochen wird.
8. (Version 2021.4 und später) Wenn Ihre Schemata Parameter enthalten, geben Sie alle erforderlichen oder optionalen Parameterwerte ein. Damit das Schema ausgeführt werden kann, müssen Sie die erforderlichen Werte eingeben.
    
    ![Das Dialogfeld „Neue Aufgabe“ mit der ausgewählten Registerkarte „Verknüpfte Aufgabe“. Die Option „Erforderlicher Parameter“ ist geöffnet.](/tableau/current/de-de/server-linux/de-de/Img/prep_parameters_linked_tasks.png)
9. Klicken Sie in die Dropdown-Liste für die zweite Aufgabe, um Ihr nächstes Schema hinzuzufügen. Schemata, die Ausgaben des vorherigen Schemas verwenden, werden automatisch angezeigt. Oder klicken Sie auf Alle Schemata anzeigen, um alle verfügbaren Schemata anzuzeigen.
    
    Wählen Sie ein Schema oder mehrere Schemata aus und klicken Sie auf Hinzufügen oder klicken Sie auf Nächste Aufgabe hinzufügen, um Ihrer Liste weitere Schemaausführungsaufgaben hinzuzufügen.
    
    ![Die Registerkarte „Verknüpfte Aufgaben“ zeigt, wie Sie den verknüpften Aufgaben weitere Schemata hinzufügen können.](/tableau/current/de-de/server-linux/de-de/Img/prep_linked_tasks4.png)
    
    Wenn Sie keine Berechtigung zum Ausführen des Schemas besitzen, müssen Sie sich an den Schemaeigentümer wenden, um Berechtigungen zu erteilen, bevor Sie das Schema Ihrer Liste hinzufügen.
    
    ![Ein verknüpftes Fenster zur Aufgabenerstellung mit einer Fehlermeldung, die besagt, dass zum Ausführen des ausgewählten Schemas die Berechtigung des Schema-Eigentümers erforderlich ist.](/tableau/current/de-de/server-linux/de-de/Img/prep_linked_tasks_no_permission.png)
10. Wiederholen Sie die Schritte 3 bis 5, um Optionen für Ihre Schemaausführung zu konfigurieren.
    
    **Hinweis**: In Version 2021.4 und früher müssen Sie auf das Symbol Bearbeiten ![Bleistiftsymbol, das die Bearbeitungsfunktion darstellt.](/tableau/current/de-de/server-linux/de-de/Img/prep_linked_tasks_edit_icon.png) neben Ihrem neuen Schema klicken, um den Bereich "Optionen" zu erweitern.
11. (Optional) Klicken Sie auf das Dropdown-Element, das neben jeder nummerierten Aufgabe angezeigt wird, um das Menü zu öffnen, mit dem Sie die Reihenfolge Ihrer Schemaaufgaben ändern oder neue Aufgaben zwischen vorhandenen Aufgaben einfügen können.
    
    ![Ein Dropdown-Menü mit Auswahlmöglichkeiten zum Neuordnen Ihrer Aufgaben.](/tableau/current/de-de/server-linux/de-de/Img/prep_linked_tasks_move_menu.png)
12. Klicken Sie auf **Aufgaben erstellen**, um die geplanten verknüpften Aufgaben zu erstellen.

### Wer kann dies tun?

- Der Serveradministrator kann dies für alle Sites auf dem Server tun. Der Site-Administrator kann diesen Vorgang auf Sites ausführen, auf die er Zugriff hat, sofern die Site-Einstellungen für das zulässige Veröffentlichen und Planen von Aufgaben durch die Benutzer aktiviert sind.
- Bei verknüpften Aufgaben kann der Serveradministrator dies auf allen Sites durchführen, auf denen die Servereinstellungen aktiviert sind, die Benutzern das Planen verknüpfter Aufgaben erlauben. Der Site-Administrator kann dies auf Sites durchführen, auf die er Zugriff hat, sofern die Site-Einstellungen aktiviert sind, die Benutzern das Planen verknüpfter Aufgaben erlauben.
- Schemaeigentümer und Projektleiter mit der Site-spezifischen Rolle „Creator“ können Schemaaufgaben für Schemata bzw. Projekte erstellen, die sie besitzen.

Site-Administratoren, Schemaeigentümer und Projektleiter können Schemaaufgaben für die Schemata bzw. Projekte erstellen, die sie besitzen. Nur mit der Site-spezifischen Rolle „Creator“ und höher können sie eine Schemaaufgabe erstellen oder bearbeiten.

Weitere Informationen finden Sie unter [Festlegen von Site-spezifischen Rollen für die Benutzer](https://help.tableau.com/current/online/de-de/users_site_roles.htm) und [Inhaltsberechtigungen und Eigentum](https://help.tableau.com/current/online/de-de/permissions.htm).