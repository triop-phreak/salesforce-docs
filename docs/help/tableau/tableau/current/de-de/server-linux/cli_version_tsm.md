---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0c9bf33c2f09d2b448baaa10123fc74a834cf2fa23406c473638a7cf81db55a
title: tsm version
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cli_version_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ff4f88b5cd6127e4a075659430d75190aba875a1ed77e2a45ac8ac7c425f614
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

Verwenden Sie dieses Flag, um dem selbstsignierten Zertifikat auf dem TSM-Controller zu vertrauen. Weitere Informationen zu vertrauenswürdigen Zertifikaten und CLI-Verbindungen finden Sie unter [Verbinden von TSM-Clients](https://help.tableau.com/current/server-linux/de-de/tsm_overview.htm#Connecti).

\-u, --username <Benutzer>

Zusammen mit `-p` oder `--password` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie ein Benutzerkonto an. Wenn Sie diese Option nicht einschließen, wird der Befehl mit den Anmeldeinformationen ausgeführt, mit denen Sie sich angemeldet haben.