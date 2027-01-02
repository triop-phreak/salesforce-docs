---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f9c674d9f3bf55c8927bc3ce8e08c080a50adeeec2fbea926e3621e196976773
title: Añadir una cuenta de administrador
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/startup.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 752f0bd73b4b191b3087e404bea22bd61b14eb2a9f6d9c3f3e1095a134140578
description: Add the initial administrator account to activate Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Añadir una cuenta de administrador

El paso final en la activación de Tableau Server es la adición de la cuenta de administrador inicial. El administrador tendrá todo el acceso al servidor incluida la capacidad de administrar usuarios, grupos y proyectos.

El servidor debe estar ejecutándose cuando cree el usuario administrador inicial.

Si ha configurado el almacén de identidades de Tableau Server para que use LDAP o Active Directory, el usuario administrativo inicial que especifique debe ser una cuenta del directorio. El usuario administrativo inicial suele ser distinto de la cuenta de usuario del equipo de Tableau Server que utiliza para ejecutar `tsm`.

Sin embargo, estas cuentas pueden ser las mismas si ha configurado el almacén de identidades de Tableau Server para que use LDAP o Active Directory y el usuario administrador inicial es un miembro del grupo `tsmadmin` en el equipo de Tableau Server.

## Requisitos previos

Antes de continuar con los procedimientos de este tema, cumpla los siguientes requisitos previos como se describe en [Instalar y configurar Tableau Server](https://help.tableau.com/current/server-linux/es-es/install_config_top.htm):

- [Instalar e inicializar TSM](https://help.tableau.com/current/server-linux/es-es/setup.htm)
- [Activar y registrar Tableau Server](https://help.tableau.com/current/server-linux/es-es/activate.htm)
- [Configurar los ajustes de nodo iniciales](https://help.tableau.com/current/server-linux/es-es/config_general.htm)

Cuando Tableau Server haya terminado de inicializarse, el programa de instalación mostrará una página para crear el administrador de Tableau Server.

- Si configuró un almacén de identidades local durante la configuración, especifique el nombre y la contraseña que desee utilizar.
- Si configuró un almacén de identidades de LDAP o Active Directory durante la configuración, debe especificar una cuenta de usuario que pertenezca al directorio.
- El valor `username` no puede incluir un signo arroba (@) a menos que el sufijo del nombre de usuario coincida con el dominio principal de Tableau Server. Por ejemplo, si Tableau Server se conecta al dominio "myco.com", no se puede utilizar el nombre de usuario "user@example.com@myco.com".

Si va a efectuar la instalación de forma remota, deberá iniciar sesión en TSM en el equipo físico en el que se está instalando Tableau Server o bien acceder de forma remota al equipo y ejecutar el comando tabcmd [initialuser](https://help.tableau.com/current/server-linux/es-es/tabcmd_cmd.htm#initialu) desde un shell.

Debe crear la cuenta de administración inicial para Tableau Server.

- Si configuró un almacén de identidades local durante la configuración, especifique el nombre y la contraseña que desee utilizar.
- Si configuró un almacén de identidades de LDAP o Active Directory durante la configuración, debe especificar una cuenta de usuario que pertenezca al directorio.
- El valor `username` no puede incluir un signo arroba (@) a menos que el sufijo del nombre de usuario coincida con el dominio principal de Tableau Server. Por ejemplo, si Tableau Server se conecta al dominio "myco.com", no se puede utilizar el nombre de usuario "user@example.com@myco.com".

Para crear el usuario inicial, ejecute el siguiente comando `tabcmd`:

`tabcmd initialuser --server http://localhost --username '<new-admin-username>'`

Por ejemplo:

`tabcmd initialuser --server http://localhost --username 'tableau-admin'`

Si está ejecutando el protocolo HTTP en un puerto distinto del 80, especifique el puerto después del nombre de host, por ejemplo: `--server http://localhost:8080`.

Después de ejecutar el comando, el shell le pedirá una contraseña de administración.

## Pasos siguientes

Después de crear la cuenta de administrador de Tableau Server, continúe la implementación siguiendo los temas de configuración de [Tareas tras la instalación](https://help.tableau.com/current/server-linux/es-es/config_post_install.htm).

**Importante:** Debe instalar el controlador PostgreSQL si quiere usar las vistas administrativas integradas. Puede encontrar enlaces a los controladores e instrucciones de instalación para todos los conectores admitidos en la [página Descarga de controladores](https://www.tableau.com/es-es/support/drivers).