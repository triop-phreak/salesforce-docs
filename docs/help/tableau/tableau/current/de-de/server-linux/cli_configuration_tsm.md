---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 055d3c15b4c27009d5d669f11c3aa8ae0ade0b7a91a1d9c510cc3dfb8f482787
title: tsm configuration
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cli_configuration_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cli_configuration_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e77db009b123ee96376e01e85040e8f03d9b806fcefeeeef5a6fdc00f964f6a
description: Reference for tsm configuration commands to get, set, and update Tableau Server configuration keys.
---
[Zum Hauptinhalt springen](#main-content)

# tsm configuration

Sie können die Befehle vom Typ `tsm configuration` verwenden, um Konfigurationsschlüsselwerte abzurufen, festzulegen und zu aktualisieren.

## "Unbekannter Schlüssel"-Antworten

Bestimmte Konfigurationsschlüssel geben eine "Unbekannter Schlüssel"-Antwort zurück, wenn Sie versuchen, ihren aktuellen Wert zu ermitteln, oder einen neuen Wert festlegen. Vergewissern Sie sich in diesem Fall, dass der Schlüssel richtig geschrieben ist, einschließlich der richtigen Großschreibung. Um den Wert zu ändern, verwenden Sie die `--force-keys`\-Option für den `tsm configuration set`\-Befehl. Eine Liste der Konfigurationsschlüssel, die Sie ändern können, finden Sie unter [tsm configuration set-Optionen](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm).

## Antworten mit "Null"-Wert

Bestimmte Konfigurationsschlüssel haben einen bestimmten Standardwert, geben aber eine "Null"-Antwort zurück, wenn Sie versuchen, ihren aktuellen Wert abzufragen. Diese Schlüssel verwenden einen Standardwert, der vom Tableau Server-Code abgeleitet ist. Wenn ein Schlüssel in den Optionen [tsm configuration set-Optionen](https://help.tableau.com/current/server-linux/de-de/cli_configuration-set_tsm.htm) mit einem bestimmten Standardwert aufgeführt ist und der Befehl `tsm configuration get` für den aktuellen Wert "Null" zurückgibt, wird der Standardwert durch den Code bestimmt, auf dem Tableau Server ausgeführt wird. Sie können den Schlüsselwert mit `tsm configuration set` festlegen, aber das ist nicht notwendig, wenn Sie den Wert nicht ändern wollen.

- [tsm configuration get](#TSMGet)
- [tsm configuration list-dynamic-keys](#TSMListDynamicKeys)
- [tsm configuration set](#TSMSet)

## tsm configuration get

Zeigen Sie die aktuelle Serverkonfiguration und Topologie an.

### Synopse

`tsm configuration get --key <config.key> [global options]`

### Option

\-k, --key

Erforderlich.

Der aktuelle Wert des festgelegten Konfigurationsschlüssels wird abgerufen.

## tsm configuration list-dynamic-keys

Zeigen Sie alle Konfigurationsschlüssel an, die dynamisch konfiguriert werden können (ohne Tableau Server neu zu starten).

### Synopse

`tsm configuration list-dynamic-keys [global options]`

## tsm configuration set

Richten Sie die Serverkonfiguration oder Topologie ein, oder importieren Sie sie.

Anführungszeichen am Anfang und Ende des Schlüssels `<config.key>` und des Werts `<config_value>` sind optional, es sei denn, sie enthalten Leerzeichen. In diesem Fall müssen Sie den Schlüssel oder den Wert in Anführungszeichen setzen.

**Hinweis:** Nach dem Festlegen eines Schlüsselwerts für die Konfiguration müssen Sie die ausstehenden Konfigurationsänderungen mithilfe von `[tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply)` anwenden. Bis dahin wird der neue Wert nicht von Tableau verwendet und nicht in den Ergebnissen eines `tsm configuration get`\-Befehls angezeigt. Sie können ausstehende Änderungen mithilfe von `tsm pending-changes list` anzeigen. Weitere Informationen finden Sie unter [tsm pending-changes](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm).

### Synopse

`tsm configuration set --key <config.key> --value <config_value> [global options]`

### Optionen

\-k,--key <config.key>

Erforderlich.

Konfigurationsschlüssel.

\-v,--value <config\_value>

Erforderlich. Ab den Wartungsversionen von März (Versionen 2021.2.10, 2021.3.9, 2021.4.5) werden Sie zur Eingabe des Wertes aufgefordert, wenn Sie diese Option nicht angeben.

Konfigurationswert.

\-d

Optional.

Setzen Sie den Konfigurationswert auf die Standardeinstellung zurück.

\-frc, --force-keys

Optional.

Erzwingen Sie das Hinzufügen eines Schlüssels zur Konfiguration, auch wenn er zuvor nicht vorhanden war.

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