---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c93a8d0805f3dd2d2c08e7fc97a2ac26534a0854990c393185d137e71da9dd0
title: Configurar proyectos, grupos, conjuntos de grupo y permisos para el autoservicio administrado
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/projects_data_gov.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/projects_data_gov.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 213b931a414f07c29650cd27991951dce5621ab1d75dbd20934e3a0c79c27048
description: Set up permissions to limit the users and groups that can publish to specific projects.
---
[Saltar al contenido principal](#main-content)

# Configurar proyectos, grupos, conjuntos de grupo y permisos para el autoservicio administrado

Publicar en Tableau Cloud y Tableau Server es fácil. Para algunas organizaciones, puede ser _demasiado_ fácil. Es valioso crear un marco controlado antes de permitir que los creadores publiquen su propio contenido.

Para mantener las cosas ordenadas y asegurarse de que las personas puedan encontrar el contenido correcto y acceder a él, puede ser útil configurar su sitio para el autoservicio administrado. Esto significa contar con pautas y configuraciones para garantizar que el contenido esté organizado, detectable y seguro sin cuellos de botella en el proceso de publicación.

Este artículo presenta una ruta posible para que usted, como administrador del sitio, configure su sitio para el autoservicio administrado:

1. Identifique los tipos de grupos y proyectos que necesitará
2. Crear grupos y conjuntos de grupos
3. Elimine los permisos que causarán ambigüedades y establezca patrones de permisos predeterminados
4. Crear proyectos
5. Bloquear los permisos de proyecto

**Nota:** La información que se describe aquí se ha adaptado y simplificado de las prácticas de expertos de Tableau que han compartido sus experiencias.

## Planificar su estrategia

Los permisos en Tableau consisten en reglas que se aplican al contenido (proyectos, libros de trabajo, etc.) para un grupo o usuario. Estas reglas de permisos se construyen permitiendo o denegando capacidades específicas.

![La interfaz de reglas de permisos que muestra varias capacidades permitidas y denegadas](/tableau/current/es-es/server-linux/es-es/Img/perms_permissionrules.png)

Tener un plan integral para sus proyectos, grupos y reglas de permisos es útil ya sea que esté comenzando de nuevo o realizando cambios. Los detalles dependen de usted, pero hay dos prácticas importantes que recomendamos para todos los entornos:

- Administre permisos en proyectos, no piezas individuales de contenido.
- Asigne permisos para grupos, no para usuarios individuales.

Establecer permisos a nivel de un usuario específico y en recursos de contenido concretos se vuelve inmanejable muy rápidamente.

### Usar un modelo de permisos cerrado

Los modelos generales para establecer permisos son _abiertos_ o _cerrados_. En un modelo abierto, los usuarios obtienen un nivel de acceso elevado y se deniegan funcionalidades de forma explícita. En un modelo cerrado, los usuarios solo obtienen el acceso imprescindible para llevar a cabo su trabajo. Este es el modelo que defienden los profesionales de la seguridad. Los ejemplos de este tema siguen un modelo cerrado.

Para obtener más información sobre cómo se evalúan los permisos de Tableau, consulte [Permisos vigentes](https://help.tableau.com/current/server/es-es/permission_effective.htm).

## Identificar los tipos de proyectos y grupos que necesitará

Diseñar una estructura para acomodar contenido (en proyectos) y categorías de usuarios (como grupos) o categorías de grupos (en conjuntos de grupo) puede ser la parte más complicada de configurar un sitio, pero hace que la administración continua sea mucho más fácil.

**Proyectos**: los proyectos funcionan como una unidad para administrar permisos y como un marco organizativo y de navegación. Trate de crear una estructura de proyecto que equilibre la forma en que las personas esperan encontrar contenido y permita la concesión de permisos lógicos.

**Grupos o conjuntos de grupos**: antes de crear grupos, puede ser útil encontrar temas comunes en la forma en que las personas interactúan con el contenido. Intente identificar patrones que pueda usar para crear grupos o conjuntos de grupo y evite permisos únicos para usuarios individuales.

Ejemplo 1: Proyecto y estructura de grupo

Por ejemplo, imaginemos un entorno donde hay contenido de toda la empresa al que todos deberían poder acceder, así como algún contenido de recursos humanos que debe restringirse.

Los proyectos incluyen:

- **Conferencia de Acme Corp.** Esto incluirá fuentes de datos y libros de trabajo para la venta de entradas, dashboards para la estrategia de contenido y planes de proyectos para la conferencia de la empresa.
- **Éxito de los empleados**. Esto incluirá fuentes de datos anónimas y libros de trabajo para la encuesta interna de empleados.
- **Recursos Humanos**. Esto incluirá fuentes de datos de Recursos Humanos y libros de trabajo que solo deberían estar disponibles para los miembros del equipo de recursos humanos.

Luego, los grupos deben coincidir con lo que las personas deben hacer:

- **Creadores de contenido principales**. Este grupo es para usuarios que pueden publicar en proyectos de alto nivel y tienen amplio acceso a fuentes de datos, pero que no necesitan poder mover o administrar contenido.
- **Creadores de contenido de Recursos Humanos.** Este grupo es para usuarios que tienen acceso a fuentes de datos de Recursos Humanos y pueden publicar en el proyecto de Recursos Humanos.
- **Usuarios corporativos.** Este grupo es para usuarios que deberían poder acceder al contenido creado por Creadores de contenido principales, pero que ni siquiera deberían saber que existe el contenido de Recursos Humanos.
- **Usuarios de RR. HH.** Este grupo es para usuarios que deberían poder acceder al contenido del proyecto de Recursos Humanos pero que no tienen derechos para crear o publicar contenido.
- **Líderes de proyectos principales.** Este grupo es para usuarios a los que se les debe otorgar el estado de líder de proyecto en los proyectos que no son de Recursos Humanos.

Ejemplo 2: estructura de grupo y conjunto de grupos

A partir de la versión de Tableau Server 2024.2, puede utilizar conjuntos de grupos para controlar aún más las capacidades otorgadas (o denegadas) a los usuarios habilitando permisos en el nivel de conjunto de grupos. Cuando los permisos se establecen en el nivel de conjunto de grupos, los usuarios deben pertenecer a todos los grupos de los conjuntos de grupos que se van a evaluar.

**Nota:** Las reglas de permisos establecidas por grupos se evalúan después de las reglas de usuarios y grupos.

Por ejemplo, suponga que ha creado los grupos para que coincidan con lo que las personas necesitan en el Ejemplo 1 anterior. Puede crear el siguiente conjunto de grupos para bloquear aún más el acceso a Recursos Humanos:

- **Líderes de RR. HH.** Este grupo está formado por creadores de contenido de recursos humanos y líderes de proyectos principales. Solo si los usuarios de este conjunto de grupos pertenecen a ambos grupos se les otorga el estatus de líder de proyecto, la capacidad de acceder a fuentes de datos confidenciales de recursos humanos y publicar en el proyecto de recursos humanos.

### Considerar los roles en el sitio

Recuerde que los permisos están vinculados al contenido, no a los grupos ni a los usuarios. Esto significa que no puede otorgar a un grupo **permisos** de exploración en un vacío. Más bien, el grupo puede recibir **permisos** de exploración para un proyecto y su contenido. Sin embargo, los roles en el sitio se otorgan a usuarios específicos y pueden definir o limitar los permisos que pueden tener. Para obtener más información sobre cómo se vinculan las licencias, los roles en el sitio y los permisos, consulte [Permisos, roles en el sitio y licencias](https://help.tableau.com/current/server/es-es/permission_license_siterole.htm).

## Crear los grupos y conjuntos de grupos

Si bien puede ser tentador crear grupos y proyectos tan pronto como identifique lo que necesita, es importante hacer las cosas en un orden determinado.

**Proyectos**: los proyectos no deben crearse hasta después de que el proyecto predeterminado se haya configurado correctamente (consulte la siguiente sección). Esto se debe a que los proyectos de nivel superior utilizan el proyecto predeterminado como plantilla para sus reglas de permisos.

**Grupos**: los grupos deben crearse antes de que puedan usarse para crear reglas de permisos. No es necesario agregar usuarios a los grupos todavía, pero pueden hacerlo. Para obtener más información sobre cómo crear grupos y agregarles usuarios, consulte [Grupos](https://help.tableau.com/current/server-linux/es-es/groups.htm) y [Añadir usuarios a un grupo](https://help.tableau.com/current/server-linux/es-es/users_add_group.htm).

**Conjuntos de grupos**: los grupos deben crearse antes de que puedan usarse para crear reglas de permisos. No es necesario agregar usuarios a los grupos todavía, pero pueden hacerlo. Para obtener más información, consulte [Trabajar con conjuntos de grupos](https://help.tableau.com/current/server-linux/es-es/group_sets.htm).

> [!TIP]
> 
> **Consejo**: Crear varios grupos y proyectos y establecer permisos manualmente puede ser un proceso pesado. Para automatizar estos procesos, así como para poder repetirlos en actualizaciones futuras, puede llevar a cabo estas tareas mediante comandos de la [API de REST](https://help.tableau.com/current/api/rest_api/en-us/help.htm#REST/rest_api.htm). Puede usar comandos [tabcmd](https://help.tableau.com/current/server-linux/es-es/tabcmd.htm) para tareas como añadir o eliminar un único proyecto o grupo y añadir usuarios, pero no para establecer permisos.

### Membresía en múltiples grupos

Es posible incluir a los usuarios en los grupos Creadores de contenido de Recursos Humanos y Usuarios de Recursos Humanos en el grupo Usuarios corporativos. Esto facilitaría la asignación de permisos a los usuarios de contenido principal frente a los usuarios comerciales para la mayoría del contenido. Sin embargo, en ese escenario, al grupo de Usuarios corporativos no se le podría negar ninguna capacidad en la carpeta de Recursos Humanos sin negar también a los usuarios de Recursos Humanos. En su lugar, el grupo de Usuarios corporativos tendría que dejarse sin especificar, y los grupos específicos de Creadores de contenido de Recursos Humanos y Usuarios de Recursos Humanos tendrían sus capacidades correspondientes.

Esto se debe a que los permisos de Tableau son restrictivos. Si al grupo de Usuarios corporativos se le negaron ciertas capacidades, la denegación anularía los permisos de otra regla de permiso para los usuarios de ambos grupos.

#### Impacto de los conjuntos de grupos

Si los permisos asignados están habilitados en el nivel de conjunto de grupos, los permisos para cada grupo en el conjunto de grupos no se deben especificar ni denegar para permitir la capacidad.

![Diagrama de flujo de permisos a nivel de grupo.](/tableau/current/es-es/server-linux/es-es/Img/perms_evalflow_basic.png "diagrama de flujo que muestra el flujo de evaluación para permisos efectivos")

Al decidir cómo se debe asignar la pertenencia a un grupo, es importante comprender cómo se evalúan las reglas de permisos. Para obtener más información consulte [Permisos vigentes](https://help.tableau.com/current/server/es-es/permission_effective.htm).

## Elimine los permisos que causarán ambigüedades y establezca patrones de permisos predeterminados

Cada sitio tiene un grupo Todos los usuarios y un proyecto Predeterminado.

**Grupo Todos los usuarios**: Los usuarios que se añaden al sitio se convierten automáticamente en miembros del grupo Todos los usuarios. Para evitar confusiones con las reglas de permisos establecidas en varios grupos, es mejor eliminar los permisos del grupo Todos los usuarios.

**Proyecto predeterminado**: El proyecto Predeterminado sirve como plantilla para los nuevos proyectos del sitio. Todos los nuevos proyectos de nivel superior tomarán sus reglas de permisos del proyecto predeterminado. Establecer patrones de permisos de referencia en el proyecto predeterminado significa que tendrá un punto de partida predecible para nuevos proyectos. (Tenga en cuenta que los proyectos anidados heredan las reglas de permisos de su proyecto principal, no del proyecto predeterminado. )

Eliminar la regla de permiso para el grupo Todos los usuarios en el proyecto predeterminado

1. Seleccione Explorar para ver los proyectos de nivel superior en el sitio.
2. En el menú Acciones (…) del proyecto Predeterminado, seleccione Permisos.
3. Junto al nombre de grupo Todos los usuarios, seleccione **...** y elija Eliminar regla...

Esto le permite establecer reglas de permisos para los grupos sobre los que tiene control total sin ningún conflicto de permisos asignados a Todos los usuarios. Para obtener más información sobre cómo se evalúan varias reglas para determinar los permisos efectivos, consulte [Permisos vigentes](https://help.tableau.com/current/server/es-es/permission_effective.htm).

### Crear reglas de permisos

Ahora puede configurar los patrones de permisos básicos para el proyecto predeterminado que heredarán todos los proyectos nuevos de nivel superior. Puede optar por mantener vacías las reglas de permisos del proyecto predeterminado y crear permisos para cada nuevo proyecto de nivel superior individualmente. Sin embargo, si hay reglas de permisos que deberían aplicarse a la mayoría de los proyectos, puede ser útil establecerlas en el proyecto Predeterminado.

Recuerde que el cuadro de diálogo de permisos de un proyecto contiene pestañas para cada tipo de contenido. **Debe establecer permisos para cada tipo de contenido a nivel de proyecto** o se negará a los usuarios el acceso a ese tipo de contenido. (Una capacidad solo se concede a un usuario si se le permite expresamente. Dejar una capacidad como Sin especificar hará que se deniege. Para obtener más información consulte [Permisos vigentes](https://help.tableau.com/current/server/es-es/permission_effective.htm)).

Sugerencia: Cada vez que cree una regla de permisos a nivel de proyecto, asegúrese de revisar todas las pestañas de tipo de contenido.

Crear reglas de permisos como desee:

1. Haga clic en \+ Añadir regla de grupo/usuario y empiece a escribir para buscar un nombre de grupo.
2. En cada pestaña, seleccione una plantilla del cuadro desplegable o haga clic en las capacidades para crear una regla personalizada.
3. Cuando haya terminado, haga clic en Guardar.

Para obtener información relacionada con la configuración de permisos, consulte [Establecer permisos](https://help.tableau.com/current/server/es-es/permissions.htm#set-permissions).

Ejemplo: permisos a nivel de proyecto para cada tipo de contenido

Para nuestro ejemplo, la mayoría de los proyectos deberían estar disponibles para la mayoría de las personas. Para el proyecto predeterminado, usaremos las [plantillas de reglas de permisos](https://help.tableau.com/current/server/es-es/permissions_capabilities.htm#capabilities) para otorgar a los creadores de contenido principales los derechos de publicación y a todos los demás la capacidad de interactuar con los libros de trabajo y no mucho más.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Grupo</td><td style="font-weight: bold;">Proyectos</td><td style="font-weight: bold;">Libros de trabajo</td><td style="font-weight: bold;">Fuentes de datos</td><td style="font-weight: bold;">(Otro contenido)</td></tr><tr><td style="font-weight: bold;">Creadores de contenido principales</td><td style="text-align: center;">Publicación</td><td style="text-align: center;">Publicación</td><td style="text-align: center;">Publicación</td><td style="text-align: center;">Vista</td></tr><tr><td style="font-weight: bold;">Creadores de contenido de Recursos Humanos</td><td style="text-align: center;">Vista</td><td style="text-align: center;">Explorar</td><td style="text-align: center;">Vista</td><td style="text-align: center;">Ninguno</td></tr><tr><td style="font-weight: bold;">Usuarios corporativos</td><td style="text-align: center;">Vista</td><td style="text-align: center;">Explorar</td><td style="text-align: center;">Vista</td><td style="text-align: center;">Ninguno</td></tr><tr><td style="font-weight: bold;">Usuarios de RR.&nbsp;HH.</td><td style="text-align: center;">Vista</td><td style="text-align: center;">Explorar</td><td style="text-align: center;">Vista</td><td style="text-align: center;">Ninguno</td></tr><tr><td style="font-weight: bold;">Líderes de proyectos principales</td><td style="text-align: center;"><a href="https://help.tableau.com/current/server/es-es/permissions_projects.htm#set-a-project-leader">Establecer como líder de proyecto</a></td><td style="text-align: center;">n/d</td><td style="text-align: center;">n/d</td><td style="text-align: center;">n/d</td></tr></tbody></table>

Este patrón sigue un modelo cerrado y limita los permisos al uso básico para la mayoría del contenido para la mayoría de los usuarios. A medida que se crean nuevos proyectos de nivel superior, estas reglas son las que se heredarán de forma predeterminada, pero las reglas de permisos se pueden modificar por proyecto según sea necesario. Recuerde que al proyecto de **Recursos Humanos** se le deben quitar estos permisos y establecer su propio patrón.

## Crear proyectos y ajustar los permisos

Una vez que el proyecto Predeterminado esté establecido con las plantillas de permisos personalizadas, puede crear el resto de sus proyectos. Puede ajustar los permisos predeterminados de cada proyecto según corresponda.

Para crear un proyecto

1. Seleccione Explorar para ver los proyectos de nivel superior en el sitio.
2. En el menú desplegable Nuevo, seleccione Proyecto.
3. Asigne un nombre al proyecto y, si lo desea, incluya una descripción.

Puede ser útil establecer una convención de nomenclatura. Por ejemplo, la estructura básica podría ser <PrefijoDepartamento><Equipo> - <UsoContenido> (como Ops - Producción).

La descripción aparece cuando se desplaza sobre la miniatura de un proyecto y en la página de detalles del proyecto. Una buena descripción puede ayudar a los usuarios a saber que están en el lugar correcto.

1. [Ajuste los permisos](https://help.tableau.com/current/server/es-es/permissions.htm#set-permissions) según sea necesario.
    1. Abra el nuevo proyecto.
    2. En el menú Acciones (...), seleccione Permisos.
    3. Modifique las reglas de permisos que desee. _Recuerde revisar todas las pestañas de contenido_.

## Bloquear los permisos de contenido

Además de las reglas de permisos, los proyectos tienen una configuración de permisos de contenido. En esta configuración se pueden establecer dos opciones: **Bloqueado** (recomendado) o **Personalizable**.

Bloquear un proyecto es una forma de mantener la coherencia y garantizar que todo el contenido del proyecto tenga permisos uniformes (por tipo de contenido). Un proyecto personalizable permite a los usuarios autorizados establecer reglas de permisos individuales en piezas de contenido. Para obtener más información consulte [Bloquear los permisos de contenido](https://help.tableau.com/current/server/es-es/permissions_projects.htm#lock-content-permissions).

Independientemente de la configuración de permisos de contenido, los permisos siempre se aplican al contenido.

## Posibles estructuras de proyecto

Algunas organizaciones encuentran útil tener proyectos que sirvan para propósitos específicos. Aquí hay algunos proyectos de ejemplo y sus usos previstos. Tenga en cuenta que estas son plantillas de ejemplo y siempre debe probar la configuración en su entorno.

Para obtener información sobre las capacidades que se incluyen con las plantillas de reglas de permisos de cada tipo de contenido, consulte [Capacidades de permisos](https://help.tableau.com/current/server/es-es/permissions_capabilities.htm).

Ejemplos: configuración de permisos para propósitos específicos

#### Libros de trabajo compartidos para la colaboración abierta en el servidor

Cualquier persona del departamento puede publicar en el proyecto de colaboración abierta mientras el contenido esté en desarrollo, mientras que los colegas pueden colaborar mediante la edición web en el servidor. Algunos lo denominan "entorno aislado"; otros, "estadificación", etc. En este proyecto puede permitir la edición web, el guardado, las descargas, etc.

Aquí no solo quiere habilitar la colaboración, sino también permitir que personas que no tengan Tableau Desktop puedan contribuir y proporcionar comentarios.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Grupo</td><td style="font-weight: bold;">Proyectos</td><td style="font-weight: bold;">Libros de trabajo</td><td style="font-weight: bold;">Fuentes de datos</td><td style="font-weight: bold;">(Otro contenido)</td></tr><tr><td style="font-weight: bold;">Auxiliares de datos</td><td>Publicación</td><td>Publicación</td><td>Publicación</td><td><i>Por determinar</i></td></tr><tr><td style="font-weight: bold;">Analistas</td><td>Publicación</td><td>Publicación</td><td>Explorar</td><td><i>Por determinar</i></td></tr><tr><td style="font-weight: bold;">Usuarios corporativos</td><td>Publicación</td><td>Publicación</td><td>Explorar</td><td><i>Por determinar</i></td></tr></tbody></table>

Recuerde que [el rol en el sitio de un usuario puede impedir](https://help.tableau.com/current/online/es-es/permission_license_siterole.htm) algunas capacidades en la plantilla de publicación (como Sobrescribir), incluso si se les permite esa capacidad.

**Nota**: "_TBD_" indica que estas reglas de permisos no se determinan fácilmente por el escenario y se pueden configurar, sin embargo, tienen sentido para un entorno determinado.

#### Informes compartidos que no se pueden editar

Se podría tratar de un proyecto en el que los usuarios que crean libros de trabajo y fuentes de datos (analistas y auxiliares de datos) pudieran publicar en el caso de que quisieran que los usuarios corporativos pudieran ver el contenido, con la seguridad de que su trabajo no se pueda modificar ni "tomar prestado".

En este tipo de proyecto denegaría todas las funcionalidades que permitan la edición o la obtención de datos del servidor para su reutilización. Permitiría el uso de capacidades de visualización.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Grupo</td><td style="font-weight: bold;">Proyectos</td><td style="font-weight: bold;">Libros de trabajo</td><td style="font-weight: bold;">Fuentes de datos</td><td style="font-weight: bold;">(Otro contenido)</td></tr><tr><td style="font-weight: bold;">Auxiliares de datos</td><td>Publicación</td><td><i>Por determinar</i></td><td>Publicación</td><td><i>Por determinar</i></td></tr><tr><td style="font-weight: bold;">Analistas</td><td>Publicación</td><td>Publicación</td><td>Vista</td><td><i>Por determinar</i></td></tr><tr><td style="font-weight: bold;">Usuarios corporativos</td><td>Vista</td><td>Vista</td><td>Ninguno</td><td>Ninguno</td></tr></tbody></table>

#### Fuentes de datos revisadas para que los analistas se conecten a ellas

Aquí es donde los auxiliares de datos publicarían las fuentes de datos que cumplan todos sus requisitos de datos y se convertirían en fuente de información para su organización. Los líderes de proyecto de este proyecto pueden certificar estas fuentes de datos, de modo que en los resultados de búsqueda aparezcan con mejor clasificación y se incluyan en las fuentes de datos recomendadas.

Permitiría que los analistas autorizados conectaran sus libros de trabajo a las fuentes de datos de este proyecto, pero no que las descargaran o editaran. Denegaría la capacidad Ver al grupo Usuarios corporativos, por lo que estos usuarios ni siquiera verían este proyecto.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Grupo</td><td style="font-weight: bold;">Proyectos</td><td style="font-weight: bold;">Libros de trabajo</td><td style="font-weight: bold;">Fuentes de datos</td><td style="font-weight: bold;">(Otro contenido)</td></tr><tr><td style="font-weight: bold;">Auxiliares de datos</td><td>Publicación</td><td><i>Por determinar</i></td><td>Publicación</td><td><i>Por determinar</i></td></tr><tr><td style="font-weight: bold;">Analistas</td><td>Vista</td><td>Ninguno</td><td>Vista</td><td>Ninguno</td></tr><tr><td style="font-weight: bold;">Usuarios corporativos</td><td>Ninguno</td><td>Ninguno</td><td>Ninguno</td><td>Ninguno</td></tr></tbody></table>

#### Contenido inactivo

Otra posibilidad pasa por separar los libros de trabajo y las fuentes de datos que las vistas administrativas del sitio muestran como no usados durante un período determinado. Podría conceder un límite de tiempo a los propietarios del contenido antes de que el contenido se elimine del servidor.

Optar por esta opción o eliminar el contenido directamente de los proyectos de trabajo es una decisión de su organización. En un entorno activo, que no le preocupe eliminar a propósito contenido que no se utiliza.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Grupo</td><td style="font-weight: bold;">Proyectos</td><td style="font-weight: bold;">Libros de trabajo</td><td style="font-weight: bold;">Fuentes de datos</td><td style="font-weight: bold;">(Otro contenido)</td></tr><tr><td style="font-weight: bold;">Auxiliares de datos</td><td>Ninguno</td><td>Ninguno</td><td>Ninguno</td><td>Ninguno</td></tr><tr><td style="font-weight: bold;">Analistas</td><td>Vista</td><td>Vista</td><td><i>Por determinar</i></td><td><i>Por determinar</i></td></tr><tr><td style="font-weight: bold;">Usuarios corporativos</td><td>Ninguno</td><td>Ninguno</td><td>Ninguno</td><td>Ninguno</td></tr></tbody></table>

#### Fuente para las plantillas de libros de trabajo

Es un proyecto en el que los usuarios pueden efectuar descargas, pero no pueden publicar ni guardar en él. En este proyecto, los líderes de proyecto o publicadores autorizados proporcionan plantillas de libros de trabajo. Las plantillas que tienen las fuentes, los colores, las imágenes e incluso las conexiones de datos incorporados que ha aprobado su organización pueden ahorrar mucho tiempo a los autores. Además, permiten que los informes tengan un aspecto coherente.

<table class="table--plain" style="width: 100%;"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Grupo</td><td style="font-weight: bold;">Proyectos</td><td style="font-weight: bold;">Libros de trabajo</td><td style="font-weight: bold;">Fuentes de datos</td><td style="font-weight: bold;">(Otro contenido)</td></tr><tr><td style="font-weight: bold;">Autor autorizado</td><td>Publicación</td><td>Publicación</td><td>Publicación</td><td><i>Por determinar</i></td></tr><tr><td style="font-weight: bold;">Auxiliares de datos</td><td>Ninguno</td><td>Ninguno</td><td>Ninguno</td><td>Ninguno</td></tr><tr><td style="font-weight: bold;">Analistas</td><td>Vista</td><td><p><i>Plantilla</i>: Explorar</p><p>+&nbsp;</p><p><i>Capacidad</i>: Descargar libro de trabajo/guardar una copia</p></td><td>Vista</td><td>Ninguno</td></tr><tr><td style="font-weight: bold;">Usuarios corporativos</td><td>Ninguno</td><td>Ninguno</td><td>Ninguno</td><td>Ninguno</td></tr></tbody></table>

## Pasos siguientes

Además de los proyectos, los grupos y los permisos, hay otros temas relacionados con la administración de datos que comprenden lo siguiente:

**Formación de usuarios** 

Ayude a _todos_ sus usuarios de Tableau a ser buenos auxiliares de datos. La mayoría de las organizaciones de Tableau de éxito crean grupos de usuarios de Tableau, tienen sesiones periódicas de capacitación, etc.

Para ver un enfoque común para orientar a los usuarios al sitio, consulte [Portales personalizados basados en dashboard](https://help.tableau.com/current/server-linux/es-es/portal_dashboard.htm).

Consulte los siguientes temas para ver consejos de publicación y certificación de datos:

- [Utilizar certificación para permitir a los usuarios encontrar datos de confianza](https://help.tableau.com/current/server-linux/es-es/datasource_certified.htm)
- [Preparar la publicación de un libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/publish_workbooks_prepare.htm "Recibir consejos para la publicación de libros de trabajo") (enlaces a la ayuda de Tableau)
- [Prácticas recomendadas de las fuentes de datos publicadas](https://help.tableau.com/current/pro/desktop/es-es/publish_datasources_about.htm) (enlaces a la ayuda de Tableau)

**Optimizar la actividad de actualización de extractos y de suscripción**

Si utiliza Tableau Server, cree directivas para los programas de actualización de extractos y de suscripción para que no acaparen los recursos del sitio. Las presentaciones de cliente de TC a cargo de Wells Fargo y Sprint tratan este asunto al detalle. Consulte también los temas de [Ajuste del rendimiento](https://help.tableau.com/current/server/es-es/perf_tuning.htm).

Si utiliza Tableau Cloud, consulte los siguientes temas para familiarizarse con los modos disponibles para actualizar extracciones:

- [Mantener los datos actualizados](https://help.tableau.com/current/online/es-es/to_keep_data_fresh.htm)
- [Usar Tableau Bridge para expandir las opciones de actualización de datos](https://help.tableau.com/current/online/es-es/to_sync_local_data.htm)

**Supervisión**

Utilice las vistas administrativas para vigilar el rendimiento del sitio y el uso del contenido.

[Vistas administrativas](https://help.tableau.com/current/server/es-es/adminview.htm)