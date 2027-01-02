---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8308565c534d92400bc5bc105c39489ca2327ac7b39eac20ffcda67e5d6a77e0
title: Info zur Umstellung von Extrakt-Upgrades aus dem .tde- in das .hyper-Format
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47af0ca329781d37fffa37d067051ad5dad72f09c9e70ef3c75c0fec9eba59e5
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[Zum Hauptinhalt springen](#main-content)

# Extrahieren des Upgrades in das .hyper-Format

In der Tableau-Version 2018 haben wir das `.hyper`\-Format für Tableau-Extrakte eingeführt, um das alte `.tde`\-Format zu ersetzen.Da das `.hyper`\-Format seit 2018 das Standardformat von Tableau zum Erstellen von Extrakten ist, liegt nun die große Mehrzahl der Extrakte als `.hyper`\-Dateien vor.Ab Anfang 2023 hat Tableau die Unterstützung für das `.tde`\-Format in Tableau Cloud und Tableau Public eingestellt.Weitere Informationen dazu Sie in diesem [Tableau Community-Beitrag](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL).

## Einstellung der Unterstützung für .tde-Dateien

Ab 2023 ist das `.tde`\-Format für Tableau-Extrakte veraltet.Dieses Format wurde 2018 durch das `.hyper`\-Format ersetzt, blieb aber für hochgeladene Dateien noch bis März 2023 gültig.

- Diese Änderung fand für Tableau Cloud und Tableau Public ab März 2023 statt.
- Ab Version 2023.1.0 von Tableau Server ist das Hochladen von Dateien im `.tde`\-Format standardmäßig deaktiviert.
- 2024.2 ist die letzte Version von Tableau Desktop, die .tde-basierte Arbeitsmappen, Datenquellen oder Lesezeichen unterstützt.Ab 2024.3 wird nur noch das .hyper-Format unterstützt.

## Manuelles Aktualisieren Ihres .tde-Extrakts mit Tableau Desktop

Wenn Sie Extrakte lokal verwalten, können Sie Ihren `.tde`\-Extrakt mithilfe von Tableau Desktop manuell in einen `.hyper`\-Extrakt upgraden.

**Hinweis:** Diese Funktionalität ist nur in Tableau Desktop\-Versionen 2024.2 und älter verfügbar.

1. Öffnen Sie in Tableau Desktop eine Arbeitsmappe, die einen `.tde`\-Extrakt verwendet.
2. Wählen Sie die Extraktdatenquelle im Menü Daten aus und wählen Sie dann Extrakt > Aktualisieren aus.
3. Wählen Sie Datei > Speichern aus, wodurch die Arbeitsmappe gespeichert und das Extrakt-Upgrade abgeschlossen wird.