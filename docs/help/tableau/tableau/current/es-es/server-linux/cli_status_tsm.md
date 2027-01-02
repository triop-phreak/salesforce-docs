---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 579be6cb521a5c8ef4e8db8472138576a1204dc5fee2dd9cb6ff0e94849176b1
title: tsm status
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cli_status_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cli_status_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66545168a8045cf266b6017cc5d54f06fcedccabe1cd9190f4d4dbd60cccf553
description: Reference for the tsm status command to display the status of Tableau Server services and nodes.
---
[Saltar al contenido principal](#main-content)

# tsm status

Puede utilizar el comando `tsm status` para mostrar el estado de Tableau Server y los servicios individuales (procesos) que se ejecutan como parte de Tableau Server.

### Sinopsis

`tsm status [global options]`.

### Opciones

\-v, --verbose

Opcional.

Mostrar el estado de cada nodo en el clúster Tableau Server.

`tsm status` indica uno de estos posibles estados de un nodo de Tableau Server:

- `RUNNING`: el nodo se ejecuta sin estados de error en ningún servicio o proceso.
- `DEGRADED`: el nodo se ejecuta con uno o varios servicios primarios, como el repositorio, en un estado de error. Si tiene una sola instancia del servicio de mensajería y falla, Tableau Server seguirá funcionando, pero el estado se mostrará como degradado y es posible que se pierdan los mensajes de eventos. Para obtener más información, consulte [Servicio de mensajería de Tableau Server](https://help.tableau.com/current/server-linux/es-es/server_process_messaging_service.htm).
- `ERROR`: todos los servicios o procesos primarios están en un estado de error en el nodo.
- `STOPPED`: el nodo se detiene, sin estados de error.

Al ejecutar `tsm status` con la opción `--verbose`, TSM indica un estado por cada uno de los servicios (proceso). Los posibles mensajes de estado incluyen:

- `is running`: el servicio está en ejecución.
- `status is unavailable`: el estado no se puede determinar; esto sucede, por ejemplo, cuando los servicios están arrancando.
- `is in a degraded state`: el servicio está en ejecución, pero hay errores. Este estado indica que el servicio no se pudo instalar correctamente, no se ha configurado o ha fallado de alguna manera.
- `is in an error state`: el servicio está en ejecución, pero hay errores. Este estado indica que el servicio no pudo instalarse correctamente o que no se ha configurado.
- `is synchronizing`: el proceso de almacén de archivos se está sincronizando con otra instancia del almacén de archivos.
- `is decommissioning`: el proceso del almacén de archivos se está retirando.
- `is running (Active Repository)`: el repositorio activo se está ejecutando. Este es el estado esperado.
- `is running (Passive Repository)`: el repositorio pasivo se está ejecutando. Este es el estado esperado cuando hay dos repositorios configurados.
- `is stopped`: el servicio se ha detenido. Esto no significa que un servicio esté en un estado de error o problema. Algunos servicios solo se ejecutan cuando es necesario (por ejemplo, el servicio de mantenimiento de bases de datos).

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