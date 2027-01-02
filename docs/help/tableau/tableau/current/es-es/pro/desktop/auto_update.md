---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0389437a43538b66cfbb0e750e255b2c1490a3ad1534b0994cd0e4af4d51d359
title: Activar o desactivar actualizaciones del producto
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1ae1a3c62b1b83906517bee99aff41e39a0ea44870a0effc97698f6270081720
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Activar o desactivar actualizaciones del producto

Para asegurarse de tener siempre las características, las soluciones de seguridad y los problemas corregidos más actualizados, Tableau Desktop incluye una función de actualización del producto.Al iniciar Tableau Desktop, la actualización del producto le solicita descargar una versión de mantenimiento actualizada de Tableau Desktop, si existe alguna.La actualización se descarga de inmediato y luego se instala al salir de Tableau.

También puede optar por posponer u omitir la actualización.Si hace eso, puede buscar actualizaciones de productos en cualquier momento al seleccionar Ayuda > Buscar actualizaciones de productos.

Para obtener más información sobre cómo activar o desactivar las actualizaciones de productos, consulte el artículo [Controlar las actualizaciones de productos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_product_updates_admin.htm) de la Guía de implementación de Tableau Desktop y Tableau Prep.

Tenga en cuenta lo siguiente:

- Los instaladores de actualizaciones de productos se descargan en la carpeta Downloads/TableauAutoUpdate.Si la carpeta Downloads no existe, los instaladores se descargan en la carpeta TEMP/TableauAutoUpdate.
- Si el mantenimiento del producto ha expirado, las actualizaciones no se descargan ni se instalan en el equipo.Para obtener más información, consulte la sección [Renovación de las licencias con Tableau](https://www.tableau.com/es-es/support/product-renewal-faqs).
- Es posible que no se le pida que instale actualizaciones del producto.Existe una serie de motivos que lo explican.Para obtener información detallada, consulte la sección **Solución de problemas con las actualizaciones de mantenimiento** del artículo [Solucionar problemas de instalación de Tableau Desktop](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_troubleshoot.htm) en la guía de implementación de Tableau Desktop y Tableau Prep.

## Desactivar actualizaciones del producto

Las actualizaciones del producto están activadas por defecto.Puede desactivar las actualizaciones del producto desde el menú Ayuda o, en Windows, ejecutando el instalador.

### Usar el menú Ayuda

Seleccione Ayuda \> Configuración y rendimiento > Habilitar actualizaciones automáticas de producto y desactive la casilla de verificación.

### Ejecutar el instalador (solo Windows)

Para desactivar las actualizaciones del producto en Windows, ejecute el instalador de Tableau Desktop y, después, haga clic en Personalizar.En el cuadro de diálogo Configuración personalizada,

1. Desactive la casilla de verificación Buscar actualizaciones de productos de Tableau.
2. Haga clic en Instalar.

Para volver a activar las actualizaciones del producto, ejecute el instalador, haga clic en Personalizar y, después, seleccione la casilla.

## Los administradores controlan las actualizaciones del producto

Como administrador, puede activar o desactivar las actualizaciones del producto para sus usuarios.También puede determinar a qué versión de Tableau Desktop actualizarán sus usuarios.En lugar de que los usuarios se actualicen a la versión que deseen (o decidan no actualizar), podrá asegurarse de que sus usuarios se actualicen a la versión que usted decida.Para obtener más información, consulte el artículo [Controlar las actualizaciones de productos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_product_updates_admin.htm) en la guía de implementación de Tableau Desktop y Tableau Prep.