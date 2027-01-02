---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6f6e093a98d78dd3de0c018deeac9f5e2bde0ca854e7292997c14da52ae01df
title: Administrar contenido web
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/qs_content_page.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bcb25d27bb0b8c3b8b386ba7a3194b3851da8df0b94cb732b3c76980638c48a
description: Manage web content by editing descriptions and moving or renaming items.
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Administrar contenido web

Utilice las opciones que se explican en este tema para editar descripciones de elementos o realizar acciones, como mover elementos en su sitio de Tableau o cambiarles el nombre. Las opciones disponibles para usted dependen del rol de sitio y de los permisos que tenga.

**Nota:** Si Tableau Catalog está habilitado en su sitio, puede agregar descripciones a los campos en una página de fuente de datos publicada. También puede acceder a activos externos (bases de datos y tablas). Algunas de las opciones dirigidas a los activos externos difieren de las opciones para el contenido de Tableau (proyecto, libros de trabajo, vistas, fuentes de datos, roles de datos y flujos).

Tableau Catalog está disponible en Data Management para Tableau Server y Tableau Cloud. Para obtener más información, consulte "Acerca de Tableau Catalog" en la ayuda de [Tableau Server](https://help.tableau.com/current/server/es-es/dm_catalog_overview.htm) o [Tableau Cloud](https://help.tableau.com/current/online/es-es/dm_catalog_overview.htm).

## Opciones de acceso

En la parte superior de la página de cada elemento se muestra su nombre y el propietario o contacto. Algunas páginas pueden mostrar información adicional, como una descripción del elemento o la fecha en que se modificó por última vez.

![Opciones de contenido](/tableau/current/es-es/pro/desktop/es-es/Img/mycontent_menus.png)

Puede usar los iconos situados junto al nombre del elemento para:

- **A**: añadir el elemento a sus [favoritos](https://help.tableau.com/current/pro/desktop/es-es/favorites.htm).
- **B**: ver los detalles del elemento.
- **C**: [realizar acciones](#ContentActions) en el elemento.

## Añadir o editar descripciones

Las descripciones facilitan a todos los miembros de su organización la búsqueda de los elementos adecuados. Si es propietario de un contenido o dispone de los permisos adecuados, puede editar la descripción del elemento.

### Describir proyectos, libros de trabajo y fuentes de datos

1. En el panel de navegación, seleccione Explorar.
2. Diríjase al proyecto, el libro de trabajo o la fuente de datos que desea describir.
3. Haga clic en el icono de detalles ![icono](/tableau/current/es-es/pro/desktop/es-es/Img/i_icon.png).
4. A la derecha de Acerca de, haga clic en Editar.
5. Introduzca una descripción en el campo Acerca de. Puede dar formato al texto de un mensaje con negrita, subrayado y cursiva, e incluir un enlace o una imagen. Para ver sugerencias de formato de texto, haga clic en Mostrar sugerencias de formato debajo del cuadro de texto.
6. Haga clic en Guardar.

![Descripción del proyecto](/tableau/current/es-es/pro/desktop/es-es/Img/description_project.png)

A partir de Tableau Cloud en junio de 2024, si Tableau Catalog e IA en Tableau están activados, podrá tener borradores de descripciones de libros de trabajo y fuentes de datos de IA generativa. Para obtener más información, consulte [Usar IA para redactar descripciones de libros de trabajo, fuentes de datos y tablas](#gen-ai-description).

### Describir métricas, funciones de datos, lentes de Pregunte a los datos y colecciones

1. En el panel de navegación, seleccione Explorar.
2. Vaya al contenido que desea describir.
3. Para métricas y funciones de datos, pase el ratón sobre el encabezado Descripción y haga clic en cualquier lugar del fondo gris que aparece. (La funcionalidad heredada Métricas se retiró de Tableau Cloud en febrero de 2024 y Tableau Server en la versión 2024.2. Para obtener más información, consulte [Crear y solucionar problemas de métricas (Retirado)](https://help.tableau.com/current/online/es-es/metrics_create.htm).)
    
    ![Descripción de la métrica](/tableau/current/es-es/pro/desktop/es-es/Img/description_metric.png)
    
    Para lentes y colecciones, pase el ratón sobre el texto de la descripción y haga clic en cualquier lugar del fondo gris que aparezca.
    
    ![Descripción de la colección](/tableau/current/es-es/pro/desktop/es-es/Img/collections_description.png)
4. Introduzca una descripción y haga clic en Guardar.

### Describir flujos

1. En el panel de navegación, seleccione Explorar.
2. Seleccione Todos los flujos en el menú desplegable.
3. En la columna Nombre, seleccione el flujo que desea describir.
4. En la pestaña Descripción general, haga clic en el icono de edición junto a Descripción.
5. Introduzca una descripción. Puede dar formato al texto de un mensaje con negrita, subrayado y cursiva, e incluir un enlace o una imagen. Para ver sugerencias de formato de texto, haga clic en Mostrar sugerencias de formato debajo del cuadro de texto.
6. Haga clic en Guardar.

![Descripción del flujo](/tableau/current/es-es/pro/desktop/es-es/Img/description_flow.png)

### Describir bases de datos en tablas (disponible si Tableau Catalog está habilitado)

1. En el panel de navegación, seleccione Activos externos.
2. Seleccione Bases de datos y Archivos o Tablas y objetos.
3. En la columna Nombre, seleccione el activo que desea describir.
4. En el menú desplegable Acciones (...) a la derecha del nombre del activo, seleccione Editar descripción.
    
    ![Cómo puede abrir el cuadro de diálogo Editar descripción](/tableau/current/es-es/pro/desktop/es-es/Img/description_database.png)
5. En el cuadro de diálogo Editar descripción, introduzca una descripción. Aplique formato al texto con negrita, subrayado y cursiva, e incluya un enlace o una imagen. Para ver sugerencias de formato de texto, haga clic en Guía de formato debajo del cuadro de texto.
6. Haga clic en Guardar. Puede pasar un tiempo antes de que pueda ver su cambio.

A partir de Tableau Cloud en junio de 2024, si Tableau Catalog e IA en Tableau están activados, podrá tener borradores de descripciones de tablas de IA generativa. Para obtener más información, consulte [Usar IA para redactar descripciones de libros de trabajo, fuentes de datos y tablas](#gen-ai-description).

### Describir las columnas de la tabla (disponible si Tableau Catalog está habilitado)

1. En el panel de navegación, seleccione Activos externos.
2. Seleccione Bases de datos y Archivos o Tablas y objetos.
3. En la lista, seleccione el nombre del activo con la columna que desea describir.
4. En la página de la tabla, en Columnas, seleccione el nombre de la columna.
5. En el cuadro de diálogo Detalles de columna, seleccione el icono de edición a la derecha de Descripción.
    
    ![Cómo puede abrir el cuadro de diálogo de descripción de columna](/tableau/current/es-es/pro/desktop/es-es/Img/cat_col_description.png)
6. Introduzca una descripción en el campo Descripción. Puede dar formato al texto de un mensaje con negrita, subrayado y cursiva, e incluir un enlace o una imagen. Para ver sugerencias de formato de texto, haga clic en Guía de formato debajo del cuadro de texto.
7. Haga clic en Guardar.

Cuando agrega la descripción, puede pasar un tiempo antes de que pueda ver su cambio. Una vez aplicada la descripción, puede verla en la columna Descripción de la pestaña Linaje de la página de la tabla.

### Describir campos en una fuente de datos publicada (disponible si Tableau Catalog está habilitado)

1. En el panel de navegación, seleccione Explorar.
2. Seleccione Todas las fuentes de datos en el menú desplegable.
3. Haga clic en el nombre de la fuente de datos para abrir la página de la fuente de datos.
4. En la pestaña Linaje, seleccione el campo que desea describir.
5. En el cuadro de diálogo Detalles de campo, seleccione el icono de edición a la derecha de Descripción.
6. Introduzca una descripción en el campo Descripción. Puede dar formato al texto de un mensaje con negrita, subrayado y cursiva, e incluir un enlace o una imagen. Para ver sugerencias de formato de texto, haga clic en Guía de formato debajo del cuadro de texto.
7. Haga clic en Guardar.

![Un ejemplo de introducción de una descripción de campo](/tableau/current/es-es/pro/desktop/es-es/Img/dm_writable_descrip_col.png)

Cuando agrega la descripción, puede pasar un tiempo antes de que pueda ver su cambio. Una vez aplicada la descripción, puede verla en la columna Descripción de la pestaña Linaje de la página de la fuente de datos. Cuando crea una visualización, puede ver la descripción en la pestaña Datos colocando el ratón sobre el nombre del campo.

### Descripciones de campo y la forma de heredarlas (si Tableau Catalog está habilitado)

Cuando existe una descripción ascendente de un campo que no tiene descripción local, ese campo hereda la descripción ascendente más cercana. También aparece información sobre el origen de la herencia de la descripción.

En la creación web en Tableau Server o Tableau Cloud, las descripciones heredadas siempre aparecen. En Tableau Desktop, las descripciones heredadas aparecen solo cuando está conectado a Tableau Server o Tableau Cloud.

Nota: las descripciones heredadas no aparecen cuando se usan conexiones virtuales en Tableau Desktop o en la creación web.

![Un ejemplo de herencia de descripciones en Tableau Desktop y creación web](/tableau/current/es-es/pro/desktop/es-es/Img/dm_descrip_inherit_webauthoring.png)

En Tableau Server y Tableau Cloud, las descripciones heredadas también aparecen en las páginas de dependencia y los paneles de detalles de los datos.

![Un ejemplo de herencia de descripciones en las páginas de dependencia](/tableau/current/es-es/pro/desktop/es-es/Img/dm_descrip_inherit_lineage.png)

![Un ejemplo de herencia de descripción en el panel Detalles de los datos](/tableau/current/es-es/pro/desktop/es-es/Img/dm_descrip_inherit.png)

Las descripciones heredadas tienen las siguientes salvedades. Son las siguientes:

- No aparecen en los campos calculados.
- No se admiten si su fuente de datos o libro de trabajo tiene más de 500 campos.
- No se admiten si su fuente de datos o libro de trabajo es tan grande que la consulta de herencia se agota.

### Utilizar la IA para redactar descripciones de libros de trabajo, fuentes de datos y tablas

A partir de Tableau Cloud en junio de 2024, si Tableau Catalog e IA en Tableau están activados, podrá tener borradores de libros de trabajo, fuentes de datos y descripciones de tablas de IA generativa. Esta funcionalidad solo está disponible en Tableau Cloud. Para obtener información sobre cómo habilitar IA en Tableau, consulte [Activar IA en Tableau para su sitio](https://help.tableau.com/current/online/es-es/setup_tabAI_site_setting.htm) en la ayuda del producto Tableau Cloud.

**Nota:** Esta funcionalidad utiliza IA generativa, que se basa en Einstein Trust Layer. Sus datos se mantienen seguros y protegidos a través de controles de datos y privacidad que se integran perfectamente en la experiencia del usuario. Para obtener más información, consulte [Einstein Trust Layer](https://help.tableau.com/current/tableau/es-es/tableau_gai_einstein_trust_layer.htm).

**Elaborar un borrador de descripción de un libro de trabajo o una fuente de datos con IA**

1. Seleccione el menú Acciones (…) para el recurso y luego Editar descripción...
2. En el cuadro de diálogo Editar descripción, utilice el botón Borrador con IA para generar una sugerencia basada en metadatos, como nombres de campos. Haga clic en el botón Borrador con IA más de una vez para ver sugerencias alternativas.
3. Ajuste el borrador si es necesario. Puede cambiar el texto o darle formato con negrita, subrayado y cursiva. También puede incluir un enlace o una imagen. Para ver sugerencias de formato de texto, haga clic en Guía de formato debajo del cuadro de texto.
4. Seleccione Guardar.

![Editar cuadro de diálogo de descripción con el botón Borrador con Einstein](/tableau/current/es-es/pro/desktop/es-es/Img/catalog-description-draft-with-genai.png)

**Redactar una descripción de tabla utilizando IA**

1. En el panel de navegación, seleccione Activos externos.
2. Seleccione Bases de datos y Archivos o Tablas y objetos.
3. En la columna Nombre, seleccione la tabla que desea describir.
4. En el menú desplegable Acciones (...) a la derecha del nombre de la tabla, seleccione Editar descripción.
5. Seleccione el botón Borrador con IA para generar una sugerencia basada en metadatos, como nombres de tablas y columnas. Haga clic en el botón Borrador con IA más de una vez para ver sugerencias alternativas.
6. Ajuste el borrador si es necesario. Aplique formato al texto con negrita, subrayado y cursiva, e incluya un enlace o una imagen. Para ver sugerencias de formato de texto, haga clic en Guía de formato debajo del cuadro de texto.
7. Haga clic en Guardar.

## Acceder al contenido

Para ver el contenido de su propiedad, haga clic en su imagen de perfil o sus iniciales en la parte superior de la página y, a continuación, haga clic en Mi contenido.

![Sus opciones](/tableau/current/es-es/pro/desktop/es-es/Img/useracct_menus_content.png)

La página de contenido muestra la información del usuario y el contenido que le pertenece. Desde esta página también puede acceder a las alertas, las suscripciones y la configuración de cuentas. Para obtener más información, consulte [Administrar la configuración de su cuenta](https://help.tableau.com/current/pro/desktop/es-es/useracct.htm).

![Su página de contenido](/tableau/current/es-es/pro/desktop/es-es/Img/mycontent_mypage.png)

Para las vistas que posee, puede ver qué usuarios han visto una vista en particular seleccionando **¿Quién ha visto esta vista?**

![Imagen de ¿Quién ha visto esta vista? seleccionado en el menú de acciones](/tableau/current/es-es/pro/desktop/es-es/Img/mycontent_actions_who.png)

## Realizar acciones

Active las casillas de verificación para seleccionar elementos y, a continuación, haga clic en el menú desplegable Acciones para acceder a los comandos disponibles para dichos elementos.

Si no tiene permisos para realizar una acción en el elemento seleccionado, la acción se deshabilitará. Si selecciona varios elementos y no tiene permisos para realizar una acción en uno de ellos, se mostrará un error cuando intente realizar dicha acción en el elemento en cuestión.

![Menú Acciones](/tableau/current/es-es/pro/desktop/es-es/Img/navigate_select_content.png)

**Nota:** Los diferentes tipos de elementos tienen diferentes acciones disponibles. Si selecciona más de un tipo (como un libro de trabajo y una fuente de datos), las acciones que verá se limitarán a las disponibles simultáneamente en los dos tipos de contenido.

Haga clic en … en la parte superior de la página para acceder al menú Acciones para el elemento que tiene abierto. Este menú de acciones se deshabilita si tiene casillas de verificación seleccionadas para otros elementos de la página; en ese caso, utilice el menú de acciones que se muestra arriba para modificar los elementos seleccionados.

![Acceder a la acción para el contenido actualmente abierto](/tableau/current/es-es/pro/desktop/es-es/Img/mycontent_wkbk_actions.png)

En la vista de cuadrícula, acceda al menú Acciones desde la esquina inferior derecha de una miniatura.

![Accediendo a acciones desde la miniatura](/tableau/current/es-es/pro/desktop/es-es/Img/actions_content_ellipse_thumb.png)

En la vista de lista, acceda al menú Acciones a la derecha del nombre del elemento.

![Accediendo a acciones de la lista](/tableau/current/es-es/pro/desktop/es-es/Img/actions_content_ellipse_list.png)

### Eliminar contenido

Para eliminar contenido, debe cumplir uno de los siguientes criterios:

- Tener un rol en el sitio de Explorer (puede publicar) o Creator y tener la capacidad de Eliminar para el contenido
- Ser el propietario del contenido
- Si el elemento está en un proyecto y no en el espacio personal: ser el propietario del proyecto o el líder del proyecto donde se encuentra el contenido.

Para obtener más información sobre cómo interactúan los permisos y los roles en el sitio, consulte [Permisos efectivos](https://help.tableau.com/current/server/es-es/permission_effective.htm).

> [!TIP]
> 
> **Sugerencia:** Tenga cuidado al eliminar contenido de su sitio. Se trata de una acción permanente para todo tipo de contenido, excepto para las vistas.

Para eliminar contenido:

1. En el panel de navegación, seleccione Explorar.
2. Vaya al contenido que desea eliminar.
3. En el menú desplegable Acciones (...), seleccione Eliminar.

Algunas áreas de su sitio, como colecciones, recomendaciones y activos externos proporcionan vínculos o referencias a elementos. Estos enlaces o referencias no afectan a los elementos en sí. Puede eliminar un elemento de una colección u ocultar una recomendación sin preocuparse por eliminar el elemento original.

#### Consecuencias de eliminar contenido

<table class="table--plain"><colgroup><col style="width: 33%;"><col></colgroup><thead><tr><th>Tipo de contenido</th><th>Consecuencia</th></tr></thead><tbody><tr><td>Libros de trabajo, métricas, flujos y roles de datos</td><td>El contenido se elimina de forma permanente. No puede deshacer esta acción.</td></tr><tr><td>Vistas</td><td>La vista se elimina del sitio; sin embargo, aún es accesible si edita o descarga el libro de trabajo. El efecto es el mismo que si la vista se hubiera ocultado al publicar. Para obtener más información, consulte <a href="https://help.tableau.com/current/pro/desktop/es-es/publish_workbooks_howto.htm#show-hide" class="xref">Mostrar u ocultar hojas</a>.</td></tr><tr><td>Proyectos</td><td><p>El proyecto, así como cualquier contenido de Tableau dentro del proyecto, se eliminan de forma permanente.</p><p>Los recursos externos se mueven al <span class="uicontrol">proyecto predeterminado de recursos externos</span>. (En Tableau Server 2022.3 y versiones anteriores, los activos externos son irrelevantes ya que, en primer lugar, no pueden encontrarse en una carpeta).</p></td></tr><tr><td>Colecciones</td><td>La colección se elimina de forma permanente, pero los elementos agregados a la colección no se eliminan.</td></tr></tbody></table>