---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67666f42ff9e4764310f93a9a9db8434886fb2b91afac151c0beb2a942ef9caf
title: Acciones y dashboards
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/actions_dashboards.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/actions_dashboards.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50564f9f06e548e8493c0a1e8399d50500c2b2283105a6ecfe6675742b4c4950
description: Configure dashboard actions to filter views, navigate sheets, and embed web pages from user interactions.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Acciones y dashboards

Ya que un dashboard puede contener numerosas vistas, un filtro o una acción de resalto pueden tener una repercusión considerable.Los dashboards también pueden contener objetos de página web, que se pueden dirigir con acciones de URL interactivas.

## Utilizar una vista para filtrar otras vistas de un dashboard

Imagínese que tiene un dashboard que contiene tres vistas relacionadas con la rentabilidad: un mapa, un gráfico de barras y una tabla de nombres de cliente.Puede usar una acción de filtro para que una de las vistas del dashboard (por ejemplo, el mapa) controle la acción de filtro.Cuando los usuarios seleccionen una región del mapa, los datos de las otras vistas se filtrarán y solo se mostrarán los de esa región.

1. En el dashboard, seleccione la vista que desee utilizar como filtro.
2. En el menú contextual de la vista, seleccione Usar como filtro.Puede efectuar la misma acción haciendo clic en el icono de Usar como filtro (![Un icono de filtro.](/tableau/current/es-es/public/desktop/es-es/Img/action_dashboards3.png)).

![Un mapa del noreste de Estados Unidos en Tableau con estados codificados por colores azul y naranja que se muestran con la opción de usarlos como filtro.](/tableau/current/es-es/public/desktop/es-es/Img/action_dashboards4.png)

También puede utilizar acciones de filtro para filtrar los datos en un dashboard cuando estos provienen de varias fuentes de datos.Para obtener más información, consulte [Filtrar en varias fuentes de datos mediante un parámetro](http://kb.tableau.com/articles/howto/filter-multiple-data-sources-using-parameter?lang=es-es) en la Base de conocimiento de Tableau.

Para obtener más información sobre las acciones de filtro, consulte [Acciones de filtro](https://help.tableau.com/current/public/desktop/es-es/actions_filter.htm).

## Utilizar varias vistas para filtrar otras vistas de un dashboard

De igual forma que puede utilizar una vista para filtrar otras vistas de un dashboard, también puede utilizar varias vistas como filtro.El truco está en no solo utilizar estas vistas como filtros, sino en evitar que se filtren ellas mismas.

1. Cree o abra un dashboard que contenga como mínimo tres vistas.
    
    ![Un mapa de Estados Unidos muestra las ganancias totales por estado, mientras que una tabla enumera los 25 principales clientes por ganancias.](/tableau/current/es-es/public/desktop/es-es/Img/actions_dashboard_multifilter1.png)
2. Seleccione la primera vista que desee utilizar como filtro (por ejemplo, un mapa) y, en el menú contextual correspondiente, seleccione Usar como filtro.
    
    ![Una lista de opciones para una capa de mapa en un dashboard, incluidas las opciones para usar como filtro, mostrar control de página y ver barra de herramientas.](/tableau/current/es-es/public/desktop/es-es/Img/actions_dashboard_multifilter2.png)
3. Vuelva a abrir el menú contextual de la vista y seleccione Ignorar acciones.De esta forma se garantiza que el resto de las acciones de filtro (incluida la que creará a continuación) no afecten a esta vista.
    
    ![Una lista de opciones para un mapa en un dashboard, incluidas las opciones para usar como filtro, mostrar control de página y ver barra de herramientas, con Ignorar acciones resaltada.](/tableau/current/es-es/public/desktop/es-es/Img/actions_dashboard_multifilter3.png)
4. Repita los pasos 2 y 3 para cualquier otra vista que desee utilizar como filtro.

A continuación, si se seleccionan marcas en una vista de control, los datos se filtran en una o varias vistas de detalles (sin que afecte a ninguna otra vista de control).

![Se muestra un dashboard con un mapa de los Estados Unidos con Illinois resaltado y un cuadro de llamada que proporciona información del cliente filtrada por ese estado.](/tableau/current/es-es/public/desktop/es-es/Img/actions_dashboard_multifilter4.png)

## Navegar de una vista a otra vista, a un dashboard o a una historia

La acción Ir a la hoja permite a los usuarios cambiar rápidamente a una hoja relacionada seleccionando una marca o un elemento de menú de descripción emergente.

**Nota:** Para navegar directamente de un dashboard a otro sin que los usuarios tengan que interactuar con los datos, valore la posibilidad de usar el [objeto Navegación](https://help.tableau.com/current/public/desktop/es-es/dashboards_create.htm#Add_objects).

1. En el dashboard, seleccione Dashboard > Acciones.
2. En el cuadro de diálogo Acciones, haga clic en Añadir acción y seleccione Ir a la hoja.
    
    ![Cuadro de diálogo Acciones con opción Ir a la hoja.](/tableau/current/es-es/public/desktop/es-es/Img/go-to-sheet-action-1.png)
3. Especifique un nombre para la acción.Si opta por ejecutar la acción con un menú de descripción emergente, el nombre que especifique aquí será el que muestre la descripción emergente.
    
    ![Cuadro de diálogo Agregar opción de navegación de hoja.](/tableau/current/es-es/public/desktop/es-es/Img/go-to-sheet-action.png)
4. Seleccione una hoja de origen que iniciará la acción.
5. Seleccione cómo ejecutarán la acción los usuarios que consulten el dashboard.Seleccionar o Menú son las mejores opciones para una acción de navegación.
    
    Si elige Seleccionar, puede escoger la opción Selección individual solamente para que los usuarios no salgan de la vista al seleccionar varias marcas.
6. Para la hoja de destino, seleccione el destino de navegación que aparecerá cuando los usuarios hagan clic en marcas o elementos de menú de descripción emergente en la hoja de origen.A continuación, haga clic en Aceptar.

## Mostrar de forma interactiva una página web dentro de un dashboard (Crear en Tableau Desktop)

Para mostrar información interactiva desde Internet dentro de un dashboard, puede usar una acción de dirección URL con un objeto de página web.Por ejemplo, imagínese que tiene un dashboard en el que se muestran las ganancias por país.Además de mostrar los datos de las ganancias en el dashboard, también quiere que se visualice información complementaria sobre los países desde un sitio web.

**Sugerencia:** para organizar y destinar varios objetos de página web en un dashboard, [cambie su nombre](https://help.tableau.com/current/public/desktop/es-es/dashboards_organize_floatingandtiled.htm#Rename).

1. Arrastre un objeto de página web al dashboard e introduzca una dirección URL.
    
    ![Menú de objetos del dashboard con página web resaltada.](/tableau/current/es-es/public/desktop/es-es/Img/actions_dashboard_urlaction4.png)
2. En el dashboard, seleccione Dashboard > Acciones.
3. En el cuadro de diálogo Acciones, haga clic en Añadir acción y seleccione Ir a la URL.
4. Especifique un nombre para el enlace.Si opta por ejecutar la acción con un menú, como una opción de menú de una descripción emergente, el nombre que especifique aquí será el que se mostrará.
    
    ![Agregue una acción URL al dashboard con un cuadro de ingreso de texto para nombrar la acción.](/tableau/current/es-es/public/desktop/es-es/Img/actions_dashboard_urlaction1.png)
5. En Hojas de origen, seleccione la vista o la fuente de datos que iniciará la acción.Por ejemplo, si quiere que la acción se inicie cuando un usuario haga clic en un vínculo de la descripción emergente de un mapa, seleccione la vista de mapa.
6. Seleccione si los usuarios que consulten el dashboard ejecutarán la acción situando el cursor sobre ella, seleccionándola o mediante un menú.Para obtener más información, consulte [Ejecutar acciones](https://help.tableau.com/current/public/desktop/es-es/actions_running.htm).
7. Escriba la dirección URL, empezando con el prefijo http:// o https:// (por ejemplo, `http://www.example.com`).
    
    Puede utilizar valores de campo como parámetros en la dirección URL.Por ejemplo, si País es un campo que usa una vista en el dashboard, puede usar `<Country>` como parámetro en la dirección URL.Para obtener más información, consulte [Acciones de URL](https://help.tableau.com/current/public/desktop/es-es/actions_url.htm).
    
    ![Acción de agregar URL en el dashboard con cuadro de entrada de texto para insertar la URL.](/tableau/current/es-es/public/desktop/es-es/Img/actions_dashboard_urlaction3.png)
8. En Destino de URL, seleccione Objeto de página web y seleccione el objeto que creó en el paso 1.
    
    Cuando inicie la acción, se cargará automáticamente una página web en el dashboard, en lugar de abrirse otra ventana del navegador.
    
    ![Dashboard con un enlace a una página web que dirige a la entrada de Wikipedia sobre Brasil.](/tableau/current/es-es/public/desktop/es-es/Img/dashboard2.png)