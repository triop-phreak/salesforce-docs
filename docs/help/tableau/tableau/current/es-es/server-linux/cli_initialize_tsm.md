---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0768de0389997aed4d8c6ce064e3f5ad933dcc22c093675229722b6f1ac9f57a
title: tsm initialize
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cli_initialize_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cli_initialize_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56898c6664c3b2d4b111fefb321e6c988bf65dbf8196956fd7ed3c7529a9f23d
description: Reference for the tsm initialize command to initialize Tableau Server after applying changes.
---
[Saltar al contenido principal](#main-content)

# tsm initialize

El comando `tsm initialize` sirve para iniciar Tableau Server.

**Nota:** Debe aplicar o descargar los cambios pendientes antes de ejecutar `tsm initialize` o la inicialización fallará. Aplique los cambios pendientes con el comando `[tsm pending-changes apply](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-apply)`. Descarte cualquier cambio pendiente que no desee aplicar mediante `[tsm pending-changes discard](https://help.tableau.com/current/server-linux/es-es/cli_pending-changes.htm#pending-changes-discard)`.

### Sinopsis

`tsm initialize [options] [global options]`.

### Opciones

\-r,--start-server

Opcional. Deje el servidor ejecutándose después de que la inicialización se haya completado.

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