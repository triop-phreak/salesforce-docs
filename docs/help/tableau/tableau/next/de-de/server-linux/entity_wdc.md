---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e351d414a9cf54f550ade35cc5df16e7041a89cb4a622413e500d3c320e1a06
title: web-data-connector-settings-Entität
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/entity_wdc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/entity_wdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bbaf98f94e102f68af3e641b36598487436ddb139bab1e9cf06109872adc44e7
description: Reference for the web-data-connector-settings entity to manage WDC settings via JSON.
---
[Zum Hauptinhalt springen](#main-content)

# web-data-connector-settings-Entität

Diese Entität wird zum Verwalten von Webdaten-Connector (WDC)-Einstellungen verwendet. Weitere Informationen zum Verwenden von WDCs in Tableau Server finden Sie unter [Webdaten-Connectors in Tableau Server](https://help.tableau.com/v0.0/server-linux/de-de/datasource_wdc.htm) und [tsm data-access](https://help.tableau.com/v0.0/server-linux/de-de/cli_data-access.htm).

Verwenden Sie die nachfolgende Konfigurationsdateivorlage zum Erstellen einer .json-Datei. Nachdem Sie die entsprechenden Werte für die Optionen eingegeben haben, übermitteln Sie die JSON-Datei und wenden Sie dann die Einstellungen mithilfe folgender Befehle an:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).

### Webdaten-Connector-Einstellungen

Mithilfe der Webdaten-Connector (WDC)-Einstellungen in der folgenden Vorlage wird neben den primären und sekundären sicheren Listen auch angegeben, ob WDCs aktiviert sind und ob die Aktualisierung von WDCs aktiviert ist. Die sicheren Listen geben an, welche WDC-URLs für die Verwendung in Ihrer Tableau Server-Installation zulässig sind, und sie geben die Domänen oder URLs an, an die ein Connector Anfragen senden bzw. von denen er Anfragen empfangen kann.

### Konfigurationsvorlage

Verwenden Sie diese Vorlage zum Konfigurieren der WDC-Einstellungen.

**Wichtig:** Bei allen Entitätsoptionen wird zwischen Groß- und Kleinschreibung unterschieden.

Weitere Einzelheiten zu Konfigurationsdateien, Entitäten und Schlüsseln finden Sie im Abschnitt [Beispiel für eine Konfigurationsdatei](https://help.tableau.com/v0.0/server-linux/de-de/config_file_example.htm).

{
  "configEntities": {
    "web-data-connector-settings": {
      "\_type": "webDataConnectorSettingsType",
      "refreshEnabled": true,
      "whitelist": {
        "https://www.example.com:443/wdc/": {
          "secondaryWhitelist": \[
          "https://www.example.com/.\*",
          "https://www.coolapi.com/.\*"
          \]
        }
      },
      "enabled": true
    }
  }
}

{
  "configEntities": {
    "web-data-connector-settings": {
      "\_type": "webDataConnectorSettingsType",
      "refreshEnabled": true,
      "whitelist": {
        "https://www.example.com:443/wdc/": {
          "secondaryWhitelist": \[
          "https://www.example.com/.\*"
          \]
        },
        "https://www.mysite.com:443/coolwdc/": {
          "secondaryWhitelist": \[
          "https://www.mysite.com/.\*",
          "https://www.coolapi.com/.\*"
          \]
        }
      },
      "enabled": true
    }
  }
}

### Referenz für die Konfigurationsdatei

Diese Tabelle enthält alle Optionen, die einbezogen werden können, mit dem `web-data-connector-settings`\-Entitätssatz.

\_type

Erforderlich.

Wert: `webDataConnectorSettingsType`

Nicht ändern.

refreshEnabled

Legen Sie diese Option auf `false` fest, um die Aktualisierung von WDCs zu deaktivieren. Sie ist standardmäßig festgelegt auf `true`.

whitelist

Erforderlich.

Kann eine oder mehrere übereinstimmende Sätze mit sicheren Listen und sekundären sicheren Listen enthalten (ein Satz pro WDC). Die erste angegebene URL ist die sichere Liste, in der Sie die WDC-URL und den Port mithilfe der folgenden Formatierung angeben:

`<scheme>://<host>:<port>/<path>`

Für viele WDCs lautet der `<port>`\-Wert 443. Dabei handelt es sich um den Standardport für HTTPS. Sie können jedoch den Wert für Ihren Connector überprüfen, indem Sie sich die Datenquellendetails in Tableau Server oder Tableau Cloud ansehen.

secondaryWhitelist

Erforderlich.

Gibt die Domänen oder URLs an, an die ein Connector Anforderungen senden und von denen er Anforderungen empfangen kann, z. B. externe JavaScript-Bibliotheken, REST-APIs oder lokale Dateien. Wenn Sie dieser sekundären sicheren Liste eine ganze Domäne hinzufügen möchten, können Sie einen Platzhalterausdruck `.*` am Ende der URL verwenden, wie im folgenden Beispiel gezeigt wird:

`https://www.example.com/.*`  

enabled

Legen Sie diese Option auf `false` fest, um die Verwendung von WDCs zu deaktivieren. Sie ist standardmäßig festgelegt auf `true`.