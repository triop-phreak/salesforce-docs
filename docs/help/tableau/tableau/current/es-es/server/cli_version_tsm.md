---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 346ae3aef2fd24588be2c0b53f6ac635cd6e14bf08c427b82e93152a95a0bf61
title: tsm version
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/cli_version_tsm.md
canonical_url: https://help.tableau.com/current/server/es-es/cli_version_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f3715f6c2b6f3dfb2483d4cda0ab206f8faf1543ba019484c0c1e35472ad9d5e
description: Reference for the tsm version command to get the versions of TSM and Tableau Server.
---
[Saltar al contenido principal](#main-content)

# tsm version

Puede usar el comando `tsm version` para obtener las versiones de TSM y Tableau Server.

### Sinopsis

`tsm version [global options]`.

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