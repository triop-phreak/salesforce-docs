---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b0166098d20ecdd21d0b63d3931b7373d6f4f58620c4b5dd5d08a15da4d4bcd
title: "HTTP 404: no se encontró el archivo"
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cf4e646100a7d18b562cf758dda7889a1a50d1cb94cc7cfee4490a8ff1bed5f9
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Saltar al contenido principal](#main-content)

# HTTP 404: no se encontró el archivo

Es posible que reciba este error si el código de programa hace referencia a una URL de Tableau Server que no existe. Por ejemplo, el servidor Web puede construir una URL no válida que no se puede encontrar cuando la página Web intenta recuperarla.

Otra causa de este error es si no añadir los servidores web de confianza como se especifica en [Agregar direcciones IP o nombres de host de confianza a Tableau Server](https://help.tableau.com/v0.0/server-linux/es-es/trusted_auth_trustIP.htm). Si ya ha introducido los servidores web de confianza, compruebe que las direcciones IP o los nombres de host son correctos.