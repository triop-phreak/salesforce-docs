---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9a2e0d2e3d9f5a61660c81d2cf6e7afe9a4d02589310c5792d379064e1c9e3ff
title: "HTTP 404: no se encontró el archivo"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba81dab04f329215877176bddfdb24b691bb878ae9f48d63f48891256babe9f5
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Saltar al contenido principal](#main-content)

# HTTP 404: no se encontró el archivo

Es posible que reciba este error si el código de programa hace referencia a una URL de Tableau Server que no existe. Por ejemplo, el servidor Web puede construir una URL no válida que no se puede encontrar cuando la página Web intenta recuperarla.

Otra causa de este error es si no añadir los servidores web de confianza como se especifica en [Agregar direcciones IP o nombres de host de confianza a Tableau Server](https://help.tableau.com/current/server-linux/es-es/trusted_auth_trustIP.htm). Si ya ha introducido los servidores web de confianza, compruebe que las direcciones IP o los nombres de host son correctos.