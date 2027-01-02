---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 17b738766d7d9d39d2bd64bad412bd601680d7fd9642f60fde3fe4df858e28d4
title: tsm version
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/cli_version_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eab8ba77cdada8ed3bd3b6fa4fb89e46cb195c2dc53d89224e128dc9819ed53f
description: Reference for the tsm version command to get the versions of TSM and Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# tsm version

Mit dem Befehl `tsm version` können Sie die Versionsnummer von TSM und Tableau Server abrufen.

### Synopse

`tsm version [global options]`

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

Verwenden Sie dieses Flag, um dem selbstsignierten Zertifikat auf dem TSM-Controller zu vertrauen. Weitere Informationen zu vertrauenswürdigen Zertifikaten und CLI-Verbindungen finden Sie unter [Verbinden von TSM-Clients](https://help.tableau.com/v0.0/server-linux/de-de/tsm_overview.htm#Connecti).

\-u, --username <Benutzer>

Zusammen mit `-p` oder `--password` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie ein Benutzerkonto an. Wenn Sie diese Option nicht einschließen, wird der Befehl mit den Anmeldeinformationen ausgeführt, mit denen Sie sich angemeldet haben.