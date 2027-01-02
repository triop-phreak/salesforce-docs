---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c8cab9f32a59a82d4aca707e40728dc082e9ef670e232e874c5b211afac04abd
title: Crear visualizaciones con tecnologías de asistencia
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/online/accessible_viz_authoring.md
canonical_url: https://help.tableau.com/current/online/es-es/accessible_viz_authoring.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7350e070cf0e7b70ff455ac4fdc3285e7b6fce2fbd3bb31624df0b7316c08d37
description: Author and edit Tableau visualizations using only a keyboard with assistive technologies and screen readers.
---
[Saltar al contenido principal](#main-content)

# Crear visualizaciones con tecnologías de asistencia

A partir de Tableau 2026.1, puede crear y editar visualizaciones en Tableau Cloud y Tableau Public usando solo un teclado. Esta funcionalidad solo de teclado permite a los usuarios crear contenido sin un ratón, lo que ofrece una experiencia consistente para aquellos que usan lectores de pantalla o prefieren la navegación con teclado. Tableau proporciona anuncios a medida que navega, lo que garantiza que comprenda qué parte de la interfaz está enfocada.

## Construir una vista utilizando un teclado

Puede navegar por el panel Datos, agregar campos a la visualización y reorganizar los elementos en los estantes con pulsaciones de teclado estándar.

### Añadir campos a la hoja de trabajo desde el panel Datos

1. Use la tecla Tab para desplazar el foco al panel Datos.
2. Use las flechas arriba y abajo para desplazarse por la lista de campos.
3. Para seleccionar o anular la selección de un campo, pulse la barra espaciadora. Para seleccionar un campo y abrir el menú contextual, pulse Intro.

El uso del menú contextual le permite colocar el campo exactamente donde desea en la visualización.

1. En el menú contextual, seleccione Agregar a.
2. Utilice las teclas de dirección para seleccionar la ubicación en la que desea colocar el campo. A medida que usa las flechas para desplazarse, aparece un indicador de enfoque naranja en las áreas objetivo, como en el estante Columnas o la tarjeta Páginas.
3. Pulse la barra espaciadora para soltar el elemento en la ubicación especificada. Tableau añade el campo a la vista y actualiza la visualización inmediatamente.

Cuando el campo se coloca en la ubicación especificada, el foco vuelve al panel Datos.

Si desea cancelar una acción o cerrar el menú contextual sin hacer una selección, presione Esc. De este modo, se devolverá el foco al campo del panel Datos.

También puede crear una visualización con el teclado interactuando con el panel Mostrarme. Para obtener más información sobre cómo crear una vista con Mostrarme, consulte [Usar Mostrarme para iniciar una vista](https://help.tableau.com/current/pro/desktop/es-es/buildauto_showme.htm).

### Configurar opciones para las tarjetas Filtros y Marcas

Al colocar un campo en Filtros o en la tarjeta Marcas, debe seguir unos cuantos pasos más.

#### Para Filtros:

1. Suelte el campo en la tarjeta Filtros. Se abre el cuadro de diálogo de configuración de filtros.
2. Use la tecla Tab para desplazarse por las secciones del cuadro de diálogo del filtro (por ejemplo, General o Condición).
3. Pulse Intro para abrir una sección o una lista de opciones.
4. Navegue a través de las opciones disponibles usando las teclas de dirección.
5. Vuelva a pulsar Intro para seleccionar los elementos que desea filtrar.
6. Una vez configurado el filtro, pulse Tab hasta llegar al botón de acción deseado (por ejemplo, Restablecer, Aplicar, Cancelar o Aceptar).
7. Pulse Intro para confirmar su elección. El filtro se guarda y el cuadro de diálogo se cierra automáticamente.

#### Para la tarjeta Marcas:

1. Suelte el campo deseado en la tarjeta Marcas.
2. Use las teclas de dirección para seleccionar la propiedad visual específica para la codificación (por ejemplo, Color, Tamaño, Etiqueta).
3. Pulse la barra espaciadora para colocar el campo en ese cuadro de codificación.

##### Para configurar los ajustes de un campo existente en la tarjeta Marcas:

1. Asegúrese de que la tarjeta o el campo correspondiente esté enfocado y, a continuación, pulse Intro para abrir su menú contextual y ver más opciones de visualización.
2. Use la tecla Tab para desplazarse por los distintos ajustes del menú (por ejemplo, en la tarjeta Color, navegue por Editar colores, Opacidad, Borde y Halo).
3. Con la configuración enfocada, ajuste el valor usando las teclas de dirección. Por ejemplo, con la Opacidad enfocada, use las teclas de flecha izquierda o abajo para disminuir la opacidad y las teclas de flecha derecha o arriba para aumentarla.

### Interactuar con los campos de la visualización usando el teclado

Un campo que se ha colocado en una visualización a menudo se denomina óvalo. Puede moverlos a una ubicación diferente, copiarlos en una ubicación diferente y eliminarlos de la visualización, pero las pulsaciones del teclado son ligeramente diferentes.

1. Use la tecla Tab para desplazarse por la hoja de trabajo hasta que el óvalo con el que desea interactuar esté enfocado.
2. Pulse Intro para abrir el menú contextual del óvalo.
3. Use las teclas de dirección para navegar hasta la siguiente acción, como Mover a o Copiar a, y vuelva a pulsar Intro.
4. Si está moviendo o copiando el óvalo, use las teclas de dirección para seleccionar la ubicación donde desea colocar el óvalo. A medida que usa las flechas para desplazarse, aparece un indicador de enfoque naranja en las áreas objetivo.
5. Pulse la barra espaciadora para mover o copiar el elemento a la nueva ubicación.
6. Si va a eliminar un óvalo de la visualización, use las teclas de dirección para ir a Eliminar y pulse Intro.

El enfoque sigue en su lugar. Por ejemplo, si ha copiado un óvalo en el estante Filas, el enfoque permanece en el estante Filas.

## Controles de teclado para creación

### Combinaciones de teclas de creación de visualizaciones

Use estos controles de teclado para crear visualizaciones sin usar el ratón.

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">Action</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">Combinaciones de teclas</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover el enfoque hacia adelante a través de los elementos de visualización</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Tabulador</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover el enfoque hacia atrás a través de los elementos de visualización</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Mayús+Tab</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>Seleccionar y abrir un menú contextual</p><p>Expandir o contraer una tarjeta</p></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Entrar </span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Abrir menú contextual</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Intro </span>o <span class="uicontrol">Mayús + F10</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Seleccionar o anular la selección de un elemento del esquema</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Barra espaciadora</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover el óvalo a la izquierda</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+Flecha izquierda</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Mover el óvalo a la derecha</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><span class="uicontrol">Ctrl+Flecha derecha</span></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Cancelar la acción y volver a la última ubicación</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><span class="uicontrol">Esc</span></td></tr></tbody></table>

### Combinaciones de teclas para arrastrar y soltar

Utilice estos controles de teclado para arrastrar y soltar elementos sin necesidad de utilizar el ratón.

| Action | Combinaciones de teclas |
| --- | --- |
| Entrar en modo de arrastrar y soltar | Pulse Intro en un destino (por ejemplo, Columnas) en el menú contextual |
| Avanzar | Flecha derecha o abajo |
| Retroceder | Flecha izquierda o arriba |
| Soltar el elemento | Barra espaciadora |
| Cancelar | Esc |

### Tutorial: Agregar un campo a la hoja de trabajo usando un teclado en tres pasos

**Paso uno:** En el panel Datos, use las teclas de dirección para navegar a un campo y, a continuación, pulse Intro para seleccionarlo y abrir el menú contextual.  
![El panel Datos de Tableau con una dimensión llamada Género seleccionada.](/tableau/current/es-es/online/es-es/Img/accessible_authoring_step1.png)  

**Segundo paso:** Navegue por las opciones con las teclas de dirección y luego pulse Intro. Por ejemplo, mueva la selección a Añadir a y pulse Intro.  
  
![El panel Datos de Tableau con Género seleccionado. El menú contextual del género está abierto y el enfoque está en “Hoja (automáticamente)”.](/tableau/current/es-es/online/es-es/Img/accessible_authoring_step2.png)

**Paso tres**: use las teclas de dirección para navegar hasta la ubicación deseada para el campo, como Hoja (automáticamente), y luego pulse Intro.  
  
![El espacio de trabajo de Tableau, donde ahora se crea una tabla después de seguir los pasos para crear una visualización.](/tableau/current/es-es/online/es-es/Img/accessible_authoring_step3.png)

Tableau crea automáticamente una visualización con el campo y coloca la ubicación más lógica según el tipo de datos y la vista actual.

## Crear un dashboard utilizando un teclado

Puede añadir y eliminar hojas de trabajo del dashboard, navegar por el dashboard y acceder a los menús contextuales de un dashboard. Todo con pulsaciones de teclado estándar.

### Funcionamiento del enfoque del teclado en el dashboard

Tab y Mayús+Tab permiten desplazarse entre las regiones principales del dashboard en orden de lectura:

1. Barra de herramientas
2. Panel izquierdo (panel Datos, panel Análisis o panel Dashboard)
3. Lienzo del dashboard, o en una hoja de trabajo, los estantes y la tarjeta Marcas
4. Pestañas de hojas

Cada región principal funciona como una única tabulación. Una vez situado el foco dentro de una región, navegue por sus opciones, como los botones de la barra de herramientas, usando las teclas de dirección. Al pulsar Intro o la barra espaciadora, se activará o seleccionará la opción resaltada, mientras que al pulsar Esc podrá retroceder al nivel de navegación anterior.

### Seleccionar y explorar zonas en un dashboard

Cada elemento de un dashboard, como una hoja, un filtro, una leyenda o un contenedor, es una zona. Los controles de zona solo aparecen después de seleccionar la zona.

1. Pulse Tabulador para desplazar el foco a una zona. Se accede a las zonas en el orden del diseño, con los contenedores antes que los elementos que contienen.
2. Pulse la barra espaciadora para seleccionar la zona. Aparecen el botón de menú de zona y el controlador de arrastre.
3. Pulse Tabulador para desplazarse de la zona a su controlador de arrastre y, a continuación, al botón de menú de la zona. Utilice las teclas de flecha para desplazarse entre los botones del menú de zona.
4. Pulse Intro para desplazarse a la zona y trabajar con su contenido, como un control de filtro. Use las teclas de dirección para desplazarse dentro de él.
5. Pulse Esc para salir del contenido de la zona. Vuelva a pulsar Esc para anular la selección de la zona.
6. Para abrir el menú contextual de la zona desde la zona, pulse Ctrl+Intro.

### Añadir una hoja u objeto a un dashboard

1. En el panel izquierdo, use las teclas de dirección para navegar a una hoja o un objeto de dashboard y pulse Intro para abrir su menú.
2. Use las teclas de dirección hacia arriba y hacia abajo para navegar hasta Añadir a y luego seleccionarlo, y pulse Intro.
3. Elija un destino:
    
    Dashboard (automáticamente) coloca el elemento mediante la ubicación automática de Tableau.
    
    Zonas en mosaico del dashboard coloca la hoja de trabajo en un destino específico que elija.
4. Si ha elegido un destino específico, utilice las teclas de flecha para desplazarse entre las posiciones válidas para soltar. Izquierda o Arriba mueve hacia atrás, y Derecha o Abajo mueve hacia adelante. El movimiento no se repite en bucle y Tableau le alerta al alcanzar la posición inicial o final.
5. Pulse la barra espaciadora o Intro para soltar, o pulse Esc para cancelar.

A medida que se desplaza, Tableau anuncia cada posición, por ejemplo: “B3 a C5”. Dentro del contenedor vertical. A la izquierda del gráfico de ventas. Por encima de la tabla de ganancia”. La posición es una celda en una cuadrícula de 26 × 26 sobre el dashboard. Después de soltar, Tableau anuncia cualquier leyenda o control relacionado que haya añadido, como “Control de filtro de Método de envío añadido para eje doble”.

El foco vuelve al elemento desde el que arrastró, o al elemento que movió, después de soltar o cancelar.

### Combinaciones de teclas de creación de dashboards

| Acción | Combinaciones de teclas |
| --- | --- |
| Desplazarse entre regiones, zonas, el controlador de arrastre y el menú de zona | Tabulador o Mayús+Tabulador |
| Seleccionar o anular la selección de una zona; activar el botón con el foco | Barra espaciadora |
| Desplazarse al contenido de la zona; activar el botón con el foco | Entrar |
| Dejar el contenido de la zona y, a continuación, anular la selección de la zona | Esc |
| Desplazarse dentro del contenido de la zona o entre los botones del menú de la zona | Teclas de dirección |
| Abrir el menú contextual de la zona | Ctrl+Intro |

### Descripción detallada: Agregar una hoja de trabajo a un dashboard usando un teclado en tres pasos

**Paso uno:** En el panel Datos, use las teclas de dirección para navegar a una hoja de trabajo y, a continuación, pulse Intro para seleccionarla y abrir el menú contextual.  
  
![Una interfaz de dashboard que muestra un menú contextual de una hoja.](/tableau/current/es-es/online/es-es/Img/dashboard_auth_step1_489x314.png)

**Paso dos**: Navegue hasta Añadir a con las teclas de dirección y pulse Intro.  
  
![Una interfaz de dashboard que muestra opciones expandidas de ubicación de zonas automáticas y en mosaico.](/tableau/current/es-es/online/es-es/Img/dashboard_auth_step2_489x288.png)

**Paso tres**: Seleccione una ubicación de destino, como Dashboard (automáticamente), con las teclas de dirección y luego pulse Intro.  
  
![Un dashboard en el que ahora aparece una hoja de trabajo.](/tableau/current/es-es/online/es-es/Img/dashboard_auth_step3_494x339.png)

Tableau añade automáticamente la hoja de trabajo al dashboard y la suelta en la ubicación más lógica.