---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18b8f90bb3a00a45a92bddddb77d291ef9be8ec82bd735ab7ebe230e8bec1fc1
title: shareProductUsageDataSettings Entity
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/entity_usage.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2402263e4b7a954b6e470ac8276e29ca10f1b429fd96532a5794af35a8186abc
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Zum Hauptinhalt springen](#main-content)

# shareProductUsageDataSettings Entity

Bevor Sie diese Entität konfigurieren, lesen Sie die [Produktnutzungsdaten](https://help.tableau.com/current/server-linux/de-de/config_general.htm#product_data), um die Verhaltens- und Nutzungsdaten, die Tableau sammelt, besser zu verstehen. (Ihre vertraulichen Datenbankwerte werden nie mit eingeschlossen.)

Verwenden Sie die Konfigurationsdateivorlage unten zum Erstellen einer .json-Datei. Nachdem Sie für die Optionen die entsprechenden Werte eingegeben haben, sollten Sie mithilfe der folgenden Befehle die JSON-Datei weitergeben und die Einstellungen anwenden:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Wenn die ausstehenden Änderungen einen Neustart des Servers erfordern, zeigt der Befehl `pending-changes apply` eine Meldung an, um Sie darüber zu informieren, dass ein Neustart stattfinden wird. Diese Meldung wird auch angezeigt, wenn der Server angehalten ist. In diesem Fall erfolgt jedoch kein Neustart. Sie können diese Meldung mithilfe der Option `--ignore-prompt` unterdrücken, dies ändert jedoch nichts an dem Neustartverhalten. Wenn die Änderungen keinen Neustart erfordern, werden die Änderungen ohne Meldung angewendet. Weitere Informationen finden Sie unter [tsm pending-changes apply](https://help.tableau.com/current/server-linux/de-de/cli_pending-changes.htm#pending-changes-apply).

## Konfigurationsvorlage

Verwenden Sie diese Vorlage zum Konfigurieren der Einstellungen der Produktnutzungsdaten.

**Wichtig:** Bei allen Entitätsoptionen wird zwischen Groß- und Kleinschreibung unterschieden.

Weitere Einzelheiten zu Konfigurationsdateien, Entitäten und Schlüsseln finden Sie im Abschnitt [Beispiel für eine Konfigurationsdatei](https://help.tableau.com/current/server-linux/de-de/config_file_example.htm).

{
  "configEntities": {
	"shareProductUsageDataSettings": {
		"\_type": "shareProductUsageDataSettingsType",
		"enabled": "true"
        }
     }			
 }

## Referenz für die Konfigurationsdatei

Die folgende Liste enthält alle Optionen, die mit dem `"shareProductUsageDataSettings"` entity set einbezogen werden können.

\_type

Erforderlicher Wert: `shareProductUsageDataSettingsType`

enabled

Optionen: `true` oder `false`.

Die Standardeinstellung `true` teilt Produktnutzungsdaten von Ihrem Server mit Tableau.