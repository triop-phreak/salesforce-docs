---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 65a9c101a3880aed7ef9ebf1af22eb8475ee19f554872a502a00f5851e120ec7
title: Entidad web-data-connector-settings
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/entity_wdc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/entity_wdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2917dee94d99d8169806998b4a4cb246c883cdd4bf68d7e5eb4b5dae9d3b7683
description: Reference for the web-data-connector-settings entity to manage WDC settings via JSON.
---
[Saltar al contenido principal](#main-content)

# Entidad web-data-connector-settings

Esta entidad se utiliza para administrar opciones de conectores de datos web (WDC). Para obtener más información sobre el uso de los WDC en Tableau Server, consulte [Conectores de datos web en Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/datasource_wdc.htm) y [tsm data-access](https://help.tableau.com/v0.0/server-linux/es-es/cli_data-access.htm).

Utilice la siguiente plantilla del archivo de configuración para crear un archivo .json. Cuando haya indicado las opciones con los valores adecuados, pase el archivo .json y aplique la configuración con los siguientes comandos:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

Si los cambios pendientes requieren un reinicio del servidor, el comando `pending-changes apply` mostrará un mensaje para informarle de que se producirá un reinicio. Este mensaje aparece aunque el servidor esté detenido, pero en ese caso no se reiniciará. Puede suprimir el mensaje con la opción `--ignore-prompt`, pero no se modificará el comportamiento de reinicio. Si los cambios no requieren un reinicio, se aplicarán sin ningún mensaje. Para obtener más información, consulte [tsm pending-changes apply](https://help.tableau.com/v0.0/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply).

### Opciones de los conectores de datos web

Las opciones de los conectores de datos web (WDC) de la siguiente plantilla especifican si los WDC están habilitados, si la actualización de WDC está habilitada, así como las listas seguras principales y secundarias. Las listas seguras indican qué direcciones URL de WDC se pueden utilizar en su instalación de Tableau Server, así como los dominios o las direcciones URL a las que un conector puede enviar solicitudes y de las que puede recibir solicitudes.

### Plantilla de configuración

Utilice esta plantilla para configurar las opciones de los WDC.

**Importante:** Todas las opciones de entidad distinguen entre mayúsculas y minúsculas.

Para obtener más información sobre los archivos de configuración, las entidades y las claves, consulte [Ejemplo de archivo de configuración](https://help.tableau.com/v0.0/server-linux/es-es/config_file_example.htm).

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

### Referencia del archivo de configuración

En esta tabla se incluyen todas las opciones que se pueden incluir en el conjunto de entidades `web-data-connector-settings`.

\_type

Requerido.

Valor: `webDataConnectorSettingsType`

No cambiar.

refreshEnabled

Se establece en `false` para deshabilitar la actualización de los WDC. El valor predeterminado es `true`.

whitelist

Requerido.

Puede contener uno o varios conjuntos coincidentes de listas seguras y de listas seguras secundarias (un conjunto por WDC). La primera dirección URL proporcionada es la lista segura, donde se especifica el puerto y la URL del WDC, con el siguiente formato:

`<scheme>://<host>:<port>/<path>`

Para muchos WDC, el valor `<port>` es 443, que es el puerto predeterminado para HTTPS, pero puede consultar el valor de su conector examinando los datos de la fuente de datos en Tableau Server o Tableau Cloud.

secondaryWhitelist

Requerido.

Especifica los dominios o las direcciones URL a las que un conector puede enviar solicitudes y de las que puede recibir solicitudes. Por ejemplo, bibliotecas JavaScript externas, API de REST o archivos locales. Para añadir un dominio completo a la lista segura secundaria, incluya una expresión comodín `.*` al final de la dirección URL, como se muestra en el ejemplo siguiente:

`https://www.example.com/.*`  

enabled

Se establece en `false` para deshabilitar el uso de los WDC. El valor predeterminado es `true`.