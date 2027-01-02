---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c0a4e5ce1e026ec1365ec632ea193554fcf3244121da69fa8d37a5e16c669ebf
title: Acerca de las vistas previas de versiones de Tableau
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/es-es/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 346ad4d248abc314cd00503318d53e97891a6c858aa42822edef5a2b780200a8
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[Saltar al contenido principal](#main-content)

# Acerca de las vistas previas de versiones de Tableau

A partir de abril de 2025, [los administradores de la nube](https://help.tableau.com/current/online/es-es/cloud_manager_admin.htm) pueden crear sitios de vista previa de la versión para evaluar los cambios funcionales en las versiones principales de Tableau Cloud antes de aplicarlos a los entornos de producción. En este tema se describen escenarios en los que es beneficioso crear un sitio de vista previa de versión, por ejemplo, para las pruebas de integración, el cumplimiento y la preparación para versiones. También proporciona instrucciones detalladas sobre cómo crear un sitio de vista previa de versión utilizando Tableau Cloud Manager (TCM).

**Nota:** La vista previa de versiones solo está disponible para clientes de Tableau+. Para obtener más información, consulte [Acerca de Tableau+ Bundle](https://help.tableau.com/current/online/es-es/to_tab_plus_features.htm).

## Introducción

Un sitio de vista previa de la versión permite a los administradores y usuarios autorizados evaluar las nuevas funcionalidades y los cambios funcionales antes de las actualizaciones de producción en Tableau Cloud. Estos sitios se alojan en entornos de vista previa de lanzamiento limitado dedicados y se actualizan por separado de los sitios estándar de Tableau Cloud. Cada sitio de vista previa que cree se contabiliza en los 50 sitios que se le concedieron como parte de su edición de Tableau+.

Considere la posibilidad de crear un sitio de vista previa de versión para estos escenarios:

- **Pruebas de integración:** Pruebe sus configuraciones e integraciones únicas con la próxima versión. Esto le ayuda a prepararse para los cambios y realizar los ajustes necesarios antes de que se apliquen a los sitios de producción.
- **Conformidad:** Asegúrese de que las prácticas y los procedimientos de análisis de su organización cumplan con las normativas y las políticas internas, como GxP y SOX.
- **Preparación para lanzamientos:** Descubra las novedades y cómo funciona para desarrollar planes de comunicación, formación y adopción para los usuarios finales.

## Comunicación de lanzamiento

Los administradores de la nube y del sitio de los sitios de vista previa de la versión recibirán notificaciones en el producto dentro del sitio de vista previa dos semanas antes del lanzamiento y después de que se complete la actualización. Las notificaciones incluyen el programa de lanzamiento tentativo y el enlace a la documentación de ayuda de Tableau Cloud.

La implementación de versiones en sitios de vista previa de versiones es independiente del proceso de lanzamiento de versiones estándar de Tableau. Los sitios de vista previa de versiones se actualizarán con versiones principales al menos dos semanas antes de los sitios estándar de Tableau Cloud. Para obtener más información sobre el programa de comunicaciones de mantenimiento de Tableau Cloud y la cadencia de versiones, consulte [Mantenimiento del sistema de Tableau Cloud](https://help.tableau.com/current/online/es-es/to_maintenance_schedule.htm).

## Crear un sitio de vista previa de versión

Al igual que en otros sitios de su inquilino, los administradores de la nube pueden crear un sitio de vista previa de la versión a través de Tableau Cloud Manager (TCM). Para crear un sitio de vista previa de versión, siga estos pasos:

1. Inicie sesión en Tableau Cloud Manager como administrador de nube.
2. En la página Sitios, haga clic en Nuevo sitio.
3. En el cuadro de diálogo Nuevo sitio, vaya a Ubicación del sitio y seleccione una ubicación con el prefijo "Vista previa de versión" en el menú desplegable. Por ejemplo, `Release Preview - US West - Oregon`.
    
    ![](/tableau/current/es-es/online/es-es/Img/release_preview_site_location.png)
4. Complete el resto de campos del cuadro de diálogo y seleccione Crear.

Para obtener más información sobre la administración de sitios en TCM, consulte [Agregar, renombrar, eliminar o activar sitios](https://help.tableau.com/current/online/es-es/cloud_manager_sites.htm).

## Explorar cambios de funcionalidades con Tableau Release Navigator

Puede utilizar el dashboard de Tableau Release Navigator para explorar los cambios implementados en los sitios de vista previa de versiones. Las funcionalidades incluidas son visibles en el dashboard hasta que los cambios se aplican a los entornos de producción.

![](/tableau/current/es-es/online/es-es/Img/release_preview_navigator.png)

Para ver las características incluidas en los sitios de vista previa de versiones, siga estos pasos:

1. Vaya a [Notas de la versión de Tableau Cloud](https://help.tableau.com/current/online/es-es/whatsnew_online.htm) y desplácese hasta el dashboard Tableau Release Navigator. Tenga en cuenta que la tabla insertada puede tener un aspecto diferente en función del nivel de zoom de su navegador. Para disfrutar de una mejor experiencia de visualización, puede ver el dashboard completo en [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash).
2. Busque \[Vista previa de versiones\] al principio de la descripción de cada elemento para ver las características disponibles en su sitio de vista previa. Las actualizaciones de la vista previa de la versión se encuentran en la parte superior del dashboard.
3. Para acceder a la documentación específica de la funcionalidad, seleccione la funcionalidad o sitúe el cursor sobre ella. Aparecerá una descripción emergente con un enlace al tema de ayuda de Tableau Cloud.
    
    **Nota:** Los enlaces de vista previa de la versión usan una URL temporal, como `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`. Estos temas describen las próximas funcionalidades y están sujetos a cambios. Consulte la versión actual de la ayuda de Tableau para obtener detalles sobre las funcionalidades finales después de las actualizaciones de producción. Por ejemplo: `https://help.tableau.com/**current**/online/en-us/<feature_name>`.