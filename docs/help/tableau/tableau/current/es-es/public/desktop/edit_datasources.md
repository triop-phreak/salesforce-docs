---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4985e1fadc1b56aad39cccc952c195c8bca1ce42e892b15fe61a5c96e891d64b
title: Editar una fuente de datos publicada
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/edit_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/edit_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3caab0f282c8cbb1cf0c8ce8d9dfd81678a88ac49226dafbf50d9a4343a6a58
description: Edit, test, and roll back changes to a published data source without disrupting workbooks.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Editar una fuente de datos publicada

Imagine que ha publicado una fuente de datos y su equipo la utiliza en varios libros de trabajo.Es un buen comienzo, pero tiene algunos cambios en mente que harán que su fuente de datos sea excelente.Antes de implementar estos cambios, desea ver cómo quedan los cambios propuestos en Tableau.Y lo más importante, debe probar los cambios para asegurarse de que no afecten negativamente a ningún libro de trabajo existente que utilice la fuente de datos.

La edición de una fuente de datos publicada le permite probar cambios y realizar mejoras en su fuente de datos mientras la mantiene como una única fuente de datos.

**Nota**: Solo los usuarios con un rol en el sitio de Creator pueden editar fuentes de datos de publicación en el navegador.

Otra opción es _ampliar_ una fuente de datos publicada realizando los cambios en una fuente de datos nueva.Una fuente de datos publicada ampliada superpone sus modificaciones en una nueva fuente de datos sin cambiar la original y mantiene una conexión con esa fuente de datos original.Para obtener más información, consulte [Ampliar fuentes de datos publicadas](https://help.tableau.com/current/pro/desktop/es-es/datasource_extend_compose.htm).

## Editar y probar cambios

Ya sea que esté creando una nueva fuente de datos publicada o editando una fuente de datos publicada existente, puede crear relaciones y editar el modelo de datos desde la página Fuente de datos sin salir del navegador.Luego, use el Bloc de notas para probar los cambios, crear carpetas, organizar jerarquías y cambiar el nombre de campos y alias antes de publicar la fuente de datos.Mientras edita la fuente de datos, tendrá las mismas características y funcionalidades que tiene cuando crea en Tableau Cloud.Para obtener más información, consulte [Comparación de funcionalidades de creación web y Tableau Desktop](https://help.tableau.com/current/pro/desktop/es-es/server_desktop_web_edit_differences.htm).

Para editar una fuente de datos publicada:

1. En las páginas Inicio o Explorar, vaya a la fuente de datos que desea editar.
2. Haga clic en Editar fuente de datos.  
    ![Botón Editar fuente de datos](/tableau/current/es-es/public/desktop/es-es/Img/edit_published_data_source.png)
3. Haga clic en la página Fuente de datos para realizar uniones o editar el esquema.
4. Haz clic en la hoja Bloc de notas.
5. Desde el panel Datos, cree carpetas, organice jerarquías, cambie el nombre de campos y alias o actualice los metadatos que se guardan con la fuente de datos publicada.
6. Arrastre y suelte campos en el Bloc de notas para asegurarse de que los cambios funcionen como se esperaba.
7. Haga clic en Publicar.

Al igual que con los libros de trabajo, también puede Publicar como, si desea hacer una copia de la fuente de datos.

**Nota:** Los espacios personales no admiten fuentes de datos publicadas.

## Revertir cambios

Para volver a la última versión de la fuente de datos publicada:

1. Navegue hasta la fuente de datos que desea revertir.
2. Haga clic en Archivo.
3. Elija Revertir a publicado.

![Menú desplegable Archivo, opción Revertir a publicado](/tableau/current/es-es/public/desktop/es-es/Img/revert_to_published.png)

Esto vuelve a la última versión publicada de esa fuente de datos.

## Comprender las conexiones admitidas

La edición de fuentes de datos publicadas no admite fuentes de datos que usen contraseñas insertadas en Tableau Cloud y Tableau Server.

Además, la página Fuente de datos no está disponible para los tipos de conexión de fuentes de datos publicados que no son compatibles, incluidos, entre otros, los tipos de archivo .hyper.Para ver qué tipos de conexión son compatibles, consulte [Creators: conectarse a datos en Internet](https://help.tableau.com/current/public/desktop/es-es/creator_connect.htm).

## Más información sobre los permisos

Para editar una fuente de datos publicada, necesitará una licencia Creator que tenga permisos Guardar o Guardar como para las fuentes de datos en la carpeta respectiva.Para obtener más información, consulte [Permisos](https://help.tableau.com/current/online/es-es/permissions.htm).

## Editar fuentes de datos publicadas por un flujo

Si realiza ediciones en una fuente de datos que fue publicada por un flujo, los cambios se sobrescribirán durante el siguiente flujo programado.En su lugar, edite la fuente de datos en el flujo.Para obtener más información, consulte [Publicar un flujo en Tableau Server o Tableau Cloud](https://help.tableau.com/current/prep/es-es/prep_conductor_publish_flow.htm).