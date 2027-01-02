---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e59363cb6fcca4b66a28d9aeaaeae15486f8a2184fcfaee426dbb58e0fbb727
title: "Paso 7: Crear una historia para presentarla"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/get-started-tutorial/get-started-tutorial-story.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b60c28f5e2abee25e72e3c343a437672b04ae39f4572be2d26d5f9115aa2d152
description: "Tutorial step 7: build a story to present your data discovery process."
---
[Saltar al contenido principal](#main-content)

# Paso 7: Crear una historia para presentarla

Desea compartir sus hallazgos con el resto del equipo. Es posible que, juntos, reconsideren la venta de Machines en North Carolina.

En lugar de tener que adivinar qué información útil le interesa al equipo e incluirla en una presentación, decide crear una historia en Tableau. De este modo, puede explicar a los miembros del equipo el proceso con el que ha descubierto los datos y tendrá la opción de explorar interactivamente los datos para responder a cualquier pregunta que le planteen durante la presentación.

## Crear el primer punto de la historia

Las historias en Tableau son casi como presentaciones de diapositivas. Cada punto de la historia es esencialmente una diapositiva independiente en una presentación. Y, a diferencia de un dashboard, cada punto de la historia puede mostrar la misma visualización o dashboard con un estado independiente. ¿No estás seguro de lo que eso significa? Siga las instrucciones a continuación y debería quedar claro.

Para la presentación, empezará con una introducción.

1. Haga clic en el botón **Nueva historia**.
![Icono de nueva historia](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Story1.png)

Se muestra un espacio en blanco con el siguiente mensaje: “Arrastre una hoja aquí”. Aquí creará el primer punto de la historia.

Las historias en blanco se parecen mucho a los dashboards en blanco. Y como un dashboard, puede arrastrar hojas de trabajo para presentarlas. En una historia, también puede arrastrar dashboards a la presentación.

5. En el panel Historia, arrastre la hoja de trabajo **Sales in the South** a la vista.
6. Agregue un subtítulo, como "Sales and profit by year". Para hacerlo, edite el texto en el cuadro gris situado sobre la hoja de trabajo.
    
    ![La hoja Ventas en el sur mostrada en una historia](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Story2.png)

Este punto de la historia será una forma útil de poner al corriente a los asistentes.

Pero quiere contar una historia sobre la venta de Machines en North Carolina, así que es el momento centrarse en esos datos.

## Resaltar las ventas de Machines

Para llegar hasta Machines, puede aprovechar el filtro Sub-Category que se incluye en el gráfico de barras Sales in the South.

1. En el panel **Historia**, en Nuevo punto de la historia, haga clic en **Duplicar** para duplicar el primer punto de la historia.
    
    Siga trabajando donde lo dejó, pero no olvide que el primer punto de la historia será exactamente como lo dejó. En este nuevo punto de la historia, puede cambiar los filtros y otros elementos interactivos sin cambiar el primer punto de la historia ni la visualización subyacente.
2. Puesto que sabe que va a contar una historia sobre Machines, en el filtro Sub-Category, desactive la selección para **(Todos)** y seleccione **Machines**.
    
    Ahora los asistentes pueden identificar rápidamente las ventas y las ganancias de Machines por año.
3. Agregue un subtítulo para destacar lo que ven los asistentes, como por ejemplo "Machine sales and profit by year".
    
    ![Una historia que incluye la hoja Ventas en el Sur y está filtrada por máquinas.](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Story4.png)
    
    Ha cambiado el foco hacia Machines de manera adecuada, pero se da cuenta de que algo resulta extraño: En esta vista, puede identificar qué estado es el que más contribuye a la pérdida.
    
    Solucionará esto en el siguiente punto de la historia mediante la introducción del mapa.
    
    Más información: ¿Qué es esta barra de herramientas pequeña que aparece junto al subtítulo del punto de la historia?
    
    La barra de herramientas Historia ![Iconos que aparecen cuando pasa el cursor sobre los subtítulos de los puntos de la historia](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_story_toolbar.png) aparece junto al subtítulo del punto de la historia una vez que arrastre su primer punto de la historia en el lienzo y pase el ratón sobre el área del navegador. Úsela para revertir cambios, aplicar las actualizaciones pertinentes a un punto de la historia, eliminar un punto de la historia o crear uno a partir del punto de la historia personalizado actual. Todas las opciones están disponibles una vez que realice un cambio en el punto de la historia. De lo contrario, solo está disponible la opción de supresión.

Compruebe su trabajo. Vea "Crear el primer punto de la historia" y "Destacar las ventas de máquinas" en acción.

_Haga clic en la imagen para reproducirla_  

**Nota**: Es posible que los detalles de este gif no coincidan exactamente con lo que aparece en su pantalla.

## Argumentar su idea

La conclusión es que las máquinas de Carolina del Norte pierden dinero para su empresa. Ha descubierto esto en el dashboard que ha creado. Solo con ver las ventas generales y las ganancias por año no se puede demostrar este argumento, pero las ganancias regionales sí que pueden.

1. En el panel **Historia**, seleccione **En blanco** para añadir un nuevo punto de la historia en blanco. Después, arrastre el dashboard **Regional Sales and Profit** (Ventas y ganancias regionales) al lienzo.
    
    Esto ofrece a los asistentes una nueva perspectiva de sus datos: las ganancias negativas captan su atención.

![Una historia que usa el panel de ventas y ganancias regionales](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Story6.png)

3. Agregue un subtítulo, como "Underperforming items in the South".

Para restringir los resultados solo a North Carolina, empiece con un punto de la historia duplicado.

1. Seleccione **Duplicar** para crear otro punto de la historia con el dashboard Regional Profits.
2. Seleccione **North Carolina** en el mapa y observe que el gráfico de barras se actualiza automáticamente.
3. Seleccione Todo en la tarjeta de filtro Año de fecha de pedido.
4. Añada un subtítulo, por ejemplo “Profit in North Carolina, 2022- 2025” (beneficios en Carolina del Norte 2022-2025).

Ahora puede mostrar a los asistentes los cambios en las ganancias producidos al año en North Carolina. Para hacerlo, creará cuatro puntos de la historia:

1. Seleccione **Duplicar** para empezar con el dashboard Regional Profit centrado en North Carolina.
2. En el filtro Año de fecha de pedido, haga clic en el botón de flecha derecha para que aparezca **2022**.
3. Añada un subtítulo, por ejemplo "Profit in North Carolina, 2022", y haga clic en **Duplicar**.
4. Repita los pasos 2 y 3 para los años 2023, 2024 y 2025.

Ahora los asistentes se harán una idea de qué productos se introdujeron en el mercado de North Carolina y cuál fue su rentabilidad en el tiempo.

Compruebe su trabajo. Vea "Argumentar su idea" en acción.

_Haga clic en la imagen para reproducirla_  

**Nota**: Es posible que los detalles de este gif no coincidan exactamente con lo que aparece en su pantalla.

## Retoques finales

En este punto de la historia, que está centrado en los datos de 2025, describa sus hallazgos. Agreguemos más detalles que solo un título.

1. En el panel de la izquierda, seleccione **Arrastrar para añadir texto** y arrástrelo a la vista.
2. Introduzca una descripción para el dashboard donde se enfatice el mal rendimiento de las máquinas de North Carolina, por ejemplo, “La reintroducción de las máquinas en el mercado de Carolina del Norte en 2025 ha provocado pérdidas de una cantidad significativa de dinero”.
    
    Para un efecto dramático, puede situar el cursor sobre Machines en el gráfico de barras Sales in the South (Ventas en el sur) durante la presentación, para mostrar una descripción emergente útil: la pérdida de casi 4000 dólares estadounidenses.
    
    ![El panel de ventas y ganancias regionales con una leyenda de texto que dice "La introducción de máquinas en el mercado de Carolina del Norte en 2021 resultó en una pérdida significativa de dinero".](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Story9.png)

Y, ahora, para la última diapositiva, profundice en los detalles.

4. En el panel Historia, haga clic en **En blanco**.
5. En el panel Historia, arrastre **Gráfico de barras de ganancias negativas** a la vista.
6. En la tarjeta de filtro **Año de fecha de pedido**, filtre la vista solo hasta **2025**.
    
    Ahora verá fácilmente que la pérdida de ganancias por máquinas procedía exclusivamente de Burlington, Carolina del Norte.
7. En la vista, haga clic con el botón derecho en la marca **Burlington** (la barra) y seleccione **Anotar** > **Marca**.
8. En el cuadro de diálogo Editar anotación que aparece, elimine el texto de relleno y escriba: “Las máquinas de Burlington supusieron unas pérdidas de casi 4000 dólares estadounidenses en 2025”.
9. Haga clic en **Aceptar**.
10. En la vista, haga clic en la anotación y arrástrela para ajustarla donde aparezca.
11. Asigne a este punto de la historia el subtítulo: "¿Dónde estamos perdiendo ganancias de máquinas en Carolina del Norte?"
12. Haga doble clic en la pestaña **Historia 1** y cambie el nombre a la historia, como "Mejorar las ganancias en el sur".
13. Revise la historia (seleccione **Ventana** > **Modo de presentación**).

Más información: Ajuste el tamaño.

¿Qué son las barras de desplazamiento que aparecen en la parte derecha o en la parte inferior del punto de la historia del dashboard mientras está en el modo de presentación?

![Una historia que tiene barras de desplazamiento horizontales y verticales.](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Story7.png)

Parece que su dashboard no se ajusta bien a la presentación. Qué fastidio. Presione la tecla **Esc** para salir de la presentación y, a continuación, seleccione la hoja **Ventas y ganancias regionales** en la parte inferior del libro de trabajo.

En el panel izquierdo, debajo de **Dashboard**, cambie la selección de la lista desplegable **Tamaño** a **Ajustar para Mejorar las ganancias en el sur**. De esta forma, se cambiará automáticamente el tamaño del dashboard para visualizar la historia de forma óptima.

![El menú del panel Dashboard utilizado para cambiar el tamaño de su tablero](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Story10.png)

Seleccione **Ajustar para mejorar las ganancias en el sur** y después vuelva a activa el modo de presentación. Se ajustará correctamente el tamaño del dashboard.

Compruebe su trabajo. Vea "Retoques finales" en acción.

_Haga clic en la imagen para reproducirla_  

**Nota**: Es posible que los detalles de este gif no coincidan exactamente con lo que aparece en su pantalla.

## Después de realizar la presentación

La presentación fue muy bien. El equipo está convencido de que hay que trabajar para aumentar las ganancias en Burlington, Carolina del Norte. Además, tienen curiosidad por saber por qué las máquinas tuvieron un rendimiento tan bajo en primer lugar. Su jefa está encantada: no solo identificó una forma de solucionar las ganancias negativas, sino también consiguió que el equipo realizara preguntas sobre sus datos.

Para que recuerden bien las lecciones, su jefa le pide que envíe al equipo por correo electrónico un documento con sus hallazgos. Menos mal que sabe cómo compartir sus visualizaciones con Tableau Server y Tableau Public.

Continúe con [Paso 8: Compartir hallazgos](https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-share.htm).