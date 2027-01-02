---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e16d7fc4461a497e2c4b835a1d2df645f94bcb51faf27d60b13c0e8627d4109b
title: Crear y editar contenido privado en el espacio personal
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/personal_space.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/personal_space.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d7e0c9bcaa7d401b3382124dffae4fadd112555a1b9d9d50d35712cd09e25dfc
description: Save content to a Personal Space on Tableau Cloud or Tableau Server to keep the content private.
---
[Saltar al contenido principal](#main-content)

# Crear y editar contenido privado en el espacio personal

El espacio personal es una ubicación privada para que todos los usuarios Explorer y Creator guarden contenido cuando trabajan en un sitio de Tableau.El contenido guardado en el espacio personal no se puede compartir con otros usuarios se puede mover a un proyecto cuando esté listo para que otros lo vean.Dentro del espacio personal, puede crear un nuevo libro de trabajo o guardar un libro de trabajo en el espacio personal como una copia separada.También puede mover el contenido existente de su propiedad al espacio personal para editarlo y luego regresar a un proyecto más tarde.Los usuarios Explorer pueden descargar libros de trabajo en el espacio personal, incluidos todos los datos incluidos en el libro de trabajo.Las fuentes de datos y los flujos no se pueden guardar en su espacio personal.

## Privacidad en el espacio personal

El contenido guardado en su espacio personal solo es visible para usted y los administradores del sitio.Los administradores del sitio no pueden acceder directamente al espacio personal de ningún usuario ni editar el contenido del espacio personal de otra persona, pero pueden ver y administrar los libros de trabajo del espacio personal.Los libros de trabajo del espacio personal aparecen en los resultados de búsqueda del administrador y como una ubicación de libro de trabajo en la página Explorar.Además, el menú de permisos no está disponible cuando un libro está en el espacio personal porque el libro es privado.

### Tableau Catalog y el espacio personal

A partir de la versión 2019.3, Tableau Catalog está disponible con Data Management para Tableau Server y Tableau Cloud.Para obtener más información, consulte "Acerca de Tableau Catalog" en la ayuda de Tableau Server o Tableau Cloud.

Cuando Tableau Catalog está habilitado en su entorno de trabajo, Catalog indexa la información sobre los libros de trabajo que guarda en su espacio personal.Estos libros de trabajo se incluyen en los recuentos de linaje, sin embargo, solo usted puede ver los libros de trabajo.Además, los usuarios que navegan a través de la herramienta de linaje ven los permisos requeridos en lugar de información sobre libros de trabajo en su espacio personal.

### Herramientas de colaboración

Cuando un libro de trabajo está en el espacio personal, algunas funciones están deshabilitadas, como compartir, métricas, comentarios, alertas y suscripciones.Las alertas y suscripciones existentes para usted continuarán ejecutándose, pero las alertas y suscripciones a otros generarán un error, ya que el contenido ahora es privado.Las métricas no se pueden crear en el espacio personal pero seguirán funcionando si un libro de trabajo conectado se mueve allí.(La funcionalidad heredada Métricas se retiró de Tableau Cloud en febrero de 2024 y Tableau Server en la versión 2024.2. Para obtener más información, consulte [Crear y solucionar problemas de métricas (Retirado)](https://help.tableau.com/current/online/es-es/metrics_create.htm).)

Estas limitaciones se eliminan cuando el libro se mueve o se guarda en otra ubicación.Por ejemplo, si un libro contiene comentarios y se mueve al espacio personal, los comentarios existentes se ocultan.Los comentarios se restauran cuando el libro se mueve a otra ubicación.

### Actualización de extracción en el espacio personal

Para limitar el consumo de recursos, las actualizaciones de extracciones existentes continúan ejecutándose si se han programado, pero no se pueden programar nuevas actualizaciones de extracciones mientras un libro de trabajo está en el espacio personal.

## Buscar contenido en el espacio personal

Puede acceder al espacio personal desde el menú de navegación de la izquierda para ver todo el contenido del espacio personal o crear un nuevo libro de trabajo, y puede guardarlo en el espacio personal al crear o editar un libro de trabajo en cualquier lugar del sitio.

![Pestaña Espacio personal en Tableau Cloud.](/tableau/current/es-es/server-linux/es-es/Img/ps-navigation.png)

![Ruta para publicar un libro de trabajo en su espacio personal.](/tableau/current/es-es/server-linux/es-es/Img/ps-save.png)

También puede ver los libros de trabajo en el espacio personal desde la página Explorar cuando se selecciona Todos los libros de trabajo y puede filtrar hasta conseguir el contenido del espacio personal.

![Menú desplegable de la pestaña Explorar de Tableau Cloud con una lista de libros de trabajo y proyectos.](/tableau/current/es-es/server-linux/es-es/Img/ps-explore.png)

## Publicar un libro de trabajo en el espacio personal

El espacio personal funciona de manera muy similar a un proyecto privado para que pueda publicar un libro de trabajo nuevo o existente de Tableau Cloud, Tableau Server o Tableau Desktop.  

Si el espacio personal está habilitado, los borradores se guardan automáticamente en el espacio personal, independientemente del proyecto en el que se cree el nuevo libro de trabajo.

Si el espacio personal _no_ está habilitado, los borradores de los nuevos libros de trabajo se guardan dentro del proyecto.Sin embargo, si se crea un nuevo libro de trabajo en el proyecto de nivel superior, el borrador no se guarda en ninguna parte.

### Publicar un libro de trabajo en un espacio personal en Tableau Server o Tableau Cloud

1. Con el libro de trabajo abierto, seleccione Archivo > Publciar como.
2. En Ubicación, seleccione Espacio personal.
    
    ![Ruta para publicar un libro de trabajo en su espacio personal.](/tableau/current/es-es/server-linux/es-es/Img/ps-save.png)

**Nota:** Los usuarios Explorer solo pueden guardar libros de trabajo en el espacio personal y es posible que no vean un cuadro de diálogo de selección de ubicación.

### Publicar un libro de trabajo en el espacio personal desde Tableau Desktop

A partir de 2023.1, puede publicar un libro de trabajo en un espacio personal desde Tableau Desktop.

1. Con el libro de trabajo que desea publicar abierto en Tableau Desktop, seleccione Servidor > Publicar libro de trabajo.
2. En Proyecto, seleccione Espacio personal.
3. En Fuentes de datos, seleccione Editar.
4. En la ventana emergente Administrar fuentes de datos en Tipo de publicación, seleccione Insertada en el libro para todas las fuentes de datos.Debe insertar fuentes de datos al publicar desde Tableau Desktop, ya que no puede publicar fuentes de datos por separado en el espacio personal.
5. Rellene el resto de las opciones de publicación como de costumbre.Para obtener más información, consulte [Pasos completos para publicar un libro de trabajo](https://help.tableau.com/current/pro/desktop/es-es/publish_workbooks_howto.htm).

## Mover libros de trabajo al espacio personal

Puede mover un libro existente al espacio personal si es el propietario del libro y hay espacio en su espacio personal.Los límites de almacenamiento del espacio personal los establecen los administradores.

Para mover un libro de trabajo al espacio personal:

- Seleccione un libro de trabajo, luego haga clic en el menú desplegable Acciones.
- Seleccione Mover.
- En Ubicación, seleccione Espacio personal.

**Nota:** Los usuarios Explorer solo pueden guardar libros de trabajo en el espacio personal y es posible que no vean la acción Mover ni el cuadro de diálogo de selección de ubicación.

Para obtener más información, consulte [Realizar acciones](https://help.tableau.com/current/pro/desktop/es-es/qs_content_page.htm#perform-actions) en el tema de ayuda Administrar contenido web.

Cuando mueve un libro de trabajo o una fuente de datos existente al espacio personal, las herramientas como compartir, alertas y suscripciones se ocultan.Las actualizaciones de extracciones existentes continúan ejecutándose si se han programado, pero los usuarios no pueden programar nuevas actualizaciones de extracciones dentro de su espacio personal.

Las suscripciones y alertas existentes también continúan pero no se pueden editar desde el espacio personal y generarán un error si otros usuarios son los destinatarios.Las métricas conectadas existentes seguirán actualizándose, pero la vista conectada no será visible para otros usuarios.

## Mover libros de trabajo desde el espacio personal

Cuando saca un libro de trabajo del espacio personal, las herramientas de colaboración como compartir, alertas y suscripciones se vuelven visibles, y reaparecen los comentarios existentes.