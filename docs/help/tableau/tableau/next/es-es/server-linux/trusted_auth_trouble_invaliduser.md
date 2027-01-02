---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c93eb5133863a6b9b12f09d5e97006fd27a54dc462bb7c02d0fd2aedc852bda
title: Usuario no válido (SharePoint o C#)
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/trusted_auth_trouble_invaliduser.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/trusted_auth_trouble_invaliduser.htm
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