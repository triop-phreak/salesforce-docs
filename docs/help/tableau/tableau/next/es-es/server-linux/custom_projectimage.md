---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 311f70f32ac0badf69ac95bab17f58538dacaaba5e5e384727f9403f604f5c9a
title: Añadir una imagen de proyecto
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/server-linux/custom_projectimage.md
canonical_url: https://help.tableau.com/v0.0/server-linux/es-es/custom_projectimage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef3b71fedfbd1b5757abbc09d01d4b150bddad44cb1e7361af0f4ea7076416b1
description: Add a project image thumbnail to help users find projects on Tableau Cloud.
---
[Saltar al contenido principal](#main-content)

# Añadir una imagen de proyecto

Para ayudarle a distinguir los proyectos que gestione en Tableau Server (y ayudar a los usuarios a encontrarlos), puede añadir una imagen, que aparecerá en la miniatura. La imagen debe cumplir los siguientes requisitos:

- La imagen debe ser accesible utilizando el protocolo HTTPS. El directorio de red compartido y los protocolos relacionados (UNC, SMB, AFP, NFS, etc.) no son compatibles. El protocolo HTTP para imágenes de proyecto no es compatible con Google Chrome.
- Todos los usuarios que accedan al proyecto deben tener, como mínimo, permiso de "solo lectura" para la imagen de destino.
- La imagen debe tener el formato común de Internet: .jpg, .png o .gif.

![Página de exploración personalizada con proyectos ordenados en TI, Desarrollo, Soluciones para clientes y Estadísticas.](/tableau/next/es-es/server-linux/es-es/Img/custom_projectimage.png)

## Establecer una imagen de proyecto

1. Inicie sesión en un sitio en Tableau Server. En la lista de Proyectos de nivel superior a la que tiene acceso, seleccione el proyecto que desea actualizar o navegue hasta él. En este ejemplo, añadiremos una imagen a la carpeta del proyecto Statistics.
    
    Si no sabe dónde encontrar un proyecto secundario, utilice la lista desplegable Explorar y seleccione Todos los proyectos.
2. Haga clic en el icono Detalles (i) para abrir el cuadro de diálogo Detalles del proyecto y, a continuación, haga clic en Editar.
    
    ![Página de detalles del proyecto que muestra el propietario, la fecha de creación y opciones para editar, cambiar el propietario y eliminar el proyecto.](/tableau/next/es-es/server-linux/es-es/Img/custom_projectimage_2.png)
3. En el campo Acerca de, puede introducir una descripción para su proyecto (opcional), por ejemplo, "Estadísticas globales y de EE. UU." Al final de la descripción del proyecto, añada la URL de su imagen utilizando la sintaxis siguiente:
    
    `!http://www.example.com/image.png!`
    
    ![Página de detalles del proyecto que muestra estadísticas globales y de EE. UU. con opciones para detalles y edición del proyecto.](/tableau/next/es-es/server-linux/es-es/Img/custom_projectimage_3.png)
    
    Seleccione Mostrar sugerencias de formato para ver cómo puede dar formato al texto de descripción.
    
    **Nota:** No es posible cambiar el tamaño ni definir la posición de las imágenes incrustadas en las descripciones del proyecto. El tamaño recomendado es 300 x 184 píxeles. Las imágenes que no sean de 300 x 184 píxeles pueden estirarse, reducirse o recortarse para ajustarse al ancho de la miniatura. Además, deben añadirse al final de la descripción del proyecto y encerrarse en **!** (signos de exclamación), de lo contrario no se mostrarán como miniaturas.
4. Haga clic en Guardar.
    
    ![Página de exploración personalizada con proyectos ordenados en TI, Desarrollo, Soluciones para clientes y Estadísticas.](/tableau/next/es-es/server-linux/es-es/Img/custom_projectimage_4.png)