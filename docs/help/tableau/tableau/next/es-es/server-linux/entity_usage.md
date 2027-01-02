---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf4b4486ee10f7b347f70ce829a8eaa248605b8e4474920cb86654643b135332
title: Entidad shareProductUsageDataSettings
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/entity_usage.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e20b60a7f770c5e97bed03cf39668bcb9f48dd340115f5f0e4388f2d9c66b321
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[Saltar al contenido principal](#main-content)

# Entidad shareProductUsageDataSettings

Antes de configurar esta entidad, vea [Datos de uso del producto](https://help.tableau.com/v0.0/server-linux/es-es/config_general.htm#product_data) para comprender mejor el comportamiento y los datos de uso que recopila Tableau. (Nunca se incluyen los valores confidenciales de su base de datos).

Utilice la plantilla del archivo de configuración a continuación para crear un archivo json. Cuando haya indicado las opciones con los valores adecuados, pase el archivo JSON y aplique la configuración con los siguientes comandos:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).

## Plantilla de configuración

Utilice esta plantilla para configurar los datos de uso de productos.

**Importante:** Todas las opciones de entidad distinguen entre mayúsculas y minúsculas.

Para obtener más información sobre los archivos de configuración, las entidades y las claves, consulte [Ejemplo de archivo de configuración](https://help.tableau.com/v0.0/server-linux/es-es/config_file_example.htm).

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