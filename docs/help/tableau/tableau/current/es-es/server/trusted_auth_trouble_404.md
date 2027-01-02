---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69ebe37a11a305c8c3352f8c66684445dc52c9bdb7ec62720a427ec414c51eb9
title: "HTTP 404: no se encontró el archivo"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server/es-es/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e53a8268e774d76bfef4db225a5c3f55dd68b9c8a21af9041e1bb9d368f789c1
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Saltar al contenido principal](#main-content)

# HTTP 404: no se encontró el archivo

Es posible que reciba este error si el código de programa hace referencia a una URL de Tableau Server que no existe. Por ejemplo, el servidor Web puede construir una URL no válida que no se puede encontrar cuando la página Web intenta recuperarla.

Otra causa de este error es si no añadir los servidores web de confianza como se especifica en [Agregar direcciones IP o nombres de host de confianza a Tableau Server](https://help.tableau.com/current/server/es-es/trusted_auth_trustIP.htm). Si ya ha introducido los servidores web de confianza, compruebe que las direcciones IP o los nombres de host son correctos.