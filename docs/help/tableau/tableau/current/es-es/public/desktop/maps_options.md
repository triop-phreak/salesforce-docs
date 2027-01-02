---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 29f27345b1e9ab81c1c2ffc8412385cb854de4b828545d53a53b8dec3091985e
title: Personalizar el aspecto del mapa
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/public/desktop/maps_options.md
canonical_url: https://help.tableau.com/current/public/desktop/es-es/maps_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 211c7a8d1acce58c8a1ca83316e96f7b973f033be87e17557ca6bc118b69bcf1
description: Customize map appearance using map layers, styles, and U.S. demographic data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Personalizar el aspecto del mapa

En este artículo, se describe cómo personalizar el aspecto de una vista de mapa en Tableau.

**Nota**: Muchas de las tareas que se describen en este artículo utilizan el panel **Capas de mapas**. Para abrir este panel, seleccione **Mapa** > **Capas de mapas**. En versiones anteriores de Tableau, seleccione Mapa\> **Opciones de mapa**.

## Seleccionar un estilo de mapa de fondo de Tableau

Si está conectado al mapa de fondo de Tableau, puede elegir entre seis estilos integrados de mapa de fondo: Normal, Claro, Oscuro, Calles, Exterior y Satélite. Puede verlos a continuación:

<table><tbody><tr><td><span class="uicontrol">Normal</span></td><td><span class="uicontrol">Claro</span></td><td><span class="uicontrol">Oscuro</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/map_options_normal.png" alt="Un mapa que utiliza el estilo de mapa de fondo Normal en Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/map_options_grey.png" alt="Un mapa que utiliza el estilo de mapa de fondo Claro en Tableau."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/map_options_dark.png" alt="Un mapa que utiliza el estilo de mapa de fondo Oscuro en Tableau."></td></tr><tr><td><span class="uicontrol">Calles</span></td><td><span class="uicontrol">Exterior</span></td><td><span class="uicontrol">Satélite</span></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/map_options_streets.png" alt="Un mapa que utiliza el estilo de mapa de fondo Calles en Tableau que muestra las calles de la región."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/map_options_outdoors.png" alt="Un mapa que utiliza el estilo de mapa de fondo Exteriores en Tableau que muestra la topografía de la región."></td><td><img src="https://help.tableau.com/current/public/desktop/es-es/Img/map_options_satellite.png" alt="Un mapa que utiliza el estilo de mapa de fondo Satélite en Tableau que muestra la vista satelital de la región."></td></tr></tbody></table>

**Para seleccionar un estilo de mapa de fondo de Tableau:**

1. Seleccione Mapa > Capas de mapas.
2. En el panel Capas de mapas que aparece a la izquierda del área de trabajo, en Segundo plano, haga clic en el menú desplegable Estilo y, a continuación, seleccione un estilo de mapa de fondo.

![Una ventana de capa de mapa con opciones para configurar el estilo de fondo y las capas mostradas.](/tableau/current/es-es/public/desktop/es-es/Img/layers2.png)

Para obtener más información sobre los mapas de fondo integrados de Tableau, consulte [Seleccionar mapas de fondo](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources.htm).

## Importar su propio mapa de fondo

Si los estilos integrados de mapa de fondo de Tableau no satisfacen sus necesidades, puede importar su propio mapa de fondo de un servidor Web Map Service (WMS) o un mapa de Mapbox.

Para importar su propio mapa de fondo:

1. Seleccione Mapa > Mapas de fondo > Servicios de mapas.
2. En el cuadro de diálogo Servicios de mapas, haga clic en Agregar y, a continuación, seleccione la opción para agregar servidores WMS o mapas de Mapbox.
3. Siga las indicaciones para conectar Tableau al servicio de mapas que prefiera.
    
    Para obtener más información, consulte [Usar servidores Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_wms.htm) o [Usar mapas de Mapbox](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_mapbox.htm).
4. Cuando haya terminado, haga clic en **Cerrar**.
5. Seleccione Mapa > Mapas de fondo y, a continuación, seleccione el mapa de fondo que desea usar.
    
    El mapa se actualiza para incluir el mapa de fondo elegido.

## Añadir una imagen de fondo estática

Además de importar su propio mapa de fondo, puede agregar una imagen de fondo estática al libro de trabajo y trazar los datos en ella. Por ejemplo, puede tomar una imagen de Google Map y trazar los datos en ella.

Para obtener más información, consulte los siguientes temas:

- [Utilizar imágenes de fondo en las vistas](https://help.tableau.com/current/public/desktop/es-es/bkimages.htm)
- [Añadir imágenes de Google Maps y OpenStreetMap como imágenes de fondo en Tableau](https://help.tableau.com/current/public/desktop/es-es/bkimages_maps.htm)
- [Buscar coordenadas de imágenes de fondo](https://help.tableau.com/current/public/desktop/es-es/bkimages_coordinates.htm)

## Mostrar u ocultar capas de mapa

Si utiliza el mapa de fondo de Tableau, o un mapa de WMS o de Mapbox que contiene capas personalizadas, puede mostrar u ocultar capas del mapa de fondo para personalizar los elementos de fondo que enmarcan los datos geoespaciales. Por ejemplo, puede superponer calles y carreteras o límites de provincia/municipio/condado para contextualizar los datos.

**Para añadir o quitar capas de mapas:**

1. Seleccione Mapa > Capas de mapas.
2. En el panel Capas de mapas, en la sección Capas de mapas, seleccione una o varias capas de mapas.
    
    **Nota:** Algunas capas solo se pueden ver en niveles de zoom específicos. Si una capa de mapa no está disponible en el nivel de zoom actual, estará atenuada.  
      
    Para usar capas que no están disponibles, amplíe el zoom en la vista.

![Panel Capas de mapas con Base, Cobertura terrestre, Fronteras de países/regiones, Nombres de países/regiones, Fronteras de estados/provincias y Nombres de estados/provincias seleccionados.](/tableau/current/es-es/public/desktop/es-es/Img/buildmap2.png)

Algunas capas de mapa están construidas para trabajar con ciertos estilos. A continuación se describen las diferentes capas de mapa disponibles. Algunas solo están disponibles cuando se utilizan determinados estilos de mapa.

<table class="table--plain"><colgroup><col><col><col></colgroup><thead><tr class="Head-Header1"><th>Nombre de usuario</th><th>Descripción</th><th>presente en el estilo de mapa</th></tr></thead><tbody><tr class="Body-Body1"><td>Base</td><td>Muestra el mapa de base que incluye las zonas de agua y tierra.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Cobertura terrestre</td><td>Sombrea áreas silvestres y parques para darle al mapa más profundidad.</td><td>Todos excepto Satélite</td></tr><tr class="Body-Body2"><td>Terreno</td><td>Muestra un relieve de los cambios de elevación.</td><td>Todos excepto Satélite</td></tr><tr class="Body-Body1"><td>Costas</td><td>Muestra las costas.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body2"><td>Calles, carreteras, rutas</td><td>Marca caminos y carreteras además de calles de ciudades pequeñas. Esta incluye también nombres de carreteras y calles.</td><td>Todos</td></tr><tr class="Body-Body1"><td>Límites de países/regiones en gris claro</td><td>Muestra un trazo gris claro de los límites y nombres del país/región.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body2"><td>Nombres de países/regiones en gris claro</td><td>Muestra los nombres de los países/regiones con un gris tenue.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body1"><td>Límites de países/regiones</td><td>Resalta los límites de países y regiones con un gris más oscuro.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Nombres de países/regiones</td><td>Resalta los nombres de los países y regiones con un gris más oscuro.</td><td>Todos</td></tr><tr class="Body-Body1"><td>Límites de CC. AA./Estado/Provincia/Dpto. en gris claro</td><td>Muestra un trazo gris claro de los límites y nombres del estado.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body2"><td>Nombres de CC. AA./Estado/Provincia/Dpto. en gris claro</td><td>Muestra los nombres de estados y provincias en gris tenue.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body1"><td>Límites de CC. AA./Estado/Provincia/Dpto.</td><td>Resalta los límites de estados y provincias en gris más oscuro.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Nombres de CC. AA./Estado/Provincia/Dpto.</td><td>Resalta los nombres de estados y provincias en gris más oscuro.</td><td>Todos</td></tr><tr class="Body-Body1"><td>Límites de Provincia/Municipio/Condado</td><td>Resalta las fronteras de la administración de segundo nivel y las fronteras de los condados de EE.&nbsp;UU.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body2"><td>Nombres de Provincia/Municipio/Condado</td><td>Resalta los nombres de la administración de segundo nivel y los nombres de los condados de EE.&nbsp;UU.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body1"><td>Límites de códigos postales</td><td><p>Marca el código postal y los límites de los códigos postales para EE.&nbsp;UU. y países seleccionados. Se debe acercar para ver esta capa.</p></td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body2"><td>Etiquetas de códigos postales</td><td>Muestra etiquetas de códigos postales y límites de códigos postales para EE.&nbsp;UU. y países seleccionados. Se debe acercar para ver esta capa.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body1"><td>Límites de código de área</td><td>Marca los límites del código de área de Estados Unidos. Se debe acercar para ver esta capa.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body2"><td>Etiquetas de código de área</td><td>Muestra etiquetas de los códigos de área de Estados Unidos. Se debe acercar para ver esta capa.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body1"><td>Límites metropolitanos de EE. UU. (CBSA)</td><td>Marca los límites de las Áreas estadísticas metropolitanas de los Estados Unidos y el Área micropolitana.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body2"><td>Etiquetas metropolitanas de EE. UU. (CBSA)</td><td>Muestra etiquetas de las Áreas estadísticas metropolitanas de los Estados Unidos y las Áreas micropolitanas.</td><td>Claro, Oscuro, Normal</td></tr><tr class="Body-Body2"><td>Etiquetas de agua</td><td>Muestra las etiquetas de las masas de agua.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Ciudades</td><td>Muestra etiquetas para ciudades.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Puntos de interés</td><td>Muestra etiquetas para puntos de interés como escuelas, parques, cementerios, empresas y edificios importantes. Esta capa depende del nivel de zoom.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Vecindarios</td><td>Muestra etiquetas para los vecindarios de las ciudades. Se debe acercar para ver esta capa.</td><td>Todos</td></tr><tr class="Body-Body2"><td>Estaciones de metro y tren</td><td>Muestra el nombre de las estaciones de metro y tren. Se debe acercar para ver esta capa.</td><td>Todos excepto Satélite</td></tr><tr class="Body-Body1"><td>Zonas de construcción</td><td>Muestra el contorno de los edificios, cuando está disponible. Se debe acercar para ver esta capa.</td><td>Satélite, Calles, Exterior</td></tr><tr class="Body-Body1"><td>Números de casas</td><td>Muestra los números de los edificios, con y sin la zonas de construcción. Se debe acercar para ver esta capa.</td><td>Calles, Exterior</td></tr><tr class="Body-Body1"><td>Curvas de nivel</td><td>Muestra las líneas que indican el cambio de elevación vertical en metros. Esta capa depende del nivel de zoom.</td><td>Exterior</td></tr></tbody></table>

## Agregar capas para datos demográficos de EE. UU.

Si utiliza el mapa de fondo de Tableau, puede activar varias capas de datos predefinidas que muestren información censal de EE. UU. Los datos de estas capas son para datos demográficos recabados del censo ACS de Estados Unidos.

**Nota:** Las capas de datos solo están disponibles para ubicaciones en EE. UU.  
  
Para añadir capas de datos de ubicaciones fuera de los EE. UU., puede conectarse a un servidor WMS que contenga la información demográfica que desea. Para obtener más información, consulte [Usar servidores Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_wms.htm).

**Para añadir una capa de datos de EE. UU. a la vista de mapa:**

1. Seleccione Mapa > Capas de mapas.
2. En el panel Capas de mapas, en **Capa de datos**, haga lo siguiente:
    
    - Haga clic en el menú desplegable **Capa** y seleccione una capa de datos.
    - Haga clic en el menú desplegable Por y, a continuación, seleccione organizar los datos por **Estado**, **Provincia/Municipio/Condado**, **Código postal** o **Grupo de bloque**.
    - Haga clic en el menú desplegable Con para seleccionar un esquema de color.

![Una visualización que representa un mapa de los Estados Unidos con puntos de datos superpuestos con el panel Capa de datos resaltado para mostrar que los puntos de datos en el mapa muestran la población por estado utilizando un espectro de color azul-verde.](/tableau/current/es-es/public/desktop/es-es/Img/buildmap4.png)

Tras seleccionar una capa de datos, esta se añade como un sombreado al mapa y se muestra una leyenda para explicar los colores de las capas. Para ocultar o mostrar esta leyenda en cualquier momento, seleccione Mapa \> Leyenda de mapa.

## Cambiar el tipo de marca

De forma predeterminada, al agregar un campo geográfico a la vista, Tableau crea un mapa de puntos. Puede cambiarlo a un mapa de polígonos (relleno), un mapa de líneas o un mapa de densidad (mapa de calor).

**Nota**: Los mapas rellenos no están disponibles en el nivel de ciudad o código postal.

Para cambiar un mapa de puntos a un mapa relleno o de líneas:

- En la tarjeta Marcas, haga clic en la lista desplegable Tipo de marca y seleccione Mapa.
    
    ![El menú desplegable de la tarjeta Marcas con el tipo de marca de mapa seleccionado.](/tableau/current/es-es/public/desktop/es-es/Img/maps_marks.png)

Para cambiar un mapa de puntos a un mapa de calor (mapa de densidad):

- En la tarjeta Marcas, haga clic en la lista desplegable Tipo de marca y seleccione Densidad.
    
    ![El menú desplegable Tipo de marca con el tipo de marca de densidad resaltado.](/tableau/current/es-es/public/desktop/es-es/Img/density_densitymark.png)

## Añadir niveles de detalle

Con los mapas, por cada nivel de detalle que agrega, los datos se vuelven más granulares. Por ejemplo, podría observar las tasas de obesidad en el nivel de estado o podría examinar a fondo el nivel de provincia/municipio/condado, como los ejemplos a continuación. Al añadir o quitar niveles de detalle, la conformación del mapa cambia.

![Un mapa de los Estados Unidos con estados sombreados en varios tonos de verde y amarillo.](/tableau/current/es-es/public/desktop/es-es/Img/maps_customize7.png) ![Un mapa de los Estados Unidos con estados sombreados en varios tonos de verde y amarillo.](/tableau/current/es-es/public/desktop/es-es/Img/maps_customize8.png)

Para añadir niveles de detalle a la vista:

- En Dimensiones, arrastre un campo geográfico al área Detalle de la tarjeta Marcas.

## Añadir color

Puede añadir color a la vista de mapa de dos maneras: puede añadir color a las ubicaciones por categoría o puede hacerlo de forma cuantitativa.

**Para añadir color a las ubicaciones del mapa por categoría:**

- En el panel **Datos**, arrastre una dimensión a Color en la tarjeta Marcas.
    
    En la imagen siguiente, se muestra cada estado de los EE. UU. coloreado por región: Oeste, Central, Sur y Este. La dimensión, Región, está en Color en la tarjeta Marcas.
    
    ![Un mapa de los Estados Unidos, segmentado por región.](/tableau/current/es-es/public/desktop/es-es/Img/maps_customize3.png)

Para añadir color a cada ubicación del mapa de forma cuantitativa:

- En el panel **Datos**, arrastre una medida a Color en la tarjeta Marcas.
    
    En la imagen siguiente, se muestra cada estado de los EE. UU. coloreado según la cantidad de ventas realizadas. La medida, Ventas, está en Color en la tarjeta Marcas.
    
    ![Un mapa completo de los Estados Unidos.](/tableau/current/es-es/public/desktop/es-es/Img/maps_customize2.png)

Para obtener más información sobre el color, consulte [Paletas de colores y efectos](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_markproperties_color.htm).

## Añadir etiquetas

Puede añadir etiquetas a las ubicaciones para proporcionar más contexto. Por ejemplo, puede añadir etiquetas de nombre de la ubicación y ventas.

Para añadir etiquetas a los datos, en el panel **Datos**, arrastre una dimensión o medida a Etiqueta en la tarjeta Marcas.

Aparece una etiqueta en el centro de la ubicación (si es un polígono) o en el costado (si es un punto de datos).

Puede añadir varias etiquetas.

![Un mapa con países etiquetados para indicar el nombre del país y el porcentaje de ventas.](/tableau/current/es-es/public/desktop/es-es/Img/maps_customize10.png)

## Ajustar el tamaño de los puntos de datos

Puede ajustar el tamaño de los puntos de datos para cotejarlos y compararlos, o para que los puntos de datos más pequeños sean más fáciles de ver.

Para ajustar el tamaño de los puntos de datos de manera uniforme:

- En la tarjeta Marcas, haga clic en Tamaño y, a continuación, ajuste la barra deslizante a la izquierda o a la derecha.
    
    ![Control deslizante de tamaño de marca.](/tableau/current/es-es/public/desktop/es-es/Img/maps_customize5.png)

Para ajustar el tamaño de los puntos de datos de forma cuantitativa:

- En Medidas, arrastre un campo a Tamaño en la tarjeta Marcas.
    
    ![Un mapa de puntos del Medio Oeste de los Estados Unidos que representa áreas urbanas.](/tableau/current/es-es/public/desktop/es-es/Img/maps_customize4.png)

## Crear descripciones emergentes personalizadas

Puede crear descripciones emergentes personalizadas para mostrar información adicional sobre las ubicaciones cuando el público mueve el ratón por encima o hace clic en ellas. Puede escribir su propia información para que aparezca para todas las marcas, o añadir un campo que se actualizará con información específica para cada marca.

![Mapa de los Estados Unidos con información sobre herramientas correspondiente al condado de Colfaax, Nuevo México.](/tableau/current/es-es/public/desktop/es-es/Img/maps_customize6.png)

**Para añadir un campo a una descripción emergente:**

- En el panel Datos, arrastre el campo a Descripción emergente en la tarjeta Marcas.

**Para editar una descripción emergente:**

1. En la tarjeta Marcas, haga clic en Descripción emergente.
2. En el cuadro de diálogo Editar descripción emergente, aplique el formato en el que desea que aparezca la descripción emergente.

Para obtener más información sobre cómo personalizar las descripciones emergentes, consulte [Dar formato a descripciones emergentes](https://help.tableau.com/current/public/desktop/es-es/formatting_specific_titlecaption.htm#Format_tooltips) y [Añadir descripciones emergentes a las marcas](https://help.tableau.com/current/public/desktop/es-es/viewparts_marks_markproperties.htm#TooltipProp).

## Consulte también:

[Conceptos de la creación de mapas en Tableau](https://help.tableau.com/current/public/desktop/es-es/maps_build.htm)

[Usar servidores Web Map Service (WMS)](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_wms.htm)

[Usar mapas de Mapbox](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources_mapbox.htm)

[Seleccionar mapas de fondo](https://help.tableau.com/current/public/desktop/es-es/maps_mapsources.htm)