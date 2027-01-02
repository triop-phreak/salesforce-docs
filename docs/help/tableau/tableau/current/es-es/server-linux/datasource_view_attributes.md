---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6cee196f391a754dcf77de5d9753b81f2fdb72ac27b097fd476ebd2eac958819
title: Ver atributos de fuentes de datos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/current/server-linux/es-es/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ae16f467f604ee4c015d79debc592854d5d6f604c127696559e8728198e7dee
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[Saltar al contenido principal](#main-content)

# Ver atributos de fuentes de datos

En la sección Contenido del entorno de creación web de Tableau Server puede filtrar la vista para mostrar únicamente fuentes de datos o conexiones y sus atributos.

## Ver fuentes de datos por nombre

Para filtrar por nombre de fuente de datos, en Explorar seleccione Fuentes de datos.

![](/tableau/current/es-es/server-linux/es-es/Img/ds_connect1.png)

Los atributos de la lista de nombres de fuentes de datos son los siguientes:

- **Tipo**: el icono situado junto al nombre de la fuente de datos indica si la fuente de datos está publicada como una conexión en tiempo real (![](/tableau/current/es-es/server-linux/es-es/Img/datasource_icon_published.png)) o una conexión de extracciones (![](/tableau/current/es-es/server-linux/es-es/Img/datasource_icon_extract.png)), o si está insertada en un libro de trabajo (![](/tableau/current/es-es/server-linux/es-es/Img/datasource_icon_embedded.png)).
    
    - Seleccione el nombre de una fuente de datos publicada para abrir la página correspondiente, que contiene pestañas para ver las conexiones y los libros de trabajo conectados.
    - Seleccione el nombre de una fuente de datos incrustada para abrir el libro de trabajo asociado, que contiene pestañas para ver otros datos a los que se conecta.
- Se conecta a: indica el nombre del servidor de bases de datos o el archivo de datos. Podría ser una base de datos externa a Tableau Server, un extracto o una fuente de datos publicada.
- Último extracto o extracto activo: esta columna dice si la conexión a los datos está activa o, si se trata de una conexión a un extracto, cuándo se actualizó el extracto por última vez.

## Ver una lista de conexiones

Para filtrar por tipo de conexión, en la lista Vista, seleccione Conexiones.

![Menú desplegable Mostrar como con opciones para mostrar como fuentes de datos o conexiones.](/tableau/current/es-es/server-linux/es-es/Img/ds_connect2.png)

Los atributos de conexión son los siguientes:

- Se conecta a: indica el nombre del servidor de bases de datos o el archivo de datos. Podría ser una base de datos externa a Tableau Server, un extracto o una fuente de datos publicada.
- Tipo de conexión: se muestra el tipo de datos. **Tableau Server** indica que la conexión se establece con una fuente de datos publicada en el sitio. Por Motor de datos de Tableau se entiende que la fuente de datos tiene un extracto almacenado en el servidor de datos de Tableau.