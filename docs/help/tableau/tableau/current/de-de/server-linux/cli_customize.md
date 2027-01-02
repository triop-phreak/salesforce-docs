---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04d050610052ca43b754be8c81b335eeecb6d9f028f61048f5a3aeb06ca5b253
title: tsm customize
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cli_customize.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cli_customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c1b52b344c5797a197ee84cd8ec23db4f334022d68c4a5692abf5073e5c07309
description: Reference for the tsm customize command to brand the Tableau Server browser experience.
---
[Zum Hauptinhalt springen](#main-content)

# tsm customize

Mit dem Befehl `tsm customize` können Sie das Erscheinungsbild des Tableau Server-Clientbrowsers anpassen.

![Seite "Durchsuchen" von Tableau Server.](/tableau/current/de-de/server-linux/de-de/Img/custom_namelogo.png)

| Logo | Optionsflag | Minimale Größe/maximale Größe, in Pixel | Empfohlene Größe, in Pixel |
| --- | --- | --- | --- |
| **A**\- Fenster-Registerkarten-Logo | kann nicht geändert werden | kann nicht geändert werden | kann nicht geändert werden |
| **B** - Servername | `--server-name` | nicht zutreffend | nicht zutreffend |
| **C** - Kopfzeilenlogo | `--header-logo` | 32 x 32 min., 160 x 160 max. | 48 x 48 |
| **Nicht angezeigt**\- Anmelde-Logo | `--signin-logo` | 3000 x 3000 Max. |   |
| Kopfzeilenlogo/Anmelde-Logo | `--logo` | 32 x 32 min., 160 x 160 max. | 48 x 48 |
| **Nicht angezeigt**\- Logo wird bei minimiertem Navigationsbereich angezeigt | `--compact-logo` | 32 x 32 Max. | 32 x 32 |

Die verwendeten Bilddateien sollten im Format GIF, JPEG oder PNG vorliegen.

Die Hintergrundfarben der Kopfzeile und der Anmeldeseite sind nicht identisch. Wenn Sie dasselbe Bild für beide Speicherorte verwenden (wenn Sie z. B. die `--logo` verwenden), sieht Ihr Logo je nachdem, wo es in der Serveroberfläche angezeigt wird, möglicherweise anders aus.

Als Teil Ihres Disaster Recovery-Plans wird empfohlen, eine Sicherung der Anpassungsbilddateien an einem sicheren Speicherort außerhalb von Tableau Server aufzubewahren. Die Bilddateien, die Sie Tableau Server hinzufügen, werden vom Client-Dateidienst gespeichert und an andere Knoten verteilt. Die Dateien werden jedoch nicht in einem wiederherstellbaren Format gespeichert. Siehe [Tableau Server-Clientdateidienst](https://help.tableau.com/current/server-linux/de-de/server_process_cfs.htm).

### Synopse

`tsm customize [options] [global options]`

Nachdem Sie den `customize` Befehl ausgeführt haben, müssen Sie den folgenden Befehl ausführen, um Änderungen anzuwenden:

`tsm pending-changes apply`

### Optionen

**Hinweis:** Verwenden Sie den Pfad und den Namen der Bilddatei, die keine Leerzeichen enthalten dürfen.

\--compact-logo "<path-to-logo>"

Optional.

Geben Sie einen Pfad zur Bilddatei an, die angezeigt wird, wenn der Navigationsbereich minimiert ist. Die maximale (und optimale) Größe beträgt 32 x 32 Pixel.

\--header-logo "<path-to-logo>"

Optional.

Geben Sie einen Pfad zur Bilddatei an, die nur in der Kopfzeile angezeigt wird.

\--logo "<path-to-logo>"

Optional.

Pfad zur einzelnen Bilddatei, die für die Kopfzeile und das Anmeldefenster angezeigt wird.

\--restore-defaults

Optional.

Setzen Sie alle Anpassungsoptionen auf den standardmäßigen Installationsstatus zurück.

\--server-name <server\_name>

Optional.

Servername, der auf der Browserregisterkarte und in Meldungen angezeigt wird.

\--signin-logo "<path-to-logo>"

Optional.

Geben Sie einen Pfad zur Bilddatei an, die nur für das Anmeldefenster angezeigt wird.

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