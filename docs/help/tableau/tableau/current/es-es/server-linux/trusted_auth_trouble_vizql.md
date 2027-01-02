---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2066005817aac5537a69b3f68884abff3832afd985ba933326d3ebb1906cc14c
title: Error de comunicación con el servidor (403)
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdcdd8b16eb26cc803abe18b8ca51de9db868d301c0bbdc172f37c97f42c005b
description: Resolve the server communication error 403 during trusted authentication.
---
[Saltar al contenido principal](#main-content)

# Error de comunicación con el servidor (403)

Si Tableau Server se configura para autenticación confiable, puede que reciba este error después de abrir una nueva vista en un explorador e intentar navegar de regreso a vistas abiertas anteriormente.

Tableau Server ofrece protección ante la reutilización no autorizada de sesiones VizQL mediante las [Opciones de tsm configuration set](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm)`vizqlserver.protect_sessions`, que está configurada como `true` de forma predeterminada. Puesto que Tableau Server está configurado para la autenticación de confianza, puede que no necesite habilitar este nivel de protección. Para deshabilitar esta opción, puede usar las [Opciones de tsm configuration set](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm) para cambiar el valor `vizqlserver.protect_sessions` a `false`. A partir de la versión 2024.2.0, Tableau Server siempre evita que las sesiones de VizQL se reutilicen después de que el usuario original cierre la sesión.