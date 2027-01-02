---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf21f7660658ff734781ce2a0f58ce03ce779a453671c38c42489d88576d400c
title: "Paso 6: Crear un dashboard para mostrar información"
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/guides/get-started-tutorial/get-started-tutorial-build.md
canonical_url: https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 930ac0f7090b6a9dc6ef6f2adb4b1dfa38b17f576ba778df783bd5ec6cc15750
description: "Tutorial step 6: build a dashboard to show your insights and add interactivity."
---
[Saltar al contenido principal](#main-content)

# Paso 6: Crear un dashboard para mostrar información

Ha creado cuatro hojas de trabajo y están transmitiendo información importante que su jefa debe conocer.Ahora necesita una forma de mostrar las ganancias negativas en Tennessee, Carolina del Norte y Florida y explicar algunas de las razones por las que las ganancias son bajas.

Para hacerlo, puede utilizar dashboards para mostrar varias hojas de trabajo a la vez y, si lo desea, hacer que interaccionen entre sí.

Para ver los recursos y vídeos relacionados, consulte [Creación de dashboards en Tableau Desktop](https://www.tableau.com/es-es/node/106947).

## Configurar el dashboard

Desea enfatizar que determinados artículos vendidos en ciertos lugares no están dando buenos resultados.La vista del gráfico de barras de ganancias y la vista de mapa dan buena fe de ello.

1. Haga clic en el botón **Nuevo dashboard**.
    
    ![El icono Nuevo dashboard](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Build1.png)
2. En el panel **Dashboard** de la izquierda, verá las hojas que creó.Arrastre **Sales in the South** a su dashboard vacío.
3. Arrastre **Mapa de ganancias** al dashboard y suéltelo encima de la vista Ventas en el sur.

El dashboard se actualizará para tener este aspecto:

![Un dashboard con el mapa de ganancias y las hojas de ventas en el sur](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Build2.png)

Ahora se pueden ver las dos vistas a la vez.

Lo malo es que el gráfico de barras tiene un aspecto confuso, lo cual no ayuda a que su jefa comprenda los datos.

## Organizar el dashboard

No resulta fácil ver los detalles de cada elemento de **Subcategoría** desde el gráfico de barras Sales in the South (Ventas del sur).

La resolución de este problema le aportará más espacio para poder transmitir la información que necesita.

1. En Ventas del sur, haga clic con el botón derecho en un valor del encabezado de columna **Región** y desmarque **Mostrar encabezado**.
    
    ![Un menú que tiene seleccionado Mostrar encabezado](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_Build3.png)
2. En Ventas del sur, haga clic con el botón derecho en el encabezado Fecha de pedido/Subcategoría y seleccione Ocultar etiquetas de campo para columnas.
    
    ![El menú para etiquetas de campo de columna](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_build4.png)
    
    Ahora ha ocultado del dashboard la información que no necesita, a la vez que conserva el desglose de los datos.El espacio adicional hace que sea más fácil ver los datos en su dashboard, pero mejoremos las cosas aún más.
3. Haga clic con el botón derecho en el título **Profit Map** y seleccione **Ocultar título**.
    
    El título Profit Map desaparece del dashboard, lo que aporta más espacio.
4. Repita este paso para el título de la vista **Sales in the South** (Ventas del sur).
5. Cada vez que sacaba una hoja, también aparecían sus filtros.Esto significa que se están mostrando filtros duplicados.Seleccione la primera tarjeta de filtro **Subcategoría** a la derecha de la vista y, en la parte superior de la tarjeta, haga clic en el icono **Eliminar** (![El icono Eliminar del dashboard](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_build5.png)).
6. Repita este paso para la segunda tarjeta de filtro **Subcategoría** y para una de las tarjetas de filtro **Año de fecha de pedido**.
7. Haga clic en la **leyenda de color de Ganancias** y arrástrela desde el extremo derecho al extremo inferior de Sales in the South (Ventas del sur).
8. Por último, seleccione el filtro **Año de fecha de pedido** restante, haga clic en la flecha desplegable correspondiente y seleccione **Flotante**.Colóquelo en el espacio blanco de la vista de mapa.En este ejemplo está colocado en el lado de la costa este, en el océano Atlántico.

Intente seleccionar años distintos en el filtro Year of Order Date.Los datos se filtran rápidamente para mostrar que el rendimiento del estado varía según el año.Así está bien, pero podríamos cambiarlo para que sea más fácil compararlo.

10. Haga clic en la flecha desplegable de la parte superior del filtro **Year of Order Date** y seleccione **Valor individual (barra deslizante)**.

La vista se actualiza y tiene más o menos este aspecto:

![Un dashboard con el mapa de ganancias y las hojas de Sales in the South (Ventas en el sur) con menos filtros y encabezados de columna](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_build6.png)

Más información: Diferenciar objetos flotantes frente a objetos en mosaico en un dashboard

Los objetos de un dashboard se pueden establecer en **Mosaico** o **Flotante**.

Los elementos en mosaico cambian de tamaño automáticamente para adaptarse a la zona donde son arrastrados. Los elementos flotantes se pueden mover y cambiar de tamaño libremente desde otros objetos del dashboard.Si lo desea, puede incluso tener elementos flotantes y en mosaico en el mismo dashboard.

**Más información sobre organización del dashboard** en la Biblioteca de aprendizaje (en el menú superior).

¡Ahora su dashboard tiene un aspecto espectacular!Ahora puede comparar fácilmente las ganancias y las ventas por año.Se parece bastante a un par de imágenes en una presentación de diapositivas, ¡y estamos utilizando Tableau!Hagamos que su dashboard sea más atractivo.

Compruebe su trabajo.Vea "Organizar el dashboard" en acción

_Haga clic en la imagen para reproducirla_  

**Nota**: Es posible que los detalles de este gif no coincidan exactamente con lo que aparece en su pantalla.

## Añadir interactividad

¿No sería genial si pudiera ver qué subcategorías son rentables en determinados estados?

1. Seleccione **Profit Map** en el dashboard y haga clic en el icono **Usar como filtro** (![El icono Usar como filtro](/tableau/current/es-es/guides/get-started-tutorial/es-es/Img/gs_build7.png)), situado en la esquina superior derecha.
2. Seleccione un estado dentro de la región sur del mapa.
    
    El gráfico de barras Sales in the South (Ventas del sur) se actualiza automáticamente y muestra solo las ventas por subcategoría del estado seleccionado.De esta manera, puede ver de un vistazo qué subcategorías son rentables.
3. Haga clic en un área del mapa que no sean los estados del sur coloreados para borrar su selección.

También es recomendable que los lectores puedan ver el cambio en ganancias según la fecha del pedido.

5. Seleccione el filtro **Año de fecha de pedido**, haga clic en la flecha desplegable correspondiente y seleccione **Aplicar a las hojas de trabajo** > **Todas las que usen esta fuente de datos**.

Explore el rendimiento del estado según el año con el nuevo dashboard interactivo.

Compruebe su trabajo.Vea "Agregar interactividad" en acción

En este ejemplo filtramos Sales in the South (Ventas del sur) para que solo se muestren los artículos vendidos en North Carolina y exploramos las ganancias año por año.

_Haga clic en la imagen para reproducirla_  

**Nota**: Es posible que los detalles de este gif no coincidan exactamente con lo que aparece en su pantalla.

## Cambiar nombre y listo

Cuando muestra el dashboard a su jefa, le encanta.Lo llama "Ventas regionales y ganancias" y usted hace lo mismo haciendo doble clic en la pestaña **Dashboard 1** y escribiendo **Ventas regionales y ganancias**.

En sus investigaciones, su jefa también detecta que la decisión de introducir máquinas en el mercado de North Carolina en 2025 fue una _mala idea_.

Su jefa se alegra de tener este dashboard con el que poder explorar la información, pero además le pide que presente un plan de acción claro al resto del equipo.Ella le pide que cree una presentación con sus hallazgos.

Menos mal que conoce las historias de Tableau.

Continuar con [Paso 7: Crear una historia para presentarla](https://help.tableau.com/current/guides/get-started-tutorial/es-es/get-started-tutorial-story.htm).