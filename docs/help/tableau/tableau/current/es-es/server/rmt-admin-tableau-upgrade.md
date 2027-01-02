---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fe898cf8fecd6a2c3f3cd933dce6fbf803846b1bede4551ce2766836abd944ca
title: Actualización de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server/es-es/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 019abf564b91cba435fb322e719a772a4e517a2e5c246610880af7795b8162dd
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

1. Haga clic en _Inicio_, luego en el cuadro de búsqueda, a continuación, escriba `services.msc` y, después, presione ENTRAR.
2. Busque el servicio Agente de Resource Monitoring Tool de Tableau y haga clic en él con el botón derecho.
3. Haga clic en _Detener_ en el menú contextual.

## Actualizar Tableau

Siga el proceso normal para actualizar Tableau Server. Este proceso se describe en [la documentación de Tableau Server](https://help.tableau.com/current/server/es-es/upgrade.htm).

## Actualizar la versión de Tableau en Resource Monitoring Tool

1. Inicie sesión en la interfaz web de Resource Monitoring Tool.
2. Vaya a _Admin_ | _Environments_
3. Edite el entorno que ha actualizado.
4. Modifique la _Tableau Version_ para que coincida.

## Reiniciar los agentes

Una vez completada la actualización, estará listo para reiniciar los agentes de Resource Monitoring Tool. Siga estos pasos en cada uno de los equipos de su clúster de Tableau Server:

1. Haga clic en _Inicio_, luego en el cuadro de búsqueda, a continuación, escriba `services.msc` y, después, presione ENTRAR.
2. Busque el servicio Agente de Resource Monitoring Tool de Tableau y haga clic en él con el botón derecho.
3. Haga clic en _Inicio_ en el menú contextual.

## ¿Quién puede hacer esto?

Para actualizar Resource Monitoring Tool, debe tener todo lo siguiente:

- Permisos de administrador en el equipo en el que está instalando Resource Monitoring Tool.
- Rol en el sitio Administrador de Tableau Server.
- Cuenta de administrador en Resource Monitoring Tool.