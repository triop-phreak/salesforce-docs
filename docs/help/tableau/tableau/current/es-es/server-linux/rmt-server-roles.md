---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e39129ae936c7bb9f3e81c319b2e53c8cebc668289edbcab225abc61bf68bb4
title: Administrar usuarios y autenticación en Resource Monitoring Tool de Tableau (RMT)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-server-roles.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-server-roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13d803a0862bd9cfa05a4ee14d5f215d3b973ca2c3f3452513cc2e61d522afd0
description: Manage users, authentication, and server roles in the Resource Monitoring Tool.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Administrar usuarios y autenticación en Resource Monitoring Tool de Tableau (RMT)

Cuando instala RMT, crea un usuario administrador durante la configuración. Ese usuario tiene permisos para realizar todas las tareas en el servidor de RMT. Posteriormente, puede agregar otros usuarios y especificar qué tareas pueden realizar relacionadas con RMT.

## Agregar un usuario local

Para agregar usuarios a RMT, haga clic en el menú Administración y seleccione Usuarios (esta opción puede no estar disponible si no ha configurado un entorno).

Para agregar un nuevo usuario en Resource Monitoring Tool:

1. En el menú **Admin**, seleccione Users.
2. Haga clic en New User.
3. Proporcione un nombre de usuario, una contraseña y aplique los roles de servidor.
4. Haga clic en Save.

## Agregar un usuario delegado

A partir de la versión 2023.1, los usuarios pueden autenticarse usando sus credenciales de cuenta de dominio en lugar de usar una contraseña separada almacenada localmente en RMT. Cuando un usuario configurado para la autenticación delegada inicia sesión en RMT, RMT pasa el usuario y la contraseña que ingresaron al sistema operativo (SO) de la computadora para su verificación.

**Nota:** A partir de la versión 2025.2, puede utilizar la autenticación PAM para la autenticación delegada. Para obtener más información, consulte [Autenticación basada en PAM en Resource Monitoring Tool de Tableau (RMT)](https://help.tableau.com/current/server-linux/es-es/rmt-admin-authentication-PAM.htm)

Para agregar un nuevo usuario delegado en Resource Monitoring Tool:

1. En el menú **Admin**, seleccione Users.
2. Haga clic en New User. El valor predeterminado es un usuario local.
3. Seleccione Sistema Operativo (Delegado).
4. Proporcione un Nombre de usuario.
    
    Asegúrese de escribir _solo_ el nombre de usuario. No incluya ningún dominio.
    
    Al iniciar sesión en RMT, el usuario proporcionará su contraseña de red estándar y el sistema operativo la verificará.
5. Seleccione las funciones de servidor que debe tener el usuario. Para obtener más información sobre las funciones del servidor, consulte el recurso que aparece más abajo.
6. Haga clic en Save.

## Cambiar la autenticación de usuario

Con la versión 2023.1.0 o posterior, puede cambiar un usuario existente de un tipo de autenticación a otro. Para cambiar la autenticación de un usuario existente:

1. Haga clic en el icono Editar.
2. Seleccione el modo de autenticación que quiera:
    - Si está cambiando a Sistema Operativo (Delegado) modo, solo necesita indicar el nombre de usuario (sin dominio). El usuario proporcionará su propia contraseña al iniciar sesión. Y la contraseña existente almacenada en RMT se elimina y no se puede restaurar.
    - Si está cambiando al modo RMT (local), debe indicar un nombre de usuario y una contraseña. Estos son almacenados localmente por RMT.
3. Confirmae las Funciones del servidor seleccionadas para el usuario.
4. Haga clic en **Guardar** para guardar los cambios.

## Roles de servidor en Resource Monitoring Tool de Tableau

Resource Monitoring Tool de Tableau tiene varios roles de servidor que puede asignar a un usuario para darle permisos para realizar ciertas tareas.

En la tabla siguiente se enumeran los roles disponibles y lo que cada rol permite hacer al usuario:

| Roles de servidor | Descripción del rol |
| --- | --- |
| Descargar paquetes de registro | Descargar archivos de registro. |
| Descargar archivos TDS | Descargar los archivos **.tds**. |
| Generar informes de devoluciones de cargo | Crear informes de devoluciones de cargo. |
| Administración del servidor/entorno | Tiene permisos para actualizar todas las configuraciones. |
| Administración de usuarios | Crear y editar usuarios. |
| Administración de webhooks | Administrar la configuración de las notificaciones de Slack. |

### Solucionar problemas de autenticación

Para obtener detalles sobre cómo solucionar problemas de inicio de sesión y autenticación de usuarios, consulte [Solución de problemas de la autenticación de usuarios](https://help.tableau.com/current/server-linux/es-es/rmt-troubleshoot-user-signin.htm).

## Otros artículos de esta sección