---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f524b2baa21a42584723bc9748d5def17c03c6c110edad0ca4623c9375051159
title: Renovar un dashboard
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/formatting_rebrand.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/formatting_rebrand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ffd7dbc13b3e087ab5d53f43fe604ad2a9ec1d0154ce1166cec6acf9bc1e4ed
description: Rebrand a dashboard by changing fonts, mark colors, tooltips, and adding a logo.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Renovar un dashboard

Tableau Desktop incorpora las prácticas recomendadas de análisis visual en su configuración de formato predeterminada para que las visualizaciones tengan un buen aspecto desde el principio.Sin embargo, puede que quiera cambiar las opciones de formato de un dashboard (por ejemplo, para adaptarlas a la marca de su organización).

En este artículo se describen los pasos del proceso de renovación de un dashboard de una organización ficticia, llamada Citywide Bike Share.La marca incluye los colores turquesa, naranja y gris y la fuente Century Gothic.El aspecto general es claro y ordenado y está relacionado con las bicicletas.

<table style="width: 100%;"><tbody><tr><th style="text-align: left;">Antes</th><th style="text-align: left;">Después</th></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/formatting_rebrand_before.png" alt="Un mapa, gráficos de barras y un gráfico de líneas que ilustran el comportamiento de los clientes de bicicletas compartidas de Chicago."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/formatting_rebrand_after.png" alt="Un cuadro de diálogo para editar marcas de graduación mayores y menores."></td></tr></tbody></table>

## Cambiar las fuentes y el color de fuente de los títulos

Las fuentes y los colores suelen ser elementos importantes de la marca de una organización.La forma más rápida de hacer un cambio a gran escala de todos los títulos del dashboard consiste en cambiarlos en el nivel de libro de trabajo.Un libro de trabajo es el contenedor más grande posible de las opciones de formato.

1. Haga clic en Formato > Libro de trabajo.
2. Haga los cambios necesarios en Fuentes, en el panel Formatear libro de trabajo.
    
    En este caso hemos cambiado la fuente a Century Gothic y el color de fuente a turquesa.Hemos optado por cambiar todos los títulos del libro de trabajo, aunque se podría cambiar también el aspecto de determinados títulos.
    
    ![Un mapa reformateado, gráficos de barras y un gráfico de líneas que ilustran el comportamiento de los clientes de bicicletas compartidas de Chicago.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_rebrand1.png)
    
    Si la fuente que desea utilizar no existe en Tableau de forma predeterminada, puede añadirla.Consulte [Usar fuentes personalizadas](https://help.tableau.com/current/public/desktop/es-es/formatting_create_custom_fonts.htm) para obtener información detallada.

## Cambiar el color de las marcas

Las marcas representan datos en una vista.En este escenario de renovación, las marcas indican ubicaciones para compartir bicicletas.Cambiar los colores de las marcas es otra forma de transmitir al público la marca de su organización.En algunos tipos de marcas también puede añadir halos y darles formato (son anillos coloreados alrededor de una marca).

1. Vaya a una vista del dashboard y, desde el menú contextual de la vista, haga clic en Ir a hoja.
2. En la vista, haga clic en Color en la tarjeta Marcas.
3. Seleccione los colores nuevos.
    
    En este caso hemos cambiado las marcas del mapa de Chicago Ride Share al color gris con un halo turquesa:
    
    ![Un mapa reformateado, gráficos de barras y un gráfico de líneas que ilustran el comportamiento de los clientes de bicicletas compartidas de Chicago.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_rebrand2.png)
4. Repita los pasos anteriores para cada vista del dashboard.

Si uno de los colores que desea utilizar no está disponible, puede crear su propia paleta personalizada.Consulte [Crear paletas de colores personalizadas](https://help.tableau.com/current/public/desktop/es-es/formatting_create_custom_colors.htm) para obtener información detallada.Por ejemplo, en este caso hemos cambiado los colores del gráfico de barras creando una paleta divergente personalizada.

![Un mapa reformateado, gráficos de barras y un gráfico de líneas que ilustran el comportamiento de los clientes de bicicletas compartidas de Chicago mostrando el cuadro de diálogo de colores divergentes.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_rebrand3.png)

Con tan solo algunos cambios en las fuentes y los colores de las marcas, la personalización de marca del dashboard ya va tomando forma.

![Un mapa reformateado, gráficos de barras y un gráfico de líneas que ilustran el comportamiento de los clientes de bicicletas compartidas de Chicago.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_rebrand4.png)

## Personalizar las descripciones emergentes

Las descripciones emergentes aparecen al situar el puntero del ratón por encima de una marca.Aparecen de forma predeterminada en la mayoría de las vistas y, gracias a ellas, puede reforzar su marca y contar una historia mejorada.

Este es el aspecto predeterminado que tenían las descripciones emergentes del mapa:

![Un mapa reformateado y una descripción emergente con un esquema de color diferente aplicado.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_rebrand6.png)

1. Vaya a la hoja de trabajo de la vista y haga clic en Hoja de trabajo > Descripción emergente.
2. Confirme que la descripción emergente contiene la información que desea mostrar.Puede cambiar las fuentes, el orden, la redacción, la alineación y el color.
    
    En este escenario de renovación hemos reducido el número de elementos mostrados en la descripción emergente para que resulte más fácil a los usuarios ver de un vistazo lo que más les interesa. También hemos reformulado algunos elementos y hemos añadido el color naranja, que da contraste y es adecuado para la marca:
    
    ![Dos cuadros de diálogo de edición de descripción emergente con formatos diferentes.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_rebrand5.png)
    
    Este es el aspecto que tienen ahora las descripciones emergentes del mapa:
    
    ![Un mapa reformateado y una descripción emergente con un esquema de color diferente aplicado.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_rebrand7.png)

## Añadir una imagen o un logotipo

El hecho de añadir sus propias imágenes es otra forma de resaltar la marca de su organización en un libro de trabajo.Por ejemplo, puede importar un logotipo y utilizarlo en la parte superior del dashboard, en vez de mostrar el título de dashboard predeterminado.

Para eliminar el título y añadir una imagen:

1. En el panel Dashboard, detenga la visualización del título del dashboard desactivando la casilla de verificación Mostrar título de dashboard, situada en la esquina inferior izquierda.
    
    ![Dashboard de objetos con la opción Mostrar el título del dashboard sin marcar.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_rebrand10.png)
2. Arrastre el objeto Imagen al área en la que desea visualizar el logotipo.Puede que también deba ajustar o eliminar otros elementos de dashboard.
    
    ![Arrastre una imagen a un dashboard.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_rebrand13.gif)  
    Haga clic en la imagen para reproducirla.
    
    Aquí tenemos nuestro libro de trabajo final, totalmente renovado:
    
    ![Un mapa reformateado, gráficos de barras y un gráfico de líneas que ilustran el comportamiento de los clientes de bicicletas compartidas de Chicago.](/tableau/current/es-es/public/desktop/es-es/Img/formatting_rebrand14.png)