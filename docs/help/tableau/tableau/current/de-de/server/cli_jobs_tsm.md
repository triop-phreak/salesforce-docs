---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e4b3371bfc26f7df823b439155919ba9c5045bf2666360a0badee71de3a7064c
title: tsm jobs
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server/cli_jobs_tsm.md
canonical_url: https://help.tableau.com/current/server/de-de/cli_jobs_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc2a8bb81ce02cebec2d519867c09b9eaf03a18b68f5312976559d51f81307b6
description: Reference for tsm jobs commands to list, reconnect to, and cancel Tableau Server jobs.
---
[Zum Hauptinhalt springen](#main-content)

# tsm jobs

Mit den `tsm jobs`\-Befehlen können Sie Aufträge auflisten, abbrechen und erneut eine Verbindung zu ihnen herstellen.

- [cancel](#tsm)
- [list](#tsm2)
- [reconnect](#tsm3)

## tsm jobs cancel

Hiermit brechen Sie einen Auftrag auf dem Server ab. Jeder Auftrag kann abgebrochen werden, bevor er ausgeführt wird (wenn er sich in der Warteschlange befindet). Nur bestimmte Aufträge können abgebrochen werden, wenn sie bereits ausgeführt werden: Bereinigen, Dateispeicher deaktivieren, Sicherung erstellen, Server neu starten, Server starten. Weitere Informationen zum Abbrechen von Aufträgen finden Sie unter [Abbrechen von TSM-Aufträgen](https://help.tableau.com/current/server/de-de/tsm-jobs-cancel.htm).

### Synopse

`tsm jobs cancel --id <jobID> [global options]`

### Optionen

\-i,--id <Auftrags-ID>

Erforderlich.

ID des Auftrags, der abgebrochen werden soll.

## tsm jobs list

Listen Sie asynchrone Aufträge auf dem Server auf.

### Synopse

`tsm jobs list [--status <status>] [global options]`

### Optionen

\-t,--status <Status>

Optional.

Es wird nach Aufträgen gefiltert, die dem angegebenen Status entsprechen.

## tsm jobs reconnect

Stellen Sie erneut eine Verbindung zu einem asynchronen Auftrag her, um seinen Fortschritt anzuzeigen. Wenn keine Auftrags-ID angegeben wird, wird eine Verbindung zum neuesten Auftrag hergestellt.

### Synopse

`tsm jobs reconnect[--id <jobID>] [global options]`

### Optionen

\-i,--id <Auftrags-ID>

Optional.

Gibt die ID des Auftrags an, zu dem die erneute Verbindung hergestellt werden soll.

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