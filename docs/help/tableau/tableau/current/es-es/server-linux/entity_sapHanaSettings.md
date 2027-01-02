---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d56a07307d1fd72c6eff2fbc5a118be0333a80ed483d7c67f02999998734f70b
title: Entidad sapHanaSettings
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/entity_sapHanaSettings.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/entity_sapHanaSettings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57292692b1e159c1cae0c38b48d7d9d954075c283bd23d07e4c89b4b25af0408
description: Reference for the sapHanaSettings entity to configure SAP HANA SAML delegation.
---
[Saltar al contenido principal](#main-content)

# Entidad sapHanaSettings

Utilice la entidad sapHanaSettings para configurar la delegación SAML para SAP HANA.

Lea [Configurar SSO de SAP HANA](https://help.tableau.com/current/server-linux/es-es/config_sap_hana_sso.htm) antes de continuar.

Utilice la plantilla del archivo de configuración a continuación para crear un archivo json. Cuando haya indicado las opciones con los valores adecuados, pase el archivo JSON y aplique la configuración con los siguientes comandos:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`.

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).

### Configuración SAML de SAP HANA

La configuración en la plantilla a continuación especifica los ajustes para Tableau Server en un escenario de delegación SAML con SAP HANA.

### Plantilla de configuración

Utilice esta plantilla para configurar los ajustes de autenticación de confianza.

Todos los archivos a los que se hace referencia en configEntities se deben ubicar en un equipo local. No especifique rutas UNC.

**Importante:** Todas las opciones de entidad distinguen entre mayúsculas y minúsculas.

Para obtener más información sobre los archivos de configuración, las entidades y las claves, consulte [Ejemplo de archivo de configuración](https://help.tableau.com/current/server-linux/es-es/config_file_example.htm).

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

### Referencia del archivo de configuración

En esta tabla se incluyen todas las opciones que se pueden incluir en el conjunto de entidades `"gatewaySettings"`.

enabled

Requerido.

Valores: `true` o `false`

usernameFormat

Valores: `username`, `domain_and_username` o `email`

Especifica el formato de credenciales del nombre de usuario.

usernameCase

Valores: `lower`, `upper` o `preserve`

Especifica el uso de mayúsculas del nombre de entrada del usuario.

certFile

Especifica la ruta de archivo y el nombre de archivo del archivo de certificado en el equipo local.

Por ejemplo, `"/var/opt/tableau/tableau_server/data/saml/saml_cert.crt"`.

keyFile

Especifica la ruta de archivo y el nombre de archivo de clave de certificado en el equipo local.

Por ejemplo, `"/var/opt/tableau/tableau_server/data/saml/saml_key.der"`.