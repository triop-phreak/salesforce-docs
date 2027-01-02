---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 022bd3a8eddb1fb7442b6c011e870e2aac0a7896d6d4128c394d0f063f2ffb9b
title: tsm restart
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/cli_restart_tsm.md
canonical_url: https://help.tableau.com/current/server/de-de/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2de31ad5de230b7c2ac38cb34b2db9f0ed3e811aac043d85012bfdbf74bd1e05
description: Reference for the tsm restart command to stop and restart Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# tsm restart

Mit dem Befehl `tsm restart` können Sie Tableau Server neu starten. Der Befehl stoppt den Server bei Bedarf und startet ihn dann.

### Synopse

`tsm restart [global options]`

### Option

\--request-timeout <Zeitüberschreitung in Sekunden>

Optional.

Wartezeit, bis der Befehl abgeschlossen ist. Der Standardwert beträgt 1800 (30 Minuten).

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