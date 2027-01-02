---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: feecca86dbe495d2c5ba001053563b4715122108fdd09b33a5f70adc59c5fdad
title: tsm register
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 42bdc579952e212fadbab4904b0c26b50e6c9e78f56cf906fa202487d6636dc3
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[Zum Hauptinhalt springen](#main-content)

# tsm register

Mit dem Befehl `tsm register` können Sie Tableau Server registrieren. Mit diesem Befehl können Sie (mithilfe der Option `--template`) die Registrierungsdateivorlage anzeigen oder den Pfad zu einer vollständigen Registrierungsdatei (mithilfe der Option `--file`) bereitstellen. Beim Aufrufen des Befehls `tsm register`, müssen Sie eine dieser zwei Optionen verwenden.

### Synopse

`tsm register --template | --file <registration-filename> [global options]`

### Optionen

\--file <registration-filename>

Erforderlich.

Pfad zur Datei, die die Registrierungsdaten enthält.

\--template

Erforderlich.

Zeigt die Vorlage für die Registrierungsdatei an.

### Registrierungsfelder

Die Registrierungsdatei enthält die folgenden Felder.

`first_name`

Der Vorname der Person, die Tableau Server registriert.

`last_name`

Der Nachname der Person, die Tableau Server registriert.

`phone`

Die Telefonnummer der Kontaktperson für diese Registrierung.

`email`

Die E-Mail-Adresse der Kontaktperson für diese Registrierung.

`company`

Der Name der Organisation, die Tableau Server registriert.

`industry`

Die Branche der Organisation.

`company_employees`

Die Anzahl der Mitarbeiter in der Organisation.

`department`

Die Abteilung der Person, die Tableau Server innerhalb der Organisation registriert.

`title`

Die Stellenbezeichnung der Person, die Tableau Server registriert.

`city`

Der Ort, an dem sich die Organisation oder die sich registrierende Person befindet.

`state`

Das Bundesland oder die Provinz, in dem/der sich die Organisation oder die registrierende Person befindet.

`zip`

Die Postleitzahl des Unternehmens oder der sich registrierenden Person.

`country`

Das Land, in dem die Organisation oder die sich registrierende Person befindet.

`opt_in`

Gibt an, ob Sie damit einverstanden sind, Marketingmitteilungen von Tableau zu erhalten. Für viele Länder lautet der Standardwert `false`. Länderspezifische Gesetze können sich auf die Standardeinstellung für dieses Feld auswirken. Weitere Informationen finden Sie in der [Datenschutzerklärung](https://www.salesforce.com/ap/company/privacy/) auf der Salesforce-Website.

`eula`

Bestätigt, dass Sie die Lizenzvereinbarung für Endbenutzer (EULA) akzeptieren. Der Standardwert lautet `accept`. Um Tableau Server verwenden zu können, müssen Sie die EULA akzeptieren. Wenn Sie nicht akzeptieren, können Sie Tableau Server nicht ausführen.

## Globale Optionen

\-h, --help

Optional.

Hilfe zum Befehl anzeigen.

\-p, --password <Kennwort>

Zusammen mit `-u` oder `--username` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie das Kennwort für den in `-u` oder `--username` angegebenen Benutzer an.

Wenn das Kennwort Leerzeichen oder Sonderzeichen enthält, schließen Sie es in Anführungszeichen ein:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Optional.

Adresse, die für Tableau Services Manager verwendet wird. Die URL muss mit `https` beginnen, Port 8850 enthalten und den Servernamen nicht als IP-Adresse verwenden. Zum Beispiel `https://<tsm_hostname>:8850`. Wenn kein Server angegeben wird, dann wird `https://<localhost | dnsname>:8850` verwendet.

\--trust-admin-controller-cert

Optional.

Verwenden Sie dieses Flag, um dem selbstsignierten Zertifikat auf dem TSM-Controller zu vertrauen. Weitere Informationen zu vertrauenswürdigen Zertifikaten und CLI-Verbindungen finden Sie unter [Verbinden von TSM-Clients](https://help.tableau.com/current/server-linux/de-de/tsm_overview.htm#Connecti).

\-u, --username <Benutzer>

Zusammen mit `-p` oder `--password` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie ein Benutzerkonto an. Wenn Sie diese Option nicht einschließen, wird der Befehl mit den Anmeldeinformationen ausgeführt, mit denen Sie sich angemeldet haben.