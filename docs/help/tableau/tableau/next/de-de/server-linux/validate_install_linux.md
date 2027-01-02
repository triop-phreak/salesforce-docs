---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d235136085181ae70c2b74adb618091ff4edd232634d043accd2d12fb3499aa0
title: Validieren der Installation
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17be17d06e666b628755579c18bdea9d4647318103a436f08ca9cc6a47b38fcc
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Zum Hauptinhalt springen](#main-content)

# Validieren der Installation

Um zu prüfen, ob Tableau Server installiert ist und ordnungsgemäß ausgeführt wird, und um die Verwaltungsansichten zu überprüfen, müssen Sie den PostgreSQL-Treiber installieren.

## Voraussetzungen

Bevor Sie mit dem Verfahren in diesem Thema fortfahren, müssen die folgenden Voraussetzungen wie im Abschnitt [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/install_config_top.htm) beschrieben erfüllt sein:

- [Installieren und Initialisieren von TSM](https://help.tableau.com/v0.0/server-linux/de-de/setup.htm)
- [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/activate.htm)
- [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/v0.0/server-linux/de-de/config_general.htm)
- [Hinzufügen eines Administratorkontos](https://help.tableau.com/v0.0/server-linux/de-de/startup.htm)

## Installieren des PostgresSQL-Treibers und Validieren der Installation

So validieren Sie die Installation:

1. Laden Sie die PostgreSQL-Treiber von der [Seite "Treiber-Download"](https://www.tableau.com/de-de/support/drivers) herunter.
2. Kopieren Sie die .jar-Datei in diesen Ordner (Sie müssen ihn möglicherweise manuell erstellen): `/opt/tableau/tableau_driver/jdbc`.
3. Starten Sie TSM neu:
    
    `tsm restart`
4. Um zu bestätigen, dass die Treiberinstallation erfolgreich war, navigieren Sie zu [Verwaltungsansichten](https://help.tableau.com/v0.0/server-linux/de-de/adminview.htm) Tableau Server.