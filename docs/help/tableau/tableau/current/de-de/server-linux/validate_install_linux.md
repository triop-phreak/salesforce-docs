---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 835867b7bd926a596b594fa39ef49cbda6b5f32632fee351485eb22e10671f69
title: Validieren der Installation
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f217aa7228556e2ba87fdceda6e759d41a76c540a73cb14f9cd4e94b63e33ea1
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[Zum Hauptinhalt springen](#main-content)

# Validieren der Installation

Um zu prüfen, ob Tableau Server installiert ist und ordnungsgemäß ausgeführt wird, und um die Verwaltungsansichten zu überprüfen, müssen Sie den PostgreSQL-Treiber installieren.

## Voraussetzungen

Bevor Sie mit dem Verfahren in diesem Thema fortfahren, müssen die folgenden Voraussetzungen wie im Abschnitt [Installieren und Konfigurieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/install_config_top.htm) beschrieben erfüllt sein:

- [Installieren und Initialisieren von TSM](https://help.tableau.com/current/server-linux/de-de/setup.htm)
- [Aktivieren und Registrieren von Tableau Server](https://help.tableau.com/current/server-linux/de-de/activate.htm)
- [Konfigurieren der Einstellungen für den ursprünglichen Knoten](https://help.tableau.com/current/server-linux/de-de/config_general.htm)
- [Hinzufügen eines Administratorkontos](https://help.tableau.com/current/server-linux/de-de/startup.htm)

## Installieren des PostgresSQL-Treibers und Validieren der Installation

So validieren Sie die Installation:

1. Laden Sie die PostgreSQL-Treiber von der [Seite "Treiber-Download"](https://www.tableau.com/de-de/support/drivers) herunter.
2. Kopieren Sie die .jar-Datei in diesen Ordner (Sie müssen ihn möglicherweise manuell erstellen): `/opt/tableau/tableau_driver/jdbc`.
3. Starten Sie TSM neu:
    
    `tsm restart`
4. Um zu bestätigen, dass die Treiberinstallation erfolgreich war, navigieren Sie zu [Verwaltungsansichten](https://help.tableau.com/current/server-linux/de-de/adminview.htm) Tableau Server.