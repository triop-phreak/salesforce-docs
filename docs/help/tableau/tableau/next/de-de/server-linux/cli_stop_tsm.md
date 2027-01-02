---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09e64cd75d5787bee019b7bdf64058cedad566373679740ed3e6fe8324d5b6ce
title: tsm stop
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/cli_stop_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/cli_stop_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ead7908734d8ecb7601c387e2c4ae0e9796fe7f56a52e3e1ec154fcfbe759b3d
description: Reference for the tsm stop command to stop Tableau Server.
---
[Zum Hauptinhalt springen](#main-content)

# tsm stop

Mit dem Befehl `tsm stop` können Sie Tableau Server stoppen. Dieser Befehl ist wirkungslos, falls Tableau Server bereits gestoppt wurde.

### Synopse

`tsm stop [option] [global options]`

### Optionen

\--ignore-node-status<nodeID>

Optional.

Der Status für die angegebenen Nodes wird ignoriert, wenn festgestellt wird, dass der Server angehalten wurde. Nützlich, wenn Sie einen fehlerhaften Node entfernen. Mehrere Nodes werden durch Kommas getrennt.

Wenn zum Beispiel die Knoten 2, 3 und 5 nicht mehr ordnungsgemäß reagieren: `tsm stop --ignore-node-status node2,node3,node5`

**Hinweis:** Option in Version 2020.1 hinzugefügt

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