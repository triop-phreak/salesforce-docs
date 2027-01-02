---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 572b8793aa782d195100649ca571b2c414d7eb6a2c8bb37af57145739ad72a07
title: Usuario no válido (SharePoint o C#)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/current/server/es-es/trusted_auth_trouble_invaliduser.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4165437a14639a4e09b06625c5acc18afe8d5b7db3e66857c709a3b71b884fa2
description: Resolve the Invalid User error in SharePoint or C# trusted authentication.
---
[Saltar al contenido principal](#main-content)

# Usuario no válido (SharePoint o C#)

Puede encontrar este error si ha configurado Tableau Server para autenticación confiable.

El código de ejemplo para el .dll de SharePoint hace referencia a la siguiente solicitud GET:

SPContext.Current.Web.CurrentUser.Name

La solicitud anterior arrojará el nombre de visualización del usuario de Windows Active Directory. Si desea usar la identificador de inicio de sesión, entonces debe cambiar el código a:

SPContext.Current.Web.CurrentUser.LoginName

Después de realizar el cambio, vuelva a compilar el .dll de SharePoint.