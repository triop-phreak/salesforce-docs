---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 83a81e320d636adfc1dc9e1d5664f63a9816f9b423ca1138bae86c904493d7cb
title: Acciones de filtro
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/actions_filter.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/actions_filter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab7b23fa61a328be38539056683ec0329d0f0ddd13be14b3b2e861f1f33eb41c
description: Configure filter actions to pass data values from a source sheet to related target sheets.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Acciones de filtro

Las acciones de filtro envían información entre hojas de trabajo. Normalmente, una acción de filtro envía información desde una marca seleccionada a otra hoja donde se muestra información relacionada. En segundo plano, las acciones de filtro envían valores de datos de los campos de origen relevantes a la hoja de destino como filtros.

Por ejemplo, considere una vista que muestra el precio de venta de casas. Al seleccionar una casa en concreto, una acción de filtro puede mostrar todas las casas comparables en una vista diferente en función del precio de venta y los metros cuadrados.

**Mire un vídeo para ver ejemplos de acciones del mundo real. Las acciones de filtro se tratan en el minuto 2:20.** El vídeo tiene una interfaz de usuario obsoleta y no tiene un libro de trabajo descargable, pero el contenido sigue siendo relevante.

## Crear o editar una acción de filtro

1. Siga uno de estos pasos:
    
    - En una hoja de trabajo, seleccione Hoja de trabajo > Acciones.
    - En un dashboard, seleccione Dashboard > Acciones.
        
        En el menú desplegable de una hoja de dashboard, también puede seleccionar Usar como filtro. En el cuadro de diálogo Acciones, "generado" aparece en los nombres predeterminados de las acciones creadas de este modo.
        
        ![Un menú con opciones para utilizar un gráfico como filtro.](/tableau/current/es-es/pro/desktop/es-es/Img/filter_actions1.png)
2. En el cuadro de diálogo Acciones, haga clic en Agregar acción y seleccione Filtro. O bien, seleccione una acción existente y elija Editar.
    
    ![Ventana de acciones con opciones para agregar, editar o eliminar acciones en una hoja. Se expande el menú Agregar acciones y se selecciona la opción Filtrar.](/tableau/current/es-es/pro/desktop/es-es/Img/filteraction1.png)
3. Especifique un nombre para la acción.
    
    ![Parte del cuadro de diálogo Agregar acción de filtro con el nombre del filtro.](/tableau/current/es-es/pro/desktop/es-es/Img/filteraction2.png)
    
    **Consejo:** Si tiene pensado abrir una acción en un menú de descripción emergente, use un nombre descriptivo de modo que los usuarios entiendan el propósito de la acción. En el menú situado a la derecha del cuadro Nombre, puede [insertar variables que se extraen de los valores de los campos seleccionados](https://help.tableau.com/current/pro/desktop/es-es/actions_fieldvalues_names.htm).
4. Seleccione una hoja o fuente de datos de origen. Si selecciona una fuente de datos o un dashboard, puede seleccionar las hojas individuales desde donde desee abrir la acción.
    
    ![Parte del cuadro de diálogo Agregar acción de filtro con las opciones de Hojas de origen resaltadas.](/tableau/current/es-es/pro/desktop/es-es/Img/filteraction3.png)
5. Especifique cómo se ejecuta la acción:
    
    - Situar: se ejecuta cuando sitúa el ratón sobre las marcas de la vista.
    - Seleccionar: se ejecuta cuando hace clic en las marcas de la vista. Para evitar ejecutar la acción cuando se seleccionan varias marcas, seleccione Selección individual solamente.
    - Menú: se ejecuta cuando hace clic con el botón derecho (en Windows) o presiona Control (en macOS) y hace clic en una marca de la vista y, a continuación, hace clic una opción del menú de descripción emergente.
6. Seleccione una hoja objetivo. Cuando seleccione un dashboard, puede seleccionar una o más hojas dentro de él.
    
    ![Sección Hojas de destino del cuadro de diálogo Agregar acción de filtro.](/tableau/current/es-es/pro/desktop/es-es/Img/filteraction5.png)
7. Especifique lo que ocurre cuando se borra la selección de la vista:
    
    - **Dejar el filtro**: sigue mostrando los resultados filtrados en las hojas objetivo. En el modo de creación web, se etiqueta como Mantener los valores filtrados.
    - **Mostrar todos los valores**: cambia el filtro para incluir todos los valores.
    - **Excluir todos los valores**: cambia el filtro para excluir todos los valores. Esta opción resulta útil al crear dashboards donde solo se muestran algunas hojas si se selecciona un valor en otra hoja.
8. Especifique los datos que desee mostrar en las hojas objetivo. Puede filtrar en Todos los campos o en Campos seleccionados.
9. Si seleccionó Campos seleccionados, haga clic en un menú desplegable de la columna Campo de origen y seleccione un campo. A continuación, seleccione una fuente de datos y un campo de destino.
    
    ![Una tabla con columnas para un campo de origen, una fuente de datos de destino y un campo de destino. Una celda vacía en la tabla se resalta con un texto que dice "Haga clic para agregar".](/tableau/current/es-es/pro/desktop/es-es/Img/filteraction_web.png)
    
    **Nota:** Las acciones de filtro que dependen de una [función de usuario](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_user.htm), por ejemplo, USERNAME(), no funcionarán porque [la seguridad de nivel de fila](https://help.tableau.com/current/pro/desktop/es-es/publish_userfilters.htm) restringe el acceso a los datos.

## Entender los campos de destino disponibles

En el cuadro de diálogo Agregar filtro, los campos disponibles en la lista desplegable del Campo de destino se limitan a los tipos de datos del Campo de origen. Por ejemplo, si selecciona un campo de texto para el origen, solo los campos de texto estarán disponibles como destinos.

Si se conecta a una fuente de datos relacionales, puede agregar vínculos de hojas a través de fuentes de datos incluso si los nombres de campo no corresponden. Por ejemplo, si una fuente de datos tiene un campo Latitud y otra tiene un campo Lat, puede asociar los campos mediante listas emergentes en el cuadro de diálogo Agregar filtro. Al utilizar una fuente de datos multidimensional, la hoja de destino debe utilizar la misma fuente de datos que la hoja de origen; además, los nombres de campo de origen y de destino deben coincidir. En Tableau, solo se admiten fuentes de datos multidimensionales en Windows.