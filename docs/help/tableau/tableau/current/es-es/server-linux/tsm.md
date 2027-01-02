---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b88c66a3f90781535052d06179b810ba3d38e755813c36ce97aad00382192845
title: Referencia de la línea de comandos de tsm
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/tsm.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da8cc7757204725019dc804cc49b80e9409e1e118e07d2528055a7e24507c0a3
description: Reference for the Tableau Services Manager (TSM) command line interface.
---
[Saltar al contenido principal](#main-content)

# Referencia de la línea de comandos de tsm

Los temas de esta sección incluyen contenidos de referencia correspondientes a la interfaz de línea de comandos (CLI) de Tableau Services Manager (TSM), que resultan útiles si emplea Tableau Server.

TSM se usa para administrar la instalación y la configuración de Tableau Server. Para obtener más información sobre TSM, consulte [Introducción a Tableau Services Manager](https://help.tableau.com/current/server-linux/es-es/tsm_overview.htm).

Puede automatizar las tareas de instalación y configuración admitidas en la CLI de TSM usando la API de TSM. Para obtener más información sobre la API preliminar (alfa) de TSM, consulte [API de Tableau Services Manager](https://help.tableau.com/v0.0/api/tsm_api/es-es/index.htm).

¿Busca los comandos de Tableau Server en Windows? Consulte [Comandos de TSM](https://help.tableau.com/current/server/es-es/tsm.htm "Abre el tema en una nueva pestaña del navegador").

## Usar la interfaz de línea de comandos de TSM

Puede ejecutar comandos tsm en el nodo inicial (el nodo donde está instalado TSM), o en cualquier nodo adicional del clúster.

Para ejecutar comandos tsm, debe abrir una línea de comandos.

1. Abra una línea de comandos con una cuenta que sea miembro del grupo `tsmadmin` en un nodo del clúster.
2. Ejecute el comando que desee. Si está ejecutando el comando desde un nodo que no sea el nodo inicial, incluya la opción `-s` para especificar la URL del nodo inicial por nombre (no por dirección IP), e incluya el puerto TSM 8850.
    
    Para ver la versión de TSM y Tableau Server desde el nodo inicial:
    
    `tsm version`
    
    Para ver la versión de TSM y Tableau Server desde un nodo adicional:
    
    `tsm version -s https://<inital_node_name>:8850`
    
    Por ejemplo:
    
    `tsm version -s https://myTableauHost:8850`

## Autenticación con la interfaz de línea de comandos de tsm

A partir de la versión 2019.2 de Tableau Server, los comandos tsm no requieren que escriba una contraseña si se cumplen las siguientes condiciones:

- La cuenta con la que ejecuta comandos es miembro del grupo TSM-authorized. De forma predeterminada, el grupo `tsmadmin` El usuario sin privilegios de Tableau (de forma predeterminada, el usuario `tableau`) y la cuenta raíz también pueden ejecutar comandos TSM.
- Se ejecutan comandos localmente en Tableau Server que ejecuta el servicio del controlador de administración de Tableau Server. De forma predeterminada, el servicio del controlador de administración de Tableau Server se instala y configura en el nodo inicial de una implementación distribuida.

### Inicio de sesión en la interfaz de línea de comandos de tsm localmente

Si ejecuta comandos tsm en el equipo local con una cuenta de usuario que sea miembro de un grupo TSM-authorized, no necesitará especificar una contraseña. En este caso, simplemente ejecute el comando, por ejemplo:

`tsm version`

### Inicio de sesión en la interfaz de línea de comandos de tsm de forma remota

Si ejecuta comandos TSM desde un nodo en un clúster donde no se está ejecutando el servicio del controlador de administración de Tableau Server, debe autenticar una sesión con el servicio de administración de Tableau Server en el equipo remoto antes de poder ejecutar comandos. Por ejemplo, ejecute el siguiente comando:

`tsm login -s <server_name> -u <account_name>`

Donde `<server_name>` es el nombre del nodo donde se ejecuta el servicio del controlador de administración de Tableau Server y `<account_name>` es una cuenta que es miembro de un grupo TSM-authorized.

Después de ejecutar este comando, se le solicitará una contraseña. Una vez autenticada la cuenta, puede ejecutar comandos TSM.

Como práctica recomendada de seguridad, no exponga el puerto TSM (de manera predeterminada, `8850`) a Internet.

### Ver y agregar cuentas al grupo TSM-authorized

El grupo TSM-authorized se crea durante la instalación del servidor. De forma predeterminada, el grupo TSM-authorized se denomina `tsmadmin`. Si ha creado un grupo TSM-authorized alternativo durante la instalación, sustituya el nombre de grupo por `tsmadmin` en los siguientes ejemplos de código.

Para ver las cuentas de usuario en el grupo `tsmadmin`, ejecute el comando siguiente:

`grep tsmadmin /etc/group`

Para agregar una cuenta de usuario al grupo `tsmadmin`:

`sudo usermod -G tsmadmin -a <username>`

## Scripting y automatización con la interfaz de línea de comandos de tsm

Para ejecutar la automatización en un servidor Tableau sin contraseña en el archivo de script, ejecute el script en el nodo inicial y con una cuenta en el grupo TSM-authorized correcto. Consulte la sección "Autenticación" anterior para obtener más detalles.

## Ver contenido de ayuda en el shell

Para ver un contenido de ayuda mínimo en una línea de comandos, utilice la categoría `tsm help`.

### Sinopsis

`tsm help [category] [command]`.

### Comandos

`tsm help`.

Ayuda de todos los comandos de tsm.

`tsm help <category>`.

Ver la ayuda de una categoría de comandos determinada. Por ejemplo, `tsm help authentication`.

`tsm help <category> <command>`.

Ver la ayuda de un comando determinado. Por ejemplo, `tsm help authentication open-id`.

`tsm help commands`

Ver una lista de todas las categorías o comandos del nivel superior.

## Categorías

## Otros artículos de esta sección