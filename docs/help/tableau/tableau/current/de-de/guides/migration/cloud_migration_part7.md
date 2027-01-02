---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f553c972e69923bd4d86117c1912d39a462371e9d92150c761e8bde358cd3a05
title: Checkliste für die Endbenutzer-Migration
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c810efbf8f5ecc2ea4bf256aa09ab8099c18a5e4a83555d8bebe38c541c9faef
description: Dies ist das Handbuch für die manuelle Migration nach Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Checkliste für die Endbenutzer-Migration

Dies ist das [Handbuch für die manuelle Migration nach Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/emg_intro.htm). In diesem Handbuch wird beschrieben, wie Sie Tableau Server-Bereitstellungen mit weniger als 100 Benutzern manuell zu Tableau Cloud migrieren.

Willkommen bei Tableau Cloud!

Sie sind hier, weil Ihr Tableau-Administrator kürzlich Ihre Tableau Server-Umgebung zu [Tableau Cloud](https://online.tableau.com/) migriert hat, der vollständig verwalteten Analyseplattform von Tableau.

Als Teil Ihrer Migration benötigen Sie einige Minuten Ihrer Zeit für die folgenden Aufgaben, um einen reibungslosen Übergang zu Tableau Cloud sicherzustellen. Wenn Sie eine oder mehrere der folgenden Funktionen auf Tableau Server verwendet haben, müssen diese auf Tableau Cloud neu erstellt werden. Sehen Sie sich diese Liste an, um zu verstehen, welche Funktionen neu erstellt werden müssen, und befolgen Sie die dafür vorgesehenen Schritte!

Arbeiten Sie mit Ihrem Tableau-Administrator zusammen, um auf Tableau Server und Tableau Cloud zuzugreifen, während Sie diese Elemente migrieren.

- **URL-Aktionen**: Sie müssen URL-Aktionen aktualisieren, die ihren Ursprung in Tableau Server haben, sodass sie auf Tableau Cloud-URLs verweisen, oder Sie können aktualisierte Feldvariablen verwenden. Siehe [URL-Aktionen](https://help.tableau.com/current/pro/desktop/de-de/actions_url.htm).
- **Abonnements**: Sie müssen Ansichten, Arbeitsmappen und Schemata auf der Tableau Cloud-Site erneut abonnieren. Siehe [Erstellen eines Abonnements für eine Ansicht oder Arbeitsmappe](https://help.tableau.com/current/online/de-de/subscribe_user.htm).
- **Benutzerdefinierte Ansichten**: Eine benutzerdefinierte Ansicht ist eine Kopie einer Ansicht, bei der die von Ihnen ausgewählten Optionen und Filter angewendet sind. Sie müssen benutzerdefinierte Ansichten auf Ihrer Tableau Cloud-Site erneut anwenden. Siehe [Verwenden von benutzerdefinierten Ansichten](https://help.tableau.com/current/pro/desktop/de-de/customview.htm).
- **Sicherheit auf Zeilenebene**: Benutzer- und Gruppennamen können sich bei einer Migration ändern. Wenn Sie Gruppen und Benutzernamen in Sicherheitslösungen auf Zeilenebene in Tableau-Datenrichtlinien, Datenquellen oder Arbeitsmappen verwendet haben, müssen diese nach einer Migration aktualisiert werden.
- **"Frag die Daten"-Linsen**: Sie müssen "Frag die Daten"-Linsen in Tableau Cloud neu konfigurieren. Siehe [Erstellen von Linsen zum Fokussieren von "Frag die Daten" für bestimmte Zielgruppen](https://help.tableau.com/current/pro/desktop/de-de/ask_data_lenses.htm).
- **Favoriten**: Sie müssen Ihre Favoriten neu erstellen. Sie können Ihren Favoriten beliebige Inhaltstypen hinzufügen, mit Ausnahme von eingebetteten Datenquellen. Siehe [Markieren von Favoriten](https://help.tableau.com/current/pro/desktop/de-de/favorites.htm).
- **Sammlungen**: Sammlungen müssen von Benutzern in Tableau Cloud neu erstellt werden.
- **Benutzerkontoeinstellungen**: Aktualisieren Sie Ihre E-Mail-Einstellungen und Benutzeroberflächenoptionen. Siehe [Verwalten Ihrer Kontoeinstellungen](https://help.tableau.com/current/pro/desktop/de-de/useracct.htm).
- **Gespeicherte Anmeldeinformationen für Datenquellen**: Sie müssen alle Datenquellen und Schemata aktualisieren, die zuvor Ihre gespeicherten Anmeldeinformationen enthalten haben. Siehe [Verwalten gespeicherter Anmeldeinformationen für Datenverbindungen](https://help.tableau.com/current/pro/desktop/de-de/manage_stored_credentials.htm).
- **Webhooks**: Sie müssen Webhooks in Tableau Cloud neu erstellen. Siehe [Tableau-Webhooks](https://help.tableau.com/current/developer/webhooks/de-de/index.html).
- **Einbettungslösungen**: Wenn Tableau Server-Ansichten in andere Anwendungen eingebettet sind, müssen diese Lösungen aktualisiert werden, um Tableau Cloud-Konfigurationen zu verwenden. Dazu gehören unter anderem die URL des Inhaltselements, die Art, wie die Webseite mit den Elementen interagiert und die Authentifizierung bei der Visualisierung.
- **Dashboard-Erweiterungen**: Je nach Anwendungsfall müssen Dashboard-Erweiterungen ggf. an die neue Tableau Cloud-Umgebung angepasst werden. Siehe [Dashboard-Erweiterungen](https://help.tableau.com/current/pro/desktop/de-de/dashboard_extensions.htm). Ihr Tableau-Administrator muss möglicherweise [die Unterstützung für Dashboard-Erweiterungen auf Ihrer Cloud-Site einrichten](https://help.tableau.com/current/online/de-de/dashboard_extensions_server.htm).
- **Datenmanagement**: Wenn Ihre Organisation über Datenmanagementfunktionen verfügt (entweder durch zuvor erworbenes Tableau Data Management oder durch den Kauf von Tableau Enterprise), müssen Sie Datenqualitätswarnungen und Feldbeschreibungen aktualisieren. Siehe [Virtuelle Verbindungen und Datenrichtlinien.](https://help.tableau.com/current/online/de-de/dm_vconn_overview.htm)

## Migrations-Workflow

Dieses Handbuch ist nach einem schrittweisen Prozess für die Migration zu Tableau Cloud aufgebaut:

1. [Planen Ihrer Migration](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part1.htm)
2. [Erstellen und konfigurieren einer Tableau Cloud-Site](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2.htm)
3. [Virtuelle Verbindungen migrieren](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part2-5.htm)
4. [Migrieren von Datenquellen, Arbeitsmappen und Prep-Schemata zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part3.htm)
5. [Neuerstellen von Aktualisierungszeitplänen für Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part4.htm)
6. [Konfigurieren von Berechtigungen und Inhaltszugriff für migrierte Benutzer](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part5.htm)
7. [Hinzufügen restlicher Benutzer zu Tableau Cloud](https://help.tableau.com/current/guides/migration/de-de/cloud_migration_part6.htm)
8. **Sie sind hier**: Checkliste für die Benutzermigration