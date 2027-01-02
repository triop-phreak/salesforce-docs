---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4f470e44d1d61ed6feceeec2ede1e51f1c3d1cbbed703169a6e4493ef167a5ff
title: tsm start
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/cli_start_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 587798e66b3b734031ce3ad026624b1291dd3961148e2638879efe7c5fe48a1e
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

`--password 'my password'`

\-s, --server https://<hostname>:8850

Opcional.

Utiliza la dirección especificada para Tableau Services Manager. La dirección URL debe comenzar con `https`, incluir el puerto 8850 y usar el nombre del servidor en lugar de la dirección IP. Por ejemplo: `https://<tsm_hostname>:8850`. Si no se especifica ningún servidor, se da por hecho que es `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Opcional.

Use esta marca para confiar en el certificado autofirmado en el controlador SM. Para obtener más información acerca de la confianza de certificados y las conexiones CLI, consulte [Conectar clientes de TSM](https://help.tableau.com/v0.0/server-linux/es-es/tsm_overview.htm#Connecti).

\-u, --username <user>

Obligatoria si no hay ninguna sesión activa, junto con `-p` o `--password`.

Indica una cuenta de usuario. Si no se incluye esta opción, el comando se ejecuta con las credenciales con las que se haya iniciado sesión.