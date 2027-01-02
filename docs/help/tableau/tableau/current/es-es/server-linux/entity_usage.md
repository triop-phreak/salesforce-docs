---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54a8f720ecff7c4ff6ab84e7da5349cbc6f3388023487fd01842d169cb67a3b7
title: Entidad shareProductUsageDataSettings
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/entity_usage.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b88a3a2059bca22023e56127d23eba51d278ade0dd8d856129c24f2b08efef08
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Saltar al contenido principal](#main-content)

# Entidad shareProductUsageDataSettings

Antes de configurar esta entidad, vea [Datos de uso del producto](https://help.tableau.com/current/server-linux/es-es/config_general.htm#product_data) para comprender mejor el comportamiento y los datos de uso que recopila Tableau. (Nunca se incluyen los valores confidenciales de su base de datos).

Utilice la plantilla del archivo de configuración a continuación para crear un archivo json. Cuando haya indicado las opciones con los valores adecuados, pase el archivo JSON y aplique la configuración con los siguientes comandos:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).

## Plantilla de configuración

Utilice esta plantilla para configurar los datos de uso de productos.

**Importante:** Todas las opciones de entidad distinguen entre mayúsculas y minúsculas.

Para obtener más información sobre los archivos de configuración, las entidades y las claves, consulte [Ejemplo de archivo de configuración](https://help.tableau.com/current/server-linux/es-es/config_file_example.htm).

{
  "configEntities": {
	"shareProductUsageDataSettings": {
		"\_type": "shareProductUsageDataSettingsType",
		"enabled": "true"
        }
     }			
 }

## Referencia del archivo de configuración

La lista siguiente incluye todas las opciones que pueden incluirse en el conjunto de entidades `"shareProductUsageDataSettings"`:

\_type

Valor obligatorio: `shareProductUsageDataSettingsType`

enabled

Opciones: `true` o `false`

El valor predeterminado, `true`, comparte los datos de uso del producto de su servidor con Tableau.