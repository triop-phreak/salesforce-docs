---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1a363fb812e3635de5023ce08836a7fb111c0bd3bb33908b33e178b4065215c8
title: tsm login
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/cli_login.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e2a0a67f82dadfdac7a54feec439e0eb1d100291b13940dea8c9e712614a7d31
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Zum Hauptinhalt springen](#main-content)

# tsm login

Melden Sie sich mithilfe des Befehls `tsm login` von einem Remote-Knoten bei Tableau Services Manager an.

Wenn das Konto, bei dem Sie angemeldet sind, Mitglied der von TSM autorisierten Gruppe ist, müssen Sie keine Anmeldeinformationen zur Ausführung von Befehlen bereitstellen, wenn Sie tsm CLI lokal ausführen. Weitere Informationen finden Sie unter [Authentifizierung mit tsm CLI](https://help.tableau.com/v0.0/server/de-de/tsm.htm#Authenti).

### Synopse

`tsm login [global options]`

## Globale Optionen

\-h, --help

Optional.

Hilfe zum Befehl anzeigen.

\-p, --password <Kennwort>

Zusammen mit `-u` oder `--username` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie das Kennwort für den in `-u` oder `--username` angegebenen Benutzer an.

Wenn das Kennwort Leerzeichen oder Sonderzeichen enthält, schließen Sie es in Anführungszeichen ein:

`--password "my password"`

\-s, --server https://<hostname>:8850

Optional.

Adresse, die für Tableau Services Manager verwendet wird. Die URL muss mit `https` beginnen, Port 8850 enthalten und den Servernamen nicht als IP-Adresse verwenden. Zum Beispiel `https://<tsm_hostname>:8850`. Wenn kein Server angegeben wird, dann wird `https://<localhost | dnsname>:8850` verwendet.

\--trust-admin-controller-cert

Optional.

Verwenden Sie dieses Flag, um dem selbstsignierten Zertifikat auf dem TSM-Controller zu vertrauen. Weitere Informationen zu vertrauenswürdigen Zertifikaten und CLI-Verbindungen finden Sie unter [Verbinden von TSM-Clients](https://help.tableau.com/v0.0/server/de-de/tsm_overview.htm#Connecti).

\-u, --username <Benutzer>

Zusammen mit `-p` oder `--password` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie ein Benutzerkonto an. Wenn Sie diese Option nicht einschließen, wird der Befehl mit den Anmeldeinformationen ausgeführt, mit denen Sie sich angemeldet haben.