---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb5a4227ea099774b8d0bdf6f421832421a76d47e539191ca68a191d0982df24
title: Agregar, renombrar, eliminar o activar sitios
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/cloud_manager_sites.md
canonical_url: https://help.tableau.com/current/online/es-es/cloud_manager_sites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ca4cc81ef70c1f7950c6645fa72d6ec4c401d87808296fc07000ff2159e0e94
description: Add, rename, delete, and activate Tableau Cloud sites in Tableau Cloud Manager.
---
[Saltar al contenido principal](#main-content)

# Agregar, renombrar, eliminar o activar sitios

En Tableau Cloud Manager (TCM), los sitios que administra corresponden a los sitios de Tableau Cloud dentro de su organización. De forma predeterminada, un inquilino contiene hasta 3 sitios, pero esta capacidad aumenta con diferentes tipos de licencia: hasta 10 sitios con una licencia [Enterprise](https://help.tableau.com/current/online/es-es/to_tab_enterprise_features.htm) y un máximo de 50 con una licencia de [Tableau+](https://help.tableau.com/current/online/es-es/to_tab_plus_features.htm).

**Nota:** Los clientes del programa piloto de sitios múltiples no son elegibles para administrar varios sitios mediante Tableau Cloud Manager. Para obtener más información sobre la disponibilidad de funcionalidades, póngase en contacto con su representante de cuenta de Tableau.

La página Sitios contiene datos para cada sitio en su inquilino, incluida la ubicación del sitio, el recuento de usuarios y el uso de almacenamiento. TCM le permite administrar sitios y usuarios, pero no se extiende a la gestión del contenido y la configuración del sitio. Estas capacidades están reservadas para usuarios con rol de administrador del sitio, que tienen el acceso y los permisos necesarios a nivel del sitio.

Este tema le guía por los pasos para agregar nuevos sitios y modificar los existentes en TCM.

## Añadir sitios

Como administrador de la nube, puede ampliar las capacidades de su organización dentro de Tableau Cloud agregando nuevos sitios. Tableau recomienda crear sitios cuando debe administrar un conjunto único de usuarios y su contenido por separado de los demás. Considere la posibilidad de crear un sitio para los siguientes escenarios:

- **Separación del entorno:** diferenciar entre entornos de desarrollo, pruebas y producción.
- **Aislamiento del proyecto:** para proyectos que requieren confidencialidad o son independientes de proyectos existentes.
- **Requisitos regionales:** al expandirse a nuevas regiones o para cumplir con leyes específicas de privacidad y residencia de datos.

Para agregar un sitio, siga estos pasos:

1. Inicie sesión en Tableau Cloud Manager como administrador de nube.
2. En la página Sitios, haga clic en Nuevo sitio.
3. Complete los campos en el cuadro de diálogo Nuevo sitio:
    
    ![](/tableau/current/es-es/online/es-es/Img/tcm_sites_new.png)
    
    1. **Nombre del sitio:** un nombre para el sitio de Tableau Cloud. El nombre del sitio puede ser el nombre de su organización o de un equipo específico, como Ventas o Marketing. Proporcionar un nombre descriptivo permite a los usuarios comprender rápidamente el propósito previsto del sitio.
        
        - Debe ser único en Tableau Cloud Manager (TCM) y en el pod de Tableau Cloud que aloja al inquilino.
        - Solo puede contener letras Unicode, números y los caracteres `!@$%*.?-_,'()&/:#`.
        - No debe superar los 80 caracteres.
    2. **URI del sitio:** el identificador uniforme de recursos (URI) que los usuarios especifican para iniciar sesión en el sitio.
        
        - Debe ser único en todos los pods de Tableau Cloud.
        - Solo puede contener letras (`A-Z`, `a-z`), números (`0-9`), guiones (`-`) o guiones bajos (`_`).
        - Debe comenzar y terminar con una letra o un número.
    3. **Ubicación del sitio:** la región o pod donde está alojado el sitio de Tableau Cloud. Le sugerimos seleccionar la ubicación más cercana a su base de usuarios.
    4. **Administrador inicial del sitio:** dirección de correo electrónico del administrador inicial del sitio. Para acceder a análisis y configuraciones del sitio, agréguese como administrador inicial del sitio. Se pueden agregar otros administradores del sitio más adelante.
4. Revise los valores y haga clic en Crear.

El administrador inicial del sitio recibe un correo electrónico con los pasos para iniciar sesión en el sitio. Para obtener más información, consulte [Iniciar sesión en Tableau Cloud](https://help.tableau.com/current/online/es-es/to_signin.htm).

### Modificar la autenticación del sitio

La autenticación del sitio solo la pueden configurar los administradores del sitio, directamente en el nivel del sitio. Si es administrador de la nube, también debe tener privilegios de administrador del sitio para cambiar la configuración de autenticación. Para obtener más información, consulte [Configurar la autenticación para sitios de Tableau Cloud](https://help.tableau.com/current/online/es-es/cloud_manager_auth.htm#configure-site-auth).

### No se pudo añadir el nuevo sitio

Al añadir un sitio al inquilino, aparece el siguiente error:

_“No se pudo crear el sitio porque no hay capacidad disponible. Edite los límites predeterminados del sitio o personalice los límites de la nube y vuelva a intentarlo”._

Este problema puede producirse cuando no hay suficiente capacidad mínima disponible para crear el nuevo sitio. Cada sitio en el inquilino requiere una asignación mínima de capacidad para ejecutarse. Para resolver este problema, revise la tabla para conocer los límites de capacidad mínima (que son definidos por Tableau) y haga que haya más capacidad disponible para el nuevo sitio.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Tipo de capacidad</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Límite mínimo de capacidad</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrencia de extracción</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de extracción</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrencia de suscripciones</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">1</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de publicación&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">5</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Concurrencia de flujos</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">API de VizQL&nbsp;Data Service</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">0</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Visualizaciones (si tiene licencia con un modelo basado en capacidad)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">10</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Resúmenes de Pulse (si tiene licencia con un modelo basado en capacidad)</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">0</td></tr></tbody></table>

Para que haya más capacidad disponible, considere la posibilidad de trasladar la capacidad de otros sitios para que haya más capacidad no asignada disponible.

1. Inicie sesión en [Tableau Cloud Manager](https://cloudmanager.tableau.com/) como administrador de nube.
2. Desde el panel izquierdo, navegue hasta la página Capacidades.
3. En la página Capacidades, haga clic en el botón Personalizar límites del sitio.
4. Identifique el sitio y los tipos de capacidad que tienen capacidad que puede poner a disposición.
5. Introduzca un valor o seleccione el botón de flecha hacia abajo situado junto al tipo de capacidad para reducir el límite de capacidad.
6. Cuando acabe, haga clic en Guardar.

Una vez que haya conseguido cierta capacidad al personalizar los límites de capacidad, vuelva a agregar el nuevo sitio. Para obtener más información sobre cómo añadir sitios, consulte [Agregar, renombrar, eliminar o activar sitios](#).

## Cambiar el nombre de los sitios

Puede cambiar el nombre de los sitios para reflejar los cambios en la organización. Al cambiar el nombre de un sitio, se actualiza el identificador uniforme de recursos (URI) del sitio, lo que invalida las referencias existentes del sitio.

**Importante:** Cambiar el nombre de un sitio es un proceso disruptivo que afecta al acceso a todo el contenido del sitio. Después del cambio, indique a los administradores del sitio y a los usuarios que actualicen sus marcadores, vistas insertadas y aplicaciones externas con el nuevo URI del sitio.

Cambie el nombre de un sitio de prueba primero para comprender el impacto. Las pruebas verifican que sus enlaces y aplicaciones funcionen, y le da tiempo para preparar a los usuarios antes de cambiar el nombre de los sitios de producción.

Para cambiar el nombre de un sitio, siga estos pasos:

1. Inicie sesión en Tableau Cloud Manager como administrador de nube.
2. En la página Sitios, seleccione el sitio que quiera modificar.
3. Haga clic en el menú Acciones o en los puntos suspensivos (**...**) y seleccione Cambiar nombre.
4. Complete los campos en el cuadro de diálogo Cambiar nombre del sitio:
    
    1. **Nuevo nombre del sitio:** El nuevo nombre para el sitio de Tableau Cloud.
        
        - Debe ser único en Tableau Cloud Manager (TCM) y en el pod de Tableau Cloud que aloja al inquilino.
        - Solo puede contener letras Unicode, números y los caracteres `!@$%*.?-_,'()&/:#`.
        - No debe superar los 80 caracteres.
    2. **Nuevo URI del sitio:** El nuevo URI que los usuarios especifican para iniciar sesión en el sitio. Este URI se actualiza automáticamente para coincidir con el nuevo nombre del sitio, pero puede escribir un valor personalizado.
        
        - Debe ser único en todos los pods de Tableau Cloud.
        - Solo puede contener letras (`A-Z`, `a-z`), números (`0-9`), guiones (`-`) o guiones bajos (`_`).
        - Debe comenzar y terminar con una letra o un número.
5. Revise los valores y haga clic en Cambiar nombre.

## Eliminar sitios

Al eliminar un sitio, se desactiva inmediatamente y se programa su eliminación después de 30 días. Durante este tiempo, los usuarios no pueden acceder al sitio, pero pueden reactivarlo en cualquier momento dentro del período de 30 días. Antes de continuar con la eliminación, asegúrese de que los administradores del sitio hayan notificado a los propietarios del contenido para que realicen una copia de seguridad de todos los libros de trabajo y fuentes de datos necesarios. La eliminación del sitio es irreversible después del período de 30 días y todo el contenido publicado se eliminará permanentemente.

**Nota:** En caso de que elimine accidentalmente un sitio, espere hasta 24 horas para que se complete la operación antes de intentar reactivar el sitio.

Para eliminar un sitio, siga estos pasos:

1. Inicie sesión en Tableau Cloud Manager como administrador de nube.
2. Vaya a la página Sitios y seleccione la casilla de verificación junto al sitio que quiera eliminar.
3. Haga clic en el menú Acciones o en los puntos suspensivos (**...**) y seleccione Eliminar.
4. En el cuadro de diálogo de confirmación, haga clic en Eliminar. Aparece una notificación que indica que el sitio está programado para su eliminación.

Después de programar la eliminación de un sitio, este refleja el estado "Eliminación pendiente" y se elimina de la página Sitios en Cloud Manager al eliminarse. Para ver los días restantes antes de la eliminación, coloque el cursor sobre el icono de información en la columna Estado.

![](/tableau/current/es-es/online/es-es/Img/tcm_sites_delete_info.png)

## Activar sitios

Los administradores de la nube pueden activar un sitio programado para su eliminación dentro de un período de 30 días para evitar la eliminación permanente y garantizar una disponibilidad continua.

Para activar un sitio, siga estos pasos:

1. Inicie sesión en Tableau Cloud Manager como administrador de nube.
2. Vaya a la página Sitios y seleccione la casilla de verificación junto al sitio que quiera activar.
3. Haga clic en el menú Acciones o en los puntos suspensivos (**...**) y seleccione Activar.
4. En el cuadro de diálogo de confirmación, haga clic en Activar.

Una vez activado un sitio, refleja un estado "Activo" y los usuarios podrán acceder a él nuevamente. La activación del sitio conserva todos los libros de trabajo y fuentes de datos existentes sin ningún cambio.

### Activación de usuarios y roles en el sitio

Al activar un sitio, los usuarios recuperan los roles que tenían antes de que se programara la eliminación del sitio. Si no hay suficientes licencias disponibles, como cuando otros sitios consumen licencias durante el estado de suspensión, se agregan usuarios hasta que se agote el recuento de licencias disponibles. Los usuarios restantes no tienen licencia en el sitio.

Para otorgar licencias a los usuarios afectados, ajuste los límites de roles en el sitio en todos los sitios. Para obtener más información, consulte [Administrar los límites del rol en el sitio](https://help.tableau.com/current/online/es-es/cloud_manager_site_role_limit.htm).