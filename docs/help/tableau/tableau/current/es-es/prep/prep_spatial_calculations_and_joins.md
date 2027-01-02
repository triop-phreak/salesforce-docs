---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63c2fd17c354f2d15f29dca92c7f8298cab06ac51bde53e33ae9fb176524ebd5
title: Crear cálculos espaciales y uniones
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/prep/prep_spatial_calculations_and_joins.md
canonical_url: https://help.tableau.com/current/prep/es-es/prep_spatial_calculations_and_joins.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f0264cf46e978447c254b1a1707c5d1d88266019e49b3365db341d5445c5bf6c
description: Create spatial calculations and spatial joins in Tableau Prep.
---
[Saltar al contenido principal](#main-content)

# Crear cálculos espaciales y uniones

_Compatible con la versión 2026.1 y posteriores de Tableau Prep Builder y en la web._

Actualmente, puede conectarse a archivos espaciales y fuentes de datos espaciales en Tableau Prep Builder y Tableau Prep en la web.Ahora, a partir de la versión 2026.1, también puede limpiar y transformar sus datos espaciales utilizando funciones espaciales para campos calculados.También puede crear uniones espaciales en el paso Unión de columnas.Esto le permite realizar tareas espaciales complejas en Tableau Prep, lo que hace que el análisis de datos espaciales en Tableau sea más accesible y eficiente.Para obtener información sobre los formatos de archivos espaciales y las bases de datos a los que puede conectarse, consulte “Conectarse a archivos y bases de datos espaciales” en [Conectarse a los datos](https://help.tableau.com/current/prep/es-es/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types).

Tableau Prep admite muchos de los tipos de cálculo espacial que también se utilizan en Tableau Desktop.Por ejemplo, puede usar la función MAKEPOINT para convertir datos de campo de latitud y longitud en valores de puntos de Tableau en archivos de texto.Utilice la función VALIDATE para confirmar la corrección topológica de los valores de campo de punto, polígono o línea.Incluso puede pedirle a Tableau Agent que cree estos cálculos por usted.

La unión de datos espaciales en Tableau puede consumir recursos valiosos y afectar al rendimiento general.Al realizar uniones espaciales en Tableau Prep, puede adelantar este proceso y optimizar la creación de visualizaciones con datos espaciales limpios antes de comenzar el análisis espacial.

## Limitaciones

Aunque Tableau Prep admite muchas de las mismas características y funciones espaciales que Tableau Desktop, existen algunas limitaciones.

- Tableau Agent puede crear cálculos espaciales, pero aún no puede crear uniones espaciales.
- Los archivos .mif y .shp no se pueden cargar en la creación web.
- Tableau Prep no puede traducir los valores espaciales de Tableau a WKT (formato de texto conocido), GeoJSON ni ningún otro formato de tipo de datos espaciales.
- Esta funcionalidad no admite el procesamiento espacial avanzado, como la eliminación de agujeros de polígonos o la conversión de polígonos en polilíneas.
- Las uniones espaciales en Tableau Prep solo admiten la unión en tipos de campos espaciales.Para unir datos espaciales con datos no espaciales, como campos de longitud y latitud, en un archivo de texto, cree primero un campo calculado con las funciones espaciales de esos datos.Por ejemplo, utilice la función espacial MAKEPOINT para convertir los datos de los campos de latitud y longitud en un campo de puntos.
- Los flujos que incluyen datos espaciales solo se pueden generar en archivos .hyper o como una fuente de datos publicada.Actualmente no se admiten otros tipos de salida.
- Las uniones espaciales se pueden realizar en campos calculados mediante la función espacial UNION (Tableau Prep versión 2026.3 y posteriores), pero actualmente no se admiten uniones espaciales directas en el paso de unión de filas.

## Crear cálculos espaciales

Puede usar una función espacial para convertir campos de longitud y latitud u otros campos que representen una ubicación (como un código postal o un nombre de país) en tipos de campos espaciales.Tableau Prep admite las siguientes funciones espaciales.Para obtener más información sobre estas funciones y sintaxis, consulte [Funciones espaciales](https://help.tableau.com/current/pro/desktop/es-es/functions_functions_spatial.htm) en la ayuda de creación web y de Tableau Desktop.

<table style="width: 100%;" class="table--plain"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Función</b></td><td><b>Sintaxis</b></td><td><b>Cuándo usar esto</b></td></tr><tr><td>AREA</td><td><code>AREA(Spatial Polygon, 'units')</code></td><td><p>Cálculo del valor del suelo</p><p>Ejemplo: Determine la superficie total de una parcela inmobiliaria para calcular el precio por pie cuadrado.</p></td></tr><tr><td>BUFFER</td><td><code>BUFFER(Spatial point, distance, 'units')</code></td><td><p>Análisis de la zona comercial</p><p>Ejemplo: Cree un “área de captación” de 15&nbsp;km alrededor de una nueva ubicación de la tienda para identificar qué clientes viven a poca distancia en automóvil.</p></td></tr><tr><td>DIFFERENCE</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td><td><p>Zonas excluidas</p><p>Ejemplo: Tome un polígono de territorio de ventas y “corte” un área forestal protegida o una zona de la competencia para encontrar la verdadera área imponible.</p></td></tr><tr><td>DISTANCE</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td><td><p>Optimización de la entrega</p><p>Ejemplo: Calcule la distancia a la que se encuentra un almacén de un centro de envíos para marcar los envíos que superen una tarifa de envío “local”.</p></td></tr><tr><td>INTERSECTION</td><td><code>INTERSECTION (spatial, spatial)</code></td><td><p>Buscando espacio compartido</p><p>Ejemplo: Identifique el área superpuesta específica donde se encuentran dos hábitats diferentes de vida silvestre para estudiar la interacción de las especies.</p></td></tr><tr><td>INTERSECTS</td><td><code>INTERSECTS (geometry1, geometry2)</code></td><td><p>Filtrar datos</p><p>Ejemplo: Devuelve true o false.Use esto como un filtro para mantener solo las ubicaciones de las tiendas que se encuentran dentro de los distritos escolares específicos de “Alto crecimiento”.</p></td></tr><tr><td>LENGTH</td><td><code>LENGTH (geometry,'units')</code></td><td><p>Planificación de la infraestructura</p><p>Ejemplo: Mida el kilometraje total de una ruta de cable de fibra óptica para estimar el coste de los materiales para la expansión de una red.</p></td></tr><tr><td>MAKELINE</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td><td><p>Rutas logísticas</p><p>Ejemplo: Cree la distancia acortada entre un aeropuerto de origen y un aeropuerto de destino para visualizar las rutas de vuelo globales.</p></td></tr><tr><td>MAKEPOINT</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td><td><p>Geocodificar datos sin procesar</p><p>Ejemplo: Convierta una hoja de cálculo de coordenadas de latitud y longitud en puntos geográficos reales que Tableau pueda asignar.</p></td></tr><tr><td>OUTLINE</td><td><code>OUTLINE(spatial polygon)</code></td><td><p>Resaltar límites</p><p>Ejemplo: Extraiga el borde de una forma de ciudad compleja para crear una línea de “perímetro” limpia para una superposición de mapa.</p></td></tr><tr><td>SHAPETYPE</td><td><code>SHAPETYPE(geometry)</code></td><td><p>Auditoría de datos</p><p>Ejemplo: Identifique si una columna espacial contiene puntos, líneas o polígonos para asegurarse de que su conjunto de datos es coherente antes de unirlo con otros datos.</p></td></tr><tr><td>SYMDIFFERENCE</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td><td><p>Detección de cambios</p><p>Ejemplo: Compare un mapa de una zona de inundación de 2020 y 2024 para encontrar solo las áreas que se inundaron en un año, pero no en ambas.</p></td></tr><tr><td>PARSE_WKT (versión 2026.3 y posteriores)</td><td>PARSE_WKT(wkt_string)</td><td><p>Convertir una representación de cadena de texto conocido (WKT) en un objeto de geometría espacial válido.</p><p>Ejemplo: convertir las coordenadas límite de los registros GPS diarios de vehículos de un archivo .csv en un objeto espacial.</p></td></tr><tr><td>UNION (versión 2026.3 y posteriores)</td><td><p>UNION(geometría1, geometría2)</p><p>O</p><p>UNION(UNION(geometría1, geometría2),geometría3)</p></td><td><p>Combinar dos geometrías espaciales en un único objeto de geometría espacial fusionado.Para combinar tres o más geometrías espaciales, anide la función.</p><p>Ejemplo: Fusione campos de polígonos de territorio separados en una geometría continua para obtener un límite exterior unificado, eliminando los límites interiores duplicados para que pueda ejecutar uniones espaciales posteriores o calcular el área de cobertura total.</p></td></tr><tr><td>VALIDATE</td><td><code>VALIDATE(spatial geometry)</code></td><td><p>Limpieza de datos</p><p>Ejemplo: Compruebe si los puntos, las cadenas lineales y los polígonos (como el código postal, la ciudad, el estado, etc.) son válidos o están rotos.Use esto para filtrar las formas corruptas que podrían bloquear su flujo.Este cálculo puede tardar algún tiempo en ejecutarse.</p></td></tr></tbody></table>

### Crear un campo calculado para datos espaciales

1. Conéctese a fuentes de a datos que incluyen datos espaciales.
2. En la barra de herramientas del panel de perfiles, haga clic en Crear campo calculado. En una tarjeta de perfil o en una cuadrícula de datos, haga clic en el menú Más opciones![El menú Más opciones representado por 3 puntos.](/tableau/current/es-es/prep/es-es/Img/prep_moreoptions_icon.png) y seleccione Crear campo calculado > Cálculo personalizado.
3. En el editor de cálculo, escriba un nombre para el cálculo y, en el menú desplegable Campo de referencia, seleccione Espacial.
    
    ![El cuadro de diálogo del editor de cálculos que muestra las opciones de cálculo espacial.](/tableau/current/es-es/prep/es-es/Img/prep_spatial_calc_editor_264.png)
4. Seleccione la función espacial que desea calcular y, a continuación, escriba la expresión.

Por ejemplo, si tiene un archivo que incluye valores de latitud y longitud y desea calcular el número de personas que viven en un radio de 5 millas de una tienda, puede crear un campo calculado usando la función BUFFER y la sintaxis que se muestra a continuación.

![Editor de cálculos de Tableau Prep que muestra el ejemplo de sintaxis y la función espacial BUFFER.](/tableau/current/es-es/prep/es-es/Img/prep_spatial_calc_editor_example_264.png)

## Crear uniones espaciales

Puede realizar uniones en datos espaciales en el paso Unión de columnas como cualquier otro tipo de unión.Cuando sus fuentes de datos incluyan datos espaciales, donde los campos a los que se asigna un tipo de datos geoespaciales ![Icono de globo que representa un tipo de datos geológicos o geográficos.](/tableau/current/es-es/prep/es-es/Img/prep_spatial_geo_data_type_icon.png), ahora puede ver un nuevo operador en la cláusula de unión para Intersección.Para las uniones espaciales, Tableau Prep admite la misma funcionalidad de unión que existe actualmente, así como algunas funciones adicionales.Para obtener más información acerca de cómo unir datos en Tableau Prep, consulte [Unir los datos](https://help.tableau.com/current/prep/es-es/prep_combine.htm#join-your-data).

Cuando Tableau Prep identifica campos geoespaciales en nuestros conjuntos de datos, de forma predeterminada aplica un tipo de unión de intersección a los campos coincidentes.Cualquier coincidencia de campo geoespacial adicional se muestra en la sección Recomendaciones de cláusula de unión que puede agregar haciendo clic en ellas.

Para uniones espaciales, puede situar el cursor sobre el operador Intersección para ver una descripción emergente visual sobre la unión.Compruebe sus resultados en Tableau Desktop haciendo clic en el botón Vista previa en Tableau Desktop que aparece en la sección Resumen de los resultados de la unión.

![Panel de configuración de unión de columnas de Tableau Prep que muestra cláusulas de unión y resultados, descripciones emergentes visuales y el botón Vista previa en Tableau Desktop.](/tableau/current/es-es/prep/es-es/Img/prep_spatial_join_clause.png)

Solo puede unir columnas en tipos de campos espaciales.Si necesita unir datos no espaciales con datos espaciales, puede crear un campo calculado para los datos no espaciales (como campos de longitud o latitud) utilizando una de las funciones espaciales y, a continuación, crear la unión.

Las uniones espaciales admitidas incluyen:

- Punto a punto
- Punto a la línea
- Punto a polígono
- Línea a línea
- Línea a polígono
- Polígono a polígono

### ¿Qué tipo de unión necesito?

El tipo de unión que seleccione dependerá del objetivo de su visualización.

- **Unión interna**: Seleccione este tipo de unión para filtrar ambos conjuntos de datos y visualizar solo las geometrías que los conjuntos de datos tienen en común.
- **Unión izquierda o derecha**: Seleccione este tipo de unión para filtrar datos de una fuente de datos y visualizar todas las geometrías de la otra fuente de datos, además de los puntos que tienen en común.
- **Unión externa**: Seleccione este tipo de unión para visualizar todas las geometrías de ambas fuentes de datos.

Las uniones espaciales admiten todos los tipos de unión en Tableau Prep.Para obtener más información sobre los tipos de unión, consulte [Unir los datos](https://help.tableau.com/current/prep/es-es/prep_combine.htm).

### Combinar datos espaciales

Para crear una unión espacial, haga lo siguiente:

1. Añada al menos dos tablas al panel Flujo que incluya datos espaciales, seleccione y arrastre la tabla relacionada a la otra tabla hasta que aparezca la opción Unir columnas.Esto crea un nuevo paso de Unión en el flujo.
    
    ![Lienzo de flujo de Tableau Prep que muestra la función de arrastrar y soltar para unir fuentes de datos.](/tableau/current/es-es/prep/es-es/Img/prep_spatial_join_drag_drop.png)
2. En la pestaña Configuración del paso Unión, revise las Cláusulas de unión aplicadas.De forma predeterminada, Tableau Prep crea una cláusula de unión utilizando el operador Intersección para los campos geoespaciales coincidentes.Edite la cláusula de unión haciendo clic en los campos o en el operador.Sitúe el cursor sobre el operador Intersección para ver una descripción emergente visual sobre la unión.
    
    ![Cláusulas de unión aplicadas de Tableau Prep: opciones desplegables para editar una cláusula de unión.](/tableau/current/es-es/prep/es-es/Img/prep_spatial_join_clause_dropdown.png)
3. En la sección Tipos de unión, haga clic en el diagrama de venn para cambiar el tipo de unión.
4. En la sección Resumen de los resultados de la unión de columnas, consulte el número de campos incluidos y excluidos como resultado del tipo y las condiciones de la unión.En el panel Cláusulas de unión puede ver los valores de cada campo en la cláusula de unión.Los valores que no coincidan con los criterios de la cláusula de unión de columnas se muestran en texto rojo.También puede hacer clic en Vista previa en Desktop para probar los resultados en Tableau.
    
    ![Resultados del resumen de uniones espaciales de Tableau Prep.](/tableau/current/es-es/prep/es-es/Img/prep_spatial_summary_join_results.png)
5. En la sección Recomendaciones para cláusulas de unión, puede ver y añadir cualquier coincidencia de cláusula de unión recomendada a la lista Cláusulas de unión aplicadas.