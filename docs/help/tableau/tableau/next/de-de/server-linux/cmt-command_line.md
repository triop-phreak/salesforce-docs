---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26cfed334fc6947e3e75bf707cd6806ac09d2733decd622020c6bc924f734078
title: Verwendung der Content Migration Tool Befehlszeilenschnittstelle
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/cmt-command_line.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/cmt-command_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 830c4e6effcdf4c881b01c88ebd0d219a23fe3c8347b6673d3dc1aaf49265ed6
description: Reference for the Content Migration Tool tabcmt.cmd command-line interface for migrate, license, and update.
products:
  - Tableau Advanced Management
---
[Zum Hauptinhalt springen](#main-content)

# Verwendung der Content Migration Tool von Tableau Befehlszeilenschnittstelle

Content Migration Tool von Tableau enthält eine Kommandozeile, `tabcmt.cmd`, die sich im Installationsordner befindet. Der Standardinstallationsordner ist `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool` (32-Bit-Windows) oder `%PROGRAMFILES(x86)%\Tableau\Tableau Content Migration Tool`(64-Bit-Windows).

**Anmerkung:** Das Dienstprogramm `tabcmt.cmd` ist nicht dasselbe wie der Content Migration ToolConsole Runner `tabcmt-runner.exe`. Der Console Runner ist ein separates Befehlszeilendienstprogramm, mit dem Migrationen über die Befehlszeile ausgeführt werden. Für weitere Informationen zur Verwendung von Content Migration ToolConsole Runner, siehe [Verwenden des Content Migration Tool von Tableau Konsolenläufers](https://help.tableau.com/v0.0/server-linux/de-de/cmt-deployment_console_runner.htm).

Die folgenden Befehle können mit der Befehlszeile `tabcmt` verwendet werden:

- [migrate](#migrate)
- [help](#help)
- [update](#update)
- [version](#version)

## migrate

Öffnet eine Migrationsplan-Datei für den Migrationsschritt in der GUI:

tabcmt migrate <plan file>

## help

Zeigt allgemeine Hilfe zur Kommandozeile und zu den verfügbaren Befehlen.

### Beispiele

Alle verfügbaren Befehle anzeigen:

tabcmt help

Zeigen Sie Hilfs- und Nutzungsinformationen für einen bestimmten Befehl an:

tabcmt help <command>

## license

Eingestellt im Juli 2022.

Dieser Befehl gilt nur für ältere Lizenzen. Verwaltet die Anwendungslizenz für den aktuellen Benutzer.

### Beispiele

Zeigt die aktuellen Lizenzinformationen an:

tabcmt license

Entfernen/Deaktivieren der aktuellen Lizenz:

edt license remove

Setzen/aktivieren Sie einen Serienschlüssel oder einen Offline-Lizenzschlüssel:

tabcmt license <key>

Einstellen/aktivieren über eine Lizenzdatei:

tabcmt license <file path> \[--passphrase=<password>\]

## update

Verwaltet die Optionen für Anwendungs-Updates.

### Beispiele

Zeigt die aktuellen Update-Einstellungen an:

tabcmt update

Aktivieren oder deaktivieren Sie die automatischen Aktualisierungsbenachrichtigungen:

tabcmt update --disabled=<true|false>

Legen Sie die URL zum Erkennen / Herunterladen von Updates fest:

tabcmt update --url=<url>

Aktivieren oder deaktivieren Sie die Anzeige der Beta-Updates. Auf "falsch" setzen, um nur stabile Versions-Updates anzuzeigen.

tabcmt update --beta=<true|false>

## version

Zeigt die Informationen zur aktuellen Anwendungsversion an.

tabcmt version

## Wer kann dies tun?

Zum Verwenden der Befehlszeile müssen Sie über Folgendes verfügen:

- Administratorberechtigungen auf dem Content Migration Tool\-Computer.
- Tableau Site-Benutzerkonto mit einer Explorer-Rolle oder höher.
- Berechtigungen "Arbeitsmappe anzeigen" und "Arbeitsmappe herunterladen"/"Kopie speichern" auf der Quellsite.
- Veröffentlichungsrechte für die Zielsite.