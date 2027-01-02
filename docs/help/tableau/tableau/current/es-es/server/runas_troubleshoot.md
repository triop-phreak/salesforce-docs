---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9ee16b707a28ec7c3baf7e3f78f35ca3308d2f404d86d0868e04171b202abe3f
title: Solucionar problemas de la cuenta Ejecutar como usuario
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/current/server/es-es/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 947195a41e6d73f3201e082c5d0920d64c5b9f5a7a9037552a263f3d092408e3
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[Saltar al contenido principal](#main-content)

# Solucionar problemas de la cuenta Ejecutar como usuario

Como explicamos en el tema [Cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas.htm), Tableau Server requiere un acceso de tipo administrativo a la máquina en la que está instalado. Por lo tanto, al actualizar la cuenta Ejecutar como servicio, un proceso en segundo plano configurará los permisos en el equipo de Tableau para esa cuenta. Sin embargo, en algunas situaciones complejas de implementación, puede que deba comprobar o configurar manualmente los permisos de la cuenta Ejecutar como servicio en el equipo local de Tableau Server. Use esta sección para comprobar la forma en que están configurados los permisos en las máquinas que ejecutan Tableau Server en su implementación. Esta sección también incluye procedimientos que describen cómo establecer permisos y configurar políticas de seguridad para la cuenta Ejecutar como servicio.

## Otros artículos de esta sección