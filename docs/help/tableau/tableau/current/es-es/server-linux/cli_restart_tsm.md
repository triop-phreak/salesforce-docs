---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 35a868ca364224e488e9f2c45dea3e79830869176bc2ada6299cfd04c37d7bb0
title: tsm restart
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cli_restart_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afe7725e9ef5e3b1506ccab829be05997692d177cf2d338573f814ec6c0b36e8
description: Reference for the tsm restart command to stop and restart Tableau Server.
---
[Saltar al contenido principal](#main-content)

# tsm restart

Puede usar el comando `tsm restart` para reiniciar Tableau Server. Este comando detiene el servidor si es necesario y, después, lo inicia.

### Sinopsis

`tsm restart [global options]`.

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

Use esta marca para confiar en el certificado autofirmado en el controlador SM. Para obtener más información acerca de la confianza de certificados y las conexiones CLI, consulte [Conectar clientes de TSM](https://help.tableau.com/current/server-linux/es-es/tsm_overview.htm#Connecti).

\-u, --username <user>

Obligatoria si no hay ninguna sesión activa, junto con `-p` o `--password`.

Indica una cuenta de usuario. Si no se incluye esta opción, el comando se ejecuta con las credenciales con las que se haya iniciado sesión.