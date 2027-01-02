---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39be838b14b16a9eee6694e42fd07e7fb4bd2d7216c837a5306a0304bf5bb74f
title: Verwalten von Aufgaben
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/task.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5f99c8b27888abbbb535785de71935ecf3103c0e8e14c8803dac5630f3cd890a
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
        
        ![Ein Dialogfeld zum Ändern der Priorität einer ausgewählten Extraktaktualisierung.](/tableau/next/de-de/server-linux/de-de/Img/sched5.png)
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
        
        ![Dialogfeld „Priorität ändern“.](/tableau/next/de-de/server-linux/de-de/Img/prep_schedule_tasks_change_priority.png)
    - Wählen Sie Löschen aus, um den gesamten Zeitplan für die ausgewählten Schemas zu entfernen.

## Siehe auch

[Aktivieren der Planung für die Extraktaktualisierung und Fehlerbenachrichtigung](https://help.tableau.com/v0.0/server-linux/de-de/schedule_enable.htm)