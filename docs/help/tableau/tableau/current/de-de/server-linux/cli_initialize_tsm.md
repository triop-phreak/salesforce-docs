---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6337d7225586fb4abcf9bc6eb30237fe62092c0dff02ded6d27e2c28a4d58fe
title: tsm initialize
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cli_initialize_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cli_initialize_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 891447610196a41cc6e963e887eff0773c1356dfff13f003047e6ffec852049b
description: Reference for the tsm initialize command to initialize Tableau Server after applying changes.
---
[Zum Hauptinhalt springen](#main-content)

# tsm initialize

Mit dem Befehl `tsm initialize` können Sie Tableau Server initialisieren.

**Hinweis:** Vor dem Ausführen von `tsm initialize` müssen Sie ausstehende Änderungen anwenden oder verwerfen. Ansonsten treten bei der Initialisierung Fehler auf. Mit dem Befehl `[tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply)` können Sie die ausstehenden Änderungen anwenden. Mit dem Befehl `[tsm pending-changes discard](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-discard)` können Sie ausstehende Änderungen verwerfen, die nicht angewendet werden sollen.

### Synopse

`tsm initialize [options] [global options]`

### Optionen

\-r,--start-server

Optional. Nach dem Abschluss der Initialisierung sollte der Server weiterhin ausgeführt werden.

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