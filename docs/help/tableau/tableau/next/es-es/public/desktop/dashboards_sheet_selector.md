---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6b7633c23300fa6b004bf548416cb8f7092021573977af1d0a75fcda0d75e7e4
title: Crear un menú de selección de hojas para un dashboard
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/es-es/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 44a8da9ccf47ffe817d848f09ae3b6dcddf11a98e4183fef2f1da8b87c0a6cee
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Crear un menú de selección de hojas para un dashboard

Mediante una combinación de un parámetro y un campo calculado, puede crear un menú desplegable que permita a los usuarios seleccionar una vista individual que se expanda automáticamente para rellenar un dashboard.

**Sugerencia:** Para mostrar hojas con botones separados en lugar de un solo menú, utilice los [botones Mostrar/Ocultar](https://help.tableau.com/v0.0/public/desktop/es-es/dashboards_create.htm#Show). Este es un enfoque mucho más simple, aunque cada botón revelará un objeto. Para salir de un panel y abrir una hoja completamente diferente, utilice [Objetos de navegación](https://help.tableau.com/v0.0/public/desktop/es-es/dashboards_create.htm#Add).

![Seleccionar un menú desplegable Ver que muestra las opciones para Todo, Mapa, Gráfico de barras y Gráfico de líneas.](/tableau/next/es-es/public/desktop/es-es/Img/CreatingSheetSelector_Main.png)

1. En una hoja de trabajo individual, haga clic con el botón derecho en un área vacía del panel Datos de la izquierda y seleccione **Crear parámetro**.
    
    ![Crear un parámetro en una hoja de cálculo.](/tableau/next/es-es/public/desktop/es-es/Img/sheet_selector_parameter.png)
2. En el cuadro de diálogo Crear parámetro, siga estos pasos:
    
    - Escriba un nombre que aparecerá por encima del menú, como **Seleccionar una vista**.
    - En Tipo de datos, seleccione **Cadena**.
    - En Valores permitidos, seleccione Lista.
    - En Lista de valores, escriba **Todo** como el primer valor y, a continuación, añada valores con el nombre de cada vista en el dashboard.
        
        ![El cuadro de diálogo Editar parámetro que muestra el campo Nombre.](/tableau/next/es-es/public/desktop/es-es/Img/CreatingSheetSelector_Parameter.png)
3. Haga clic en **Aceptar**.
4. En cualquier hoja, haga clic con el botón derecho en un área vacía del panel Datos de la izquierda y seleccione **Crear campo calculado**.
5. Asigne al cálculo un nombre descriptivo, como Mostrar hoja. En el cuadro de texto de la fórmula, escriba el nombre del parámetro que creó anteriormente. A continuación, haga clic en Aceptar.
    
    ![Un cuadro de diálogo para confirmar la validez de un cálculo.](/tableau/next/es-es/public/desktop/es-es/Img/CreatingSheetSelector_CalcParameter.png)
6. Abra la hoja que tenga previsto añadir al dashboard y, a continuación, arrastre el nuevo cálculo al estante Filtros. A continuación, siga este procedimiento en el cuadro de diálogo de filtro:
    
    - Seleccione **Lista de valores personalizados**.
    - Escriba **Todo** en el cuadro de texto y haga clic en el botón **Añadir elemento**.
    - Escriba el nombre de la vista actual (por ejemplo, “Mapa”) en el cuadro de texto y haga clic en el botón **Añadir elemento**.
    
    Cuando haya terminado, haga clic en Aceptar.
    
    ![El cuadro de diálogo Filtro que muestra el icono Agregar elemento para crear una lista de valores personalizada.](/tableau/next/es-es/public/desktop/es-es/Img/CreatingSheetSelector_FilterBarChart.png)
7. Repita el paso 6 para cada hoja que desee agregar al panel.
8. Seleccione **Dashboard** > **Nuevo dashboard**.
9. En la sección Objetos de la esquina inferior izquierda, arrastre un contenedor de trazados **Vertical** u Horizontal hasta el dashboard.
    
    ![Arrastre objetos a un dashboard.](/tableau/next/es-es/public/desktop/es-es/Img/sheet_selector_layout_container.png)
10. Arrastre cada hoja al contenedor de trazados, identificado mediante el contorno azul oscuro.
    
    ![Arrastrar una hoja de trabajo al dashboard.](/tableau/next/es-es/public/desktop/es-es/Img/sheet_selector_layout_container_addto.png)
11. Para mostrar el selector de hojas, en el menú desplegable de la parte superior de una vista, seleccione Parámetros > \[nombre del parámetro nuevo\].
    
    ![Aplicar un parámetro a un dashboard.](/tableau/next/es-es/public/desktop/es-es/Img/sheet_selector_parameter_apply.png)
12. Para asegurarse de que las vistas seleccionadas rellenen el dashboard, haga lo siguiente:
    
    - En el menú desplegable de la parte superior de cada vista, asegúrese de que _no_ esté seleccionado Fijar anchura.
    - Haga clic con el botón derecho en el área de título de cada vista en el dashboard y seleccione Ocultar título.

El selector de hojas ya está listo. Puede consultar otros ejemplos parecidos en [Usar parámetros para que las vistas sean más interactivas](https://help.tableau.com/v0.0/public/desktop/es-es/changing-views-using-parameters.htm).