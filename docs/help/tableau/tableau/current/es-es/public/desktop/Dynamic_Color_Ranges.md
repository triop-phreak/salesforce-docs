---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 504f79e324a06207b4b0e327ebac0b2031961c3db9e0012746f8afa55b46b483
title: Rangos de color dinámicos
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/Dynamic_Color_Ranges.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/Dynamic_Color_Ranges.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae2a2ed077e12c30895b9d830dc09386f197b0f29627be7122b5dd8c48646270
description: Con los rangos de color dinámicos, puede vincular los rangos de color con el valor de un parámetro, lo que le permite visualizar las tendencias de datos de manera más eficaz
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Saltar al contenido principal](#main-content)

# Rangos de color dinámicos

Con los rangos de color dinámicos, puede vincular los rangos de color con el valor de un parámetro, lo que le permite visualizar las tendencias de datos de manera más eficaz. Mediante el uso de acciones de parámetro, puede actualizar dinámicamente los rangos de color en función de las selecciones o el desplazamiento de marcas, y puede vincular los puntos inicial, central y final del rango de color a un parámetro. Esto no solo permite la personalización, sino que también ayuda a ignorar datos atípicos que puedan sesgar la paleta de colores. También puede sincronizar valores de intervalo en varias visualizaciones de un dashboard, lo que permite obtener información más rápidamente.

## Usar tipos de campo y paleta de colores compatibles

Puede utilizar un rango de color dinámico con campos continuos, normalmente medidas. Se pueden aplicar a paletas de colores cuantitativas en Tableau, incluidas las paletas de colores secuenciales y divergentes.

### Paletas de colores secuenciales

Normalmente, una paleta secuencial muestra un solo color, que varía en intensidad. Debe especificar al menos los dos colores finales en el rango de colores secuencial.  
  
![Una opción de paleta de colores secuencial naranja.](/tableau/current/es-es/public/desktop/es-es/Img/dcr_sequential.png)

### Paletas de colores divergentes

Una paleta de colores divergentes es como dos paletas secuenciales que comparten un color en el medio pero tienen extremos diferentes. Este tipo de paleta muestra dos rangos de valores donde se usa la intensidad de color (oscuridad o claridad) para mostrar la magnitud del número y el color real (naranja o azul) e indicar de qué rango proviene el número. El uso más común de las paletas divergentes es mostrar la diferencia entre números positivos y negativos.  
  
![Una opción de paleta de colores divergentes rojo y azul en Tableau.](/tableau/current/es-es/public/desktop/es-es/Img/dcr_divergeng.png)

## Configurar un rango de color dinámico en función de la selección de marca

A partir de Tableau 25.3, puede actualizar automáticamente el rango de color en función de las marcas seleccionadas, lo que elimina la necesidad de flujos de trabajo independientes de parámetros y acciones de parámetros.

Para configurar los puntos inicial, central o final del rango de color:

1. En la tarjeta Marcas, seleccione Editar colores...
2. En el menú desplegable del punto de rango deseado (Inicio, Centro o Fin), seleccione Actualizar en la interacción.
3. Vuelva a la visualización y haga clic en una marca para establecer el valor correspondiente para el punto de rango elegido.

Repita este proceso para cualquier otro punto de rango que desee actualizar dinámicamente.  
  
![Cuadro de diálogo Editar colores con opción para establecer el inicio, el centro y el final para actualizar en la interacción.](/tableau/current/es-es/public/desktop/es-es/Img/dynamic_color_selection.png)

## Configurar un rango de color dinámico con un parámetro existente

También puede configurar un rango de color dinámico en cualquier campo continuo cuantitativo que se utilice en un parámetro existente.

1. Después de configurar su parámetro, seleccione Colores en la tarjeta Marcas.
2. Seleccione Editar colores…
3. En el cuadro de diálogo Editar colores, expanda el menú desplegable junto al punto de inicio y fin. Puede elegir Automático o Personalizado, o puede usar un parámetro para establecer el rango de color para que se actualice dinámicamente con acciones de parámetro.  
      
    ![Configure un rango de color dinámico con el cuadro de diálogo Editar color.](/tableau/current/es-es/public/desktop/es-es/Img/dcr_edit_colors.png)

## Conectar un rango de color dinámico a una acción de parámetro

Puede escribir cualquier valor que desee en un control de parámetro para garantizar un contraste de color más eficaz. Para una solución más interactiva, puede configurar el parámetro para que el punto del rango de color esté vinculado a una acción de parámetro.

1. Para ello, [cree una acción de parámetro](https://help.tableau.com/current/pro/desktop/es-es/actions_parameters.htm#Create) con estas propiedades:
2. Establezca la Hoja de origen en la hoja de trabajo o en una hoja de un dashboard.
3. Establezca Parámetro objetivo en el parámetro que desea vincular al rango de color dinámico.
4. Establezca el Campo de origen en una medida continua utilizada para codificar el color.
5. Establezca la agregación:
    
    - Use Mínimo o Primer cuartil para el inicio del rango de color.
    - Use Máximo o Tercer cuartil para el final del rango de color.
6. Asegúrese de que Al borrar la selección está establecido en Mantener el valor actual. Esto garantiza que los cambios en la paleta de colores se mantengan entre interacciones.  
      
    ![Agregar un cuadro de diálogo de acción de parámetro con un rango de color dinámico establecido en un campo continuo.](/tableau/current/es-es/public/desktop/es-es/Img/dcr_parameteraction.png)

Con esta acción de parámetro, el rango de color se actualiza dinámicamente a medida que interactúa con las marcas de la visualización.

## Comprender las limitaciones y los casos extremos

Los rangos de color dinámicos no se actualizan dentro de [Historias](https://help.tableau.com/current/pro/desktop/es-es/stories.htm).

Si elimina el parámetro utilizado para el rango de color dinámico, el valor del rango se establecerá en el valor del parámetro más reciente. La próxima vez que edite el color, recibirá un mensaje para elegir un nuevo parámetro para el rango de color dinámico.