---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91c98a589bf4250e937d1481cbc99ce0c6d36cd3d2131a5ab884493ff6b62364
title: Planen von Schemaaufgaben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/prep_conductor_schedule_flow_task.md
canonical_url: https://help.tableau.com/current/online/de-de/prep_conductor_schedule_flow_task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e3973c51f71875ec7614ec10ff26117d333d6d5ba6a0cc34067e09e80b48ade
description: Schedule flow tasks and linked tasks on Tableau Cloud or Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[Zum Hauptinhalt springen](#main-content)

# Planen von Schemaaufgaben

**Hinweis**: Schemata können so geplant werden, dass sie in Tableau Cloud oder Tableau Server mit Tableau Prep Conductor ausgeführt werden. Prep Conductor wird über Datenmanagement pro Bereitstellung lizenziert. Nachdem Sie Datenmanagement erworben und lizenziert haben, müssen Sie Prep Conductor aktivieren.  
Hinweis: Seit Version 2020.4.1 benötigen Sie die Datenmanagement\-Lizenz nicht mehr, um Schemata im Web zu veröffentlichen. Als Creator können Sie Schemata auch direkt auf Ihrem Server erstellen und bearbeiten. Weitere Informationen zum Erstellen von Schemata im Web finden Sie unter [Tableau Prep im Web](https://help.tableau.com/current/online/de-de/prep_web_auth.htm).  

> [!IMPORTANT]
> 
> **Hinweis**: Mit der Version 2024.1 wurden Änderungen für Schemapläne in Tableau Cloud eingeführt. Die Registerkarte „Zeitpläne“ im linken Navigationsbereich wurde entfernt. Benutzer mit Berechtigungen zum Planen von Schemaaufgaben können jetzt benutzerdefinierte Zeitpläne direkt in der Registerkarte „Geplante Aufgaben“ des Schemas erstellen.

Seit Version 2021.3 können Sie Schemaausführungen miteinander verknüpfen, wenn Sie Aufgaben zur Ausführung von Schemata nacheinander planen. Weitere Informationen dazu finden Sie in diesem Thema unter [Planen von verknüpften Aufgaben](#linked_tasks).

Ab Version 2022.1 können Sie verknüpfte Aufgaben auch über die REST-API ausführen, indem Sie die neuen Schemamethoden Query Linked Tasks (Verknüpfte Aufgaben abfragen), Query Single Linked Tasks (Einzelne verknüpfte Aufgaben abfragen) und Run Linked Task Now (Verknüpfte Aufgaben jetzt ausführen) verwenden. Weitere Informationen finden Sie in der Tableau-Hilfe zur REST-API unter [Schemamethoden](https://help.tableau.com/current/api/rest_api/de-de/REST/rest_api_ref_flow.htm).

**Ausführen von Schemata, die Parameter enthalten**

Seit Version 2021.4 können Sie Benutzerparameter in Ihre Schemata aufnehmen, damit Schemata dynamischer werden. Wenn das Schema ausgeführt wird, werden Sie aufgefordert, Ihre Parameterwerte einzugeben. Wenn Sie Schemata nach einem Zeitplan einrichten, geben Sie zu diesem Zeitpunkt Parameterwerte an.

Für alle erforderlichen Parameter müssen Sie Werte angeben. Für optionale Parameter können Sie diese Werte ebenfalls eingeben oder den aktuellen (standardmäßigen) Wert für den Parameter übernehmen. Weitere Informationen finden Sie unter [Ausführen von Schemata nach einem Zeitplan](https://help.tableau.com/current/prep/de-de/prep_parameters.htm#ausf%C3%BChren-von-schemata-nach-einem-zeitplan) in der Tableau Prep-Hilfe.

Ab Tableau Prep Builder und Tableau Cloud Version 2023.2 können Sie Datums- oder Uhrzeit-Systemparameter auf Schemaausgabenamen für Ausgaben vom Typ Datei und veröffentlichte Datenquelle anwenden. Der Startzeitpunkt wird automatisch dem Schemaausgabenamen hinzugefügt.

**Hinweis**: Ihr Administrator muss auf Ihrem Server den Schemaparameter\-Server und die -Siteeinstellungen aktivieren, bevor Sie in Tableau Server oder Tableau Cloud Schemata ausführen können, die Parameter enthalten. Weitere Informationen finden Sie unter **Erstellen von und Interagieren mit Schemata im Internet** in der [Tableau Server](https://help.tableau.com/current/server/de-de/web_author_flows.htm#flow-parameters)\- oder [Tableau Cloud](https://help.tableau.com/current/online/de-de/web_author_flows.htm#flow-parameters)\-Hilfe.

## Planen einer Schemaaufgabe

1. Um einen Zeitplan für eine einzelne Aufgabe zu erstellen, haben Sie zwei Möglichkeiten:
    - Klicken Sie auf der Seite „Übersicht“ für das Schema auf der Registerkarte „Geplante Aufgaben“ auf Neue Aufgabe oder klicken Sie auf das Dropdown-Menü und wählen Sie Einzelne Aufgabe aus.
    
    ![](/tableau/current/de-de/online/de-de/Img/prep_conductor_schedule_single.png)
    
    - Wählen Sie auf der Seite Erkunden in der Ansicht Liste im Menü Aktionen die Einträge Schema planen > Einzelne Aufgabe aus. Wenn Sie in der Liste ein Schema auswählen, können Sie auch das obere Menü Aktionen verwenden.
        
        ![](/tableau/current/de-de/online/de-de/Img/prep_schedule_tasks_explore.jpg)
2. Klicken Sie auf der Registerkarte „Einzelne Aufgabe“ des Dialogfelds „Neue Aufgabe“ auf Zeitplan festlegen.
3. Klicken Sie auf Zeitzone. Sie werden auf die Seite „Einstellungen“ weitergeleitet. Führen Sie einen Bildlauf zu „Zeitzone für geplante Aufgaben“ durch, wählen Sie eine Zeitzone aus und klicken Sie dann auf Änderungen speichern.
4. Geben Sie die Häufigkeit der Aufgabe ein und klicken Sie dann auf Speichern.
    
    ![](/tableau/current/de-de/online/de-de/Img/prep_conductor_schedule_frequency.png)

Sie können eine stündliche, tägliche, wöchentliche oder monatliche Frequenz für die Ausführung festlegen. Die Zeit- und Tagesintervalle hängen von der Wiederholungsfrequenz ab, die Sie wie unten beschrieben auswählen:

- **Stündlich:** Die verfügbare Häufigkeit ist jede Stunde von einem bestimmten Zeitpunkt bis zu einem bestimmten Zeitpunkt. Dies bedeutet, dass die Aufgabe während der angegebenen Zeit stündlich ausgeführt wird.
- **Täglich:** Die verfügbaren Häufigkeiten sind alle zwei, vier, sechs, acht oder zwölf Stunden, oder nur einmal am Tag. Sie können auch zusätzlich zu den Start- und Endzeiten einen oder mehrere Wochentage auswählen. Dies bedeutet, dass Sie eine Aufgabe an allen oder an bestimmten Wochentagen in bestimmten Stundenintervallen oder einmal täglich ausführen können.
- **Wöchentlich:** Die verfügbare Häufigkeit beträgt einen oder mehrere Tage in der Woche zu einer bestimmten Zeit. Dies bedeutet, dass Sie die Aufgabe an bestimmten Tagen der Woche ausführen können, einmal pro Woche zu einem bestimmten Zeitpunkt.
- **Monatlich:** Diese Häufigkeit können Sie auf zwei verschiedene Arten einrichten:
    - Sie können Tag als Häufigkeitsintervall auswählen – was es Ihnen dann ermöglicht, bestimmte Tage des Monats auszuwählen. Sie können z. B. die Aufgabe auswählen, die am 2., 15. und 28. eines jeden Monats um 14:45 Uhr ausgeführt werden soll.
    - Sie können auch beispielsweise für den ersten, zweiten, dritten, vierten, fünften und letzten Tag der Woche einen bestimmten Zeitpunkt auswählen. Sie können die Aufgabe z. B. jeden zweiten Mittwoch im Monat um 14:45 Uhr ausführen.

7. Wählen Sie eine der folgenden Optionen aus:
    - Automatisch alle Ausgabeschritte für dieses Schema einschließen:(Standardeinstellung) Wählen Sie diese Option aus, um alle aktuellen und zukünftigen Ausgabeschritte für dieses Schema in die geplante Aufgabe einzubeziehen. Wenn dem Schema im Laufe der Zeit neue Ausgabeschritte hinzugefügt werden, werden diese bei der Ausführung automatisch in den Zeitplan mit einbezogen.
    - In diese Aufgabe einzubeziehende Ausgabeschritte auswählen: Aktivieren Sie diese Option und wählen Sie manuell die Ausgabeschritte aus, die in diese geplante Aufgabe einbezogen werden sollen.
        
        Wenn Sie alle Ausgabeschritte in die Schemaaufgabe einbeziehen möchten, aktivieren Sie das Kontrollkästchen neben Ausgabeschritte. Dieser Bereich kann nicht bearbeitet werden, wenn das Optionsfeld Automatisch alle Ausgabeschritte für dieses Schema einschließen aktiviert ist. Wählen Sie das andere Optionsfeld aus, um diesen Bereich zu aktivieren.
8. Wählen Sie einen Aktualisierungstyp. Weitere Informationen zu diesen Einstellungen finden Sie unter [Aktualisieren von Schemadaten mithilfe der inkrementellen Aktualisierung](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm).
    
    **Hinweis:** Wenn eine Eingabe für inkrementelle Aktualisierung konfiguriert und mit mehreren Ausgaben verknüpft ist, müssen diese Ausgaben gemeinsam ausgeführt werden und denselben Aktualisierungstyp verwenden. Andernfalls schlägt das Schema fehl.
    
    - Vollständige Aktualisierung (Standard): Aktualisieren Sie alle Daten und erstellen Sie Daten für Ihre Tabelle bzw. hängen Sie Daten an die Tabelle an, je nach der Einstellung "Schemaausgabe".
    - Inkrementelle Aktualisierung: Aktualisieren Sie nur die neuen Zeilen und erstellen Sie Daten für Ihre Tabelle bzw. hängen Sie Daten an die Tabelle an, je nach der Einstellung für die Schemaausgabe. Die Option "Inkrementelle Aktualisierung" ist nur dann verfügbar, wenn das Schema für die Verwendung dieses Aktualisierungstyps konfiguriert ist.
        
        **Hinweis:** Tableau Prep Conductor führt eine vollständige Aktualisierung für alle Ausgaben aus, unabhängig von der von Ihnen gewählten Ausführungsoption, wenn keine bestehende Ausgabe gefunden wird. Nachfolgende Schemaausführungen verwenden den inkrementellen Aktualisierungsprozess und rufen nur die neuen Zeilen ab und verarbeiten sie – es sei denn, die Konfigurationsdaten für die inkrementelle Aktualisierung fehlen oder die bestehende Ausgabe wird entfernt.
        
        ![](/tableau/current/de-de/online/de-de/Img/prep_conductor_schedule_refresh.png)
9. (optional) Wenn Sie der Schemaeigentümer sind, aktivieren Sie Nach Abschluss E-Mail senden, damit Benutzer nach erfolgreicher Ausführung des Schemas benachrichtigt werden. Weitere Informationen zum Senden von E-Mail-Benachrichtigungen bei Schemaausführungen finden Sie unter [Benachrichtigen von Benutzern zu erfolgreichen Schemaausführungen](https://help.tableau.com/current/online/de-de/prep_conductor_subscribe_to_flow.htm).
10. Wenn Ihre Schemata Parameter enthalten, geben Sie alle erforderlichen oder optionalen Parameterwerte ein. Damit das Schema ausgeführt werden kann, müssen Sie die erforderlichen Werte eingeben.
    
    ![](/tableau/current/de-de/online/de-de/Img/prep_conductor_schedule_param_single.png)
11. Klicken Sie auf **Aufgabe erstellen**, um die geplante Aufgabe zu erstellen.

## Planen von verknüpften Aufgaben

_Wird in Tableau Server und Tableau Cloud ab Version 2021.3.0 unterstützt._

**Hinweis**: Ab Version 2022.1 ist die Funktion für verknüpfte Aufgaben standardmäßig aktiviert. Server- und Site-Administratoren können diese Funktion auf der Seite Einstellungen und für Schemazeitpläne im Dialogfeld Zeitpläne deaktivieren. In früheren Versionen müssen Serveradministratoren diese Funktion zuerst aktivieren, um sie verwenden und verwalten zu können.

Mithilfe der Option Verknüpfte Aufgaben können Sie bis zu 50 Schemata so planen, dass sie nacheinander ausgeführt werden. Richten Sie Ihre Schemaliste ganz einfach ein, indem Sie einen Zeitplan auswählen und dann nachgelagerte Schemata auswählen, die in der von Ihnen gewählten Reihenfolge ausgeführt werden sollen.

Schemata werden in der Reihenfolge ausgeführt, die in der Liste festgelegt ist. Mithilfe des Menüs können Sie Schemata in Ihrer Liste verschieben und jederzeit neue vor- oder nachgelagerte Schemata hinzuzufügen.

Die Dauer jeder einzelnen verknüpften Aufgabe wird auf das Gesamtlaufzeitlimit des Schemas angerechnet. Wird nach Erreichen des Laufzeitlimits eine Schemaaufgabe ausgeführt, verursacht die Schemaaufgabe eine Zeitüberschreitung, die verknüpfte Aufgabe schlägt fehl und alle nachgelagerten Schemata werden nicht ausgeführt. Weitere Informationen finden Sie unter [Auftragslaufzeitkapazität](https://help.tableau.com/current/online/de-de/to_site_capacity.htm#jobruntimecapacity).

Wählen Sie die Ausgaben aus, die in der Schemaausführung enthalten sein sollen, und konfigurieren Sie die Einstellungen, die Tableau mitteilen, was mit den in dem Zeitplan verbleibenden Schemata geschehen soll, wenn die Ausführung eines vorherigen Schemas fehlschlägt.

1. Um einen Zeitplan für eine Aufgabe zu erstellen, haben Sie die folgenden Möglichkeiten:
    - Klicken Sie auf der Übersichtsseite für das Schema auf der Registerkarte **Geplante Aufgaben** auf **Neue Aufgabe** und wählen Sie die Registerkarte Verknüpfte Aufgabe aus, oder klicken Sie auf das Dropdown-Menü und wählen Sie Verknüpfte Aufgabe aus.
        
        ![](/tableau/current/de-de/online/de-de/Img/prep_conductor_schedule_linked.png)
    - Wählen Sie auf der Seite Erkunden in der Ansicht Liste im Menü Aktionen die Einträge Schema planen > Verknüpfte Aufgabe aus. Wenn Sie in der Liste mehrere Schemata auswählen, können Sie auch das obere Menü Aktionen verwenden.
        
        ![](/tableau/current/de-de/online/de-de/Img/prep_schedule_tasks_explore.jpg)
    
    Wenn der Ausgabeschritt keiner Aufgabe zugeordnet ist, können Sie auf der Seite Übersicht auch eine neue Aufgabe erstellen. Klicken Sie auf dieser Seite im Feld Zeitpläne auf Neue Aufgabe erstellen.
2. Klicken Sie auf der Registerkarte „Verknüpfte Aufgabe“ des Dialogfelds „Neue Aufgabe“ auf Zeitplan festlegen.
3. Geben Sie die Häufigkeit der Aufgabe ein und klicken Sie dann auf Speichern.
4. Klicken Sie auf die Dropdown-Liste Ausgabeschritte auswählen, um die Schemaausgaben auszuwählen, die ausgeführt werden sollen. Standardmäßig sind alle Schemaausgaben enthalten. Um bestimmte Ausgaben auszuwählen, deaktivieren Sie das Kontrollkästchen Alle aktuellen und zukünftigen Ausgabeschritte für dieses Schema einschließen.
    
    Das Schema, in dem die Aufgabe initiiert wird, wird automatisch als erstes auszuführendes Schema festgelegt. Sie können jedoch das Menü verwenden, um die Ausführungsreihenfolge zu ändern, nachdem Sie Ihrer Liste andere Schemata hinzugefügt haben.
    
    ![](/tableau/current/de-de/online/de-de/Img/prep_conductor_schedule_linked_refresh.png)
5. Wählen Sie einen Aktualisierungstyp aus den folgenden Optionen aus:
    
    **Hinweis:** Wenn eine Eingabe für inkrementelle Aktualisierung konfiguriert und mit mehreren Ausgaben verknüpft ist, müssen diese Ausgaben gemeinsam ausgeführt werden und denselben Aktualisierungstyp verwenden. Andernfalls schlägt das Schema fehl.
    
    - Vollständige Aktualisierung (Standard): Aktualisieren Sie alle Daten und erstellen Sie Daten für Ihre Tabelle bzw. hängen Sie Daten an die Tabelle an, je nach der Einstellung "Schemaausgabe".
    - Inkrementelle Aktualisierung: Aktualisieren Sie nur die neuen Zeilen und erstellen Sie Daten für Ihre Tabelle bzw. hängen Sie Daten an die Tabelle an, je nach der Einstellung für die Schemaausgabe. Die Option "Inkrementelle Aktualisierung" ist nur dann verfügbar, wenn das Schema für die Verwendung dieses Aktualisierungstyps konfiguriert ist. Weitere Informationen finden Sie unter [Aktualisieren von Schemadaten mithilfe der inkrementellen Aktualisierung](https://help.tableau.com/current/prep/de-de/prep_incremental_refresh.htm).
        
        **Hinweis**: Wenn keine vorhandene Ausgabe gefunden wird, führt Tableau Prep Conductor für alle Ausgaben eine vollständige Aktualisierung durch – unabhängig von der von Ihnen ausgewählten Ausführungsoption. Nachfolgende Schemaausführungen verwenden den inkrementellen Aktualisierungsprozess und rufen nur die neuen Zeilen ab und verarbeiten sie – es sei denn, Konfigurationsdaten für die inkrementelle Aktualisierung fehlen oder die vorhandene Ausgabe wird entfernt.
6. (optional) Wenn Sie der Schemaeigentümer sind, aktivieren Sie Nach Abschluss E-Mail senden, damit Benutzer nach erfolgreicher Ausführung des Schemas benachrichtigt werden. Weitere Informationen zum Senden von E-Mail-Benachrichtigungen bei Schemaausführungen finden Sie unter [Benachrichtigen von Benutzern zu erfolgreichen Schemaausführungen](https://help.tableau.com/current/online/de-de/prep_conductor_subscribe_to_flow.htm).
7. Legen Sie Optionen für den Fall fest, dass ein Schema fehlschlägt:
    - Datenqualitätswarnung hinzufügen: Aktivieren Sie dieses Kontrollkästchen, um eine Warnmeldung für das Schema festzulegen, damit Benutzer der Daten auf mögliche Probleme aufmerksam gemacht werden. Die Nachricht verschwindet erst, wenn das Schema erfolgreich ausgeführt wurde. Wenn für das Schema bereits eine Datenqualitätswarnung vorliegt, wird diese Option aktiviert angezeigt und kann nicht deaktiviert werden.
        
        ![](/tableau/current/de-de/online/de-de/Img/prep_conductor_schedule_error.png)
    - Verbleibende Aufgaben stoppen: Wählen Sie diese Option aus, um zu verhindern, dass die in der Liste nachgelagerten Aufgaben zur Ausführung in die Warteschlange gestellt werden.
    - E-Mail an mich: E-Mail-Benachrichtigungen werden automatisch an den Schemaeigentümer gesendet, wenn das Schema fehlschlägt, angehalten oder abgebrochen wird.
8. Wenn Ihre Schemata Parameter enthalten, geben Sie alle erforderlichen oder optionalen Parameterwerte ein. Damit das Schema ausgeführt werden kann, müssen Sie die erforderlichen Werte eingeben.
    
    ![](/tableau/current/de-de/online/de-de/Img/prep_conductor_schedule_link_param.png)
9. Klicken Sie auf die Dropdown-Liste für die zweite Aufgabe, um Ihr nächstes Schema hinzuzufügen. Schemata, die Ausgaben des vorherigen Schemas verwenden, werden automatisch angezeigt. Oder Sie klicken auf Alle Schemata anzeigen, um alle verfügbaren Schemata anzuzeigen.
10. Wählen Sie ein Schema oder mehrere Schemata aus und klicken Sie auf Hinzufügen oder klicken Sie auf Nächste Aufgabe hinzufügen, um Ihrer Liste weitere Schemaausführungsaufgaben hinzuzufügen.
    
    Wenn Sie keine Berechtigung zum Ausführen des Schemas besitzen, müssen Sie sich an den Schemaeigentümer wenden, um Berechtigungen zu erteilen, bevor Sie das Schema Ihrer Liste hinzufügen.
11. Wiederholen Sie die Schritte 4 bis 6, um Ihre Optionen für die Schemaausführung zu konfigurieren.
12. (Optional) Klicken Sie auf das Dropdown-Element, das neben jeder nummerierten Aufgabe angezeigt wird, um das Menü zu öffnen, mit dem Sie die Reihenfolge Ihrer Schemaaufgaben ändern oder neue Aufgaben zwischen vorhandenen Aufgaben einfügen können.
    
    ![](/tableau/current/de-de/online/de-de/Img/prep_conductor_schedule_move.png)
13. Klicken Sie auf **Aufgaben erstellen**, um die geplanten verknüpften Aufgaben zu erstellen.

### Wer kann dies tun?

- Der Serveradministrator kann dies für alle Sites auf dem Server tun. Der Site-Administrator kann diesen Vorgang auf Sites ausführen, auf die er Zugriff hat, sofern die Site-Einstellungen für das zulässige Veröffentlichen und Planen von Aufgaben durch die Benutzer aktiviert sind.
- Bei verknüpften Aufgaben kann der Serveradministrator dies auf allen Sites durchführen, auf denen die Servereinstellungen aktiviert sind, die Benutzern das Planen verknüpfter Aufgaben erlauben. Der Site-Administrator kann dies auf Sites durchführen, auf die er Zugriff hat, sofern die Site-Einstellungen aktiviert sind, die Benutzern das Planen verknüpfter Aufgaben erlauben.
- Schemaeigentümer und Projektleiter mit der Site-spezifischen Rolle „Creator“ können Schemaaufgaben für Schemata bzw. Projekte erstellen, die sie besitzen.

Site-Administratoren, Schemaeigentümer und Projektleiter können Schemaaufgaben für die Schemata bzw. Projekte erstellen, die sie besitzen. Nur mit der Site-spezifischen Rolle „Creator“ und höher können sie eine Schemaaufgabe erstellen oder bearbeiten.

Weitere Informationen finden Sie unter [Festlegen von Site-spezifischen Rollen für die Benutzer](https://help.tableau.com/current/online/de-de/users_site_roles.htm) und [Inhaltsberechtigungen und Eigentum](https://help.tableau.com/current/online/de-de/permissions.htm).