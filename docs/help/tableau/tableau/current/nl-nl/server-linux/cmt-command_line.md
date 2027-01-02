---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b66bcedf044afc8fba5a5d580b70fe4bf3e61f7539599b382b3c16d03021dfb
title: De Content Migration Tool opdrachtregelinterface gebruiken
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/server-linux/cmt-command_line.md
canonical_url: https://help.tableau.com/current/server-linux/nl-nl/cmt-command_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6eb3035859361824073cf2f1920511eaf47c1b6d193711838677f39898981be3
description: Reference for the Content Migration Tool tabcmt.cmd command-line interface for migrate, license, and update.
products:
  - Tableau Advanced Management
---
[Doorgaan naar hoofdinhoud](#main-content)

# De Content Migration Tool van Tableau opdrachtregelinterface gebruiken

De Content Migration Tool van Tableau bevat een command-lijninterface, `tabcmt.cmd`, die zich bevindt in de installatiemap. De standaardinstallatiemap is `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool` (32-bits Windows) of `%PROGRAMFILES(x86)%\Tableau\Tableau Content Migration Tool` (64-bits Windows).

**Opmerking:** Het hulpprogramma `tabcmt.cmd` is niet hetzelfde als de Content Migration Tool\-consolerunner, `tabcmt-runner.exe`. De consolerunner is een afzonderlijk command-lijnhulpprogramma dat wordt gebruikt voor het uitvoeren van migraties vanaf de command-lijn. Zie [De Content Migration Tool van Tableau-consolerunner gebruiken](https://help.tableau.com/current/server-linux/nl-nl/cmt-deployment_console_runner.htm) voor informatie over het gebruik van de Content Migration Tool\-consolerunner.

Hier zijn de opdrachten die kunnen worden gebruikt met de opdrachtregel `tabcmt`:

- [migrate](#migrate)
- [help](#help)
- [update](#update)
- [version](#version)

## migrate

Opent een migratieplanbestand voor de migratiestap in de GUI:

tabcmt migrate <plan file>

## help

Hiermee wordt algemene Help-informatie over de opdrachtregelinterface en de beschikbare opdrachten weergegeven.

### Voorbeelden

Toon alle beschikbare opdrachten:

tabcmt help

Toon help- en gebruiksinformatie voor een specifieke opdracht:

tabcmt help <command>

## license

Verouderd in juli 2022.

Deze opdracht is alleen van toepassing op oudere licenties. Beheert de toepassingslicentie voor de huidige gebruiker.

### Voorbeelden

Toon de huidige licentie-informatie:

tabcmt license

Verwijder/activeer de huidige licentie:

edt license remove

Instellen/activeer een seriële sleutel of offline licentiesleutel:

tabcmt license <key>

Instellen/activeer met behulp van een licentiebestand:

tabcmt license <file path> \[--passphrase=<password>\]

## update

Beheert de opties voor toepassingsupdates.

### Voorbeelden

Toon de huidige update-instellingen:

tabcmt update

Schakel de automatische updatemeldingen in of uit:

tabcmt update --disabled=<true|false>

Stel de URL in om updates te detecteren/downloaden van:

tabcmt update --url=<url>

Schakel het tonen van bèta-updates in of uit. Stel dit in op "false" om alleen stabiele release-updates te tonen.

tabcmt update --beta=<true|false>

## version

Toont informatie over de huidige toepassingsversie.

tabcmt version

## Wie kan dit doen?

Om de command-lijninterface te gebruiken, moet u over het volgende beschikken:

- Beheerdersmachtigingen op de Content Migration Tool\-machine.
- Een gebruikersaccount voor de Tableau-site met een Explorer-rol of hoger.
- Machtigingen voor werkmap bekijken en downloaden/een kopie opslaan op de bronsite.
- Publicatierechten voor de bestemmingssite.