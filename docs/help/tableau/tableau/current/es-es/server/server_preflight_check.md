---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9af87bb38496ea6135c83683ea4bcbf7d84747c5f59cf4376d3aafb78d953d0
title: Comprobación previa al vuelo de Tableau Server
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/server_preflight_check.md
canonical_url: https://help.tableau.com/current/server/es-es/server_preflight_check.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2702b944ec4e27b8d18e883b503fb04c1fec3c969c8b8296ffbd7fdb692af0e8
description: Run the Tableau Server pre-flight check before upgrades.
---
[Saltar al contenido principal](#main-content)

# Comprobación previa al vuelo de Tableau Server

Introducida en la versión 2020.3.0 de Tableau Server en Windows, la comprobación previa al vuelo (CPV) realiza comprobaciones básicas de las configuraciones clave del sistema para ayudar a evitar problemas comunes de instalación y actualización.

- Instalación: durante la instalación de Tableau Server en Windows, se realiza una comprobación de los permisos en el directorio de instalación y el directorio de datos. Si esta comprobación determina que los permisos no son adecuados para que Tableau Server se ejecute correctamente, la instalación no fallará, pero los errores se registran en el registro del controlador de administración.
- Actualización: durante la actualización de Tableau Server en Windows, al ejecutar el script `upgrade-tsm.cmd`, se realizan comprobaciones de permisos en los directorios de instalación y datos, junto con la verificación de que los puertos necesarios para servicios específicos están disponibles. Los problemas de permisos se registran en el `app-upgrade.log` pero no bloquean la actualización. Los conflictos de puertos detienen el proceso de actualización antes de que se inicie la inicialización, lo que le permite corregir el problema. Dado que esto sucede _antes_ de la inicialización de la nueva versión, puede seguir usando la versión existente mientras investiga el problema y, a continuación, volver a ejecutar el script `upgrade-tsm`.

## Comandos de comprobación previa al vuelo de TSM

Hay dos comandos de TSM con los que puede comprobar los permisos y puertos antes de ejecutar una actualización y solucionar cualquier problema:

`[tsm maintenance preflight-check permissions](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsmmaintenance_preflight_perms)`

`[tsm maintenance preflight-check ports](https://help.tableau.com/current/server/es-es/cli_maintenance_tsm.htm#tsmmaintenance_preflight_ports)`