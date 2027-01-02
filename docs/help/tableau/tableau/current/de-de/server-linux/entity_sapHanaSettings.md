---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b98ba96e60282d83186b49c934cccc48edf703dfa661bccc834c9d7c53347bf1
title: sapHanaSettings-Entität
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/entity_sapHanaSettings.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/entity_sapHanaSettings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96c6e40ee8f434d318673e84b1028035d4fb223bc9215191e8fa2a24445e343e
description: Reference for the sapHanaSettings entity to configure SAP HANA SAML delegation.
---
[Zum Hauptinhalt springen](#main-content)

# sapHanaSettings-Entität

Verwenden Sie die Entität "sapHanaSettings" zum Konfigurieren der SAML-Delegation für SAP HANA.

Lesen Sie das Thema über das [Konfigurieren des SSO für SAP HANA](https://help.tableau.com/current/server-linux/de-de/config_sap_hana_sso.htm), bevor Sie den Vorgang fortsetzen.

Verwenden Sie die Konfigurationsdateivorlage unten zum Erstellen einer .json-Datei. Nachdem Sie für die Optionen die entsprechenden Werte eingegeben haben, sollten Sie mithilfe der folgenden Befehle die JSON-Datei weitergeben und die Einstellungen anwenden:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`,

Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).

### SAML-Einstellungen für SAP HANA

Die Einstellungen in der Vorlage unten geben die Einstellungen für Tableau Server in einem SAML-Delegationsszenario mit SAP HANA an.

### Konfigurationsvorlage

Verwenden Sie diese Vorlage zum Konfigurieren der Einstellungen für die vertrauenswürdige Authentifizierung.

Alle Einstellungen, die in configEntities referenziert werden, müssen sich auf dem lokalen Computer befinden. Geben Sie keine UNC-Pfade an.

**Wichtig:** Bei allen Entitätsoptionen wird zwischen Groß- und Kleinschreibung unterschieden.

Weitere Einzelheiten zu Konfigurationsdateien, Entitäten und Schlüsseln finden Sie im Abschnitt [Beispiel für eine Konfigurationsdatei](https://help.tableau.com/current/server-linux/de-de/config_file_example.htm).

{
  "configEntities": {
	"sapHanaSettings": {
	"\_type": "sapHanaSettingsType",
	"enabled": "true",
	"usernameFormat": "username",
	"usernameCase": "preserve",
	"certFile": "path-to-cert\_file",
	"keyFile": "path-to-key\_file"
	 }
	}
}		

### Referenz für die Konfigurationsdatei

Diese Tabelle enthält alle Optionen, die einbezogen werden können, mit dem `"gatewaySettings"`\-Entitätssatz.

enabled

Erforderlich.

Werte: `true` oder `false`

usernameFormat

Werte: `username`, `domain_and_username` oder `email`

Gibt das Anmeldeinformationsformat des Benutzernamens an.

usernameCase

Werte: `lower`, `upper` oder `preserve`

Gibt die Groß-/Kleinschreibung des Namens für die Benutzereingabe an.

certFile

Gibt den Dateipfad und -namen der Zertifikatdatei auf dem lokalen Computer an.

beispielsweise `"/var/opt/tableau/tableau_server/data/saml/saml_cert.crt"`.

keyFile

Gibt den Dateipfad und -namen des Zertifizierungsschlüssels auf dem lokalen Computer an.

beispielsweise `"/var/opt/tableau/tableau_server/data/saml/saml_key.der"`.