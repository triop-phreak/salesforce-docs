---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 23d870a40e1ebf74c3d286bde7c27b9677654627a6a8f2308b4e4d5a1a37b13a
title: Actualizar Tableau Desktop y Tableau Prep Builder
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/desktopdeploy/desktop_deploy_upgrade.md
canonical_url: https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e99418d1a882072029dd244593a4bf550ccf9d1839a39da5383b08adb27c504c
description: Upgrade Tableau Desktop and Prep Builder to the latest release, with pre-upgrade considerations.
products:
  - Tableau Desktop
  - Tableau Prep
---
[Saltar al contenido principal](#main-content)

# Actualizar Tableau Desktop y Tableau Prep Builder

Tableau lanza regularmente nuevas versiones de Tableau Desktop, Tableau Prep Builder y Tableau Desktop Public Edition. Para aprovechar las ventajas de las nuevas funciones, así como de otras mejoras, actualice a la última versión.

**Nota:** Utilice [Explorador de versiones de Tableau](https://public.tableau.com/shared/ZP3W5S5B2?:display_count=n&:origin=viz_share_link) para buscar funciones en Tableau Desktop, Server y Prep, o para ver una lista completa de funcionalidades al comparar su versión actual de Tableau con una posterior.

## Antes de efectuar la actualización

- **¿Hay usuarios avanzados en su organización?** En caso afirmativo, deben instalar y probar la versión nueva antes de que lo hagan el resto de los usuarios. Tableau prueba todas las versiones nuevas de forma exhaustiva, pero cada entorno es único y una unidad de prueba nunca es una mala idea.
- **¿Su organización utiliza también Tableau Server?** Es posible que se encuentre problemas de compatibilidad de archivos al intentar compartir archivos entre versiones diferentes de Tableau Desktop y entre Tableau Desktop, Tableau Server y Tableau Cloud. Asegúrese de que la versión de Tableau Desktop que vaya a instalar y las actualizaciones posteriores sean compatibles con la versión de Tableau Server que vaya a usar. Por ejemplo, no puede publicar en Tableau Server desde Tableau Desktop si está usando una versión de Tableau Desktop más reciente que su versión de Tableau Server. Para obtener más información, consulte [Compatibilidad de las versiones de Tableau](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_version_compat_top.htm).
- **¿Está preparada su organización para actualizar todos los libros de trabajo?** Después de instalar una actualización de versión se actualizarán los libros de trabajo existentes que abra y que luego guarde en la nueva versión. Cuando esto suceda, estos libros de trabajo (y todos los demás que cree usando la versión nueva) no se podrán abrir con una versión más antigua de Tableau Desktop si no los cambia. Para obtener más información sobre la compatibilidad de versiones y la degradación de libros de trabajo, consulte [Búsqueda y resolución de problemas de compatibilidad](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_compatibility.htm).
- **¿Tableau Desktop está configurado para instalar la última versión de mantenimiento?** Tableau Desktop está configurado de forma predeterminada para instalar automáticamente la última actualización de mantenimiento (por ejemplo, 2025.3.3) a menos que el administrador haya deshabilitado esta funcionalidad.
- **¿Quiere conservar las versiones anteriores?** Se pueden instalar varias versiones de Tableau Desktop y Tableau Prep Builder en paralelo. Los elementos instalados que comparte cada versión, como acciones de tipos de archivos, entradas de registro, etc., no están versionados, por lo que se asignan a la última versión del producto que se instaló. Solo se puede instalar una versión de Tableau Desktop Public Edition por equipo.
- **¿Desea instalar la última versión de mantenimiento o una actualización de versión?** Los productos de Tableau no siempre se lanzan al mismo tiempo. Al instalar una nueva versión de Tableau Desktop, asegúrese de que sea compatible con Tableau Server. Para obtener más información, consulte [Compatibilidad de las versiones de Tableau](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_version_compat_top.htm#versionDiff).

Para actualizar :

- Para Tableau Desktop y Tableau Prep Builder, descargue la versión de mantenimiento o actualización. Vaya a la página [Descargas](http://www.tableau.com/es-es/support/esdalt) para ver las últimas versiones.
- Para Tableau Desktop Public Edition, vaya a [Tableau Public](https://www.tableau.com/es-es/products/public/download) para encontrar el instalador más reciente.
- Siga las instrucciones de instalación en [Instalar desde la interfaz de usuario](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_download_and_install.htm) e [Instalar desde la línea de comandos](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_automate.htm).
- En cuanto a las actualizaciones automáticas de productos, los instaladores se descargan en la carpeta `Downloads/TableauAutoUpdate`. Si la carpeta `Downloads` no existe, los instaladores se descargan en la carpeta `TEMP/TableauAutoUpdate`.

## Información importante sobre las actualizaciones de versión

Para obtener información sobre las nuevas funcionalidades agregadas en las actualizaciones de versiones recientes, consulte el [Navegador de versiones](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/shared/GYP3SDD2Z). Para obtener información sobre la solución de problemas de seguridad, correcciones de errores y otros datos de una versión para todos los productos de Tableau, consulte la página [Problemas conocidos](https://issues.salesforce.com/).

### Cambios en libros de trabajo y fuentes de datos existentes (solo Tableau Desktop)

Cuando efectúa una actualización a una versión nueva de lanzamiento de Tableau Desktop, los marcadores, los libros de trabajo y las fuentes de datos con los que estuviera trabajando (es decir, que se encuentran en el repositorio local de Tableau de su equipo) siguen estando disponibles en la versión nueva. Para obtener información sobre el repositorio de Tableau, consulte [Archivos y carpetas](https://help.tableau.com/current/pro/desktop/es-es/help.htm#environ_filesandfolders.htm) en la Ayuda de Tableau. Los libros de trabajo recientes, la lista de conexiones recientes y las personalizaciones que su organización haya realizado en el panel de detección se importan automáticamente al iniciar la nueva versión de Tableau Desktop.

Después de que abra y guarde un libro de trabajo o una fuente de datos con la versión actualizada de Tableau Desktop, dejará de poder abrirlos con versiones anteriores. Para abrir el libro de trabajo, habría que cambiarlo a una versión anterior.

**Nota:** Si ha participado en el programa Tableau Software Beta, también tendrá una versión beta del repositorio de Tableau. El repositorio beta se conservará tras la instalación de la nueva versión principal, pero Tableau Desktop ya no lo usará. Para poder acceder a sus libros de trabajo beta en la versión nueva, copie los libros de trabajo del repositorio beta al repositorio nuevo.

### Cambios en las fuentes de datos de muestra y los libros de trabajo del acelerador

Con cada actualización de versión, las nuevas fuentes de datos y libros de trabajo de acelerador sustituyen a los antiguos, a menos que haya modificado y guardado alguno de esos aceleradores o fuentes de datos de muestra en una ubicación alternativa. (Antes de la versión 2022.2, estos aceleradores se denominaban libros de trabajo de muestra). Las fuentes de datos y libros de trabajo modificados se conservan y los nuevos libros de trabajo y fuentes de datos de muestra no se instalan. Este proceso se realiza caso por caso. Por ejemplo, si ha modificado la fuente de datos Muestra - Supertienda, pero no lo ha hecho con ninguno de los demás aceleradores o fuentes de datos de muestra, el instalador sustituirá todos los demás aceleradores o fuentes de datos de muestra, pero no la fuente de datos Muestra - Supertienda.

### Instalar una actualización de versión en el mismo equipo

Normalmente se suele actualizar a la nueva versión en el mismo equipo en el que se ejecutaba la versión anterior. En ese caso, no es necesario que desinstale la versión anterior antes de instalar la nueva.

Puede instalar varias versiones de actualización de lanzamiento de Tableau Desktop y Tableau Prep Builder en el mismo equipo. Actualizar una versión de mantenimiento con una versión más nueva sobrescribirá la versión anterior.

Para determinar si la versión de actualización sobrescribirá su versión actual, puede consultar la numeración de la versión del producto. En los ejemplos siguientes se muestra si una actualización sobrescribirá la versión del producto instalada actualmente.

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td>Versión actual</td><td>Versión de actualización</td><td>¿Sobrescribir?</td></tr><tr><td>2021.3.1</td><td>2021.4.1</td><td>No</td></tr><tr><td>2021.4.1</td><td>2021.4.2</td><td>Sí</td></tr></tbody></table>

Después de usar la versión más reciente durante un tiempo y de haber actualizado todos los libros de trabajo o flujos, le recomendamos que desinstale la versión anterior para evitar confusiones y la acumulación de elementos innecesarios.

### Instalar una actualización de versión en otro equipo

Si va a instalar una actualización de versión de Tableau Desktop o Tableau Prep Builder en un equipo diferente del que usó para instalar una versión anterior, primero debe desactivar la clave de producto de Tableau Desktop o Tableau Prep Builder del equipo original. Luego podrá utilizar esa clave de producto para activar Tableau Desktop en el equipo nuevo. No podrá usar la nueva versión hasta que transfiera la licencia. Si tiene que realizar esta acción, consulte [Mover o desactivar las claves de producto](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_move_or_deactivate.htm).

Si está instalando una actualización de la versión de lanzamiento de Tableau Desktop o Tableau Prep Builder en un entorno con Tableau Cloud o Tableau Server donde se usa Administración de licencias basadas en inicio de sesión, solo necesita iniciar sesión para activar su nueva instalación de Tableau Desktop o Tableau Prep Builder. No es necesario desactivar la versión anterior. Administración de licencias basadas en inicio de sesión reclama la versión anterior automáticamente, si no se utiliza. Para obtener más información, consulte [Administración de licencias basadas en inicio de sesión](https://help.tableau.com/current/server/es-es/license_lblm.htm).

> [!IMPORTANT]
> 
> **Importante**: Tableau Prep Builder está diseñado para funcionar con Tableau Desktop. Se recomienda instalar Tableau Prep Builder en el mismo equipo que Tableau Desktop.

### Actualizaciones de los temas de los libros de trabajo (solo Tableau Desktop)

Si realiza una actualización desde una versión anterior de Tableau y abre un libro de trabajo que usa el tema predeterminado, el libro de trabajo aplicará automáticamente las actualizaciones del tema. Si el libro de trabajo está configurado para usar un tema diferente del predeterminado, conservará ese ajuste. También puede cambiar el tema del libro de trabajo del predeterminado a otro anterior. Consulte [Dar formato en el nivel del libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/help.htm#formatting_workbook.htm) en la Ayuda de Tableau para obtener información detallada.

### Actualizaciones de la geocodificación personalizada (solo Tableau Desktop)

Tras la actualización, es recomendable actualizar la geocodificación personalizada para aprovechar las correcciones aplicadas a los datos de geocodificación en Tableau. Consulte [Combinación de datos y geocodificación personalizada](https://help.tableau.com/current/pro/desktop/es-es/help.htm#maps_customgeocode_datablend.htm) en la Ayuda de Tableau.

## Información importante sobre las actualizaciones de mantenimiento (solo Tableau Desktop)

Puede mantener su copia de Tableau Desktop actualizada con las características, las soluciones de seguridad y las correcciones más recientes gracias a las versiones de mantenimiento. De forma predeterminada, Tableau Desktop está configurado para instalar versiones de mantenimiento automáticamente con una función llamada Actualizaciones automáticas de productos. La primera vez que inicia Tableau Desktop después de que esté disponible una versión de mantenimiento, verá un mensaje en el que se le solicitará si desea descargarla al salir de Tableau Desktop. Puede optar por posponer u omitir la actualización. (La función Actualizaciones del producto no instalará automáticamente una actualización principal).

También puede buscar actualizaciones de productos en cualquier momento seleccionando Buscar actualizaciones de productos en el menú Ayuda. Si hay una versión de mantenimiento nueva, Tableau le permite descargar e instalar la versión más reciente.

**Nota:** las opciones Actualizaciones automáticas de productos y Buscar actualizaciones de productos no están disponibles si el administrador ha desactivado esta funcionalidad

### Cambios en libros de trabajo y fuentes de datos existentes (solo Tableau Desktop)

En una versión de mantenimiento no se efectúan cambios en los libros de trabajo, en las fuentes de datos ni en otros archivos del repositorio de Tableau; además, todos los elementos de Tableau Desktop deberían tener el mismo aspecto que antes. La única excepción es que, a veces, Tableau hace que los nuevos conectores de fuentes de datos estén disponibles en una versión de mantenimiento.

Para obtener información sobre las soluciones de seguridad, las correcciones de errores y otros cambios de cualquier versión de mantenimiento, consulte la página de [notas de versiones](http://www.tableau.com/es-es/support/releases). Otro recurso es la [Directiva de suscripción y mantenimiento](http://mkt.tableau.com/files/Tableau-Maintenance-Policy.pdf), que proporciona información básica sobre el mantenimiento del producto.

### Qué sucede si las versiones de mantenimiento no se instalan automáticamente (solo Tableau Desktop)

Si las actualizaciones de mantenimiento no se instalan en su equipo, es posible que su copia de Tableau no esté configurada para realizar actualizaciones automáticamente o que haya un problema con las actualizaciones. Para obtener más información, consulte la sección [Solucionar problemas con actualizaciones de mantenimiento (solo Tableau Desktop)](https://help.tableau.com/current/desktopdeploy/es-es/desktop_deploy_troubleshoot.htm#Maintenance_updates) en el artículo sobre solución de problemas de esta guía.

Puede activar o desactivar actualizaciones del producto desde Tableau Desktop:

- Seleccione Ayuda > Configuración y rendimiento > Habilitar actualizaciones automáticas de productos.

Esta opción solo está disponible si se ha habilitado Actualizaciones del producto durante la instalación del producto. Si la función se deshabilitó durante la instalación, este elemento de menú también estará deshabilitada.