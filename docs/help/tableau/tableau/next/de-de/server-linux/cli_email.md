---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b2869a742e9fa5a4e0431d15e40fcd0bfc902bfbeeb812eb60bd05670326d814
title: tsm E-Mail
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/cli_email.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/cli_email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ee446129612d23c22c5f608c3e37595dc20b74e3bf7cdd17ae0c2be8f64a9a9
description: Reference for the tsm email command to view and test the Tableau Server SMTP configuration.
---
[Zum Hauptinhalt springen](#main-content)

# tsm E-Mail

Verwenden Sie den Befehl `tsm email`, um Ihre SMTP-Konfiguration anzuzeigen und zu testen.

Weitere Informationen zur Konfiguration von SMTP finden Sie unter [Konfigurieren des SMTP-Setups](https://help.tableau.com/v0.0/server-linux/de-de/config_smtp.htm).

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

Verwenden Sie dieses Flag, um dem selbstsignierten Zertifikat auf dem TSM-Controller zu vertrauen. Weitere Informationen zu vertrauenswürdigen Zertifikaten und CLI-Verbindungen finden Sie unter [Verbinden von TSM-Clients](https://help.tableau.com/v0.0/server-linux/de-de/tsm_overview.htm#Connecti).

\-u, --username <Benutzer>

Zusammen mit `-p` oder `--password` erforderlich, wenn keine Sitzung aktiv ist.

Geben Sie ein Benutzerkonto an. Wenn Sie diese Option nicht einschließen, wird der Befehl mit den Anmeldeinformationen ausgeführt, mit denen Sie sich angemeldet haben.