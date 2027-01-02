---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43f308448a11c30b4b46492dc155e56b1ecddadd48dff5b2fa797c09198b26da
title: Använda kommandoradsgränssnittet för Content Migration Tool
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/online/cmt-command_line.md
canonical_url: https://help.tableau.com/current/online/sv-se/cmt-command_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d409abd7efbf9ca57a3bf41ecacb82f6cacb7f67bff862672f72583d7c1f91c1
description: Reference for the Content Migration Tool tabcmt.cmd command-line interface for migrate, license, and update.
products:
  - Tableau Advanced Management
---
[Hoppa till huvudinnehåll](#main-content)

# Använda kommandoradsgränssnittet för Tableau Content Migration Tool

Tableau Content Migration Tool inkluderar ett kommandoradsgränssnitt, `tabcmt.cmd`, som finns i installationsmappen. Standardinstallationsmappen är `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool` (32-bitars Windows) eller `%PROGRAMFILES(x86)%\Tableau\Tableau Content Migration Tool` (64-bitars Windows).

**Obs!** Verktyget `tabcmt.cmd` är inte samma som Content Migration Tool\-konsolprogrammet `tabcmt-runner.exe`. Konsolprogrammet är ett separat kommandoradsverktyg som används för att köra migreringar från kommandoraden. Information om hur du använder konsolprogrammet för Content Migration Tool finns i [Använda konsolprogrammet för Tableau Content Migration Tool](https://help.tableau.com/current/online/sv-se/cmt-deployment_console_runner.htm).

Följande kommandon kan användas med kommandoraden i `tabcmt`:

- [migrera](#migrate)
- [hjälp](#help)
- [uppdatera](#update)
- [version](#version)

## migrera

Öppnar en migreringsplan-fil till migrera-steget i det grafiska användargränssnittet:

tabcmt migrate <plan file>

## hjälp

Visar allmän hjälp om kommandoradsgränssnittet och tillgängliga kommandon.

### Exempel

Visa alla tillgängliga kommandon:

tabcmt help

Visa hjälp och användningsinformation för ett specifikt kommando:

tabcmt help <command>

## licens

Inaktuellt i juli 2022.

Det här kommandot används bara med äldre licenser. Hanterar programlicensen för den aktuella användaren.

### Exempel

Visa information om aktuell licens:

tabcmt license

Ta bort/inaktivera den aktuella licensen:

edt license remove

Ange/aktivera ett serienummer eller en offlineproduktnyckel:

tabcmt license <key>

Ange/aktivera med en licensfil:

tabcmt license <file path> \[--passphrase=<password>\]

## uppdatera

Hanterar alternativen för programuppdateringar.

### Exempel

Visa de aktuella uppdateringsinställningarna:

tabcmt update

Aktivera eller inaktivera automatiska uppdateringsmeddelanden:

tabcmt update --disabled=<true|false>

Ange URL att detektera/ladda ner uppdateringar från:

tabcmt update --url=<url>

Aktivera eller inaktivera visning av betauppdateringar: Ange som falskt för att endast visa stabila versionsuppdateringar.

tabcmt update --beta=<true|false>

## version

Visar versionsinformation för det aktuella programmet.

tabcmt version

## Vem kan göra detta?

För att använda kommandoradsgränssnittet måste du ha alla följande:

- Administratörsbehörighet på datorn med Content Migration Tool.
- Användarkonto till Tableau-platser med rollen Explorer eller högre.
- Behörighet att visa och ladda ner arbetsbok/spara en kopia på källplatsen.
- Publiceringsbehörighet för målplatsen.