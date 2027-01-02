---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 61a88eaf4ce18e62e5a2b6707cdba156b45fbf452c029f36b0182f509ba7f9e5
title: Solución de problemas de la autenticación confiable
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/trusted_auth_trouble.md
canonical_url: https://help.tableau.com/current/server/es-es/trusted_auth_trouble.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab8befd66be0a306eecd1d5b100d33747180bd4cbd9aa698ab43fcc28e5ec682
description: Troubleshoot common trusted authentication issues.
---
[Saltar al contenido principal](#main-content)

# Solución de problemas de la autenticación confiable

Esta sección incluye algunos problemas y errores comunes que puede encontrar cuando configura la autenticación de confianza.

Una fuente común de errores de autenticación de confianza son los errores de configuración con un servidor proxy o un equilibrador de carga. Si Tableau Server funciona detrás de un servidor proxy inverso o un equilibrador de carga, consulte [Configurar Tableau Server para que funcione con un servidor proxy inverso y/o equilibrador de carga](https://help.tableau.com/current/server/es-es/proxy.htm#Configur) y [Añadir un equilibrador de carga](https://help.tableau.com/current/server/es-es/distrib_lb.htm).

La información de autenticación confiable se escribe en `ProgramData\Tableau\Tableau Server\data\tabsvc\logs\vizqlserver\vizql-*.log`.

Para aumentar el nivel de inicio de sesión desde `info` a `debug`, ejecute estos comandos:

tsm configuration set -k vizqlserver.trustedticket.log\_level -v debug
tsm pending-changes apply

Para probar la implementación de la autenticación confiable, consulte [Comprobar la autenticación de confianza](https://help.tableau.com/current/server/es-es/trusted_auth_testing.htm).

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