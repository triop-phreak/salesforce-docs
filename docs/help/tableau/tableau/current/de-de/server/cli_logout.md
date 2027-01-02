---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8400cbd881eaf5c65f508cd46267001d65fc8781611c50f12d93da4623767a3d
title: tsm logout
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/cli_logout.md
canonical_url: https://help.tableau.com/current/server/de-de/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 041e7c2cf5402c0fa6fb2ad81d23a52ae70a9a014796fc136739d1450681fafa
description: Reference for the tsm logout command to log out of Tableau Services Manager.
---
[Zum Hauptinhalt springen](#main-content)

# tsm logout

Mit dem Befehl `tsm logout` können Sie sich bei Tableau Services Manager (TSM) abmelden.

### Synopse

`tsm logout [global options]`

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

Verwenden Sie dieses Flag, um dem selbstsignierten Zertifikat auf dem TSM-Controller zu vertrauen. Weitere Informationen zu vertrauenswürdigen Zertifikaten und CLI-Verbindungen finden Sie unter [Verbinden von TSM-Clients](https://help.tableau.com/current/server/de-de/tsm_overview.htm#Connecti).

\-u, --username <Benutzer>

Zusammen mit `-p` oder `--password` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie ein Benutzerkonto an. Wenn Sie diese Option nicht einschließen, wird der Befehl mit den Anmeldeinformationen ausgeführt, mit denen Sie sich angemeldet haben.