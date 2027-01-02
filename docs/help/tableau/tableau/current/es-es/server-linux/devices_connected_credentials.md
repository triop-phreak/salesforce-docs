---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3433e08dc9f89a443d6c5cf6ef8dfcf70b112cacb9079bde5552dd62193436c
title: Deshabilitar la autenticación automática de cliente
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/devices_connected_credentials.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/devices_connected_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 85a83a3c9c526429379f1fe40fb357c5c1318182470a6da5ac35685e9c26a26b
description: Disable automatic client authentication so connected clients and PATs must sign in again.
products:
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Deshabilitar la autenticación automática de cliente

Una vez que los clientes conectados a Tableau (como Tableau Desktop, Tableau Mobile, Tableau Prep Builder, etc.) y tokens de acceso personal (PAT) inicien sesión correctamente en Tableau Server, se autentican automáticamente en el futuro. Tanto las sesiones de clientes conectados como los PAT son administrados por y los tokens de actualización.

De forma predeterminada, los tokens de actualización de se restablecen transcurrido un año. Un token de actualización caducará si no se utiliza en 14 días. Como administrador del servidor, puede cambiar estos valores estableciendo las opciones `refresh_token.absolute_expiry_in_seconds` y `refresh_token.idle_expiry_in_seconds`. Consulte [Opciones de tsm configuration set](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm).

Como administrador de Tableau Server, también puede deshabilitar la autenticación automática de para clientes conectados. En este caso, el vencimiento de la sesión se rige únicamente por el comportamiento de la sesión de Tableau Server, que administra las sesiones de creación web. Consulte [9.Comprobar la configuración de la duración de la sesión](https://help.tableau.com/current/server-linux/es-es/security_harden.htm#9.). Las sesiones de creación web no se consideran como "cliente conectado" y no usan tokens de actualización de .

Para desconectar de inmediato los clientes conectados de Tableau Server y solicitar a los usuarios que inicien sesión cada vez que se conecten:

1. Inicie sesión en Tableau Server como administrador del servidor.
2. En el menú del sitio, haga clic en Administrar todos los sitios y en Configuración > General.
3. En Clientes conectados, desmarque la casilla Permitir que los clientes se conecten automáticamente a Tableau Server.
4. Haga clic en el botón Guardar en la parte superior o inferior de la página.

**Nota:** Esta configuración descrita anteriormente solo se aplica a los clientes conectados y no afecta la creación y uso de PAT.