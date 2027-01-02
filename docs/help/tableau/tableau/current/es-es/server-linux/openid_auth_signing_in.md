---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ea4b45d815e486db6e310a48b1f9ee52775b7987532c06cfc5ab1c196469c682
title: Iniciar sesión en Tableau Server con OpenID Connect
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/openid_auth_signing_in.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/openid_auth_signing_in.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b6a20af7898cdfba16e5d8ba95a2d5bfb52d0a2b76b0f00a2a4c7d24c7d3baf0
description: Understand how users sign in to Tableau Server using OpenID Connect.
---
[Saltar al contenido principal](#main-content)

# Iniciar sesión en Tableau Server con OpenID Connect

Este tema contiene información sobre cómo iniciar sesión en Tableau Server usando OpenID Connect. Los temas siguientes contienen información sobre cómo configurar y usar OpenID Connect con Tableau Server.

- [OpenID Connect](https://help.tableau.com/current/server-linux/es-es/openid_auth.htm)
- [Configurar el proveedor de identidades para OpenID Connect](https://help.tableau.com/current/server-linux/es-es/openid_auth_idp_config.htm)
- [Configurar Tableau Server para OpenID Connect](https://help.tableau.com/current/server-linux/es-es/openid_auth_server_config.htm)
- Iniciar sesión en Tableau Server con OpenID Connect (se encuentra aquí)

## Iniciar sesión con OpenID Connect

Cuando haya configurado Tableau Server para utilizar OpenID Connect, los usuarios que accedan al servidor y aún no hayan iniciado sesión serán redirigidos al sitio del IdP, donde se les indicará que inicien sesión. Los usuarios deberán introducir las credenciales que tienen configuradas en el IdP. En muchos casos, al usuario también se le pide que autorice al IdP para que comparta información con Tableau Server, como en el ejemplo siguiente:

![Formulario de Google para permitir o denegar el acceso.](/tableau/current/es-es/server-linux/es-es/Img/Google-grant-access-db.png)

Cuando un usuario inicia sesión con OpenID Connect, el IdP envía un identificador de usuario único (conocido en OpenID como valor sub) como parte de la información que se redirige a Tableau Server. Este valor sub está asociado a la identidad de Tableau del usuario.

## Restringir el inicio de sesión en herramientas de línea de comandos a los administradores de servidor

Las herramientas de línea de comandos para trabajar con Tableau Server (`tabcmd`, TSM y `tableau.com`) no admiten el inicio de sesión con OpenID Connect. Cuando OpenID Connect se habilita para el servidor, estas herramientas siguen exigiendo que se inicie sesión con un nombre de usuario y una contraseña de Tableau Server.

Aunque los usuarios se autentiquen normalmente con OpenID Connect, cada usuario tiene un nombre de usuario y una contraseña de Tableau Server. Esto significa que los usuarios podrían usar herramientas de línea de comando como `tabcmd`. Como medida de seguridad, puede asegurarse de que _solo_ los administradores de servidor puedan usar las herramientas de línea de comandos. Para ello, use `tsm configuration set` para establecer `wgserver.authentication.restricted` en `true`. Cuando este ajuste sea `true`, solo los administradores de servidor podrán iniciar sesión en Tableau Server con un nombre de usuario y una contraseña. Los demás usuarios _deberán_ iniciar sesión en el servidor con una opción de inicio de sesión único (SSO), como OpenID Connect. El resultado es que los usuarios que no sean administradores tampoco podrán usar herramientas de línea de comando. Para realizar este cambio, ejecute la siguiente secuencia de comandos TSM:

tsm configuration set -k wgserver.authentication.restricted -v true

tsm pending-changes apply