---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4bf650f4f029b9a6ddd965e0b987255ed073b39025b37dc46823bb1df868c80
title: tsm reset
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cli_reset_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cli_reset_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 233149b3006e1696c653d60bc07d0e713b19280fc42841d84b4ca57a6043b321
description: Reference for the tsm reset command to clear the initial admin user before creating a new one.
---
[Zum Hauptinhalt springen](#main-content)

# tsm reset

Mithilfe des Befehls `tsm reset` können Sie den anfänglichen Benutzer mit Administratorrechten löschen und einen neuen Benutzer hinzufügen. Nach der Ausführung von `tsm reset` müssen Sie den Befehl `tabcmd [initialuser](https://help.tableau.com/current/server-linux/de-de/tabcmd_cmd.htm#initialu)` ausführen, um einen neuen anfänglichen Benutzer mit Administratorrechten zu erstellen. Der neue Name darf nicht mit dem Benutzernamen des vorherigen Benutzers mit Administratorrechten übereinstimmen.

Wenn Sie den vorhandenen ersten Administratorbenutzer verwenden möchten:

1. Führen Sie `tsm reset` aus, um den vorhandenen Erstbenutzer zurückzusetzen.
2. Führen Sie `tabcmd initialuser` aus, um einen neuen Erstadministrator zu erstellen.
3. Führen Sie `tsm reset` aus, um den neuen Administratorbenutzer zurückzusetzen.
4. Führen Sie `tabcmd initialuser` aus, um den ursprünglichen Erstadministrator erneut zu erstellen.

Wenn Ihr Unternehmen Active Directory oder LDAP für den Tableau-Identitätsspeicher verwendet, müssen das Konto und das Kennwort mit einem Konto im Verzeichnis übereinstimmen.

### Synopse

`tsm reset[option] [global options]`

### Option

\-d,--delete-all-sessions

Optional.

Löschen Sie beim Zurücksetzen des Servers alle aktiven Benutzersitzungen.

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