---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d230a58d3beb9755ca0592e77267de4035b477dd9db5ac2dc705911435352dee
title: Establecer el idioma de los correos electrónicos de invitación
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/email_language.md
canonical_url: https://help.tableau.com/current/online/es-es/email_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4a452c33f67c9bd43c4318dd5c174631ffbe66182e92f933afbb7f5f7535e71b
description: Set the default language for invitation emails.
---
[Saltar al contenido principal](#main-content)

# Establecer el idioma de los correos electrónicos de invitación

Puede establecer el idioma predeterminado para los correos electrónicos de invitación al sitio, también conocidos como notificaciones de bienvenida, que se envían a los nuevos usuarios cuando los añade a su sitio de Tableau Cloud o a su inquilino de Tableau Cloud Manager (TCM).Establezca un único idioma para las notificaciones de invitación por correo electrónico o establezca un idioma por usuario a través de la API de REST de Tableau o de la API de REST de TCM.

## Método 1: Configurar el idioma predeterminado a nivel de sitio (solo Tableau Cloud)

La opción Idioma del correo electrónico a nivel del sitio asigna un idioma predecible a cada notificación por correo electrónico de invitación al sitio.Las notificaciones por correo electrónico de nuevas invitaciones utilizan el idioma predeterminado para cualquier usuario que no tenga un idioma individual configurado (todos los usuarios nuevos).Si no se establece un idioma predeterminado, la notificación por correo electrónico de invitación del usuario se envía en inglés (EE. UU.).

1. Inicie sesión en [Tableau Cloud](https://online.tableau.com/) como administrador del sitio.
2. En el panel de navegación de la izquierda, vaya a Configuración y desplácese hasta Idioma del correo electrónico.
3. En el menú desplegable Idioma, seleccione el idioma que desea usar para las notificaciones por correo electrónico de invitación al sitio.
4. Haga clic en Guardar.

## Método 2: Configurar el idioma del usuario

Este método por usuario le permite configurar el idioma para usuarios individuales, como los miembros de un equipo regional.Si no se establece ningún idioma para el usuario, la notificación de invitación por correo electrónico del usuario se envía en inglés (EE. UU.).

### Tableau Cloud

Como administrador de sitio, puede usar la API de REST de Tableau para establecer el idioma de un usuario específico.Un idioma configurado de esta manera reemplaza a la configuración de nivel de sitio Idioma del correo electrónico para la notificación por correo electrónico de invitación de ese usuario.

Para obtener más información, consulte los métodos [Añadir usuario al sitio](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_users_and_groups.htm#add_user_to_site) y [Actualizar un usuario](https://help.tableau.com/current/api/rest_api/es-es/REST/rest_api_ref_users_and_groups.htm#update_user).

### Tableau Cloud Manager (TCM)

Como administrador de la nube, puede usar la API de REST de TCM para establecer el idioma de un usuario específico en el inquilino y el sitio.Al configurar el idioma para el usuario de TCM (administrador de la nube), se establece el idioma de la notificación por correo electrónico de invitación a nivel de inquilino.Al establecer el idioma de un usuario del sitio también se establece el idioma de la notificación de invitación por correo electrónico a nivel del sitio y se anula la opción predeterminada a nivel del sitio Idioma del correo electrónico que pudiera estar configurada.

Para obtener más información, consulte los métodos [Añadir usuario del inquilino](https://help.tableau.com/current/api/cloud-manager/es-es/reference/index.html#tag/User-Methods/operation/createUserWithMultiRole) y [Actualizar usuario del inquilino](https://help.tableau.com/current/api/cloud-manager/es-es/reference/index.html#tag/User-Methods/operation/modifyUserWithMultiRole).