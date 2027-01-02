---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99aedb104f603f72fdc365ace2b7856c9c52adb6f54218ac3e808dce97879688
title: tsm jobs
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/cli_jobs_tsm.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/cli_jobs_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 090b77f8c8b58a58d393bd055a780aeee6eedd9fd91a1076ac81a7d81bcebcad
description: Reference for tsm jobs commands to list, reconnect to, and cancel Tableau Server jobs.
---
[Saltar al contenido principal](#main-content)

# tsm jobs

Los comandos de `tsm jobs` sirven para obtener una lista de trabajos, reconectarse a ellos o cancelarlos.

- [cancel](#tsm)
- [list](#tsm2)
- [reconnect](#tsm3)

## tsm jobs cancel

Cancela un trabajo en el servidor. Cualquier trabajo se puede cancelar antes de que comience a ejecutarse (cuando está en cola). Solo se pueden cancelar ciertos trabajos cuando ya se están ejecutando: Limpiar, Retirar almacén de archivos, Generar copia de seguridad, Reiniciar servidor, Iniciar servidor. Para obtener más información acerca de cancelar trabajos, consulte [Cancelar trabajos de TSM](https://help.tableau.com/v0.0/server-linux/es-es/tsm-jobs-cancel.htm).

### Sinopsis

`tsm jobs cancel --id <jobID> [global options]`.

### Opciones

\-i,--id <jobID>

Requerido.

ID del trabajo que se quiere cancelar.

## tsm jobs list

Genera una lista de trabajos asíncronos en el servidor.

### Sinopsis

`tsm jobs list [--status <status>] [global options]`.

### Opciones

\-t,--status <estado>

Opcional.

Filtra por los trabajos que coinciden con un estado determinado.

## tsm jobs reconnect

Reconecta con un trabajo asíncrono para mostrar su progreso. Si no se especifica un ID de trabajo, se reconecta al último trabajo.

### Sinopsis

`tsm jobs reconnect[--id <jobID>] [global options]`.

### Opciones

\-i,--id <jobID>

Opcional.

Especifica el ID del trabajo que se debe reconectar.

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