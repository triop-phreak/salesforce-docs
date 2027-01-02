---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7dbdc07c3ffe54984b5cceb2afa2d9aea5b05ed7dc1e3c3a57d2d05a09f0cebf
title: Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/guides/migration/cloud_migration_part5.md
canonical_url: https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part5.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2d582bebcfa5df369b86a75e04894ad66a2af36709ef614b365fc1e9c1737878
description: Dies ist das Handbuch für die manuelle Migration nach Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer

Dies ist das [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm). In diesem Handbuch wird beschrieben, wie Sie Tableau Server-Bereitstellungen mit weniger als 100 Benutzern manuell zu Tableau Cloud migrieren.

Nachdem Sie Ihre Datenquellen, Arbeitsmappen und Prep-Schemata zu Tableau Cloud hinzugefügt haben, können Sie nun Ihre Benutzer hinzufügen. Dazu ist es wichtig zu verstehen, wie Tableau ermittelt, wer Zugriff auf welche Daten hat. In Tableau Cloud können Sie vorgeben, wer Zugriff auf Inhalte hat, und Sie können den Zugriff auf Daten innerhalb einer Datenquelle einschränken.

Um einzuschränken, wer Zugriff auf ein Inhaltselement hat, werden wir Tools für den Zugriff auf Inhalte verwenden. Und um einzuschränken, welche Daten ein Benutzer innerhalb einer Datenquelle sehen kann, werden wir Tools für Sicherheit auf Zeilenebene verwenden.

## Zugriff auf Inhalte

Alle Projekte, verschachtelten Projekte und einzelne Inhaltselemente unterliegen Berechtigungsregeln. Wie diese Regeln in Ihrer Tableau Server-Umgebung verwendet werden, können Sie sehen, und diese dann in Tableau Cloud neu erstellen. Informationen dazu finden Sie unter [Berechtigungen](https://help.tableau.com/current/online/de-de/permissions.htm).

## Sicherheit auf Zeilenebene

Wenn Sie über Datenquellen oder Arbeitsmappen mit Sicherheit auf Zeilenebene verfügen, müssen Ihre Berechnungen und Berechtigungen für Sicherheit auf Zeilenebene für Tableau Cloud aktualisiert werden, da es bei Benutzernamen und Gruppennamen während einer Konvertierung zu Änderungen kommen kann. Informationen dazu finden Sie unter [Beschränken des Zugriffs auf Datenzeilenebene](https://help.tableau.com/current/pro/desktop/de-de/publish_userfilters.htm) und [Erstellen einer Datenrichtlinie für Sicherheit auf Zeilenebene](https://help.tableau.com/current/online/de-de/dm_vconn_create_rlspolicy.htm).

## Migrations-Workflow

Dieses Handbuch ist nach einem schrittweisen Prozess für die Migration zu Tableau Cloud aufgebaut:

1. [Planen Ihrer Migration](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part1.htm)
2. [Erstellen und konfigurieren einer Tableau Cloud-Site](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part2.htm)
3. [Virtuelle Verbindungen migrieren](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part2-5.htm)
4. [Migrieren von Datenquellen, Arbeitsmappen und Prep-Schemata zu Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part3.htm)
5. [Neuerstellen von Aktualisierungszeitplänen für Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part4.htm)
6. **Sie sind hier**: Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer
7. [Hinzufügen restlicher Benutzer zu Tableau Cloud](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part6.htm)
8. [Checkliste für die Endbenutzer-Migration](https://help.tableau.com/v0.0/guides/migration/de-de/cloud_migration_part7.htm)