---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe166c8316e82fc4a9a3c1f18266ec63fb0854ab3ac48a7abbd2fd23c4941276
title: kerberosSettings-Entität
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server/entity_kerberos.md
canonical_url: https://help.tableau.com/v0.0/server/de-de/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7556e0d2fbc8bec0975f94d3cfa05d9bf7376a50dce2d4d2421d92f62398606f
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[Zum Hauptinhalt springen](#main-content)

# kerberosSettings-Entität

Überprüfen Sie vor dem Konfigurieren der Kerberos-Authentifizierung die [Kerberos-Anforderungen](https://help.tableau.com/v0.0/server/de-de/kerberos_requ.htm).

Verwenden Sie die Konfigurationsdateivorlage unten zum Erstellen einer .json-Datei. Nachdem Sie die entsprechenden Werte für die Optionen eingegeben haben, übermitteln Sie die "json"-Datei und wenden Sie dann die Einstellungen mithilfe folgender Befehle an:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`,

Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/v0.0/server/de-de/cli_pending-changes.htm#pending-changes-apply).

## Konfigurationsvorlage

Verwenden Sie diese Vorlage zum Konfigurieren der Kerberos-Einstellungen.

**Wichtig:** Bei allen Entitätsoptionen wird zwischen Groß- und Kleinschreibung unterschieden.

Weitere Einzelheiten zu Konfigurationsdateien, Entitäten und Schlüsseln finden Sie im Abschnitt [Beispiel für eine Konfigurationsdatei](https://help.tableau.com/v0.0/server/de-de/config_file_example.htm).

Verwenden Sie nach dem Abschluss der anfänglichen Konfiguration der Kerberos-Authentifizierung die Unterkategorie [tsm authentication kerberos <commands>](https://help.tableau.com/v0.0/server/de-de/cli_authentication_tsm.htm#TSMKerb), um zusätzliche Werte festzulegen.

{
  "configEntities": {
	"kerberosSettings": {
		"\_type": "kerberosSettingsType",
		"enabled": "true",
		"keytabFile": "/path/to/keytab\_file"
        }
     }			
 }

## Referenz für die Konfigurationsdatei

Die folgende Liste enthält alle Optionen, die mit dem `"kerberosSettings"`\-Entitätssatz einbezogen werden können.

Option

Wert

enabled

Optionen: `true` oder `false`.

Aktiviert die Kerberos-Authentifizierung.

keytabFile

Erforderlich.

Der Pfad zur gültigen Keytab-Datei für Kerberos.

dBClasses

Kommagetrennte Liste der Datenbankklassen für die globalen Anmeldeinformationen. Ist ggf. zum Herstellen von Verbindungen zu Cloudera-Datenquellen erforderlich.