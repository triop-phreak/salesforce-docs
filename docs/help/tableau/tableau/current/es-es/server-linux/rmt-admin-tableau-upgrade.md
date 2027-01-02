---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7b7ca4223643ed9c4ad3e8ecf6abc005144b46d557aa2623a4660fbb561d78df
title: Actualización de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76e860019396094422dc834ea0030d2760fc6e2791843abc5f3c87b5c2dd9c64
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Actualización de Tableau

Cuando se actualiza una instalación de Tableau Server supervisada por Resource Monitoring Tool de Tableau, deben seguirse algunos pasos adicionales.

## Asegurarse de que Resource Monitoring Tool soporta la nueva versión de Tableau

Antes de actualizar Tableau, asegúrese de que la versión de Resource Monitoring Tool que tiene instalada es compatible con la versión de Tableau a la que está actualizando.

La forma más rápida de comprobarlo es iniciar sesión en la interfaz web de Resource Monitoring Tool y navegar hasta la pantalla _Admin_ | _Environments_. Edite el entorno que está actualizando y busque en el menú desplegable la _Tableau Version_ a la que está actualizando.

## Detener los agentes

Los agentes de Resource Monitoring Tool deben detenerse mientras actualiza Tableau Server. Siga estos pasos en cada uno de los equipos de su clúster de Tableau Server:

Ejecute el comando siguiente como usuario `tabrmt-master`:

`sudo su --login tabrmt-master`

`rmtadmin stop --agent`

## Actualizar Tableau

Siga el proceso normal para actualizar Tableau Server. Este proceso se describe en [la documentación de Tableau Server](https://help.tableau.com/current/server/es-es/upgrade.htm).

## Actualizar la versión de Tableau en Resource Monitoring Tool

1. Inicie sesión en la interfaz web de Resource Monitoring Tool.
2. Vaya a _Admin_ | _Environments_
3. Edite el entorno que ha actualizado.
4. Modifique la _Tableau Version_ para que coincida.

## Reiniciar los agentes

Una vez completada la actualización, estará listo para reiniciar los agentes de Resource Monitoring Tool. Siga estos pasos en cada uno de los equipos de su clúster de Tableau Server:

Ejecute el comando siguiente como usuario `tabrmt-master`:

`sudo su --login tabrmt-master`

`rmtadmin restart --agent`

## ¿Quién puede hacer esto?

Para actualizar Resource Monitoring Tool, debe tener todo lo siguiente:

- Acceso sudo completo para el usuario en el equipo en el que va a instalar Resource Monitoring Tool.
- Rol en el sitio Administrador de Tableau Server.
- Cuenta de administrador en Resource Monitoring Tool.