---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 47529b276fdb17af8c1690e78426a76950eae52e90ce07ae8db699e5918e109c
title: Usar parámetros para que las vistas sean más interactivas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/changing-views-using-parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/changing-views-using-parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a8502ea84d1f08eba55038dcee0daf6ea3a3bf8c32e462b20e0405d1a2091dd
description: Use parameters and calculated fields to let viewers interactively change what a view displays.
products:
  - Tableau Desktop
  - Tableau Public
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Usar parámetros para que las vistas sean más interactivas

Los parámetros son útiles si desea añadir interactividad y flexibilidad a un informe, o bien para experimentar con escenarios hipotéticos. Imagínese que no tiene claro qué campos desea incluir en la vista o qué disposición iría mejor para los visores. Puede incorporar parámetros en la vista para que los visores puedan elegir cómo quieren consultar los datos.

Cuando se utilizan parámetros, es necesario vincularlos a la vista de alguna manera:

- Puede utilizar parámetros en cálculos y campos calculados que se utilizan en la vista.
- Puede visualizar el control de parámetros en la vista para que los usuarios seleccionen parámetros.
- Puede hacer referencia a parámetros en [acciones de parámetro](https://help.tableau.com/current/public/desktop/es-es/actions_parameters.htm).

Antes de comenzar, seleccione los campos que quiere que sean interactivos. Por ejemplo, puede permitir a los usuarios ver las categorías de una dimensión por color, o bien ver datos de ventas durante un período de tiempo que elijan, etc. En este ejemplo se configura una tabla donde los usuarios pueden seleccionar las dimensiones que desean mostrar en las columnas y filas.

**Mire un vídeo:** Para ver una presentación detallada, vea [Parámetros | ¡Los lugares que hay por descubrir!](https://youtu.be/Xk9HnpmWtsU) (45 minutos).  
  
**Más información**: consulte [Use Parameters to Add Multiple Views to Your Viz](http://www.tableau.com/es-es/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) (en inglés) en el [blog](https://www.tableau.com/es-es/about/blog) de Tableau y varios temas prácticos sobre cómo utilizar los parámetros en el sitio web [Data School](https://www.thedataschool.co.uk/) (en inglés).

## Crear los parámetros

Estos pasos utilizan el libro de trabajo de muestra de Supertienda para crear nuevos parámetros.

1. Abra Tableau Desktop y abra el libro de trabajo de ejemplo “Supertienda”.
2. En el panel Datos, haga clic en la flecha desplegable en la esquina superior derecha y seleccione Crear parámetro.
3. En el cuadro de diálogo Crear parámetro, siga estos pasos:

1. Asigne un nombre al parámetro para que los visores puedan identificar el cambio que realizará. En este ejemplo se usa **Seleccionar encabezado de columna 1**.
2. En **Tipo de datos**, seleccione **Cadena**.
3. En **Valores permitidos**, seleccione **Lista**, escriba **Ninguno** como el primer valor de la lista y, a continuación, presione **Entrar**.
4. Para completar la lista, escriba los nombres de los campos de dimensión adicionales que quiera exponer mediante el parámetro.
    
    **Nota:** En este ejemplo se usan los campos Nombre de cliente, Segmento de cliente, Región, Departamento y Categoría. Todos estos campos son dimensiones del mismo tipo de datos (cadena). Si quiere incluir una medida como ganancias en esta lista, una opción sería convertirla a un valor de cadena. Esto debe hacerse al crear el campo calculado, mediante la función `STR()`. En este artículo solo se describe una situación con un solo tipo de datos.
    
    Los alias predeterminados de **Mostrar como** se corresponden con el nombre del campo y para este ejercicio no es necesario que los modifique.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/change-view-parameters-DPV.png)
5. Haga clic en **Aceptar** para volver al cuadro de diálogo Campo calculado.

5. Repita el paso anterior para crear los parámetros adicionales siguientes:
    
    - Seleccionar encabezado de columna 2
    - Seleccionar encabezado de fila 1
    - Seleccionar encabezado de fila 2
    
    **Consejo:** En lugar de escribir todos los valores de la lista, haga clic en **Agregar valores desde > Parámetros** para agregarlos desde **Seleccionar encabezado de columna 1**.

## Crear los campos calculados

Estos pasos usan el ejemplo Superstore para crear los campos calculados que se usarán con sus parámetros.

1. En el panel Datos, haga clic en la flecha desplegable en la esquina superior derecha, y seleccione Crear Campo calculado.
2. En el cuadro de diálogo Campo calculado, en Nombre, escriba Categoría de la columna 1.
3. En el cuadro de diálogo Campo calculado, en **Fórmula**, agregue el cálculo siguiente:
    
    `CASE [Select Column 1 Heading]   WHEN 'Customer Name' THEN [Customer Name]   WHEN 'Customer Segment' THEN [Customer Segment]   WHEN 'Region' THEN [Region]   WHEN 'Department' THEN [Department]   WHEN 'Category' THEN [Category]   ELSE ''   END`
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/change-views-parameters2.png)
    
    Confirme que el mensaje de estado indica que la fórmula es válida y haga clic en **Aceptar**.
    
    **Nota:** ELSE hace referencia al valor **Ninguno** que se incluyó en el parámetro e indica una cadena vacía.
4. Cree tres campos calculados adicionales, uno por cada parámetro adicional que haya creado:
    
    | Nombre del parámetro | Nombre del campo calculado |
    | --- | --- |
    | Seleccionar encabezado de columna 2 | Categoría de columna 2 |
    | Seleccionar encabezado de fila 1 | Categoría de fila 1 |
    | Seleccionar encabezado de fila 2 | Categoría de fila 2 |
    
    La fórmula básica para cada campo calculado es la misma que en el paso anterior, excepto que hace referencia a un parámetro distinto en cada `statement.` `CASE`.

## Permitir a los visores interactuar con vistas

Ahora, exponga el control de parámetro para que los usuarios puedan seleccionar las categorías que quieran mostrar.

1. Realice estos pasos por cada parámetro que haya creado:
    
    En Parámetros, haga clic con el botón derecho en el parámetro y seleccione **Mostrar control de parámetro**.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/change-views-parameters4.png)
2. En el panel Datos, arrastre los campos calculados que creó anteriormente hasta los estantes Columnas y Filas.
3. Arrastre una medida desde el panel Datos hasta la vista. En este ejemplo, **Ventas** se ha colocado sobre **Etiqueta** en la tarjeta Marcas.
4. Para comprobar los parámetros, seleccione los campos en los controles de parámetros.
    
    **Sugerencias:**
    
    - Ordene alfabéticamente los campos dinámicos de dimensión.
    - Oculte las etiquetas de campo de las filas y columnas.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/change-views-parameters5.png)
5. Restablezca todos los parámetros a **Ninguno** y publique el libro de trabajo en Tableau Server.
    
    ![](/tableau/current/es-es/public/desktop/es-es/Img/change-views-parameters6.png)
    
    Los visores pueden crear sus propios informes, guardar la configuración de parámetros y compartir vistas con otros usuarios.

## Información adicional

Para obtener información sobre cómo crear vistas de manera dinámica, consulte [Swap Measures Using Parameters](https://help.tableau.com/current/pro/desktop/es-es/parameters_swap.htm) (Intercambiar medidas mediante parámetros).

Para obtener más información sobre las distintas áreas de la interfaz de Tableau en las que se pueden crear e incorporar parámetros, consulte [Crear parámetros](https://help.tableau.com/current/public/desktop/es-es/parameters_create.htm) y los temas relacionados en la ayuda de Tableau.

**Exención de responsabilidad**: en este tema se incluye información sobre los parámetros de un blog de terceros, [The Information Lab: Data School](http://www.thedataschool.co.uk/blog/). Tenga en cuenta que, aunque intentamos en la medida de lo posible que las referencias a contenido de terceros sean precisas, es posible que la información que proporcionamos aquí cambie sin previo aviso cuando se produzcan cambios en los sitios web.