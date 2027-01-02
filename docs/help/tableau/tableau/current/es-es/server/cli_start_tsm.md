---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc2c13b51a5e73078ebba1564b0608c167b6a3a07a31bc3063bf514491f356d3
title: tsm start
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/cli_start_tsm.md
canonical_url: https://help.tableau.com/current/server/es-es/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 15348e9c8b4cd59190f23c6a9954087dc7999f8e1950378ff0582c83b7606d24
description: Reference for the tsm start command to start Tableau Server.
---
[Saltar al contenido principal](#main-content)

# tsm start

Puede usar el comando `tsm start` para iniciar Tableau Server. Si el servidor ya se está ejecutando, este comando no hace nada.

### Sinopsis

`tsm start [option][global options]`

### Opción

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

`--password "my password"`

\-s, --server https://<hostname>:8850

Opcional.

Utiliza la dirección especificada para Tableau Services Manager. La dirección URL debe comenzar con `https`, incluir el puerto 8850 y usar el nombre del servidor en lugar de la dirección IP. Por ejemplo: `https://<tsm_hostname>:8850`. Si no se especifica ningún servidor, se da por hecho que es `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Opcional.

Use esta marca para confiar en el certificado autofirmado en el controlador SM. Para obtener más información acerca de la confianza de certificados y las conexiones CLI, consulte [Conectar clientes de TSM](https://help.tableau.com/current/server/es-es/tsm_overview.htm#Connecti).

\-u, --username <user>

Obligatoria si no hay ninguna sesión activa, junto con `-p` o `--password`.

Indica una cuenta de usuario. Si no se incluye esta opción, el comando se ejecuta con las credenciales con las que se haya iniciado sesión.