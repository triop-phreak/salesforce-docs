---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e50e59ca57c8c11e1186909a1b909b4fb0deee83a7005dc0d40285a4ee7fb108
title: Solución de problemas de la autenticación confiable
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e915e8b194ca9796b2e6b5cd372ce72f908a59fa03b5cd94535bfa5c2358b69
description: Troubleshoot common trusted authentication issues.
---
[Saltar al contenido principal](#main-content)

# Solución de problemas de la autenticación confiable

Esta sección incluye algunos problemas y errores comunes que puede encontrar cuando configura la autenticación de confianza.

Una fuente común de errores de autenticación de confianza son los errores de configuración con un servidor proxy o un equilibrador de carga. Si Tableau Server funciona detrás de un servidor proxy inverso o un equilibrador de carga, consulte [Configurar Tableau Server para que funcione con un servidor proxy inverso y/o equilibrador de carga](https://help.tableau.com/v0.0/server-linux/es-es/proxy.htm#Configur) y [Añadir un equilibrador de carga](https://help.tableau.com/v0.0/server-linux/es-es/distrib_lb.htm).

La información de autenticación confiable se escribe en `/var/opt/tableau/tableau_server/data/tabsvc/logs/vizqlserver/vizql-*.log`.

Para aumentar el nivel de inicio de sesión desde `info` a `debug`, ejecute estos comandos:

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Para probar la implementación de la autenticación confiable, consulte [Comprobar la autenticación de confianza](https://help.tableau.com/v0.0/server-linux/es-es/trusted_auth_testing.htm).

### Consulte también

Para obtener más información sobre la solución de problemas de errores específicos, consulte los siguientes temas a los que se puede acceder desde **Otros artículos en esta sección a** continuación:

Solicitud de vale por servidor web

- Valor -1 del vale indicado por Tableau Server
- HTTP 401: no autorizado
- HTTP 404: no se encontró el archivo
- Usuario no válido (SharePoint o C#)

**Vale canjeable de espectador**

- Intento de canjear el vale desde una dirección IP incorrecta
- Error de restricción de cookies

Navegar entre varias vistas insertadas

- Error de comunicación con el servidor (403)

## Otros artículos de esta sección