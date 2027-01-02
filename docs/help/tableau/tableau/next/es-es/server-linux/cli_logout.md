---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 38833aeee343a548ed96c8d7d34bed9749cc6753207e02d84610b9c34836e51c
title: tsm logout
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/cli_logout.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/cli_logout.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a706ec79e32e50611a9390cc092c77d0b1854921e7d1ee865687625cbaa66413
description: Reference for the tsm logout command to log out of Tableau Services Manager.
---
[Saltar al contenido principal](#main-content)

# tsm logout

Puede usar el comando `tsm logout` para cerrar la sesión deTableau Services Manager (TSM).

### Sinopsis

`tsm logout [global options]`.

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