---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e7cc2c64915475e77960826e9524b45d45ac459a2ddf12c1322f4678c21b8e7
title: Verwalten von Aufgaben
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/task.md
canonical_url: https://help.tableau.com/current/online/de-de/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4303c133dca1868973b1291f756a8304dd34892b4821555593def600f5214bdb
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[Zum Hauptinhalt springen](#main-content)

# Verwalten von Aufgaben

Administratoren können Extrakte manuell aktualisieren oder ihre Zeitpläne löschen. In Tableau Prep-Schemas können Administratoren Schemas manuell ausführen sowie Zeitpläne bearbeiten und löschen.

1. Melden Sie sich bei der Site an, deren Zeitpläne Sie verwalten möchten, und klicken Sie dann auf Aufgaben.
2. Wählen Sie mindestens eine geplante Extraktaktualisierung aus.
3. Führen Sie Folgendes im Menü Aktionen aus:
    
    - Wählen Sie Zeitplan ändern und dann einen neuen Zeitplan aus der Liste aus.
    - Wählen Sie Jetzt ausführen aus, um die Aktualisierung manuell vorzunehmen.
        
        **Hinweis:** Wenn für einen Extrakt keine Aktualisierungen geplant sind, können Sie eine Bedarfsaktualisierung über die Seite "Datenverbindungen" ausführen.
    - Wählen Sie die Option Löschen, um den Zeitplan vollständig für die ausgewählten Datenquellen zu löschen.

## Verwalten von Schemaaufgaben

Administratoren können auf der Seite Aufgaben die Häufigkeit für einen Schemazeitplan und die Priorität ändern, einen Zeitplan für ein Schema bearbeiten oder das Schema manuell ausführen.

1. Melden Sie sich bei der Site an, deren Zeitpläne Sie verwalten möchten, und klicken Sie dann auf Aufgaben.
2. Wählen Sie auf der Registerkarte Schema ein oder mehrere Schemas aus, die Sie verwalten möchten.
3. Führen Sie Folgendes im Menü Aktionen aus:
    
    - Wählen Sie Jetzt ausführen aus, um das Schema manuell auszuführen.
    - Wählen Sie Aufgabe bearbeiten aus, um die Schemaaufgabe zu bearbeiten.
    - Wählen Sie Zeitplan ändern aus. Wählen Sie dann einen neuen Zeitplan aus der Liste und Frequenz ändern aus.
    - Wählen Sie Löschen aus, um den gesamten Zeitplan für die ausgewählten Schemas zu entfernen.

## Siehe auch

[Benachrichtigen von Besitzern, wenn Extraktaktualisierungen fehlschlagen](https://help.tableau.com/current/online/de-de/to_refresh_enable_emails.htm)