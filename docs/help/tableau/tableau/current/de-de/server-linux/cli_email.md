---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 162b80907386b732434ed2914238deb409269d84b6d2923c3f1df82a3c1b79e0
title: tsm E-Mail
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cli_email.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cli_email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1357368f00875b278ef7530c5c0caad41778a2ab188dd92e09e16560ea872359
description: Reference for the tsm email command to view and test the Tableau Server SMTP configuration.
---
[Zum Hauptinhalt springen](#main-content)

# tsm E-Mail

Verwenden Sie den Befehl `tsm email`, um Ihre SMTP-Konfiguration anzuzeigen und zu testen.

Weitere Informationen zur Konfiguration von SMTP finden Sie unter [Konfigurieren des SMTP-Setups](https://help.tableau.com/current/server-linux/de-de/config_smtp.htm).

## tsm E-Mail Test-smtp-Verbindung

Führen Sie diesen Befehl aus, um die STMP-Verbindung zu testen. Bei der Ausführung versucht TSM, eine Verbindung mit dem SMTP-Server herzustellen, den Sie für Tableau Server konfiguriert haben. TSM gibt auch einen Verbindungsstatus und die Details der SMTP-Konfiguration zurück.

In einigen Fällen gibt der Befehl einen falsch-positiven Status zurück. Wenn Ihr Postfix SMTP-Server beispielsweise auf TLS festgelegt ist, Tableau Server jedoch nicht für TLS konfiguriert ist, wird die Verbindung hergestellt, und TSM meldet eine erfolgreiche Verbindung. In diesem Szenario lehnt Postfix die E-Mail-Nachricht jedoch tatsächlich ab, nachdem TSM eine Verbindung hergestellt hat.

### Synopse

`tsm email test-smtp-connection [global options]`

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