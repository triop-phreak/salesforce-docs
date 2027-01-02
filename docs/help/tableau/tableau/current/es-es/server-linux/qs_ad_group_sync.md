---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebb759390acd86334c0d6fbb1ea98755b1872daf96fc1cd98422c6797c30b1aa
title: Sincronizar todos los grupos de Active Directory siguiendo un programa
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/qs_ad_group_sync.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/qs_ad_group_sync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2c3adc3ba5de83aee1c0c16ac89c100ff378d7bf9e0e2798cc39ef4ecfc7c04
description: Synchronize all Active Directory groups on Tableau Server on a schedule.
---
[Saltar al contenido principal](#main-content)

# Sincronizar todos los grupos de Active Directory siguiendo un programa

Después de importar grupos de Active Directory a Tableau Server, puede establecer un programa para asegurarse de que se mantengan sincronizados en Tableau Server. También puede sincronizar todos los grupos de Active Directory en el servidor bajo demanda en cualquier momento. El valor del rol de sitio mínimo para el grupo se aplica cuando los usuarios están sincronizados.

**Nota:** En el contexto de la sincronización de usuarios y grupos, Tableau Server configurado con el almacén de identidades de LDAP equivale a Active Directory. Las características de sincronización de Active Directory funcionan perfectamente en Tableau Server con las soluciones de directorio de LDAP debidamente configuradas.

A partir de las versiones 2021.1.23, 2021.2.21, 2021.3.20, 2021.4.15, 2022.1.11, 2022.3.3, 2023.1, puede establecer un límite de tiempo máximo para la sincronización de un grupo programado antes de que se cancele. El límite de tiempo predeterminado es de 4 horas. Para obtener más información, consulte [backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/current/server-linux/es-es/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync).

## 1 Establecer un rol de sitio mínimo para la sincronización

En un sitio, haga clic en Grupos. Seleccione un grupo y haga clic en Acciones > Rol de sitio mínimo. Seleccione el rol de sitio mínimo y haga clic en Cambiar el rol de sitio. Los administradores de servidor y sitio pueden establecer el rol de sitio mínimo para que se apliquen usuarios de grupo durante la sincronización de Active Directory. Si no establece un rol de sitio mínimo, los usuarios nuevos se agregan como Sin licencia.

![Un menú desplegable con opciones para cambiar un rol en el sitio para un grupo.](/tableau/current/es-es/server-linux/es-es/Img/qs_adsync_1.png)

La sincronización puede subir la categoría del rol de sitio de un usuario, pero nunca la bajará.

## 2 Establecer el programa

Los administradores del servidor pueden habilitar la sincronización para todos los grupos de Active Directory en la pestaña General de la página Configuración del servidor. Habilite la sincronización, seleccione el valor de frecuencia y, a continuación, haga clic en Guardar.

![Un formulario con opciones para configurar la sincronización de Active Directory según un programa regular.](/tableau/current/es-es/server-linux/es-es/Img/qs_adsync_2.png)

Todos los grupos de Active Directory del servidor se sincronizan según el mismo programa.

## 3 Ejecutar la sincronización bajo demanda (opcional)

En la pestaña General de la página Configuración, haga clic en Sincronizar todos los grupos para sincronizar todos los grupos de Active Directory en Tableau Server de inmediato. Haga clic en este botón en cualquier momento para asegurarse de que los usuarios nuevos y los cambios se vean reflejados en todos los grupos de Active Directory del servidor.

![Un formulario con opciones de configuración para la sincronización de Active Directory, incluida la opción para sincronizar todos los grupos.](/tableau/current/es-es/server-linux/es-es/Img/qs_adsync_3.png)

Haga clic en Sincronizar todos los grupos para sincronizar todos los grupos de Active Directory del servidor sin seguir un programa.

## 4 Ver el estado de las tareas de sincronización

Los administradores de servidor y sitio pueden ver los resultados de los trabajos de sincronización de Active Directory en la vista administrativa **Tareas en segundo plano no de extractos**. En el servidor o en un sitio web, haga clic en Estado. En Análisis, haga clic en Tareas en segundo plano no de extractos y filtre según las tareas Poner en cola la sincronización de grupos de Active Directory y Sincronizar grupo de Active Directory.

![Ventana de estado del servidor que muestra las tareas en segundo plano que se ejecutan en el servidor.](/tableau/current/es-es/server-linux/es-es/Img/groups_adsync_viewtasks.png)

La opción **Poner en cola la sincronización de grupos de Active Directory** coloca en la cola las tareas de **Sincronizar grupo de Active Directory** que se tienen que ejecutar.