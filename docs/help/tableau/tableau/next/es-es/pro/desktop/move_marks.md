---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f814a050c3b0c41c15df4d147c1d479d1e7c509bdffadd3229fe73dbade9c8c
title: Mover marcas
collection: tableau
version: next
locale: es-es
portal_url: https://docs.salesforce.com/tableau/next/es-es/pro/desktop/move_marks.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/es-es/move_marks.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ead9f43cefa6e5a984db19ff7ef2f5c5ced234cc3b9b492a753d4893e2da73e9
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
    
    ![Menú contextual del eje con opción para mover marcas al frente seleccionado.](/tableau/next/es-es/pro/desktop/es-es/Img/movemarks_front.png)
    
    Al mover la marca Ventas al frente, ahora puede ver qué bandas elásticas están por debajo de 100 000 $ en ventas, mientras que anteriormente eran casi invisibles.
    
    ![Un diagrama de dispersión y un gráfico de burbujas que muestran datos de ganancias y ventas, categorizados por líneas de productos y subproductos. Un cuadro de llamada llama la atención sobre las cifras específicas de suministros de oficina.](/tableau/next/es-es/pro/desktop/es-es/Img/movemarks_front2.png)