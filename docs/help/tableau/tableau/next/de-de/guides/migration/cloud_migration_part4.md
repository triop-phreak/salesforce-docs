---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1d8d8f0f0e7fa849ae81b5925d789971b84c3095a0eaf1fbaea9c5c80112d8b
title: Neuerstellen von Aktualisierungszeitplänen für Tableau Cloud
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b72fc3822862cbee862f43a01fb800359563755aa9d61b202ba74a3529ab251
description: Dies ist das Handbuch für die manuelle Migration nach Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Neuerstellen von Aktualisierungszeitplänen für Tableau Cloud

Dies ist das [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm). In diesem Handbuch wird beschrieben, wie Sie Tableau Server-Bereitstellungen mit weniger als 100 Benutzern manuell zu Tableau Cloud migrieren.

## Einrichten neuer Aktualisierungszeitpläne für Extraktdatenquellen

- Navigieren Sie zum Extrahieren von Datenquellen zu der veröffentlichten oder eingebetteten Datenquelle in Tableau Cloud. Wählen Sie Extraktaktualisierungen > Neue Extraktaktualisierung, und wählen Sie einen Extraktzeitplan aus.
    
    Bei Datenquellen, die Tableau Bridge erfordern, müssen Sie sicherstellen, dass Bridge für die Verbindung konfiguriert ist, bevor Sie Extraktaktualisierungen einrichten. Mehr dazu erfahren Sie unter [Verwenden von Bridge für Private Cloud-Daten](https://help.tableau.com/current/online/de-de/to_bridge_vpc.htm).

## Erstellen neuer Aktualisierungspläne für Tableau Prep-Schmata

Planungsschemata stehen nur Datenverwaltungskunden zur Verfügung.

- Um neue Aktualisierungszeitpläne für ein Tableau Prep-Schema einzurichten, navigieren Sie zum Schema in Tableau Cloud. Wählen Sie Geplante Aufgaben > Neue Aufgabe > Wählen Sie den Zeitplan aus und konfigurieren Sie ihn. Machen Sie dasselbe für alle verknüpften Aufgaben. Für weitere Informationen siehe [Planen von Schemaaufgaben](https://help.tableau.com/current/online/de-de/prep_conductor_schedule_flow_task.htm).

Benutzerdefinierte Zeitpläne für Schemata werden in Tableau Cloud nicht unterstützt.

## Migrations-Workflow

Dieses Handbuch ist nach einem schrittweisen Prozess für die Migration zu Tableau Cloud aufgebaut:

1. [Planen Ihrer Migration](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part1.htm)
2. [Erstellen und konfigurieren einer Tableau Cloud-Site](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part2.htm)
3. [Virtuelle Verbindungen migrieren](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part2-5.htm)
4. [Migrieren von Datenquellen, Arbeitsmappen und Prep-Schemata zu Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part3.htm)
5. **Sie sind hier**: Neuerstellen von Aktualisierungszeitplänen für Tableau Cloud
6. [Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part5.htm)
7. [Hinzufügen restlicher Benutzer zu Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part6.htm)
8. [Checkliste für die Endbenutzer-Migration](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part7.htm)