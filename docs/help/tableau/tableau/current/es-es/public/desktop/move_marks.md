---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36d99c6936719308a28b988fbd90819ac95910789a71a4573d0353458effdb60
title: Mover marcas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/move_marks.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d89226de3dc9f8595ef7c46e02dd50a475272ce25f5e28cf31244f0bb39aa226
description: Move marks forward or backward in a dual-axis view to control overlap.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Mover marcas

En una vista con dos ejes que contiene varias marcas, algunas de ellas pueden quedar ocultas por otras, con lo que resultaría difícil ver la información de la vista. Tableau proporciona la opción **Mover marcas** para mover las marcas seleccionadas hacia delante o hacia atrás, en función del eje seleccionado.

Para mover las marcas hacia adelante o hacia atrás, haga clic con el botón derecho en uno de los ejes y seleccione una de las siguientes opciones:

- Mover marcas hacia adelante
- Mover marcas hacia atrás

### Ejemplo: mover marcas hacia adelante

En este ejemplo, supongamos que tiene una vista que utiliza el tipo de marca Círculo en un eje doble y se muestra Ventas del departamento y Ganancias para cada Categoría.

La forma de cada marca representa Ventas y Ganancias, mientras que Categoría se codifica como Color. El eje de la derecha representa la marca Ventas y el de la izquierda, la marca Ganancias.

Como las marcas de ganancias están delante, cuesta ver las marcas Ventas en la categoría Suministros de oficina.

Para mover las marcas Ventas delante de las marcas Ganancias, lleve a cabo los siguientes pasos:

1. Haga clic con el botón derecho en el eje Ventas.
2. Seleccione Mover marcas adelante en el menú contextual.
    
    ![Menú contextual del eje con opción para mover marcas al frente seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/movemarks_front.png)
    
    Al mover la marca Ventas al frente, ahora puede ver qué bandas elásticas están por debajo de 100 000 $ en ventas, mientras que anteriormente eran casi invisibles.
    
    ![Un diagrama de dispersión y un gráfico de burbujas que muestran datos de ganancias y ventas, categorizados por líneas de productos y subproductos. Un cuadro de llamada llama la atención sobre las cifras específicas de suministros de oficina.](/tableau/current/es-es/public/desktop/es-es/Img/movemarks_front2.png)