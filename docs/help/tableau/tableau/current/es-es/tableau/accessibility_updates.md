---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b625c88019917d5b39347ba868d8cd2bafd0bafc1866dcc2744ccd057133e968
title: Mejoras de accesibilidad agregadas por versión
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/tableau/accessibility_updates.md
canonical_url: https://help.tableau.com/current/tableau/es-es/accessibility_updates.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d772f75881d442bb1bfc4a923915c401813f5474e22972916bd18860d8db09b9
description: "Nota: Para ver todas las funciones agregadas por Tableau por versión, use el Navegador de versiones de Tableau"
---
[Saltar al contenido principal](#main-content)

# Mejoras de accesibilidad agregadas por versión

> [!TIP]
> 
> **Nota**: Para ver todas las funciones agregadas por Tableau por versión, use el [Navegador de versiones de Tableau.](https://help.tableau.com/current/tableau/es-es/whatsnew_all.htm)

## Mejoras de accesibilidad agregadas en Tableau 2026.3

### Temas controlados por el Viewer expandidos

Los temas controlados por el Viewer se amplían para incluir visualizaciones.Los espectadores pueden elegir entre el modo claro y el oscuro, y las visualizaciones se adaptan automáticamente a la versión del modo oscuro de los colores elegidos por el autor.

### Creación de dashboards accesibles

Ahora, los autores pueden navegar por los contenedores y colocar elementos del lienzo mediante una nueva cuadrícula alfanumérica diseñada para tecnologías de asistencia.Esta actualización permite a los usuarios de lectores de pantalla comprender la distribución espacial y realizar un seguimiento de los cambios en el lienzo en tiempo real.

## Mejoras de accesibilidad agregadas en Tableau 2026.2

### Temas controlados por el Viewer

Los clientes pueden seleccionar si el portal de visualización de Tableau aparece en modo oscuro o claro.Este primer punto de lanzamiento solo se aplica a la barra de herramientas y a las áreas de navegación.

### Creación expandida de visualizaciones accesibles

En la experiencia de creación de visualizaciones, los autores pueden usar un menú contextual en cada elemento del panel de creación del dashboard para mover elementos al lienzo sin ratón.Esta actualización añade soporte para destinos de colocación adicionales en todo el lienzo del dashboard.

## Mejoras de accesibilidad agregadas en Tableau 2026.1

### Creación de visualizaciones accesibles

Los autores ahora pueden crear visualizaciones basadas en la web y organizar óvalos usando solo un teclado y un lector de pantalla.Esta actualización crea una experiencia de accesibilidad coherente para nuestros clientes al permitir a los usuarios generar información sin necesidad de un mouse.

## Mejoras de accesibilidad agregadas en Tableau 2025.3

### Texto alternativo para filtros

Los autores pueden proporcionar contexto sobre lo que cambia un filtro en un dashboard o visualización a las personas que usan lectores de pantalla.

Para agregar texto alternativo a un filtro:

1. En la barra de herramientas, seleccione Hoja de trabajo y, después, Accesibilidad.
2. En el menú desplegable Filtrar texto alternativo, seleccione el filtro deseado.
3. Introduzca el texto alternativo en el cuadro provisto.
4. Seleccione Aceptar.

### Selección de anuncios del lector de pantalla

Los autores de Tableau Cloud, Tableau Server y Tableau Public ahora pueden personalizar la forma en que la tecnología de asistencia anuncia las marcas en una visualización.Pueden optar por utilizar metadatos de marca o descripciones emergentes de marca para estos anuncios.De forma predeterminada, los lectores de pantalla anuncian los metadatos de la marca, una decisión que tomamos porque no todas las visualizaciones incluyen descripciones emergentes.

Para seleccionar las descripciones emergentes de marca para los anuncios del lector de pantalla:

1. En la barra de herramientas, seleccione Hoja de trabajo y, después, Accesibilidad.
2. Marque la casilla Usar descripción emergente de marca para texto alternativo en las marcas.
3. Seleccione Aceptar.  
      
    ![Cuadro de diálogo de accesibilidad con llamadas para agregar texto alternativo para filtros (1) y usar descripciones emergentes de marca para texto alternativo en las marcas (2).](/tableau/current/es-es/tableau/es-es/Img/alt_text_for_filters.png)  
    (1) Utilizar texto alternativo para los filtros.
    
    (2) Cambiar la selección de anuncios del lector de pantalla.

## Mejoras de accesibilidad agregadas en Tableau 2025.1

### Realizar acciones en visualizaciones

Los usuarios ahora pueden conservar, excluir y ordenar datos en una descripción emergente.También pueden seleccionar y resaltar marcas en una visualización sin necesidad de usar el ratón.

La capacidad de realizar acciones en una visualización sin un ratón hace posible que más personas exploren, comprendan y actúen con sus datos.Con las teclas Espacio, Intro y Flecha, puede conservar, excluir y resaltar marcas específicas.  
  
![Uso de un teclado para navegar por una marca, donde puede elegir mantener solamente o excluir una marca.](/tableau/current/es-es/tableau/es-es/Img/access_actions.png)  
  

### Accesibilidad del modelo de datos

Con esta actualización, los usuarios pueden usar su teclado para moverse entre tablas y campos relacionados en el modelo de datos con las teclas de flecha y la tecla Tab.Un lector de pantalla leerá la información de las descripciones emergentes y la información sobre las tablas seleccionadas.Para las relaciones, el lector de pantalla proporcionará contexto.Indica a qué tablas navegar, según el origen de la tabla de la relación.  
  
![Uso de un teclado para moverse por tablas y campos en un modelo de datos de relaciones de Tableau.](/tableau/current/es-es/tableau/es-es/Img/access_data_model.png)  
  

### Configuración de accesibilidad: Personalice cuándo se omiten automáticamente las alertas informativas

De forma predeterminada, las alertas utilizadas para proporcionar información no crítica se omiten automáticamente pasados 5 segundos.Con esta actualización, puede cambiar la configuración para aumentar el tiempo para omitir automáticamente o no descartar automáticamente las alertas no críticas.  
  
![Configuración de accesibilidad en Tableau Cloud que permite al usuario optar por no omitir automáticamente las alertas no críticas.](/tableau/current/es-es/tableau/es-es/Img/access_settings.png)  
  

- Para cambiar esta configuración, vaya a Configuración de mi cuenta en Tableau Cloud.
- Seleccione la pestaña Configuración y vaya a la sección Accesibilidad.
- Marque o desmarque la casilla para omitir automáticamente las alertas no críticas.
- Use las flechas de dirección para aumentar o disminuir el tiempo necesario para omitir alertas no críticas.

## Mejoras de accesibilidad agregadas en Tableau 2024.3

### Navegación de visualizaciones: todos los tipos de visualización en línea

Ahora, los usuarios pueden navegar por las marcas en todos los tipos de visualización en línea en Tableau Cloud usando un teclado y otras tecnologías de asistencia.

Para activar la experiencia, vaya hasta la visualización y pulse Intro.

1. Seleccione Intro nuevamente para navegar por las Marcas.
2. Utilice las Flechas del teclado para navegar entre encabezados, columnas y filas.

Si su visualización tiene un eje doble, o si es un diagrama de dispersión o un mapa, aparece una función de navegación adicional.Utilice las teclas de flecha para mover el foco a un grupo de marcas y seleccione Intro para navegar por las marcas en el grupo.

1. Para salir de la tabla de texto, pulse Esc.

## Mejoras de accesibilidad agregadas en Tableau 2024.2

### Navegación de visualizaciones: todas las visualizaciones lineales

Los usuarios ahora pueden usar el teclado para navegar por las marcas en algunas visualizaciones, incluidos gráficos de barras y líneas, gráficos de combinación, mapas de calor, etc.Las visualizaciones no incluidas son diagramas de dispersión y mapas.Un cliente que utilice un lector de pantalla escuchará la información de cada descripción emergente.

Las visualizaciones lineales siguen un orden de lectura natural, como un gráfico de líneas.  
  
![Una visualización lineal de un gráfico de líneas.](/tableau/current/es-es/tableau/es-es/Img/linegraph.png)

Las visualizaciones no lineales no siguen un orden de lectura natural, como un diagrama de dispersión.  
  
![Una visualización no lineal de un diagrama de dispersión.](/tableau/current/es-es/tableau/es-es/Img/scatterplot.png)  

Para activar la experiencia, simplemente vaya hasta una tabla de texto.

1. Seleccione Intro para acceder a la visualización.
2. Seleccione Intro nuevamente para navegar por las marcas.
3. Desde allí, utilice las flechas del teclado para navegar entre las columnas, filas y encabezados.

## Mejoras de accesibilidad agregadas en Tableau 2024.1

### Navegación de visualizaciones: tablas de texto

Los usuarios ahora pueden usar únicamente un teclado y tecnología de asistencia para navegar por las marcas de una tabla de texto.Un cliente que utilice un lector de pantalla escuchará la información de cada descripción emergente.

Para activar la experiencia, simplemente vaya hasta una tabla de texto.

1. Seleccione Intro para acceder a la visualización.
2. Seleccione Intro nuevamente para navegar por las marcas.
3. Desde allí, utilice las flechas del teclado para navegar entre las columnas, filas y encabezados.

Actualizamos la experiencia Ver datos para que se pueda abrir usando Mayús + Intro.

## Mejoras de accesibilidad agregadas en Tableau 2023.3

### Texto alternativo editable

Los usuarios ahora tienen tres puntos de ingreso para editar texto alternativo ("alt text") en Cloud y Server.Esto incluye un menú contextual de visualización en un dashboard, además de la hoja de trabajo y la Guía de datos.  
  
![Un menú contextual al que se accede en un panel con el elemento de menú Accesibilidad seleccionado.](/tableau/current/es-es/tableau/es-es/Img/accessibility_dashboardcontext.png)

Esta funcionalidad ahora está disponible en Tableau Desktop, incluidos los tres puntos de ingreso.

El texto alternativo solo afecta a las visualizaciones representadas en línea.

## Mejoras de accesibilidad agregadas en Tableau 2023.2

### Mejoras en la accesibilidad de las tarjetas

Trasladamos los metadatos del contenido a un widget emergente para que sea más fácil descubrirlos.También agregamos navegación completa con el teclado (incluida selección y acciones por lotes) a la vista de cuadrícula.Estas acciones ahora están disponibles en el navegador móvil.Arreglamos el indicador de enfoque para permitir que los clientes naveguen con confianza a través del contenido.

### Texto alternativo editable

Los usuarios ahora pueden editar el texto alternativo generado automáticamente o "alt text" en Tableau Cloud y Server.Esto se puede hacer a través de la Guía de datos y el menú Hoja de trabajo.  
  
![Cuadro de diálogo Editar texto alternativo al que se accede a través de la Guía de datos.](/tableau/current/es-es/tableau/es-es/Img/accessibility_alttext.png)

## Mejoras de accesibilidad agregadas en Tableau 2023.1

### Texto alternativo generado automáticamente

Las visualizaciones ahora generan automáticamente texto alternativo para los clientes que utilizan lectores de pantalla.El texto alternativo se genera a partir de una fórmula que incluye el título, el tipo de visualización e información sobre las columnas y filas.

### Navegación de funcionalidades de la izquierda

Eliminamos la duplicación de etiquetas y agregamos contexto.

## Mejoras de accesibilidad agregadas en Tableau 2022.4

### Enlaces de la tarjeta Miniatura

Reemplazamos las URL complejas en las tarjetas en miniatura con el nombre del contenido.Por ejemplo, en lugar de que un lector de pantalla lea "https://help.tableau.com/current/pro/desktop/es-es/accessibility\_dashboards.htm", leerá "Crear dashboards accesibles".

## Mejoras de accesibilidad agregadas en Tableau 2021.3

### Orden de navegación con el teclado

Actualizamos la navegación predeterminada para las visualizaciones para que, en general, se mueva de izquierda a derecha y de arriba a abajo.También agregamos un proceso manual para actualizar el orden de las pestañas.Consulte este documento de ayuda para obtener instrucciones.

### Paletas de colores de alto contraste

Agregamos paletas de colores de alto contraste para las visualizaciones.  
  
![Cuadro de diálogo Editar colores con la paleta Daltónico seleccionada.](/tableau/current/es-es/tableau/es-es/Img/access_colorblindpalette.png)