---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d91a6afc39f4eb1d43e6bb71073f3543861495c18c58d6ffa66ca0c14eb23ffb
title: "Planes de migración: libros de trabajo"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/cmt-plan_workbooks.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/cmt-plan_workbooks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef2c0281748a0e8d55cd8190e118dc8ee66e4d32c0fc0ef5a250ebdc306b2a68
description: Select and map workbooks for migration in a Content Migration Tool plan.
products:
  - Tableau Advanced Management
---
[Saltar al contenido principal](#main-content)

# Planes de migración: libros de trabajo

Ha iniciado sesión con éxito en sus sitios de origen y destino y en los proyectos seleccionados. El siguiente paso es preparar los libros de trabajo para la migración.

**Nota:** Si sus libros de trabajo o fuentes de datos incluyen extractos, asegúrese de leer y comprender la información de [Migración de libros de trabajo y fuentes de datos con extracciones](https://help.tableau.com/current/server-linux/es-es/cmt-migration_extracts.htm).

## Paso 1: selección de libros de trabajo

Todos los libros de trabajo en el sitio de origen seleccionado, así como los proyectos seleccionados, aparecerán en la pantalla Workbook Selection.

![Ventana de selección de libros de trabajo con la opción de libros de trabajo específicos seleccionada y seis vistas previas de las visualizaciones seleccionadas mostradas.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-select.png)

Si durante este paso realiza cualquier modificación en los libros de trabajo en el sitio de origen, puede hacer clic en Refresh para actualizar el listado de libros de trabajo. Hay varias maneras de seleccionar libros de trabajo.

### Selección de libros de trabajo específicos

Hay tres botones en la sección Specific . Cualquier elección en la sección Básica incluirá inmediatamente el libro de trabajo seleccionado de forma específica en el plan de migración. También puede seleccionar individualmente libros de trabajo específicos haciendo clic en ellos.

#### Seleccionar todo

El botón Seleccionar todo selecciona o anula la selección de todos los libros de trabajo del sitio. Si se agregan libros de trabajo al sitio después de guardar el plan, no se agregarán automáticamente la próxima vez que se utilice el plan.

#### Mostrar:

##### Miniaturas

La vista predeterminada muestra los libros de trabajo como miniaturas para ayudarle a diferenciarlos. En esta vista, si sitúa el cursor sobre la miniatura se muestran vistas previas de las demás hojas de trabajo y dashboards del libro.

##### Lista

Esta vista es más sucinta y también proporciona información adicional, como el nombre del libro de trabajo, el proyecto, la versión de Tableau y la fecha de la última modificación.

Al hacer clic en cualquiera de los encabezados se ordenarán los libros de trabajo de forma correspondiente. Además, al situar el cursor sobre cualquiera de los libros de trabajo, se obtendrá una vista previa flotante de las hojas de trabajo y los dashboards del libro. La vista de lista es especialmente útil si hay una gran cantidad de libros de trabajo en un sitio.

### Selección basada en reglas

Puede utilizar la selección Rule Based para seleccionar libros de trabajo según criterios específicos. Las opciones basadas en reglas crearán criterios de selección de libros de trabajo que se utilizarán cuando se ejecute el plan de migración. Tenga en cuenta que seleccionar "todo" en cualquiera de las opciones Rule Based no es lo mismo que la selección Specific Workbooks. Una selección "todo" basada en reglas siempre incluye todos los libros de trabajo, por lo que cualquier libro de trabajo recién añadido se incluirá en migraciones futuras.

![Interfaz para establecer reglas basadas en etiquetas de proyecto y editor para la migración de libros de trabajo.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-rulebased.png)

El botón de selección Rule Based permite seleccionar libros de trabajo utilizando las siguientes opciones:

#### Workbooks in projects

Este menú permite seleccionar libros de trabajo de proyectos específicos.

#### Workbooks tagged with

Este menú permite seleccionar libros de trabajo por sus categorías.

#### Workbooks published by

Este menú permite seleccionar libros de trabajo por su autor.

En cada opción puede realizar selecciones individuales o múltiples haciendo clic en la casilla de verificación junto a cada entrada. Todos los libros de trabajo seleccionados aparecerán en el cuadro Selection Description.

### Selección de todos los libros de trabajo

La última opción es usar el botón de selección All Workbooks, que selecciona todos los libros de trabajo en todos los proyectos del sitio.

Utilizar el botón de selección All Workbooks no es lo mismo que seleccionar todos los libros de trabajo con el método Specific Workbook, ya que el primer sistema tomará todos los libros de trabajo en el sitio de origen cada vez que utilice el plan de migración en el futuro.

![Opciones de selección de libros de trabajo con todos los libros de trabajo en todos los proyectos seleccionados.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-select-all.png)

Cuando esté satisfecho con la selección de libros de trabajo, haga clic en Next.

## Paso 2: asignación de libros de trabajo

Ahora puede asignar los libros de trabajo seleccionados del archivo de origen al de destino. El mapeo permite cambiar el nombre de los libros de trabajo de origen a medida que se migra, así como elegir diferentes destinos. También puede añadir asignaciones para cambiar el proyecto, así como el prefijo o el sufijo de los libros de trabajo. Es posible añadir proyectos al destino desde esta sección.

Si no hace ningún cambio, los libros de trabajo seleccionados simplemente se migrarán con el mismo nombre y proyecto que en el origen. Si no ha definido proyectos en el sitio de destino, estos se migrarán en el proyecto predeterminado. Para agregar asignación de libros de trabajo, haga clic en el botón Agregar asignación . Las siguientes opciones aparecerán en el área de asignación.

![Interfaz para agregar nuevas asignaciones de libros de trabajo con opciones para renombrar y cambiar proyectos.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-mapping.png)

### Renombrar libros de trabajo

![Interfaz de mapeo de libros de trabajo con campos para proyectos de origen y destino y nombres de libros de trabajo.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-mapping-rename.png)

Esta transformación le permite filtrar por el proyecto Source y seleccionar los libros de trabajo deseados para cambiar el nombre. En el campo Destination , seleccione a qué proyecto desea que se dirija el libro de trabajo e introduzca el nuevo nombre deseado.

### Cambiar el proyecto

![Interfaz para cambiar el prefijo del libro de trabajo con opciones para eliminarlo o reemplazarlo.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-mapping-chgproj.png)

De forma predeterminada, los libros de trabajo se migran al mismo proyecto en el destino. Esta asignación le permite cambiar el proyecto de destino para todos los libros de trabajo de un proyecto de origen.

### Agregar proyecto

Al renombrar el libro de trabajo o cambiar el proyecto, la opción Add New le permite crear un proyecto de destino sin tener que iniciar sesión en el sitio de destino y crear el proyecto manualmente. Puede crear tanto proyectos como proyectos anidados utilizando el cuadro de diálogo Add New .

![Un formulario para crear un nuevo proyecto con campos para ubicación, nombre del proyecto, proyecto principal y descripción.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-mapping-chgproj-new.png)

### Cambiar prefijo

![Interfaz para cambiar el prefijo del libro de trabajo con opciones para eliminarlo o reemplazarlo.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-mapping-chgprefix.png)

Esta opción permite eliminar o reemplazar el prefijo de los libros de trabajo en uno o en todos los proyectos de origen.

### Cambiar sufijo

Como en la asignación de prefijos, esta opción permite eliminar o reemplazar el sufijo de los libros de trabajo en uno o en todos los proyectos de origen.

## Paso 3: transformaciones de libros de trabajo

Puede cambiar y modificar los libros de trabajo utilizando el paso Transformación.

![Un botón denominado "Agregar transformación" con una flecha desplegable.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-add-transform-button.png)

Las transformaciones modifican sus libros de trabajo de una manera específica. Es posible incluir transformaciones adicionales a través de complementos, o pueden añadirse en futuras versiones de la aplicación. Haga clic en el menú desplegable Agregar transformación para ver la selección de transformaciones disponibles.

![Un menú desplegable de opciones de transformación del libro de trabajo.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-add-transform-list.png)

Al seleccionar cualquiera de las transformaciones se abre la ventana Editar transformación, que permitirá adaptarlas a los libros de trabajo seleccionados. Todas las transformaciones se completarán en el orden en que se enumeran, de arriba abajo.

Para todos los tipos de transformación hay dos pasos básicos. El primero es hacer la selección para la transformación. En este caso, seleccione el libro o libros de trabajo que desea transformar. El área de selección es similar a la sección Selección de libro de trabajo de la fase de planificación, con todas las funciones del botón de selección Básico: Marcar/Desmarcar todo, Actualizar, Vista de miniaturas y Vista de lista. En la parte superior de la lista puede elegir Select All (libros de trabajo), una opción que selecciona automáticamente todos los libros de trabajo para futuras transformaciones. También puede actualizar la ventana de visualización del libro de trabajo para que refleje cualquier cambio o actualización en el sitio de origen.

![Una ventana con opciones para editar una transformación.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-edit-transform-workbook.png)

El segundo paso es usar la pestaña Opciones para introducir las selecciones específicas para cualquier transformación que elija.

![Un formulario para editar un valor de parámetro, completo con campos para el nombre del parámetro, el tipo de datos y el valor.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-edit-transform-options.png)

Cada una de las transformaciones del libro de trabajo tiene valores diferentes que se pueden introducir en la pestaña Opciones, y la pestaña tendrá nombres diferentes, dependiendo de la transformación que esté editando:

### Acción Reemplazar URL

Reemplaza una parte de una URL (o toda ella) en el libro de trabajo que utiliza esta transformación. En la pestaña Opciones, introduzca el texto que debe coincidir y su valor de reemplazo. La funcionalidad de reemplazo está pensada para acciones de URL y no comprueba el XML de todo el libro de trabajo.

![Dos cuadros de texto con etiquetas: "Coincidencia" y "Reemplazo".](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-action-url.png)

#### Ejemplo:

URL: `www.exampledev.com`

Coincidencia: `dev`

Reemplazo: `Prod`

Resultado: `www.exampleProd.com`

### Establecer valor de parámetro

Define un nuevo parámetro. En la pestaña Opciones, introduzca el nombre del parámetro, el tipo de datos en el menú desplegable y el valor.

![Un formulario con campos para un nombre de parámetro, tipo de datos y valor.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-parameter.png)

### Eliminar imágenes

Elimine cualquier imagen (como una marca de agua) de los libros de trabajo seleccionados introduciendo el nombre del archivo en la pestaña Opciones. Hay una casilla de verificación adicional si desea recibir una advertencia durante la migración si no se encuentra ninguna imagen.

![Un campo de texto denominado "Nombre de archivo" y un mensaje de advertencia sobre que no se encontraron imágenes coincidentes en el libro de trabajo.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-image-remove.png)

### Eliminar comandos de descripción emergente

Elimine todos los comandos de descripción emergente en los libros de trabajo seleccionados. No hay opciones adicionales que definir para esta transformación.

### Reemplazar imágenes

Reemplace las imágenes insertadas en los libros de trabajo seleccionados. En la pestaña Opciones, introduzca el nombre de archivo de la imagen actual y el de la imagen de sustitución. Puede reemplazar imágenes usando una ruta de archivo local o URL.

![Un campo de texto denominado "Nombre de archivo" y un mensaje de advertencia sobre que no se encontraron imágenes coincidentes en el libro de trabajo.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-image-replace.png)

#### Ejemplo:

Nombre de archivo: `image.png`

URL de la imagen de sustitución: `https://www.exampledev.com/replacementImage.png`

### Visibilidad del control de zoom

Establezca el modo de visibilidad en el menú desplegable: Automático, Mostrar al situar u Ocultar en la pestaña Opciones.

![Un menú desplegable del modo de visibilidad con la opción "Automático" seleccionada.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-zoom.png)

### Reemplazo de URL de página web

Reemplaza una parte de una URL (o toda ella) utilizada en los dashboards que usan esta transformación. En la pestaña Opciones, introduzca el texto que debe coincidir y su valor de reemplazo.

![Dos campos de texto vacíos denominados "Coincidencia" y "Reemplazo"](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-web-url-replace.png)

#### Ejemplo:

URL: `www.exampledev.com`

Coincidencia: `dev`

Reemplazo: `Prod`

Resultado: `www.exampleProd.com`

## Paso 4: transformaciones de fuentes de datos

El siguiente paso en la planificación de los libros de trabajo para la migración empresarial es el de la transformación de las fuentes de datos. Es similar en función del paso Transformaciones de libros de trabajo. Estas son para fuentes de datos empaquetadas dentro de los libros de trabajo. Las fuentes de datos publicadas se gestionan en un paso diferente del proceso.

![Un botón denominado "Agregar transformación" con una flecha desplegable.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-transform-add-button.png)

Haga clic en el menú desplegable Agregar transformación y aparecerán las siguientes opciones:

![Lista de transformaciones de fuentes de datos, incluido el reemplazo de nombres de tablas y ajustes de configuración de SQL.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-transform-datasource-add-list.png)

Cuando selecciona cualquiera de las transformaciones de la fuente de datos se abre la ventana Editar transformación, que permitirá personalizarla para las fuentes de datos seleccionadas. Todas las transformaciones se completarán en el orden en que se enumeran, de arriba abajo.

Para todos los tipos de transformación de fuentes de datos hay dos pasos básicos. El primer paso es introducir los criterios de coincidencia para la fuente de datos deseada. Según el tipo de conexión que seleccione, aparecerán más campos en la pestaña Criterios de correspondencia.

![Interfaz de transformación de fuente de datos con campos para establecer nuevos valores de conexión y criterios de coincidencia.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-transform-datasource-edit-criteria.png)

Haga clic en Vista previa de conexiones de origen para encontrar cualquier conexión que coincida con los criterios introducidos.

![Una tabla que muestra una vista previa de una transformación de fuente de datos.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-transform-preview.png)

El segundo paso es usar la pestaña Opciones para introducir las selecciones específicas para cualquier transformación que elija.

![Interfaz de configuración de SQL personalizado para transformaciones de fuentes de datos.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-transform-datasources-edit-options.png)

Cada una de las transformaciones de las fuentes de datos tiene valores diferentes que deben introducirse en la pestaña Opciones:

#### Establecer fórmula de cálculo

En la pestaña Opciones, puede reemplazar el cálculo de una columna.

![Un formulario con campos para un nombre de columna y una fórmula.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-transform-calc-set.png)

#### Establecer información de conexión

En la pestaña Nuevos valores de conexión, especifique el método de autenticación y los detalles de conexión para la nueva fuente de datos. Dependiendo del tipo de conexión que seleccione, pueden aparecer más campos.

**Cambiar fuentes de datos publicadas con CMT**

A partir de la versión 2022.1, seleccione el tipo de conexión Tableau Server (Fuente de datos publicada) para cambiar la fuente de datos publicada para un libro de trabajo. Esto puede reducir los pasos manuales necesarios al migrar libros de trabajo entre entornos de Tableau, por ejemplo, promoviendo contenido desde el desarrollo hasta la producción.

Para cambiar la fuente de datos publicada, seleccione una fuente de datos del menú desplegable y especifique el Nombre de usuario de Tableau para la autenticación. El usuario debe existir en el sitio de destino y tener la capacidad de conexión para la fuente de datos publicada.

- Para las fuentes de datos basadas en archivos, los usuarios accederán al libro de trabajo y verán los datos basados en los permisos del usuario de Tableau especificado.
- Para todas las demás fuentes de datos, se solicita a los usuarios sus propias credenciales de base de datos cuando se carga la vista o el libro de trabajo.

Si no se especifica el nombre de usuario de Tableau, solo los usuarios con la funcionalidad Conectar pueden ver los datos en el libro de trabajo.

![Un formulario con campos para la fuente de datos publicada y su nombre de usuario de Tableau.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-transform-set-cx.png)

#### Establecer SQL personalizado

En la pestaña Nuevo SQL personalizado, indique el nombre de la consulta SQL personalizada que desea modificar para Coincidir con nombre de consulta. El nombre de la consulta debe coincidir con el nombre de la consulta SQL personalizada de la capa física de la fuente de datos. Si estos nombres no coinciden, la transformación fallará. Para obtener más información sobre la modelación de datos y la capa física, consulte [El modelo de datos de Tableau](https://help.tableau.com/current/server-linux/es-es/datasource_datamodel.htm).

Después de especificar el nombre de la consulta, escriba el SQL personalizado deseado en el campo de texto. Tenga en cuenta que SQL personalizado puede afectar negativamente al rendimiento de los libros de trabajo si no se utiliza correctamente.

![Un cuadro de texto denominado "Coincidir con el nombre de la consulta" y un cuadro de texto más grande denominado "SQL personalizado".](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-transform-set-custom-sql.png)

#### Eliminar extracción

No hay pestaña para esta transformación, simplemente introduzca la información de Match Criteria y la extracción se eliminará durante la migración.

Además, en cada una de las transformaciones puede introducir notas en la sección Comments , en la parte izquierda de la ventana Edit Transformation.

#### Aplicar credenciales guardadas

Obsoleto en la versión 2022.3. En su lugar, utilice la transformación de fuente de datos Establecer información de conexión.

En la pestaña de opciones, indique el Nombre de usuario de Tableau y el Nombre de usuario de credenciales guardadas correspondientes para la conexión de datos. Solo puede aplicar credenciales guardadas para conexiones de datos existentes en la página Configuración de la cuenta en su sitio de Tableau. Para obtener más información, consulte [Gestionar credenciales guardadas para conexiones de datos](https://help.tableau.com/current/server-linux/es-es/manage_stored_credentials.htm).

![Dos cuadros de texto solicitan un nombre de usuario de Tableau y un nombre de usuario con credenciales guardadas.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-datasource-transform-saved-credentials.png)

## Paso 5: opciones de publicación

El último paso en la fase Libros de trabajo es seleccionar opciones de publicación y crear transformaciones para categorías, programas de actualización de extracción y permisos.

![Opciones de publicación para libros de trabajo, incluidos controles de sobrescritura y configuraciones de permisos.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-publish-options.png)

#### Restablecer las selecciones del dashboard

Esta opción anula la selección de todos los objetos en los dashboards.

#### Sobrescribir los libros de trabajo más recientes

Si marca esta opción, los libros de trabajo se migrarán aunque se sobrescriba uno creado al mismo tiempo o más recientemente que el libro trasladado

#### Copiar permisos de libros de trabajo

Si se selecciona esta opción, la herramienta de migración intentará copiar los permisos del libro de trabajo de origen lo mejor posible.

#### Copiar programas de actualización de extracción

Si se selecciona esta opción, la herramienta de migración intentará establecer los programas de actualización de extracciones del libro de trabajo de destino a un programa cuyo nombre de origen coincida.

**Nota:** No se pueden crear programas de actualización de extracciones en Tableau Cloud. Esta opción no está disponible si el destino es un sitio de Tableau Cloud. Para obtener más información, consulte [Limitaciones de la migración](https://help.tableau.com/current/server-linux/es-es/cmt-migration_limitations.htm).

#### Copiar credenciales insertadas para libros de trabajo

Copie las credenciales insertadas para fuentes de datos insertadas en libros de trabajo. Solo disponible al migrar de Tableau Server a sitios de Tableau Cloud. Para obtener más información, consulte [Migración de libros de trabajo y fuentes de datos con credenciales insertadas](https://help.tableau.com/current/server-linux/es-es/cmt-migration_embedded_credentials.htm).

**Nota:** CMT no admite la migración de credenciales insertadas para conexiones OAuth. Para migrar credenciales de OAuth al sitio de destino, use la transformación de la fuente de datos [Establecer información de conexión](#plan_wkbk_data_trans).

#### Copiar propietarios de libros de trabajo

Copie la configuración del propietario del libro de trabajo desde la ubicación de origen para asignar el propietario del libro. Si no se selecciona, el usuario de la Content Migration Tool recibe la propiedad del libro de trabajo en la ubicación de destino.

#### Aplicar mapeo de usuarios

Aplique mapeos de usuarios para asignar la propiedad del contenido. Seleccione esta opción si existen diferencias en la sintaxis del nombre de usuario en la ubicación de destino. Para obtener más información, consulte [Planes de migración: permisos y propiedad](https://help.tableau.com/current/server-linux/es-es/cmt-plan_users.htm).

### Agregar opción

Haga clic en el menú desplegable Add Option para ver los diferentes tipos de transformación que puede agregar:

![Interfaz para agregar opciones de publicación de libros de trabajo, incluida la administración de etiquetas y la configuración de permisos.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-pub-option-add.png)

Para todos los tipos de transformación hay dos pasos básicos. El primero es hacer la selección para la transformación. En este caso, seleccione el libro o libros de trabajo que desea transformar. El área de selección es similar a la sección Selección de libro de trabajo de la fase de planificación, con todas las funciones del botón de selección Básico: Select/Unselect All, Refresh, Thumbnail Display y List Display. En la parte superior de la lista puede elegir Select All (libros de trabajo), una opción que selecciona automáticamente todos los libros de trabajo para futuras transformaciones. También puede actualizar la ventana de visualización del libro de trabajo para que refleje cualquier cambio o actualización en el sitio de origen.

![Interfaz de adición de etiquetas para libros de trabajo con campos para la selección y aplicación de etiquetas.](/tableau/current/es-es/server-linux/es-es/Img/cmt-plan-workbook-pub-option-add-tags.png)

El segundo paso es usar la pestaña Opciones para introducir las selecciones específicas para cualquier transformación que elija. **Nota:** La pestaña Opciones tendrá diferentes nombres, dependiendo de la transformación que esté editando.

#### Añadir categorías

Le permite añadir una o más categorías al libro de trabajo. Si sitúa el ratón sobre una categoría previamente introducida, aparece una "X" azul que permite eliminarla.

![Un cuadro de diálogo de opciones de edición con opciones para seleccionar libros de trabajo o agregar una etiqueta.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-tags-add.png)

#### Eliminar etiquetas

Le permite añadir una o más categorías al libro de trabajo. Si sitúa el ratón sobre una categoría previamente introducida, aparece una "X" azul que permite eliminarla. También puede optar por eliminar la categoría de los libros de trabajo de origen o de destino.

![Una ventana para eliminar etiquetas de los libros de trabajo.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-tags-remove.png)

#### Aplicar programas de actualización de extracción

Aquí puede aplicar programas de actualización de extracciones de destino a los libros de trabajo migrados. La lista de programas generados corresponde al destino.

**Nota:** No se pueden crear programas de actualización de extracciones en Tableau Cloud. Esta opción no está disponible si el destino es un sitio de Tableau Cloud. Para obtener más información, consulte [Limitaciones de la migración](https://help.tableau.com/current/server-linux/es-es/cmt-migration_limitations.htm).

![Un cuadro de diálogo con opciones para aplicar programas de actualización de extracción, incluidos fines de mes, sábados a la noche y temprano en la mañana de los días de semana.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-sched-refresh.png)

#### Configurar permisos

Esta transformación sirve para editar los permisos de los libros de trabajo seleccionados. Introduzca un grupo o usuario y, a continuación, haga clic en Add. Ajuste los permisos como desee. Las cuatro opciones son Allow el permiso, Deny el permiso, Inherit o conservar el Source Value.

![Una ventana que muestra los permisos para un libro de trabajo.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-permissions-set.png)

#### Establecer Generar miniatura como

Esta opción permite configurar el Usuario o Grupo que se utilizará después de la migración para generar datos específicos de usuario en la miniatura del libro de trabajo. Cada opción cuenta con un menú desplegable para seleccionar el usuario o grupo deseado.

![Un cuadro de diálogo para generar miniaturas como usuario o grupo.](/tableau/current/es-es/server-linux/es-es/Img/ptd-plan-workbook-thumbnail-gen.png)

## Paso 6: continuar hasta el paso siguiente

Cuando haya seleccionado los libros de trabajo y preferencias, haga clic en Next para seguir con la sección [Planes de migración: fuentes de datos publicadas](https://help.tableau.com/current/server-linux/es-es/cmt-plan_datasources.htm) de la fase de planificación.

## ¿Quién puede hacer esto?

Un usuario de un sitio de Tableau con un rol de Explorer o superior. Para migrar el contenido, debe tener permisos para **Ver** y **Descargar/Guardar una copia** en el sitio de origen y **Ver** y **Publicar** para el sitio de destino. Para obtener más información, consulte [Permisos](https://help.tableau.com/current/server-linux/es-es/permissions.htm).