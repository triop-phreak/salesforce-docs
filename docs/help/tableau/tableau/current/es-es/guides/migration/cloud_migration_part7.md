---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f44ca8b67af596f64e7b8eebd9e3ca48be83b4e636b1a19911dd04409ceb5477
title: Lista de verificación de migración de usuarios finales
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8e69bddc610c2822137e9e93c2e162643bf24b954df3ec04ee002998d7e2358c
description: Está en la Guía de migración manual de Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Lista de verificación de migración de usuarios finales

Está en la [Guía de migración manual de Tableau Cloud.](https://help.tableau.com/current/guides/migration/es-es/emg_intro.htm) Esta guía describe cómo migrar manualmente las implementaciones de Tableau Server con menos de 100 usuarios a Tableau Cloud.

Le damos la bienvenida a Tableau Cloud.

Está aquí porque su administrador de Tableau migró recientemente su entorno de Tableau Server a [Tableau Cloud](https://online.tableau.com/), la plataforma de análisis completamente administrada de Tableau.

Como parte de su migración, las siguientes tareas requieren unos minutos de su tiempo para garantizar que la transición a Tableau Cloud sea fluida. Si estaba usando alguna de las siguientes funcionalidades en Tableau Server, deberá volver a crearlas en Tableau Cloud. Revise esta lista para comprender qué funcionalidades deben volver a crearse y siga los pasos proporcionados para hacerlo.

Trabaje con su administrador de Tableau para acceder tanto a Tableau Server como a Tableau Cloud mientras migra estos elementos.

- **Acciones de URL**: deberá actualizar las acciones de URL que se originaron en Tableau Server para que apunten a las URL de Tableau Cloud, o puede usar variables de campo actualizadas. Consulte [Acciones de URL](https://help.tableau.com/current/pro/desktop/es-es/actions_url.htm).
- **Suscripciones**: deberá volver a suscribirse a las vistas, libros de trabajo y flujos en el sitio de Tableau Cloud. Consulte [Crear una suscripción a una vista o libro de trabajo.](https://help.tableau.com/current/online/es-es/subscribe_user.htm)
- **Vistas personalizadas**: una vista personalizada es una copia de la vista con las selecciones y filtros aplicados. Deberá volver a aplicar vistas personalizadas en su sitio de Tableau Cloud. Consulte [Utilizar vistas personalizadas](https://help.tableau.com/current/pro/desktop/es-es/customview.htm).
- **Seguridad a nivel de fila**: los nombres de usuarios y grupos pueden cambiar durante una migración. Si ha utilizado grupos y nombres de usuarios en soluciones de seguridad de nivel de fila dentro de directivas de datos, fuentes de datos o libros de trabajo de Tableau, será necesario actualizarlos después de una migración.
- **Lentes de Pregunte a los datos**: deberá volver a configurar lentes de Pregunte a los datos en Tableau Cloud. Consulte [Crear lentes que se centren en los datos de solicitud para audiencias específicas](https://help.tableau.com/current/pro/desktop/es-es/ask_data_lenses.htm).
- **Favoritos**: debe volver a marcar sus favoritos. Puede añadir cualquier tipo de contenido a sus favoritos, excepto fuentes de datos insertadas. Consulte [Marcar favoritos](https://help.tableau.com/current/pro/desktop/es-es/favorites.htm).
- **Colecciones**: los usuarios deberán volver a crear las colecciones en Tableau Cloud.
- **Configuración de la cuenta de usuario**: actualice la configuración de su correo electrónico y las opciones de la interfaz de usuario. Consulte [Administrar la configuración de su cuenta](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm).
- **Credenciales guardadas para fuentes de datos**: debe actualizar todas las fuentes de datos y flujos que incluían previamente sus credenciales guardadas. Consulte [Gestionar credenciales guardadas para conexiones de datos](https://help.tableau.com/current/pro/desktop/es-es/manage_stored_credentials.htm).
- **Webhooks**: debe volver a crear Webhooks en Tableau Cloud. Consulte [Webhooks de Tableau](https://help.tableau.com/current/developer/webhooks/es-es/index.html).
- **Soluciones integradas**: si las vistas de Tableau Server están integradas en cualquier otra aplicación, esas soluciones deberán actualizarse para usar las configuraciones de Tableau Cloud. Esto incluye, entre otros, la URL del elemento de contenido, cómo interactúa la página web con los elementos y la autenticación de la visualización.
- **Extensiones de dashboards**: según el caso de uso, es posible que las extensiones de dashboards deban adaptarse al nuevo entorno de Tableau Cloud. Consulte [Extensiones de dashboard](https://help.tableau.com/current/pro/desktop/es-es/dashboard_extensions.htm). Es posible que su administrador de Tableau deba [configurar la compatibilidad con la extensión del dashboard en su sitio en la nube](https://help.tableau.com/current/online/es-es/dashboard_extensions_server.htm).
- **Data Management**: Si su organización tiene capacidades de Data Management (ya sea a través de la administración de datos adquirida previamente o mediante la compra de Tableau Enterprise), entonces debe actualizar las advertencias de calidad de los datos y las descripciones de los campos. Consulte [Conexiones virtuales y las directivas de datos.](https://help.tableau.com/current/online/es-es/dm_vconn_overview.htm)

## Flujo de trabajo de migración

Esta guía está organizada según un proceso detallado para migrar a Tableau Cloud:

1. [Planificar su migración](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part1.htm)
2. [Crear y configurar un sitio de Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2.htm)
3. [Migrar conexiones virtuales](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part2-5.htm)
4. [Migrar fuentes de datos, libros de trabajo y flujos de Prep a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part3.htm)
5. [Volver a crear programas de actualización para Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part4.htm)
6. [Configurar permisos y acceso al contenido para usuarios migrados](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part5.htm)
7. [Añadir usuarios restantes a Tableau Cloud](https://help.tableau.com/current/guides/migration/es-es/cloud_migration_part6.htm)
8. **Usted está aquí**: lista de verificación de migración de usuarios