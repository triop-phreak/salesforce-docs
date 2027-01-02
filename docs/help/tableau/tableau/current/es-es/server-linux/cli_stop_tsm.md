---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8ddca474df5cf0bc31dbc41dabf59ba3f4747aee8ee1593beed202730febb45
title: tsm stop
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cli_stop_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cli_stop_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 967362c6147e75850a0b2e94c21fe7ef688cf6af8aa2b9039b40f18f11f642c8
description: Reference for the tsm stop command to stop Tableau Server.
---
[Saltar al contenido principal](#main-content)

# tsm stop

Puede usar el comando `tsm stop` para detener Tableau Server. Si Tableau Server ya se ha detenido, este comando no hace nada.

### Sinopsis

`tsm stop [option] [global options]`

### Opciones

\--ignore-node-status <nodeID>

Opcional.

Ignore el estado del nodo o nodos especificados al determinar si el servidor se ha detenido. Es útil si se elimina un nodo incorrecto. Separe los nodos mediante comas.

Por ejemplo, si los nodos 2, 3 y 5 no responden correctamente: `tsm stop --ignore-node-status node2,node3,node5`

**Nota:** Opción añadida en la versión 2020.1

\--request-timeout <timeout in seconds>

Opcional.

Espere el tiempo especificado a que el comando finalice. El valor predeterminado es 1800 (30 minutos).

## Opciones globales

\-h, --help

Opcional.

Muestra la ayuda relativa al comando.

\-p, --password <password>

Obligatoria junto con `-u` o `--username` si no hay ninguna sesión activa.

Indica la contraseña del usuario especificado en `-u` o `--username`.

Si la contraseña incluye espacios o caracteres especiales, escríbala entre comillas:

`--password 'my password'`

\-s, --server https://<hostname>:8850

Opcional.

Utiliza la dirección especificada para Tableau Services Manager. La dirección URL debe comenzar con `https`, incluir el puerto 8850 y usar el nombre del servidor en lugar de la dirección IP. Por ejemplo: `https://<tsm_hostname>:8850`. Si no se especifica ningún servidor, se da por hecho que es `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Opcional.

Use esta marca para confiar en el certificado autofirmado en el controlador SM. Para obtener más información acerca de la confianza de certificados y las conexiones CLI, consulte [Conectar clientes de TSM](https://help.tableau.com/current/server-linux/es-es/tsm_overview.htm#Connecti).

\-u, --username <user>

Obligatoria si no hay ninguna sesión activa, junto con `-p` o `--password`.

Indica una cuenta de usuario. Si no se incluye esta opción, el comando se ejecuta con las credenciales con las que se haya iniciado sesión.