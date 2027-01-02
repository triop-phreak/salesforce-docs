---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ee9f709e0fe5f26b5f939d07525151fea3d5ebe4e8aebb92168a5d4b54fed08
title: Acciones de parámetro
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/actions_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/actions_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f8c407fe82f37e6159e57fc9bc44591724c69ed92ed1856a6af99c4a42497104
description: Configure parameter actions so users change parameter values by selecting marks in a viz.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Acciones de parámetro

Use acciones de parámetro para permitir que el público cambie un valor de parámetro a través de la interacción directa con una visualización, como hacer clic o seleccionar una marca. Puede utilizar acciones de parámetro con líneas de referencia, cálculos, filtros y consultas SQL, y personalizar la forma en que se muestran los datos en las visualizaciones.

Las acciones de parámetro abren nuevas posibilidades para crear valores y estadísticas de resumen sin utilizar cálculos. Puede configurar acciones de parámetro para permitir a los usuarios seleccionar varias marcas que se agreguen automáticamente en un único valor de parámetro. Por ejemplo, una acción de parámetro podría mostrar AVG(Ventas) o COUNTD(Pedidos) para las marcas seleccionadas.

Para ver ejemplos de cómo se pueden utilizar las acciones de parámetro, consulte [Ejemplos de acciones de parámetro](#Examples).

![Una acción de parámetro muestra los valores AVG(Ventas) o COUNTD(Pedidos) para las marcas seleccionadas.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_actions_overview.gif)

Puede crear acciones de parámetro en Tableau Desktop, Tableau Cloud y Tableau Server.

Al definir una acción de parámetro, esta debe incluir:

- Las hojas de origen a las que se va a aplicar.
- El comportamiento del usuario que lleva a cabo la acción (Situar, Seleccionar o Menú).
- el parámetro de destino, el campo de origen y la agregación correspondiente (si procede).

El parámetro referido en la acción también debe tener alguna referencia en la visualización. Puede hacerlo de diferentes maneras, por ejemplo, haciendo referencia al parámetro en un campo calculado o una línea de referencia empleados en la visualización. También puede crear una vista que utilice un campo de origen al que se haga referencia en la acción de parámetro.

## Pasos generales para crear acciones de parámetro

1. Cree uno o más parámetros. Para obtener más información, consulte [Crear parámetros](https://help.tableau.com/current/public/desktop/es-es/parameters_create.htm).
2. **Opcional**: en función del comportamiento que quiera proporcionar a los usuarios para su análisis, puede que le interese crear un campo calculado que utilice el parámetro. Para obtener más información sobre cómo crear campos calculados, consulte [Crear un campo calculado](https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_create.htm#Create).
3. Construya una visualización que haga uso de las acciones de parámetro.
    
    Por ejemplo, si ha creado un campo calculado que utiliza el parámetro, cree la vista con ese campo calculado. O bien arrastre a la vista un campo que piense vincular al parámetro.
4. Cree una [acción de parámetro](#Create) que utilice un parámetro. Puede crear varias acciones de parámetro para distintos propósitos. La acción del parámetro debe hacer referencia al nombre de hoja de la visualización, el nombre del parámetro y el campo de origen con el que se asociará el parámetro.
5. Pruebe la acción de parámetro y ajuste su configuración según convenga para conseguir el comportamiento que quiere que experimente su audiencia.

**Nota:** Es útil entender cómo se pueden utilizar los parámetros en Tableau antes de empezar a utilizarlos en acciones de parámetro. Para obtener más información:

- Lea el tema de ayuda [Crear parámetros](https://help.tableau.com/current/public/desktop/es-es/parameters_create.htm) y los temas de parámetros relacionados.
- Consulte [Use Parameters to Add Multiple Views to Your Viz](http://www.tableau.com/es-es/about/blog/2015/7/lrtt-parameters-alter-your-viz-40767) (en inglés) en el [blog](https://www.tableau.com/es-es/about/blog) de Tableau y varios temas prácticos sobre cómo utilizar los parámetros en el sitio web [Data School](https://www.thedataschool.co.uk/) (en inglés), como [Four Steps to Creating a Parameter](https://www.thedataschool.co.uk/tom-prowse/4-steps-to-creating-a-parameter/).
- Para ver una presentación detallada, consulte [Parámetros | ¡Los lugares que hay por descubrir!](https://youtu.be/Xk9HnpmWtsU) (45 minutos).

## Crear una acción de parámetro

1. En una hoja de trabajo, seleccione Hoja de trabajo > Acciones. En un dashboard, seleccione Dashboard > Acciones.
2. En el cuadro de diálogo Acciones, haga clic en Añadir acción y, a continuación, seleccione Cambiar parámetro.
    
    ![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameter_add.png)
3. En el cuadro de diálogo Acciones, especifique un nombre descriptivo para la acción.
4. Seleccione una hoja o fuente de datos de origen. La hoja actual está seleccionada de forma predeterminada. Si selecciona una fuente de datos o un dashboard, puede seleccionar hojas concretas que pertenezcan a estos.
    
    ![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/parameter-action-update3.png)
5. Seleccione cómo ejecutarán la acción los usuarios.
    
    - Situar: se ejecuta cuando un usuario sitúa el cursor del ratón encima de una marca de la vista. También expone una opción para la acción en la descripción emergente de la marca.
    - Seleccionar: se ejecuta cuando un usuario hace clic en una marca o selecciona varias marcas en la vista.
    - Menú: se ejecuta cuando un usuario hace clic con el botón derecho (macOS: Control+clic) en una marca seleccionada de la vista y selecciona una opción del menú contextual. También expone una opción para la acción en la descripción emergente de la marca.
6. Especifique el parámetro de destino y un campo de origen en Destino. Todos los parámetros del libro de trabajo están disponibles en la lista Parámetro.
    
    Para permitir que los usuarios seleccionen varias marcas que se agregan en un único valor de parámetro, seleccione un tipo de agregación.
    
    **Nota:** Si desea que sus usuarios puedan seleccionar varias marcas, debe seleccionar una agregación. Si la Agregación está establecida en Ninguno y se seleccionan varias marcas que contienen valores diferentes para el campo de origen, la acción de parámetro no se ejecutará.
    
    ![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/parameter-action-update1.png)
    
    La agregación elegida para la acción de parámetro puede ser diferente de la utilizada para ese campo en la vista. Por ejemplo, puede crear una vista que utilice SUM(Ventas), pero establecer el campo de origen Ventas al que se hace referencia en la acción de parámetro de modo que utilice Promedio en la agregación. Tenga en cuenta que si a continuación cambia la agregación del campo Ventas en la vista a AVG(Ventas), deberá actualizar la acción de parámetro para que haga referencia de nuevo al campo Ventas.
7. Especifique lo que ocurrirá cuando se borre la selección.
    
    - Mantener el valor actual: el valor del parámetro actual permanecerá en la vista.
    - Establecer el valor como: el valor del parámetro se revertirá al valor indicado.
    
    ![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/parameter-action-update2.png)
8. Haga clic en Aceptar para guardar los cambios y vuelva a la vista.
9. Pruebe la acción de parámetro interactuando con la visualización. Modifique algunos de los ajustes de la acción para afinar el comportamiento sus necesidades.

## Ejemplos de acciones de parámetro

Los siguientes ejemplos muestran cómo se pueden utilizar las acciones de parámetro, pero no son más que una pequeña muestra de todas las posibilidades. Para seguir la explicación, es útil estar familiarizado con la creación y el uso de parámetros y campos calculados. Para obtener más información, consulte [Crear parámetros](https://help.tableau.com/current/public/desktop/es-es/parameters_create.htm) y [Crear un campo calculado](https://help.tableau.com/current/public/desktop/es-es/calculations_calculatedfields_create.htm#Create).

Para ver más ejemplos de cómo puede utilizar las acciones de parámetro, consulte:

- [Cómo y cuándo utilizar las acciones de parámetro](https://www.tableau.com/es-es/about/blog/2019/5/parameter-actions-extend-interactivity)
- [Acciones de parámetro: Navegador de KPI](https://medium.com/@flymperopoulos/parameter-actions-kpi-navigator-8457b397be25)
- [Acciones de parámetros: comparación anual](https://medium.com/@flymperopoulos/parameter-actions-year-over-year-comparison-320a9a896553)
- [Acciones de parámetros: análisis por capas](https://medium.com/@flymperopoulos/parameter-actions-layered-analysis-5f274728523e)
- [Acciones de parámetro: Concatenación](https://medium.com/@flymperopoulos/parameter-actions-concatenation-e0c9ec82a34e)
- [3 maneras creativas de usar las acciones de parámetros](https://playfairdata.com/3-creative-ways-to-use-tableau-parameter-actions/) del Zen Master de Tableau, Ryan Sleeper, en el sitio web de [PlayfairData](https://playfairdata.com/).
- [Un vistazo a las acciones de parámetro de Tableau](https://vizpainter.com/parameter-actions-in-tableau-2019-2-sneak-peek/) del Zen Master de Tableau, Joshua Milligan, en el sitio web de [VizPainter](https://vizpainter.com/).

### Hacer dinámicas las líneas de referencia

Este ejemplo demuestra cómo se puede utilizar una acción de parámetro para actualizar de forma interactiva una línea de referencia sin necesidad de cálculos.

Las líneas de referencia proporcionan una forma conveniente de comparar valores en una visualización. A continuación, puede utilizar acciones de parámetro para dinamizar las líneas de referencia. Puede asociar la línea de referencia con un parámetro y, a continuación, utilizar una acción de parámetro para hacer el parámetro interactivo. A medida que los usuarios interactúen con la vista, las líneas de referencia se actualizan automáticamente para proporcionar más contexto a los datos.

![Actualizar una acción de parámetro en una visualización.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_reflineupdate.gif)

En esta vista se utilizan los siguientes campos.

![Un gráfico de líneas de series de tiempo muestra el valor de las ventas durante seis meses de manzanas, cítricos y peras en cuatro mercados diferentes.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_fields.png)

Detalles de ejemplo de líneas de referencia dinámicas

1. Cree el parámetro. El parámetro se llama _Threshold_. El tipo de datos se establece en Float.
    
    ![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_reflineparam.png)
2. Cree una línea de referencia que utilice el parámetro Threshold. La etiqueta se establece en Value. La opción Relleno inferior se establece en un color gris claro.

![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_referenceline.png)

4. Cree una acción de parámetro. Esta acción hace referencia al parámetro Threshold y al campo Values. La acción se ejecuta en Situar.
    
    ![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_reflineaction.png)
5. Compruebe la acción de parámetro en la hoja. Al situar el cursor sobre una marca en la vista se actualiza la línea de referencia para ver cómo aparece ese valor en contexto con las otras categorías de datos.
    
    ![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_actions_reflinetest.gif)

### Visualizar una jerarquía selectiva

Este ejemplo demuestra cómo podría utilizar una acción de parámetro a la que hace referencia un campo calculado para permitir que el público controle qué información se muestra en una vista.

![Una acción de parámetro muestra los valores AVG(Ventas) o COUNTD(Pedidos) para las marcas seleccionadas.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_actions_overview.gif)

Un uso común de los parámetros es usarlos para cambiar el valor de entrada en un cálculo. Este ejemplo utiliza un parámetro _ChooseAType_ para el tipo de fruta y un campo calculado _Varieties_ que devuelve las variedades para el tipo de fruta. El campo calculado se ha añadido a la vista en lugar del campo original, _Variedad de fruta_. Los usuarios pueden seleccionar un tipo de fruta utilizando un control de parámetro para modificar el tipo de fruta y las variedades que se visualizan.

![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameter_example_display1.png)

Uso de un parámetro con un cálculo y un control de parámetro para cambiar interactivamente el valor de un parámetro

Esta es una forma de permitir que los usuarios exploren los datos de la vista. Las acciones de parámetro hacen posible este mismo escenario, pero con una funcionalidad y unos beneficios añadidos. Cuando crea una acción de parámetro que actualiza el valor del parámetro en función de la interacción de un usuario con las marcas de la vista:

- La interacción del usuario con la visualización es más natural. Los usuarios pueden permanecer en el flujo de exploración de datos. En lugar de tener que interactuar con un control de parámetro, los usuarios pueden situar el cursor sobre la visualización (o hacen clic en ella) para actualizar el valor del parámetro.
- Si la fuente de datos se actualiza en algún momento futuro y se añaden más valores de tipo y variedad de fruta, estos valores se mostrarán automáticamente en la visualización y estarán disponibles automáticamente para el parámetro.

Para incorporar las acciones de parámetro, este ejemplo utiliza la segunda hoja _(Fruit Type_), que consiste en el nombre de los tipos de fruta. Las dos hojas _(Fruit Type_ y _Varieties_) se combinan en un dashboard _(Fruits_).

Detalles de ejemplo de jerarquía selectiva

1. El libro de trabajo que se muestra en la imagen de arriba utiliza el parámetro _ChooseAType_ y el campo calculado _Varieties_.
    
    El parámetro _ChooseAType_ está configurado para permitir _Todos los valores_.
    
    ![Cuadro de diálogo Editar parámetro con campos para nombre, tipo de datos, valor actual, formato de visualización y valores permitidos.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameter_display5.png)
    
    El campo calculado _Varieties_ hace referencia al parámetro _ChooseAType_ para mostrar los valores del campo _Fruit variety_ en función del valor actual seleccionado para _Fruit Type_.
    
    ![El cuadro de diálogo para crear un campo calculado.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameter_display6.png)
2. El libro de trabajo utiliza una acción de parámetro llamada _Select Fruit_. Para crear la acción de parámetro, el autor hizo clic en una hoja y luego seleccionó Hoja de trabajo > Acciones > Agregar acción > Cambiar parámetro.
    
    La acción utiliza la fuente de datos Fruit. Como tanto el parámetro como el cálculo deben conocer el campo _Fruit type_ para funcionar, es necesario seleccionar las hojas _Fruit Type_ y _Varieties_.
    
    ![Cuadro de diálogo Editar acción de parámetro con opciones para nombrar, elegir la hoja de origen y ejecutar acciones.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameter_display3.png)
    
    El parámetro _ChooseAType_ está asociado al campo _Fruit type_. La acción de parámetro se ejecutará siempre que un usuario sitúe el cursor sobre el texto del tipo de fruta en el dashboard _Fruits_ o en la hoja de _Fruit Type_.
    
    En la hoja _Varieties_, el campo _Fruit type_ está en el estante Filas, pero la opción Mostrar encabezado no está marcada para ese campo con el fin de eliminar la etiqueta de tipo de fruta de esta vista.
    
    ![Un gráfico de líneas muestra el volumen de ventas semanal de cada variedad de fruta.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameter_display4.png)
3. Pruebe la acción de parámetro en el dashboard Fruits. Al situar el cursor sobre el tipo de fruta, se actualiza la vista para mostrar las variedades de esa fruta.
    
    ![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/parameter_actions_display7.gif)

### Visualizar los datos de resumen de las marcas seleccionadas

La obtención de estadísticas de resumen para un subconjunto de datos es una valiosa herramienta analítica. Este ejemplo muestra cómo puede utilizar acciones de parámetro agregadas para marcas seleccionadas con el fin de generar automáticamente datos de resumen.

Esta vista de una hoja llamada Options muestra las variedades de frutas y sus mercados previstos.

![Un gráfico de formas ilustra el precio promedio de varias frutas en diferentes puntos de venta.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_summarydata1.png)

El campo SUM(Valores) debe estar presente en ambas hojas para que el parámetro funcione. SUM(Valores) se coloca en Detalle en la tarjeta Marcas de esta vista.

La vista Opciones anterior funcionará como un selector para esta segunda vista, una gráfica de dispersión que traza el valor total y la cantidad de las mismas marcas. SUM(Valores) se coloca en Filas en esta vista.

![Un diagrama de dispersión que muestra la relación entre el valor y la cantidad de fruta vendida, con codificación de colores para la variedad de fruta y el mercado.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_summarydata2.png)

Se utilizará una acción de parámetro para que las dos vistas funcionen juntas en un dashboard.

![Se utiliza una acción de parámetro para que las dos vistas funcionen juntas en un dashboard.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_summarydata_dashboard.gif)

Detalles de ejemplo de fechas de resumen

1. Cree el parámetro. Este parámetro se denomina _Valor promedio_. El tipo de datos se establece en Float.
    
    ![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_summary_parameter.png)
2. Cree una línea de referencia que utilice el parámetro Valor promedio. La etiqueta se establece en Personalizado con el texto "Valor promedio: <Value>". La opción Línea está configurada en un color marrón.

![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_summary_refline.png)

4. Las dos hojas se combinan en un dashboard. Para crear la acción del parámetro, haga clic en la ficha del dashboard y, a continuación, seleccione Dashboard > Acciones > Agregar acción > Cambiar parámetro.

La acción se llama _Valor promedio_. El parámetro de destino hace referencia al parámetro Valor promedio. El campo de origen se establece en SUM(Valores) (Fruta).

En la configuración para la agregación es donde entra en juego la información estadística de resumen. Seleccionando Promedio, Mediana, Conteo, etc., configura el parámetro para que se actualice con la estadística de su elección.

La agregación se establece en Promedio. Tenga en cuenta también que la agregación para el campo de origen en la vista puede ser diferente de la agregación que utilice para la acción de parámetro.

![](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_summarydata_createaction.png)

También puede crear una acción de resaltado para las marcas seleccionadas en la vista Opciones.

![](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_summarydata_highlightaction.png)

11. Pruebe la acción de parámetro en el dashboard. A medida que selecciona encabezados y marcas, la línea de referencia se actualiza dinámicamente y muestra el promedio de los valores.
    
    ![Ejemplo de acción de parámetro.](/tableau/current/es-es/public/desktop/es-es/Img/actions_parameters_summarydata_test.gif)