---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08251cab1b68711261d13e45610963ec61a3e5bc04023e46387fccb4c6b0dfe2
title: Añadir anotaciones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/annotations_annotations_add.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/annotations_annotations_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51e25bab9241f5d82c7ab1eaf7c98f8b74eb73e8cc4e240f2a1ce4c965ee8b51
description: Add, edit, and format annotations to call out specific marks, points, or areas in a visualization.
products:
  - Tableau Desktop
---
[Saltar al contenido principal](#main-content)

# Añadir anotaciones

Puede añadir anotaciones a una visualización para destacar una marca específica, un punto específico, como una ubicación en un mapa, o bien un área como un clúster de marcas de dispersión.

**Nota:** En la creación web puede crear y eliminar anotaciones haciendo clic con el botón derecho en la vista (en una hoja de trabajo o en un dashboard) y seleccionando un punto o una anotación de marca. Vuelva a hacer clic con el botón derecho en la anotación para editarla o eliminarla. Actualmente no se pueden mover anotaciones ni darles formato en la web.

Para agregar y dar formato a otros elementos de texto en una visualización, consulte [Dar formato a partes individuales de la vista](https://help.tableau.com/current/public/desktop/es-es/formatting_specific_titlecaption.htm).

## Añadir una anotación

Para añadir una anotación a la visualización:

1. En una hoja de trabajo, haga clic con el botón derecho (o presione la tecla Control y haga clic en un Mac) en un punto de datos o en lugar de la visualización donde quiera añadir una anotación y seleccione Anotar. A continuación, seleccione el tipo de anotación que desea añadir.
    
    Existen tres tipos de anotaciones en Tableau:
    
    - Marca: seleccione esta opción para agregar una anotación asociada con la marca seleccionada. Esta opción solo está disponible si se selecciona un punto de datos (marca).
    - Punto: seleccione esta opción para agregar una anotación sobre un punto específico de la vista.
    - Área: seleccione esta opción para agregar una anotación sobre un área de la visualización como un clúster de valores atípicos o una región objetivo.
2. En el cuadro de diálogo Editar anotación que se abre, escriba el texto que desee mostrar en la anotación.  
      
    Use el menú Insertar para insertar variables dinámicas en el texto de la anotación. Por ejemplo, en la anotación se pueden mostrar valores de datos que se actualizarán cuando cambien los datos subyacentes. Las variables dinámicas disponibles dependen de si la anotación se agregará en una marca, un punto o un área.
3. Cuando haya terminado, haga clic en Aceptar.
    
    La visualización se actualiza con la anotación.
    
    ![El proceso para anotar una marca.](/tableau/current/es-es/public/desktop/es-es/Img/annotate1.gif)

## Editar una anotación

Para editar una anotación:

1. Haga clic con el botón derecho (o presione la tecla Control y haga clic en un Mac) en la anotación de la visualización y seleccione Editar.
2. En el cuadro de diálogo Editar anotación que se abre, edite el texto de la anotación y después haga clic en **Aceptar**.
    
    ![El proceso para editar una anotación de marca.](/tableau/current/es-es/public/desktop/es-es/Img/annotate2.gif)

## Reorganizar una anotación

Después de añadir una anotación, esta se puede mover, cambiar de tamaño, ajustar la línea o mover el texto. Cada tipo de anotación se puede reorganizar y modificar de diferentes maneras. En esta sección se explica cómo reorganizar, cambiar el tamaño y modificar cada tipo de anotación.

Anotaciones de marca

Al seleccionar una anotación de marca, se selecciona el cuerpo y la línea, y se muestran varios controladores de tamaño. Use estos controladores para ajustar el tamaño del cuerpo y de la línea.

![Marca de cambio de tamaño en el cuadro seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/resize_mark1.png)

#### Para cambiar la posición del cuerpo

- Haga clic en el cuerpo de la anotación seleccionada y arrástrelo hasta una nueva posición.
    
    ![Marca de cambio de tamaño en el cuadro seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/resize_mark2.png)

#### Para cambiar el tamaño del cuerpo

- Haga clic y arrastre el controlador de tamaño del cuerpo hacia la derecha y hacia la izquierda. El texto y el alto se ajustan automáticamente para adaptarse al ancho del cuerpo.
    
    ![Icono de controlador de cambio de tamaño de cuadro en el cuadro seleccionado, con opción de cambiar el tamaño del cuadro hacia la izquierda o hacia la derecha.](/tableau/current/es-es/public/desktop/es-es/Img/resize_mark4.png)

#### Para cambiar el tamaño de la línea

- Haga clic y arrastre el controlador de tamaño de la línea ![Icono de controlador de texto.](/tableau/current/es-es/public/desktop/es-es/Img/resize_mark5.png)
    
    ![Un cuadro seleccionado cuyo tamaño se está redimensionando.](/tableau/current/es-es/public/desktop/es-es/Img/resize_mark6.png)

Anotaciones de punto

Una anotación de punto marca un punto específico en la vista, como una línea de referencia o un valor en un eje. Las anotaciones de punto se muestran como texto con una línea. Al seleccionar una anotación de punto, se muestran varios controladores de tamaño. Use estos controles para cambiar la posición y el tamaño del cuerpo y de la línea.

![Una visualización con un cuadro de anotación de puntos.](/tableau/current/es-es/public/desktop/es-es/Img/resize_point1.png)

#### Para cambiar la posición del cuerpo:

- Haga clic en el cuerpo de la anotación seleccionada y arrástrelo hasta una nueva posición. Al mover el cuerpo, se cambia automáticamente el tamaño de la línea para que siga apuntando al punto específico seleccionado.
    
    ![Iconos que reposicionan el cuerpo de una caja.](/tableau/current/es-es/public/desktop/es-es/Img/resize_point2.png)

#### Para cambiar el tamaño del cuerpo:

- Haga clic y arrastre los controladores de tamaño laterales ![Icono de controlador de cambio de tamaño de caja.](/tableau/current/es-es/public/desktop/es-es/Img/resize_mark3.png) hacia la izquierda y hacia la derecha. El texto y el alto se ajustan automáticamente para adaptarse al ancho del cuerpo.
    
    ![Un cuadro de texto con el cuerpo redimensionado.](/tableau/current/es-es/public/desktop/es-es/Img/resize_point3.png)

#### Para mover el punto del extremo de línea:

- Haga clic y arrastre el punto del extremo de la línea ![Icono de controlador de cambio de tamaño de caja.](/tableau/current/es-es/public/desktop/es-es/Img/resize_mark3.png) para que apunte a una nueva ubicación.
    
    ![Un cuadro de texto cuyo tamaño se modifica con el punto final de la línea. ](/tableau/current/es-es/public/desktop/es-es/Img/resize_point4.png)

Área de Anotaciones

Un área de Anotaciones es una forma de resaltar o destacar un área de la vista. Las áreas de Anotaciones no están asociadas con ninguna marca determinada (de hecho, estas anotaciones suelen usarse para destacar varias marcas). Al seleccionar un área de Anotaciones, se muestran varios controladores de tamaño y dos manijas de texto. Use estos controladores para cambiar la posición y el tamaño del cuadro y del texto.

![Un diagrama de dispersión con un cuadro rojo que resalta un grupo de puntos de datos.](/tableau/current/es-es/public/desktop/es-es/Img/resize_area1.png)

#### Para cambiar la posición del cuadro

- Haga clic en el cuadro de la anotación seleccionada y arrástrelo hasta una nueva posición.

![Un diagrama de una anotación de área que resalta un grupo de puntos de datos.](/tableau/current/es-es/public/desktop/es-es/Img/resize_area2.png)

#### Para cambiar el tamaño del cuadro

- Haga clic y arrastre uno de los controladores de tamaño del cuadro ![Icono de controlador de cambio de tamaño de caja.](/tableau/current/es-es/public/desktop/es-es/Img/resize_mark3.png)

![Un diagrama de dispersión con un cuadro rojo que resalta un grupo de puntos de datos; el cuadro se redimensiona en la esquina inferior derecha.](/tableau/current/es-es/public/desktop/es-es/Img/resize_area3.png)

#### Para cambiar la posición del texto

- Haga clic y arrastre la manija de texto central ![Icono de controlador de texto.](/tableau/current/es-es/public/desktop/es-es/Img/resize_mark5.png) a una nueva posición.

![Un diagrama de dispersión con un cuadro rojo que resalta un grupo de puntos de datos, con puntos en el cuadro que muestran dónde puede arrastrar para cambiar el tamaño.](/tableau/current/es-es/public/desktop/es-es/Img/resize_area4.png)

#### Para cambiar el ancho del texto

- Haga clic y arrastre la manija de texto derecha ![Icono de controlador de texto.](/tableau/current/es-es/public/desktop/es-es/Img/resize_mark5.png) hacia la izquierda o hacia la derecha. El alto del texto se ajusta automáticamente para adaptarse al ancho.

![Un diagrama de dispersión con un cuadro rojo que resalta un grupo de puntos de datos y un cuadro de título que se arrastra hacia la derecha para cambiar de tamaño.](/tableau/current/es-es/public/desktop/es-es/Img/resize_area5.png)

## Dar formato a las anotaciones

Puede modificar el texto, el cuerpo y la línea de una anotación. Por ejemplo, se puede especificar si el cuerpo es un cuadro, un borde único o si no debe mostrarse. Además, se puede especificar si las líneas sobre las anotaciones de marca y de punto terminan con una flecha, un punto o con una sola línea.

**Para dar formato a las anotaciones:**

1. Seleccione una o más anotaciones, haga clic con el botón derecho (o presione la tecla Control y haga clic en un Mac) en una de las anotaciones seleccionadas y después seleccione Formato.
    
    Se abre el panel Formato en el lado izquierdo del área de trabajo, sobre el panel **Datos**.
2. En el panel Formato, use los menús desplegables para especificar las propiedades de fuente, la alineación de texto, el estilo de línea y el sombreado.
    
    ![El proceso para editar una anotación de marca.](/tableau/current/es-es/public/desktop/es-es/Img/annotate3.gif)

## Eliminar una anotación

Para eliminar anotaciones de la visualización:

1. Seleccione una o más anotaciones de la visualización:
2. Haga clic con el botón derecho (o presione la tecla Control y haga clic en un Mac) en una de las anotaciones seleccionadas y seleccione Eliminar.

## Consulte también

[Mostrar, ocultar y dar formato a etiquetas de marca](https://help.tableau.com/current/public/desktop/es-es/annotations_marklabels_showhideworksheet.htm)