---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a0e9a96968a28a0f9ee188f60ed654c3e89f0aaa66f73a37b4ae2ba2f51294b8
title: tsm restart
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/cli_restart_tsm.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/cli_restart_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e806fcfda9ff4d0d89eeafb5b3fe3f0d5321dddaf4582221f278eb2bc47b4b26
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

`--password "my password"`

\-s, --server https://<hostname>:8850

Opcional.

Utiliza la dirección especificada para Tableau Services Manager. La dirección URL debe comenzar con `https`, incluir el puerto 8850 y usar el nombre del servidor en lugar de la dirección IP. Por ejemplo: `https://<tsm_hostname>:8850`. Si no se especifica ningún servidor, se da por hecho que es `https://<localhost | dnsname>:8850`.

\--trust-admin-controller-cert

Opcional.

Use esta marca para confiar en el certificado autofirmado en el controlador SM. Para obtener más información acerca de la confianza de certificados y las conexiones CLI, consulte [Conectar clientes de TSM](https://help.tableau.com/v0.0/server/es-es/tsm_overview.htm#Connecti).

\-u, --username <user>

Obligatoria si no hay ninguna sesión activa, junto con `-p` o `--password`.

Indica una cuenta de usuario. Si no se incluye esta opción, el comando se ejecuta con las credenciales con las que se haya iniciado sesión.