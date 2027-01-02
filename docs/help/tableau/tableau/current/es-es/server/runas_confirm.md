---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47900b77d85a4dcac02211dce5bca875e46837919a3b96f259132ca2e749afe1
title: Configuración de la cuenta Ejecutar como servicio necesaria
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/runas_confirm.md
canonical_url: https://help.tableau.com/current/server/es-es/runas_confirm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4d45f72e0f07b15dd39f7c1417b8c8f9fd8721000b38429daf88bf9188fb71f
description: Understand the required settings and permissions for the Run As service account.
---
[Saltar al contenido principal](#main-content)

# Configuración de la cuenta Ejecutar como servicio necesaria

La cuenta Ejecutar como servicio necesita permisos para modificar los archivos y la configuración del registro. Además, como la cuenta Ejecutar como servicio se usa como el contexto de seguridad para el servicio Administrador de aplicaciones de Tableau Server (tabsvc), también es necesario asignar permisos a la cuenta para iniciar sesión como servicio.

Estos permisos se establecen automáticamente al actualizar la cuenta Ejecutar como servicio en Configuración de Tableau Server, tal como se describe en el tema [Cambiar la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_acct.htm).

En caso de que haya cambiado la cuenta Ejecutar como servicio, se recomienda anular los permisos de la cuenta anterior. Consulte [Revocar permisos de la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_change.htm).

La cuenta que usa para la cuenta de servicio Ejecutar como no debe ser miembro de la cuenta de Administradores locales ni Administradores de dominio. En su lugar, recomendamos que utilice una cuenta de usuario de dominio que no sea un administrador para la cuenta de servicio Ejecutar como. El uso de una cuenta de dominio que no sea miembro de estos grupos de administradores es una práctica recomendada de seguridad y puede ayudar a evitar el acceso a determinadas fuentes de datos y carpetas. Para obtener información sobre las prácticas recomendadas para crear una cuenta de servicio Ejecutar como, consulte [Crear la cuenta Ejecutar como servicio](https://help.tableau.com/current/server/es-es/runas_acct.htm#best).

Si hace poco que ha cambiado la cuenta Ejecutar como servicio o recibe errores sobre los permisos, use esta sección para confirmar que Tableau Server cumple los requisitos de permisos que se detallan aquí. Si ejecuta una instalación distribuida, todas las configuraciones de permisos de la cuenta de servicio Ejecución como deben coincidir en todos los nodos.

**Nota:** No oculte los archivos creados por el instalador de Tableau Server.

## Otros artículos de esta sección