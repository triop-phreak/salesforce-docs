---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9842c1d872e982c385af5ce75aa8d767a34b3740d8fba938e5ece340c1552c12
title: tsm reset
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cli_reset_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cli_reset_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0617ec494c3f92370758cfd7a61698554703af16333f3b96576704a247c96757
description: Reference for the tsm reset command to clear the initial admin user before creating a new one.
---
[Saltar al contenido principal](#main-content)

# tsm reset

Use el comando `tsm reset` para borrar el usuario administrador inicial e introducir otro. Después de ejecutar `tsm reset`, debe volver a ejecutar el comando `tabcmd [initialuser](https://help.tableau.com/current/server-linux/es-es/tabcmd_cmd.htm#initialu)` a fin de crear un administrador inicial nuevo. El nombre nuevo no puede ser igual al nombre de usuario que tenía el administrador anterior.

Para usar el usuario administrador inicial existente:

1. Ejecute `tsm reset` para restablecer el usuario inicial existente.
2. Ejecute `tabcmd initialuser` para crear un administrador inicial nuevo.
3. Ejecute `tsm reset` para restablecer el nuevo usuario administrador.
4. Ejecute `tabcmd initialuser` para volver a crear el administrador inicial original.

Si su organización utiliza Active Directory o LDAP para el almacén de identidades de Tableau, la cuenta y la contraseña que especifique deben coincidir con una cuenta del directorio.

### Sinopsis

`tsm reset[option] [global options]`

### Opción

\-d,--delete-all-sessions

Opcional.

Elimina todas las sesiones de usuario activas cuando el servidor se restablece.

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