---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 650a2d29cd28b8222d1ae0c329f1bbcdeb8d001a7146914e1e753ab86513382e
title: Cuentas y permisos de Windows
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/security_windows_accounts_perms.md
canonical_url: https://help.tableau.com/current/server/es-es/security_windows_accounts_perms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ead6a6fee7083e25d4b95831abe5a68e7e90c006fb60d54035b0f4424c5b519
description: Understand Windows accounts and folder permissions used by Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Cuentas y permisos de Windows

Este tema describe las cuentas que Tableau Server utiliza y los permisos de carpeta que se establecen en la configuración de Tableau Server.

## Cuentas

Tableau Server utiliza las siguientes cuentas:

**Cuenta de administrador local**: la cuenta que utiliza para instalar Tableau Server debe pertenecer al grupo de administradores locales. Para ejecutar comandos TSM o acceder a la interfaz web de TSM, la cuenta debe ser miembro del grupo de administradores local. Consulte [Iniciar sesión en la interfaz de usuario web de Tableau Services Manager](https://help.tableau.com/current/server/es-es/sign_in_tsm.htm).

**La cuenta Ejecutar como servicio**: muchos servicios se ejecutan con la cuenta que está configurada como Ejecutar como servicio. De forma predeterminada, la cuenta Servicio de red está configurada como la cuenta Ejecutar como servicio. Sin embargo, si Tableau Server debe acceder a los recursos de Active Directory, deberá configurar la cuenta Ejecutar como servicio para utilizar una cuenta de usuario de Active Directory. Cuando se especifica una cuenta de usuario de dominio como cuenta Ejecutar como servicio, Tableau Server configura automáticamente los permisos apropiados en el equipo local para la cuenta de usuario especificada. La cuenta no debe ser miembro del grupo de administradores locales. Para obtener más información, consulte [Cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas.htm).

**Servicio de red**: los siguientes servicios siempre se ejecutan como servicio de red:

- Servicio de coordinación de Tableau Server
- Servicio de archivo de cliente de Tableau Server
- Controlador de administración de Tableau Server

**Servicio local**: el servicio de licencias se ejecuta con la cuenta Servicio local.

**Sistema**: el servicio Agente de administración de Tableau Server se ejecuta con la cuenta Sistema. El servicio Agente de administración es responsable de la instalación, configuración y supervisión del servicio.

## Permisos

Windows asigna permisos predeterminados a la raíz de todos los discos duros. Estos permisos están configurados para que los hereden las subcarpetas y archivos. La funcionalidad de Tableau Server se basa en estos modelos de permisos para las instalaciones predeterminadas:

- Grupo de administradores locales: a este grupo se le da permiso completo a todos los directorios del equipo. La cuenta Sistema pertenece implícitamente al grupo de administradores locales. Como se indicó en la sección anterior, la cuenta que se utiliza para instalar y ejecutar TSM debe tener acceso completo al equipo, tal como lo otorga la pertenencia al grupo de administradores locales. Sin embargo, después de instalar Tableau Server, puede especificar un grupo de Windows para la administración de TSM. Consulte [Configurar un grupo de administración de TSM personalizado](https://help.tableau.com/current/server/es-es/security_tsm_admin_group.htm).
- El grupo de usuarios local recibe permisos de lectura y ejecución. La cuenta que especifique como Ejecutar como servicio debe ser miembro del grupo de usuarios locales. Servicio de red y Servicio local pertenecen implícitamente al grupo de usuarios locales.

Para obtener más información acerca de cómo se implementa la estructura de directorios en una instalación personalizada, consulte [Antes de instalar…](https://help.tableau.com/current/server/es-es/requ.htm#Non-defa).