---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e93f4593dff13dd253ef77bfae76c54e7072fc572658e32871c9dfa59949f7d
title: Solución de problemas de informes de licencias de escritorio
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/v0.0/server/es-es/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 29c60b0e70becc610680bb644ab5a32fb2c2702e199cba1bd27e3b801c2100a2
description: Troubleshoot Desktop license reporting administrative views.
---
[Saltar al contenido principal](#main-content)

# Solución de problemas de informes de licencias de escritorio

Cuando las instancias de Tableau Server y Tableau Desktop están configuradas correctamente, la información sobre el uso de licencias de Tableau Desktop está disponible en dos vistas administrativas: [Uso de licencias de Tableau Desktop](https://help.tableau.com/v0.0/server/es-es/adminview_desktop_license_usage.htm) y [Caducidad de licencias de Tableau Desktop](https://help.tableau.com/v0.0/server/es-es/adminview_desktop_license_expiration.htm). Si no puede ver estas vistas, revise los siguientes requisitos. Si puede ver las vistas, pero estas no contienen datos, siga el tema Solución de problemas de la guía de implementación de Tableau Desktop: [Solucionar problemas relacionados con los informes](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_troubleshoot.htm#trouble). Para obtener más información sobre cómo configurar Tableau Desktop, consulte [Configurar los informes de licencias de escritorio](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_reporting_admin.htm) en la Guía de implementación de Tableau Desktop.

## Las vistas administrativas no están disponibles

Las vistas administrativas de informes de las licencias de escritorio están disponibles solo para los administradores de Tableau Server. Si no ve vínculos a las vistas Uso de licencias de escritorio y Expiraciones de licencias de escritorio en la página Estado de servidor (seleccione Administrar todos los sitios en el menú de sitios) verifique lo siguiente:

- Ha iniciado sesión como administrador de Tableau Server.
- Ejecuta Tableau Server 10.0 o versiones posteriores y, además, los usuarios ejecutan Tableau Desktop 10.0 o versiones posteriores. Los informes de licencias de escritorio están disponibles a partir de la versión 10.0 de Tableau Server y Tableau Desktop.
- Tableau Server tiene habilitados los informes de licencias de escritorio La característica está deshabilitada de forma predeterminada. (La función está deshabilitada de forma predeterminada). Para obtener más información, consulte [Habilitar y configurar la creación de informes de licencias de Tableau Desktop](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_reporting_admin.htm#enable).