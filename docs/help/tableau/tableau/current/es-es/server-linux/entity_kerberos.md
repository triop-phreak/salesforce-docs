---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ca1b33a6610d5e61adc59908bcc95862f9db13b709e2c05d6264acd35a90bfc
title: Entidad kerberosSettings
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/entity_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d178cc6dc312b2120c0418057926888c177a5b86c8405c7f479bd4dcb5fbaa4e
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[Saltar al contenido principal](#main-content)

# Entidad kerberosSettings

Antes de configurar la autenticación de Kerberos, revise los [Requisitos de Kerberos](https://help.tableau.com/current/server-linux/es-es/kerberos_requ.htm).

Utilice la plantilla del archivo de configuración a continuación para crear un archivo json. Cuando haya indicado las opciones con los valores adecuados, pase el archivo JSON y aplique la configuración con los siguientes comandos:

`tsm settings import -f /path/to/file.json`.

`tsm pending-changes apply`.

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).

## Plantilla de configuración

Utilice esta plantilla para configurar los ajustes de Kerberos.

**Importante:** Todas las opciones de entidad distinguen entre mayúsculas y minúsculas.

Para obtener más información sobre los archivos de configuración, las entidades y las claves, consulte [Ejemplo de archivo de configuración](https://help.tableau.com/current/server-linux/es-es/config_file_example.htm).

Una vez haya finalizado la configuración inicial de la autenticación de Kerberos, utilice la subcategoría [tsm authentication kerberos <comandos>](https://help.tableau.com/current/server-linux/es-es/cli_authentication_tsm.htm#TSMKerb) para establecer valores adicionales.

{
  "configEntities": {
	"kerberosSettings": {
		"\_type": "kerberosSettingsType",
		"enabled": "true",
		"keytabFile": "/path/to/keytab\_file"
        }
     }			
 }

.

## Referencia del archivo de configuración

La lista siguiente incluye todas las opciones que pueden incluirse en el conjunto de entidades `"kerberosSettings"`.

Opción

Valor

enabled

Opciones: `true` o `false`.

Habilita la autenticación Kerberos.

keytabFile

Requerido.

Ruta hacia el archivo keytab válido de Kerberos.

dBClasses

Lista separada por comas de clases de la base de datos para las credenciales globales. Es posible que sea necesario para la conexión a las fuentes de datos de Cloudera.