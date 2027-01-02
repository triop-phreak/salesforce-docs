---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91c7d322d51e02ceb2efb4ae54b531c403628ee1ba927ef842d05e7a9c6242a2
title: Error de comunicación con el servidor (403)
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ea0fb0a05407657f8e3ecc5f8e546adec1b93496861ca96ecf2831cd3113d6f
description: Resolve the server communication error 403 during trusted authentication.
---
[Saltar al contenido principal](#main-content)

# Error de comunicación con el servidor (403)

Si Tableau Server se configura para autenticación confiable, puede que reciba este error después de abrir una nueva vista en un explorador e intentar navegar de regreso a vistas abiertas anteriormente.

Tableau Server ofrece protección ante la reutilización no autorizada de sesiones VizQL mediante las [Opciones de tsm configuration set](https://help.tableau.com/v0.0/server/es-es/cli_configuration-set_tsm.htm)`vizqlserver.protect_sessions`, que está configurada como `true` de forma predeterminada. Puesto que Tableau Server está configurado para la autenticación de confianza, puede que no necesite habilitar este nivel de protección. Para deshabilitar esta opción, puede usar las [Opciones de tsm configuration set](https://help.tableau.com/v0.0/server/es-es/cli_configuration-set_tsm.htm) para cambiar el valor `vizqlserver.protect_sessions` a `false`. A partir de la versión 2024.2.0, Tableau Server siempre evita que las sesiones de VizQL se reutilicen después de que el usuario original cierre la sesión.