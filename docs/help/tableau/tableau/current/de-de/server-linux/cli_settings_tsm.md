---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b49417c59b2ec6879cfe489c7a8ee1667bb10074374ac93a591bbcd941d5ad7a
title: tsm settings
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/cli_settings_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/cli_settings_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4e0b5557c01bd4f97befeb232b7d11ade355849c870eb96009e1659c40f99853
description: Reference for tsm settings commands to export and import Tableau Server configuration values.
---
[Zum Hauptinhalt springen](#main-content)

# tsm settings

Sie können die Befehle vom Typ `tsm settings` verwenden, um Konfigurationswerte zu exportieren (abzurufen) und zu importieren (festzulegen).

- [tsm settings clone](#TSMSettingsClone)
- [tsm settings export](#TSMExport)
- [tsm settings import](#TSMSet)

**Wichtig**: Die in diesem Thema referenzierte Serverkonfigurationsdatei enthält eine Kopie der primären Keystore-Datei, die zum Verschlüsseln von Konfigurationsgeheimnissen verwendet wird. Sie sollten unbedingt zusätzliche Maßnahmen zum Absichern der Knotenkonfigurationsdatei ergreifen, indem Sie Mechanismen einsetzen, wie sie unter [Sichern von Geheimnissen für Import- und Exportvorgänge](https://help.tableau.com/current/server-linux/de-de/security_secret_storage.htm#Securing) beschrieben werden.

## tsm settings clone

Erstellen Sie eine "Clone-Payload", die aus der Konfiguration und Topologie der Tableau Server-Installation besteht (einschließlich externer Dienste und Ports). Diese Payload kann verwendet werden, um eine exakte Kopie der Serverinstallation neu zu erstellen. Dieser Befehl funktioniert am besten mit einer Serverinstallation, die ein externes Repository und einen externen Dateispeicher enthält. Einzelheiten zur Verwendung der Clone-Payload zum Erstellen einer Kopie einer Installation finden Sie unter [Klonen von Tableau Server](https://help.tableau.com/current/server-linux/de-de/server_clone.htm).

### Synopse

`tsm settings clone --output-directory <output-directory> [global options]`

### Optionen

\-d, --output-directory <Ausgabeverzeichnis>

Erforderlich.

Gibt den Speicherort an, an den die Clone-Payload geschrieben wird.

## tsm settings export

Exportieren Sie die aktuelle Serverkonfiguration und Topologie in eine Datei.

Die folgenden Dateien werden mit den Befehlen `tsm settings import` oder `tsm settings export` nicht exportiert oder importiert. Sie müssen diese Dateien manuell verwalten:

- SAML-Zertifikatsdatei
- SAML-Schlüsseldatei
- SAML IdP Metadaten-Datei
- OpenID.static.file
- Kerberos.keytab-Datei
- LDAP Kerberos Keytab-Datei
- LDAP Kerberos Konfigurationsdatei
- Gegenseitige SSL-Zertifikatsdatei
- Gegenseitige SSL-Widerrufsdatei
- Anpassung der Header-Logodatei
- Anpassung Anmelde-Logo-Datei
- Anpassung kompakte Logo-Datei

### Synopse

`tsm settings export --output-config-file <path/to/output_file.json> [global options]`

### Optionen

\-f, --output-config-file <Datei>

Erforderlich.

Gibt den Speicherort und den Namen der Datei an, die durch diesen Vorgang erstellt wird.

## tsm settings import

Importieren Sie die Serverkonfiguration oder Topologie.

Die folgenden Dateien werden mit den Befehlen `tsm settings export` oder `tsm settings import` nicht exportiert oder importiert. Sie müssen diese Dateien manuell verwalten:

- SAML-Zertifikatsdatei
- SAML-Schlüsseldatei
- SAML IdP Metadaten-Datei
- OpenID.static.file
- Kerberos.keytab-Datei
- LDAP Kerberos Keytab-Datei
- LDAP Kerberos Konfigurationsdatei
- Gegenseitige SSL-Zertifikatsdatei
- Gegenseitige SSL-Widerrufsdatei
- Anpassung der Header-Logodatei
- Anpassung Anmelde-Logo-Datei
- Anpassung kompakte Logo-Datei

### Synopse

`tsm settings import --import-config-file <path/to/import_file.json> [global options]`

### Optionen

\-f,--import-config-file <DATEI>

Erforderlich.

Pfad zur Eingabedatei.

\--config-only

Optional.

\--topology-only

Optional.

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