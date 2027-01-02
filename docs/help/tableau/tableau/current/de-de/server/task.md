---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 067fa0c360f2033378f7dc6c6083de8fa1c9a45ecebbb11b6be8a267c757caba
title: Verwalten von Aufgaben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/task.md
canonical_url: https://help.tableau.com/current/server/de-de/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ac17253233bd1aa6dad623810eb9997cd43f99911e106dcb5c72db972f4b0b5
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Aufgaben

Administratoren können die Priorität von geplanten Extraktaktualisierungen relativ zu anderen Serveraufgaben ändern, Extrakte manuell aktualisieren oder ihre Zeitpläne löschen. Sie können auch die Priorität von Schema-Zeitplänen ändern.

## Verwalten von Aktualisierungsaufgaben

1. Melden Sie sich bei der Site an, deren Zeitpläne Sie verwalten möchten, und klicken Sie dann auf Aufgaben.
2. Wählen Sie mindestens eine geplante Extraktaktualisierung aus.
3. Führen Sie Folgendes im Menü Aktionen aus:
    
    - Wählen Sie Zeitplan ändern und dann einen neuen Zeitplan aus der Liste aus.
    - Wählen Sie Jetzt ausführen aus, um die Aktualisierung manuell vorzunehmen.
        
        **Hinweis:** Wenn für einen Extrakt keine Aktualisierungen geplant sind, können Sie eine Bedarfsaktualisierung über die Seite "Datenverbindungen" ausführen.
    - Wählen Sie die Option Priorität ändern aus, und geben Sie eine Zahl zwischen 1 und 100 ein, um den Extrakt in der Prioritätsliste nach oben oder unten zu verschieben.
        
        ![Ein Dialogfeld zum Ändern der Priorität einer ausgewählten Extraktaktualisierung.](/tableau/current/de-de/server/de-de/Img/sched5.png)
    - Wählen Sie die Option Löschen, um den Zeitplan vollständig für die ausgewählten Datenquellen zu löschen.

## Verwalten von Schemaaufgaben

Administratoren können auf der Seite Aufgaben die Häufigkeit für einen Schemazeitplan und die Priorität ändern, einen Zeitplan für ein Schema bearbeiten oder das Schema manuell ausführen.

1. Melden Sie sich bei der Site an, deren Zeitpläne Sie verwalten möchten, und klicken Sie dann auf Aufgaben.
2. Wählen Sie auf der Registerkarte Schema ein oder mehrere Schemas aus, die Sie verwalten möchten.
3. Führen Sie Folgendes im Menü Aktionen aus:
    
    - Wählen Sie Jetzt ausführen aus, um das Schema manuell auszuführen.
    - Wählen Sie Aufgabe bearbeiten aus, um die Schemaaufgabe zu bearbeiten.
    - Wählen Sie Zeitplan ändern aus. Wählen Sie dann einen neuen Zeitplan aus der Liste und Frequenz ändern aus.
    - Wählen Sie Priorität ändern aus, und geben Sie eine Zahl zwischen 1 und 100 ein, um die Schemaausführung in der Prioriätsliste nach oben oder unten zu verschieben.
        
        ![Dialogfeld „Priorität ändern“.](/tableau/current/de-de/server/de-de/Img/prep_schedule_tasks_change_priority.png)
    - Wählen Sie Löschen aus, um den gesamten Zeitplan für die ausgewählten Schemas zu entfernen.

## Siehe auch

[Aktivieren der Planung für die Extraktaktualisierung und Fehlerbenachrichtigung](https://help.tableau.com/current/server/de-de/schedule_enable.htm)