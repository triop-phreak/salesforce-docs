---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69b2b1b011536e3675c56dfaa109b535b6adb7036b33cfc3ff7ad8c9f956c200
title: Administrar etiquetas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/dm_labels_manage.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/dm_labels_manage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93f497a78c7553f0a988dafb2abac2cf690091aa56ad633a36020815311c182b
description: Use the label manager to create and edit data label names and categories.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Data Management
---
[Saltar al contenido principal](#main-content)

# Administrar etiquetas

A partir de Tableau Cloud de octubre de 2023 y Tableau Server 2023.3, si tiene una licencia Data Management y es administrador, puede utilizar el administrador de etiquetas para crear o editar nombres y categorías de etiquetas. Estas personalizaciones afectan la forma en que aparecen las etiquetas en Tableau cuando los usuarios interactúan con las etiquetas.

Nota: También puede utilizar los métodos labelValues y labelCategories de la API de REST para crear y editar etiquetas y categorías de etiquetas. (Los administradores de Tableau Cloud han podido crear y modificar nombres y descripciones de etiquetas utilizando los métodos labelValues desde Tableau Cloud de junio de 2023). Para obtener más información, consulte los métodos de metadatos en la [Referencia de la API de REST](https://help.tableau.com/v0.0/api/rest_api/en-us/REST/rest_api_ref_metadata.htm).

## Administrador de etiquetas

Para utilizar el administrador de etiquetas, inicie sesión como administrador y seleccione Etiquetas desde el panel de navegación izquierdo.

![Uso del elemento del menú Etiquetas para llegar a la página Etiquetas](/tableau/current/es-es/server-linux/es-es/Img/dm_label_manager_data_labels_menu_item.png)

Alternativamente, si ha iniciado sesión como administrador y abre el cuadro de diálogo Etiquetas de datos para etiquetar un recurso, aparece el enlace Administrar etiquetas en la esquina inferior izquierda. El enlace Administrar etiquetas conduce a la página Etiquetas de datos. (En Tableau Server 2023.3 y versiones anteriores, el enlace Administrar etiquetas se muestra en los menús desplegables de selección de etiquetas de la certificación individual, la advertencia de calidad de los datos, la etiqueta de confidencialidad y los cuadros de diálogo de etiquetas personalizadas).

![Uso del enlace Administrar etiquetas para llegar a la página Etiquetas](/tableau/current/es-es/server-linux/es-es/Img/dm_label_manager_alt_entry_point_248.png)

La página del administrador de etiquetas muestra una fila para cada etiqueta, ordenada por categoría. Cada fila incluye la categoría de etiqueta, el nombre (aquí conocido como valor), un menú Acciones (...) para realizar acciones sobre esa etiqueta, visibilidad y descripción.

![La página Etiquetas y la lista de etiquetas](/tableau/current/es-es/server-linux/es-es/Img/dm_label_manager_label_list_246.png)

Utilice el administrador de etiquetas para:

- **Editar etiquetas integradas**
    - Ejemplo: cambia el nombre de la advertencia de calidad de los datos integrada de "En mantenimiento" a "Modo de mantenimiento".
    - Ejemplo: cambia la visibilidad de las etiquetas de la supervisión de la actualización de extracciones de visibilidad estándar a visibilidad alta para que se muestren en las vistas.
- **Crear etiquetas nuevas para las categorías integradas existentes**
    - Ejemplo: agrega una etiqueta de confidencialidad nueva llamada "Confidencial".
- **Revertir una etiqueta integrada a su nombre, descripción y visibilidad predeterminados**
    - Ejemplo: anteriormente cambió el nombre de la advertencia de calidad de los datos de "Datos obsoletos" a "Obsoleto" y desea revertirlo a su nombre predeterminado.
- **Crear categorías personalizadas**
    - Ejemplo: crea una categoría de etiqueta nueva llamada "Departamento" con la intención de agregar etiquetas para diferentes unidades empresariales.
- **Crear etiquetas nuevas en categorías personalizadas**
    - Ejemplo: crea las etiquetas nuevas "Ventas", "Servicio" y "Operaciones" para la categoría "Departamento" recién creada.

## Propiedades de las etiquetas

Una etiqueta tiene un nombre, una categoría y una descripción. Las etiquetas con una categoría de Advertencia de calidad de los datos o Confidencial también tienen un nivel de visibilidad.

### Nombre

El nombre de la etiqueta es el nombre común de la etiqueta tal como aparece en varios lugares. Por ejemplo, aquí el nombre de etiqueta "Obsoleto" está seleccionado en la pestaña Advertencia de calidad del cuadro de diálogo Etiquetas de datos.

![Nombre de la etiqueta en el cuadro de diálogo Advertencia de calidad de los datos](/tableau/current/es-es/server-linux/es-es/Img/dm_label_value_name.png)

Aquí, el nombre de la etiqueta "Advertencia" se muestra en la parte superior de la página de la tabla "Bateadores" y nuevamente en los detalles de la etiqueta.

![Nombre de la etiqueta en la parte superior de la página de la tabla](/tableau/current/es-es/server-linux/es-es/Img/dm_label_value_name_on_sticker.png)

### Categoría

La categoría de la etiqueta afecta a dónde y cómo aparece la etiqueta, si aparece en activos descendentes de aquel al que está adjunta y qué partes son personalizables, entre otras cosas. Por ejemplo, las advertencias de calidad de los datos y las etiquetas de confidencialidad aparecen en los activos posteriores, pero otras etiquetas con otras categorías no. Otro ejemplo: puede cambiar la descripción de una etiqueta de certificación, pero no el nombre.

Las categorías integradas son certificación, advertencia de calidad de los datos y confidencialidad.

Para categorías personalizadas, los usuarios ven el nombre de la categoría en las pestañas de categorías verticales del cuadro de diálogo Etiquetas de datos, entre otros lugares. Por ejemplo, aquí el nombre de categoría "Departamento" aparece en las pestañas de categorías verticales, en la parte superior de la lista de nombres de etiquetas y en otros lugares.

![Selección de categoría en el cuadro de diálogo Más etiquetas](/tableau/current/es-es/server-linux/es-es/Img/dm_label_category_in_data_labels_dialog_248.png)

### Descripción

La descripción del la etiqueta aparece en varios lugares, incluyendo el cuadro de diálogo Etiquetas de datos y ayuda al usuario a comprender para qué se utiliza la etiqueta. Por ejemplo, la descripción de la etiqueta en esta advertencia de calidad dice "Este recurso ya no se mantiene y no debe usarse".

![Descripción de la etiqueta en el cuadro de diálogo Advertencia de calidad de los datos](/tableau/current/es-es/server-linux/es-es/Img/dm_label_value_description.png)

### Visibilidad

La visibilidad de una etiqueta determina su apariencia. Las etiquetas de alta visibilidad aparecen en más lugares y pueden parecer más urgentes para el usuario. Solo puede establecer el nivel de visibilidad en las etiquetas de Advertencia de calidad de los datos o Confidencialidad. Además, si una etiqueta tiene una categoría de advertencia de calidad de los datos, los usuarios con permisos pueden anular la visibilidad predeterminada de cada activo al que adjuntan una etiqueta de advertencia de calidad de los datos. Para obtener más información, consulte los temas [Establecer una advertencia de calidad de los datos](https://help.tableau.com/current/server-linux/es-es/dm_dqw.htm#high_visibility) y [Etiquetas de confidencialidad](https://help.tableau.com/current/server-linux/es-es/dm_labels_sensitivity.htm#visibility).

## Crear una etiqueta

Para crear una etiqueta:

1. Desde la página Etiquetas, seleccione Nueva etiqueta.
2. Seleccione una categoría del menú desplegable Etiqueta.
3. Escriba el nombre de la etiqueta en el campo Valor de etiqueta.
4. Escriba una descripción de la etiqueta en el campo Descripción. Puede dar formato al texto con negrita, subrayado y cursiva, e incluir un enlace o una imagen. Para ver sugerencias de formato de texto, pase el cursor sobre el icono de información (i) que se encuentra sobre el botón Guardar.
5. Si la etiqueta tiene una categoría de Advertencia de calidad de los datos o Confidencialidad, establezca el nivel de visibilidad. Para obtener más información, consulte [Visibilidad](#Visibility).
6. Seleccione Guardar.

![Cuadro de diálogo Nueva etiqueta](/tableau/current/es-es/server-linux/es-es/Img/dm_label_manager_new_label_248.png)

### Limitaciones para la creación de etiquetas

- No puede crear una etiqueta en la categoría de certificación. La categoría de certificación solo permite la etiqueta incorporada.
- No puede crear advertencias de supervisión nuevas. Sin embargo, las advertencias sobre errores en las actualizaciones de extracción y las ejecuciones de flujo se pueden editar de forma limitada, como se describe en la sección “Editar una etiqueta”.
- La longitud máxima para un nombre de etiqueta es de 128 caracteres en Tableau Cloud y Tableau Server 2024.2 y posteriores. La longitud máxima para un nombre de etiqueta es de 24 caracteres en Tableau Server 2023.3 y anteriores.
- La longitud máxima para la descripción de una etiqueta es de 500 caracteres.

## Editar una etiqueta

Para editar una etiqueta existente:

1. Desde la página Etiquetas, seleccione el menú Acciones (...) de la fila de la etiqueta. O seleccione la fila usando su casilla de verificación de la izquierda y haga clic en el menú desplegable Acciones de la parte superior de la lista de etiquetas.
2. Seleccione Editar.
3. (Opcional) Cambie el nombre de la etiqueta usando el campo Valor de etiqueta.
4. (Opcional) Cambie la descripción de la etiqueta usando el campo Descripción de la etiqueta.
5. (Opcional) Si la etiqueta tiene una categoría de Advertencia de calidad de los datos o Confidencialidad, establezca el nivel de visibilidad. Para obtener más información, consulte [Visibilidad](#Visibility).
6. Seleccione Guardar.

### Limitaciones para editar etiquetas

- No puede cambiar la categoría de una etiqueta existente.
- La longitud máxima para un nombre de etiqueta es de 128 caracteres en Tableau Cloud y Tableau Server 2024.2 y posteriores. La longitud máxima para un nombre de etiqueta es de 24 caracteres en Tableau Server 2023.3 y anteriores.
- La longitud máxima para la descripción de una etiqueta es de 500 caracteres.

Las diferentes categorías de etiquetas permiten diferentes grados de edición. La siguiente tabla enumera las propiedades editables de las etiquetas con las categorías:

<table class="table--plain"><colgroup><col><col><col><col><col></colgroup><tbody><tr><td><p><strong>Categoría de las etiquetas</strong></p></td><td><p><strong>Puede editar las categorías de las etiquetas</strong></p></td><td><p><strong>Puede editar los nombres de las etiquetas</strong></p></td><td><p><strong>Puede editar las descripciones de las etiquetas</strong></p></td><td><p><strong>Puede editar la visibilidad de las etiquetas</strong></p></td></tr><tr><td><p>Certificación</p></td><td><p>No</p></td><td><p>No</p></td><td><p>Sí</p></td><td><p>N/D</p></td></tr><tr><td><p>Advertencia de calidad de los datos</p></td><td><p>No</p></td><td><p>Sí<sup>1</sup></p></td><td><p>Sí</p></td><td><p>Sí<sup>2</sup></p></td></tr><tr><td><p>Confidencialidad</p></td><td><p>No</p></td><td><p>Sí</p></td><td><p>Sí</p></td><td><p>Sí</p></td></tr><tr><td><p>Personalizado</p></td><td><p>No</p></td><td><p>Sí</p></td><td><p>Sí</p></td><td><p>N/D</p></td></tr></tbody></table>

1 _No puede editar el nombre de la etiqueta (valor de la etiqueta) de las advertencias de supervisión de la ejecución de flujoso la actualización de extracción._  
2 _El nivel de visibilidad que establezca para las advertencias de calidad de los datos es la visibilidad predeterminada. Los usuarios con permiso pueden anular la visibilidad predeterminada cuando adjuntan una advertencia de calidad de los datos a un activo. Para obtener más información, consulte_ [Visibilidad](#Visibility)_._

## Eliminar una etiqueta

Para eliminar una etiqueta existente:

1. Desde la página Etiquetas, seleccione el menú Acciones (...) de la fila de la etiqueta. O seleccione la fila usando su casilla de verificación de la izquierda y haga clic en el menú desplegable Acciones de la parte superior de la lista de etiquetas.
2. Seleccione Eliminar.

### Limitaciones para eliminar etiquetas

- No puede eliminar una etiqueta integrada. Las etiquetas integradas son las etiquetas predeterminadas en Tableau Server.

## Revertir una etiqueta integrada a sus valores predeterminados

Si un administrador editó previamente una etiqueta integrada, el menú Acciones de esa etiqueta contendrá Volver a la etiqueta predeterminada. Al revertir una etiqueta a sus valores predeterminados, se devuelve el nombre (valor), la descripción y la visibilidad de la etiqueta a sus valores predeterminados integrados.

![Revertir una etiqueta incorporada a sus valores predeterminados](/tableau/current/es-es/server-linux/es-es/Img/dm_label_manager_revert_built-in_label_246.png)

## Crear una categoría de etiqueta

Para crear una categoría de etiqueta:

1. Desde la página Etiquetas, seleccione Nueva etiqueta.
2. En el cuadro de diálogo Nueva etiqueta, seleccione Nueva categoría.
3. Escriba el nombre de la categoría en el campo Nombre de la categoría.
4. Escriba una descripción de la categoría en el campo Descripción de la categoría. Puede dar formato al texto con negrita, subrayado y cursiva, e incluir un enlace o una imagen. Para ver sugerencias de formato de texto, pase el cursor sobre el icono de información (i) que se encuentra sobre el botón Guardar.
5. Seleccione Guardar.

![Cuadro de diálogo Agregar nueva categoría](/tableau/current/es-es/server-linux/es-es/Img/dm_label_manager_new_category_248.png)

### Limitaciones para crear categorías de etiquetas

- La longitud máxima para un nombre de categoría es de 128 caracteres en Tableau Cloud y Tableau Server 2024.2 y posteriores. La longitud máxima para un nombre de categoría es de 24 caracteres en Tableau Server 2023.3 y anteriores.
- La longitud máxima para la descripción de una categoría es de 500 caracteres.

## Editar una categoría de etiqueta

Para editar una categoría de etiqueta:

1. Desde la página Etiquetas, seleccione la categoría de etiqueta y luego seleccione el icono del lápiz. O desde los cuadros de diálogo Nueva etiqueta o Editar etiqueta, seleccione la categoría en el menú desplegable Categoría de etiqueta y luego seleccione el icono del lápiz situado al lado de Descripción de la categoría.
2. (Opcional) Cambie el nombre de la categoría usando el campo Nombre de la categoría.
3. (Opcional) Cambie la descripción de la categoría usando el campo Descripción de la categoría.
4. Seleccione Guardar.

### Limitaciones para editar categorías de etiquetas

- No puede editar una categoría integrada.
- La longitud máxima para un nombre de categoría es de 128 caracteres en Tableau Cloud y Tableau Server 2024.2 y posteriores. La longitud máxima para un nombre de categoría es de 24 caracteres en Tableau Server 2023.3 y anteriores.
- La longitud máxima para la descripción de una categoría es de 500 caracteres.

## Eliminar una categoría de etiqueta

Actualmente, no existe un método para eliminar una categoría de etiqueta a través de la interfaz normal de Tableau Server. Para eliminar una categoría utilizando la API de REST, consulte [Método para eliminar categorías de etiqueta](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref_metadata.htm#delete_label_category) en la referencia de la API de REST.

## Escenarios para la personalización

### Escenario: personalizar un etiqueta integrada

Suponga que decide que la advertencia de calidad de los datos llamada "Advertencia" podría ser más específica. Como administrador, cambia el nombre predeterminado de la etiqueta ("Advertencia") a algo que cree que es más útil para su organización: "No aprobado". El nombre de la etiqueta "No aprobado" ahora aparece en el cuadro de diálogo de la etiqueta cuando los usuarios seleccionan etiquetas.

Como alternativa, puede cambiar la descripción de la etiqueta para que el usuario obtenga más información sobre la advertencia en el cuadro de diálogo de la etiqueta. Por ejemplo: "Este activo no cumple con los estándares de calidad exigidos por el departamento de marketing".

### Escenario: crear una etiqueta personalizada

Suponga que desea que los usuarios tengan un control más granular sobre la clasificación de la confidencialidad de los recursos. Crea dos etiquetas de confidencialidad con los nombres “Público” y “PII”. Los nombres de etiqueta personalizados "Público" y "PII" ahora aparecen en el menú desplegable y las descripciones de etiqueta, junto con la etiqueta de confidencialidad incorporada.

### Escenario: crear una categoría de etiqueta nueva y etiquetas asociadas

Suponga que necesita una forma de identificar las unidades de negocio responsables de los activos. Crea una nueva categoría de etiqueta llamada “Departamento”. Luego, crea tres etiquetas: “Ventas”, “Servicio” y “Operaciones”, con “Departamento” como categoría. La categoría "Departamento" y las tres etiquetas asociadas ahora aparecen en el cuadro de diálogo Más etiquetas para que los usuarios lo adjunten a los activos.