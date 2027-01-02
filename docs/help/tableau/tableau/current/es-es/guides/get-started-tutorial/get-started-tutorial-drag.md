---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 173380c2d31688395dc6408322cfbf4aa14bdd88b3b2019dc6999f2748d18c03
title: "Paso 2: Arrastrar y soltar para echar un primer vistazo"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/get-started-tutorial/get-started-tutorial-drag.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-drag.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f02ad345ab56b2a759252cea081605f25f52216ec148a944ae33cdea10e96bc2
description: "Tutorial step 2: drag and drop fields to build visualizations and take a first look at your data."
---
[Saltar al contenido principal](#main-content)

# Paso 2: Arrastrar y soltar para echar un primer vistazo

## Crear una vista

Se dispone a detectar las principales áreas que necesitan mejorar, ¿pero por dónde empezar?Con datos de cuatro años, decide explorar los datos de ventas generales para ver qué encuentra.Comience creando un gráfico sencillo.

Para ver los recursos y vídeos relacionados, consulte [Navegar por el espacio de trabajo en Tableau Desktop](https://www.tableau.com/es-es/learn/tutorials/on-demand/navigating-workspace-tableau-desktop).

Más información: Términos en esta sección

<table class="table--plain"><colgroup><col style="width: 194px;"><col style="width: 677px;"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Término</b></td><td class="BodyD-Column1-Body1"><b>Descripción</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">Agregación vs. granularidad</td><td class="BodyD-Column1-Body2"><p>Las agregaciones son la manera en la que los datos cuantitativos a nivel de fila se acumulan hasta una categoría superior, como la <i>suma</i> de las ventas o el <i>promedio</i> de ganancias.Tableau hace esto automáticamente para que pueda desglosar los datos al nivel de detalle con el que desea trabajar.</p><p>Por granularidad se entiende el nivel de detalle de los datos (por ejemplo, las fechas pueden tener una granularidad de días, meses, años, etc.).</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">Dimensión frente a medida</td><td class="BodyD-Column1-Body1"><p>Las dimensiones son datos cualitativos, como un nombre o una fecha.De manera predeterminada, Tableau clasifica automáticamente como dimensiones aquellos datos que contienen información cualitativa o categórica, como por ejemplo, cualquier campo con texto o valores booleanos (verdadero o falso).Estos campos suelen mostrarse como encabezados de columnas para filas de datos, como Customer Name o Order Date, además de definir el nivel de granularidad que aparece en la vista.</p><p>Las medidas son datos numéricos cuantitativos.De manera predeterminada, Tableau considera medidas cualquier campo que contenga este tipo de datos, como por ejemplo, transacciones de ventas o ganancias.Los datos que se clasifican como medidas se pueden agregar en función de una dimensión dada, como por ejemplo, <i>ventas totales por región</i>, donde <i>Ventas</i> es la medida, <i>Total</i> (o Suma) es la agregación y <i>Región</i> es la dimensión.</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">Diferencias entre continuo y discreto</td><td class="BodyA-Column1-Body2"><p>Los campos continuos pueden contener un número infinito de valores.Puede tratarse de un rango de valores, como las ventas dentro de un determinado intervalo de fechas o cantidades.Los campos continuos aparecen de color verde en Tableau.</p><p>Los campos discretos contienen un número finito de valores, como Country, State o Customer Name.Los campos discretos aparecen de color azul en Tableau.</p></td></tr></tbody></table>

**Más información sobre dimensiones y medidas** en la [Biblioteca de aprendizaje](https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-next.htm).

Más información: Controles y elementos del área de trabajo de Tableau

En esta sección, arrastrará campos a los estantes de Columnas y Filas y también trabajará con la tarjeta Marcas.En la imagen siguiente se identifican algunos controles y elementos que utilizará en el área de trabajo.

![Una descripción general de los elementos del espacio de trabajo](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Drag28.png)

<table class="table--plain"><colgroup><col style="width: 306px;"><col></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>Elemento</b></td><td class="BodyD-Column1-Body1"><b>Descripción</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p style="font-weight: normal;"><b>A</b>Deshacer</p></td><td class="BodyD-Column1-Body2"><p>Con Tableau, tiene libertad para experimentar con los datos.Siempre puede volver donde empezó con el botón <span class="uicontrol">Deshacer</span>.Utilice este botón para revertir la última acción realizada en el libro de trabajo.</p><p>Puede deshacer una cantidad ilimitada de veces y volver a la última vez que abrió el libro de trabajo, incluso después de haber guardado.<br></p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><p><b>B</b>Panel de datos</p></td><td class="BodyD-Column1-Body1"><p>Muestra el nombre de la fuente de datos incluida en la vista y los campos disponibles.Los campos se pueden agrupar en función de su tabla de origen o por carpeta.</p><p><b>Más información sobre el panel Datos</b> en la <a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-next.htm">Biblioteca de aprendizaje</a>.</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p><b>C</b> and <b>D</b>Tarjetas y estantes</p></td><td class="BodyD-Column1-Body2"><p>Las tarjetas son contenedores para los distintos controles que están disponibles en Tableau.Los estantes son un tipo de control de tarjeta.Al arrastrar campos del panel Datos a los estantes Columnas o Filas, los datos se agregan como una columna o una fila en los ejes de la vista.</p><p>Al arrastrar campos del panel Datos a la tarjeta Marcas, puede controlar propiedades visuales como tipo, color, tamaño, forma y mucho más.Esta acción afectará solamente a las marcas de la vista; los ejes no cambian.</p><p><b>Más información sobre tarjetas y estantes</b> en la <a href="https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-next.htm">Biblioteca de aprendizaje</a>.</p></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><p><b>E</b>Ocultar o mostrar tarjetas</p></td><td class="BodyA-Column1-Body1"><p>¿Ha ocultado una tarjeta sin querer y ahora la necesita?No hay problema.Casi todo el contenido del área de trabajo de Tableau se puede activar o desactivar para proporcionar el máximo espacio para crear sus visualizaciones.</p><p>Para mostrar u ocultar tarjetas como <span class="uicontrol">Páginas</span>, <span class="uicontrol">Filtros</span> o <span class="uicontrol">Leyendas</span>, haga clic en la flecha desplegable del botón <span class="uicontrol">Ocultar o mostrar tarjetas</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/es-es/Img/gs_Drag30.png" alt="Icono de Mostrar/Ocultar tarjetas"> en la barra de herramientas o active la marca de verificación para la tarjeta.</p><p>Incluso puede contraer el panel <b>Datos y análisis</b> a la esquina inferior izquierda del área de trabajo haciendo clic en el botón <span class="uicontrol">Minimizar</span><img src="https://help.tableau.com/current/guides/get-started-tutorial/es-es/Img/gs_Drag29.png" alt="Minimizar el panel Datos y análisis"> que se encuentra en la esquina superior izquierda del panel.Vuelva a hacer clic en el botón para restaurar el panel.</p></td></tr></tbody></table>

1. Desde el panel Datos, arrastre **Fecha de pedido** al estante **Columnas**.
    
    **Nota:** Al arrastrar Order Date al estante **Columnas**, Tableau crea una columna para cada año en el conjunto de datos.Debajo de cada columna hay un indicador Abc.Indica que aquí puede arrastrar texto o datos numéricos, como lo que se puede ver en una hoja de cálculo de Excel.Si decide arrastrar Sales a esta área, Tableau crea una tabulación cruzada (como una hoja de cálculo) y muestra el total de ventas para cada año.
2. Desde el panel Datos, arrastre **Sales** al estante **Filas**.
    
    Tableau genera el siguiente gráfico con las ventas acumuladas como una suma (agregadas).Puede ver el total de ventas agregadas para cada año por fecha de pedido.

![Gráfico de líneas que usa Order Date para el estante Columnas y Sum(Sales) para el estante Filas](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Drag1.png)

_Cuando cree una vista por primera vez que incluya el tiempo (en este caso, Order Date), Tableau genera un gráfico de líneas automáticamente._

Este gráfico de líneas muestra que las ventas van bastante bien y parece que aumentan con el tiempo.Es buena información, pero realmente no dice mucho sobre qué productos venden más y si algunos están funcionando mejor que otros.Como acaba de empezar, decide seguir investigando y ver qué más puede averiguar.

Más información: Explorar las opciones

Para cambiar rápidamente el tipo de gráfico, seleccione el menú desplegable en la tarjeta **Marcas**.

Por ejemplo, para un gráfico de áreas, puede seleccionar **Área**.

![Tipos de gráficos enumerados en el menú Marcas](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Drag2.png)

Tableau admite muchos tipos de gráficos distintos, conocidos como tipos de Marca.Para obtener más información, consulte **Más información sobre los tipos de marcas** en la [Biblioteca de aprendizaje](https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-next.htm).

**Nota:** Antes de seguir con el tutorial, asegúrese de revertir el tipo de gráfico a **Automático**.

Compruebe su trabajo. Vea "Crear una vista" en acción

_Haga clic en la imagen para reproducirla._  

**Nota**: Es posible que los detalles de este gif no coincidan exactamente con lo que aparece en su pantalla.

## Refinar la vista

Para obtener información más útil sobre qué productos impulsan las ventas generales, intente agregar más datos.Comience agregando las categorías de producto para observar los totales de ventas de manera distinta.

1. En el panel Datos, arrastre **Category** al estante **Columnas** y colóquela a la derecha de YEAR(Order Date).Puede que tenga que ampliar la jerarquía Producto para ver el campo Categoría.

La vista se actualiza a un gráfico de barras.Al agregar una segunda dimensión discreta a la vista, puede categorizar los datos en fragmentos discretos en lugar de buscar en los datos continuamente a lo largo del tiempo.De este modo, se crea un gráfico de barras que muestra las ventas generales por cada categoría de producto al año.

![Un gráfico de barras que tiene Year(Order Date) y Categoría en el estante Columnas y Sum(Sales) en el estante Filas](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Drag4.png)

Más información: Cambiar la perspectiva

Para mostrar el gráfico de barras horizontalmente, en lugar de verticalmente, haga clic en **Intercambiar filas y columnas** en la barra de herramientas.

**Nota:** deshaga esta acción antes de continuar con el tutorial Introducción.

![Un gráfico de barras que resalta el icono Intercambiar filas y columnas.](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Drag7.png)

Más información: Ver los números

Puede ver o agregar información de punto de datos a la vista.En este ejemplo, esta información muestra los totales de ventas exactos por categoría.

Para ver información sobre cada punto de datos (es decir, la marca) en la vista, sitúe el cursor sobre una de las barras para mostrar una descripción emergente.La descripción emergente muestra los totales de ventas para esa categoría.A continuación se muestra la descripción emergente de la categoría Office Supplies (Suministros de oficina) de 2025:

![Una descripción emergente que muestra las ventas de suministros de oficina en 2021](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Drag5.png)

Para añadir información de punto de datos como etiquetas a la vista, haga clic en **Mostrar etiquetas de marca** en la barra de herramientas.Abajo se muestran las ventas totales para cada año y categoría.

**Nota:** Deshaga esta acción antes de continuar con el tutorial Introducción.

![Un gráfico de barras que resalta el icono Mostrar etiquetas de marcas.](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Drag6.png)

Su vista está quedando muy bien al mostrar las ventas por categoría (Furniture, Office Supplies y Technology).¡Se ha revelado información interesante!

Desde esta vista puede ver que las ventas de muebles (Furniture) crecen más rápido que las del material de oficina (Office Supplies), a pesar de que 2025 fue un año muy bueno para la categoría Office Supplies.Quizás le interese recomendar que su empresa centre los esfuerzos de ventas en los muebles en lugar de hacerlo en el material de oficina.Sin embargo, su empresa vende muchos productos diferentes en estas categorías, por lo que necesita más información antes de hacer una recomendación.

Para responder a esta pregunta, decide ver los productos por subcategoría para detectar qué artículos se venden mejor.Por ejemplo, para la categoría Furniture, desea ver detalles sobre Bookcases, Chairs, Furnishings y Tables.Estos datos pueden ofrecerle más información sobre las ventas y, con ello, sobre la rentabilidad, por lo que no dude en añadir subcategorías al gráfico de barras.

1. Haga doble clic en **Sub-Category** o arrástrela al estante **Columnas**.

**Nota:** Puede arrastrar y soltar o hacer doble clic en un campo para agregarlo a la vista, pero tenga cuidado.Tableau presupone dónde agregar los datos y puede que no los coloque en el lugar que usted esperaba.Siempre tiene la opción de hacer clic en Deshacer para eliminar el campo o arrastrarlo fuera del área donde Tableau lo colocó y empezar de nuevo.

Sub-Category es otro campo discreto.Crea otro encabezado al final de la vista y muestra una barra para cada subcategoría (68 marcas) desglosada por categoría y año.

![Un gráfico de barras que muestra Order Date, la categoría y la subcategoría en el estante Columnas y Sum(Sales) en el estante Filas.](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Drag9.png)

Ahora está llegando a algún lugar, pero son muchos datos para ordenarlos visualmente.En la siguiente sección, aprenderá a agregar colores, filtros y más opciones para centrarse en resultados específicos.

Más información: Utilizar una vista distinta para comparar ventas de productos

Si desea ver cómo contribuyen sus productos a las ventas generales por categoría, Tableau le ofrece otra opción.

Si arrastra la **Sub-Category** a **Color** en la tarjeta Marcas, puede crear un gráfico de barras apiladas con marcas adicionales para cada subcategoría identificada por un único color.Tableau muestra automáticamente una leyenda a la derecha para los valores de subcategoría.

**Nota:** Deshaga esta acción antes de continuar con el tutorial Introducción.

![Un gráfico de barras que muestra Order Date y la categoría del pedido en el estante Columnas, Sum(Sales) en el estante Filas y la subcategoría en el color en la tarjeta Marcas.](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Drag8.png)

Se muestra rápidamente la cantidad de ventas con la que contribuye cada producto al total general para cada categoría y año, e inmediatamente se muestra de un vistazo cuál contribuye más y cuál menos.

Las subcategorías se muestran como barras apiladas en el orden en que están enumeradas en la leyenda, y no en función de cómo caen en el eje Sales.

Por ejemplo, la vista anterior muestra Librerías encima de cada barra de Mobiliario porque las librerías se encuentran por encima de Sillas, Accesorios y Tablas en la leyenda.Las subcategorías se muestran en la leyenda, de modo que puede cambiarlas de sitio y examinar los datos de la manera que tenga más sentido para usted.

En función del tipo de análisis que desee hacer, el gráfico de barras apiladas puede que sea o no el gráfico que necesita.

Compruebe su trabajo. Vea "Refinar la vista" en acción

_Haga clic en la imagen para reproducirla_  

**Nota**: Es posible que los detalles de este gif no coincidan exactamente con lo que aparece en su pantalla.

## Resumen de los pasos

Este paso consistía en conocer los datos y empezar a hacerse preguntas sobre los datos para obtener información útil.Ha aprendido a:

- Crear un gráfico en una vista que le sirva.
- Agregar campos para obtener el nivel de detalle adecuado en la vista.

Ya está listo para empezar a centrarse en los resultados e identificar áreas de interés más específicas.En la siguiente sección, aprenderá a usar filtros y colores para ayudarlo a explorar los datos visualmente.

Continuar con [Paso 3: Centrarse en los resultados](https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-focus.htm).