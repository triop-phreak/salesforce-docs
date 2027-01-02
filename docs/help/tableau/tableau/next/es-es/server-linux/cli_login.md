---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36611994c662085fa09e7cf1a3121cb95468e74cf0b0f92e945453892b52e63f
title: tsm login
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/cli_login.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/cli_login.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 389bf7bd648619af64ceca7ee38339e0b6fc1a6e472454262292b7043b8ade58
description: Reference for the tsm login command to log in to Tableau Services Manager from a remote node.
---
[Saltar al contenido principal](#main-content)

# tsm login

Use el comando `tsm login` para iniciar sesión en Tableau Services Manager desde un nodo remoto.

Si la cuenta en la que ha iniciado sesión es miembro del grupo autorizado por TSM, no es necesario proporcionar credenciales para ejecutar comandos al usar la interfaz de línea de comandos de TSM localmente. Para obtener más información, consulte [Autenticación con la interfaz de línea de comandos de tsm](https://help.tableau.com/v0.0/server-linux/es-es/tsm.htm#Authenti).

### Sinopsis

`tsm login [global options]`.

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