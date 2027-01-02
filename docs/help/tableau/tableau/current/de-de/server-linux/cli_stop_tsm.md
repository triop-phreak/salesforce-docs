---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 441da65e6c3ef61c87c653f9a87bb71789c0feff72775231e9c6e0d0ddeb5ca4
title: tsm stop
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cli_stop_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cli_stop_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c0c8f9034ef510bd48bb2bbe15ba2595a01c5f592112bc8ec325bf8a3f5eb10b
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

Verwenden Sie dieses Flag, um dem selbstsignierten Zertifikat auf dem TSM-Controller zu vertrauen. Weitere Informationen zu vertrauenswürdigen Zertifikaten und CLI-Verbindungen finden Sie unter [Verbinden von TSM-Clients](https://help.tableau.com/current/server-linux/de-de/tsm_overview.htm#Connecti).

\-u, --username <Benutzer>

Zusammen mit `-p` oder `--password` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie ein Benutzerkonto an. Wenn Sie diese Option nicht einschließen, wird der Befehl mit den Anmeldeinformationen ausgeführt, mit denen Sie sich angemeldet haben.