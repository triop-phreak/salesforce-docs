---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ceab48a0aea4c6cf2d1bd6d16583280323541484d5ba497f69fe29db4e3bcbb9
title: "HTTP 404: no se encontró el archivo"
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6dfb284da41022adc8aef9ca36a6d906692d88817df491ecdac706e08c7ea926
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[Saltar al contenido principal](#main-content)

# HTTP 404: no se encontró el archivo

Es posible que reciba este error si el código de programa hace referencia a una URL de Tableau Server que no existe. Por ejemplo, el servidor Web puede construir una URL no válida que no se puede encontrar cuando la página Web intenta recuperarla.

Otra causa de este error es si no añadir los servidores web de confianza como se especifica en [Agregar direcciones IP o nombres de host de confianza a Tableau Server](https://help.tableau.com/v0.0/server/es-es/trusted_auth_trustIP.htm). Si ya ha introducido los servidores web de confianza, compruebe que las direcciones IP o los nombres de host son correctos.