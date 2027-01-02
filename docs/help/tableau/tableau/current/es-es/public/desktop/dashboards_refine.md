---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d9d0d792026093bf03baa6c168050f42feaf2948b66e85b0e65e906543290d37
title: Ajustar el dashboard
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/dashboards_refine.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/dashboards_refine.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a652a79b9bac48ac8e773965e23c51db5957243bb772e0d746eb1ec1a490162
description: Refine a dashboard by checking placement, label readability, sizing, and image display.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Ajustar el dashboard

Después de crear y decidir la disposición del dashboard, dé un paso atrás y evalúelo.En este tema se muestran algunas áreas que comprobar y ajustar.

## ¿Está todo en el lugar correcto?

### Confirmar la ubicación

Asegúrese de que la vista que contiene su resultado principal abarca u ocupa la esquina superior izquierda del dashboard.En sus vistas, los datos más importantes deben estar en el eje X o Y, mientras que los datos menos importantes deben estar en Color, Tamaño o Forma.

![Flecha que muestra cómo agregar navegación a un dashboard.](/tableau/current/es-es/public/desktop/es-es/Img/dashboard_placement.png)

### Comprobar la orientación y la legibilidad de la etiqueta

Las etiquetas importantes deben estar en horizontal para que el público pueda leerlas fácilmente.

![Dos gráficos de barras que muestran los mismos datos sobre el número de pasajeros en varias paradas de transporte, con etiquetas de eje vertical en un gráfico y etiquetas de eje horizontal en el otro.](/tableau/current/es-es/public/desktop/es-es/Img/label_swap.png)

## Revisar el tamaño y la disposición

### Probar el trabajo y ajustar el tamaño

Una vez acabado el dashboard, se recomienda probarlo y experimentar con él del mismo modo en que lo harán los usuarios.Por ejemplo, ¿utilizarán Tableau Reader en un portátil para ver el dashboard? ¿Se publicará el dashboard en Tableau Server o se incrustará en una aplicación web y se verá desde un tablet?

Cuando haya probado el dashboard, es probable que haya cosas que desee cambiar, como el tamaño y cómo y dónde se posicionan los elementos.

Los dashboards de Tableau tienen establecido un tamaño predeterminado fijo que debería funcionar correctamente en un equipo de escritorio convencional.Sin embargo, al efectuar una publicación (en la web, en un blog, para una presentación, etc.), puede que se encuentre más limitado.

Puede especificar el tamaño general del dashboard utilizando la configuración de Tamaño en el área Dashboard de la izquierda.Seleccione un nuevo tamaño utilizando el menú desplegable.

![Un menú para elegir un tamaño fijo o relativo.](/tableau/current/es-es/public/desktop/es-es/Img/sizing1.png)

- Automático: el dashboard ajusta automáticamente el tamaño para llenar la ventana en la que se muestra.
- Tamaño fijo: el tamaño del dashboard siempre es fijo.Si el dashboard es más grande que la ventana, el usuario se puede desplazar por él.
- Rango: el dashboard escala entre los tamaños mínimo y máximo especificados, después de lo cual aparecerán barras de desplazamiento o espacios en blanco.

### Personalizar la visualización de imágenes (solo Tableau Desktop)

Al añadir un objeto de imagen a un dashboard, puede personalizar la forma en que esta aparecerá; para ello, seleccione una opción del menú de la imagen.Por ejemplo, puede seleccionar la opción Ajustar imagen para escalar la imagen al tamaño del objeto de imagen en el dashboard.

De forma predeterminada, toda imagen en alta resolución que utilice en un dashboard se muestra en una resolución estándar y se mantiene con el mismo tamaño, tanto si se ve en una pantalla estándar como en una pantalla Retina.

Para aprovechar las ventajas de la visualización de imágenes en alta resolución en un dashboard que se vayan a mostrar en una pantalla Retina, puede utilizar la convención de nomenclatura @2x:

1. Navegue hasta la imagen de alta resolución en su equipo con la pantalla Retina.
2. Cambie el nombre a la imagen de alta resolución e incluya el modificador @2x con el formato <nombre-de-imagen>@2x<extensión-de-archivo>.Por ejemplo, logo@2x.png.
3. En el libro de trabajo, haga clic y arrastre un objeto de imagen hacia el dashboard.
4. Cuando se le indique, seleccione la imagen a la que acaba de cambiar el nombre con la convención @2x y, a continuación, haga clic en Abrir.

Nota: Los formatos de imagen EMF no son compatibles con Tableau Desktop en Mac.

### Usar un contenedor de disposiciones

Un contenedor de disposiciones puede ofrecer una experiencia mejorada para sus usuarios, al permitir que los objetos del dashboard se recoloquen y cambien de tamaño cuando una vista esté filtrando a otra.

En la imagen siguiente se muestra cómo se comporta un dashboard cuando se colocan dos vistas en un contenedor de disposiciones vertical, en comparación a cuando no se colocan en ningún contenedor.Observe cómo, en el dashboard que usa el contenedor de disposiciones, la vista se ajusta verticalmente a medida que se aplican los distintos filtros.

![Dashboard de Tableau con y sin contenedor de diseño.](/tableau/current/es-es/public/desktop/es-es/Img/layout_container2_with.gif)  
Haga clic en la imagen para reproducirla.

Para añadir un contenedor de disposiciones

1. Arrastre un contenedor de disposiciones horizontal o vertical al dashboard.
    
    ![Sección Objetos del panel Dashboard con las opciones horizontales y verticales resaltadas.](/tableau/current/es-es/public/desktop/es-es/Img/layout_container1.png)
2. Agregue hojas y objetos al contenedor de disposiciones.Cuando se sitúe encima del contenedor de disposiciones, un cuadro azul indicará que el objeto se va a añadir al flujo del contenedor.
    
    ![Objetos arrastrados a un contenedor de diseño en una visualización.](/tableau/current/es-es/public/desktop/es-es/Img/layout_container2.png)
3. Para colocar los elementos de forma uniforme, seleccione Distribuir de forma uniforme en el menú contextual del contenedor de trazados:
    
    ![Un menú contextual del contenedor del dashboard con la opción de distribuir el resaltado de manera uniforme.](/tableau/current/es-es/public/desktop/es-es/Img/dashboards_layout_container_evendistr.png)
    
    El comando Distribuir de forma uniforme solo está disponible para los contenedores de trazados que se añaden explícitamente a un dashboard.No lo está para los contenedores de trazados que se añaden automáticamente al agregar elementos.

### Ganar espacio con una disposición flotante

Tableau usa una disposición de mosaico de forma predeterminada en los dashboards, lo que significa que todas las vistas, leyendas y objetos se organizan en una cuadrícula de una sola capa, parecido a un suelo de mosaicos.

![Diagrama de dispersión con leyenda en mosaico.](/tableau/current/es-es/public/desktop/es-es/Img/layout_container_float1.png)

Si quiere que un elemento se superponga a otro, puede usar una disposición flotante para uno o varios elementos:

![Menú contextual de un elemento en una visualización con la opción Flotante seleccionada.](/tableau/current/es-es/public/desktop/es-es/Img/layout_container_float2.png)

![Menú contextual de una leyenda en un diagrama de dispersión expandido con la opción Flotante seleccionada.](/tableau/current/es-es/public/desktop/es-es/Img/layout_container_float2_web.png)

Las leyendas en ocasiones pueden flotar encima de otros elementos, en lugar de quedarse en mosaicos.

![Diagrama de dispersión con leyenda flotante.](/tableau/current/es-es/public/desktop/es-es/Img/layout_container_float3.png)

Consulte [Cambiar el tamaño y la disposición del dashboard](https://help.tableau.com/current/public/desktop/es-es/dashboards_organize_floatingandtiled.htm) para obtener más información detallada.

Solo Tableau Desktop: Si crea una disposición de dispositivo para un dashboard, utilice la disposición en Mosaico.Esto le proporcionará el máximo control sobre dónde aparecen los objetos.Consulte [Crear disposiciones de dashboard para distintos tipos de dispositivo](https://help.tableau.com/current/public/desktop/es-es/dashboards_dsd_create.htm) para ver los pasos.

## Resaltar los elementos esenciales

### Mostrar solo lo que necesitan los usuarios

Las leyendas, los títulos, los subtítulos y los filtros pueden ser útiles para sus visores.Asegúrese de que los usuarios obtienen lo que necesitan y nada más.

Para cambiar el contenido mostrado a sus usuarios:

1. Seleccione una vista en el dashboard.
2. Haga clic en el menú desplegable, situado en la esquina superior derecha de la vista seleccionada, y seleccione los elementos que desea mostrar.Por ejemplo, puede mostrar el título, el subtítulo, las leyendas y diversos filtros.
    
    ![Un menú desplegable con opciones para mostrar diferentes elementos en un mapa, incluido el título, el subtítulo y la leyenda.](/tableau/current/es-es/public/desktop/es-es/Img/organizing1.png)
    
    También puede hacer clic con el botón derecho en un elemento de la sección Disposición del panel Dashboard para acceder a todos los comandos iguales.
    
    ![Un menú desplegable con opciones para hojas, títulos, subtítulos, leyendas, filtros, resaltadores, parámetros, controles de página, barras de herramientas y uso como filtro.](/tableau/current/es-es/public/desktop/es-es/Img/organizing4.png)

**Nota:** los filtros solo están disponibles para los campos usados en la vista original.

### Eliminar una vista llena

Como norma general, debería intentar no usar más de dos paletas de color en un dashboard e, idealmente, solo una paleta si los datos son cuantitativos.Elimine el texto, las líneas o el sombreado innecesarios que no proporcionan información útil para los visores.Asegúrese de que cada leyenda que proporcione sea necesaria de verdad y no olvide tener en cuenta el tamaño final publicado del dashboard.

![Una visualización desordenada.](/tableau/current/es-es/public/desktop/es-es/Img/declutter.gif)  
Haga clic en la imagen para reproducirla.