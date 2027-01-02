---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b13d49b6f8cf36cc7f20a75af9568e1178aa32be41f0710e87d185249ad9d39
title: Migrieren von Tableau Bridge zu Outbound Private Connect
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/de-de/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d234cbcb850ee2eb73ac63f79b0d966ac6c4b7166c492b1cdb17f6f72c52c2c
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Migrieren von Tableau Bridge zu Outbound Private Connect

Tableau Bridge, Data Connect und Private Connect erfüllen alle die Sicherheits- und Netzwerkanforderungen, die bei der Arbeit mit Tableau Cloud und privaten Daten erforderlich sind. In einigen Fällen bietet Private Connect eine einfachere und wartungsärmere Lösung als Tableau Bridge oder Data Connect. Sie könnten daher eine Arbeitsmappe oder Datenquelle aktualisieren, sodass sie Private Connect anstelle von Tableau Bridge oder Data Connect verwendet. Sie können für eine Arbeitsmappe oder Datenquelle Private Connect verwenden, indem Sie den Namen des Verbindungsservers (und ggf. den Port) ändern.

## Aktualisieren einer Datenquelle oder Arbeitsmappe, um eine private Verbindung zu verwenden

### Voraussetzungen

Sie benötigen folgende Informationen:

- Die Verbindungsadresse für die private Verbindung. Der Site-Administrator und der Cloud-Administrator haben Zugriff auf die Verbindungsadresse.
- Die Portnummer für die Datenbank, sofern sie sich von der aktuellen unterscheidet. Die Portnummer hängt von der Konfiguration des Endpunktdienstes in AWS ab. Die Person, die ihn konfiguriert hat (oder mit der Partei in Kontakt war, die dies getan hat), sollte wissen, ob eine andere Portnummer erforderlich ist. Auch der Site-Administrator und Cloud-Administrator kennen sie normalerweise.

### Aktualisieren der Verbindungsinformationen

1. Wählen Sie in der linken Navigationsleiste Untersuchen.
2. Öffnen Sie die veröffentlichte Datenquelle oder Arbeitsmappe.
3. Wenn es sich um eine Datenquelle handelt, wechseln Sie zur Registerkarte Verbindungen. Wenn es sich um eine Arbeitsmappe handelt, gehen Sie zur Registerkarte Datenquellen.
4. Wählen Sie für die Verbindung oder Datenquelle das Menü Aktionen (...) und dann Verbindung bearbeiten aus.
5. Ändern Sie den Servernamen in die Verbindungsadresse der privaten Verbindung.
6. Ändern Sie den Serverport in den neuen Port (falls eine Änderung erforderlich ist).
7. Ändern Sie den Netzwerktyp in Tableau Cloud.
8. Wählen Sie Speichern aus.

### Überlegungen zu Assets mit geplanten Extraktaktualisierungen

- Wenn Sie den Netzwerktyp von Privates Netzwerk in Tableau Cloud ändern, wird der Netzwerktyp, der von vorhandenen Extraktaktualisierungszeitplänen verwendet wird, nicht geändert. Wenn Sie den Netzwerktyp für ein Asset ändern, dem ein vorhandener Extraktaktualisierungszeitplan zugeordnet ist, müssen Sie einen neuen Extraktaktualisierungszeitplan erstellen.
- Extraktaktualisierungen über private Verbindungen zählen zu [gleichzeitigen Aktualisierungen](https://help.tableau.com/current/online/de-de/to_site_capacity.htm#site-extract-refresh-capacity), während dies bei einigen Extraktaktualisierungen mit Tableau Bridge nicht der Fall ist.