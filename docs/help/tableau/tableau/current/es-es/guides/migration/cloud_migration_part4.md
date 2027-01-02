---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18918aa2b71ae62229875f229438f536d223101a66979226877b2c3ee693486c
title: Volver a crear programas de actualización para Tableau Cloud
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/migration/cloud_migration_part4.md
canonical_url: https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part4.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f60f8281175c9ba642d4ee0f964c7995dea0975fb983fdada2976a690e4ee12
description: Está en la Guía de migración manual de Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Volver a crear programas de actualización para Tableau Cloud

Está en la [Guía de migración manual de Tableau Cloud.](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm) Esta guía describe cómo migrar manualmente las implementaciones de Tableau Server con menos de 100 usuarios a Tableau Cloud.

## Establecer nuevos programas de actualización para fuentes de datos de extracción

- Para fuentes de datos de extracción, vaya a la fuente de datos publicada o insertada en Tableau Cloud. Seleccione Actualizaciones de extracción > Nueva actualización de extracción > Seleccione un programa de extracción.
    
    Para las fuentes de datos que requieren Tableau Bridge, asegúrese de que Bridge esté configurado para la conexión antes de establecer actualizaciones de extracción. Consulte [Utilizar Bridge para datos de nube privada.](https://help.tableau.com/current/online/es-es/to_bridge_vpc.htm)

## Establecer nuevos programas de actualización para los flujos de Tableau Prep

Solo se puede programar flujos para clientes de administración de datos.

- Para establecer nuevos programas de actualización para el flujo de Tableau Prep, navegue hasta el flujo en Tableau Cloud. Seleccione Tareas programadas > Nueva tarea > Seleccionar y configurar el programa. Haga lo mismo con las tareas vinculadas. Para obtener más información, consulte [Programar tareas de flujo](https://help.tableau.com/current/online/es-es/prep_conductor_schedule_flow_task.htm).

Tableau Cloud no admite programas personalizados para flujos.

## Flujo de trabajo de migración

Esta guía está organizada según un proceso detallado para migrar a Tableau Cloud:

1. [Planificar su migración](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part1.htm)
2. [Crear y configurar un sitio de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2.htm)
3. [Migrar conexiones virtuales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2-5.htm)
4. [Migrar fuentes de datos, libros de trabajo y flujos de Prep a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part3.htm)
5. **Usted está aquí**: volver a crear programas de actualización para Tableau Cloud
6. [Configurar permisos y acceso al contenido para usuarios migrados](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part5.htm)
7. [Añadir usuarios restantes a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part6.htm)
8. [Lista de verificación de migración de usuarios finales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part7.htm)